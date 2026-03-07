import Logo from '../shared/Logo'
import IconeCarrinho from '../shared/IconeCarrinho'
import Link from 'next/link'

export default function Cabecalho() {
    return (
        /* Substituímos o gradiente roxo por um fundo sólido escuro com desfoque */
        <header className="
            flex flex-col h-20
            bg-background/80 backdrop-blur-md
            sticky top-0 z-50
            border-b border-zinc-800
        ">
            <div className="flex-1 container flex flex-col justify-center px-4">
                <div className="flex justify-between items-center">
                    {/* A Logo agora respira em um fundo limpo */}
                    <Logo />

                    {/* Carrinho com efeito de hover suave */}
                    <Link href="/carrinho" className="
                        hover:scale-110 transition-transform duration-300
                        relative p-2 rounded-full hover:bg-zinc-800
                    ">
                        <IconeCarrinho qtdeItens={0} />
                    </Link>
                </div>
            </div>

            {/* Linha de detalhe Neon (Apenas um brilho sutil na base) */}
            <div className="h-[1px] w-full bg-gradient-to-r from-transparent via-primary/50 to-transparent"></div>
        </header>
    )
}
