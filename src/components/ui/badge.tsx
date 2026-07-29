import { cn } from "@/lib/utils";

export function Badge({
  className,
  variant = "default",
  children,
}: {
  className?: string;
  variant?: "default" | "success" | "destructive" | "warning" | "outline";
  children: React.ReactNode;
}) {
  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium",
        {
          "bg-primary/20 text-primary": variant === "default",
          "bg-success/20 text-success": variant === "success",
          "bg-destructive/20 text-destructive": variant === "destructive",
          "bg-warning/20 text-warning": variant === "warning",
          "border border-border text-muted-foreground": variant === "outline",
        },
        className
      )}
    >
      {children}
    </span>
  );
}
