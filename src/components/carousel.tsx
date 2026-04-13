'use client'

import { Box, Container, Heading, Text, Button, Flex, IconButton } from "@chakra-ui/react"
import { ChevronLeft, ChevronRight } from "lucide-react"
import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Link } from "@/i18n/routing"

const MotionBox = motion.create(Box)

interface CarouselSlide {
    title: string
    description: string
    cta: string
    ctaLink: string // Allow any string, we'll cast it when using
    bgImage: string
}

interface CarouselProps {
    slides: CarouselSlide[]
    autoplayDelay?: number
}

export function Carousel({ slides, autoplayDelay = 5000 }: CarouselProps) {
    const [currentSlide, setCurrentSlide] = useState(0)

    useEffect(() => {
        const timer = setInterval(() => {
            setCurrentSlide((prev) => (prev + 1) % slides.length)
        }, autoplayDelay)

        return () => clearInterval(timer)
    }, [slides.length, autoplayDelay])

    const goToSlide = (index: number) => {
        setCurrentSlide(index)
    }

    const nextSlide = () => {
        setCurrentSlide((prev) => (prev + 1) % slides.length)
    }

    const prevSlide = () => {
        setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length)
    }

    return (
        <Box position="relative" height="100vh" overflow="hidden">
            <AnimatePresence mode="wait">
                <MotionBox
                    key={currentSlide}
                    position="absolute"
                    top={0}
                    left={0}
                    right={0}
                    bottom={0}
                    backgroundImage={slides[currentSlide].bgImage}
                    backgroundSize="cover"
                    backgroundPosition="center"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 1 }}
                >
                    {/* Overlay */}
                    <Box
                        position="absolute"
                        top={0}
                        left={0}
                        right={0}
                        bottom={0}
                        bg="blackAlpha.600"
                    />

                    {/* Content */}
                    <Container
                        maxW="7xl"
                        height="100%"
                        position="relative"
                        zIndex={2}
                        display="flex"
                        alignItems="center"
                    >
                        <MotionBox
                            maxW="700px"
                            initial={{ opacity: 0, y: 30 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, delay: 0.3 }}
                        >
                            <Heading
                                as="h1"
                                size="4xl"
                                color="white"
                                mb={6}
                                fontFamily="heading"
                                lineHeight="1.2"
                            >
                                {slides[currentSlide].title}
                            </Heading>

                            <Text fontSize="xl" color="whiteAlpha.900" mb={8} maxW="600px">
                                {slides[currentSlide].description}
                            </Text>

                            <Link href={slides[currentSlide].ctaLink as any}>
                                <Button
                                    size="lg"
                                    colorScheme="teal"
                                    bg="brand.teal"
                                    _hover={{ bg: 'brand.gray' }}
                                    px={8}
                                    py={6}
                                    fontSize="lg"
                                >
                                    {slides[currentSlide].cta}
                                </Button>
                            </Link>
                        </MotionBox>
                    </Container>
                </MotionBox>
            </AnimatePresence>

            {/* Navigation Arrows */}
            <IconButton
                aria-label="Previous slide"
                icon={<ChevronLeft className="size-8" />}
                position="absolute"
                left={4}
                top="50%"
                transform="translateY(-50%)"
                zIndex={10}
                onClick={prevSlide}
                size="lg"
                variant="ghost"
                color="white"
                _hover={{ bg: 'whiteAlpha.300' }}
            />

            <IconButton
                aria-label="Next slide"
                icon={<ChevronRight className="size-8" />}
                position="absolute"
                right={4}
                top="50%"
                transform="translateY(-50%)"
                zIndex={10}
                onClick={nextSlide}
                size="lg"
                variant="ghost"
                color="white"
                _hover={{ bg: 'whiteAlpha.300' }}
            />

            {/* Dots Navigation */}
            <Flex
                position="absolute"
                bottom={8}
                left="50%"
                transform="translateX(-50%)"
                gap={3}
                zIndex={10}
            >
                {slides.map((_, index) => (
                    <Box
                        key={index}
                        width={currentSlide === index ? "40px" : "12px"}
                        height="12px"
                        borderRadius="full"
                        bg={currentSlide === index ? "white" : "whiteAlpha.500"}
                        cursor="pointer"
                        onClick={() => goToSlide(index)}
                        transition="all 0.3s"
                        _hover={{ bg: "white" }}
                    />
                ))}
            </Flex>
        </Box>
    )
}
