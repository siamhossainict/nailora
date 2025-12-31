import { ReactNode } from "react";
import { cva, type VariantProps } from "class-variance-authority";

const buttonVariants = cva(
    "inline-flex items-center justify-center font-medium transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-dusty-rose focus-visible:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed",
    {
        variants: {
            variant: {
                primary:
                    "bg-mocha hover:bg-mocha-dark text-white shadow-sm hover:shadow-md",
                secondary:
                    "bg-dusty-rose hover:bg-dusty-rose-dark text-white shadow-sm hover:shadow-md",
                outline:
                    "border-2 border-mocha text-mocha hover:bg-mocha hover:text-white",
                ghost:
                    "text-mocha hover:bg-mocha/10",
                link:
                    "text-mocha underline-offset-4 hover:underline p-0",
            },
            size: {
                sm: "text-sm px-4 py-2 rounded-full",
                md: "text-sm px-6 py-3 rounded-full",
                lg: "text-base px-8 py-4 rounded-full",
                icon: "p-2.5 rounded-full",
            },
        },
        defaultVariants: {
            variant: "primary",
            size: "md",
        },
    }
);

interface ButtonProps
    extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
    children: ReactNode;
}

export function Button({
    children,
    variant,
    size,
    className = "",
    ...props
}: ButtonProps) {
    return (
        <button
            className={`${buttonVariants({ variant, size })} ${className}`}
            {...props}
        >
            {children}
        </button>
    );
}

// Link styled as button
interface ButtonLinkProps
    extends React.AnchorHTMLAttributes<HTMLAnchorElement>,
    VariantProps<typeof buttonVariants> {
    children: ReactNode;
}

export function ButtonLink({
    children,
    variant,
    size,
    className = "",
    ...props
}: ButtonLinkProps) {
    return (
        <a
            className={`${buttonVariants({ variant, size })} ${className}`}
            {...props}
        >
            {children}
        </a>
    );
}
