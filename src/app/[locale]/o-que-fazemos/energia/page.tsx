import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { AnimatedSection } from "@/components/animated-section";
import { Container, Heading, Text, Stack, Box, SimpleGrid, Card } from "@chakra-ui/react";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Energia - O que fazemos - JDS LTDA",
    description: "Investimentos em energia limpa e sustentável da Mineração JDS LTDA",
};

export default function EnergiaPage() {
    return (
        <>
            <Navbar />

            <Box pt={24}>
                <Container maxW="7xl" py={20}>
                    <AnimatedSection>
                        <Stack gap={8} textAlign="center" maxW="900px" mx="auto" mb={16}>
                            <Heading as="h1" size="4xl" fontFamily="heading" color="brand.gray">
                                Energia
                            </Heading>
                            <Text fontSize="xl" color="gray.600" lineHeight="tall">
                                Compromisso com energia limpa e renovável em todas as nossas operações
                            </Text>
                        </Stack>
                    </AnimatedSection>

                    <SimpleGrid columns={{ base: 1, md: 2 }} gap={8} mb={16}>
                        <AnimatedSection delay={0.1}>
                            <Card.Root>
                                <Card.Body gap={4}>
                                    <Heading as="h3" size="xl" fontFamily="heading" color="brand.gray">
                                        Energia Solar
                                    </Heading>
                                    <Text fontSize="lg" color="gray.700" lineHeight="tall">
                                        Parques solares em nossas unidades geram 40% da energia consumida nas
                                        operações, reduzindo significativamente nossa pegada de carbono.
                                    </Text>
                                </Card.Body>
                            </Card.Root>
                        </AnimatedSection>

                        <AnimatedSection delay={0.2}>
                            <Card.Root>
                                <Card.Body gap={4}>
                                    <Heading as="h3" size="xl" fontFamily="heading" color="brand.gray">
                                        Eficiência Energética
                                    </Heading>
                                    <Text fontSize="lg" color="gray.700" lineHeight="tall">
                                        Programas de otimização e equipamentos de última geração resultam em redução
                                        de 30% no consumo energético comparado à média do setor.
                                    </Text>
                                </Card.Body>
                            </Card.Root>
                        </AnimatedSection>
                    </SimpleGrid>

                    <AnimatedSection delay={0.4}>
                        <Stack gap={6}>
                            <Heading as="h2" size="2xl" fontFamily="heading" color="brand.gray">
                                Meta de Neutralidade de Carbono
                            </Heading>
                            <Text fontSize="lg" color="gray.700" lineHeight="tall">
                                Comprometemo-nos a alcançar neutralidade de carbono em todas as operações até
                                2050, com metas intermediárias de redução de 40% das emissões até 2030.
                            </Text>
                        </Stack>
                    </AnimatedSection>
                </Container>
            </Box>

            <Footer />
        </>
    );
}
