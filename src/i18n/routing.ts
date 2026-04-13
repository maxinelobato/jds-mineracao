import { defineRouting } from 'next-intl/routing';
import { createNavigation } from 'next-intl/navigation';

export const routing = defineRouting({
    locales: ['pt-BR', 'en'],
    defaultLocale: 'pt-BR',
    pathnames: {
        '/': '/',
        '/quem-somos': {
            'pt-BR': '/quem-somos',
            'en': '/about-us'
        },
        '/o-que-fazemos': {
            'pt-BR': '/o-que-fazemos',
            'en': '/what-we-do'
        },
        '/onde-estamos': {
            'pt-BR': '/onde-estamos',
            'en': '/where-we-are'
        },
        '/investidores': {
            'pt-BR': '/investidores',
            'en': '/investors'
        },
        '/fornecedores': {
            'pt-BR': '/fornecedores',
            'en': '/suppliers'
        },
    }
});

export const { Link, redirect, usePathname, useRouter } =
    createNavigation(routing);
