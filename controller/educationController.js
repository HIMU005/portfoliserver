import Education from "../models/Education.js";

export const createEducationInformation = async (req, res) => {
  try {
    const education = new Education(req.body);
    await education.save();
    res.status(201).json(education);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const getEducationInformation = async (req, res) => {
  try {
    const education = await Education.findOne();
    res.json(education);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
