"use client";

import { useState } from "react";
import { CubesCanvas, LoginForm } from "@/components/login/";
import { useRouter } from "next/navigation";

export default function LoginPage() {
  const router = useRouter();
  const [formData, setFormData] = useState({
    email: "",
    password: "",
    rememberMe: false,
  });

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2 gap-0 p-8">
      {/* Left Side: Login Form */}
      <div className="flex flex-col justify-center px-10 py-16">
        <h1 className="text-3xl leading-tight mb-6 font-light">Welcome Back</h1>
        <p className="mb-10 font-normal">Login to your account to continue</p>

        <LoginForm
          formData={formData}
          onInputChange={handleInputChange}
          onSubmit={handleSubmit}
        />

        <div className="mt-8 text-sm">
          Don&apos;t have an account?{" "}
          <a
            href="#"
            className="text-blue-500 hover:underline transition-colors"
          >
            Sign up
          </a>
        </div>
      </div>

      {/* Right Side: 3D Cubes */}
      <div className="hidden md:block glass bg-zinc-600 relative items-center justify-center rounded-xl">
        <CubesCanvas />
      </div>
    </div>
  );
}
