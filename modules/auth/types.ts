export type AuthState = {
  error?: string;
  message?: string;
  fieldErrors?: Record<string, string[] | undefined>;
  values?: { email?: string };
  needsConfirmation?: boolean;
};

export type ProfileState = {
  error?: string;
  fieldErrors?: Record<string, string[] | undefined>;
  values?: {
    username?: string;
    name?: string;
    birthDate?: string;
    gender?: string;
  };
};
