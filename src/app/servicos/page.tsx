import Link from "next/link";
import { bus } from "@/lib/content";
import { MoveRight } from "lucide-react";
import { StarsBackground } from "@/components/ui/stars-background";

// Helper para pegar a cor da BU
const getBUColor = (iconCode: string) => {
  if (iconCode === 'hw') return 'var(--color-brand-verde)';
  if (iconCode === 'pc') return 'var(--color-brand-roxo)';
  if (iconCode === 'tr') return 'var(--color-brand-azul)';
  if (iconCode === 're') return 'var(--color-brand-laranja)';
  return 'var(--color-brand-amarelo)';
};

export default function ServicosPage() {
  const sortedBus = [...bus].sort((a,b) => a.title.localeCompare(b.title));

  return (
    <div className="flex flex-col w-full min-h-screen bg-background pb-32">
      {/* Header / Intro */}
      <StarsBackground className="relative w-full h-[60vh] flex items-center justify-center pt-24 px-6 bg-background border-b border-border">
        <div className="relative z-10 max-w-7xl mx-auto text-center flex flex-col items-center">
          <span className="font-light text-sm uppercase tracking-[0.2em] mb-6 block" style={{ color: 'var(--color-brand-amarelo)' }}>
            ESPECIALIDADES
          </span>
          <h1 className="text-5xl md:text-[6rem] font-bold mb-12 leading-[0.95] tracking-tighter text-balance">
            Tradição em entender.<br/>Especialistas em entregar.
          </h1>
          <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto leading-relaxed font-light">
            Combinamos a solidez de 50 anos com a agilidade de hubs especializados. 
            Conheça as nossas Business Units.
          </p>
        </div>
      </StarsBackground>

      {/* Services List - AKQA Minimalist Text List Style */}
      <section className="px-6 py-24 bg-background">
        <div className="max-w-7xl mx-auto flex flex-col">
          {sortedBus.map((bu, idx) => {
            const buColor = getBUColor(bu.icon);
            return (
              <Link 
                key={bu.title} 
                href={bu.href} 
                className="group relative flex flex-col md:flex-row md:items-center justify-between py-16 border-b border-border transition-all duration-500 hover:px-8"
                style={{ borderColor: 'var(--border)' }}
              >
                {/* Background Hover Effect */}
                <div className="absolute inset-0 bg-background opacity-0 transition-opacity duration-500 group-hover:opacity-5 pointer-events-none" style={{ backgroundColor: buColor }} />
                
                <div className="relative z-10">
                  <span className="font-light text-xs md:text-sm uppercase tracking-[0.3em] mb-4 block transition-colors duration-300 group-hover:opacity-100 opacity-60" style={{ color: buColor }}>
                    {bu.tagline || "BUSINESS UNIT"}
                  </span>
                  
                  {/* Fixed bug: replaced gradient with direct color applied on hover using a generic group hover and CSS var inheritance */}
                  <h2 className="text-4xl sm:text-6xl md:text-[6rem] font-bold tracking-tighter transition-all duration-500 mb-6 md:mb-0 text-foreground">
                    <span className="transition-colors duration-500 group-hover:text-transparent group-hover:![color:var(--hover-color)]" style={{'--hover-color': buColor} as React.CSSProperties}>
                      {bu.title}
                    </span>
                  </h2>

                  <div className="flex flex-wrap gap-3 md:hidden mt-6">
                    {bu.tags.map(tag => (
                      <span key={tag} className="badge text-[0.6rem] font-light py-1 px-3 border border-border rounded-full uppercase tracking-wider text-muted-foreground transition-all" style={{background: `${buColor}11`, color: buColor, borderColor: buColor}}>
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="relative z-10 flex flex-col items-start md:items-end gap-6 mt-8 md:mt-0">
                  <div className="hidden md:flex flex-wrap gap-2 justify-end max-w-sm">
                    {bu.tags.map(tag => (
                      <span key={tag} className="badge text-[0.6rem] font-light py-1.5 px-3 border rounded-full uppercase tracking-wider transition-colors" style={{background: `${buColor}15`, color: buColor, borderColor: `${buColor}40`}}>
                        {tag}
                      </span>
                    ))}
                  </div>
                  
                  <div className="flex items-center gap-4 font-bold uppercase tracking-widest text-sm opacity-50 transition-all duration-300 group-hover:opacity-100 group-hover:gap-6" style={{ color: buColor }}>
                    Ver hub <MoveRight className="w-6 h-6" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Final CTA */}
      <section className="mt-32 px-6 text-center max-w-4xl mx-auto flex flex-col items-center">
        <h3 className="text-3xl md:text-5xl font-bold mb-8 leading-[1.1] text-balance">
          Pronto para levar sua marca ao próximo nível?
        </h3>
        <Link href="/contato" className="btn inline-flex font-bold uppercase tracking-widest text-sm hover:opacity-80 transition-opacity border-border border px-8 py-4 rounded-full mt-4" style={{ backgroundColor: 'var(--color-brand-amarelo)', color: '#000' }}>
          Agende uma conversa consultiva
        </Link>
      </section>
    </div>
  );
}

