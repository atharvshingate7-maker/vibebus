import * as React from "react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2 } from "lucide-react";
import { useAuth } from "@/lib/auth-store";
import { ErrorBanner } from "./ErrorBanner";

type Mode = "login" | "signup";

export function AuthModal({
  open,
  onOpenChange,
  initialMode = "login",
}: {
  open: boolean;
  onOpenChange: (o: boolean) => void;
  initialMode?: Mode;
}) {
  const { login, signup } = useAuth();
  const [mode, setMode] = React.useState<Mode>(initialMode);
  const [email, setEmail] = React.useState("");
  const [fullName, setFullName] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [err, setErr] = React.useState("");
  const [loading, setLoading] = React.useState(false);

  React.useEffect(() => {
    if (open) {
      setMode(initialMode);
      setErr("");
    }
  }, [open, initialMode]);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErr("");
    setLoading(true);
    try {
      if (mode === "login") await login(email, password);
      else await signup(email, fullName, password);
      onOpenChange(false);
      setEmail(""); setPassword(""); setFullName("");
    } catch (e: unknown) {
      setErr(e instanceof Error ? e.message : "Something went wrong");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md rounded-3xl border-border/60 bg-card p-0 overflow-hidden">
        <div className="h-1.5 bg-vapor" />
        <div className="p-8">
          <DialogTitle className="font-display text-3xl">
            {mode === "login" ? "Welcome back" : "Create account"}
          </DialogTitle>
          <DialogDescription className="mt-1 text-muted-foreground">
            {mode === "login" ? "Sign in to manage your trips." : "Join VibeBus in under a minute."}
          </DialogDescription>

          <form onSubmit={submit} className="mt-6 space-y-4">
            {mode === "signup" && (
              <div className="space-y-2">
                <Label htmlFor="fullName">Full name</Label>
                <Input id="fullName" value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Jane Doe" className="h-12 rounded-2xl bg-secondary border-transparent" />
              </div>
            )}
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@vibebus.app" className="h-12 rounded-2xl bg-secondary border-transparent" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="password">Password</Label>
              <Input id="password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="h-12 rounded-2xl bg-secondary border-transparent" />
            </div>

            {err && <ErrorBanner message={err} />}

            <Button type="submit" variant="vapor" size="lg" className="w-full" disabled={loading}>
              {loading && <Loader2 className="h-4 w-4 animate-spin" />}
              {mode === "login" ? "Log in" : "Create account"}
            </Button>
          </form>

          <div className="mt-6 text-center text-sm text-muted-foreground">
            {mode === "login" ? "New to VibeBus?" : "Already have an account?"}{" "}
            <button
              type="button"
              onClick={() => { setMode(mode === "login" ? "signup" : "login"); setErr(""); }}
              className="font-semibold text-vapor hover:underline"
            >
              {mode === "login" ? "Create one" : "Log in"}
            </button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
