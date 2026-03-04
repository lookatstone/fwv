import { z } from "zod";

export const applicationSchema = z.object({
  fullName: z.string().min(3, "Name ist erforderlich"),
  street: z.string().min(3),
  postalCode: z.string().regex(/^\d{5}$/),
  city: z.string().min(2),
  email: z.string().email(),
  phone: z.string().min(6).optional().or(z.literal("")),
  birthDate: z.string().optional().or(z.literal("")),
  membershipType: z.enum(["EINZEL", "FAMILIE", "ERMAESSIGT"]),
  startDate: z.string(),
  paymentMethod: z.enum(["SEPA", "ONLINE"]),
  privacyAccepted: z.literal(true),
  contactConsent: z.boolean().default(false)
});

export type ApplicationInput = z.infer<typeof applicationSchema>;
