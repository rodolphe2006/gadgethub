import { z } from "zod";

export const userSchema = z.object({
  name: z.string().min(2, "Le nom doit contenir au moins 2 caractères"),

  phone: z.string().min(10, "Le numéro de téléphone est trop court"),

  email: z.string().email("L'adresse e-mail n'est pas valide"),

  password: z
    .string()
    .min(8, "Le mot de passe doit contenir au moins 8 caractères")
    .regex(
      /[A-Z]/,
      "Le mot de passe doit contenir au moins une lettre majuscule",
    )
    .regex(
      /[a-z]/,
      "Le mot de passe doit contenir au moins une lettre minuscule",
    )
    .regex(/[0-9]/, "Le mot de passe doit contenir au moins un chiffre"),
});

export type UserInput = z.infer<typeof userSchema>;
