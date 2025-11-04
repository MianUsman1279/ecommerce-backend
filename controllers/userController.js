import database from '../config/db.js';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
// import dotenv from 'dotenv';


// ✅ REGISTER API (with check if email already exists)

export const registerUser = async (req, res) => {
  try {
    const { name, email, password, dob, phone_number, address, gender } = req.body;
    console.log("📥 Incoming Register Data:", req.body);

    if (!name || !email || !password) {
      return res.status(400).json({ message: "Name, email, and password are required." });
    }

    // ✅ Check if user exists
    const checkEmailSQL = "SELECT * FROM users WHERE email = ?";
    database.query(checkEmailSQL, [email], async (error, results) => {
      if (error) {
        console.error("❌ Email Check Error:", error);
        return res.status(500).json({ message: "Database query failed during email check." });
      }

      if (results.length > 0) {
        return res.status(409).json({ message: "User already registered with this email." });
      }

      // ✅ Hash password
      const hashedPassword = await bcrypt.hash(password, 10);

      // ✅ Insert user
      const insertSQL = `
        INSERT INTO users (name, email, password, dob, gender, phone_number, address, created_at)
        VALUES (?, ?, ?, ?, ?, ?, ?, NOW())
      `;

      database.query(
        insertSQL,
        [name, email, hashedPassword, dob || null, gender || null, phone_number || null, address || null],
        (insertError, result) => {
          if (insertError) {
            console.error("❌ Insert Error:", insertError);
            return res.status(500).json({
              message: insertError.sqlMessage || "Database insert failed.",
            });
          }

          console.log("✅ User Registered:", email);
          return res.status(201).json({
            success: true,
            message: "User registered successfully!",
            userId: result.insertId,
          });
        }
      );
    });
  } catch (err) {
    console.error("🔥 Unexpected error:", err);
    return res.status(500).json({ message: "Internal server error.", error: err.message });
  }
};


// ✅ LOGIN API (with proper error handling)
export const loginUser= (req, res) => {
  try {
    const { email, password } = req.body;

    // ✅ Step 1: Validate inputs
    if (!email || !password) {
      return res.status(400).json({ message: '⚠️ Email and password are required.' });
    }

    // ✅ Step 2: Check user credentials (select by email, then compare)
    const sql = 'SELECT * FROM users WHERE email = ?';
    database.query(sql, [email], async (error, results) => {
      if (error) {
        console.error('❌ Error during login:', error.message);
        return res.status(500).json({ message: 'Server error during login.' });
      }
      if (results.length === 0) {
        return res.status(401).json({ message: '❌ Invalid email or password.' });
      }

      const user = results[0];

      // Compare entered password with stored hashed password
      const isMatch = await bcrypt.compare(password, user.password);

      if (!isMatch) {
        return res.status(401).json({ message: '❌ Invalid email or password.' });
      }
      
      const token=jwt.sign({id:user.id, email:user.email}, process.env.JWT_SECRET,{expiresIn:'1h'})

      console.log(`✅ Login successful for: ${email}`);
      return res.status(200).json({status:true, message: '✅ Login successful!',token });
    });
  } catch (err) {
    console.error('🔥 Unexpected error during login:', err.message);
    return res.status(500).json({ message: 'Internal server error during login.' });
  }
}

// export default { registerUser, loginUser };
