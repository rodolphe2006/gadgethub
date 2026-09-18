import { z } from "zod";
import { userSchema } from "../validation/userSchema";

export const loginSchema = z.object({
  email: z.string().trim().email("L'adresse e-mail n'est pas valide"),
  password: z.string().min(1, "Le mot de passe n'est pas valide"),
});

export const forgotPasswordSchema = z.object({
  email: z.string().trim().email("L'adresse e-mail n'est pas valide"),
});

export type LoginFormValues = z.infer<typeof loginSchema>;
export type RegisterFormValues = z.infer<typeof userSchema>;
export type ForgotPasswordFormValues = z.infer<typeof forgotPasswordSchema>;

export function validateLoginForm(values: LoginFormValues) {
  return loginSchema.safeParse(values);
}

export function validateRegisterForm(values: RegisterFormValues) {
  return userSchema.safeParse(values);
}

export function validateForgotPasswordForm(values: ForgotPasswordFormValues) {
  return forgotPasswordSchema.safeParse(values);
}
