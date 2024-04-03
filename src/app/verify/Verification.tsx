"use client"
import React, { useState, useEffect } from "react";
import { useSignIn } from "@clerk/nextjs";
import { useRouter, useSearchParams } from "next/navigation";
import { LoadingScreen } from "@/components/molecules/loadingScreen";


export function Verification() {
  const [isClient, setIsClient] = useState(false)
  const params = useSearchParams()
  const signInToken = params.get("token")
  const shiftId = params.get("shiftId")
  const { signIn, setActive } = useSignIn();
  const router = useRouter()

  function onSuccessfulSignIn() {
    router.push(`/availability/${shiftId}`)
  }

  useEffect(() => {
    setIsClient(true)
  }, [])

  useEffect(() => {
    (async () => {
      if (!signIn) return
      if (!setActive) return
      if (!isClient) return
      const res = await signIn.create({
        strategy: "ticket",
        ticket: `${signInToken}`,
      })
      setActive({
        session: res.createdSessionId,
        beforeEmit: () => onSuccessfulSignIn(),
      });
    })()
  }, [signIn, setActive])


  return <LoadingScreen />
}
