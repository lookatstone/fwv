import nodemailer from "nodemailer";
import { env } from "./env";

const transporter = nodemailer.createTransport({
  host: env.SMTP_HOST,
  port: env.SMTP_PORT,
  secure: env.SMTP_SECURE === "true",
  auth: {
    user: env.SMTP_USER,
    pass: env.SMTP_PASSWORD
  }
});

export async function sendMail({ to, subject, html, attachments }: { to: string; subject: string; html: string; attachments?: { filename: string; content: Buffer }[] }) {
  await transporter.sendMail({
    from: env.MAIL_FROM,
    to,
    subject,
    html,
    attachments
  });
}
