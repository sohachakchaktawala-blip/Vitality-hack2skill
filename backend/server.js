const express = require('express');
const cors = require('cors');
const sqlite3 = require('sqlite3').verbose();
const app = express();

app.use(cors());
app.use(express.json());

const db = new sqlite3.Database('./vitality.db', (err) => {
    if (err) console.error("Database connection error: ", err.message);
    else console.log('Connected to sqlite database.');
});

// Configure table
db.serialize(() => {
    db.run(`CREATE TABLE IF NOT EXISTS posts (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        user TEXT,
        avatar TEXT,
        time TEXT,
        image TEXT,
        content TEXT,
        likes INTEGER,
        comments INTEGER
    )`);

    // Insert fallback dummy data
    db.get('SELECT COUNT(*) as count FROM posts', (err, row) => {
        if (row && row.count === 0) {
            const insert = db.prepare('INSERT INTO posts (user, avatar, time, image, content, likes, comments) VALUES (?, ?, ?, ?, ?, ?, ?)');
            insert.run('Sarah Jenkins', 'https://i.pravatar.cc/150?img=5', '2 hours ago', 'https://images.unsplash.com/photo-1547496502-affa22d38842?auto=format&fit=crop&q=80&w=800', 'Just tried the zero-waste broccoli soup recipe from the AI suggestion! It was absolutely amazing 🥦💚 #ZeroWaste #HealthyLifestyle', 124, 12);
            insert.run('Michael Chang', 'https://i.pravatar.cc/150?img=12', '5 hours ago', 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?auto=format&fit=crop&q=80&w=800', 'Hit my daily 10k steps and prepped this incredible Quinoa Salad! Vitality really keeps me motivated. Who else is hitting their targets today? 🏃‍♂️🥗', 89, 4);
            insert.run('Elena Rodriguez', 'https://i.pravatar.cc/150?img=9', '8 hours ago', 'https://images.unsplash.com/photo-1490645935967-10de6ba17061?auto=format&fit=crop&q=80&w=800', 'Avocado toast is completely overrated until you add the right spices! Used the Vault fact about turmeric to give this an anti-inflammatory boost ✨🥑', 342, 28);
            insert.finalize();
        }
    });

    // Create a pantry table
    db.run(`CREATE TABLE IF NOT EXISTS pantry (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        icon TEXT,
        category TEXT
    )`);
});

// Routes
app.get('/', (req, res) => {
    res.send('<h1>Vitality API Backend is successfully running! ✅</h1><p>Visit /api/posts to see the JSON data.</p>');
});

app.get('/api/posts', (req, res) => {
    db.all('SELECT * FROM posts ORDER BY id DESC', [], (err, rows) => {
        if (err) res.status(500).json({ error: err.message });
        else res.json(rows);
    });
});

app.post('/api/posts', (req, res) => {
    const { user, avatar, time, image, content, likes, comments } = req.body;
    db.run('INSERT INTO posts (user, avatar, time, image, content, likes, comments) VALUES (?, ?, ?, ?, ?, ?, ?)',
        [user, avatar, time, image, content, likes || 0, comments || 0],
        function(err) {
            if (err) res.status(500).json({ error: err.message });
            else res.json({ id: this.lastID });
        }
    );
});

// Like endpoint
app.post('/api/posts/:id/like', (req, res) => {
    db.run('UPDATE posts SET likes = likes + 1 WHERE id = ?', [req.params.id], function(err) {
        if (err) res.status(500).json({ error: err.message });
        else res.json({ success: true });
    });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, '0.0.0.0', () => {
    console.log(`Backend server is successfully running on port ${PORT}...`);
});
