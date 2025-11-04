import db from "../config/db.js";

/**
 * ✅ Get all products
 */
export const getProducts = (req, res) => {
  const sql = "SELECT * FROM products WHERE deleted_at IS NULL";
  db.query(sql, (err, result) => {
    if (err) {
      console.error("Error fetching products:", err);
      return res.status(500).json({ status: false, message: "Error fetching products." });
    }

    res.json({
      status: true,
      message: "All products fetched successfully.",
      products: result,
    });
  });
};

/**
 * ✅ Add product (Protected)
 */
export const addProduct = (req, res) => {
  const { name, description, price, stock, sku, image } = req.body;

  if (!name || !price || !stock || !sku) {
    return res.status(400).json({
      status: false,
      message: "Missing required fields (name, price, stock, sku).",
    });
  }

  const insertQuery = `
    INSERT INTO products (name, description, price, stock, sku, image, created_at)
    VALUES (?, ?, ?, ?, ?, ?, NOW())
  `;

  db.query(insertQuery, [name, description, price, stock, sku, image], (err, result) => {
    if (err) {
      console.error("Error inserting product:", err);
      return res.status(500).json({ status: false, message: "Failed to add product." });
    }

    res.status(201).json({
      status: true,
      message: "✅ Product added successfully.",
      productId: result.insertId,
    });
  });
};

// ✅ Get Single Product by ID
export const getProductById = (req, res) => {
  const { id } = req.params;

  const sql = "SELECT * FROM products WHERE id = ?";
  db.query(sql, [id], (err, result) => {
    if (err) {
      return res.status(500).json({ status: false, message: "Database error", error: err });
    }

    if (result.length === 0) {
      return res.status(404).json({ status: false, message: "Product not found" });
    }

    res.json({ status: true, product: result[0] });
  });
};

/**
 * ✅ Update product dynamically using ID (Protected)
 */


export const updateProduct = (req, res) => {
  const { id } = req.params;
  const { name, description, price, stock, sku, image } = req.body;

  const sql = `
    UPDATE products
    SET name=?, description=?, price=?, stock=?, sku=?, image=?
    WHERE id=?
  `;

  db.query(sql, [name, description, price, stock, sku, image, id], (err, result) => {
    if (err) return res.status(500).json({ status: false, message: "Something went wrong" });

    res.json({ status: true, message: "Product Updated ✅" });
  });
};

/**
 * ✅ Delete product (Protected)
 */
export const deleteProduct = (req, res) => {
  const { id } = req.params;

  if (!id) {
    return res.status(400).json({ status: false, message: "Product ID is required in URL." });
  }

  const deleteQuery = `
    UPDATE products 
    SET deleted_at = NOW() 
    WHERE id = ?
  `;

  db.query(deleteQuery, [id], (err, result) => {
    if (err) {
      console.error("Error deleting product:", err);
      return res.status(500).json({ status: false, message: "Failed to delete product." });
    }

    if (result.affectedRows === 0) {
      return res.status(404).json({ status: false, message: "Product not found." });
    }

    res.json({ status: true, message: "🗑️ Product deleted successfully (soft delete)." });
  });
};
