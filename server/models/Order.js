import mongoose from "mongoose";
import crypto from "crypto";

const { Schema, model } = mongoose;

function generateOrderNumber() {
  const ts = Date.now();
  const rnd = crypto.randomBytes(3).toString("hex");
  return `ORD-${ts}-${rnd}`;
}

const orderProductSchema = new Schema(
  {
    product: { type: Schema.Types.ObjectId, ref: "Product", required: true },
    quantity: { type: Number, required: true, min: 1 },
    price: { type: Number, required: true, min: 0 },
  },
  { _id: false }
);

const orderSchema = new Schema(
  {
    orderNumber: { type: String, unique: true, index: true },
    user: { type: Schema.Types.ObjectId, ref: "User", required: true },
    products: { type: [orderProductSchema], required: true },
    totalAmount: { type: Number, required: true, min: 0 },
    status: {
      type: String,
      enum: ["pending", "processing", "shipped", "delivered", "cancelled"],
      default: "pending",
    },
  },
  { timestamps: true }
);

orderSchema.pre("validate", function (next) {
  try {
    if (!this.orderNumber) this.orderNumber = generateOrderNumber();
    return next();
  } catch (err) {
    return next(err);
  }
});

export default model("Order", orderSchema);
