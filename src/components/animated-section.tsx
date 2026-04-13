'use client'

import { Box } from "@chakra-ui/react"
import { motion, useInView } from "framer-motion"
import { useRef, ReactNode } from "react"

const MotionBox = motion.create(Box)

interface AnimatedSectionProps {
    children: ReactNode
    delay?: number
}

export function AnimatedSection({ children, delay = 0 }: AnimatedSectionProps) {
    const ref = useRef(null)
    const isInView = useInView(ref, { once: true, margin: "-100px" })

    return (
        <MotionBox
            ref={ref}
            initial={{ opacity: 0, y: 50 }}
            animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 50 }}
            transition={{ duration: 0.6, delay, ease: "easeOut" }}
        >
            {children}
        </MotionBox>
    )
}
