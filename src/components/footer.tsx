'use client'

import { Box, Container, Flex, Stack, Text, VStack, HStack, Separator, IconButton } from "@chakra-ui/react"
import NextLink from "next/link"
import { Link } from "@/i18n/routing"
import { useTranslations } from "next-intl"
import { FaFacebook, FaInstagram, FaLinkedin, FaYoutube } from "react-icons/fa"

export function Footer() {
    const t = useTranslations('nav')
    const tFooter = useTranslations('footer')

    return (
        <Box as="footer" bg="brand.darkGray" color="white" py={12} mt={20}>
            <Container maxW="7xl">
                <Stack gap={12}>
                    {/* Main Footer Content */}
                    <Flex
                        direction={{ base: 'column', md: 'row' }}
                        justify="space-between"
                        gap={8}
                        wrap="wrap"
                    >
                        {/* Company Info */}
                        <VStack align="start" maxW="300px" gap={4}>
                            <Text fontSize="2xl" fontWeight="bold" fontFamily="heading">
                                JDS Mineração
                            </Text>
                            <Text fontSize="sm" color="gray.300">
                                {tFooter('description')}
                            </Text>

                            {/* Social Media */}
                            <HStack gap={3} mt={4}>
                                <a
                                    href="https://facebook.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Facebook"
                                >
                                    <IconButton
                                        size="sm"
                                        variant="ghost"
                                        colorPalette="whiteAlpha"
                                    >
                                        <FaFacebook size={20} />
                                    </IconButton>
                                </a>
                                <a
                                    href="https://instagram.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="Instagram"
                                >
                                    <IconButton
                                        size="sm"
                                        variant="ghost"
                                        colorPalette="whiteAlpha"
                                    >
                                        <FaInstagram size={20} />
                                    </IconButton>
                                </a>
                                <a
                                    href="https://linkedin.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="LinkedIn"
                                >
                                    <IconButton
                                        size="sm"
                                        variant="ghost"
                                        colorPalette="whiteAlpha"
                                    >
                                        <FaLinkedin size={20} />
                                    </IconButton>
                                </a>
                                <a
                                    href="https://youtube.com"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    aria-label="YouTube"
                                >
                                    <IconButton
                                        size="sm"
                                        variant="ghost"
                                        colorPalette="whiteAlpha"
                                    >
                                        <FaYoutube size={20} />
                                    </IconButton>
                                </a>
                            </HStack>
                        </VStack>

                        {/* Quick Links - Quem Somos */}
                        <VStack align="start" gap={3}>
                            <Text fontSize="lg" fontWeight="semibold" mb={2}>
                                {t('aboutUs')}
                            </Text>
                            <NextLink href="/quem-somos/proposito">
                                <Text fontSize="sm" color="gray.300" _hover={{ color: 'brand.teal' }}>
                                    {t('purpose')}
                                </Text>
                            </NextLink>
                            <NextLink href="/quem-somos/compromissos">
                                <Text fontSize="sm" color="gray.300" _hover={{ color: 'brand.teal' }}>
                                    {t('commitments')}
                                </Text>
                            </NextLink>
                            <NextLink href="/quem-somos/lideranca">
                                <Text fontSize="sm" color="gray.300" _hover={{ color: 'brand.teal' }}>
                                    {t('leadership')}
                                </Text>
                            </NextLink>
                            <NextLink href="/quem-somos/transparencia">
                                <Text fontSize="sm" color="gray.300" _hover={{ color: 'brand.teal' }}>
                                    {t('transparency')}
                                </Text>
                            </NextLink>
                        </VStack>

                        {/* Quick Links - O que fazemos */}
                        <VStack align="start" gap={3}>
                            <Text fontSize="lg" fontWeight="semibold" mb={2}>
                                {t('whatWeDo')}
                            </Text>
                            <NextLink href="/o-que-fazemos/mineracao">
                                <Text fontSize="sm" color="gray.300" _hover={{ color: 'brand.teal' }}>
                                    {t('mining')}
                                </Text>
                            </NextLink>
                            <NextLink href="/o-que-fazemos/energia">
                                <Text fontSize="sm" color="gray.300" _hover={{ color: 'brand.teal' }}>
                                    {t('energy')}
                                </Text>
                            </NextLink>
                            <NextLink href="/o-que-fazemos/logistica">
                                <Text fontSize="sm" color="gray.300" _hover={{ color: 'brand.teal' }}>
                                    {t('logistics')}
                                </Text>
                            </NextLink>
                            <NextLink href="/o-que-fazemos/metais-basicos">
                                <Text fontSize="sm" color="gray.300" _hover={{ color: 'brand.teal' }}>
                                    {t('baseMetals')}
                                </Text>
                            </NextLink>
                        </VStack>

                        {/* Quick Links - Outros */}
                        <VStack align="start" gap={3}>
                            <Text fontSize="lg" fontWeight="semibold" mb={2}>
                                Links Rápidos
                            </Text>
                            <Link href="/onde-estamos">
                                <Text fontSize="sm" color="gray.300" _hover={{ color: 'brand.teal' }}>
                                    {t('whereWeAre')}
                                </Text>
                            </Link>
                            <NextLink href="/investidores/conheca">
                                <Text fontSize="sm" color="gray.300" _hover={{ color: 'brand.teal' }}>
                                    {t('investors')}
                                </Text>
                            </NextLink>
                            <NextLink href="/fornecedores/sou-fornecedor">
                                <Text fontSize="sm" color="gray.300" _hover={{ color: 'brand.teal' }}>
                                    {t('suppliers')}
                                </Text>
                            </NextLink>
                        </VStack>
                    </Flex>

                    <Separator borderColor="gray.600" />

                    {/* Bottom Bar */}
                    <Flex
                        direction={{ base: 'column', md: 'row' }}
                        justify="space-between"
                        align="center"
                        gap={4}
                    >
                        <Text fontSize="sm" color="gray.400">
                            © {new Date().getFullYear()} Mineração JDS LTDA. {tFooter('allRightsReserved')}.
                        </Text>

                        <HStack gap={6}>
                            <NextLink href="/privacidade">
                                <Text fontSize="sm" color="gray.400" _hover={{ color: 'white' }}>
                                    {tFooter('privacyPolicy')}
                                </Text>
                            </NextLink>
                            <NextLink href="/termos">
                                <Text fontSize="sm" color="gray.400" _hover={{ color: 'white' }}>
                                    {tFooter('terms')}
                                </Text>
                            </NextLink>
                        </HStack>
                    </Flex>
                </Stack>
            </Container>
        </Box>
    )
}
