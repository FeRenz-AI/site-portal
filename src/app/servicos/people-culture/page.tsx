import Link from "next/link";
import { bus } from "@/lib/content";
import { MoveLeft, CheckCircle2 } from "lucide-react";
import { StarsBackground } from "@/components/ui/stars-background";

export default function PeopleCulturePage() {
  const bu = bus.find(b => b.icon === 'pc')!;

  const specificServices = [
    "Estratégia de Endomarketing e Comunicação Interna",
    "Digital Branding para Employer Branding",
    "Diagnóstico e Fortalecimento de Cultura Organizacional",
    "Design de Onboarding e Experiência do Colaborador",
    "Ações de Incentivo e Premiações Estratégicas",
    "Conteúdos e Materiais para Engajamento Interno",
    "Consultoria de Diversidade, Inclusão e D&I",
    "Compliance e Comunicação de ESG"
  ];

  return (
    <div className="flex flex-col w-full pb-32 bg-background">
      <StarsBackground className="relative pt-40 pb-20 px-6 border-b border-border">
        <div className="relative z-10 max-w-4xl mx-auto">
          <Link href="/servicos" className="inline-flex items-center gap-2 text-muted-foreground hover:text-foreground transition-colors mb-12 text-xs uppercase font-bold tracking-widest">
            <MoveLeft className="w-4 h-4" /> Voltar para Serviços
          </Link>
          <span className="font-light text-sm uppercase tracking-[0.2em] mb-6 block" style={{ color: 'var(--color-brand-roxo)' }}>
            {bu.tagline}
          </span>
          <h1 className="text-5xl md:text-[6rem] font-bold mb-8 leading-[0.95] tracking-tighter">
            {bu.title}
          </h1>
          <p className="text-muted-foreground text-xl leading-relaxed mb-8">
            O hub onde a Portal se transforma de agência tradicional para uma operação de <strong className="text-foreground">consultoria profunda e estratégica</strong>. Trabalhamos orientados a projetos que impactam de dentro para fora.
          </p>
          <p className="text-muted-foreground text-lg leading-relaxed mb-16 font-light">
            Nós acreditamos que menos executores de demanda significam mais especialistas resolvendo problemas estruturais reais das marcas: ajudando na marca empregadora e nas narrativas de liderança.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-8 mb-16">
            {[
              { t: 'Cultura & Liderança', d: 'Desenvolvimento de rituais institucionais e alinhamento de narrativas para transformar líderes em porta-vozes da marca.' },
              { t: 'Comunicação Interna', d: 'Estratégias de ponta a ponta para engajar, instruir e alinhar todo o time aos propósitos do seu negócio.' },
              { t: 'Marca Empregadora', d: 'Employer Branding magnético: transformamos a sua empresa no lugar onde os melhores talentos desejam estar.' },
              { t: 'Projetos Produtizados', d: 'Diagnósticos precisos, escopos muito bem definidos e entregáveis que não dependem apenas de grandes contratos de fee mensal.' }
            ].map((item, i) => (
              <div key={i} className="flex flex-col gap-3 p-8 border border-border rounded-[2rem] bg-card hover:border-[var(--color-brand-roxo)] transition-colors">
                <CheckCircle2 className="w-8 h-8 mb-2" style={{ color: 'var(--color-brand-roxo)' }} />
                <h4 className="font-bold text-xl text-foreground">{item.t}</h4>
                <p className="text-sm text-muted-foreground leading-relaxed">{item.d}</p>
              </div>
            ))}
          </div>

          <Link href="/contato" className="btn inline-flex font-bold uppercase tracking-widest text-sm hover:opacity-80 transition-opacity border-border border px-8 py-4 rounded-full mt-4" style={{ backgroundColor: 'var(--color-brand-roxo)', color: '#000' }}>
            Fale com nossos especialistas em Cultura
          </Link>
        </div>
      </StarsBackground>

      <div className="w-full aspect-[21/9] md:aspect-[32/9] overflow-hidden grayscale opacity-30 pointer-events-none">
        <img src={bu.imageUrl} className="w-full h-full object-cover" alt="" />
      </div>
    </div>
  );
}

