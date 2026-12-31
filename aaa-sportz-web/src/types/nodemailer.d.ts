// Minimal types for the part of nodemailer this site uses (avoids an extra @types package).
declare module "nodemailer" {
  type MailOptions = { from?: string; to: string | string[]; replyTo?: string; subject: string; html?: string; text?: string };
  type TransportOptions = { host?: string; port?: number; secure?: boolean; auth?: { user?: string; pass?: string } };
  export function createTransport(opts: TransportOptions): { sendMail(mail: MailOptions): Promise<unknown> };
}
