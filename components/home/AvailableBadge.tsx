import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { GlassButton } from "@/components/liquid-glass/glass-button";

export function AvailableBadge() {
  return (
    <GlassButton asChild pull={false} tint={0.5} className="availability-cta">
      <Link href="/contact">
        <span className="inline-flex items-center gap-2">
          <span className="availability-dot" aria-hidden="true" />
          Available for freelance <ArrowUpRight aria-hidden="true" />
        </span>
      </Link>
    </GlassButton>
  );
}
