"use client";

import { LogIn, Mail, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { supabase } from "@/lib/supabase";

export function AuthFlow() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("Demo mode is active until Supabase environment keys are added.");

  async function signIn() {
    if (!supabase) {
      setMessage("Add Supabase keys to enable magic-link sign in. The UI is running in local demo mode.");
      return;
    }

    const { error } = await supabase.auth.signInWithOtp({
      email,
      options: { emailRedirectTo: window.location.origin }
    });

    setMessage(error ? error.message : "Magic link sent. Check your inbox.");
  }

  return (
    <section className="glass-panel rounded-3xl p-5 sm:p-6" id="auth">
      <p className="text-sm font-semibold uppercase tracking-[0.18em] text-ice-500">Authentication</p>
      <h2 className="mt-1 text-2xl font-black text-pengu-navy">A calm way back in</h2>
      <div className="mt-5 rounded-2xl bg-white/82 p-4">
        <label className="text-sm font-bold text-pengu-dusk" htmlFor="email">
          Email
        </label>
        <div className="mt-2 flex flex-col gap-2 sm:flex-row">
          <div className="relative flex-1">
            <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-ice-500" size={18} />
            <input
              className="w-full rounded-2xl border border-ice-200 bg-ice-50 py-3 pl-11 pr-4 font-semibold text-pengu-navy"
              id="email"
              placeholder="student@example.com"
              type="email"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
            />
          </div>
          <button className="inline-flex items-center justify-center gap-2 rounded-2xl bg-pengu-navy px-5 py-3 font-bold text-white shadow-cozy" onClick={signIn}>
            <LogIn size={18} />
            Send link
          </button>
        </div>
        <p className="mt-3 flex items-center gap-2 text-sm text-pengu-dusk">
          <ShieldCheck size={16} />
          {message}
        </p>
      </div>
    </section>
  );
}
