import type { ReactNode } from "react";
import { cn } from "@/lib/cn";
import { Lock } from "./icons";

/** Reusable macOS-style browser window chrome. Server component — pure markup. */
export function BrowserMockup({
  url,
  children,
  className,
}: {
  url: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <div className={cn("window", className)}>
      <div className="window-bar">
        <span className="dots">
          <i />
          <i />
          <i />
        </span>
        <span className="window-url">
          <Lock className="lock" aria-hidden="true" />
          <span>{url}</span>
        </span>
      </div>
      {children}
    </div>
  );
}
