"use client";

import { useState, useTransition } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { toast } from "sonner";
import {
  Eye,
  EyeOff,
  Loader2,
  CheckCircle2,
  XCircle,
  UserPlus,
} from "lucide-react";

import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import { registerSchema, type RegisterFormValues } from "@/lib/validations/auth";
import { registerUser } from "@/lib/actions/auth";

function PasswordStrengthBar({ password }: { password: string }) {
  const checks = [
    { label: "8+ characters", valid: password.length >= 8 },
    { label: "Uppercase letter", valid: /[A-Z]/.test(password) },
    { label: "Number", valid: /[0-9]/.test(password) },
  ];
  const score = checks.filter((c) => c.valid).length;
  const strengthLabel = ["Weak", "Fair", "Strong"][score - 1] ?? "";
  const strengthColor = [
    "bg-red-400",
    "bg-yellow-400",
    "bg-emerald-500",
  ][score - 1] ?? "bg-gray-200";

  if (!password) return null;

  return (
    <div className="mt-2 space-y-2">
      <div className="flex gap-1 h-1.5">
        {[0, 1, 2].map((i) => (
          <div
            key={i}
            className={`flex-1 rounded-full transition-all duration-300 ${i < score ? strengthColor : "bg-gray-200"}`}
          />
        ))}
      </div>
      {score > 0 && (
        <p
          className={`text-xs font-medium ${["text-red-500", "text-yellow-600", "text-emerald-600"][score - 1]}`}
        >
          {strengthLabel}
        </p>
      )}
      <div className="flex flex-wrap gap-x-3 gap-y-1">
        {checks.map((check) => (
          <span
            key={check.label}
            className={`text-xs flex items-center gap-1 ${check.valid ? "text-emerald-600" : "text-gray-400"}`}
          >
            {check.valid ? (
              <CheckCircle2 className="w-3 h-3" />
            ) : (
              <XCircle className="w-3 h-3" />
            )}
            {check.label}
          </span>
        ))}
      </div>
    </div>
  );
}

