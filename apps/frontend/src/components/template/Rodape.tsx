import {
    IconBrandFacebook,
    IconBrandInstagram,
    IconBrandLinkedin,
    IconBrandWhatsapp,
    IconBrandYoutube,
} from '@tabler/icons-react'
import Logo from '../shared/Logo'

export default function Rodape() {
    return (
        <footer className="flex flex-col bg-zinc-950/60 text-zinc-400 mt-20 border-t border-zinc-800">
            {/* Linha de detalhe Neon (Igual à do cabeçalho para criar unidade visual) */}
            <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-primary/30 to-transparent"></div>

            <div className="container flex flex-col py-12 gap-10 px-4">
                <div className="flex flex-col md:flex-row items-center md:items-start justify-between text-center md:text-left gap-10 md:gap-0">

                    {/* Seção da Logo e Missão */}
                    <div className="flex flex-col items-center md:items-start gap-4">
                        <Logo />
                        <p className="text-sm max-w-[250px] leading-relaxed">
                            A melhor experiência para gamers entusiastas. Tecnologia de ponta com curadoria de especialistas.
                        </p>
                    </div>

                    {/* Links de Navegação - Usando Hover Primary */}
                    <div className="flex flex-col gap-2">
                        <span className="text-lg font-bold text-zinc-200 pb-2">Sobre</span>
                        <span className="text-sm hover:text-primary cursor-pointer transition-colors">Nossa História</span>
                        <span className="text-sm hover:text-primary cursor-pointer transition-colors">Política de Privacidade</span>
                        <span className="text-sm hover:text-primary cursor-pointer transition-colors">Termos de Uso</span>
                    </div>

                    {/* Contato */}
                    <div className="flex flex-col gap-2">
                        <span className="text-lg font-bold text-zinc-200 pb-2">Contato</span>
                        <span className="text-sm hover:text-zinc-100 transition-colors">suporte@gam3r.store</span>
                        <div className="text-sm flex items-center gap-2 justify-center md:justify-start group cursor-pointer">
                            <IconBrandWhatsapp size={20} className="text-primary group-hover:scale-110 transition-transform" />
                            <span className="group-hover:text-primary transition-colors">WhatsApp</span>
                        </div>
                    </div>
                </div>

                {/* Linha Divisora Interna Sutil */}
                <div className="h-px bg-zinc-800/50 w-full"></div>

                <div className="flex flex-col md:flex-row items-center gap-6 justify-between">
                    {/* Redes Sociais com Hover Neon */}
                    <div className="flex gap-4">
                        <IconBrandYoutube size={28} stroke={1.5} className="hover:text-primary transition-colors cursor-pointer" />
                        <IconBrandInstagram size={28} stroke={1.5} className="hover:text-primary transition-colors cursor-pointer" />
                        <IconBrandFacebook size={28} stroke={1.5} className="hover:text-primary transition-colors cursor-pointer" />
                        <IconBrandLinkedin size={28} stroke={1.5} className="hover:text-primary transition-colors cursor-pointer" />
                    </div>

                    {/* Copyright e Assinatura */}
                    <div className="flex flex-col md:flex-row items-center gap-1.5 text-xs text-zinc-500 font-medium">
                        <div className="flex gap-1.5 items-center">
                            <span>Desenvolvido com</span>
                            <span className="text-primary animate-pulse">❤️</span>
                            <span>por Marcio Soeiro em {new Date().getFullYear()}</span>
                        </div>
                        <span className="hidden md:inline-block opacity-30">|</span>
                        <span className="uppercase tracking-widest">Todos os direitos reservados</span>
                    </div>
                </div>
            </div>
        </footer>
    )
}
