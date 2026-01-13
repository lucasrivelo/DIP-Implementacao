import { describe, it, expect, vi } from 'vitest';
import { ReportService } from './ReportService';
import { InvalidReportSizeError } from './InvalidReportSizeError';

const loggerFake = {
  info: (msg: string) => console.log("Fake Log:", msg),
  warn: (msg: string) => console.log("Fake Warn:", msg),
  error: (msg: string) => {}
};

const mailerFake = { send: vi.fn().mockResolvedValue(undefined) };

describe('Teste - ReportService', () => {
  const service = new ReportService(loggerFake as any, mailerFake as any);

  it('Erro: Ultrapassa o teto máximo de 10 registros', async () => {
    await expect(service.generateAndSend("teste@email.com", 15))
      .rejects.toThrow(InvalidReportSizeError);
  });

  it('Erro: Menor que o limite mínimo de 1 registro', async () => {
    await expect(service.generateAndSend("teste@email.com", 0))
      .rejects.toThrow(InvalidReportSizeError);
  });

  it('Sucesso: Se validado, chama o envio do email', async () => {
    await service.generateAndSend("teste@email.com", 5);
    expect(mailerFake.send).toHaveBeenCalled();
  });
});