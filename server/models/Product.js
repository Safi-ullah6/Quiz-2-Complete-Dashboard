import mongoose from "mongoose";

const { Schema, model } = mongoose;

function slugify(str) {
  return String(str)
    .trim()
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const productSchema = new Schema(
  {
    title: { type: String, required: true, trim: true },
    slug: { type: String, required: true, unique: true, trim: true },
    description: { type: String, required: true, trim: true },
    category: {
      type: String,
      enum: ["shirts", "pants", "shoes", "accessories"],
      default: "shirts",
    },
    price: { type: Number, required: true, min: 0 },
    images: { type: [String], default: [] },
    stock: { type: Number, default: 0, min: 0 },
    sizes: { type: [String], default: [] },
    colors: { type: [String], default: [] },
    featured: { type: Boolean, default: false },
  },
  { timestamps: true }
);

// Auto-generate slug from title if not provided and ensure uniqueness
productSchema.pre("validate", async function (next) {
  try {
    if (!this.slug && this.title) {
      const base = slugify(this.title);
      let slug = base || `${Date.now()}`;
      // Ensure uniqueness by appending counter if needed
      let count = 0;
      while (true) {
        const existing = await this.constructor.findOne({ slug }).exec();
        if (!existing || (this._id && existing._id.equals(this._id))) break;
        count += 1;
        slug = `${base}-${count}`;
      }
      this.slug = slug;
    }
    // ensure slug exists (fallback)
    if (!this.slug) this.slug = `${Date.now()}`;
    return next();
  } catch (err) {
    return next(err);
  }
});

export default model("Product", productSchema);
