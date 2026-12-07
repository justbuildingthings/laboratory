import { Input, cn } from "./helix";
import { forwardRef } from "react";
import type { ComponentProps } from "react";

/**
 * The box every form control in this app shares: 34px tall, the one corner, the field border
 * (`--input`, darker than a card's edge so a field reads as a field), 10px padding,
 * same text size.
 */
export const FIELD_CLASSES = "h-(--control-h) w-full rounded-md border-input px-2.5 py-0 text-sm";

/**
 * A disabled field looks like the read-only box : the muted ground, the quieter card
 * edge, the secondary text colour, at full opacity and with no text cursor. The library would
 * leave it white, or half faded, so a disabled input does not look editable next to a disabled select.
 */
export const DISABLED_FIELD_CLASSES =
  "disabled:border-[var(--color-border)] disabled:bg-muted disabled:text-(color:--content-secondary) disabled:cursor-default disabled:opacity-100";

/** A number reads from the right, in figures of one width. */
const NUMBER_CLASSES = "text-right tabular-nums";

/**
 * A field is typed into, so it takes the text cursor. Where a date field's calendar button sits,
 * and the pointer over it, is a rule on the browser's own pseudo-element in `styles/index.css` —
 * no utility class reaches inside an input.
 */
const CURSOR_CLASSES = "cursor-text";

/**
 * The library's Input takes its height from padding alone, so it stands 50px and towers over the
 * buttons and the select beside it, and it paints no background at all — dropped on a tinted
 * panel it shows the panel through. This holds the field box in one place. Forwards its ref, so
 * `{...register("email")}` works as it does on a plain input.
 *
 * The white is a default, not a fix: a caller that passes its own background — the red an invalid
 * field takes, say — still wins.
 */
export const InputField = forwardRef<HTMLInputElement, ComponentProps<typeof Input>>(
  function InputField({ className, ...props }, ref) {
    return (
      <Input
        ref={ref}
        bordered
        className={cn(
          FIELD_CLASSES,
          "bg-card",
          CURSOR_CLASSES,
          DISABLED_FIELD_CLASSES,
          props.type === "number" && NUMBER_CLASSES,
          className,
        )}
        {...props}
      />
    );
  },
);
