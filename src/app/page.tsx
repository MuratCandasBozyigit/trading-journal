import Link from "next/link";
import { Button } from "@/components/ui/button";
import { BarChart3, Shield, Palette, Coffee } from "lucide-react";

export default function HomePage() {
  return (
    <div className="flex flex-col items-center text-center py-8 sm:py-16 lg:py-24">
      <div className="text-6xl sm:text-7xl mb-6">📊</div>
      <h1 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight max-w-3xl">
        Trading Journal
      </h1>
      <p className="mt-4 text-lg sm:text-xl text-muted-foreground max-w-xl">
        Tradelerini kaydet, analiz et, disiplinli kal. Tüm verilerin güvende.
      </p>

      <div className="mt-8 flex flex-col sm:flex-row gap-3">
        <Link href="/login">
          <Button size="lg" className="w-full sm:w-auto px-8">Giriş Yap</Button>
        </Link>
        <Link href="/login">
          <Button size="lg" variant="outline" className="w-full sm:w-auto px-8">Ücretsiz Başla</Button>
        </Link>
      </div>

      <div className="mt-16 sm:mt-24 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 w-full max-w-4xl">
        {[
          { icon: BarChart3, title: "Detaylı Analitik", desc: "Win rate, P&L, equity curve ve daha fazlası" },
          { icon: Shield, title: "Güvenli Giriş", desc: "Google, Apple ve GitHub ile OAuth" },
          { icon: Palette, title: "Özel Temalar", desc: "Kendi temanı oluştur ve kaydet" },
          { icon: Coffee, title: "Destekle", desc: "Projeyi beğendiysen kahve ısmarla ☕" },
        ].map(({ icon: Icon, title, desc }) => (
          <div key={title} className="rounded-xl border border-border bg-card p-5 text-left">
            <Icon className="h-8 w-8 text-primary mb-3" />
            <h3 className="font-semibold">{title}</h3>
            <p className="text-sm text-muted-foreground mt-1">{desc}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
