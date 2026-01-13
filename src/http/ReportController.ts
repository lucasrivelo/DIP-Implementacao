import { Request, Response } from "express";
import { injectable, inject } from "inversify";
import { TYPES } from "../types";
import { IReportService } from "../domain/interfaces";
import { InvalidReportSizeError } from "../domain/InvalidReportSizeError";

@injectable()
export class ReportController{
  private reportService: IReportService;

  constructor(@inject(TYPES.ReportService) reportService: IReportService){
    this.reportService = reportService;
  }

  async handle(req: Request, res: Response){
    try{
      const n = Number(req.params.n);
      const email = req.query.email as string;

      if (!email) {
        return res.status(400).json({ error: "O parâmetro email é obrigatório na query string." });
      }
 
      await this.reportService.generateAndSend(email, n);

      return res.status(200).json({ message: "Envio bem sucedido do relatório." });
    } catch (error) {
      if (error instanceof InvalidReportSizeError){
        return res.status(400).json({ error: error.message });
      }

      console.error(error);
      return res.status(500).json({ error: "Erro interno do servidor." });
    }
  }
}