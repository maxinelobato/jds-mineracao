import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { AnimatedSection } from "@/components/animated-section";
import { ParallaxSection } from "@/components/parallax-section";
import { Container, Heading, Text, Stack, Box, SimpleGrid, Card } from "@chakra-ui/react";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Mineração - O que fazemos - JDS LTDA",
    description: "Operações de mineração de classe mundial da JDS LTDA",
};

export default function MineracaoPage() {
    return (
        <>
            <Navbar />

            <Box pt={24}>
                <ParallaxSection
                    bgImage="https://images.unsplash.com/photo-1580674285054-bed31e145f59?w=1920&q=80"
                    minHeight="400px"
                >
                    <Container maxW="7xl" height="400px" display="flex" alignItems="center">
                        <Stack gap={4} color="white">
                            <Heading as="h1" size="4xl" fontFamily="heading">
                                Mineração
                            </Heading>
                            <Text fontSize="2xl" maxW="700px">
                                Extração mineral com excelência e responsabilidade
                            </Text>
                        </Stack>
                    </Container>
                </ParallaxSection>

                <Container maxW="7xl" py={20}>
                    <AnimatedSection>
                        <Stack gap={8} mb={16}>
                            <Heading as="h2" size="2xl" fontFamily="heading" color="brand.gray">
                                Operações de Classe Mundial
                            </Heading>
                            <Text fontSize="lg" color="gray.700" lineHeight="tall">
                                Nossas minas utilizam tecnologia de ponta e práticas sustentáveis para extrair
                                minério de ferro de alta qualidade, atendendo aos mais rigorosos padrões
                                internacionais.
                            </Text>
                        </Stack>
                    </AnimatedSection>

                    <SimpleGrid columns={{ base: 1, md: 3 }} gap={8}>
                        <AnimatedSection delay={0.1}>
                            <Card.Root>
                                <Card.Body gap={4} textAlign="center">
                                    <Heading as="h3" size="xl" fontFamily="heading" color="brand.teal">
                                        50M+
                                    </Heading>
                                    <Text fontSize="lg" color="gray.700">
                                        Toneladas de minério extraídas anualmente
                                    </Text>
                                </Card.Body>
                            </Card.Root>
                        </AnimatedSection>

                        <AnimatedSection delay={0.2}>
                            <Card.Root>
                                <Card.Body gap={4} textAlign="center">
                                    <Heading as="h3" size="xl" fontFamily="heading" color="brand.teal">
                                        3
                                    </Heading>
                                    <Text fontSize="lg" color="gray.700">
                                        Minas em operação no Pará
                                    </Text>
                                </Card.Body>
                            </Card.Root>
                        </AnimatedSection>

                        <AnimatedSection delay={0.3}>
                            <Card.Root>
                                <Card.Body gap={4} textAlign="center">
                                    <Heading as="h3" size="xl" fontFamily="heading" color="brand.teal">
                                        67%
                                    </Heading>
                                    <Text fontSize="lg" color="gray.700">
                                        Teor médio de ferro nos minérios
                                    </Text>
                                </Card.Body>
                            </Card.Root>
                        </AnimatedSection>
                    </SimpleGrid>

                    <AnimatedSection delay={0.5}>
                        <Stack gap={8} mt={16}>
                            <Heading as="h2" size="2xl" fontFamily="heading" color="brand.gray">
                                Tecnologia e Inovação
                            </Heading>
                            <Text fontSize="lg" color="gray.700" lineHeight="tall">
                                Investimos continuamente em automação, inteligência artificial e sistemas de
                                monitoramento em tempo real para maximizar eficiência e segurança. Nossa frota de
                                equipamentos autônomos reduz riscos operacionais e aumenta a produtividade.
                            </Text>
                        </Stack>
                    </AnimatedSection>
                </Container>
            </Box>

            <Footer />
        </>
    );
}
