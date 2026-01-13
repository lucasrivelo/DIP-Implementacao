import "reflect-metadata";
import dotenv from "dotenv";
dotenv.config();

import express from "express";
import { container } from "./container";
import { ReportController } from "./http/ReportController";

const app = express();
app.use(express.json());

const port = process.env.APP_PORT || 3000;
const reportController = container.get<ReportController>(ReportController);

app.get("/relatorio/:n", (req, res) => reportController.handle(req, res));

app.listen(port, () => {
  console.log(`Modo: [${process.env.APP_ENV}] ~ Porta: ${port}`);
});