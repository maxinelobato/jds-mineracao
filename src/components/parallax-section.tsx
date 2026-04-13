'use client'

import { Box, BoxProps } from "@chakra-ui/react"
import { ReactNode } from "react"

interface ParallaxSectionProps extends BoxProps {
    children: ReactNode
    bgImage: string
    minHeight?: string
}

export function ParallaxSection({
    children,
    bgImage,
    minHeight = "500px",
    ...props
}: ParallaxSectionProps) {
    return (
        <Box
            position="relative"
            minHeight={minHeight}
            backgroundImage={bgImage}
            backgroundAttachment="fixed"
            backgroundPosition="center"
            backgroundRepeat="no-repeat"
            backgroundSize="cover"
            {...props}
        >
            {/* Overlay for better readability */}
            <Box
                position="absolute"
                top={0}
                left={0}
                right={0}
                bottom={0}
                bg="blackAlpha.600"
                zIndex={1}
            />

            {/* Content */}
            <Box position="relative" zIndex={2}>
                {children}
            </Box>
        </Box>
    )
}
