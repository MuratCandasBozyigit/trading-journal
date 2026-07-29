import Link from "next/link";
import { Button } from "@/components/ui/button";

export default function DonateSuccessPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
      <div className="text-6xl mb-4">☕</div>
      <h1 className="text-2xl font-bold">Teşekkürler!</h1>
      <p className="text-muted-foreground mt-2 max-w-md">
        Desteğin için çok teşekkür ederiz. Projenin devam etmesine katkı sağladın!
      </p>
      <Link href="/dashboard" className="mt-6">
        <Button>Dashboard&apos;a Dön</Button>
      </Link>
    </div>
  );
}
