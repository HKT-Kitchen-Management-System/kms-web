
"use client"
import { SidebarTopbarLayout } from "@/components/atoms/sidebarTopbarLayout";
import { Text } from "@/components/atoms/text";
import { TopBar } from "@/components/molecules/topBar";
import { Sidebar } from "@/components/organisms/sidebar/Sidebar";
import { UserButton } from "@clerk/nextjs";

export default function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <SidebarTopbarLayout
      sidebar={<Sidebar />}
      topbar={
        <TopBar
          leftComponent={<Text text='Left' variant='body1' color={'snow'} />}
          rightComponent={<UserButton />}
        />
      }
      mobile={false}
    >
      {children}
    </SidebarTopbarLayout>
  );
}
