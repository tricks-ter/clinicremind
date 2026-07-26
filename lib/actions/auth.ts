"use server";

import { db } from "@/lib/db";
import { registerSchema } from "@/lib/validations/auth";
import bcrypt from "bcryptjs";
import { signIn } from "@/lib/auth";
import { AuthError } from "next-auth";
import { slugify } from "@/lib/utils";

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

  const existingUser = await db.user.findUnique({ where: { email } });
  if (existingUser) {
    return { error: "An account with this email already exists" };
  }

  const hashedPassword = await bcrypt.hash(password, 12);

  try {
    await db.user.create({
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
  const user = await db.user.findUnique({ where: { email } });

  if (!user) {
    return {
      success:
        "If an account with that email exists, we sent a password reset link.",
    };
  }

  // TODO: send reset email via Resend / SendGrid
  return {
    success:
      "If an account with that email exists, we sent a password reset link.",
  };
}

export async function completeOnboarding(
  userId: string,
  doctorData?: { name: string; specialization?: string; phone?: string }
) {
  try {
    const user = await db.user.findUnique({
      where: { id: userId },
      include: { clinics: { take: 1 } },
    });

    if (!user) return { error: "User not found" };

    let clinicId: string;

    if (user.clinics.length === 0) {
      const baseName = user.clinicName ?? user.name ?? "My Clinic";
      const uniqueSlug = `${slugify(baseName)}-${userId.slice(0, 8)}`;

      const clinic = await db.clinic.create({
        data: {
          name: baseName,
          slug: uniqueSlug,
          email: user.email,
          members: {
            create: { userId: user.id, role: "OWNER" },
          },
        },
      });
      clinicId = clinic.id;
    } else {
      clinicId = user.clinics[0].clinicId;
    }

    if (doctorData?.name) {
      await db.doctor.create({
        data: {
          clinicId,
          name: doctorData.name,
          specialization: doctorData.specialization,
          phone: doctorData.phone,
        },
      });
    }

    await db.user.update({
      where: { id: userId },
      data: { onboardingCompleted: true },
    });

    return { success: true };
  } catch (err) {
    console.error("completeOnboarding error:", err);
    return { error: "Failed to complete onboarding" };
  }
}
