import express from "express";
import mongoose from "mongoose";
import auth from "../middleware/auth.js";
import { requireAdmin } from "../middleware/requireRole.js";
import Product from "../models/Product.js";
import Order from "../models/Order.js";
import User from "../models/User.js";

const router = express.Router();

/** GET /api/admin/metrics */
router.get("/metrics", auth, requireAdmin, async (req, res) => {
  try {
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const [
      totalProducts,
      totalOrders,
      totalRevenueAgg,
      totalUsers,
      todayOrders,
      todayRevenueAgg,
      lowStockCount,
      pendingOrders,
    ] = await Promise.all([
      Product.countDocuments().exec(),
      Order.countDocuments().exec(),
      Order.aggregate([
        { $group: { _id: null, total: { $sum: "$totalAmount" } } },
      ]).exec(),
      User.countDocuments().exec(),
      Order.countDocuments({ createdAt: { $gte: today } }).exec(),
      Order.aggregate([
        { $match: { createdAt: { $gte: today } } },
        { $group: { _id: null, total: { $sum: "$totalAmount" } } },
      ]).exec(),
      Product.countDocuments({ stock: { $lt: 10 } }).exec(),
      Order.countDocuments({ status: "pending" }).exec(),
    ]);

    const totalRevenue = (totalRevenueAgg && totalRevenueAgg[0] && totalRevenueAgg[0].total) || 0;
    const todayRevenue = (todayRevenueAgg && todayRevenueAgg[0] && todayRevenueAgg[0].total) || 0;

    return res.json({
      totalProducts,
      totalOrders,
      totalRevenue,
      totalUsers,
      todayOrders,
      todayRevenue,
      lowStockCount,
      pendingOrders,
    });
  } catch (err) {
    console.error("GET /api/admin/metrics error:", err);
    return res.status(500).json({ error: "Server error" });
  }
});

/** GET /api/admin/recent-orders */
router.get("/recent-orders", auth, requireAdmin, async (req, res) => {
  try {
    const orders = await Order.find()
      .populate("user", "name email")
      .populate("products.product", "title images")
      .sort({ createdAt: -1 })
      .limit(10)
      .exec();

    return res.json({ orders });
  } catch (err) {
    console.error("GET /api/admin/recent-orders error:", err);
    return res.status(500).json({ error: "Server error" });
  }
});

/** GET /api/admin/low-stock */
router.get("/low-stock", auth, requireAdmin, async (req, res) => {
  try {
    const products = await Product.find({ stock: { $lt: 10 } })
      .select("title stock category price")
      .sort({ stock: 1 })
      .exec();
    return res.json({ products });
  } catch (err) {
    console.error("GET /api/admin/low-stock error:", err);
    return res.status(500).json({ error: "Server error" });
  }
});

/** GET /api/admin/sales-chart?days=30 */
router.get("/sales-chart", auth, requireAdmin, async (req, res) => {
  try {
    const days = Math.max(1, Number(req.query.days) || 30);
    const start = new Date();
    start.setDate(start.getDate() - (days - 1));
    start.setHours(0, 0, 0, 0);

    const agg = await Order.aggregate([
      { $match: { createdAt: { $gte: start } } },
      {
        $group: {
          _id: { $dateToString: { format: "%Y-%m-%d", date: "$createdAt" } },
          orderCount: { $sum: 1 },
          revenue: { $sum: "$totalAmount" },
        },
      },
      { $sort: { _id: 1 } },
    ]).exec();

    // Fill missing dates with zeroes for continuity
    const resultsMap = {};
    agg.forEach((r) => (resultsMap[r._id] = { orderCount: r.orderCount, revenue: r.revenue }));

    const out = [];
    for (let i = 0; i < days; i++) {
      const d = new Date(start);
      d.setDate(start.getDate() + i);
      const key = d.toISOString().slice(0, 10);
      out.push({ date: key, orderCount: (resultsMap[key] && resultsMap[key].orderCount) || 0, revenue: (resultsMap[key] && resultsMap[key].revenue) || 0 });
    }

    return res.json({ data: out });
  } catch (err) {
    console.error("GET /api/admin/sales-chart error:", err);
    return res.status(500).json({ error: "Server error" });
  }
});

export default router;
