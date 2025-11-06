import mongoose from "mongoose";

const educationSchema = new mongoose.Schema(
  {
    startFrom: { type: String, required: true },
    endTo: { type: String, required: true },
    name: { type: String, required: true },
    institute: { type: String, required: true },
    description: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.model("Education", educationSchema);
