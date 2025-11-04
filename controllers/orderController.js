import db from "../config/db.js";

// 🟢 Create Order (User)
export const createOrder = (req, res) => {
  const { customer_name, customer_email, total_amount, status } = req.body;

  if (!customer_name || !customer_email || !total_amount) {
    return res.status(400).json({ status: false, message: "Missing required fields" });
  }

  const sql = `
    INSERT INTO orders (customer_name, customer_email, total_amount, status, created_at)
    VALUES (?, ?, ?, ?, NOW())
  `;

  db.query(sql, [customer_name, customer_email, total_amount, status || "Pending"], (err, result) => {
    if (err) {
      console.error("Error creating order:", err);
      return res.status(500).json({ status: false, message: "Database error" });
    }

    res.json({ status: true, message: "✅ Order placed successfully", orderId: result.insertId });
  });
};

// 🟣 Get All Orders (Admin only)
export const getAllOrders = (req, res) => {
  const sql = `SELECT * FROM orders ORDER BY created_at DESC`;

  db.query(sql, (err, result) => {
    if (err) {
      console.error("Error fetching orders:", err);
      return res.status(500).json({ status: false, message: "Database error" });
    }

    res.json(result);
  });
};

// 🟡 Get Single Order by ID
export const getOrderById = (req, res) => {
  const { id } = req.params;

  const sql = `SELECT * FROM orders WHERE id = ?`;
  db.query(sql, [id], (err, result) => {
    if (err) {
      return res.status(500).json({ status: false, message: "Database error" });
    }

    if (result.length === 0) {
      return res.status(404).json({ status: false, message: "Order not found" });
    }

    res.json(result[0]);
  });
};

// 🔵 Update Order Status (Admin)
export const updateOrderStatus = (req, res) => {
  const { id } = req.params;
  const { status } = req.body;

  const sql = `UPDATE orders SET status = ? WHERE id = ?`;
  db.query(sql, [status, id], (err, result) => {
    if (err) {
      console.error("Error updating status:", err);
      return res.status(500).json({ status: false, message: "Database error" });
    }

    res.json({ status: true, message: "✅ Order status updated successfully" });
  });
};

// 🔴 Delete Order (Admin)
export const deleteOrder = (req, res) => {
  const { id } = req.params;

  const sql = `DELETE FROM orders WHERE id = ?`;
  db.query(sql, [id], (err, result) => {
    if (err) {
      return res.status(500).json({ status: false, message: "Database error" });
    }

    res.json({ status: true, message: "🗑️ Order deleted successfully" });
  });
};
