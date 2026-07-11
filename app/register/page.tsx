"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import Link from "next/link";
import { Eye, EyeOff, Loader2, GraduationCap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

const registerFormSchema = z
  .object({
    name: z
      .string()
      .min(2, "Name must be at least 2 characters")
      .max(50, "Name is too long"),

    email: z.string().email("Enter a valid email address"),

    password: z
      .string()
      .min(8, "Password must be at least 8 characters"),

    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    path: ["confirmPassword"],
    message: "Passwords do not match",
  });

type RegisterFormValues = z.infer<typeof registerFormSchema>;

export default function RegisterPage() {
  const router = useRouter();

  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] =
    useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerFormSchema),
  });

  async function onSubmit(values: RegisterFormValues) {
    try {
      setLoading(true);

      const response = await fetch("/api/auth/register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: values.name,
          email: values.email,
          password: values.password,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        alert(data.message || "Registration failed");
        return;
      }

      router.push(
        `/verify-email?email=${encodeURIComponent(values.email)}`
      );
    } catch (error) {
      console.error(error);
      alert("Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-950 via-slate-900 to-black flex items-center justify-center px-6 py-12">

      <div className="w-full max-w-md rounded-3xl border border-white/10 bg-white/5 backdrop-blur-xl p-8 shadow-2xl">

        <div className="flex flex-col items-center mb-8">

          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-blue-600 mb-4">

            <GraduationCap className="h-8 w-8 text-white" />

          </div>

          <h1 className="text-3xl font-bold text-white">
            Create Account
          </h1>

          <p className="text-zinc-400 mt-2 text-center">
            Join StudyIt and unlock your AI learning workspace.
          </p>

        </div>

        <form
               onSubmit={handleSubmit(onSubmit)}
               className="space-y-5"
        >
        
  <div>
    <Label htmlFor="name">Full Name</Label>
    <Input
      id="name"
      placeholder="John Doe"
      {...register("name")}
    />
    {errors.name && (
      <p className="mt-1 text-sm text-red-400">
        {errors.name.message}
      </p>
    )}
  </div>

  <div>
    <Label htmlFor="email">Email</Label>
    <Input
      id="email"
      type="email"
      placeholder="you@example.com"
      {...register("email")}
    />
    {errors.email && (
      <p className="mt-1 text-sm text-red-400">
        {errors.email.message}
      </p>
    )}
  </div>

  <div className="relative">
    <Label htmlFor="password">Password</Label>

    <Input
      id="password"
      type={showPassword ? "text" : "password"}
      placeholder="••••••••"
      {...register("password")}
    />

    <button
      type="button"
      onClick={() => setShowPassword(!showPassword)}
      className="absolute right-3 top-9 text-zinc-400"
    >
      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
    </button>

    {errors.password && (
      <p className="mt-1 text-sm text-red-400">
        {errors.password.message}
      </p>
    )}
  </div>

  <div className="relative">
    <Label htmlFor="confirmPassword">
      Confirm Password
    </Label>

    <Input
      id="confirmPassword"
      type={showConfirmPassword ? "text" : "password"}
      placeholder="••••••••"
      {...register("confirmPassword")}
    />

    <button
      type="button"
      onClick={() =>
        setShowConfirmPassword(!showConfirmPassword)
      }
      className="absolute right-3 top-9 text-zinc-400"
    >
      {showConfirmPassword ? (
        <EyeOff size={18} />
      ) : (
        <Eye size={18} />
      )}
    </button>

    {errors.confirmPassword && (
      <p className="mt-1 text-sm text-red-400">
        {errors.confirmPassword.message}
      </p>
    )}
  </div>

  <Button
    type="submit"
    className="w-full"
    disabled={loading}
  >
    {loading ? (
      <>
        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
        Creating Account...
      </>
    ) : (
      "Create Account"
    )}
  </Button>

  <p className="text-center text-sm text-zinc-400">
    Already have an account?{" "}
    <Link
      href="/login"
      className="text-blue-400 hover:text-blue-300"
    >
      Sign In
    </Link>
  </p>
</form>

</div>
</main>
);
}   