"use client";

import Link from "next/link";
import type { ComponentProps } from "react";
import { GlassButton } from "../liquid-glass/glass-button";

export function GlassLink(props: ComponentProps<typeof Link>) {
  return <GlassButton asChild size="sm" pull={false}><Link {...props} /></GlassButton>;
}
