import { AlertCircle } from "lucide-react";

export function ErrorBanner({ message }: { message: string }) {
  if (!message) return null;
  return (
    <div
      role="alert"
      className="flex items-center gap-2 rounded-full bg-[color-mix(in_oklab,oklch(0.7_0.18_18)_22%,transparent)] px-4 py-2 text-sm font-medium text-[oklch(0.55_0.2_18)] ring-1 ring-inset ring-[color-mix(in_oklab,oklch(0.7_0.18_18)_35%,transparent)] animate-vapor-in"
    >
      <AlertCircle className="h-4 w-4 shrink-0" />
      <span>{message}</span>
    </div>
  );
}
