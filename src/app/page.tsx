import { hero, about, bigNumbers, bus, portfolioClients, mockedTestimonials } from "@/lib/content";
import { supabase } from "@/lib/supabase";
import Marquee from "react-fast-marquee";
import Link from "next/link";
import { Clock, Users, Star, UserCheck, ArrowDown } from "lucide-react";
import { StarsBackground } from "@/components/ui/stars-background";

export const revalidate = 3600;

// Helper: BU to Color token
const getBUColor = (iconCode: string) => {
  if (iconCode === 'hw') return 'var(--color-brand-verde)';
  if (iconCode === 'pc') return 'var(--color-brand-roxo)';
  if (iconCode === 'tr') return 'var(--color-brand-azul)';
  if (iconCode === 're') return 'var(--color-brand-laranja)';
  return 'var(--color-primary)';
};

// Map each big number to a different brand color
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

const BUIcon = ({ type, className }: { type: string, className?: string }) => {
  if (type === "tr") return (
    <svg className={className} style={{fill: getBUColor(type)}} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 38.58 38.58"><path d="M31.61,0H0v5.69h27.69c.44,0,.66.53.35.84L.01,34.55l4.02,4.02,28.02-28.02c.31-.31.84-.09.84.35v27.69h5.69V6.97c0-3.85-3.12-6.97-6.97-6.97"/></svg>
  );
  if (type === "pc") return (
    <svg className={className} style={{fill: getBUColor(type)}} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 46.45 46.45"><path d="M5.69,29.04H0V7.21C0,3.24,3.24,0,7.21,0h21.83v5.69H7.21c-.84,0-1.52.68-1.52,1.52v21.83Z"/><path d="M39.23,46.45h-21.83v-5.69h21.83c.84,0,1.52-.68,1.52-1.52v-21.83h5.69v21.83c0,3.98-3.23,7.21-7.21,7.21"/></svg>
  );
  if (type === "hw") return (
    <svg className={className} style={{fill: getBUColor(type)}} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 58.05 58.05"><path d="M31.87,50.03v-18.16h18.16c.44,0,.66.53.35.84l-17.67,17.67c-.31.31-.84.09-.84-.35M7.67,25.34L25.34,7.67c.31-.31.84-.09.84.35v18.16H8.02c-.44,0-.66-.53-.35-.84M57.67,29.19c-.76-1.83-2.53-3.01-4.51-3.01h-21.3V4.88c0-1.98-1.18-3.75-3.01-4.51-1.83-.76-3.92-.34-5.31,1.06L1.43,23.54C.03,24.94-.38,27.03.37,28.86c.76,1.83,2.53,3.01,4.5,3.01h21.3v21.3c0,1.98,1.18,3.75,3.01,4.51.61.25,1.24.37,1.87.37,1.27,0,2.51-.5,3.44-1.43l22.11-22.11c1.4-1.4,1.82-3.49,1.06-5.31"/></svg>
  );
  if (type === "re") return (
    <svg className={className} style={{fill: getBUColor(type)}} xmlns="http://www.w3.org/2000/svg" viewBox="0 0 53.08 47.88"><path d="M26.54,5.69c-.27,0-.92.07-1.32.76L5.9,39.91c-.4.69-.13,1.29,0,1.52.13.23.52.76,1.32.76h38.64c.79,0,1.19-.53,1.32-.76s.4-.84,0-1.52L27.86,6.45c-.4-.69-1.05-.76-1.32-.76M45.86,47.88H7.22c-2.61,0-4.94-1.35-6.24-3.6-1.3-2.26-1.3-4.95,0-7.21L20.3,3.6c1.3-2.26,3.64-3.6,6.24-3.6s4.94,1.35,6.24,3.6l19.32,33.46c1.3,2.26,1.3,4.95,0,7.21-1.3,2.26-3.64,3.6-6.24,3.6"/></svg>
  );
  return null;
};

