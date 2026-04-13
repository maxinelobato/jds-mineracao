import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { AnimatedSection } from "@/components/animated-section";
import { Container, Heading, Text, Stack, Box } from "@chakra-ui/react";
import type { Metadata } from "next";

export default function MetaisBasicosPage() {
    return (
        <>
            <Navbar />

            <Box pt={24}>
                <Container maxW="7xl" py={20}>
                    <AnimatedSection>
                        <Stack gap={8} maxW="900px" mx="auto">
                            <Heading as="h1" size="4xl" fontFamily="heading" color="brand.gray">
                                Metais Básicos
                            </Heading>
                            <Text fontSize="xl" color="gray.600" lineHeight="tall">
                                Diversificação estratégica na produção de cobre e níquel
                            </Text>
                        </Stack>
                    </AnimatedSection>

                    <Stack gap={12} mt={16}>
                        <AnimatedSection delay={0.2}>
                            <Box>
                                <Heading as="h2" size="2xl" fontFamily="heading" color="brand.gray" mb={4}>
                                    Cobre
                                </Heading>
                                <Text fontSize="lg" color="gray.700" lineHeight="tall">
                                    Projetos de cobre de alta qualidade com aplicação em indústrias de tecnologia e
                                    infraestrutura, essenciais para a transição energética global.
                                </Text>
                            </Box>
                        </AnimatedSection>

                        <AnimatedSection delay={0.3}>
                            <Box>
                                <Heading as="h2" size="2xl" fontFamily="heading" color="brand.gray" mb={4}>
                                    Níquel
                                </Heading>
                                <Text fontSize="lg" color="gray.700" lineHeight="tall">
                                    Produção de níquel de grau bateria, fundamental para a fabricação de veículos
                                    elétricos e armazenamento de energia renovável.
                                </Text>
                            </Box>
                        </AnimatedSection>

                        <AnimatedSection delay={0.4}>
                            <Box>
                                <Heading as="h2" size="2xl" fontFamily="heading" color="brand.gray" mb={4}>
                                    Visão de Futuro
                                </Heading>
                                <Text fontSize="lg" color="gray.700" lineHeight="tall">
                                    Investimentos contínuos em exploração e desenvolvimento de novos depósitos,
                                    posicionando a JDS como player relevante no mercado global de metais básicos.
                                </Text>
                            </Box>
                        </AnimatedSection>
                    </Stack>
                </Container>
            </Box>

            <Footer />
        </>
    );
}
