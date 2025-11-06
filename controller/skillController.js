import Skills from "../models/Skills.js";

export const createSkill = async (req, res) => {
  try {
    const skill = new Skills(req.body);
    await skill.save();
    res.status(201).json(skill);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const getSkill = async (req, res) => {
  try {
    const skill = await Skills.findOne();
    res.json(skill);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
