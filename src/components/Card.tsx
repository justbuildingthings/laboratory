import { Card as LibraryCard, cn } from "./helix";
import type { ComponentProps } from "react";

export {
  CardAction,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./helix";

/**
 * The library's Card takes the xl corner, which is rounder than everything sitting on it. This
 * puts a card on the same corner as the fields and buttons it contains. Import Card from here,
 * not from ./helix.
 */
export function Card({ className, ...props }: ComponentProps<typeof LibraryCard>) {
  return <LibraryCard className={cn("rounded-md", className)} {...props} />;
}
