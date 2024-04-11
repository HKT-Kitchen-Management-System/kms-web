"use client"
import React from 'react';
import { SidebarTopbarLayout } from "@/components/atoms/sidebarTopbarLayout";
import { BreadCrumbs } from "@/components/molecules/breadCrumbs";
import { TopBar } from "@/components/molecules/topBar";
import { Sidebar } from "@/components/organisms/sidebar/Sidebar";
import { UserButton } from "@clerk/nextjs";

export default function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [toggled, setToggled] = React.useState(false)
  const [broken, setBroken] = React.useState(false)
  function onBreakPoint(broken: boolean) { }

  return (
    <SidebarTopbarLayout
      sidebar={<Sidebar toggled={toggled} broken={broken} setBroken={setBroken} onBreakPoint={onBreakPoint} setToggled={setToggled} />}
      topbar={
        <TopBar
          setSidebarToggled={setToggled}
          sidebarToggled={toggled}
          leftComponent={<BreadCrumbs />}
          rightComponent={<UserButton />}
        />
      }
      mobile={false}
    >
      {children}
    </SidebarTopbarLayout>
  );
}
