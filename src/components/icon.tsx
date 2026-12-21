import { cva, type VariantProps } from "class-variance-authority";
import type React from "react";

export const iconVariants = cva("transition-transform duration-150", {
    variants: {
        animate: {
            false: "",
            true: "animate-spin"
        },
        rotate: {
            false: "",
            true: "rotate-180"
        },
    },
    defaultVariants: {
        animate: false,
        rotate: false,
    }
})

interface IconProps extends Omit<React.ComponentProps<"svg">, "rotate">, VariantProps<typeof iconVariants> {
    svg: React.FC<React.ComponentProps<"svg">>;
}

export default function Icon({svg: SvgComponent, animate, rotate, className, ...props}: IconProps) {
    return (
        <SvgComponent className={iconVariants({ animate, rotate, className })} {...props} />
    )
}