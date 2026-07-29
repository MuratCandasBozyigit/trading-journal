"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Coffee, Menu, X, BarChart3, BookOpen, Settings, LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DonateModal } from "@/components/donate-modal";
import { cn } from "@/lib/utils";
import { createClient } from "@/lib/supabase/client";
import { useRouter } from "next/navigation";

const NAV = [
  { href: "/dashboard", label: "Dashboard", icon: BarChart3 },
  { href: "/trades", label: "Tradeler", icon: BookOpen },
  { href: "/analytics", label: "Analitik", icon: BarChart3 },
  { href: "/settings", label: "Ayarlar", icon: Settings },
];

export function Header({ user }: { user?: { email?: string; avatar?: string } | null }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [donateOpen, setDonateOpen] = useState(false);
  const pathname = usePathname();
  const router = useRouter();

  async function handleLogout() {
    const supabase = createClient();
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  }

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link href={user ? "/dashboard" : "/"} className="flex items-center gap-2 font-bold text-lg">
            <span className="text-primary">📊</span>
            <span className="hidden sm:inline">Trading Journal</span>
            <span className="sm:hidden">TJ</span>
          </Link>

          {user && (
            <nav className="hidden md:flex items-center gap-1">
              {NAV.map(({ href, label, icon: Icon }) => (
                <Link
                  key={href}
                  href={href}
                  className={cn(
                    "flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                    pathname.startsWith(href)
                      ? "bg-primary/10 text-primary"
                      : "text-muted-foreground hover:text-foreground hover:bg-secondary"
                  )}
                >
                  <Icon className="h-4 w-4" />
                  {label}
                </Link>
              ))}
            </nav>
          )}

          <div className="flex items-center gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => setDonateOpen(true)}
              className="gap-1.5"
            >
              <Coffee className="h-4 w-4" />
              <span className="hidden sm:inline">Bana Kahve Al</span>
              <span className="sm:hidden">☕</span>
            </Button>

            {user ? (
              <>
                <Button variant="ghost" size="icon" onClick={handleLogout} title="Çıkış">
                  <LogOut className="h-4 w-4" />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  className="md:hidden"
                  onClick={() => setMenuOpen(!menuOpen)}
                >
                  {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
                </Button>
              </>
            ) : (
              <Link href="/login">
                <Button size="sm">Giriş Yap</Button>
              </Link>
            )}
          </div>
        </div>

        {menuOpen && user && (
          <nav className="md:hidden border-t border-border px-4 py-3 space-y-1">
            {NAV.map(({ href, label, icon: Icon }) => (
              <Link
                key={href}
                href={href}
                onClick={() => setMenuOpen(false)}
                className={cn(
                  "flex items-center gap-2 rounded-lg px-3 py-3 text-sm font-medium",
                  pathname.startsWith(href) ? "bg-primary/10 text-primary" : "text-muted-foreground"
                )}
              >
                <Icon className="h-4 w-4" />
                {label}
              </Link>
            ))}
          </nav>
        )}
      </header>

      <DonateModal open={donateOpen} onClose={() => setDonateOpen(false)} />
    </>
  );
}
