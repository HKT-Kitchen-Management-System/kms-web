'use client'
import ReactLoading from "react-loading"
import React from 'react';
import { colors } from "@/theme";


export function LoadingScreen() {
  return (
    <div className='w-screen h-screen flex justify-center items-center bg-background'>
      <ReactLoading type='spinningBubbles' color={colors.teal} />
    </div>
  )
}
