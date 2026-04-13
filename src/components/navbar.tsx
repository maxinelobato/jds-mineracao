'use client'

import { Box, Container, Flex, Button, Stack, Text, IconButton, VStack } from "@chakra-ui/react"
import { Menu, X, ChevronDown } from "lucide-react"
import { Link } from "@/i18n/routing"
import { useTranslations } from "next-intl"
import { useState, useEffect } from "react"
import { motion, useScroll } from "framer-motion"
import Image from "next/image"

const MotionBox = motion.create(Box)

export function Navbar() {
    const t = useTranslations('nav')
    const [isOpen, setIsOpen] = useState(false)
    const [scrolled, setScrolled] = useState(false)
    const { scrollY } = useScroll()

    useEffect(() => {
        return scrollY.on("change", (latest) => {
            setScrolled(latest > 50)
        })
    }, [scrollY])

    const menuItems = [
        {
            label: t('aboutUs'),
            items: [
                { label: t('purpose'), href: '/quem-somos/proposito' },
                { label: t('commitments'), href: '/quem-somos/compromissos' },
                { label: t('leadership'), href: '/quem-somos/lideranca' },
                { label: t('transparency'), href: '/quem-somos/transparencia' },
            ],
        },
        {
            label: t('whatWeDo'),
            items: [
                { label: t('mining'), href: '/o-que-fazemos/mineracao' },
                { label: t('energy'), href: '/o-que-fazemos/energia' },
                { label: t('logistics'), href: '/o-que-fazemos/logistica' },
                { label: t('baseMetals'), href: '/o-que-fazemos/metais-basicos' },
            ],
        },
        {
            label: t('whereWeAre'),
            href: '/onde-estamos',
        },
        {
            label: t('investors'),
            items: [
                { label: t('knowOurCompany'), href: '/investidores/conheca' },
                { label: t('corporateGovernance'), href: '/investidores/governanca' },
                { label: t('marketInfo'), href: '/investidores/mercado' },
                { label: t('contacts'), href: '/investidores/contatos' },
            ],
        },
        {
            label: t('suppliers'),
            items: [
                { label: t('iAmSupplier'), href: '/fornecedores/sou-fornecedor' },
                { label: t('becomeSupplier'), href: '/fornecedores/seja-fornecedor' },
                { label: t('shareProgram'), href: '/fornecedores/partilhar' },
            ],
        },
    ]

    return (
        <MotionBox
            position="fixed"
            top={0}
            left={0}
            right={0}
            zIndex={1000}
            initial={{ backgroundColor: "rgba(255, 255, 255, 0)" }}
            animate={{
                backgroundColor: scrolled ? "rgba(255, 255, 255, 0.98)" : "rgba(255, 255, 255, 0)",
                boxShadow: scrolled ? "0 2px 10px rgba(0,0,0,0.1)" : "none",
            }}
            transition={{ duration: 0.3 }}
        >
            <Container maxW="7xl" py={4}>
                <Flex justify="space-between" align="center">
                    {/* Logo */}
                    <Link href="/">
                        <Box position="relative" width="120px" height="50px">
                            <Image
                                src="/logo-jds.png"
                                alt="JDS Mineração"
                                fill
                                style={{ objectFit: 'contain' }}
                            />
                        </Box>
                    </Link>

                    {/* Desktop Menu */}
                    <Flex gap={6} display={{ base: 'none', lg: 'flex' }}>
                        {menuItems.map((item, idx) => (
                            <MenuDropdown key={idx} item={item} />
                        ))}
                    </Flex>

                    {/* Language Switcher & Mobile Menu */}
                    <Flex gap={4} align="center">
                        <LanguageSwitcher />

                        <IconButton
                            display={{ base: 'flex', lg: 'none' }}
                            aria-label="Menu"
                            onClick={() => setIsOpen(true)}
                            variant="ghost"
                        >
                            <Menu />
                        </IconButton>
                    </Flex>
                </Flex>
            </Container>

            {/* Mobile Drawer */}
            {isOpen && (
                <>
                    {/* Backdrop */}
                    <Box
                        position="fixed"
                        top={0}
                        left={0}
                        right={0}
                        bottom={0}
                        bg="blackAlpha.600"
                        onClick={() => setIsOpen(false)}
                        zIndex={1001}
                    />

                    {/* Drawer Content */}
                    <Box
                        position="fixed"
                        top={0}
                        right={0}
                        bottom={0}
                        width="300px"
                        bg="white"
                        boxShadow="xl"
                        zIndex={1002}
                        overflowY="auto"
                        p={6}
                    >
                        <Flex justify="space-between" align="center" mb={6}>
                            <Text fontSize="xl" fontWeight="bold">
                                Menu
                            </Text>
                            <IconButton
                                aria-label="Fechar"
                                onClick={() => setIsOpen(false)}
                                variant="ghost"
                                size="sm"
                            >
                                <X />
                            </IconButton>
                        </Flex>

                        <VStack align="stretch" gap={4}>
                            {menuItems.map((item, idx) => (
                                <MobileMenuItem key={idx} item={item} onClose={() => setIsOpen(false)} />
                            ))}
                        </VStack>
                    </Box>
                </>
            )}
        </MotionBox>
    )
}

