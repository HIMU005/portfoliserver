import mongoose from "mongoose";

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    description: { type: String, required: true },
    tags: { type: [String], required: true },
    githubLink: { type: String },
    liveLink: { type: String },
    image: { type: String, required: true },
  },
  { timestamps: true }
);

export default mongoose.model("Projects", projectSchema);
