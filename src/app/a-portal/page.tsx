import { about, bigNumbers, ecosystem } from "@/lib/content";
import { Clock, Users, Star, UserCheck } from "lucide-react";
import { StarsBackground } from "@/components/ui/stars-background";

const bnColors = [
  'var(--color-brand-rosa)',
  'var(--color-brand-verde)',
  'var(--color-brand-laranja)',
  'var(--color-brand-azul)'
];

const getLucideIcon = (iconName: string, color: string) => {
  const props = { className: "w-8 h-8", style: { color } };
  switch (iconName) {
    case "clock": return <Clock {...props} />;
    case "users": return <Users {...props} />;
    case "star": return <Star {...props} />;
    case "user-check": return <UserCheck {...props} />;
    default: return <Star {...props} />;
  }
};

export default function APortalPage() {
  return (
    <div className="flex flex-col w-full bg-background overflow-x-hidden">
      
      {/* Hero Section with Stars Background */}
      <StarsBackground className="relative w-full h-[70vh] flex flex-col items-center justify-center pt-24 px-6 border-b border-border text-center">
        <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col items-center">
          <span className="font-light text-sm uppercase tracking-[0.2em] mb-6 block" style={{ color: "var(--color-brand-verde)" }}>
            NOSSA HISTÓRIA
          </span>
          <h1 className="text-5xl md:text-[6rem] font-bold leading-[0.95] tracking-tighter mb-12 max-w-4xl text-balance">
            Tradição que<br/>pensa o amanhã.
          </h1>
          <div className="max-w-4xl mx-auto flex flex-col gap-6">
            <p className="text-xl md:text-2xl text-muted-foreground leading-relaxed">
              Com mais de 50 anos de mercado, a Portal se consolidou como um ecossistema de inteligência criativa,
              formada por especialistas em diversos setores da economia. Nosso negócio não é apenas fazer publicidade, 
              mas entender profundamente o ciclo de cada cliente para construir legados sólidos.
            </p>
          </div>
        </div>
      </StarsBackground>

      {/* Stats */}
      <section className="py-24 px-6 bg-background relative">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 w-full">
            {bigNumbers.map((num, idx) => {
              const color = "var(--color-brand-laranja)";
              return (
                <div key={idx} className="flex flex-col items-center gap-3 text-center group">
                  <div className="flex items-center justify-center mb-2 transition-all duration-300 group-hover:scale-110">
                    {getLucideIcon(num.icon, color)}
                  </div>
                  <div>
                    <h3 className="text-3xl md:text-4xl font-bold mb-2 text-foreground">{num.value}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{num.label}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Ecosystem Block - The 4 Portal Companies */}
      <section className="py-24 md:py-32 px-6 bg-card border-y border-border relative overflow-hidden">
        {/* Subtle background word decoration */}
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[10rem] md:text-[18rem] font-bold text-muted opacity-[0.05] shadow-sm select-none pointer-events-none z-0 tracking-tighter w-full text-center">
          ECOSSISTEMA
        </div>
        
        <div className="max-w-7xl mx-auto relative z-10 flex flex-col items-center text-center">
          <span className="font-light text-xs uppercase tracking-[0.2em] mb-4 block" style={{ color: 'var(--color-brand-azul)' }}>
            NOSSAS EMPRESAS
          </span>
          <h2 className="text-4xl md:text-5xl font-bold tracking-tight mb-16 text-balance max-w-3xl">
            Uma estrutura modular para abraçar toda necessidade do seu negócio.
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 w-full text-left">
            {ecosystem.map((company, idx) => {
              let color = 'var(--color-border)';
              if (company.name.includes("Live")) color = '#F92B45'; // vermelho
              else if (company.name.includes("Grou")) color = '#1C41F2'; // azul royal
              else if (company.name.includes("Linq")) color = '#10B981'; // verde (emerald)
              else if (company.name.includes("Beat")) color = '#F97316'; // laranja (orange)

              return (
                <div key={company.name} className="flex flex-col items-center text-center h-full bg-background rounded-[2rem] p-8 border transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl" style={{ borderColor: `${color}80` }}>
                  <div className="h-16 flex items-center justify-center mb-6 w-full">
                    <img 
                      src={company.logoUrl} 
                      alt={company.name} 
                      className="h-full w-auto max-w-[120px] object-contain transition-transform hover:scale-105" 
                    />
                  </div>
                  <p className="text-muted-foreground text-sm leading-relaxed flex-1">
                    {company.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* TRATO - Cultura Block */}
      <section className="py-32 px-6 bg-background">
        <div className="max-w-7xl mx-auto flex flex-col items-center text-center">
          <span className="font-light text-xs uppercase tracking-[0.2em] mb-4 block" style={{ color: 'var(--color-brand-roxo)' }}>
            NOSSA CULTURA
          </span>
          <h2 className="text-4xl font-bold tracking-tight mb-24 max-w-3xl">
             O trato diário da nossa cultura.
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8 w-full text-left">
            {/* T - Time */}
            <div className="flex flex-col">
               <div className="text-[10rem] md:text-[14rem] font-bold leading-none mb-8 text-foreground mix-blend-screen text-center md:text-left transition-transform hover:scale-105">
                 t
               </div>
               <h4 className="font-bold text-xl mb-4 text-foreground text-center md:text-left">time</h4>
               <p className="text-muted-foreground text-sm mb-6 flex-1 text-center md:text-left">
                 Ninguém faz nada sozinho. Nosso espírito é colaborativo e nosso time é o que faz a diferença.
               </p>
               <div className="w-16 h-1 rounded-full mx-auto md:ml-0" style={{ background: 'var(--color-brand-roxo)' }} />
            </div>

            {/* R - Reconhecimento */}
            <div className="flex flex-col">
               <div className="text-[10rem] md:text-[14rem] font-bold leading-none mb-8 text-foreground mix-blend-screen text-center md:text-left transition-transform hover:scale-105">
                 r
               </div>
               <h4 className="font-bold text-xl mb-4 text-foreground text-center md:text-left">reconhecimento</h4>
               <p className="text-muted-foreground text-sm mb-6 flex-1 text-center md:text-left">
                 Nenhum esforço é em vão. Nenhum elogio também. Reconhecer e ser reconhecido devem fazer parte do dia-a-dia.
               </p>
               <div className="w-16 h-1 rounded-full mx-auto md:ml-0" style={{ background: 'var(--color-brand-verde)' }} />
            </div>

            {/* A - Autonomia */}
            <div className="flex flex-col">
               <div className="text-[10rem] md:text-[14rem] font-bold leading-none mb-8 text-foreground mix-blend-screen text-center md:text-left transition-transform hover:scale-105">
                 a
               </div>
               <h4 className="font-bold text-xl mb-4 text-foreground text-center md:text-left">autonomia</h4>
               <p className="text-muted-foreground text-sm mb-6 flex-1 text-center md:text-left">
                 A gestão é feita pelo contexto e não pelo controle. Se é bom para o cliente e sustentável para a Portal, faça.
               </p>
               <div className="w-16 h-1 rounded-full mx-auto md:ml-0" style={{ background: 'var(--color-brand-amarelo)' }} />
            </div>

            {/* T - Transformação */}
            <div className="flex flex-col">
               <div className="text-[10rem] md:text-[14rem] font-bold leading-none mb-8 text-foreground mix-blend-screen text-center md:text-left transition-transform hover:scale-105">
                 t
               </div>
               <h4 className="font-bold text-xl mb-4 text-foreground text-center md:text-left">transformação</h4>
               <p className="text-muted-foreground text-sm mb-6 flex-1 text-center md:text-left">
                 A única constante no nosso negócio é a mudança. Errar não é um problema se você consertar rápido e tirar aprendizado disso.
               </p>
               <div className="w-16 h-1 rounded-full mx-auto md:ml-0" style={{ background: 'var(--color-brand-laranja)' }} />
            </div>

            {/* O - Operação */}
            <div className="flex flex-col">
               <div className="text-[10rem] md:text-[14rem] font-bold leading-none mb-8 text-foreground mix-blend-screen text-center md:text-left transition-transform hover:scale-105">
                 o
               </div>
               <h4 className="font-bold text-xl mb-4 text-foreground text-center md:text-left">operação</h4>
               <p className="text-muted-foreground text-sm mb-6 flex-1 text-center md:text-left">
                 Agilidade e rentabilidade. Premissas para o nosso modelo de negócio. Processos pensados para ajudar tomadas de decisões.
               </p>
               <div className="w-16 h-1 rounded-full mx-auto md:ml-0" style={{ background: 'var(--color-brand-azul)' }} />
            </div>

          </div>
        </div>
      </section>
    </div>
  );
}

