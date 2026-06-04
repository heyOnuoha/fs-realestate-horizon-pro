"use client";

import { FC, useState } from "react";
import { useAuthStore } from "@/store/authStore";

interface ISignUpFormProps {
  onSuccess?: () => void;
}

export const SignUpForm: FC<ISignUpFormProps> = ({ onSuccess }) => {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const signup = useAuthStore((state) => state.signup);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && name) {
      signup(email, name);
      onSuccess?.();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <label className="text-sm font-bold text-slate-700">Full Name</label>
        <input
          type="text"
          className="input"
          placeholder="Jane Doe"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>
      <div className="space-y-2">
        <label className="text-sm font-bold text-slate-700">Email Address</label>
        <input
          type="email"
          className="input"
          placeholder="jane@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>
      <button type="submit" className="btn-primary w-full h-12 mt-2">
        Create Account
      </button>
      <p className="text-center text-[10px] text-slate-400 mt-4">
        Your account and data stay strictly in this browser.
      </p>
    </form>
  );
};
