import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { AnimatedSection } from "@/components/animated-section";
import { Container, Heading, Text, Stack, SimpleGrid, Card, Box } from "@chakra-ui/react";
import type { Metadata } from "next";

export default function ConhecaPage() {
    return (
        <>
            <Navbar />

            <Box pt={24}>
                <Container maxW="7xl" py={20}>
                    <AnimatedSection>
                        <Stack gap={8} maxW="900px" mx="auto">
                            <Heading as="h1" size="4xl" fontFamily="heading" color="brand.gray">
                                Conheça Nossa Empresa
                            </Heading>
                            <Text fontSize="xl" color="gray.600" lineHeight="tall">
                                Informações financeiras e perfil corporativo da Mineração JDS LTDA
                            </Text>
                        </Stack>
                    </AnimatedSection>

                    <SimpleGrid columns={{ base: 1, md: 3 }} gap={8} mt={16}>
                        <AnimatedSection delay={0.1}>
                            <Card.Root>
                                <Card.Body textAlign="center" gap={4}>
                                    <Heading size="3xl" color="brand.teal">
                                        R$ 8,5bi
                                    </Heading>
                                    <Text fontSize="lg" color="gray.700">
                                        Receita Anual (2025)
                                    </Text>
                                </Card.Body>
                            </Card.Root>
                        </AnimatedSection>

                        <AnimatedSection delay={0.2}>
                            <Card.Root>
                                <Card.Body textAlign="center" gap={4}>
                                    <Heading size="3xl" color="brand.teal">
                                        R$ 2,1bi
                                    </Heading>
                                    <Text fontSize="lg" color="gray.700">
                                        EBITDA
                                    </Text>
                                </Card.Body>
                            </Card.Root>
                        </AnimatedSection>

                        <AnimatedSection delay={0.3}>
                            <Card.Root>
                                <Card.Body textAlign="center" gap={4}>
                                    <Heading size="3xl" color="brand.teal">
                                        4.500+
                                    </Heading>
                                    <Text fontSize="lg" color="gray.700">
                                        Colaboradores
                                    </Text>
                                </Card.Body>
                            </Card.Root>
                        </AnimatedSection>
                    </SimpleGrid>

                    <AnimatedSection delay={0.4}>
                        <Stack gap={8} mt={16}>
                            <Heading as="h2" size="2xl" fontFamily="heading" color="brand.gray">
                                Perfil Corporativo
                            </Heading>
                            <Text fontSize="lg" color="gray.700" lineHeight="tall">
                                A Mineração JDS LTDA é uma empresa brasileira de capital privado, fundada em 1998,
                                com operações integradas de mineração, energia e logística. Reconhecida por
                                práticas sustentáveis e excelência operacional, exportamos para mais de 20 países.
                            </Text>
                        </Stack>
                    </AnimatedSection>
                </Container>
            </Box>

            <Footer />
        </>
    );
}
