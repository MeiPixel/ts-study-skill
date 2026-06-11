const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
const PLAYGROUND_DIR = path.join(__dirname, 'playground');
const OUTLINE_FILE = path.join(PLAYGROUND_DIR, 'learning-outline.json');
const PROGRESS_FILE = path.join(PLAYGROUND_DIR, 'progress.json');
const USER_CODE_FILE = path.join(PLAYGROUND_DIR, 'user-code.ts');

// 确保目录存在
if (!fs.existsSync(PLAYGROUND_DIR)) {
    fs.mkdirSync(PLAYGROUND_DIR, { recursive: true });
}

// 中间件
app.use(bodyParser.json());
app.use(express.static('public'));

// CORS 支持
app.use((req, res, next) => {
    res.header('Access-Control-Allow-Origin', '*');
    res.header('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.header('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    if (req.method === 'OPTIONS') {
        return res.sendStatus(200);
    }
    next();
});

// ===== API 接口 =====

// 1. 健康检查
app.get('/health', (req, res) => {
    res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// 2. 获取学习大纲
app.get('/api/outline', (req, res) => {
    if (!fs.existsSync(OUTLINE_FILE)) {
        return res.json({
            meta: { learnerLevel: '未设置', goal: '未设置', duration: '未设置' },
            modules: []
        });
    }

    try {
        const data = fs.readFileSync(OUTLINE_FILE, 'utf8');
        res.json(JSON.parse(data));
    } catch (err) {
        console.error('读取大纲失败:', err);
        res.status(500).json({ error: '读取大纲失败' });
    }
});

// 3. 保存学习大纲
app.post('/api/outline', (req, res) => {
    const { outline } = req.body;

    if (!outline || !outline.modules) {
        return res.status(400).json({ error: '大纲格式无效' });
    }

    try {
        // 确保每个知识点都有 status 字段
        outline.modules.forEach(mod => {
            mod.topics.forEach(topic => {
                if (!topic.status) {
                    topic.status = 'pending';
                }
            });
        });

        fs.writeFileSync(OUTLINE_FILE, JSON.stringify(outline, null, 2), 'utf8');
        updateProgressFromOutline(outline);

        res.json({ success: true, message: '大纲保存成功', outline });
    } catch (err) {
        console.error('保存大纲失败:', err);
        res.status(500).json({ error: '保存大纲失败' });
    }
});

// 4. 获取当前知识点
app.get('/api/current-topic', (req, res) => {
    const { topicId } = req.query;

    if (!topicId) {
        return res.status(400).json({ error: '缺少 topicId 参数' });
    }

    if (!fs.existsSync(OUTLINE_FILE)) {
        return res.status(404).json({ error: '大纲文件不存在' });
    }

    try {
        const outline = JSON.parse(fs.readFileSync(OUTLINE_FILE, 'utf8'));

        let topic = null;
        for (const mod of outline.modules) {
            const found = mod.topics.find(t => t.id === topicId);
            if (found) {
                topic = found;
                break;
            }
        }

        if (!topic) {
            return res.status(404).json({ error: `未找到知识点 ${topicId}` });
        }

        // 确保 status 字段存在
        if (!topic.status) {
            topic.status = 'pending';
        }

        // 兼容两种格式：content 嵌套（旧）和扁平结构（新）
        const content = topic.content || topic;
        const flattenedTopic = {
            id: topic.id,
            title: topic.title,
            status: topic.status,
            note: topic.note,
            explanation: content.explanation,
            examples: content.examples,
            exercise: content.exercise
        };

        res.json(flattenedTopic);
    } catch (err) {
        console.error('读取知识点失败:', err);
        res.status(500).json({ error: '读取知识点失败' });
    }
});

// 5. 保存用户代码
app.post('/api/user-code', (req, res) => {
    const { code } = req.body;

    if (code === undefined) {
        return res.status(400).json({ error: '代码内容不能为空' });
    }

    try {
        fs.writeFileSync(USER_CODE_FILE, code, 'utf8');
        res.json({ success: true, message: '代码保存成功' });
    } catch (err) {
        console.error('保存代码失败:', err);
        res.status(500).json({ error: '保存代码失败' });
    }
});

// 6. 获取用户代码
app.get('/api/user-code', (req, res) => {
    if (!fs.existsSync(USER_CODE_FILE)) {
        return res.json({ code: '// 在此编写 TypeScript 代码\n' });
    }

    try {
        const code = fs.readFileSync(USER_CODE_FILE, 'utf8');
        res.json({ code });
    } catch (err) {
        console.error('读取代码失败:', err);
        res.status(500).json({ error: '读取代码失败' });
    }
});

// 7. 检查代码 (供 AI 使用)
app.post('/api/check-code', (req, res) => {
    const { topicId } = req.body;

    if (!topicId) {
        return res.status(400).json({ error: '缺少 topicId 参数' });
    }

    if (!fs.existsSync(USER_CODE_FILE)) {
        return res.status(404).json({ error: '用户代码不存在' });
    }

    try {
        const code = fs.readFileSync(USER_CODE_FILE, 'utf8');
        res.json({ success: true, code, file: USER_CODE_FILE });
    } catch (err) {
        console.error('检查代码失败:', err);
        res.status(500).json({ error: '检查代码失败' });
    }
});

// 8. 获取学习进度
app.get('/api/progress', (req, res) => {
    if (!fs.existsSync(PROGRESS_FILE)) {
        return res.json({
            summary: { total: 0, completed: 0 },
            modules: []
        });
    }

    try {
        const data = fs.readFileSync(PROGRESS_FILE, 'utf8');
        res.json(JSON.parse(data));
    } catch (err) {
        console.error('读取进度失败:', err);
        res.status(500).json({ error: '读取进度失败' });
    }
});

// 9. 获取当前应该显示的知识点 (前端加载时调用)
app.get('/api/current-topic-display', (req, res) => {
    const CURRENT_TOPIC_FILE = path.join(PLAYGROUND_DIR, 'current-topic-display.json');

    if (!fs.existsSync(CURRENT_TOPIC_FILE)) {
        return res.json({ topicId: null });
    }

    try {
        const data = fs.readFileSync(CURRENT_TOPIC_FILE, 'utf8');
        res.json(JSON.parse(data));
    } catch (err) {
        console.error('读取当前知识点失败:', err);
        res.status(500).json({ error: '读取当前知识点失败' });
    }
});

// 10. 设置当前应该显示的知识点 (AI调用)
app.post('/api/set-current-topic', (req, res) => {
    const { topicId } = req.body;

    if (!topicId) {
        return res.status(400).json({ error: '缺少 topicId 参数' });
    }

    const CURRENT_TOPIC_FILE = path.join(PLAYGROUND_DIR, 'current-topic-display.json');

    try {
        fs.writeFileSync(CURRENT_TOPIC_FILE, JSON.stringify({ topicId }, null, 2), 'utf8');
        res.json({ success: true, message: '当前知识点已设置', topicId });
    } catch (err) {
        console.error('设置当前知识点失败:', err);
        res.status(500).json({ error: '设置当前知识点失败' });
    }
});

// 11. 标记知识点状态 (AI专用)
app.post('/api/complete-topic', (req, res) => {
    const { topicId, status, note } = req.body;

    if (!topicId) {
        return res.status(400).json({ error: '缺少 topicId 参数' });
    }

    if (!fs.existsSync(OUTLINE_FILE)) {
        return res.status(404).json({ error: '大纲文件不存在' });
    }

    try {
        const outline = JSON.parse(fs.readFileSync(OUTLINE_FILE, 'utf8'));

        let found = false;
        outline.modules.forEach(mod => {
            mod.topics.forEach(topic => {
                if (topic.id === topicId) {
                    // 状态可以是: 'pending', 'done', 'note'
                    if (status) {
                        topic.status = status;
                        if (status === 'note' && note) {
                            topic.note = note;
                        }
                    } else {
                        // 默认标记为完成
                        topic.status = 'done';
                    }
                    found = true;
                }
            });
        });

        if (!found) {
            return res.status(404).json({ error: `未找到知识点 ${topicId}` });
        }

        fs.writeFileSync(OUTLINE_FILE, JSON.stringify(outline, null, 2), 'utf8');
        updateProgressFromOutline(outline);

        let total = 0, completed = 0;
        outline.modules.forEach(mod => {
            mod.topics.forEach(topic => {
                total++;
                if (topic.status === 'done') completed++;
            });
        });

        res.json({
            success: true,
            message: `知识点 ${topicId} 状态已更新`,
            summary: { total, completed },
            progress: total > 0 ? Math.round((completed / total) * 100) : 0
        });
    } catch (err) {
        console.error('更新知识点失败:', err);
        res.status(500).json({ error: '更新知识点失败' });
    }
});

// ===== 工具函数 =====

// 从大纲更新进度文件
function updateProgressFromOutline(outline) {
    let total = 0, completed = 0;
    const modules = [];

    outline.modules.forEach(mod => {
        const items = mod.topics.map(topic => {
            total++;
            if (topic.status === 'done') completed++;

            const status = topic.status || 'pending';
            const statusText = {
                'pending': '未学习',
                'done': '已完成',
                'note': topic.note || '备注'
            }[status];

            return {
                id: topic.id,
                title: topic.title,
                status: status,
                statusText: statusText,
                note: topic.note
            };
        });

        modules.push({
            name: mod.title,
            items: items
        });
    });

    const progress = {
        summary: { total, completed },
        modules: modules
    };

    fs.writeFileSync(PROGRESS_FILE, JSON.stringify(progress, null, 2), 'utf8');
}

// ===== 兼容旧接口 =====

app.post('/save', (req, res) => {
    const { code } = req.body;

    if (!code) {
        return res.status(400).json({ error: '代码内容不能为空' });
    }

    try {
        fs.writeFileSync(USER_CODE_FILE, code, 'utf8');
        res.json({ success: true, message: '保存成功' });
    } catch (err) {
        console.error('保存代码失败:', err);
        res.status(500).json({ error: '保存失败' });
    }
});

app.post('/update-progress', (req, res) => {
    // 旧接口不再支持，提示使用新接口
    res.status(400).json({
        error: '此接口已废弃，请使用 /api/complete-topic 接口',
        note: '知识点状态由 AI 管理，前端不可修改'
    });
});

// ===== 启动服务器 =====
app.listen(PORT, () => {
    console.log('');
    console.log('  ╔════════════════════════════════════════════╗');
    console.log('  ║   🚀 TS-Study-Hub 智能学习系统 v1.0       ║');
    console.log('  ╠════════════════════════════════════════════╣');
    console.log('  ║                                          ║');
    console.log('  ║   本地访问: http://localhost:3000          ║');
    console.log('  ║                                          ║');
    console.log('  ║   配合 Claude Code AI 导师使用            ║');
    console.log('  ║                                          ║');
    console.log('  ╚════════════════════════════════════════════╝');
    console.log('');
    console.log('  💡 使用流程:');
    console.log('     1. 在终端中告诉 AI 你的学习需求');
    console.log('     2. AI 会为你定制学习大纲');
    console.log('     3. 确认大纲后开始学习');
    console.log('');
    console.log('  📊 知识点状态:');
    console.log('     - pending: 未学习 (灰色)');
    console.log('     - done: 已完成 (绿色，仅AI可标记)');
    console.log('     - note: 备注 (黄色，AI可添加自定义文本)');
    console.log('');
    console.log('  使用 Ctrl+C 停止服务器');
    console.log('');
});

process.on('SIGINT', () => {
    console.log('\n\n  👋 TS-Study-Hub 正在关闭...\n');
    process.exit(0);
});
