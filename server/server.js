const express = require('express');
const fs = require('fs');
const path = require('path');
const cors = require('cors');
const app = express();
const PORT = 3000;

// Middleware
app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, '..')));

// Đường dẫn đến file dữ liệu
const DATA_DIR = path.join(__dirname, 'data');
const LEADERBOARD_FILE = path.join(DATA_DIR, 'leaderboard.json');
const USERS_FILE = path.join(DATA_DIR, 'users.json');

// Đảm bảo thư mục data tồn tại
if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
}

// Tạo file leaderboard.json nếu chưa tồn tại
if (!fs.existsSync(LEADERBOARD_FILE)) {
    fs.writeFileSync(LEADERBOARD_FILE, JSON.stringify({ leaderboard: [] }));
}

// Tạo file users.json nếu chưa tồn tại
if (!fs.existsSync(USERS_FILE)) {
    fs.writeFileSync(USERS_FILE, JSON.stringify({ users: [] }));
}

// API lấy dữ liệu bảng xếp hạng
app.get('/api/leaderboard', (req, res) => {
    try {
        const data = JSON.parse(fs.readFileSync(LEADERBOARD_FILE, 'utf8'));
        res.json(data);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// API thêm điểm vào bảng xếp hạng
app.post('/api/leaderboard', (req, res) => {
    try {
        const { username, score, level } = req.body;
        
        // Kiểm tra dữ liệu
        if (!username || !score) {
            return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        }
        
        // Đọc dữ liệu hiện tại
        const leaderboardData = JSON.parse(fs.readFileSync(LEADERBOARD_FILE, 'utf8'));
        
        // Thêm điểm mới
        leaderboardData.leaderboard.push({
            username,
            score,
            level: level || 1,
            timestamp: new Date().toISOString()
        });
        
        // Sắp xếp theo điểm giảm dần
        leaderboardData.leaderboard.sort((a, b) => b.score - a.score);
        
        // Giới hạn chỉ lưu top 100
        leaderboardData.leaderboard = leaderboardData.leaderboard.slice(0, 100);
        
        // Lưu lại dữ liệu
        fs.writeFileSync(LEADERBOARD_FILE, JSON.stringify(leaderboardData, null, 2));
        
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// API lưu dữ liệu người dùng
app.post('/api/users', (req, res) => {
    try {
        const { username, level, coins, hearts, currentLevel } = req.body;
        
        // Kiểm tra dữ liệu
        if (!username) {
            return res.status(400).json({ error: 'Dữ liệu không hợp lệ' });
        }
        
        // Đọc dữ liệu hiện tại
        const usersData = JSON.parse(fs.readFileSync(USERS_FILE, 'utf8'));
        
        // Kiểm tra xem người dùng đã tồn tại chưa
        const existingUserIndex = usersData.users.findIndex(user => user.username === username);
        
        if (existingUserIndex !== -1) {
            // Cập nhật dữ liệu người dùng
            usersData.users[existingUserIndex] = {
                ...usersData.users[existingUserIndex],
                level: level || usersData.users[existingUserIndex].level,
                coins: coins || usersData.users[existingUserIndex].coins,
                hearts: hearts || usersData.users[existingUserIndex].hearts,
                currentLevel: currentLevel || usersData.users[existingUserIndex].currentLevel,
                lastUpdated: new Date().toISOString()
            };
        } else {
            // Thêm người dùng mới
            usersData.users.push({
                username,
                level: level || 1,
                coins: coins || 0,
                hearts: hearts || 3,
                currentLevel: currentLevel || 1,
                created: new Date().toISOString(),
                lastUpdated: new Date().toISOString()
            });
        }
        
        // Lưu lại dữ liệu
        fs.writeFileSync(USERS_FILE, JSON.stringify(usersData, null, 2));
        
        res.json({ success: true });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// API lấy dữ liệu người dùng
app.get('/api/users/:username', (req, res) => {
    try {
        const { username } = req.params;
        
        // Đọc dữ liệu hiện tại
        const usersData = JSON.parse(fs.readFileSync(USERS_FILE, 'utf8'));
        
        // Tìm người dùng
        const user = usersData.users.find(user => user.username === username);
        
        if (user) {
            res.json(user);
        } else {
            res.status(404).json({ error: 'Không tìm thấy người dùng' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

// Khởi động server
app.listen(PORT, () => {
    console.log(`Server đang chạy tại http://localhost:${PORT}`);
});