import mongoose from "mongoose";

// Define a sub-schema for items with alt and img
const itemSchema = new mongoose.Schema(
  {
    alt: { type: String, required: true },
    img: { type: String, required: true },
  },
  { _id: false }
);

const skillsSchema = new mongoose.Schema(
  {
    description: { type: String, required: true },
    programmingLanguages: { type: [itemSchema], required: true },
    frameWorks: { type: [itemSchema], required: true },
  },
  { timestamps: true }
);

export default mongoose.model("Skill", skillsSchema);
