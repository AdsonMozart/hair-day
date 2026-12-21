import { cva, type VariantProps } from "class-variance-authority";
import type React from "react";
import type Icon from "./icon";
import Text from "./text";


export const buttonVariants = cva("flex items-center justify-center cursor-pointer transition rounded-sm group gap-2", {
    variants: {
        variant: {
            primary: "bg-terracota-base hover:bg-terracota-light"
        },
        size: {
            md: "h-14 py-4 px-5"
        },
        disabled: {
            true: "opacity-50 pointer-events-none"
        },
        handling: {
            true: "pointer-events-none"
        }
    },
    defaultVariants: {
        variant: "primary",
        size: "md",
        disabled: false,
        handling: false,
    }
});

export const buttonTextVariants = cva("font-secondary", {
    variants: {
        variant: {
            primary: "text-sepia-100",
            secondary: "text-sepia-400"
        }
    },
    defaultVariants : {
        variant: "primary"
    }
})

interface ButtonProps extends Omit<React.ComponentProps<"button">, "size" | "disabled">, VariantProps<typeof buttonVariants> {
    icon?: React.ComponentProps<typeof Icon>["svg"]
    handling?: boolean
}

export default function Button({variant, size, disabled, handling, className, children, icon:IconComponent, ...props} : ButtonProps) {
    return(
        <button className={buttonVariants({variant, size, disabled, handling, className})} {...props}>
            <Text variant="body-md-bold" className={buttonTextVariants({variant})}>
                {children}
            </Text>
        </button>
    )
}