"use client";

import OuterProviders from "@/providers";
import { ReactNode } from "react";

export default function Provider({ children }: { children: ReactNode }) {
  return <OuterProviders>{children}</OuterProviders>;
}
