import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { AnimatedSection } from "@/components/animated-section";
import { Container, Heading, Text, Stack, SimpleGrid, Card, Box, Icon } from "@chakra-ui/react";
import { FaEnvelope, FaPhone, FaMapMarkerAlt } from "react-icons/fa";

export default function ContatosPage() {
    return (
        <>
            <Navbar />

            <Box pt={24}>
                <Container maxW="7xl" py={20}>
                    <AnimatedSection>
                        <Stack gap={8} textAlign="center" maxW="900px" mx="auto" mb={16}>
                            <Heading as="h1" size="4xl" fontFamily="heading" color="brand.gray">
                                Contatos
                            </Heading>
                            <Text fontSize="xl" color="gray.600" lineHeight="tall">
                                Entre em contato com nossa equipe de Relações com Investidores
                            </Text>
                        </Stack>
                    </AnimatedSection>

                    <SimpleGrid columns={{ base: 1, md: 3 }} gap={8}>
                        <AnimatedSection delay={0.1}>
                            <Card.Root>
                                <Card.Body gap={6} textAlign="center">
                                    <Box
                                        p={4}
                                        borderRadius="full"
                                        bg="brand.teal20"
                                        width="fit-content"
                                        mx="auto"
                                    >
                                        <Icon as={FaEnvelope} boxSize={8} color="brand.teal" />
                                    </Box>
                                    <Stack gap={2}>
                                        <Heading as="h3" size="md" fontFamily="heading">
                                            E-mail
                                        </Heading>
                                        <Text color="gray.700">
                                            ri@jdsmineracao.com.br
                                        </Text>
                                    </Stack>
                                </Card.Body>
                            </Card.Root>
                        </AnimatedSection>

                        <AnimatedSection delay={0.2}>
                            <Card.Root>
                                <Card.Body gap={6} textAlign="center">
                                    <Box
                                        p={4}
                                        borderRadius="full"
                                        bg="brand.teal20"
                                        width="fit-content"
                                        mx="auto"
                                    >
                                        <Icon as={FaPhone} boxSize={8} color="brand.teal" />
                                    </Box>
                                    <Stack gap={2}>
                                        <Heading as="h3" size="md" fontFamily="heading">
                                            Telefone
                                        </Heading>
                                        <Text color="gray.700">
                                            +55 (11) 3456-7890
                                        </Text>
                                    </Stack>
                                </Card.Body>
                            </Card.Root>
                        </AnimatedSection>

                        <AnimatedSection delay={0.3}>
                            <Card.Root>
                                <Card.Body gap={6} textAlign="center">
                                    <Box
                                        p={4}
                                        borderRadius="full"
                                        bg="brand.teal20"
                                        width="fit-content"
                                        mx="auto"
                                    >
                                        <Icon as={FaMapMarkerAlt} boxSize={8} color="brand.teal" />
                                    </Box>
                                    <Stack gap={2}>
                                        <Heading as="h3" size="md" fontFamily="heading">
                                            Endereço
                                        </Heading>
                                        <Text color="gray.700">
                                            Av. Paulista, 1000
                                            <br />
                                            São Paulo - SP
                                        </Text>
                                    </Stack>
                                </Card.Body>
                            </Card.Root>
                        </AnimatedSection>
                    </SimpleGrid>
                </Container>
            </Box>

            <Footer />
        </>
    );
}
