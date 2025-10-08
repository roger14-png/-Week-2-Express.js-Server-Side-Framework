import express from "express";

const router = express.Router();

// 🧭 GET /api/products - List all products
router.get("/", (req, res) => {
  res.json([
    {
      id: "1",
      name: "Sample Product",
      description: "This is a sample product",
      price: 99.99,
      category: "general",
      inStock: true,
    },
  ]);
});

// 🧭 GET /api/products/:id - Get product by ID
router.get("/:id", (req, res) => {
  const { id } = req.params;
  res.json({ message: `Product with ID: ${id}` });
});

// 🧭 POST /api/products - Create a new product
router.post("/", (req, res) => {
  const newProduct = req.body;
  res.status(201).json({ message: "Product created", product: newProduct });
});

// 🧭 PUT /api/products/:id - Update product
router.put("/:id", (req, res) => {
  const { id } = req.params;
  const updatedData = req.body;
  res.json({ message: `Product ${id} updated`, updatedData });
});

// 🧭 DELETE /api/products/:id - Delete product
router.delete("/:id", (req, res) => {
  const { id } = req.params;
  res.json({ message: `Product ${id} deleted` });
});

export default router;

