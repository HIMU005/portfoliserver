import mongoose from "mongoose";

const socialLinkSchema = new mongoose.Schema({
  platform: { type: String, required: true }, // e.g., "Facebook"
  url: { type: String, required: true },
  iconName: { type: String, required: true }, // e.g., "Facebook", "Instagram"
});

const userSchema = new mongoose.Schema(
  {
    firstName: { type: String, required: true },
    lastName: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    profilePicture: { type: String, required: true },
    bio: { type: String, required: true },
    socailMedia: {},
    github: { type: String, required: true },
    socialLinks: { type: [socialLinkSchema] },
    resumeLink: { type: String, required: true },
    skills: { type: [String], required: true },
  },
  { timestamps: true }
);

export default mongoose.model("User", userSchema);
