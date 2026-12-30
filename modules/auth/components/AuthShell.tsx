import Image from "next/image";

export function AuthShell({ children }: { children: React.ReactNode }) {
  return (
    <div className="fixed inset-0 overflow-hidden bg-background">
      <Image
        src="/images/auth-bg.webp"
        alt=""
        fill
        priority
        sizes="100vw"
        className="object-cover"
      />
      <div className="relative z-10 flex h-full items-center justify-center overflow-y-auto p-6">
        <div className="my-auto w-full max-w-120">{children}</div>
      </div>
    </div>
  );
}

type AuthCardProps = {
  eyebrow: string;
  title: string;
  description: React.ReactNode;
  children: React.ReactNode;
};

export function AuthCard({
  eyebrow,
  title,
  description,
  children,
}: AuthCardProps) {
  return (
    <section className="flex flex-col gap-6 rounded-form-card border border-panel-border bg-surface p-8">
      <header className="flex flex-col gap-2">
        <p className="text-sm uppercase tracking-[1px] text-link">{eyebrow}</p>
        <h1 className="text-[32px] font-semibold leading-11.25 text-foreground">
          {title}
        </h1>
        <p className="text-base text-muted-foreground">{description}</p>
      </header>
      {children}
    </section>
  );
}
