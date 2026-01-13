export class InvalidReportSizeError extends Error {
  constructor(){
    super("O número de registros não pode ser inferior a 1 ou superior a 10.");
    this.name = "InvalidReportSizeError";
  }
}