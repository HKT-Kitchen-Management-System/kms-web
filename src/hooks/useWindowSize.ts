import { useLayoutEffect, useState } from "react";
import { useWindowSize as uws } from "@uidotdev/usehooks";

export interface UseWindowSizeParams {
  onResize: (width: number, height: number) => void;
}

const handleSize = (setWindowSize: (size: WindowSize) => void, onResize: UseWindowSizeParams['onResize']) => {
  const width = window.innerWidth;
  const height = window.innerHeight;
  onResize(width, height);
  setWindowSize({ width, height });
};

export type WindowSize = { width: number | null; height: number | null };

export function useWindowSize() {
  const size: { width: number, height: number } = useWindowSize();



  // const [windowSize, setWindowSize] = useState<WindowSize>(() => ({
  //   width: window.innerWidth,
  //   height: window.innerHeight,
  // }));
  //
  // useLayoutEffect(() => {
  //   if (!params) return;
  //   const handleResize = () => handleSize(setWindowSize, params.onResize);
  //   handleResize(); // Initial resize
  //
  //   window.addEventListener("resize", handleResize);
  //
  //   return () => window.removeEventListener("resize", handleResize);
  // }, [params?.onResize, setWindowSize]);

  return size;
}
