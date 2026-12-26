import * as React from "react";

import { cn } from "@/lib/utils";

const Textarea = React.forwardRef<HTMLTextAreaElement, React.ComponentProps<"textarea">>(
  ({ className, ...props }, ref) => {
    return (
      <textarea
        className={cn(
          "flex min-h-[60px] w-full rounded-sm border border-input bg-card px-3 py-2.5 text-base transition placeholder:text-muted-foreground focus-visible:outline-none focus-visible:border-[var(--border-focus)] focus-visible:shadow-focus-ring disabled:cursor-not-allowed disabled:bg-muted",
          className,
        )}
        ref={ref}
        {...props}
      />
    );
  },
);
Textarea.displayName = "Textarea";

export { Textarea };
