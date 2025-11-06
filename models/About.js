import mongoose from "mongoose";

const itemSchema = new mongoose.Schema({
  name: { type: String, required: true },
  answer: { type: String, required: true },
  icon: { type: String, required: true },
});

const aboutSchema = new mongoose.Schema(
  {
    about: { type: String, required: true },
    description: { type: String, required: true },
    language: { type: String, required: true },
    nationality: { type: String, required: true },
    hobbies: { type: [String], required: true },
    gender: { type: String, required: true },
    items: { type: [itemSchema], required: true },
  },
  { timestamps: true }
);

export default mongoose.model("About", aboutSchema);
