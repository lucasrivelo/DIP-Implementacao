import { injectable, inject } from "inversify";
import { faker } from "@faker-js/faker";
import { TYPES } from "../types";
import { ILogger, IMailer, IReportService } from "./interfaces";
import { InvalidReportSizeError } from "./InvalidReportSizeError";

@injectable()
export class ReportService implements IReportService{
  constructor(
    @inject(TYPES.Logger) private logger: ILogger,
    @inject(TYPES.Mailer) private mailer: IMailer
  ) {}

  async generateAndSend(email: string, n: number): Promise<void>{
    if (n < 1 || n > 10){
      this.logger.warn("Tamanho de relatório inválido, tente novamente.");
      throw new InvalidReportSizeError();
    }

    this.logger.info("Gerando Relatório...");

    const data = Array.from({ length: n }, () => ({
      nome: faker.person.fullName(),
      cidade: faker.location.city(),
    }));
    const content = JSON.stringify(data, null, 2);

    await this.mailer.send(email, "Relatório de Dados", content);
    this.logger.info(`Relatório enviado com sucesso para ${email}`);
  }
}