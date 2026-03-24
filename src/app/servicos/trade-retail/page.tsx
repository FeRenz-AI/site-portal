import Link from "next/link";
import { bus } from "@/lib/content";
import { MoveLeft, CheckCircle2 } from "lucide-react";
import { StarsBackground } from "@/components/ui/stars-background";

export default function TradeRetailPage() {
  const bu = bus.find(b => b.icon === 'tr')!;

  const specificServices = [
    "Planejamento de Trade Marketing",
    "Estratégias para PDV (Ponto de Venda)",
    "Campanhas de Incentivo de Vendas",
    "Promoções e Ativações de Varejo",
    "Monitoramento e Inteligência de Mercado",
    "Design de Embalagens e Expositores"
  ];

  return (
    <div className="flex flex-col w-full pb-32 bg-background">
      <StarsBackground className="relative pt-40 pb-20 px-6 border-b border-border">
        <div className="relative z-10 max-w-4xl mx-auto">
          <Link href="/servicos" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-12 text-xs uppercase font-bold tracking-widest">
            <MoveLeft className="w-4 h-4" /> Voltar para Serviços
          </Link>
          <span className="font-light text-sm uppercase tracking-[0.2em] mb-6 block" style={{ color: 'var(--color-brand-azul)' }}>
            {bu.tagline}
          </span>
          <h1 className="text-5xl md:text-[6rem] font-bold mb-8 leading-[0.95] tracking-tighter">
            {bu.title}
          </h1>
          <p className="text-muted-foreground text-xl leading-relaxed mb-8">
            Em um cenário fluido e veloz, ser especialista importa. Nossa missão no <strong className="text-foreground">Trade & Retail</strong> é proporcionar agilidade no tático com extrema profundidade no humano, absorvendo o impacto da competição intensa de PDV.
          </p>

          <div className="py-8">
            <h3 className="text-2xl font-bold mb-8 text-foreground">A Metodologia dos 3 C's</h3>
            
            <div className="flex flex-col gap-6 border-l-2 pl-6 md:pl-10" style={{ borderColor: 'var(--color-brand-azul)' }}>
              <div>
                <span className="font-light text-[0.65rem] uppercase tracking-[0.2em] block mb-2" style={{ color: 'var(--color-brand-azul)' }}>PASSO 1</span>
                <h4 className="text-xl font-bold text-foreground mb-2">Construir Percepção e Autoridade</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">Focamos em mercados altamente resilientes com aproximação consultiva, provando resultados através de execução robusta das marcas Core.</p>
              </div>
              <div>
                <span className="font-light text-[0.65rem] uppercase tracking-[0.2em] block mb-2" style={{ color: 'var(--color-brand-azul)' }}>PASSO 2</span>
                <h4 className="text-xl font-bold text-foreground mb-2">Consertar Gargalos Visuais e Estratégicos</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">Implementamos times e fluxos emergenciais e usamos Inteligência Artificial para ganho de escala (visual e texto) sem perder a personalização do Community Management.</p>
              </div>
              <div>
                <span className="font-light text-[0.65rem] uppercase tracking-[0.2em] block mb-2" style={{ color: 'var(--color-brand-azul)' }}>PASSO 3</span>
                <h4 className="text-xl font-bold text-foreground mb-2">Cuidar Através de Pessoas e Processos</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">Frameworks replicáveis, padronização exigente de entregáveis e capacitação técnica dedicada via Portal Academy. Fazer o básico de forma impecável.</p>
              </div>
            </div>
          </div>

          <Link href="/contato" className="btn inline-flex font-bold uppercase tracking-widest text-sm hover:opacity-80 transition-opacity border-border border px-8 py-4 rounded-full mt-10" style={{ backgroundColor: 'var(--color-brand-azul)', color: '#000' }}>
            Solicite um orçamento especializado
          </Link>
        </div>
      </StarsBackground>

      {/* Visual background element */}
      <div className="w-full aspect-[21/9] md:aspect-[32/9] overflow-hidden grayscale opacity-30 pointer-events-none">
        <img src={bu.imageUrl} className="w-full h-full object-cover" alt="" />
      </div>
    </div>
  );
}

