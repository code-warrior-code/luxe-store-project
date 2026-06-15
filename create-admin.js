const db = require('better-sqlite3')('luxe.db');
const bcrypt = require('bcryptjs');

const email = 'admin@luxe.com';
const password = 'Admin@123';
const name = 'Super Admin';

try {
    const hashedPassword = bcrypt.hashSync(password, 12);
    
    const existing = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
    
    if (existing) {
        db.prepare('UPDATE users SET password_hash = ?, is_admin = 1 WHERE email = ?').run(hashedPassword, email);
        console.log('[SUCCESS] Updated existing user to admin:', email);
    } else {
        const stmt = db.prepare(`
            INSERT INTO users (name, email, password_hash, is_admin, created_at) 
            VALUES (?, ?, ?, 1, datetime('now'))
        `);
        stmt.run(name, email, hashedPassword);
        console.log('[SUCCESS] New admin user created successfully!');
    }
    
    const verify = db.prepare('SELECT name, email, is_admin FROM users WHERE email = ?').get(email);
    console.log('Verification:', verify);
    console.log('\nLogin Credentials:');
    console.log('Email:', email);
    console.log('Password:', password);
    
} catch (error) {
    console.error('[ERROR]', error.message);
}