export default async function Home() {
  let clients: any[] = portfolioClients;
  let testimonials: any[] = [];

  try {
    const { data: tData, error: tErr } = await supabase.from("testimonials").select("*, clients(name, logo_url)").eq("is_featured", true).order("order_index", { ascending: true }).limit(4);
    if (!tErr && tData?.length > 0) testimonials = tData;
  } catch (err) {
    console.error("Supabase fetch error:", err);
  }

  // Fallback to Mocks if DB is empty
  if (testimonials.length === 0) testimonials = mockedTestimonials;

  return (
    <div className="flex flex-col w-full relative z-10 overflow-x-hidden">
      
      {/* 5.1 HERO */}
      <StarsBackground className="relative w-full h-[88vh] flex items-center justify-center text-center px-6 overflow-hidden bg-background">
        <div className="relative z-10 max-w-4xl mx-auto flex flex-col items-center">
          
          <div className="flex items-center justify-center gap-6 mb-10">
            <BUIcon type="hw" className="w-5 h-5 opacity-90 hover:scale-110 hover:opacity-100 transition-all cursor-pointer" />
            <BUIcon type="re" className="w-5 h-5 opacity-90 hover:scale-110 hover:opacity-100 transition-all cursor-pointer" />
            <BUIcon type="tr" className="w-5 h-5 opacity-90 hover:scale-110 hover:opacity-100 transition-all cursor-pointer" />
            <BUIcon type="pc" className="w-5 h-5 opacity-90 hover:scale-110 hover:opacity-100 transition-all cursor-pointer" />
          </div>

          <span className="text-primary font-light text-sm uppercase tracking-[0.2em] mb-6 block">
            {hero.subheadline}
          </span>
          <h1 className="text-5xl md:text-[5.5rem] leading-[1] md:leading-[0.95] font-bold tracking-tighter mb-10 text-balance text-foreground">
            {hero.headline}
          </h1>
          <Link href={hero.ctaHref} className="btn btn-primary btn--lg">
            {hero.ctaLabel}
          </Link>
        </div>
        
        {/* Visual Division Indicator */}
        <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce flex flex-col items-center text-muted-foreground opacity-50">
          <span className="text-xs font-bold tracking-widest uppercase mb-2">Desça</span>
          <ArrowDown size={20} />
        </div>
        
        {/* Soft gradient division to next section */}
        <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-card to-transparent z-10" />
      </StarsBackground>

      {/* 5.2 SOBRE A PORTAL */}
      <section className="py-24 md:py-32 px-6 flex items-center bg-card border-b border-border relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-[15rem] md:text-[25rem] font-bold text-muted opacity-[0.10] select-none pointer-events-none z-0 tracking-tighter">
          {about.backgroundWord}
        </div>
        
        <div className="max-w-7xl mx-auto w-full grid grid-cols-1 md:grid-cols-2 gap-16 relative z-10 items-center">
          <div>
            <span className="font-light text-xs uppercase tracking-widest mb-4 block" style={{ color: "var(--color-brand-rosa)" }}>
              {about.sectionTag}
            </span>
            <h2 className="text-4xl md:text-5xl font-bold mb-8 leading-[1.1] text-balance">
              {about.headline}
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              {about.body}
            </p>
            <div className="flex flex-wrap gap-2">
              {about.tags.map((tag, idx) => {
                const color = "var(--color-brand-rosa)";
                return (
                  <span key={tag} className="badge text-[0.6rem] font-light py-1.5 px-3 border rounded-full uppercase tracking-wider" style={{background: `${color}11`, color: color, borderColor: color}}>
                    {tag}
                  </span>
                );
              })}
            </div>
          </div>
          
          <div className="aspect-video w-full rounded-[2rem] overflow-hidden shadow-2xl border border-border bg-muted">
            {about.videoUrl ? (
              <iframe 
                src={about.videoUrl} 
                className="w-full h-full object-cover" 
                allowFullScreen 
                title="Conheça a Portal"
              />
            ) : (
              <div className="w-full h-full flex items-center justify-center text-muted-foreground">Vídeo Indisponível</div>
            )}
          </div>
        </div>
      </section>

      {/* 5.3 BIG NUMBERS */}
      <section className="py-24 px-6 bg-background">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
            {bigNumbers.map((num, idx) => {
              const color = "var(--color-brand-laranja)";
              return (
                <div key={idx} className="flex flex-col items-center gap-3 text-center">
                  <div className="flex items-center justify-center mb-2">
                    {getLucideIcon(num.icon, color)}
                  </div>
                  <h3 className="text-3xl md:text-4xl font-bold text-foreground">
                    {num.value}
                  </h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">
                    {num.label}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5.4 VERTICAIS (BUSINESS UNITS) */}
      <section className="py-24 md:py-32 px-6 bg-card border-y border-border relative">
        <div className="absolute top-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-border to-transparent" />
        <div className="max-w-7xl mx-auto flex flex-col items-center">
          <span className="font-light text-xs uppercase tracking-widest mb-4 block text-center" style={{ color: "var(--color-brand-verde)" }}>
            NOSSAS VERTICAIS
          </span>
          <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center text-balance md:leading-[1.1]">
            Não é apenas falar sobre. É dominar.<br/>Tanto que temos uma Business Unit para cada especialidade.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
            {[...bus].sort((a,b) => a.title.localeCompare(b.title)).map((bu, i) => {
              const buColor = getBUColor(bu.icon);
              return (
                <div key={i} className="card relative overflow-hidden flex flex-col h-full bg-background transition-transform duration-300 hover:-translate-y-1 hover:shadow-2xl rounded-[2rem]" style={{ border: `1px solid ${buColor}33`, boxShadow: `0 8px 32px ${buColor}10` }}>
                  {/* Subtle top border reflection */}
                  <div className="absolute top-0 left-0 w-full h-[2px]" style={{background: `linear-gradient(90deg, transparent, ${buColor}, transparent)`}} />
                  
                  <div className="p-8 flex flex-col flex-1 relative z-10">
                    <div className="mb-8 flex items-center justify-start">
                      <BUIcon type={bu.icon} className="w-10 h-10" />
                    </div>
                    <h3 className="text-xl font-bold mb-4" style={{color: buColor}}>{bu.title}</h3>
                    <p className="text-sm text-foreground/80 mb-8 flex-1 leading-relaxed">
                      {bu.description}
                    </p>
                    
                    <div className="flex flex-col gap-4 mt-auto">
                      <div className="flex gap-2">
                        <span className="badge text-[0.6rem] font-light py-1.5 px-3 border rounded-full uppercase tracking-wider" style={{background: `${buColor}11`, color: buColor, borderColor: buColor}}>
                          {bu.tags[0]}
                        </span>
                      </div>
                      <Link href={bu.href} className="text-sm font-bold opacity-80 hover:opacity-100 transition-opacity flex items-center gap-2 mt-4" style={{color: buColor}}>
                        Saiba mais <span className="text-lg leading-none">&rarr;</span>
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5.5 CLIENTES (MARQUEE) */}
      {clients.length > 0 && (
        <section className="py-16 bg-background border-b border-border overflow-hidden relative">
          <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-background to-transparent z-10 pointer-events-none" />
          <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-background to-transparent z-10 pointer-events-none" />
          <div className="mb-8 px-6 text-center">
            <span className="text-[var(--color-brand-amarelo)] font-light text-xs uppercase tracking-widest block">
              QUEM CONFIA NA GENTE
            </span>
          </div>
          <Marquee speed={40} gradient={false} className="w-full flex items-center">
            {clients.map(client => (
              <div key={client.id} className="mx-12 opacity-50 hover:opacity-100 transition-all duration-300">
                {/* As empresas pediram mockup, então vamos usar as URls diretas */}
                {client.logo_url && !client.logo_url.endsWith('/') ? (
                  <img src={client.logo_url} alt={client.name} className="h-24 md:h-36 w-auto object-contain brightness-0 invert" />
                ) : null}
                <span className="font-bold text-2xl text-foreground" style={{display: client.logo_url && !client.logo_url.endsWith('/') ? 'none' : 'block'}}>{client.name}</span>
              </div>
            ))}
          </Marquee>
        </section>
      )}

      {/* 5.6 DEPOIMENTOS */}
      {testimonials.length > 0 && (
        <section className="py-24 md:py-32 px-6 bg-card border-b border-border">
          <div className="max-w-7xl mx-auto flex flex-col items-center">
            <span className="font-light text-xs uppercase tracking-widest mb-4 block text-center" style={{ color: "var(--color-brand-azul)" }}>
              O QUE ELES DIZEM
            </span>
            <h2 className="text-3xl md:text-5xl font-bold mb-16 text-center text-balance md:leading-[1.1]">
              Mais do que clientes, parceiros de jornada.<br/>Construindo legados lado a lado.
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 w-full mt-4">
              {testimonials.map(t => (
                <div key={t.id} className="card p-8 flex flex-col bg-background relative overflow-hidden rounded-[2rem]">
                  <div className="absolute -top-4 -left-2 text-[6rem] text-border/40 font-serif leading-none select-none z-0">"</div>
                  
                  <div className="relative z-10 flex flex-col h-full">
                    {t.clients?.logo_url ? (
                       <img src={t.clients.logo_url} alt={t.client_name} className="h-16 md:h-20 w-auto object-contain mb-8 filter brightness-0 invert opacity-100" />
                    ) : (
                       <span className="font-bold text-lg text-muted-foreground mb-8 block">{t.client_name}</span>
                    )}
                    <p className="text-foreground/90 text-[0.938rem] mb-8 flex-1 leading-relaxed">
                      {t.quote}
                    </p>
                    <div className="flex items-center gap-4 mt-auto">
                      {t.author_avatar_url ? (
                        <img src={t.author_avatar_url} alt={t.author_name} className="w-10 h-10 rounded-full object-cover bg-card border border-border" />
                      ) : (
                        <div className="w-10 h-10 rounded-full bg-border flex items-center justify-center font-bold text-muted-foreground text-xs uppercase">
                          {t.author_name.substring(0, 2)}
                        </div>
                      )}
                      <div className="flex flex-col">
                        <span className="font-bold text-sm text-foreground">{t.author_name}</span>
                        <span className="text-xs text-[var(--color-brand-azul)]">{t.author_role}</span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

    </div>
  );
}

