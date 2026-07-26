"use client";

import React, { useState } from "react";
import { signIn } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Eye, EyeOff, Lock, User as UserIcon } from "lucide-react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    // Map shortcut usernames to valid email formats matching the seeded db records
    let emailToSubmit = email.trim();
    if (emailToSubmit === "admin") {
      emailToSubmit = "zwp@admin.com";
    } else if (emailToSubmit === "writer") {
      emailToSubmit = "writer@example.com";
    } else if (emailToSubmit === "guest") {
      emailToSubmit = "guest@test.com";
    }

    try {
      const res = await signIn.email({
        email: emailToSubmit,
        password,
        callbackURL: "/admin/dashboard",
      });

      if (res?.error) {
        setError(res.error.message || "Invalid email/username or password.");
      }
    } catch (err: any) {
      setError(err.message || "A connection error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-gradient-to-b from-[#458CFA] to-[#2B60D8] font-thai p-4 relative overflow-hidden">
      {/* Background Chalk-like Sport Sketches */}
      <div className="absolute inset-0 opacity-10 pointer-events-none select-none">
        <svg className="absolute top-12 left-12 w-28 h-28 stroke-white fill-none" strokeWidth="1.5" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 2v20M2 12h20" />
        </svg>
        <svg className="absolute bottom-16 right-16 w-32 h-32 stroke-white fill-none" strokeWidth="1.5" viewBox="0 0 24 24">
          <circle cx="12" cy="12" r="10" />
          <path d="M6.2 6.2c3.2 3.2 3.2 8.4 0 11.6M17.8 6.2c-3.2 3.2-3.2 8.4 0 11.6" />
        </svg>
      </div>

      {/* Floating Cloud element behind card */}
      <div className="absolute top-1/4 right-[20%] w-60 h-24 bg-white/10 blur-xl rounded-full pointer-events-none"></div>

      <div className="w-full max-w-md rounded-[40px] bg-white p-8 sm:p-10 shadow-2xl border border-white/20 relative z-10 transition-all select-none">
        {/* Title branding matching Dribbble bubbly header */}
        <div className="text-center mb-8">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFDA79] text-[#2B60D8] font-bubbly font-black text-2xl shadow-md mb-4 rotate-[-3deg] hover:rotate-0 transition-transform">
            ms
          </div>
          <h1 className="text-3xl font-bubbly font-black uppercase text-[#2B60D8] tracking-wide leading-none">
            Welcome Back
          </h1>
          <p className="text-xs font-semibold text-slate-400 mt-2">Sign in to access your CMS Admin Dashboard</p>
        </div>

        {error && (
          <div className="mb-5 rounded-2xl bg-rose-50 border border-rose-100 p-4 text-xs font-bold text-rose-600 flex items-start gap-2.5">
            <svg className="h-5 w-5 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleLogin} className="space-y-5">
          {/* Email / Username field */}
          <div className="space-y-1.5">
            <label className="block text-xs font-black text-slate-500 uppercase tracking-wide">Email or Username</label>
            <div className="relative">
              <input
                type="text"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin or admin@example.com"
                className="w-full rounded-2xl border border-slate-200 bg-slate-50/50 pl-4 pr-10 py-3.5 text-sm text-slate-800 placeholder-slate-400 focus:border-[#2B60D8] focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-150 focus:ring-blue-500/10 transition-all"
              />
              <UserIcon className="absolute right-4 top-1/2 -translate-y-1/2 h-4.5 w-4.5 text-slate-400" />
            </div>
          </div>

          {/* Password field */}
          <div className="space-y-1.5">
            <label className="block text-xs font-black text-slate-500 uppercase tracking-wide">Password</label>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-2xl border border-slate-200 bg-slate-50/50 pl-4 pr-12 py-3.5 text-sm text-slate-800 placeholder-slate-400 focus:border-[#2B60D8] focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all"
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#2B60D8] transition-colors"
              >
                {showPassword ? <EyeOff className="h-4.5 w-4.5" /> : <Eye className="h-4.5 w-4.5" />}
              </button>
            </div>
          </div>

          {/* Sign In Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-[#FF5B22] py-4 text-sm font-black uppercase tracking-wider text-white shadow-lg shadow-orange-500/25 hover:bg-[#e04a15] hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                <span>Signing in...</span>
              </>
            ) : (
              <span>Sign In</span>
            )}
          </button>
        </form>

        <div className="mt-8 border-t border-slate-100 pt-6 text-center text-xs text-slate-400 font-semibold">
          Don&apos;t have an account?{" "}
          <Link href="/auth/register" className="font-black text-[#FF5B22] hover:text-[#e04a15] hover:underline">
            Register here
          </Link>
        </div>
      </div>
    </div>
  );
}
