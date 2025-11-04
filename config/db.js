import mysql from "mysql2";

const database = mysql.createConnection({
  host: "localhost",
  user: "root",
  password: "", // your MySQL password
  database: "mern_2025",
});

database.connect((err) => {
  if (err) {
    console.error("❌ MySQL Connection Error:", err);
  } else {
    console.log("✅ MySQL Connected Successfully!");
  }
});

export default database;
