import type { ComponentProps, ReactNode } from "react";

import { ButtonControl, ButtonLink } from "./Button.styles";

type Variant = "primary" | "secondary" | "soft";
type Size = "default" | "compact" | "hero";

type Shared = {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
};

type AsButton = Shared &
  Omit<ComponentProps<"button">, "children"> & {
    href?: undefined;
  };

type AsLink = Shared &
  Omit<ComponentProps<"a">, "children"> & {
    href: string;
  };

export function Button({
  variant = "primary",
  size = "default",
  children,
  ...props
}: AsButton | AsLink) {
  if ("href" in props && typeof props.href === "string") {
    return (
      <ButtonLink data-variant={variant} data-size={size} {...props}>
        {children}
      </ButtonLink>
    );
  }

  return (
    <ButtonControl
      type="button"
      data-variant={variant}
      data-size={size}
      {...props}
    >
      {children}
    </ButtonControl>
  );
}
