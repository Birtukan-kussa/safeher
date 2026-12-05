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

export type AssistantMessageInput = z.infer<typeof assistantMessageSchema>;
export type ScenarioAnswerInput = z.infer<typeof scenarioAnswerSchema>;
export type CommunityPostInput = z.infer<typeof communityPostSchema>;
export type PartnerInquiryInput = z.infer<typeof partnerInquirySchema>;
