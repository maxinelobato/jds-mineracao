import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { AnimatedSection } from "@/components/animated-section";
import { Container, Heading, Text, Stack, Box, Button } from "@chakra-ui/react";

export default function MercadoPage() {
    return (
        <>
            <Navbar />

            <Box pt={24}>
                <Container maxW="7xl" py={20}>
                    <AnimatedSection>
                        <Stack gap={8} maxW="900px" mx="auto">
                            <Heading as="h1" size="4xl" fontFamily="heading" color="brand.gray">
                                Informações para o Mercado
                            </Heading>
                            <Text fontSize="xl" color="gray.600" lineHeight="tall">
                                Fatos relevantes, resultados trimestrais e comunicados ao mercado
                            </Text>
                        </Stack>
                    </AnimatedSection>

                    <Stack gap={12} mt={16}>
                        <AnimatedSection delay={0.2}>
                            <Box>
                                <Heading as="h2" size="2xl" fontFamily="heading" color="brand.gray" mb={4}>
                                    Resultados Trimestrais
                                </Heading>
                                <Text fontSize="lg" color="gray.700" lineHeight="tall" mb={6}>
                                    Acesse nossos relatórios de resultados financeiros e operacionais publicados
                                    trimestralmente.
                                </Text>
                                <Button colorScheme="teal" bg="brand.teal">
                                    Baixar Último Resultado
                                </Button>
                            </Box>
                        </AnimatedSection>

                        <AnimatedSection delay={0.3}>
                            <Box>
                                <Heading as="h2" size="2xl" fontFamily="heading" color="brand.gray" mb={4}>
                                    Fatos Relevantes
                                </Heading>
                                <Text fontSize="lg" color="gray.700" lineHeight="tall" mb={6}>
                                    Comunicados oficiais sobre eventos materiais que possam impactar nossos
                                    negócios.
                                </Text>
                                <Button variant="outline" colorScheme="teal">
                                    Ver Todos os Fatos Relevantes
                                </Button>
                            </Box>
                        </AnimatedSection>

                        <AnimatedSection delay={0.4}>
                            <Box>
                                <Heading as="h2" size="2xl" fontFamily="heading" color="brand.gray" mb={4}>
                                    Apresentações Institucionais
                                </Heading>
                                <Text fontSize="lg" color="gray.700" lineHeight="tall">
                                    Materiais completos sobre estratégia, operações e perspectivas de crescimento.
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
