import { z } from "zod";
import { SUPPORTED_LANGUAGES } from "@/lib/i18n";

export const languageSchema = z.enum(SUPPORTED_LANGUAGES);

export const assistantMessageSchema = z.object({
  message: z
    .string()
    .trim()
    .min(2, "Please enter a question.")
    .max(500, "Questions must be 500 characters or fewer."),
  language: languageSchema.default("en"),
});

export const scenarioAnswerSchema = z.object({
  choiceId: z.string().trim().min(1, "Please select an option."),
});

export const communityPostSchema = z.object({
  promptId: z.string().trim().min(1),
  body: z
    .string()
    .trim()
    .min(10, "Please write at least 10 characters.")
    .max(600, "Posts must be 600 characters or fewer."),
  language: languageSchema.default("en"),
});

export const partnerInquirySchema = z.object({
  organisationName: z
    .string()
    .trim()
    .min(2, "Organisation name is required.")
    .max(120),
  organisationType: z.enum(["university", "ngo", "school", "employer", "other"]),
  contactEmail: z.string().trim().email("Please enter a valid email address."),
  message: z
    .string()
    .trim()
    .min(10, "Please describe how your organisation would like to partner.")
    .max(1000),
});

export const adminLoginSchema = z.object({
  email: z
    .string()
    .trim()
    .min(3, "Please enter your staff email or phone number.")
    .max(120),
  password: z
    .string()
    .min(6, "Password must be at least 6 characters.")
    .max(128),
});

export const anonymousRegisterSchema = z.object({
  alias: z
    .string()
    .trim()
    .min(2, "Choose a short nickname or generate a random alias.")
    .max(32, "Nickname must be 32 characters or fewer.")
    .refine(
      (val) => !val.includes("@"),
      "Do not enter an email address — use a neutral nickname."
    ),
  pin: z
    .string()
    .min(4, "Passcode must be at least 4 characters.")
    .max(32, "Passcode must be 32 characters or fewer."),
});

export const anonymousRestoreSchema = z.object({
  identifier: z
    .string()
    .trim()
    .min(2, "Enter your anonymous alias or recovery code."),
  pin: z
    .string()
    .min(4, "Passcode must be at least 4 characters.")
    .max(32),
});

export type AssistantMessageInput = z.infer<typeof assistantMessageSchema>;
export type ScenarioAnswerInput = z.infer<typeof scenarioAnswerSchema>;
export type CommunityPostInput = z.infer<typeof communityPostSchema>;
export type PartnerInquiryInput = z.infer<typeof partnerInquirySchema>;
export type AdminLoginInput = z.infer<typeof adminLoginSchema>;
export type AnonymousRegisterInput = z.infer<typeof anonymousRegisterSchema>;
export type AnonymousRestoreInput = z.infer<typeof anonymousRestoreSchema>;
