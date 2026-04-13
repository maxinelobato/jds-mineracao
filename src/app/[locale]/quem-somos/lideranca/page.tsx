import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { AnimatedSection } from "@/components/animated-section";
import { Container, Heading, Text, Stack, SimpleGrid, Card, Box, Avatar } from "@chakra-ui/react";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Liderança - Mineração JDS LTDA",
    description: "Conheça a equipe de liderança da Mineração JDS LTDA",
};

export default function LiderancaPage() {
    const leaders = [
        {
            name: "João Dias Santos",
            position: "CEO & Fundador",
            bio: "Engenheiro de Minas com 30 anos de experiência no setor mineral brasileiro",
        },
        {
            name: "Maria Silva Costa",
            position: "CFO",
            bio: "Especialista em finanças corporativas com MBA pela FGV e passagens por grandes mineradoras",
        },
        {
            name: "Carlos Mendes",
            position: "COO",
            bio: "Liderança em excelência operacional com foco em segurança e sustentabilidade",
        },
        {
            name: "Ana Paula Oliveira",
            position: "Diretora de Sustentabilidade",
            bio: "Bióloga com doutorado em Gestão Ambiental, referência em mineração sustentável",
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
                                Nossa Liderança
                            </Heading>
                            <Text fontSize="xl" color="gray.600" lineHeight="tall">
                                Uma equipe experiente, comprometida com a excelência e a sustentabilidade
                            </Text>
                        </Stack>
                    </AnimatedSection>

                    <SimpleGrid columns={{ base: 1, md: 2 }} gap={8}>
                        {leaders.map((leader, idx) => (
                            <AnimatedSection key={idx} delay={idx * 0.1}>
                                <Card.Root>
                                    <Card.Body gap={4}>
                                        <Stack direction="row" gap={4} align="start">
                                            <Avatar size="2xl" name={leader.name} />
                                            <Stack gap={2} flex={1}>
                                                <Heading as="h3" size="lg" fontFamily="heading" color="brand.gray">
                                                    {leader.name}
                                                </Heading>
                                                <Text fontSize="md" color="brand.teal" fontWeight="semibold">
                                                    {leader.position}
                                                </Text>
                                                <Text fontSize="md" color="gray.600" lineHeight="tall">
                                                    {leader.bio}
                                                </Text>
                                            </Stack>
                                        </Stack>
                                    </Card.Body>
                                </Card.Root>
                            </AnimatedSection>
                        ))}
                    </SimpleGrid>
                </Container>
            </Box>

            <Footer />
        </>
    );
}
