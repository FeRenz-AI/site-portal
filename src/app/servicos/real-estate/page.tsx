import Link from "next/link";
import { bus } from "@/lib/content";
import { MoveLeft, CheckCircle2 } from "lucide-react";
import { StarsBackground } from "@/components/ui/stars-background";

export default function RealEstatePage() {
  const bu = bus.find(b => b.icon === 're')!;

  const specificServices = [
    "Planejamento 360º para Lançamentos Imobiliários",
    "Naming e Identidade Visual para Empreendimentos",
    "Estratégia de Performance e Geração de Leads",
    "Materiais para Stand de Vendas e Sinalização",
    "Campanhas Digitais Multi-plataforma",
    "Gestão da Marca Institucional para Incorporadoras"
  ];

  return (
    <div className="flex flex-col w-full pb-32 bg-background">
      <StarsBackground className="relative pt-40 pb-20 px-6 border-b border-border">
        <div className="relative z-10 max-w-4xl mx-auto">
          <Link href="/servicos" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-12 text-xs uppercase font-bold tracking-widest">
            <MoveLeft className="w-4 h-4" /> Voltar para Serviços
          </Link>
          <span className="font-light text-sm uppercase tracking-[0.2em] mb-6 block" style={{ color: 'var(--color-brand-laranja)' }}>
            {bu.tagline}
          </span>
          <h1 className="text-5xl md:text-[6rem] font-bold mb-8 leading-[0.95] tracking-tighter">
            {bu.title}
          </h1>
          <p className="text-muted-foreground text-xl leading-relaxed mb-8">
            Vivemos na era da conveniência e da informação infinita. O mercado imobiliário não compra mais apenas anúncios, ele busca <strong className="text-foreground">redução de risco e previsibilidade de vendas</strong>.
          </p>
          <p className="text-muted-foreground text-lg leading-relaxed mb-16">
            Na Portal Real Estate, orquestramos toda a jornada de decisão do consumidor, unindo a força da marca (segurança) ao encantamento do produto (desejo) com foco em métricas de dono: VGV, VSO e CAC.
          </p>

          <div className="flex flex-col gap-6 mb-16">
            <h3 className="font-bold text-2xl mb-2 text-foreground">A Nossa Jornada</h3>
            {[
              { t: '1. Estratégia e Nascimento: Sprint de Inteligência', d: 'Foco em Branding e Conceito. Realizamos Raio-X contextual do terreno, concorrência e público para definir o posicionamento e Naming do empreendimento.' },
              { t: '2. Lançamento e Tração: Motor de Performance', d: 'Orquestração de mídia para gerar demanda e otimizar CPL/CPV. Gestão integral do PDV, sinalização e estratégias de Meetings focados em conversão.' },
              { t: '3. Venda e Sustentação: Acelerador de Resultados', d: 'Inteligência de CRM, gestão de Funil e campanhas de aceleração de estoque paralizado. Treinamento tático da linha de frente.' }
            ].map((item, i) => (
              <div key={i} className="flex gap-4 items-start p-6 rounded-2xl border border-border bg-card/50">
                <CheckCircle2 className="w-6 h-6 shrink-0 mt-1" style={{ color: 'var(--color-brand-laranja)' }} />
                <div>
                  <h4 className="font-bold text-lg mb-2 text-foreground">{item.t}</h4>
                  <p className="text-muted-foreground leading-relaxed text-sm">{item.d}</p>
                </div>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-16">
            <div className="p-8 rounded-[2rem] border border-border bg-card">
              <h4 className="font-bold text-xl mb-4" style={{ color: 'var(--color-brand-laranja)' }}>Real Estate Lab</h4>
              <p className="text-muted-foreground text-sm">Nosso centro de inteligência interno. Encontros frequentes para analisar cases, pesquisas e antecipar as grandes tendências de moradia.</p>
            </div>
            <div className="p-8 rounded-[2rem] border border-border bg-card">
              <h4 className="font-bold text-xl mb-4" style={{ color: 'var(--color-brand-laranja)' }}>Expedição VGV</h4>
              <p className="text-muted-foreground text-sm">Nós vamos para o chão do estande: análise in loco da jornada do cliente, auditoria de PDV e escuta ativa de corretores.</p>
            </div>
          </div>

          <Link href="/contato" className="btn inline-flex font-bold uppercase tracking-widest text-sm hover:opacity-80 transition-opacity border-border border px-8 py-4 rounded-full mt-4" style={{ backgroundColor: 'var(--color-brand-laranja)', color: '#000' }}>
            Aumente a performance do seu lançamento
          </Link>
        </div>
      </StarsBackground>

      <div className="w-full aspect-[21/9] md:aspect-[32/9] overflow-hidden grayscale opacity-30 pointer-events-none">
        <img src={bu.imageUrl} className="w-full h-full object-cover" alt="" />
      </div>
    </div>
  );
}

