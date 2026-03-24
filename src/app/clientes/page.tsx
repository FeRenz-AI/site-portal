import { portfolioClients } from "@/lib/content";
import { StarsBackground } from "@/components/ui/stars-background";

export default function ClientesPage() {
  return (
    <div className="flex flex-col w-full pb-32">
       {/* Hero Section */}
       <StarsBackground className="relative w-full h-[60vh] flex flex-col justify-center items-center pt-24 px-6 bg-background border-b border-border">
        <div className="relative z-10 max-w-7xl mx-auto text-center">
          <span className="font-light text-sm uppercase tracking-[0.2em] mb-6 block" style={{ color: 'var(--color-brand-amarelo)' }}>
            NOSSO PORTFÓLIO
          </span>
          <h1 className="text-5xl md:text-[6rem] font-bold mb-12 leading-[0.95] tracking-tighter text-balance mx-auto">
            Mãos que<br/>sustentam gigantes.
          </h1>
          <p className="text-xl md:text-2xl font-light text-muted-foreground leading-relaxed max-w-3xl mx-auto text-center">
            Ao longo de mais de 50 anos, tivemos o privilégio de construir as bases e 
            os legados das marcas mais influentes do país. Grandes nomes que confiam 
            na nossa visão estratégica e execução de excelência.
          </p>
        </div>
      </StarsBackground>

      {/* Grid of Clients */}
      <section className="px-6 py-20 bg-card border-y border-border">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
            {portfolioClients.map((client) => (
                <div key={client.id} className="aspect-square bg-background border border-border flex items-center justify-center p-8 rounded-[2rem] hover:border-primary transition-all duration-300 group">
                    {client.logo_url ? (
                        <img 
                            src={client.logo_url} 
                            alt={client.name} 
                            className="w-full h-auto max-h-[140px] md:max-h-[180px] object-contain grayscale opacity-60 group-hover:grayscale-0 group-hover:opacity-100 transition-all duration-300 brightness-0 invert" 
                        />
                    ) : (
                        <span className="text-lg font-bold text-muted-foreground group-hover:text-primary transition-colors text-center">{client.name}</span>
                    )}
                </div>
            ))}
        </div>
      </section>

      {/* Case Section Tagline */}
      <section className="py-32 px-6 text-center">
         <h3 className="text-2xl font-bold italic text-muted-foreground opacity-50 mb-4 tracking-tighter max-w-xl mx-auto">
            "Não buscamos apenas clientes. Buscamos parceiros de jornada."
         </h3>
         <div className="w-16 h-px bg-primary mx-auto opacity-50" />
      </section>
    </div>
  );
}

