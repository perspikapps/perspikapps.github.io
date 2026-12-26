import * as React from "react";

import { cn } from "@/lib/utils";

function Tag({ className, ...props }: React.HTMLAttributes<HTMLSpanElement>) {
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-sm border border-[var(--border-subtle)] bg-muted px-2.5 py-1 text-sm font-medium text-foreground",
        className,
      )}
      {...props}
    />
  );
}

export { Tag };
