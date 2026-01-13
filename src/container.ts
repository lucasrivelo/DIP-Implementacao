import "reflect-metadata";
import { Container } from "inversify";
import { TYPES } from "./types";
import { ILogger, IMailer, IReportService } from "./domain/interfaces";
import { ReportService } from "./domain/ReportService";
import { LoggerConsole } from "./infra/LoggerConsole";
import { DevMailer } from "./infra/DevMailer";
import { ProdMailer } from "./infra/ProdMailer";
import { ReportController } from "./http/ReportController";

const container = new Container();

container.bind<ILogger>(TYPES.Logger).to(LoggerConsole).inSingletonScope();
container.bind<IReportService>(TYPES.ReportService).to(ReportService);
container.bind<ReportController>(ReportController).toSelf();

if (process.env.APP_ENV === "prod"){
  container.bind<IMailer>(TYPES.Mailer).to(ProdMailer).inSingletonScope();
} else{
  container.bind<IMailer>(TYPES.Mailer).to(DevMailer).inSingletonScope();
}

export { container };