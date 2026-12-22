import { AuthCard } from "@/modules/auth/components/auth-shell";
import { RegisterForm } from "./components/register-form";

export default function RegisterPage() {
  return (
    <AuthCard
      eyebrow="Your next great story starts here"
      title="Create an account"
      description="Join for movie nights worth remembering."
    >
      <RegisterForm />
    </AuthCard>
  );
}
