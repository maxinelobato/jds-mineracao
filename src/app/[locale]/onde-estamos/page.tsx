import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { AnimatedSection } from "@/components/animated-section";
import { Container, Heading, Text, Stack, SimpleGrid, Card, Box, Icon } from "@chakra-ui/react";
import { FaMapMarkerAlt } from "react-icons/fa";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Onde estamos - Mineração JDS LTDA",
    description: "Nossas operações no Pará: Parauapebas, Canaã dos Carajás e Eldorado dos Carajás",
};

export default function OndeEstamosPage() {
    const locations = [
        {
            name: "Parauapebas",
            description:
                "Nossa principal unidade operacional, com infraestrutura completa e centro administrativo regional.",
            details: [
                "2.500+ colaboradores diretos",
                "Produção anual de 30M toneladas",
                "Hospital e escola próprios para comunidade",
            ],
        },
        {
            name: "Canaã dos Carajás",
            description:
                "Expansão estratégica com foco em novas tecnologias e operações sustentáveis.",
            details: [
                "1.200 colaboradores diretos",
                "Produção anual de 15M toneladas",
                "100% energia solar nas operações",
            ],
        },
        {
            name: "Eldorado dos Carajás",
            description:
                "Unidade focada em desenvolvimento regional e parcerias com comunidades locais.",
            details: [
                "800 colaboradores diretos",
                "Produção anual de 8M toneladas",
                "Programa de desenvolvimento local",
            ],
        },
    ];

    return (
        <>
            <Navbar />

            <Box pt={24}>
                <Container maxW="7xl" py={20}>
                    <AnimatedSection>
                        <Stack gap={8} textAlign="center" maxW="900px" mx="auto" mb={16}>
                            <Heading as="h1" size="4xl" fontFamily="heading" color="brand.gray">
                                Onde Estamos
                            </Heading>
                            <Text fontSize="xl" color="gray.600" lineHeight="tall">
                                Nossas operações estão estrategicamente localizadas no coração do Pará, uma das
                                principais regiões mineradoras do Brasil.
                            </Text>
                        </Stack>
                    </AnimatedSection>

                    <SimpleGrid columns={{ base: 1, md: 3 }} gap={8}>
                        {locations.map((location, idx) => (
                            <AnimatedSection key={idx} delay={idx * 0.15}>
                                <Card.Root height="100%">
                                    <Card.Body gap={6}>
                                        <Box
                                            p={4}
                                            borderRadius="full"
                                            bg="brand.teal20"
                                            width="fit-content"
                                        >
                                            <Icon as={FaMapMarkerAlt} boxSize={8} color="brand.teal" />
                                        </Box>
                                        <Heading as="h3" size="xl" fontFamily="heading" color="brand.gray">
                                            {location.name}
                                        </Heading>
                                        <Text fontSize="md" color="gray.600" lineHeight="tall">
                                            {location.description}
                                        </Text>
                                        <Stack gap={2}>
                                            {location.details.map((detail, detailIdx) => (
                                                <Text key={detailIdx} fontSize="sm" color="gray.700">
                                                    • {detail}
                                                </Text>
                                            ))}
                                        </Stack>
                                    </Card.Body>
                                </Card.Root>
                            </AnimatedSection>
                        ))}
                    </SimpleGrid>

                    <AnimatedSection delay={0.6}>
                        <Stack gap={6} mt={16} maxW="900px" mx="auto">
                            <Heading as="h2" size="2xl" fontFamily="heading" color="brand.gray">
                                Impacto Regional
                            </Heading>
                            <Text fontSize="lg" color="gray.700" lineHeight="tall">
                                Nossa presença vai além das operações mineiras. Investimos em infraestrutura,
                                educação, saúde e desenvolvimento econômico nas regiões onde atuamos, gerando
                                emprego e renda para milhares de famílias.
                            </Text>
                        </Stack>
                    </AnimatedSection>
                </Container>
            </Box>

            <Footer />
        </>
    );
}
