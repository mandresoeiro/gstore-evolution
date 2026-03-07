'use client'
import ProdutoItem from '@/components/produto/ProdutoItem'
import useProdutos from '@/data/hooks/useProdutos'

export default function Inicio() {
    const { produtos } = useProdutos()

    return (
        /* Adicionei py-10 para desgrudar do topo e footer */
        /* m-auto e container garantem que o site não fique "esticado" em telas ultra-wide */
        <main className="container m-auto py-10 px-4 antialiased">

            {/* Título opcional para dar contexto visual */}
            <div className="flex flex-col mb-10">
                <h1 className="text-3xl font-black uppercase tracking-tighter">
                    Nossos <span className="text-primary">Produtos</span>
                </h1>
                <div className="h-1 w-20 bg-primary rounded-full"></div>
            </div>

            {/* Grid Responsivo: 1 coluna no celular, 2 no tablet, 4 no desktop */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {produtos.map((produto) => (
                    <ProdutoItem key={produto.id} produto={produto} />
                ))}
            </div>
        </main>
    )
}
