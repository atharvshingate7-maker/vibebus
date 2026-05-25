import * as React from "react";
import { Link, useNavigate } from "@tanstack/react-router";
import { Button } from "@/components/ui/button";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger, DropdownMenuSeparator } from "@/components/ui/dropdown-menu";
import { useAuth } from "@/lib/auth-store";
import { AuthModal } from "./AuthModal";
import { LogOut, Ticket } from "lucide-react";

function Logo() {
  return (
    <Link to="/" className="group flex items-center gap-2">
      <span className="relative inline-flex h-9 w-9 items-center justify-center rounded-2xl bg-vapor shadow-vapor-sm">
        <span className="font-display text-lg font-bold text-primary-foreground">V</span>
      </span>
      <span className="font-display text-xl font-bold tracking-tight">
        Vibe<span className="text-vapor">Bus</span>
      </span>
    </Link>
  );
}

export function VibeNav() {
  const { user, logout } = useAuth();
  const [authOpen, setAuthOpen] = React.useState(false);
  const [mode, setMode] = React.useState<"login" | "signup">("login");
  const navigate = useNavigate();

  const initials = user ? user.fullName.split(" ").map((w) => w[0]).slice(0, 2).join("").toUpperCase() : "";

  return (
    <header className="sticky top-0 z-40 border-b border-border/40 glass">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <Logo />
        <div className="flex items-center gap-2">
          {user ? (
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <button className="group relative h-10 w-10 overflow-hidden rounded-full bg-vapor p-[2px] shadow-vapor-sm transition hover:scale-105">
                  <span className="flex h-full w-full items-center justify-center rounded-full bg-background font-display font-semibold text-sm">
                    {initials}
                  </span>
                </button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-56 rounded-2xl border-border/60 bg-popover p-2">
                <div className="px-3 py-2">
                  <p className="text-sm font-semibold">{user.fullName}</p>
                  <p className="truncate text-xs text-muted-foreground">{user.email}</p>
                </div>
                <DropdownMenuSeparator />
                <DropdownMenuItem onClick={() => navigate({ to: "/my-bookings" })} className="rounded-xl cursor-pointer">
                  <Ticket className="mr-2 h-4 w-4" /> My Bookings
                </DropdownMenuItem>
                <DropdownMenuItem onClick={logout} className="rounded-xl cursor-pointer text-destructive focus:text-destructive">
                  <LogOut className="mr-2 h-4 w-4" /> Log out
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          ) : (
            <>
              <Button variant="ghost" onClick={() => { setMode("login"); setAuthOpen(true); }}>Log in</Button>
              <Button variant="vapor" onClick={() => { setMode("signup"); setAuthOpen(true); }}>Sign up</Button>
            </>
          )}
        </div>
      </div>
      <AuthModal open={authOpen} onOpenChange={setAuthOpen} initialMode={mode} />
    </header>
  );
}
