import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { AnimatedSection } from "@/components/animated-section";
import { Container, Heading, Text, Stack, Box, Button } from "@chakra-ui/react";

export default function SejaFornecedorPage() {
    return (
        <>
            <Navbar />

            <Box pt={24}>
                <Container maxW="7xl" py={20}>
                    <AnimatedSection>
                        <Stack gap={8} maxW="900px" mx="auto">
                            <Heading as="h1" size="4xl" fontFamily="heading" color="brand.gray">
                                Seja um Fornecedor
                            </Heading>
                            <Text fontSize="xl" color="gray.600" lineHeight="tall">
                                Cadastre-se e faça parte da nossa cadeia de fornecedores
                            </Text>
                        </Stack>
                    </AnimatedSection>

                    <Stack gap={12} mt={16}>
                        <AnimatedSection delay={0.2}>
                            <Box>
                                <Heading as="h2" size="2xl" fontFamily="heading" color="brand.gray" mb={4}>
                                    Requisitos de Cadastro
                                </Heading>
                                <Text fontSize="lg" color="gray.700" lineHeight="tall" mb={6}>
                                    Para se tornar um fornecedor JDS, sua empresa precisa atender aos seguintes
                                    critérios: conformidade regulatória, certificações de qualidade, comprovação de
                                    capacidade técnica e financeira, e alinhamento com nossos valores de
                                    sustentabilidade.
                                </Text>
                            </Box>
                        </AnimatedSection>

                        <AnimatedSection delay={0.3}>
                            <Box>
                                <Heading as="h2" size="2xl" fontFamily="heading" color="brand.gray" mb={4}>
                                    Processo de Homologação
                                </Heading>
                                <Text fontSize="lg" color="gray.700" lineHeight="tall" mb={6}>
                                    O processo inclui: cadastro inicial, análise de documentação, avaliação
                                    técnica, auditoria (quando aplicável) e aprovação final. O prazo médio é de 30
                                    dias corridos.
                                </Text>
                                <Button colorScheme="teal" bg="brand.teal" size="lg">
                                    Iniciar Cadastro
                                </Button>
                            </Box>
                        </AnimatedSection>

                        <AnimatedSection delay={0.4}>
                            <Box>
                                <Heading as="h2" size="2xl" fontFamily="heading" color="brand.gray" mb={4}>
                                    Benefícios
                                </Heading>
                                <Text fontSize="lg" color="gray.700" lineHeight="tall">
                                    Fornecedores homologados têm acesso a oportunidades de negócio contínuas,
                                    pagamentos pontuais, programa de desenvolvimento de fornecedores e parcerias de
                                    longo prazo.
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
