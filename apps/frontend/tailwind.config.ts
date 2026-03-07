import type { Config } from 'tailwindcss'

const config: Config = {
    content: [
        './src/pages/**/*.{js,ts,jsx,tsx,mdx}',
        './src/components/**/*.{js,ts,jsx,tsx,mdx}',
        './src/app/**/*.{js,ts,jsx,tsx,mdx}',
    ],
    theme: {
        extend: {
            colors: {
                // Fundo Profundo (Mais moderno que o preto puro)
                background: '#0A0A0B',
                foreground: '#F5F5F7',

                // Cores de Destaque "Gamer Premium"
                primary: {
                    DEFAULT: '#00F0FF', // Cyan Elétrico (Chama atenção)
                    dark: '#00B8CC',
                    low: 'rgba(0, 240, 255, 0.1)', // Para fundos suaves
                },

                // Cores de Suporte Estilizadas
                zinc: {
                    900: '#121214', // Para Cards e Containers
                    800: '#1C1C1F', // Para Bordas e inputs
                },

                // Toque de cor para alertas ou botões secundários
                accent: '#FF0055', // Rosa Choque (Contraste perfeito com Cyan)
            },
            backgroundImage: {
                'gradient-radial': 'radial-gradient(var(--tw-gradient-stops))',
                'gradient-conic': 'conic-gradient(from 180deg at 50% 50%, var(--tw-gradient-stops))',
            },
        },
    },
    plugins: [],
}
export default config
