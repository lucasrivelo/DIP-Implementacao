import { injectable } from "inversify";
import { IMailer } from "../domain/interfaces";
import { getMailClient } from "./libs/mail";
import nodemailer from "nodemailer";

@injectable()
export class DevMailer implements IMailer {
  async send(to: string, subject: string, body: string): Promise<void> {
    const mailer = await getMailClient();
    
    const info = await mailer.sendMail({
      from: '"DevStore" <noreply@devstore.com>',
      to,
      subject,
      html: body,
    });

    console.log("URL: %s", nodemailer.getTestMessageUrl(info));
  }
}