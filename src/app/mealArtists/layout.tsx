"use client"
import MainLayout from "@/components/templates/mainLayout/MainLayout";

export default function MealArtistsLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <MainLayout>
      {children}
    </MainLayout>
  );
}