function MenuDropdown({ item }: any) {
    const [isOpen, setIsOpen] = useState(false)

    if (!item.items) {
        return (
            <Link href={item.href}>
                <Text
                    fontWeight="500"
                    color="gray.700"
                    _hover={{ color: 'brand.teal' }}
                    cursor="pointer"
                    transition="color 0.2s"
                >
                    {item.label}
                </Text>
            </Link>
        )
    }

    return (
        <Box
            position="relative"
            onMouseEnter={() => setIsOpen(true)}
            onMouseLeave={() => setIsOpen(false)}
        >
            <Flex align="center" gap={1} cursor="pointer">
                <Text fontWeight="500" color="gray.700" _hover={{ color: 'brand.teal' }}>
                    {item.label}
                </Text>
                <ChevronDown />
            </Flex>

            {isOpen && (
                <MotionBox
                    position="absolute"
                    top="100%"
                    left={0}
                    mt={2}
                    bg="white"
                    borderRadius="md"
                    boxShadow="lg"
                    minW="220px"
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.2 }}
                >
                    <VStack align="stretch" gap={0} py={2}>
                        {item.items.map((subItem: any, idx: number) => (
                            <Link key={idx} href={subItem.href}>
                                <Box
                                    px={4}
                                    py={3}
                                    _hover={{ bg: 'gray.50', color: 'brand.teal' }}
                                    transition="all 0.2s"
                                >
                                    <Text fontSize="sm">{subItem.label}</Text>
                                </Box>
                            </Link>
                        ))}
                    </VStack>
                </MotionBox>
            )}
        </Box>
    )
}

function MobileMenuItem({ item, onClose }: any) {
    const [isOpen, setIsOpen] = useState(false)

    if (!item.items) {
        return (
            <Link href={item.href} onClick={onClose}>
                <Text fontWeight="500" fontSize="lg" py={2}>
                    {item.label}
                </Text>
            </Link>
        )
    }

    return (
        <Box>
            <Flex
                justify="space-between"
                align="center"
                onClick={() => setIsOpen(!isOpen)}
                cursor="pointer"
                py={2}
            >
                <Text fontWeight="500" fontSize="lg">
                    {item.label}
                </Text>
                <ChevronDown
                    style={{
                        transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)',
                        transition: 'transform 0.2s'
                    }}
                />
            </Flex>

            {isOpen && (
                <VStack align="stretch" pl={4} gap={2} mt={2}>
                    {item.items.map((subItem: any, idx: number) => (
                        <Link key={idx} href={subItem.href} onClick={onClose}>
                            <Text fontSize="md" color="gray.600" py={1}>
                                {subItem.label}
                            </Text>
                        </Link>
                    ))}
                </VStack>
            )}
        </Box>
    )
}

function LanguageSwitcher() {
    const [locale, setLocale] = useState('pt-BR')

    return (
        <Flex gap={2}>
            <Button
                size="sm"
                variant={locale === 'pt-BR' ? 'solid' : 'ghost'}
                onClick={() => setLocale('pt-BR')}
            >
                PT
            </Button>
            <Button
                size="sm"
                variant={locale === 'en' ? 'solid' : 'ghost'}
                onClick={() => setLocale('en')}
            >
                EN
            </Button>
        </Flex>
    )
}
