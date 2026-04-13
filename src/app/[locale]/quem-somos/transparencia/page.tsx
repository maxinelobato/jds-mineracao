import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { AnimatedSection } from "@/components/animated-section";
import { Container, Heading, Text, Stack, Box, Button } from "@chakra-ui/react";
import { Link } from "@/i18n/routing";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Transparência - Mineração JDS LTDA",
    description: "Relatórios, governança e compromisso com a transparência",
};

export default function TransparenciaPage() {
    return (
        <>
            <Navbar />

            <Box pt={24}>
                <Container maxW="7xl" py={20}>
                    <AnimatedSection>
                        <Stack gap={8} maxW="900px" mx="auto">
                            <Heading as="h1" size="4xl" fontFamily="heading" color="brand.gray">
                                Transparência
                            </Heading>
                            <Text fontSize="xl" color="gray.600" lineHeight="tall">
                                Comprometidos com a transparência e a prestação de contas a todos os nossos
                                stakeholders
                            </Text>
                        </Stack>
                    </AnimatedSection>

                    <Stack gap={12} mt={16}>
                        <AnimatedSection delay={0.2}>
                            <Box>
                                <Heading as="h2" size="2xl" fontFamily="heading" color="brand.gray" mb={4}>
                                    Relatórios Anuais
                                </Heading>
                                <Text fontSize="lg" color="gray.700" lineHeight="tall" mb={6}>
                                    Publicamos anualmente relatórios completos sobre nossas operações, performance
                                    financeira, iniciativas de sustentabilidade e impacto social.
                                </Text>
                                <Button colorScheme="teal" bg="brand.teal">
                                    Baixar Relatório 2025
                                </Button>
                            </Box>
                        </AnimatedSection>

                        <AnimatedSection delay={0.3}>
                            <Box>
                                <Heading as="h2" size="2xl" fontFamily="heading" color="brand.gray" mb={4}>
                                    Código de Conduta
                                </Heading>
                                <Text fontSize="lg" color="gray.700" lineHeight="tall" mb={6}>
                                    Nosso código estabelece os princípios éticos que guiam todas as nossas ações e
                                    decisões empresariais.
                                </Text>
                                <Button variant="outline" colorScheme="teal">
                                    Ver Código de Conduta
                                </Button>
                            </Box>
                        </AnimatedSection>

                        <AnimatedSection delay={0.4}>
                            <Box>
                                <Heading as="h2" size="2xl" fontFamily="heading" color="brand.gray" mb={4}>
                                    Canal de Denúncias
                                </Heading>
                                <Text fontSize="lg" color="gray.700" lineHeight="tall" mb={6}>
                                    Disponibilizamos canal confidencial para reportar questões éticas,
                                    irregularidades ou não conformidades.
                                </Text>
                                <Button
                                    as={Link}
                                    href="/investidores/contatos"
                                    variant="outline"
                                    colorScheme="teal"
                                >
                                    Acessar Canal
                                </Button>
                            </Box>
                        </AnimatedSection>
                    </Stack>
                </Container>
            </Box>

            <Footer />
        </>
    );
}
