import { Router, Express } from "express";
import * as skillService from "../services/skill-service";

export default function skillController(app: Express) {
  const router = Router();

  router.get("/", async (req, res, next) => {
    try {
      const skills = await skillService.getSkills();
      return res.status(200).json(skills);
    } catch (error) {
      next(error);
    }
  });

  router.post("/", async (req, res, next) => {
    try {
      const skill = await skillService.createSkill(req.body);
      return res.status(201).json(skill);
    } catch (error) {
      next(error);
    }
  });

  router.delete("/:id", async (req, res, next) => {
    try {
      await skillService.removeSkill(req.params.id);
      return res.status(200).json({ message: "Skill successfully removed." });
    } catch (error) {
      next(error);
    }
  });

  app.use("/skill", router);
}
