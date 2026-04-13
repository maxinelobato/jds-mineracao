import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { AnimatedSection } from "@/components/animated-section";
import { Container, Heading, Text, Stack, SimpleGrid, Card, Icon, Box } from "@chakra-ui/react";
import { FaLeaf, FaUsers, FaHandshake, FaRecycle } from "react-icons/fa";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Compromissos - Mineração JDS LTDA",
    description: "Nossos compromissos com sustentabilidade, comunidades e governança responsável",
};

export default function CompromissosPage() {
    const commitments = [
        {
            icon: FaLeaf,
            title: "Meio Ambiente",
            description:
                "Recuperação de 100% das áreas degradadas e redução de 40% nas emissões de CO2 até 2030",
            color: "green.500",
        },
        {
            icon: FaUsers,
            title: "Comunidades",
            description:
                "Investimento em educação, saúde e infraestrutura nas regiões onde atuamos",
            color: "blue.500",
        },
        {
            icon: FaHandshake,
            title: "Governança",
            description:
                "Transparência total e conformidade rigorosa com as melhores práticas corporativas",
            color: "purple.500",
        },
        {
            icon: FaRecycle,
            title: "Economia Circular",
            description:
                "Reutilização de 80% dos resíduos minerais em novos processos produtivos",
            color: "orange.500",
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
                                Nossos Compromissos
                            </Heading>
                            <Text fontSize="xl" color="gray.600" lineHeight="tall">
                                Assumimos compromissos concretos com o desenvolvimento sustentável, atuando com
                                responsabilidade em todas as dimensões: ambiental, social e econômica.
                            </Text>
                        </Stack>
                    </AnimatedSection>

                    <SimpleGrid columns={{ base: 1, md: 2 }} gap={8} mb={16}>
                        {commitments.map((item, idx) => (
                            <AnimatedSection key={idx} delay={idx * 0.1}>
                                <Card.Root height="100%">
                                    <Card.Body gap={6}>
                                        <Box
                                            p={4}
                                            borderRadius="full"
                                            bg={`${item.color}20`}
                                            width="fit-content"
                                        >
                                            <Icon as={item.icon} boxSize={10} color={item.color} />
                                        </Box>
                                        <Heading as="h3" size="xl" fontFamily="heading" color="brand.gray">
                                            {item.title}
                                        </Heading>
                                        <Text fontSize="lg" color="gray.600" lineHeight="tall">
                                            {item.description}
                                        </Text>
                                    </Card.Body>
                                </Card.Root>
                            </AnimatedSection>
                        ))}
                    </SimpleGrid>

                    <AnimatedSection delay={0.5}>
                        <Stack gap={8} mt={12}>
                            <Heading as="h2" size="2xl" fontFamily="heading" color="brand.gray">
                                Agenda 2030 e ODS
                            </Heading>
                            <Text fontSize="lg" color="gray.700" lineHeight="tall">
                                Alinhamos nossas práticas aos Objetivos de Desenvolvimento Sustentável (ODS) da
                                ONU, contribuindo especialmente para:
                            </Text>
                            <SimpleGrid columns={{ base: 1, md: 3 }} gap={6}>
                                <Box p={6} bg="brand.lightGray" borderRadius="md">
                                    <Text fontSize="3xl" fontWeight="bold" color="brand.teal" mb={2}>
                                        ODS 7
                                    </Text>
                                    <Text color="gray.700">Energia Limpa e Acessível</Text>
                                </Box>
                                <Box p={6} bg="brand.lightGray" borderRadius="md">
                                    <Text fontSize="3xl" fontWeight="bold" color="brand.teal" mb={2}>
                                        ODS 8
                                    </Text>
                                    <Text color="gray.700">Trabalho Decente e Crescimento Econômico</Text>
                                </Box>
                                <Box p={6} bg="brand.lightGray" borderRadius="md">
                                    <Text fontSize="3xl" fontWeight="bold" color="brand.teal" mb={2}>
                                        ODS 12
                                    </Text>
                                    <Text color="gray.700">Consumo e Produção Responsáveis</Text>
                                </Box>
                            </SimpleGrid>
                        </Stack>
                    </AnimatedSection>
                </Container>
            </Box>

            <Footer />
        </>
    );
}
