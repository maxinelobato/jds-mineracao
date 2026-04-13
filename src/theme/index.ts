import { createSystem, defaultConfig, defineConfig } from "@chakra-ui/react"

const customConfig = defineConfig({
    theme: {
        tokens: {
            fonts: {
                heading: { value: "'Playfair Display', serif" },
                body: { value: "'Inter', sans-serif" },
            },
            colors: {
                brand: {
                    gray: { value: "#585A5A" },
                    teal: { value: "#1E655D" },
                    white: { value: "#FFFFFF" },
                    darkGray: { value: "#2D2D2D" },
                    lightGray: { value: "#F5F5F5" },
                },
            },
        },
        semanticTokens: {
            colors: {
                primary: {
                    DEFAULT: { value: "{colors.brand.teal}" },
                    contrast: { value: "{colors.brand.white}" },
                },
                secondary: {
                    DEFAULT: { value: "{colors.brand.gray}" },
                    contrast: { value: "{colors.brand.white}" },
                },
                background: {
                    DEFAULT: { value: "{colors.brand.white}" },
                    dark: { value: "{colors.brand.darkGray}" },
                    light: { value: "{colors.brand.lightGray}" },
                },
            },
        },
    },
})

export const system = createSystem(defaultConfig, customConfig)
