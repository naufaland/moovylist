export type AuthState = {
  error?: string;
  message?: string;
  fieldErrors?: Record<string, string[] | undefined>;
  values?: { email?: string };
  needsConfirmation?: boolean;
};

export type NavUser = {
  email: string | null;
  username: string | null;
  displayName: string | null;
  avatarUrl: string | null;
  needsOnboarding: boolean;
};
