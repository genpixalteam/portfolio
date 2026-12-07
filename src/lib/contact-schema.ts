import { z } from "zod";

export const inquirySchema = z.object({
  fullName: z.string().trim().min(2, "Please enter your full name."),
  workEmail: z.string().trim().email("Please enter a valid work email address."),
  companyName: z.string().trim().optional().default(""),
  serviceRequired: z.string().trim().min(1, "Please select a service."),
  budgetRange: z.string().trim().optional().default(""),
  timeline: z.string().trim().optional().default(""),
  projectDescription: z
    .string()
    .trim()
    .min(15, "Please describe your project requirements (at least 15 characters)."),
  websiteTrap: z.string().optional(),
});

export type InquiryPayload = z.infer<typeof inquirySchema>;

export interface FormErrors {
  fullName?: string[];
  workEmail?: string[];
  companyName?: string[];
  serviceRequired?: string[];
  budgetRange?: string[];
  timeline?: string[];
  projectDescription?: string[];
}
