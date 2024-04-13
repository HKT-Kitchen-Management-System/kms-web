"use client"
import React, { useState, useEffect } from "react";
import { useSignIn, useSession } from "@clerk/nextjs";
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
  const session = useSession()


  useEffect(() => {
    setIsClient(true)
  }, [])

  useEffect(() => {
    (async () => {
      if (!signIn) {
        console.log("No signIn object found")
        return
      }
      if (!setActive) {
        console.log("No setActive object found")
        return
      }
      if (!isClient) {
        console.log("No isClient object found")
        return
      }
      if (!session) {
        console.log("No session object found")
        return
      }
      let res = null
      try {

        if (session.isSignedIn) {
          return onSuccessfulSignIn(router, shiftId)
        }

        res = await signIn.create({
          strategy: "ticket",
          ticket: `${signInToken}`,
        })

        setActive({
          session: res.createdSessionId,
          beforeEmit: () => onSuccessfulSignIn(router, shiftId),
        });
      } catch (error) {
        console.error("Error signing in:", error);
        console.error("res", res)
        console.error("signIn", signIn)
        console.error("setActive", setActive)
        console.error("isClient", isClient)
        console.error("signInToken", signInToken)
      }
    })()
  }, [signIn, setActive, isClient, signInToken, router, shiftId, session])


  return <LoadingScreen />
}
