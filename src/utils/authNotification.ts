type AuthResult = {
  msg?: string;
  message?: string;
  error?: unknown;
};

const errorMessages: Record<string, string> = {
  "auth/invalid-credential":
    "L'adresse e-mail ou le mot de passe est incorrect.",
  "auth/invalid-email": "L'adresse e-mail n'est pas valide.",
  "auth/user-not-found": "Aucun compte ne correspond à cette adresse e-mail.",
  "auth/wrong-password": "Le mot de passe est incorrect.",
  "auth/email-already-in-use":
    "Cette adresse e-mail est déjà associée à un compte.",
  "auth/weak-password":
    "Le mot de passe doit contenir au moins six caractères.",
  "auth/too-many-requests": "Trop de tentatives. Veuillez réessayer plus tard.",
  "auth/network-request-failed":
    "La connexion a échoué. Vérifiez votre accès à Internet.",
};

export function getAuthErrorMessage(
  result: AuthResult,
  fallback: string,
): string {
  const error = result.error;
  const code =
    typeof error === "object" && error !== null && "code" in error
      ? String(error.code)
      : undefined;

  return (
    (code && errorMessages[code]) ||
    result.msg ||
    (result.message && !result.message.startsWith("Firebase:")) ||
    fallback
  );
}
