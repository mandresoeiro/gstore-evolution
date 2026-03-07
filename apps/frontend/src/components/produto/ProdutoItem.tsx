'use client'
import { Produto } from '@gstore/core'
import { IconShoppingCartPlus } from '@tabler/icons-react'
import Image from 'next/image'
import Link from 'next/link'
import NotaReview from '../shared/NotaReview'

export interface ProdutoItemProps {
    produto: Produto
}

export default function ProdutoItem(props: ProdutoItemProps) {
    const { produto } = props
    return (
        <Link
            href={`/produto/${produto.id}`}
            className="flex flex-col bg-zinc-900 border border-zinc-800 rounded-xl relative max-w-[350px] overflow-hidden hover:border-primary/50 transition-all duration-300 group"
        >
            {/* Nota de Review - Centralizada com as novas cores */}
            <div className="absolute flex justify-end top-2.5 right-2.5 z-10">
                <NotaReview nota={produto.nota} />
            </div>

            {/* Container da Imagem com efeito de Zoom no Hover */}
            <div className="h-48 w-full relative bg-gradient-to-b from-zinc-800/50 to-transparent">
                <Image
                    src={produto.imagem}
                    alt={produto.nome}
                    className="object-contain p-4 group-hover:scale-110 transition-transform duration-500"
                    fill
                />
            </div>

            {/* Informações do Produto */}
            <div className="flex-1 flex flex-col p-5 gap-3 border-t border-zinc-800">
                <span className="text-lg font-bold text-foreground leading-tight">
                    {produto.nome}
                </span>

                <span className="text-xs font-medium text-primary bg-primary-low self-start px-2 py-0.5 rounded-md border border-primary/20">
                    {produto.especificacoes.destaque}
                </span>

                <div className="flex-1"></div>

                {/* Preços - Usando sua cor Primária (Verde Neon) */}
                <div className="flex flex-col">
                    <span className="text-xs text-zinc-500 line-through">
                        de R$ {produto.precoBase.toLocaleString('pt-BR')}
                    </span>
                    <span className="text-2xl font-black text-primary">
                        R$ {produto.precoPromocional.toLocaleString('pt-BR')}
                    </span>
                </div>

                {/* Botão de Compra Estilizado */}
                <button
                    className="
                        flex justify-center items-center h-10 gap-2
                        bg-primary text-background font-bold rounded-lg
                        hover:bg-primary-dark active:scale-95 transition-all
                    "
                    onClick={(e: any) => {
                        e.preventDefault()
                        console.log('Adicionar ao carrinho')
                    }}
                >
                    <IconShoppingCartPlus size={20} />
                    <span>Adicionar</span>
                </button>
            </div>
        </Link>
    )
}
