import "dotenv/config";
import express from "express";
import cors from "cors";
import developerController from "./controllers/developer-controller";
import skillController from "./controllers/skill-controller";
import projectController from "./controllers/project-controller";
import handleException from "./middlewares/handle-exception";
import { seed } from "./db/seed";

const PORT = process.env.PORT;
const FRONTEND_URL = process.env.FRONTEND_URL;

const app = express();

app.use(express.json());
app.use(
  cors({
    origin: FRONTEND_URL,
  })
);

developerController(app);
skillController(app);
projectController(app);

app.use(handleException);

seed();

app.listen(PORT, () => {
  console.log(`🚀 Servidor Express rodando na porta ${PORT}`);
});
