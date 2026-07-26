"use client";

import React, { useState } from "react";
import { signUp } from "@/lib/auth-client";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, User as UserIcon, Mail, Lock } from "lucide-react";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("writer");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const handleRegister = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError(null);

    try {
      const res = await signUp.email({
        email,
        password,
        name,
        // @ts-ignore - custom field role
        role: role,
        callbackURL: "/admin/dashboard",
      });

      if (res?.error) {
        setError(res.error.message || "Failed to create account.");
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

      <div className="w-full max-w-md rounded-[40px] bg-white p-8 sm:p-10 shadow-2xl border border-white/20 relative z-10 transition-all select-none">
        {/* Title branding matching Dribbble bubbly header */}
        <div className="text-center mb-6">
          <Link href="/" className="inline-flex items-center gap-2 text-xs font-bold text-[#2B60D8] hover:underline mb-4">
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to Home</span>
          </Link>
          <h1 className="text-3xl font-bubbly font-black uppercase text-[#2B60D8] tracking-wide leading-none">
            Create Profile
          </h1>
          <p className="text-xs font-semibold text-slate-400 mt-2">Register a new profile to access the CMS Dashboard</p>
        </div>

        {error && (
          <div className="mb-5 rounded-2xl bg-rose-50 border border-rose-100 p-4 text-xs font-bold text-rose-600 flex items-start gap-2.5">
            <svg className="h-5 w-5 shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handleRegister} className="space-y-4.5">
          {/* Full Name field */}
          <div className="space-y-1">
            <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wide">Full Name</label>
            <div className="relative">
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
                className="w-full rounded-2xl border border-slate-200 bg-slate-50/50 pl-4 pr-10 py-3 text-sm text-slate-800 placeholder-slate-400 focus:border-[#2B60D8] focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all"
              />
              <UserIcon className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            </div>
          </div>

          {/* Email field */}
          <div className="space-y-1">
            <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wide">Email Address</label>
            <div className="relative">
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="user@example.com"
                className="w-full rounded-2xl border border-slate-200 bg-slate-50/50 pl-4 pr-10 py-3 text-sm text-slate-800 placeholder-slate-400 focus:border-[#2B60D8] focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all"
              />
              <Mail className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            </div>
          </div>

          {/* Password field */}
          <div className="space-y-1">
            <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wide">Password</label>
            <div className="relative">
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full rounded-2xl border border-slate-200 bg-slate-50/50 pl-4 pr-10 py-3 text-sm text-slate-800 placeholder-slate-400 focus:border-[#2B60D8] focus:bg-white focus:outline-none focus:ring-4 focus:ring-blue-500/10 transition-all"
              />
              <Lock className="absolute right-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            </div>
          </div>

          {/* Role selector field */}
          <div className="space-y-1.5">
            <label className="block text-[10px] font-black text-slate-500 uppercase tracking-wide">Primary Role</label>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setRole("admin")}
                className={`rounded-2xl border py-3 text-xs font-black uppercase tracking-wider transition-all ${
                  role === "admin"
                    ? "border-[#2B60D8] bg-[#2B60D8] text-white shadow-md shadow-blue-500/10"
                    : "border-slate-200 bg-white text-slate-500 hover:bg-slate-50"
                }`}
              >
                Admin
              </button>
              <button
                type="button"
                onClick={() => setRole("writer")}
                className={`rounded-2xl border py-3 text-xs font-black uppercase tracking-wider transition-all ${
                  role === "writer"
                    ? "border-[#2B60D8] bg-[#2B60D8] text-white shadow-md shadow-blue-500/10"
                    : "border-slate-200 bg-white text-slate-500 hover:bg-slate-50"
                }`}
              >
                Writer
              </button>
            </div>
          </div>

          {/* Sign Up Button */}
          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-[#FF5B22] py-3.5 text-sm font-black uppercase tracking-wider text-white shadow-lg shadow-orange-500/25 hover:bg-[#e04a15] hover:scale-[1.01] active:scale-[0.99] transition-all disabled:opacity-50 flex items-center justify-center gap-2"
          >
            {loading ? (
              <>
                <svg className="animate-spin h-4 w-4 text-white" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                <span>Creating account...</span>
              </>
            ) : (
              <span>Register</span>
            )}
          </button>
        </form>

        <div className="mt-6 border-t border-slate-100 pt-5 text-center text-xs text-slate-400 font-semibold">
          Already have an account?{" "}
          <Link href="/auth/login" className="font-black text-[#FF5B22] hover:text-[#e04a15] hover:underline">
            Sign in here
          </Link>
        </div>
      </div>
    </div>
  );
}