export default function RegisterPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [isPending, startTransition] = useTransition();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<RegisterFormValues>({
    resolver: zodResolver(registerSchema),
    defaultValues: { terms: false },
  });

  const passwordValue = watch("password", "");
  const termsValue = watch("terms");

  function onSubmit(data: RegisterFormValues) {
    setServerError(null);
    startTransition(async () => {
      const result = await registerUser(data);
      if (result.error) {
        setServerError(result.error);
        toast.error(result.error);
      } else {
        toast.success(result.success ?? "Account created!");
        router.push("/login?registered=1");
      }
    });
  }

  return (
    <div className="w-full max-w-lg mx-auto py-4">
      <Card className="shadow-xl border-0 bg-white/90 backdrop-blur-sm">
        <CardHeader className="space-y-2 pb-4">
          <div className="w-12 h-12 bg-teal-100 rounded-full flex items-center justify-center mx-auto mb-1">
            <UserPlus className="w-6 h-6 text-teal-600" />
          </div>
          <CardTitle className="text-2xl font-bold text-center text-gray-800">
            Create Your Clinic
          </CardTitle>
          <CardDescription className="text-center text-gray-500">
            Set up your ClinicRemind account in minutes
          </CardDescription>
        </CardHeader>

        <CardContent>
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
            {serverError && (
              <div className="bg-red-50 border border-red-200 rounded-lg p-3 text-sm text-red-600">
                {serverError}
              </div>
            )}

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="space-y-1.5">
                <Label htmlFor="name" className="text-gray-700 font-medium">
                  Full Name <span className="text-red-400">*</span>
                </Label>
                <Input
                  id="name"
                  placeholder="Dr. Ahmed Rahman"
                  disabled={isPending}
                  className="h-10 border-gray-200 focus:border-teal-500"
                  {...register("name")}
                />
                {errors.name && (
                  <p className="text-xs text-red-500">{errors.name.message}</p>
                )}
              </div>

              <div className="space-y-1.5">
                <Label
                  htmlFor="clinicName"
                  className="text-gray-700 font-medium"
                >
                  Clinic Name <span className="text-red-400">*</span>
                </Label>
                <Input
                  id="clinicName"
                  placeholder="Rahman Medical Center"
                  disabled={isPending}
                  className="h-10 border-gray-200 focus:border-teal-500"
                  {...register("clinicName")}
                />
                {errors.clinicName && (
                  <p className="text-xs text-red-500">
                    {errors.clinicName.message}
                  </p>
                )}
              </div>
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="email" className="text-gray-700 font-medium">
                Email Address <span className="text-red-400">*</span>
              </Label>
              <Input
                id="email"
                type="email"
                placeholder="admin@yourclinic.com"
                autoComplete="email"
                disabled={isPending}
                className="h-10 border-gray-200 focus:border-teal-500"
                {...register("email")}
              />
              {errors.email && (
                <p className="text-xs text-red-500">{errors.email.message}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="phone" className="text-gray-700 font-medium">
                Phone Number <span className="text-red-400">*</span>
              </Label>
              <div className="relative">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-gray-400 font-medium border-r border-gray-200 pr-2">
                  +880
                </span>
                <Input
                  id="phone"
                  type="tel"
                  placeholder="1XXXXXXXXX"
                  autoComplete="tel"
                  disabled={isPending}
                  className="h-10 pl-16 border-gray-200 focus:border-teal-500"
                  {...register("phone")}
                />
              </div>
              <p className="text-xs text-gray-400">
                Bangladesh format: +880 1XXXXXXXXX
              </p>
              {errors.phone && (
                <p className="text-xs text-red-500">{errors.phone.message}</p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label htmlFor="password" className="text-gray-700 font-medium">
                Password <span className="text-red-400">*</span>
              </Label>
              <div className="relative">
                <Input
                  id="password"
                  type={showPassword ? "text" : "password"}
                  placeholder="••••••••"
                  autoComplete="new-password"
                  disabled={isPending}
                  className="h-10 pr-10 border-gray-200 focus:border-teal-500"
                  {...register("password")}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  tabIndex={-1}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
              <PasswordStrengthBar password={passwordValue} />
              {errors.password && (
                <p className="text-xs text-red-500">
                  {errors.password.message}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label
                htmlFor="confirmPassword"
                className="text-gray-700 font-medium"
              >
                Confirm Password <span className="text-red-400">*</span>
              </Label>
              <div className="relative">
                <Input
                  id="confirmPassword"
                  type={showConfirm ? "text" : "password"}
                  placeholder="••••••••"
                  autoComplete="new-password"
                  disabled={isPending}
                  className="h-10 pr-10 border-gray-200 focus:border-teal-500"
                  {...register("confirmPassword")}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm(!showConfirm)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                  tabIndex={-1}
                  aria-label={showConfirm ? "Hide password" : "Show password"}
                >
                  {showConfirm ? (
                    <EyeOff className="w-4 h-4" />
                  ) : (
                    <Eye className="w-4 h-4" />
                  )}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="text-xs text-red-500">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>

            <div className="flex items-start gap-3 pt-1">
              <Checkbox
                id="terms"
                checked={termsValue}
                onCheckedChange={(checked) =>
                  setValue("terms", checked === true)
                }
                disabled={isPending}
                className="mt-0.5 border-gray-300 data-[state=checked]:bg-teal-600 data-[state=checked]:border-teal-600"
              />
              <label
                htmlFor="terms"
                className="text-sm text-gray-600 leading-relaxed cursor-pointer"
              >
                I agree to the{" "}
                <Link
                  href="/terms"
                  className="text-teal-600 hover:underline font-medium"
                >
                  Terms of Service
                </Link>{" "}
                and{" "}
                <Link
                  href="/privacy"
                  className="text-teal-600 hover:underline font-medium"
                >
                  Privacy Policy
                </Link>
              </label>
            </div>
            {errors.terms && (
              <p className="text-xs text-red-500 -mt-2">
                {errors.terms.message}
              </p>
            )}

            <Button
              type="submit"
              disabled={isPending}
              className="w-full h-11 bg-teal-600 hover:bg-teal-700 text-white font-semibold rounded-lg transition-all duration-200 shadow-md hover:shadow-lg"
            >
              {isPending ? (
                <>
                  <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                  Creating account...
                </>
              ) : (
                "Create Account"
              )}
            </Button>
          </form>
        </CardContent>

        <CardFooter className="flex justify-center pb-6">
          <p className="text-sm text-gray-500">
            Already have an account?{" "}
            <Link
              href="/login"
              className="text-teal-600 hover:text-teal-700 font-semibold hover:underline"
            >
              Sign In
            </Link>
          </p>
        </CardFooter>
      </Card>
    </div>
  );
}
