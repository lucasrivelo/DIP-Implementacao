import { injectable } from "inversify";
import { IMailer } from "../domain/interfaces";
import { getMailProdClient } from "./libs/mailProd";

@injectable()
export class ProdMailer implements IMailer {
  async send(to: string, subject: string, body: string): Promise<void> {
    const mailer = await getMailProdClient();
    
    await mailer.sendMail({
      from: '"Sistema de Relatórios" <noreply@empresa.com>',
      to,
      subject,
      text: body,
    });
  }
}