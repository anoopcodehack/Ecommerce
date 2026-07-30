const express = require("express");
const cors = require("cors");
const pool = require("./db");

const app = express();

app.use(cors());
app.use(express.json());

// Home
app.get("/", (req, res) => {
  res.send("Welcome to E-Commerce API");
});

// Get all products
app.get("/products", async (req, res) => {
  try {
    const result = await pool.query("SELECT * FROM products");
    res.json(result.rows);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server Error" });
  }
});

// Get one product
app.get("/products/:id", async (req, res) => {
  try {
    const result = await pool.query(
      "SELECT * FROM products WHERE id=$1",
      [req.params.id]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ message: "Product not found" });
    }

    res.json(result.rows[0]);
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server Error" });
  }
});

// Add product
app.post("/products", async (req, res) => {
  try {
    const { name, price, category, stock } = req.body;

    await pool.query(
      "INSERT INTO products(name,price,category,stock) VALUES($1,$2,$3,$4)",
      [name, price, category, stock]
    );

    res.status(201).json({
      message: "Product Added Successfully",
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server Error" });
  }
});

// Update product
app.put("/products/:id", async (req, res) => {
  try {
    const { name, price, category, stock } = req.body;

    await pool.query(
      "UPDATE products SET name=$1,price=$2,category=$3,stock=$4 WHERE id=$5",
      [name, price, category, stock, req.params.id]
    );

    res.json({
      message: "Product Updated Successfully",
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server Error" });
  }
});

// Delete product
app.delete("/products/:id", async (req, res) => {
  try {
    await pool.query(
      "DELETE FROM products WHERE id=$1",
      [req.params.id]
    );

    res.json({
      message: "Product Deleted Successfully",
    });
  } catch (err) {
    console.log(err);
    res.status(500).json({ message: "Server Error" });
  }
});

app.listen(5000, () => {
  console.log("Server running on port 5000");
});