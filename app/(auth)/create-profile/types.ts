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
