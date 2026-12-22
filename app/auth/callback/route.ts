import { NextResponse, type NextRequest } from "next/server";
import { createClient } from "@/lib/supabase/server";
import { safeNextPath } from "@/modules/auth/safe-next";
import { getOnboardingPath } from "@/modules/auth/onboarding";

export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url);
  const code = searchParams.get("code");
  const next = safeNextPath(searchParams.get("next"));

  if (code) {
    const supabase = await createClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);

    if (!error) {
      let target = next;

      if (target === "/") {
        const {
          data: { user },
        } = await supabase.auth.getUser();
        if (user) {
          target = (await getOnboardingPath(supabase, user.id)) ?? "/";
        }
      }

      return NextResponse.redirect(`${origin}${target}`);
    }
  }

  return NextResponse.redirect(`${origin}/auth/auth-code-error`);
}
