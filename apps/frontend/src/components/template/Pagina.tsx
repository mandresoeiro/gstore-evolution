import Cabecalho from './Cabecalho'
import Rodape from './Rodape'

export interface PaginaProps {
    className?: string
    children: any
    semCabecalho?: boolean
    semRodape?: boolean
    semContainer?: boolean
    semPadding?: boolean
}

export default function Pagina(props: PaginaProps) {
    return (
        <div className="flex flex-col min-h-screen bg-background text-foreground">
            <div
                className="
                    flex-1 flex flex-col w-full
                    bg-no-repeat bg-cover bg-center
                "
                style={{
                    /* Mantive a imagem, mas adicionei uma camada de overlay escura */
                    /* Se não quiser imagem, pode apagar a linha abaixo */
                    backgroundImage: 'url("/background.png")',
                    backgroundAttachment: 'fixed' // Efeito Parallax suave ao rolar
                }}
            >
                {/* Camada de Gradiente Sutil para dar profundidade ao Carbon */}
                <div className="flex-1 flex flex-col bg-gradient-to-b from-background/70 via-background/95 to-background">

                    {props.semCabecalho ? null : <Cabecalho />}

                    <main
                        className={`
                            flex-1 flex flex-col mx-auto w-full
                            ${props.className ?? ''}
                            ${props.semContainer ? '' : 'container'}
                            ${props.semPadding ? '' : 'py-10 px-4'}
                        `}
                    >
                        {props.children}
                    </main>

                    {props.semRodape ? null : <Rodape />}
                </div>
            </div>
        </div>
    )
}
