const db = require('better-sqlite3')('luxe.db');

try {
    const user = db.prepare('SELECT name, email, is_admin FROM users WHERE email = ?').get('admin@luxe.com');
    
    if (user) {
        console.log('User found:');
        console.log('Name:', user.name);
        console.log('Email:', user.email);
        console.log('Is Admin:', user.is_admin);
    } else {
        console.log('No user found with email: admin@luxe.com');
    }
} catch (error) {
    console.error('Error:', error.message);
}