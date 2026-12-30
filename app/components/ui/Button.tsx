import type { ComponentPropsWithoutRef } from "react";

type ButtonProps = ComponentPropsWithoutRef<"button"> & {
  variant?: "primary" | "secondary" | "icon" | "selectable";
};

export default function Button({ variant = "secondary", type = "button", ...props }: ButtonProps) {
  return <button type={type} data-button={variant} {...props} />;
}
