import * as React from "react"
import { cva, type VariantProps } from "class-variance-authority"

import { cn } from "@/lib/utils"

const badgeVariants = cva(
  "inline-flex items-center rounded-sm border-2 border-foreground px-2.5 py-0.5 text-xs font-bold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
  {
    variants: {
      variant: {
        default:
          "bg-primary text-primary-foreground shadow-neo-sm",
        secondary:
          "bg-secondary text-secondary-foreground",
        destructive:
          "bg-destructive text-destructive-foreground shadow-neo-sm",
        outline: "bg-card text-foreground",
        success:
          "bg-success text-foreground shadow-neo-sm",
        warning:
          "bg-warning text-foreground shadow-neo-sm",
        // Match score variants
        "match-excellent":
          "bg-match-excellent text-foreground shadow-neo-sm",
        "match-good":
          "bg-match-good text-foreground shadow-neo-sm",
        "match-fair":
          "bg-match-fair text-foreground shadow-neo-sm",
        "match-poor":
          "bg-match-poor text-foreground shadow-neo-sm",
      },
      size: {
        sm: "px-2 py-0.5 text-xs",
        md: "px-3 py-1 text-sm",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "sm",
    },
  }
)

export interface BadgeProps
  extends React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, size, ...props }: BadgeProps) {
  return (
    <div className={cn(badgeVariants({ variant, size }), className)} {...props} />
  )
}

export { Badge, badgeVariants }
