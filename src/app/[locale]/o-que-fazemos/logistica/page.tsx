import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { AnimatedSection } from "@/components/animated-section";
import { Container, Heading, Text, Stack, Box } from "@chakra-ui/react";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Logística - O que fazemos - JDS LTDA",
    description: "Infraestrutura logística integrada da Mineração JDS LTDA",
};

export default function LogisticaPage() {
    return (
        <>
            <Navbar />

            <Box pt={24}>
                <Container maxW="7xl" py={20}>
                    <AnimatedSection>
                        <Stack gap={8} maxW="900px" mx="auto">
                            <Heading as="h1" size="4xl" fontFamily="heading" color="brand.gray">
                                Logística
                            </Heading>
                            <Text fontSize="xl" color="gray.600" lineHeight="tall">
                                Infraestrutura integrada para eficiência máxima no transporte de minérios
                            </Text>
                        </Stack>
                    </AnimatedSection>

                    <Stack gap={12} mt={16}>
                        <AnimatedSection delay={0.2}>
                            <Box>
                                <Heading as="h2" size="2xl" fontFamily="heading" color="brand.gray" mb={4}>
                                    Rede Ferroviária
                                </Heading>
                                <Text fontSize="lg" color="gray.700" lineHeight="tall">
                                    Operamos 450km de ferrovias próprias conectando nossas minas aos terminais
                                    portuários, com capacidade de transporte de 80 milhões de toneladas anuais.
                                </Text>
                            </Box>
                        </AnimatedSection>

                        <AnimatedSection delay={0.3}>
                            <Box>
                                <Heading as="h2" size="2xl" fontFamily="heading" color="brand.gray" mb={4}>
                                    Terminais Portuários
                                </Heading>
                                <Text fontSize="lg" color="gray.700" lineHeight="tall">
                                    Terminais modernos com sistemas automatizados de carregamento garantem
                                    agilidade e segurança na exportação de nossos produtos.
                                </Text>
                            </Box>
                        </AnimatedSection>

                        <AnimatedSection delay={0.4}>
                            <Box>
                                <Heading as="h2" size="2xl" fontFamily="heading" color="brand.gray" mb={4}>
                                    Gestão Integrada
                                </Heading>
                                <Text fontSize="lg" color="gray.700" lineHeight="tall">
                                    Sistemas de rastreamento em tempo real e inteligência artificial otimizam toda
                                    a cadeia logística, da mina ao porto.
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
