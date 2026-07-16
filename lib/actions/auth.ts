"use server";

import { prisma } from "@/lib/prisma";
import { registerSchema } from "@/lib/validations/auth";
import bcrypt from "bcryptjs";
import { signIn } from "@/lib/auth";
import { AuthError } from "next-auth";

export async function registerUser(formData: {
  name: string;
  email: string;
  phone: string;
  clinicName: string;
  password: string;
  confirmPassword: string;
  terms: boolean;
}) {
  const validatedFields = registerSchema.safeParse(formData);

  if (!validatedFields.success) {
    return {
      error: validatedFields.error.issues[0]?.message ?? "Invalid input",
    };
  }

  const { name, email, phone, clinicName, password } = validatedFields.data;

  const existingUser = await prisma.user.findUnique({
    where: { email },
  });

  if (existingUser) {
    return { error: "An account with this email already exists" };
  }

  const hashedPassword = await bcrypt.hash(password, 12);

  try {
    await prisma.user.create({
      data: {
        name,
        email,
        phone,
        clinicName,
        password: hashedPassword,
        role: "CLINIC_ADMIN",
        onboardingCompleted: false,
      },
    });

    return { success: "Account created successfully! Please sign in." };
  } catch {
    return { error: "Something went wrong. Please try again." };
  }
}

export async function loginUser(formData: {
  email: string;
  password: string;
}) {
  try {
    await signIn("credentials", {
      email: formData.email,
      password: formData.password,
      redirectTo: "/dashboard",
    });
  } catch (error) {
    if (error instanceof AuthError) {
      switch (error.type) {
        case "CredentialsSignin":
          return { error: "Invalid email or password" };
        default:
          return { error: "Something went wrong. Please try again." };
      }
    }
    throw error;
  }
}

export async function forgotPassword(email: string) {
  const user = await prisma.user.findUnique({
    where: { email },
  });

  if (!user) {
    return {
      success:
        "If an account with that email exists, we sent a password reset link.",
    };
  }

  // TODO: Implement actual email sending with a service like Resend or SendGrid
  // For now, this is a placeholder
  return {
    success:
      "If an account with that email exists, we sent a password reset link.",
  };
}

export async function completeOnboarding(userId: string) {
  try {
    await prisma.user.update({
      where: { id: userId },
      data: { onboardingCompleted: true },
    });
    return { success: true };
  } catch {
    return { error: "Failed to complete onboarding" };
  }
}
