import { LoginForm } from "@/components/login-form";

export default function LoginPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] py-8">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <div className="text-5xl mb-4">📊</div>
          <h1 className="text-2xl sm:text-3xl font-bold">Giriş Yap</h1>
          <p className="text-muted-foreground mt-2">Trading Journal&apos;a hoş geldin</p>
        </div>

        <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
          <LoginForm />
        </div>

        <p className="text-xs text-muted-foreground text-center mt-4">
          Giriş yaparak kullanım koşullarını kabul etmiş olursun.
        </p>
      </div>
    </div>
  );
}
