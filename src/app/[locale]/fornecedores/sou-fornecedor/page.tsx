import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { AnimatedSection } from "@/components/animated-section";
import { Container, Heading, Text, Stack, Box } from "@chakra-ui/react";

export default function SouFornecedorPage() {
    return (
        <>
            <Navbar />

            <Box pt={24}>
                <Container maxW="7xl" py={20}>
                    <AnimatedSection>
                        <Stack gap={8} maxW="900px" mx="auto">
                            <Heading as="h1" size="4xl" fontFamily="heading" color="brand.gray">
                                Sou um Fornecedor
                            </Heading>
                            <Text fontSize="xl" color="gray.600" lineHeight="tall">
                                Portal e informações para fornecedores cadastrados
                            </Text>
                        </Stack>
                    </AnimatedSection>

                    <Stack gap={12} mt={16}>
                        <AnimatedSection delay={0.2}>
                            <Box>
                                <Heading as="h2" size="2xl" fontFamily="heading" color="brand.gray" mb={4}>
                                    Portal do Fornecedor
                                </Heading>
                                <Text fontSize="lg" color="gray.700" lineHeight="tall">
                                    Acesse o portal exclusivo para gerenciar pedidos, notas fiscais, pagamentos e
                                    comunicações com nossa equipe de suprimentos.
                                </Text>
                            </Box>
                        </AnimatedSection>

                        <AnimatedSection delay={0.3}>
                            <Box>
                                <Heading as="h2" size="2xl" fontFamily="heading" color="brand.gray" mb={4}>
                                    Processos de Compras
                                </Heading>
                                <Text fontSize="lg" color="gray.700" lineHeight="tall">
                                    Informações sobre cotações, licitações e nosso processo de aquisição de bens e
                                    serviços.
                                </Text>
                            </Box>
                        </AnimatedSection>

                        <AnimatedSection delay={0.4}>
                            <Box>
                                <Heading as="h2" size="2xl" fontFamily="heading" color="brand.gray" mb={4}>
                                    Documentação Necessária
                                </Heading>
                                <Text fontSize="lg" color="gray.700" lineHeight="tall">
                                    Certidões, licenças e documentos obrigatórios para manter o cadastro ativo e
                                    participar de processos de compra.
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
