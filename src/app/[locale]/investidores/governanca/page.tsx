import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { AnimatedSection } from "@/components/animated-section";
import { Container, Heading, Text, Stack, Box } from "@chakra-ui/react";

export default function GovernancaPage() {
    return (
        <>
            <Navbar />

            <Box pt={24}>
                <Container maxW="7xl" py={20}>
                    <AnimatedSection>
                        <Stack gap={8} maxW="900px" mx="auto">
                            <Heading as="h1" size="4xl" fontFamily="heading" color="brand.gray">
                                Governança Corporativa
                            </Heading>
                            <Text fontSize="xl" color="gray.600" lineHeight="tall">
                                Princípios de governança, ética e compliance que guiam nossas operações
                            </Text>
                        </Stack>
                    </AnimatedSection>

                    <Stack gap={12} mt={16}>
                        <AnimatedSection delay={0.2}>
                            <Box>
                                <Heading as="h2" size="2xl" fontFamily="heading" color="brand.gray" mb={4}>
                                    Estrutura de Governança
                                </Heading>
                                <Text fontSize="lg" color="gray.700" lineHeight="tall">
                                    Nosso conselho de administração é composto por executivos experientes e
                                    conselheiros independentes, garantindo decisões estratégicas alinhadas aos
                                    interesses de todos os stakeholders.
                                </Text>
                            </Box>
                        </AnimatedSection>

                        <AnimatedSection delay={0.3}>
                            <Box>
                                <Heading as="h2" size="2xl" fontFamily="heading" color="brand.gray" mb={4}>
                                    Compliance e Ética
                                </Heading>
                                <Text fontSize="lg" color="gray.700" lineHeight="tall">
                                    Programa robusto de compliance com treinamentos regulares, canal de denúncias
                                    anônimo e auditorias independentes para garantir integridade em todas as
                                    operações.
                                </Text>
                            </Box>
                        </AnimatedSection>

                        <AnimatedSection delay={0.4}>
                            <Box>
                                <Heading as="h2" size="2xl" fontFamily="heading" color="brand.gray" mb={4}>
                                    Gestão de Riscos
                                </Heading>
                                <Text fontSize="lg" color="gray.700" lineHeight="tall">
                                    Framework abrangente para identificação, avaliação e mitigação de riscos
                                    operacionais, financeiros, ambientais e sociais.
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
