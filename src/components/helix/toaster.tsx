import { cva, type VariantProps } from "class-variance-authority";
import { toast as sonnerToast, Toaster as Sonner } from "sonner";

import { cn } from "./cn";

import { COLOR_MAP, variantConfig } from "./toast-constants";
import { isCustomVariant, type ToastOptions, type ToastVariant } from "./toast-types";

export type ToasterProps = React.ComponentProps<typeof Sonner>;

export type ToastProps = ToastOptions & VariantProps<typeof toastVariants>;

const toastVariants = cva("", {
  variants: {
    variant: {
      default: "",
      primary: "!bg-primary !text-primary-foreground",
      destructive: "!bg-destructive !text-destructive-foreground ",
      success: "!bg-green-500 !text-white",
      caution: "!bg-caution !text-caution-foreground",
      decide: "!bg-secondary !text-secondary-foreground",
      muted: "!bg-muted !text-muted-foreground",
      successLight: "!border !border-green-600 !bg-green-50 !text-green-600",
      errorLight: "!border !border-red-600 !bg-red-50 !text-red-600",
      warningLight: "!border !border-yellow-600 !bg-yellow-50 !text-yellow-600",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

const descriptionVariants = cva("", {
  variants: {
    variant: {
      default: "",
      primary: "!text-primary-foreground",
      destructive: "!text-destructive-foreground ",
      success: "!text-white",
      caution: "!text-caution-foreground",
      decide: "!text-secondary-foreground",
      muted: "!text-muted-foreground",
      successLight: "!text-green-600 !opacity-90",
      errorLight: "!text-red-600 !opacity-90",
      warningLight: "!text-yellow-600 !opacity-90",
    },
  },
  defaultVariants: {
    variant: "default",
  },
});

const Toaster = ({ closeButton = true, position = "top-right", ...props }: ToasterProps) => {
  return (
    <Sonner
      theme="light"
      className="toaster group"
      closeButton={closeButton}
      position={position}
      toastOptions={{
        classNames: {
          toast:
            "group toast !rounded-lg group-[.toaster]:bg-background group-[.toaster]:text-foreground group-[.toaster]:border-border group-[.toaster]:shadow-lg",
          description: "group-[.toast]:text-muted",
          actionButton: "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
          cancelButton: "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground",
        },
      }}
      {...props}
    />
  );
};

function buildToastContent(message: React.ReactNode, options: ToastOptions): React.ReactNode {
  const {
    description,
    descriptionColor,
    secondaryDescription,
    secondaryDescriptionColor,
    variant,
    icon,
  } = options;
  const config = variantConfig[variant as ToastVariant];

  // Determine which icon to use (custom icon, or default from variant, or null for no icon)
  const displayIcon = icon !== undefined ? icon : config.defaultIcon;

  // Resolve colors with fallbacks to variant defaults
  const primaryColor = descriptionColor
    ? COLOR_MAP[descriptionColor]
    : COLOR_MAP[config.defaultDescriptionColor];

  const secondaryColor = secondaryDescriptionColor
    ? COLOR_MAP[secondaryDescriptionColor]
    : COLOR_MAP[config.defaultSecondaryColor];

  return (
    <div className="flex gap-3">
      {displayIcon && <div className="shrink-0 mt-0.5">{displayIcon}</div>}
      <div className="flex-1">
        <div className="font-semibold">{message}</div>
        {description && <div className={cn("mt-1 opacity-90", primaryColor)}>{description}</div>}
        {secondaryDescription && (
          <div className={cn("mt-1 opacity-90", secondaryColor)}>{secondaryDescription}</div>
        )}
      </div>
    </div>
  );
}

// Unified toast function: toast(message, options?)
function toast(message: React.ReactNode, options?: ToastOptions): string | number {
  const { variant, description, ...rest } = options || {};

  // Check if using custom variant (rich content with icon + descriptions)
  if (isCustomVariant(variant)) {
    const config = variantConfig[variant];
    const safeOptions: ToastOptions = {
      variant,
      ...(description !== undefined && { description }),
      ...rest,
    };
    const content = buildToastContent(message, safeOptions);

    return sonnerToast(content, {
      ...(options?.position !== undefined && { position: options.position }),
      ...(options?.duration !== undefined && { duration: options.duration }),
      unstyled: false,
      classNames: {
        toast: cn(toastVariants({ variant: config.atomVariant })),
        description: cn(descriptionVariants({ variant: config.atomVariant })),
      },
    });
  }

  // Standard variant or no variant - simple toast
  return sonnerToast(message, {
    ...rest,
    ...(description !== undefined && { description }),
    classNames: {
      toast: cn(toastVariants({ variant })),
      description: cn(descriptionVariants({ variant })),
    },
  });
}

export { toast, Toaster, toastVariants, descriptionVariants };
