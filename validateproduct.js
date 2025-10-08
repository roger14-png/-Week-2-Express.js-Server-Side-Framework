import { ValidationError } from "../utils/errors.js";

const validateProduct = (req, res, next) => {
  const { name, description, price, category, inStock } = req.body;

  if (!name || !description || price == null || !category || inStock == null) {
    return next(new ValidationError("Missing required fields"));
  }
  if (typeof price !== "number" || typeof inStock !== "boolean") {
    return next(new ValidationError("Invalid data types"));
  }
  next();
};
export default validateProduct;
