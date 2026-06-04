"use client";

import { FC, useState } from "react";
import { X } from "lucide-react";
import { LoginForm } from "@/forms/LoginForm";
import { SignUpForm } from "@/forms/SignUpForm";

interface IAuthModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const AuthModal: FC<IAuthModalProps> = ({ isOpen, onClose }) => {
  const [mode, setMode] = useState<"login" | "signup">("login");

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-slate-900/40 backdrop-blur-sm"
        onClick={onClose}
      />
      
      {/* Modal */}
      <div className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl overflow-hidden animate-in fade-in zoom-in duration-300">
        <div className="px-8 pt-8 pb-4 flex items-center justify-between">
          <h2 className="text-2xl font-black tracking-tight text-slate-900">
            {mode === "login" ? "Welcome back" : "Join Horizon Pro"}
          </h2>
          <button 
            onClick={onClose}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 transition-colors"
          >
            <X className="h-5 w-5" />
          </button>
        </div>
        
        <div className="px-8 pb-10">
          <div className="flex gap-4 border-b border-slate-100 mb-8">
            <button 
              onClick={() => setMode("login")}
              className={`pb-4 text-sm font-bold transition-colors relative ${
                mode === "login" ? "text-rose-600" : "text-slate-400 hover:text-slate-600"
              }`}
            >
              Sign In
              {mode === "login" && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-rose-600 rounded-full" />}
            </button>
            <button 
              onClick={() => setMode("signup")}
              className={`pb-4 text-sm font-bold transition-colors relative ${
                mode === "signup" ? "text-rose-600" : "text-slate-400 hover:text-slate-600"
              }`}
            >
              Sign Up
              {mode === "signup" && <div className="absolute bottom-0 left-0 right-0 h-0.5 bg-rose-600 rounded-full" />}
            </button>
          </div>

          {mode === "login" ? (
            <LoginForm onSuccess={onClose} />
          ) : (
            <SignUpForm onSuccess={onClose} />
          )}

          <p className="mt-8 text-center text-xs text-slate-500">
            {mode === "login" ? "New to Horizon Pro?" : "Already have an account?"}{" "}
            <button 
              onClick={() => setMode(mode === "login" ? "signup" : "login")}
              className="font-bold text-rose-600 hover:underline"
            >
              {mode === "login" ? "Create an account" : "Sign in instead"}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};
