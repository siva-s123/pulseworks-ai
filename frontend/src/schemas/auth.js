import { z } from "zod"

// A schema describes what valid form data looks like.
// Each rule carries the message shown when it fails.

// shared by both forms: must be filled in, then must look like an email
const email = z
  .string()
  .trim()
  .min(1, "Email is required")
  .pipe(z.email("Enter a valid email"))

export const signupSchema = z.object({
  name: z.string().trim().min(1, "Name is required"),
  email,
  password: z
    .string()
    .min(1, "Password is required")
    .min(8, "Password must be at least 8 characters"),
})

export const loginSchema = z.object({
  email,
  // no length rule here — login only checks that something was typed
  password: z.string().min(1, "Password is required"),
})
