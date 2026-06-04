"use client";

import { FC, useState } from "react";
import { useAuthStore } from "@/store/authStore";

interface ILoginFormProps {
  onSuccess?: () => void;
}

export const LoginForm: FC<ILoginFormProps> = ({ onSuccess }) => {
  const [email, setEmail] = useState("");
  const [name, setName] = useState("");
  const login = useAuthStore((state) => state.login);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email && name) {
      login(email, name);
      onSuccess?.();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="space-y-2">
        <label className="text-sm font-bold text-slate-700">Name</label>
        <input
          type="text"
          className="input"
          placeholder="John Doe"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
      </div>
      <div className="space-y-2">
        <label className="text-sm font-bold text-slate-700">Email</label>
        <input
          type="email"
          className="input"
          placeholder="john@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>
      <button type="submit" className="btn-primary w-full h-12 mt-2">
        Sign In
      </button>
      <p className="text-center text-[10px] text-slate-400 mt-4">
        Everything happens locally. No data is sent to any server.
      </p>
    </form>
  );
};
