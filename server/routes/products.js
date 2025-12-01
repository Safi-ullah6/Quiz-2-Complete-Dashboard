import express from "express";
import mongoose from "mongoose";
import Product from "../models/Product.js";
import auth from "../middleware/auth.js";
import { requireAdmin } from "../middleware/requireRole.js";

const router = express.Router();

/**
 * GET / - list products with filters, pagination, search
 * Query params: page, limit, category, featured, minPrice, maxPrice, sort, q
 */
router.get("/", async (req, res) => {
  try {
    const page = Math.max(1, parseInt(req.query.page) || 1);
    const limit = Math.max(1, parseInt(req.query.limit) || 12);
    const skip = (page - 1) * limit;

    const filter = {};
    if (req.query.category) filter.category = req.query.category;
    if (req.query.featured !== undefined)
      filter.featured = req.query.featured === "true";
    if (req.query.minPrice || req.query.maxPrice) {
      filter.price = {};
      if (req.query.minPrice) filter.price.$gte = Number(req.query.minPrice);
      if (req.query.maxPrice) filter.price.$lte = Number(req.query.maxPrice);
    }
    if (req.query.q) {
      const q = req.query.q.trim();
      filter.$or = [
        { title: new RegExp(q, "i") },
        { description: new RegExp(q, "i") },
      ];
    }

    // Sorting
    let sort = "-createdAt";
    if (req.query.sort) {
      // allow passing 'price' or '-price' or 'createdAt'
      sort = req.query.sort;
    }

    const [products, total] = await Promise.all([
      Product.find(filter).sort(sort).skip(skip).limit(limit).exec(),
      Product.countDocuments(filter).exec(),
    ]);

    const totalPages = Math.ceil(total / limit) || 1;

    return res.json({ products, total, page, totalPages });
  } catch (err) {
    console.error("GET /api/products error:", err);
    return res.status(500).json({ error: "Server error" });
  }
});

/**
 * GET /:id - get product by id or slug
 */
router.get("/:id", async (req, res) => {
  try {
    const { id } = req.params;
    let product = null;

    if (mongoose.Types.ObjectId.isValid(id)) {
      product = await Product.findById(id).exec();
    }

    if (!product) {
      product = await Product.findOne({ slug: id }).exec();
    }

    if (!product) return res.status(404).json({ error: "Product not found" });

    return res.json({ product });
  } catch (err) {
    console.error("GET /api/products/:id error:", err);
    return res.status(500).json({ error: "Server error" });
  }
});

/**
 * POST / - create product (admin only)
 */
router.post("/", auth, requireAdmin, async (req, res) => {
  try {
    const {
      title,
      slug,
      description,
      category,
      price,
      images,
      stock,
      sizes,
      colors,
      featured,
    } = req.body || {};

    if (!title || !description || price === undefined) {
      return res
        .status(400)
        .json({ error: "title, description and price are required" });
    }

    if (Number(price) < 0) {
      return res.status(400).json({ error: "Price cannot be negative" });
    }
    if (stock !== undefined && Number(stock) < 0) {
      return res.status(400).json({ error: "Stock cannot be negative" });
    }

    // Filter empty image URLs
    const validImages = (Array.isArray(images) ? images : images ? [images] : [])
      .filter(url => typeof url === 'string' && url.trim().length > 0);

    const product = new Product({
      title,
      slug,
      description,
      category,
      price,
      images: validImages,
      stock: Number(stock) || 0,
      sizes: Array.isArray(sizes) ? sizes : sizes ? [sizes] : [],
      colors: Array.isArray(colors) ? colors : colors ? [colors] : [],
      featured: Boolean(featured),
    });

    await product.save();
    return res.status(201).json({ product });
  } catch (err) {
    console.error("POST /api/products error:", err);
    if (err.code === 11000 && err.keyValue && err.keyValue.slug) {
      return res.status(409).json({ error: "Slug already in use" });
    }
    if (err.name === "ValidationError") {
      const messages = Object.values(err.errors).map((e) => e.message);
      return res.status(400).json({ error: messages.join(", ") });
    }
    return res.status(500).json({ error: "Server error" });
  }
});

/**
 * PUT /:id - update product (admin only)
 */
router.put("/:id", auth, requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id))
      return res.status(400).json({ error: "Invalid product id" });

    const updates = { ...req.body };

    // Validate negative values if provided
    if (updates.price !== undefined && Number(updates.price) < 0) {
      return res.status(400).json({ error: "Price cannot be negative" });
    }
    if (updates.stock !== undefined && Number(updates.stock) < 0) {
      return res.status(400).json({ error: "Stock cannot be negative" });
    }

    if (updates.images) {
      if (!Array.isArray(updates.images)) updates.images = [updates.images];
      updates.images = updates.images.filter(url => typeof url === 'string' && url.trim().length > 0);
    }
    if (updates.sizes && !Array.isArray(updates.sizes)) {
      updates.sizes = [updates.sizes];
    }
    if (updates.colors && !Array.isArray(updates.colors)) {
      updates.colors = [updates.colors];
    }

    const product = await Product.findByIdAndUpdate(id, updates, {
      new: true,
      runValidators: true,
    }).exec();

    if (!product) return res.status(404).json({ error: "Product not found" });
    return res.json({ product });
  } catch (err) {
    console.error("PUT /api/products/:id error:", err);
    if (err.code === 11000 && err.keyValue && err.keyValue.slug) {
      return res.status(409).json({ error: "Slug already in use" });
    }
    if (err.name === "ValidationError") {
      const messages = Object.values(err.errors).map((e) => e.message);
      return res.status(400).json({ error: messages.join(", ") });
    }
    return res.status(500).json({ error: "Server error" });
  }
});

/**
 * DELETE /:id - delete product (admin only)
 */
router.delete("/:id", auth, requireAdmin, async (req, res) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id))
      return res.status(400).json({ error: "Invalid product id" });

    const product = await Product.findByIdAndDelete(id).exec();
    if (!product) return res.status(404).json({ error: "Product not found" });
    return res.json({ success: true });
  } catch (err) {
    console.error("DELETE /api/products/:id error:", err);
    return res.status(500).json({ error: "Server error" });
  }
});

export default router;
