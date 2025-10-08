import express from "express";
import bodyParser from "body-parser";
import dotenv from "dotenv";
import productRoutes from "./routes/productRoutes.js";
import logger from "./middleware/logger.js";
import errorHandler from "./middleware/errorHandler.js";
import auth from "./middleware/auth.js";

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

// 🔹 Middleware
app.use(bodyParser.json());
app.use(logger);
app.use(auth);

// 🔹 Routes
app.use("/api/products", productRoutes);

// 🔹 Root endpoint
app.get("/", (req, res) => {
  res.send("Hello World");
});

// 🔹 Error handler (global)
app.use(errorHandler);

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
