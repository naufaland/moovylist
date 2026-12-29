export type AuthState = {
  error?: string;
  message?: string;
  fieldErrors?: Record<string, string[] | undefined>;
  values?: { email?: string };
  needsConfirmation?: boolean;
};
