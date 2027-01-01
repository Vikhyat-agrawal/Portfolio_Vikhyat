import { z } from "zod"

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Enter your name.").max(100, "Name is too long.").refine(value => !/[\r\n]/.test(value), "Invalid name."),
  email: z.string().trim().email("Enter a valid email address.").max(254).refine(value => !/[\r\n]/.test(value), "Invalid email address."),
  message: z.string().trim().min(10, "Please enter at least 10 characters.").max(5000, "Message is too long."),
  website: z.string().max(200).optional(),
})

export type ContactInput = z.infer<typeof contactSchema>
