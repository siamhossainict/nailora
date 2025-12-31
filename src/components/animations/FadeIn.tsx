"use client";

import { ReactNode } from "react";
import { motion, Variants } from "framer-motion";

interface FadeInProps {
    children: ReactNode;
    delay?: number;
    duration?: number;
    direction?: "up" | "down" | "left" | "right" | "none";
    className?: string;
    once?: boolean;
}

const getVariants = (direction: FadeInProps["direction"]): Variants => {
    const directions = {
        up: { y: 30 },
        down: { y: -30 },
        left: { x: 30 },
        right: { x: -30 },
        none: {},
    };

    return {
        hidden: {
            opacity: 0,
            ...directions[direction || "up"],
        },
        visible: {
            opacity: 1,
            y: 0,
            x: 0,
        },
    };
};

export function FadeIn({
    children,
    delay = 0,
    duration = 0.6,
    direction = "up",
    className = "",
    once = true,
}: FadeInProps) {
    return (
        <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once, margin: "-50px" }}
            variants={getVariants(direction)}
            transition={{
                duration,
                delay,
                ease: [0.25, 0.1, 0.25, 1],
            }}
            className={className}
        >
            {children}
        </motion.div>
    );
}

// Staggered children animation wrapper
interface StaggerProps {
    children: ReactNode;
    staggerDelay?: number;
    className?: string;
}

export function Stagger({
    children,
    staggerDelay = 0.1,
    className = "",
}: StaggerProps) {
    return (
        <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-50px" }}
            transition={{ staggerChildren: staggerDelay }}
            className={className}
        >
            {children}
        </motion.div>
    );
}

export function StaggerItem({
    children,
    className = "",
}: {
    children: ReactNode;
    className?: string;
}) {
    return (
        <motion.div
            variants={{
                hidden: { opacity: 0, y: 20 },
                visible: { opacity: 1, y: 0 },
            }}
            transition={{ duration: 0.5, ease: [0.25, 0.1, 0.25, 1] }}
            className={className}
        >
            {children}
        </motion.div>
    );
}
