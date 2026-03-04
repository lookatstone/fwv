import { z } from "zod";

const schema = z.object({
  NEXT_PUBLIC_APP_URL: z.string().url(),
  CLUB_NAME: z.string().min(2),
  PRIVACY_POLICY_VERSION: z.string().min(1),
  TERMS_VERSION: z.string().min(1),
  RETENTION_DAYS_INCOMPLETE: z.coerce.number().int().positive().default(30),
  ADMIN_EMAIL: z.string().email(),
  ADMIN_PASSWORD: z.string().min(8),
  ADMIN_SESSION_SECRET: z.string().min(16),
  FEE_EINZEL: z.coerce.number().positive(),
  FEE_FAMILIE: z.coerce.number().positive(),
  FEE_ERMAESSIGT: z.coerce.number().positive(),
  STRIPE_SECRET_KEY: z.string().startsWith("sk_").optional(),
  STRIPE_WEBHOOK_SECRET: z.string().startsWith("whsec_").optional(),
  STRIPE_PRICE_ID_EINZEL: z.string().optional(),
  STRIPE_PRICE_ID_FAMILIE: z.string().optional(),
  STRIPE_PRICE_ID_ERMAESSIGT: z.string().optional(),
  SMTP_HOST: z.string().min(1),
  SMTP_PORT: z.coerce.number().int().positive(),
  SMTP_SECURE: z.enum(["true", "false"]),
  SMTP_USER: z.string().min(1),
  SMTP_PASSWORD: z.string().min(1),
  MAIL_FROM: z.string().min(3)
});

export const env = schema.parse(process.env);
