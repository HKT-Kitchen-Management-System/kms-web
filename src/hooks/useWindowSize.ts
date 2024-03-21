"use client"
import { useCallback, useLayoutEffect, useState } from "react";

export interface UseWindowSizeParams {
  onResize: (width: number, height: number) => void;
}

export type WindowSize = { width: number; height: number };
export function useWindowSize(params: UseWindowSizeParams) {
  const [windowSize, setWindowSize] = useState({ width: 0, height: 0 });

  const handleSize = useCallback(() => {
    params.onResize(window.innerWidth, window.innerHeight);
    setWindowSize({
      width: window.innerWidth,
      height: window.innerHeight
    });

  }, [params]);
  useLayoutEffect(() => {
    handleSize();

    window.addEventListener("resize", handleSize);

    return () => window.removeEventListener("resize", handleSize);
  }, [handleSize]);

  return windowSize;
}

