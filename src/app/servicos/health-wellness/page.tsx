import Link from "next/link";
import { bus } from "@/lib/content";
import { MoveLeft, CheckCircle2 } from "lucide-react";
import { StarsBackground } from "@/components/ui/stars-background";

export default function HealthWellnessPage() {
  const bu = bus.find(b => b.icon === 'hw')!;

  const specificServices = [
    "Branding e Posicionamento para Marcas de Saúde",
    "Campanhas de Conscientização e Prevenção",
    "Comunicação Consultiva para Clínicas e Hospitais",
    "UX/UI para Aplicativos e Plataformas de Bem-estar",
    "Estratégia de Marketing para Indústria Farmacêutica",
    "Gestão de Crise e Reputação em Saúde"
  ];

  return (
    <div className="flex flex-col w-full pb-32 bg-background">
      <StarsBackground className="relative pt-40 pb-20 px-6 border-b border-border">
        <div className="relative z-10 max-w-4xl mx-auto">
          <Link href="/servicos" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-12 text-xs uppercase font-bold tracking-widest">
            <MoveLeft className="w-4 h-4" /> Voltar para Serviços
          </Link>
          <span className="font-light text-sm uppercase tracking-[0.2em] mb-6 block" style={{ color: 'var(--color-brand-verde)' }}>
            {bu.tagline}
          </span>
          <h1 className="text-5xl md:text-[6rem] font-bold mb-8 leading-[0.95] tracking-tighter">
            {bu.title}
          </h1>
          <p className="text-muted-foreground text-xl leading-relaxed mb-8">
            Temos um foco total e absoluto no mercado de healthcare. Nossa missão não é apenas fazer "campanhas criativas", mas ser o grande <strong className="text-foreground">orquestrador de canais</strong> desse ecossistema.
          </p>
          <p className="text-muted-foreground text-lg leading-relaxed mb-16 font-light">
            Ser orquestrador é saber qual problema temos que resolver e qual alavanca utilizar em um mercado pautado por extrema técnica e dinâmica específica.
          </p>

          <div className="flex flex-col gap-8 mb-16 p-8 md:p-12 rounded-[2.5rem] bg-card border border-border">
            <div className="mb-6">
              <span className="font-light text-xs uppercase tracking-[0.2em] mb-4 block" style={{ color: 'var(--color-brand-verde)' }}>Plataforma BEM 2.0</span>
              <h3 className="font-bold text-3xl mb-4 text-foreground">Conectando marcas à comunidade wellness</h3>
              <p className="text-muted-foreground">Posicionamo-nos como referência em comportamento. Nossa plataforma atua em 3 camadas de profundidade:</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="flex flex-col gap-3">
                <span className="text-4xl font-black mix-blend-screen opacity-50" style={{ color: 'var(--color-brand-verde)' }}>01</span>
                <h4 className="font-bold text-lg text-foreground">Escuta Estruturada</h4>
                <p className="text-sm text-muted-foreground">Captamos insights contínuos, testamos produtos e descobrimos dores e necessidades não atendidas do público alvo.</p>
              </div>
              <div className="flex flex-col gap-3">
                <span className="text-4xl font-black mix-blend-screen opacity-50" style={{ color: 'var(--color-brand-verde)' }}>02</span>
                <h4 className="font-bold text-lg text-foreground">Conexão Especializada</h4>
                <p className="text-sm text-muted-foreground">Através de curadoria exclusiva, promovemos encontros fechados, networking de alto nível e conexão de interesses puros do segmento.</p>
              </div>
              <div className="flex flex-col gap-3">
                <span className="text-4xl font-black mix-blend-screen opacity-50" style={{ color: 'var(--color-brand-verde)' }}>03</span>
                <h4 className="font-bold text-lg text-foreground">Reputação e Inteligência</h4>
                <p className="text-sm text-muted-foreground">Utilizamos nossa inteligência proprietária para gerar reputação verdadeira, plantar o futuro e alavancar o desejo latente da sua marca.</p>
              </div>
            </div>
          </div>

          <Link href="/contato" className="btn inline-flex font-bold uppercase tracking-widest text-sm hover:opacity-80 transition-opacity border-border border px-8 py-4 rounded-full mt-4" style={{ backgroundColor: 'var(--color-brand-verde)', color: '#000' }}>
            Marque uma consultoria em Saúde
          </Link>
        </div>
      </StarsBackground>

      <div className="w-full aspect-[21/9] md:aspect-[32/9] overflow-hidden grayscale opacity-30 pointer-events-none">
        <img src={bu.imageUrl} className="w-full h-full object-cover" alt="" />
      </div>
    </div>
  );
}

