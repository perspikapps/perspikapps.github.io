import type { CSSProperties } from "react";
import { Toaster as Sonner } from "sonner";

type ToasterProps = React.ComponentProps<typeof Sonner>;

// Sonner ships unlayered CSS, so its variables and `!` utilities are the only way to restyle it.
const toasterStyle = {
  "--normal-bg": "var(--navy-800)",
  "--normal-text": "var(--text-on-brand)",
  "--normal-border": "var(--navy-800)",
  "--border-radius": "10px",
} as CSSProperties;

const Toaster = ({ ...props }: ToasterProps) => {
  return (
    <Sonner
      className="toaster group"
      style={toasterStyle}
      toastOptions={{
        classNames: {
          toast: "border-0! border-l-4! font-sans! text-sm! shadow-md!",
          success: "border-success-500!",
          warning: "border-warning-500!",
          error: "border-danger-500!",
          description: "text-on-brand/70!",
          actionButton: "bg-card! text-primary!",
          cancelButton: "bg-transparent! text-on-brand!",
        },
      }}
      {...props}
    />
  );
};

export { Toaster };
