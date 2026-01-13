import { describe, it, expect, vi } from 'vitest';
import { ReportController } from './ReportController';
import { InvalidReportSizeError } from '../domain/InvalidReportSizeError';

describe('Teste - ReportController', () => {
  const serviceFake = { generateAndSend: vi.fn() };
  const controller = new ReportController(serviceFake as any);

  const buildingRes = () => {
    const res: any = {};
    res.status = vi.fn().mockReturnValue(res);
    res.json = vi.fn().mockReturnValue(res);
    return res;
  };

  it('Status 400: Serviço com erro de tamanho', async () => {
    serviceFake.generateAndSend.mockRejectedValue(new InvalidReportSizeError());
    const req = { params: { n: '15' }, query: { email: 'test@test.com' } } as any;
    const res = buildingRes();

    await controller.handle(req, res);
    expect(res.status).toHaveBeenCalledWith(400); 
  });

  it('Status 500: Serviço com erro desconhecido', async () => {
    serviceFake.generateAndSend.mockRejectedValue(new Error('Erro de Infraestrutura'));
    const req = { params: { n: '5' }, query: { email: 'test@test.com' } } as any;
    const res = buildingRes();

    await controller.handle(req, res);
    expect(res.status).toHaveBeenCalledWith(500); 
  });
});