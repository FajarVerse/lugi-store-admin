"use client";

import AuthLayout from "@/layouts/auth-layout";
import Image from "next/image";

export default function Home() {
  return (
    <AuthLayout>
      <div className="flex min-h-screen items-center justify-center bg-background transition-colors">
        <h1 className="text-3xl font-medium text-primary font-jetbrains">
          Hello world
        </h1>
      </div>
    </AuthLayout>
  );
}
