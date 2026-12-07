import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

import { cn } from "./cn";
import { CP_VARIANTS } from "./variants";

const ACCENT_BAR =
  "relative before:pointer-events-none before:absolute before:-inset-px before:rounded-[inherit] before:content-['']";

const cardVariants = cva(
  "bg-card text-card-foreground flex flex-col gap-6 rounded-xl border py-6",
  {
    variants: {
      variant: {
        default: "shadow-sm",
        [CP_VARIANTS.CARD.DEFAULT]: "shadow-sm",
        [CP_VARIANTS.CARD.ELEVATED]: "shadow-lg",
        [CP_VARIANTS.CARD.BORDERED]: "border-2 shadow-none",
        [CP_VARIANTS.CARD.FLAT]: "shadow-none",
      },

      accentColor: {
        [CP_VARIANTS.CARD_ACCENT_COLOR.PRIMARY]: "[--card-accent:var(--color-primary)]",
        [CP_VARIANTS.CARD_ACCENT_COLOR.INFO]: "[--card-accent:var(--color-cj-blue)]",
        [CP_VARIANTS.CARD_ACCENT_COLOR.SUCCESS]: "[--card-accent:var(--color-cj-green)]",
        [CP_VARIANTS.CARD_ACCENT_COLOR.WARNING]: "[--card-accent:var(--color-cj-yellow)]",
        [CP_VARIANTS.CARD_ACCENT_COLOR.DANGER]: "[--card-accent:var(--color-cj-red)]",
        [CP_VARIANTS.CARD_ACCENT_COLOR.NEUTRAL]: "[--card-accent:var(--color-warmgray-300)]",
      },

      accentSide: {
        [CP_VARIANTS.CARD_ACCENT_SIDE.NONE]: "",
        [CP_VARIANTS.CARD_ACCENT_SIDE.LEFT]:
          `${ACCENT_BAR} before:border-l-4 before:border-l-[var(--card-accent)]`,
        [CP_VARIANTS.CARD_ACCENT_SIDE.RIGHT]:
          `${ACCENT_BAR} before:border-r-4 before:border-r-[var(--card-accent)]`,
        [CP_VARIANTS.CARD_ACCENT_SIDE.TOP]:
          `${ACCENT_BAR} before:border-t-4 before:border-t-[var(--card-accent)]`,
        [CP_VARIANTS.CARD_ACCENT_SIDE.BOTTOM]:
          `${ACCENT_BAR} before:border-b-4 before:border-b-[var(--card-accent)]`,
      },
    },
    defaultVariants: {
      variant: "default",
      accentColor: CP_VARIANTS.CARD_ACCENT_COLOR.PRIMARY,
      accentSide: CP_VARIANTS.CARD_ACCENT_SIDE.NONE,
    },
  },
);

type CardProps = React.ComponentProps<"div"> & VariantProps<typeof cardVariants>;

function Card({ className, variant, accentColor, accentSide, ...props }: CardProps) {
  return (
    <div
      data-slot="card"
      data-accent-side={accentSide ?? CP_VARIANTS.CARD_ACCENT_SIDE.NONE}
      className={cn(cardVariants({ variant, accentColor, accentSide }), className)}
      {...props}
    />
  );
}

Card.displayName = "Card";

function CardHeader({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-header"
      className={cn(
        "@container/card-header grid auto-rows-min grid-rows-[auto_auto] items-start gap-1.5 px-6 has-data-[slot=card-action]:grid-cols-[1fr_auto] [.border-b]:pb-6",
        className,
      )}
      {...props}
    />
  );
}

CardHeader.displayName = "CardHeader";

function CardTitle({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-title"
      className={cn("leading-none font-semibold", className)}
      {...props}
    />
  );
}

CardTitle.displayName = "CardTitle";

function CardDescription({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-description"
      className={cn("text-muted-foreground text-sm", className)}
      {...props}
    />
  );
}

CardDescription.displayName = "CardDescription";

function CardAction({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-action"
      className={cn("col-start-2 row-span-2 row-start-1 self-start justify-self-end", className)}
      {...props}
    />
  );
}

CardAction.displayName = "CardAction";

function CardContent({ className, ...props }: React.ComponentProps<"div">) {
  return <div data-slot="card-content" className={cn("px-6", className)} {...props} />;
}

CardContent.displayName = "CardContent";

function CardFooter({ className, ...props }: React.ComponentProps<"div">) {
  return (
    <div
      data-slot="card-footer"
      className={cn("flex items-center px-6 [.border-t]:pt-6", className)}
      {...props}
    />
  );
}

CardFooter.displayName = "CardFooter";

export { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle };
