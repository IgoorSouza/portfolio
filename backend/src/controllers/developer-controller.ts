import { Router, Express } from "express";
import * as developerService from "../services/developer-service";

export default function developerController(app: Express) {
  const router = Router();

  router.get("/", async (req, res, next) => {
    try {
      const developer = await developerService.getDeveloper();
      res.status(200).json(developer);
    } catch (error) {
      next(error);
    }
  });

  app.use("/developer", router);
}
