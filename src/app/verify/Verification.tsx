"use client"
import React, { useState, useEffect } from "react";
import { useSignIn } from "@clerk/nextjs";
import { useRouter, useSearchParams } from "next/navigation";
import { LoadingScreen } from "@/components/molecules/loadingScreen";

function onSuccessfulSignIn(router: any, shiftId: any) {
  router.push(`/availability/${shiftId}`)
}

export function Verification() {
  const [isClient, setIsClient] = useState(false)
  const params = useSearchParams()
  const signInToken = params.get("token")
  const shiftId = params.get("shiftId")
  const { signIn, setActive } = useSignIn();
  const router = useRouter()


  useEffect(() => {
    setIsClient(true)
  }, [])

  useEffect(() => {
    (async () => {
      if (!signIn) return
      if (!setActive) return
      if (!isClient) return
      try {
        const res = await signIn.create({
          strategy: "ticket",
          ticket: `${signInToken}`,
        })

        setActive({
          session: res.createdSessionId,
          beforeEmit: () => onSuccessfulSignIn(router, shiftId),
        });
      } catch (error) {
        console.error("Error signing in:", error);
      }
    })()
  }, [signIn, setActive, isClient, signInToken, router, shiftId])


  return <LoadingScreen />
}
