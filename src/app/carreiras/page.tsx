import { StarsBackground } from "@/components/ui/stars-background";
import Link from "next/link";
import { ArrowRight, Users, Sparkles, Building, Briefcase } from "lucide-react";
import { bus } from "@/lib/content";

export default function CarreirasPage() {
  return (
    <div className="flex flex-col w-full min-h-screen bg-background">
      {/* Hero */}
      <StarsBackground className="relative pt-40 pb-32 px-6 border-b border-border text-center">
        <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
          <span className="font-light text-sm uppercase tracking-[0.2em] mb-6 block" style={{ color: "var(--color-brand-amarelo)" }}>
            TRABALHE CONOSCO
          </span>
          <h1 className="text-5xl md:text-[6rem] font-bold mb-8 leading-[0.95] tracking-tighter text-balance">
            Você é o nosso<br />próximo legado.
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed mb-12 max-w-2xl text-balance">
            A Portal é mais do que uma agência. Somos um hub de inteligência, dados e criatividade onde 
            talentosos especialistas transformam desafios de grandes marcas em resultados e crescimento.
          </p>
          <Link href="/carreiras/cadastro" className="btn btn-primary btn--lg w-fit">
            Quero me candidatar <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </StarsBackground>

      {/* Modelos de Trabalho */}
      <section className="py-24 md:py-32 px-6 bg-card border-b border-border">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <div>
              <span className="font-light text-xs uppercase tracking-widest mb-4 block text-primary">NOSSOS MODELOS</span>
              <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-[1.1]">
                Um ecossistema híbrido, flexível e inteligente.
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed mb-8">
                Valorizamos a excelência e a profundidade onde quer que você esteja. Desenhamos modelos de atuação flexíveis para extrair o melhor da nossa cultura criativa, mantendo a rentabilidade e a qualidade de vida.
              </p>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="bg-background border border-border rounded-[2rem] p-8">
                <Building className="w-10 h-10 mb-6 text-primary" />
                <h3 className="font-bold text-xl mb-3">Time Fixo</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Trilha de carreira estruturada, imersão total na cultura Portal e no negócio dos nossos clientes. Para quem quer construir a longo prazo.
                </p>
              </div>
              <div className="bg-background border border-border rounded-[2rem] p-8">
                <Sparkles className="w-10 h-10 mb-6" style={{ color: "var(--color-brand-rosa)" }} />
                <h3 className="font-bold text-xl mb-3">Rede Freelancer</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  Para especialistas sêniores com autonomia total. Participe de projetos sob demanda no nosso modelo "Squad Ágil" operando remotamente.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Times Especialistas BUs */}
      <section className="py-24 md:py-32 px-6 bg-background">
        <div className="max-w-7xl mx-auto text-center">
          <span className="font-light text-xs uppercase tracking-widest mb-4 block" style={{ color: "var(--color-brand-verde)" }}>NOSSAS VERTICAIS</span>
          <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-[1.1]">
            Onde mora a sua especialidade?
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-16">
            Procuramos profissionais que compreendam comportamentos e negócios em setores altamentes complexos. Em qual das nossas BUs seu talento se encaixa melhor?
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
            {bus.map((bu, idx) => {
              const colors = ['var(--color-brand-azul)', 'var(--color-brand-roxo)', 'var(--color-brand-verde)', 'var(--color-brand-laranja)'];
              const color = colors[idx % colors.length];
              return (
                <div key={bu.title} className="bg-card border border-border rounded-3xl p-8 hover:-translate-y-2 transition-transform duration-300 flex flex-col items-start group">
                  <div className="flex-1">
                    <Briefcase className="w-8 h-8 mb-6" style={{ color }} />
                    <h3 className="font-bold text-2xl tracking-tighter mb-4 text-foreground">{bu.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{bu.description}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Footer CTA */}
      <section className="py-32 px-6 bg-card border-t border-border">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-8 tracking-tighter">Pronto para dar o próximo passo?</h2>
          <p className="text-xl text-muted-foreground mb-12">Adicione seu perfil no nosso banco de talentos. Queremos te conhecer.</p>
          <Link href="/carreiras/cadastro" className="btn btn-primary btn--lg w-fit mx-auto">
            Quero me candidatar <ArrowRight className="ml-2 w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  );
}
