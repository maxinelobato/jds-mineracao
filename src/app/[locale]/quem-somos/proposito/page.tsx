import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { AnimatedSection } from "@/components/animated-section";
import { ParallaxSection } from "@/components/parallax-section";
import { Container, Heading, Text, Stack, Box } from "@chakra-ui/react";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Propósito - Mineração JDS LTDA",
    description: "Conheça o propósito e a missão da Mineração JDS LTDA em transformar recursos naturais em desenvolvimento sustentável",
};

export default function PropositoPage() {
    return (
        <>
            <Navbar />

            <Box pt={24}>
                {/* Hero Section */}
                <ParallaxSection
                    bgImage="https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=1920&q=80"
                    minHeight="400px"
                >
                    <Container maxW="7xl" height="400px" display="flex" alignItems="center">
                        <Stack gap={4} color="white">
                            <Heading as="h1" size="4xl" fontFamily="heading">
                                Nosso Propósito
                            </Heading>
                            <Text fontSize="2xl" maxW="700px">
                                Transformar recursos naturais em valor para a sociedade
                            </Text>
                        </Stack>
                    </Container>
                </ParallaxSection>

                {/* Content Section */}
                <Container maxW="7xl" py={20}>
                    <AnimatedSection>
                        <Stack gap={12}>
                            <Box>
                                <Heading as="h2" size="2xl" fontFamily="heading" color="brand.gray" mb={6}>
                                    Missão
                                </Heading>
                                <Text fontSize="lg" color="gray.700" lineHeight="tall">
                                    Nossa missão é extrair e processar recursos minerais com excelência operacional,
                                    respeitando o meio ambiente e promovendo o desenvolvimento das comunidades onde
                                    atuamos. Buscamos ser referência em mineração sustentável, aliando tecnologia de
                                    ponta à responsabilidade socioambiental.
                                </Text>
                            </Box>

                            <Box>
                                <Heading as="h2" size="2xl" fontFamily="heading" color="brand.gray" mb={6}>
                                    Visão
                                </Heading>
                                <Text fontSize="lg" color="gray.700" lineHeight="tall">
                                    Ser reconhecida como líder em mineração sustentável no Brasil, referência em
                                    inovação tecnológica, práticas ambientais exemplares e geração de valor
                                    compartilhado com stakeholders. Almejamos expandir nossa presença de forma
                                    responsável, contribuindo para o desenvolvimento econômico e social do país.
                                </Text>
                            </Box>

                            <Box>
                                <Heading as="h2" size="2xl" fontFamily="heading" color="brand.gray" mb={6}>
                                    Valores
                                </Heading>
                                <Stack gap={4}>
                                    <Box>
                                        <Heading as="h3" size="lg" color="brand.teal" mb={2}>
                                            Excelência Operacional
                                        </Heading>
                                        <Text fontSize="lg" color="gray.700" lineHeight="tall">
                                            Comprometimento com os mais altos padrões de qualidade, segurança e eficiência
                                            em todas as nossas operações.
                                        </Text>
                                    </Box>
                                    <Box>
                                        <Heading as="h3" size="lg" color="brand.teal" mb={2}>
                                            Sustentabilidade
                                        </Heading>
                                        <Text fontSize="lg" color="gray.700" lineHeight="tall">
                                            Respeito ao meio ambiente e promoção de práticas que garantam a preservação
                                            dos recursos naturais para as futuras gerações.
                                        </Text>
                                    </Box>
                                    <Box>
                                        <Heading as="h3" size="lg" color="brand.teal" mb={2}>
                                            Pessoas
                                        </Heading>
                                        <Text fontSize="lg" color="gray.700" lineHeight="tall">
                                            Valorização de nossos colaboradores e das comunidades locais, promovendo
                                            desenvolvimento profissional, segurança e qualidade de vida.
                                        </Text>
                                    </Box>
                                    <Box>
                                        <Heading as="h3" size="lg" color="brand.teal" mb={2}>
                                            Integridade
                                        </Heading>
                                        <Text fontSize="lg" color="gray.700" lineHeight="tall">
                                            Transparência, ética e conformidade em todas as relações com stakeholders,
                                            pautadas pelo respeito e pela honestidade.
                                        </Text>
                                    </Box>
                                </Stack>
                            </Box>
                        </Stack>
                    </AnimatedSection>
                </Container>
            </Box>

            <Footer />
        </>
    );
}
