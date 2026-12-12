 // My Products API for the Codepeech bootcamp  
// I'm keeping the products in an array for now, no database yet (that's Day 5!)

const express = require("express");
const cors = require("cors");

const app = express();
const PORT = 3000;

// cors lets my React frontend call this API later
app.use(cors());
// this lets me read JSON from the request body
app.use(express.json());

// my starting products
let products = [
  { id: 1, name: "School shoes", price: 450 },
  { id: 2, name: "Lunch box", price: 120 },
];
let nextId = 3;

// GET all products
app.get("/api/products", (req, res) => {
  res.status(200).json(products);
});

// GET one product by id
app.get("/api/products/:id", (req, res) => {
  const product = products.find((p) => p.id === Number(req.params.id));

  // if I can't find it, I send 404 Not Found
  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }
  res.status(200).json(product);
});

// POST create a new product
app.post("/api/products", (req, res) => {
  const { name, price } = req.body;

  // basic validation, I don't want empty names or prices that aren't numbers
  if (!name || typeof price !== "number") {
    return res.status(400).json({ error: "Name and a numeric price are required" });
  }

  const newProduct = { id: nextId++, name, price };
  products.push(newProduct);

  // 201 means Created
  res.status(201).json(newProduct);
});

// PUT update a product (replaces the name and price)
app.put("/api/products/:id", (req, res) => {
  const product = products.find((p) => p.id === Number(req.params.id));
  if (!product) {
    return res.status(404).json({ error: "Product not found" });
  }

  const { name, price } = req.body;
  if (!name || typeof price !== "number") {
    return res.status(400).json({ error: "Name and a numeric price are required" });
  }

  product.name = name;
  product.price = price;
  res.status(200).json(product);
});

// DELETE a product
app.delete("/api/products/:id", (req, res) => {
  const exists = products.some((p) => p.id === Number(req.params.id));
  if (!exists) {
    return res.status(404).json({ error: "Product not found" });
  }

  products = products.filter((p) => p.id !== Number(req.params.id));

  // 204 means it worked but there's nothing to send back
  res.status(204).send();
});

app.listen(PORT, () => {
  console.log(`My Products API is running on http://localhost:${PORT}`);
});
