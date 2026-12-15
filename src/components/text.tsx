
import React, { type JSX } from "react";
import { cva, type VariantProps } from "class-variance-authority";


export const textVariants = cva("text-sepia-400", {
    variants: {
        family: {
            sans: "font-sans",
            secondary: "font-secondary",
        },
        variant : {
            "body-lg-bold": "text-lg leading-6 font-semibold",
            "body-md-bold": "text-md leading-6 font-semibold",
            "body-md": "text-md leading-6 font-normal",
            "body-sm-bold": "text-sm leading-5 font-semibold",
            "body-sm": "text-sm leading-5 font-normal",
        }
    },
    defaultVariants: {
        family: "sans",
        variant: "body-md"
    }
})

interface TextProps extends VariantProps<typeof textVariants> {
    as?: keyof JSX.IntrinsicElements;
    className?: string;
    children: React.ReactNode;
}

export default function Text({as, family, variant, className, children, ...props} : TextProps) {
    return React.createElement(
        as = "span",
        {className: textVariants({ family, variant, className }), ...props},
        children
    )
}