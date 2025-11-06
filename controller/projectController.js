import Project from "../models/Project.js";

export const createProject = async (req, res) => {
  try {
    console.log("hit");
    const project = new Project(req.body);
    console.log(project);
    await project.save();
    res.status(201).json(project);
  } catch (err) {
    res.status(400).json({ error: err.message });
  }
};

export const getAllProjects = async (req, res) => {
  try {
    const project = await Project.find();
    res.json(project);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};
