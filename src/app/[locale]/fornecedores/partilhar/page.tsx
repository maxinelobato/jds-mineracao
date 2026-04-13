import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { AnimatedSection } from "@/components/animated-section";
import { Container, Heading, Text, Stack, SimpleGrid, Card, Box } from "@chakra-ui/react";

export default function PartilharPage() {
    return (
        <>
            <Navbar />

            <Box pt={24}>
                <Container maxW="7xl" py={20}>
                    <AnimatedSection>
                        <Stack gap={8} maxW="900px" mx="auto">
                            <Heading as="h1" size="4xl" fontFamily="heading" color="brand.gray">
                                Programa Partilhar
                            </Heading>
                            <Text fontSize="xl" color="gray.600" lineHeight="tall">
                                Desenvolvimento de fornecedores locais e criação de valor compartilhado
                            </Text>
                        </Stack>
                    </AnimatedSection>

                    <AnimatedSection delay={0.2}>
                        <Stack gap={8} mt={16}>
                            <Heading as="h2" size="2xl" fontFamily="heading" color="brand.gray">
                                O que é o Programa Partilhar?
                            </Heading>
                            <Text fontSize="lg" color="gray.700" lineHeight="tall">
                                Iniciativa que capacita empresas locais nas regiões onde atuamos, oferecendo
                                treinamentos, consultorias e oportunidades de negócio para fortalecer a economia
                                regional.
                            </Text>
                        </Stack>
                    </AnimatedSection>

                    <SimpleGrid columns={{ base: 1, md: 3 }} gap={8} mt={12}>
                        <AnimatedSection delay={0.3}>
                            <Card.Root>
                                <Card.Body gap={4} textAlign="center">
                                    <Heading size="3xl" color="brand.teal">
                                        150+
                                    </Heading>
                                    <Text fontSize="lg" color="gray.700">
                                        Empresas capacitadas
                                    </Text>
                                </Card.Body>
                            </Card.Root>
                        </AnimatedSection>

                        <AnimatedSection delay={0.4}>
                            <Card.Root>
                                <Card.Body gap={4} textAlign="center">
                                    <Heading size="3xl" color="brand.teal">
                                        R$ 50M
                                    </Heading>
                                    <Text fontSize="lg" color="gray.700">
                                        Investidos em desenvolvimento
                                    </Text>
                                </Card.Body>
                            </Card.Root>
                        </AnimatedSection>

                        <AnimatedSection delay={0.5}>
                            <Card.Root>
                                <Card.Body gap={4} textAlign="center">
                                    <Heading size="3xl" color="brand.teal">
                                        80%
                                    </Heading>
                                    <Text fontSize="lg" color="gray.700">
                                        Fornecedores locais
                                    </Text>
                                </Card.Body>
                            </Card.Root>
                        </AnimatedSection>
                    </SimpleGrid>

                    <AnimatedSection delay={0.6}>
                        <Stack gap={6} mt={16}>
                            <Heading as="h2" size="2xl" fontFamily="heading" color="brand.gray">
                                Como Participar
                            </Heading>
                            <Text fontSize="lg" color="gray.700" lineHeight="tall">
                                Empresas locais interessadas devem atender aos critérios de elegibilidade e passar
                                por processo seletivo. As capacitações são gratuitas e incluem gestão empresarial,
                                qualidade, segurança do trabalho e sustentabilidade.
                            </Text>
                        </Stack>
                    </AnimatedSection>
                </Container>
            </Box>

            <Footer />
        </>
    );
}
