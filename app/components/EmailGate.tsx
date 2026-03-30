"use client";

import { useState } from "react";

export default function EmailGate() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent">("idle");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email) return;
    setStatus("sending");
    setTimeout(() => setStatus("sent"), 1200);
  };

  if (status === "sent") {
    return (
      <div className="border border-[#FDE68A] rounded-2xl p-6 bg-amber-50">
        <div className="flex items-center gap-3 mb-2">
          <div className="w-5 h-5 rounded-full bg-emerald-600 flex items-center justify-center shadow-sm">
            <svg width="12" height="12" viewBox="0 0 16 16" fill="none"><path d="M13 4.5L6.5 11L3 7.5" stroke="white" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/></svg>
          </div>
          <span className="text-[14px] font-bold text-gray-900">Code is on its way!</span>
        </div>
        <p className="text-[13px] text-amber-900/60 leading-relaxed pl-8">
          We've sent the template instructions to <span className="font-bold text-amber-900">{email}</span>.
        </p>
      </div>
    );
  }

  return (
    <div className="border border-gray-100 rounded-2xl p-6 bg-white shadow-sm">
      <div className="w-10 h-10 rounded-xl bg-amber-100 border border-amber-200 flex items-center justify-center text-amber-700 mb-4">
         <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"/><path d="m22 6-10 7L2 6"/></svg>
      </div>
      <h3 className="text-[15px] font-bold text-gray-900 mb-1">Get the Code</h3>
      <p className="text-[13px] text-gray-500 mb-5 leading-relaxed">Join our developer list to receive the source code and updates.</p>
      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your@email.com"
          required
          className="w-full text-[14px] px-4 py-3 border border-gray-200 rounded-xl bg-white text-gray-900 placeholder:text-gray-400 focus:outline-none focus:ring-4 focus:ring-amber-500/10 focus:border-amber-500 transition-all font-medium"
        />
        <button
          type="submit"
          disabled={status === "sending"}
          className="w-full text-[14px] font-bold bg-gray-900 text-white py-3.5 rounded-xl hover:bg-gray-800 transition-all disabled:opacity-50 shadow-sm"
        >
          {status === "sending" ? (
            <span className="flex items-center justify-center gap-2">
              <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24" fill="none"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"/><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z"/></svg>
              Processing...
            </span>
          ) : "Access Access Repository"}
        </button>
      </form>
      <p className="text-[11px] text-gray-400 mt-4 text-center">Free forever. No spam, just code.</p>
    </div>
  );
}
