import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"
import { cn } from "cn"
import { Slot } from "radix-ui"

const buttonVariants = cva(
  "group/button inline-flex shrink-0 items-center justify-center rounded-md border border-transparent bg-clip-padding text-[0.9375rem] font-semibold tracking-[-0.01em] whitespace-nowrap transition-[background-color,color,border-color,transform] duration-300 ease-soft outline-none select-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 active:not-aria-[haspopup]:scale-[0.97] disabled:pointer-events-none disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-3 aria-invalid:ring-destructive/20 dark:aria-invalid:border-destructive/50 dark:aria-invalid:ring-destructive/40 [&_svg]:pointer-events-none [&_svg]:shrink-0 [&_svg:not([class*='size-'])]:size-4",
  {
    variants: {
      variant: {
        default:
          "bg-spot text-[#0a0a0a] [&>svg]:bg-[#0a0a0a] [&>svg]:text-white",
        solid:
          "bg-primary text-primary-foreground [&>svg]:bg-primary-foreground [&>svg]:text-primary",
        outline:
          "border-border bg-card text-foreground hover:bg-secondary [&>svg]:bg-foreground/10",
        secondary:
          "bg-secondary text-secondary-foreground hover:bg-[color-mix(in_oklch,var(--secondary),var(--foreground)_5%)] aria-expanded:bg-secondary aria-expanded:text-secondary-foreground",
        ghost:
          "hover:bg-muted hover:text-foreground aria-expanded:bg-muted aria-expanded:text-foreground dark:hover:bg-muted/50",
        destructive:
          "bg-destructive/10 text-destructive hover:bg-destructive/20 focus-visible:border-destructive/40 focus-visible:ring-destructive/20 dark:bg-destructive/20 dark:hover:bg-destructive/30 dark:focus-visible:ring-destructive/40",
        link: "rounded-none text-foreground",
      },
      size: {
        default: "h-11 gap-2.5 px-5 has-[>svg]:pr-5 has-[>svg]:pl-1.5 [&>svg]:order-first [&>svg]:box-content [&>svg]:rounded-md [&>svg]:p-2 [&>svg]:transition-transform [&>svg]:duration-500 [&>svg]:ease-soft hover:[&>svg]:-rotate-45",
        sm: "h-11 gap-2.5 px-4 text-[0.9375rem] has-[>svg]:pr-5 has-[>svg]:pl-1.5 [&>svg]:order-first [&>svg]:box-content [&>svg]:rounded-md [&>svg]:p-2",
        lg: "h-12 gap-3 px-5 has-[>svg]:pr-5 has-[>svg]:pl-1.5 [&>svg]:order-first [&>svg]:box-content [&>svg]:rounded-md [&>svg]:p-2.5 [&>svg]:transition-transform [&>svg]:duration-500 [&>svg]:ease-soft hover:[&>svg]:-rotate-45",
        inline: "h-auto min-h-11 gap-1.5 p-0",
        icon: "size-12 [&>svg]:bg-transparent [&>svg]:text-current [&_svg:not([class*='size-'])]:size-5",
        "icon-sm": "size-11 [&>svg]:bg-transparent [&>svg]:text-current [&_svg:not([class*='size-'])]:size-5",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
)

function Button({
  className,
  variant = "default",
  size = "default",
  asChild = false,
  ...props
}: React.ComponentProps<"button"> &
  VariantProps<typeof buttonVariants> & {
    asChild?: boolean
  }) {
  const Comp = asChild ? Slot.Root : "button"

  return (
    <Comp
      data-slot="button"
      data-variant={variant}
      data-size={size}
      className={cn(buttonVariants({ variant, size, className }))}
      {...props}
    />
  )
}

export { Button, buttonVariants }
