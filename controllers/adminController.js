import jwt from 'jsonwebtoken';
import database from '../config/db.js';

const JWT_SECRET = "@jdjjsdfsahjs"; 
const JWT_EXPIRES_IN = '1h';

/**
 * Admin Registration
 */
export const registerAdmin = (req, res) => {
  const { name, email, password } = req.body;

  if (!name || !email || !password) {
    return res.status(400).json({ message: 'All fields are required.' });
  }

  const checkEmailSQL = 'SELECT * FROM admins WHERE email = ?';
  database.query(checkEmailSQL, [email], (err, result) => {
    if (err) return res.status(500).json({ message: 'Server error.' });

    if (result.length > 0) {
      return res.status(400).json({ message: 'Email already exists.' });
    }

    const insertSQL = 'INSERT INTO admins (name, email, password, created_at) VALUES (?, ?, ?, NOW())';
    database.query(insertSQL, [name, email, password], (err) => {
      if (err) return res.status(500).json({ message: 'Failed to register admin.' });

      return res.status(201).json({ message: '✅ Admin registered successfully.' });
    });
  });
};

/**
 * Admin Login
 */
export const adminLogin = (req, res) => {
  const { email, password } = req.body;

  if (!email || !password)
    return res.status(400).json({ message: 'Email and password are required.' });

  const sql = 'SELECT * FROM admins WHERE email = ?';
  database.query(sql, [email], (err, result) => {
    if (err) return res.status(500).json({ message: 'Server error.' });
    if (result.length === 0)
      return res.status(401).json({ message: 'Invalid email or password.' });

    const admin = result[0];

    if (password !== admin.password)
      return res.status(401).json({ message: 'Invalid email or password.' });

    const token = jwt.sign({ id: admin.id, email: admin.email }, JWT_SECRET, {
      expiresIn: JWT_EXPIRES_IN,
    });

    res.status(200).json({
      message: '✅ Admin login successful',
      token,
      admin: { id: admin.id, name: admin.name, email: admin.email },
    });
  });
};
