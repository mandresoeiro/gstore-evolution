import type { Metadata } from 'next'
import './globals.css'
import { Montserrat } from 'next/font/google'

const font = Montserrat({
    subsets: ['latin'],
    weight: ['300', '400', '600', '700', '800'], // Adicionei pesos para ter hierarquia visual
})

export const metadata: Metadata = {
    title: 'gstore-evolution | Marcio Soeiro Edition',
    description: 'Onde o Design encontra a Tecnologia',
}

export default function RootLayout({
    children,
}: Readonly<{
    children: React.ReactNode
}>) {
    return (
        <html lang="pt-BR" className="antialiased">
            <body className={`
                ${font.className}
                bg-background
                text-foreground
                min-h-screen
                selection:bg-primary selection:text-background
            `}>
                {children}
            </body>
        </html>
    )
}
