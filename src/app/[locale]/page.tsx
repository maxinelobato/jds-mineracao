import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Carousel } from "@/components/carousel";
import { AnimatedSection } from "@/components/animated-section";
import { ParallaxSection } from "@/components/parallax-section";
import { Container, Heading, Text, Button, Stack, SimpleGrid, Box, Card, Icon } from "@chakra-ui/react";
import { useTranslations } from "next-intl";
import { Link } from "@/i18n/routing";
import { FaIndustry, FaBolt, FaTruck, FaGem } from "react-icons/fa";
import type { Metadata } from "next";

export const metadata: Metadata = {
    title: "Mineração JDS LTDA - Início",
    description: "Transformando recursos naturais em desenvolvimento sustentável para o Brasil",
};

export default function HomePage() {
    const t = useTranslations('home');
    const tNav = useTranslations('nav');

    const carouselSlides = [
        {
            title: t('hero.slide1.title'),
            description: t('hero.slide1.description'),
            cta: t('hero.slide1.cta'),
            ctaLink: "/quem-somos/proposito",
            bgImage: "https://images.unsplash.com/photo-1580674285054-bed31e145f59?w=1920&q=80",
        },
        {
            title: t('hero.slide2.title'),
            description: t('hero.slide2.description'),
            cta: t('hero.slide2.cta'),
            ctaLink: "/o-que-fazemos/mineracao",
            bgImage: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5?w=1920&q=80",
        },
        {
            title: t('hero.slide3.title'),
            description: t('hero.slide3.description'),
            cta: t('hero.slide3.cta'),
            ctaLink: "/quem-somos/compromissos",
            bgImage: "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=1920&q=80",
        },
    ];

    const services = [
        {
            icon: FaIndustry,
            title: tNav('mining'),
            description: "Operações de classe mundial em extração de minério de ferro e outros minerais",
            link: "/o-que-fazemos/mineracao",
            color: "brand.teal",
        },
        {
            icon: FaBolt,
            title: tNav('energy'),
            description: "Investimentos em energia limpa e renovável para operações sustentáveis",
            link: "/o-que-fazemos/energia",
            color: "yellow.500",
        },
        {
            icon: FaTruck,
            title: tNav('logistics'),
            description: "Infraestrutura logística integrada para máxima eficiência",
            link: "/o-que-fazemos/logistica",
            color: "orange.500",
        },
        {
            icon: FaGem,
            title: tNav('baseMetals'),
            description: "Produção de cobre, níquel e outros metais essenciais",
            link: "/o-que-fazemos/metais-basicos",
            color: "purple.500",
        },
    ];

    return (
        <>
            <Navbar />

            {/* Hero Carousel */}
            <Carousel slides={carouselSlides} />

            {/* About Section */}
            <AnimatedSection>
                <Container maxW="7xl" py={20}>
                    <Stack gap={8} textAlign="center" maxW="900px" mx="auto">
                        <Heading as="h2" size="3xl" fontFamily="heading" color="brand.gray">
                            {t('about.title')}
                        </Heading>
                        <Text fontSize="2xl" color="brand.teal" fontWeight="semibold">
                            {t('about.subtitle')}
                        </Text>
                        <Text fontSize="lg" color="gray.600" lineHeight="tall">
                            {t('about.description')}
                        </Text>
                        <Box>
                            <Button
                                as={Link}
                                href="/quem-somos/proposito"
                                size="lg"
                                colorScheme="teal"
                                bg="brand.teal"
                                _hover={{ bg: 'brand.gray' }}
                            >
                                {t('about.cta')}
                            </Button>
                        </Box>
                    </Stack>
                </Container>
            </AnimatedSection>

            {/* Services Grid */}
            <Box bg="background.light" py={20}>
                <Container maxW="7xl">
                    <AnimatedSection>
                        <Heading
                            as="h2"
                            size="2xl"
                            fontFamily="heading"
                            textAlign="center"
                            mb={12}
                            color="brand.gray"
                        >
                            {tNav('whatWeDo')}
                        </Heading>
                    </AnimatedSection>

                    <SimpleGrid columns={{ base: 1, md: 2, lg: 4 }} gap={8}>
                        {services.map((service, idx) => (
                            <AnimatedSection key={idx} delay={idx * 0.1}>
                                <Card.Root
                                    height="100%"
                                    _hover={{ transform: 'translateY(-8px)', shadow: 'xl' }}
                                    transition="all 0.3s"
                                    cursor="pointer"
                                    as={Link}
                                    href={service.link}
                                >
                                    <Card.Body gap={4}>
                                        <Box
                                            p={4}
                                            borderRadius="full"
                                            bg={`${service.color}20`}
                                            width="fit-content"
                                        >
                                            <Icon as={service.icon} boxSize={8} color={service.color} />
                                        </Box>
                                        <Heading as="h3" size="lg" fontFamily="heading">
                                            {service.title}
                                        </Heading>
                                        <Text color="gray.600">{service.description}</Text>
                                    </Card.Body>
                                </Card.Root>
                            </AnimatedSection>
                        ))}
                    </SimpleGrid>
                </Container>
            </Box>

            {/* Parallax Section */}
            <ParallaxSection
                bgImage="https://images.unsplash.com/photo-1504328345606-18bbc8c9d7d1?w=1920&q=80"
                minHeight="600px"
            >
                <Container maxW="7xl" height="600px" display="flex" alignItems="center">
                    <AnimatedSection>
                        <Stack gap={6} maxW="800px" color="white">
                            <Heading as="h2" size="3xl" fontFamily="heading">
                                Compromisso com a Sustentabilidade
                            </Heading>
                            <Text fontSize="xl" lineHeight="tall">
                                Nossa visão vai além da extração mineral. Investimos em tecnologias limpas,
                                recuperação ambiental e desenvolvimento das comunidades onde atuamos.
                            </Text>
                            <Box>
                                <Button
                                    as={Link}
                                    href="/quem-somos/compromissos"
                                    size="lg"
                                    variant="outline"
                                    color="white"
                                    borderColor="white"
                                    _hover={{ bg: 'whiteAlpha.200' }}
                                >
                                    Conheça nossos compromissos
                                </Button>
                            </Box>
                        </Stack>
                    </AnimatedSection>
                </Container>
            </ParallaxSection>

            {/* Locations Section */}
            <Container maxW="7xl" py={20}>
                <AnimatedSection>
                    <Stack gap={8} textAlign="center" maxW="900px" mx="auto">
                        <Heading as="h2" size="2xl" fontFamily="heading" color="brand.gray">
                            {tNav('whereWeAre')}
                        </Heading>
                        <Text fontSize="lg" color="gray.600">
                            Nossas operações estão estrategicamente localizadas em algumas das principais
                            regiões mineradoras do Brasil, no coração do Pará.
                        </Text>
                        <SimpleGrid columns={{ base: 1, md: 3 }} gap={8} mt={8}>
                            <Card.Root>
                                <Card.Body textAlign="center" gap={3}>
                                    <Heading as="h3" size="md" fontFamily="heading" color="brand.teal">
                                        Parauapebas
                                    </Heading>
                                    <Text color="gray.600">Centro de operações principal</Text>
                                </Card.Body>
                            </Card.Root>
                            <Card.Root>
                                <Card.Body textAlign="center" gap={3}>
                                    <Heading as="h3" size="md" fontFamily="heading" color="brand.teal">
                                        Canaã dos Carajás
                                    </Heading>
                                    <Text color="gray.600">Expansão e novas fronteiras</Text>
                                </Card.Body>
                            </Card.Root>
                            <Card.Root>
                                <Card.Body textAlign="center" gap={3}>
                                    <Heading as="h3" size="md" fontFamily="heading" color="brand.teal">
                                        Eldorado dos Carajás
                                    </Heading>
                                    <Text color="gray.600">Desenvolvimento regional</Text>
                                </Card.Body>
                            </Card.Root>
                        </SimpleGrid>
                        <Box>
                            <Button
                                as={Link}
                                href="/onde-estamos"
                                size="lg"
                                variant="outline"
                                colorScheme="teal"
                            >
                                Ver todas as localizações
                            </Button>
                        </Box>
                    </Stack>
                </AnimatedSection>
            </Container>

            <Footer />
        </>
    );
}
