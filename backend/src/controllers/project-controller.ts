import { Router, Express } from "express";
import * as projectService from "../services/project-service";

export default function projectController(app: Express) {
  const router = Router();

  router.get("/", async (req, res, next) => {
    try {
      const projects = await projectService.getProjects();
      return res.status(200).json(projects);
    } catch (error) {
      next(error);
    }
  });

  router.post("/", async (req, res, next) => {
    try {
      const project = await projectService.createProject(req.body);
      return res.status(201).json(project);
    } catch (error) {
      next(error);
    }
  });

  router.put("/:id", async (req, res, next) => {
    try {
      const project = await projectService.updateProject(
        req.params.id,
        req.body
      );
      
      return res.status(200).json(project);
    } catch (error) {
      next(error);
    }
  });

  router.delete("/:id", async (req, res, next) => {
    try {
      await projectService.removeProject(req.params.id);
      return res.status(200).json({ message: "Project successfully removed." });
    } catch (error) {
      next(error);
    }
  });

  app.use("/project", router);
}
