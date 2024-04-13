"use client"
import React, { Suspense } from 'react';
import { SidebarTopbarLayout } from "@/components/atoms/sidebarTopbarLayout";
import { BreadCrumbs } from "@/components/molecules/breadCrumbs";
import { TopBar } from "@/components/molecules/topBar";
import { Sidebar } from "@/components/organisms/sidebar/Sidebar";
import { UserButton } from "@clerk/nextjs";
import { LoadingScreen } from '@/components/molecules/loadingScreen';

export default function MainLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const [toggled, setToggled] = React.useState(false)
  const [broken, setBroken] = React.useState(false)
  function onBreakPoint(broken: boolean) {
    setBroken(broken)
  }

  return (
    <Suspense fallback={<LoadingScreen />}>
      <SidebarTopbarLayout
        sidebar={<Suspense fallback={<div>Loading...</div>}><Sidebar toggled={toggled} broken={broken} setBroken={setBroken} onBreakPoint={onBreakPoint} setToggled={setToggled} /></Suspense>}
        topbar={
          <Suspense fallback={<div className='w-full bg-background px-4 flex justify-between items-center h-[50px] text-white'>Loading...</div>}>
            <TopBar
              broken={broken}
              setSidebarToggled={setToggled}
              sidebarToggled={toggled}
              leftComponent={<BreadCrumbs />}
              rightComponent={<UserButton />}
            />
          </Suspense>
        }
        mobile={false}
      >
        <Suspense fallback={<LoadingScreen />}>
          {children}
        </Suspense>
      </SidebarTopbarLayout>
    </Suspense>
  );
}
