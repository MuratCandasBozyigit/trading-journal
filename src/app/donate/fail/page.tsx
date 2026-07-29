import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function DonateFailPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
      <div className="text-6xl mb-4">😔</div>
      <h1 className="text-2xl font-bold">Ödeme Başarısız</h1>
      <p className="text-muted-foreground mt-2 max-w-md">
        Ödeme işlemi tamamlanamadı. Tekrar deneyebilirsin.
      </p>
      <Link href="/dashboard" className="mt-6">
        <Button variant="outline">Dashboard&apos;a Dön</Button>
      </Link>
    </div>
  );
}
