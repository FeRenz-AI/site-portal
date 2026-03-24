"use client";

import { footer } from "@/lib/content";
import { Mail, Phone, MapPin, ArrowRight } from "lucide-react";
import { StarsBackground } from "@/components/ui/stars-background";
import { WhatsAppIcon } from "@/components/FloatingWhatsApp";

export default function ContatoPage() {
  return (
    <div className="flex flex-col w-full min-h-[90vh] bg-background">
      <StarsBackground className="relative pt-40 pb-32 px-6 border-b border-border">
        <div className="relative z-10 max-w-7xl mx-auto w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-start">
            
            {/* Left side: Info */}
            <div>
              <span className="font-light text-sm uppercase tracking-[0.2em] mb-6 block" style={{ color: 'var(--color-brand-amarelo)' }}>
                VAMOS CONVERSAR?
              </span>
              <h1 className="text-5xl md:text-[6rem] font-bold mb-12 leading-[0.95] tracking-tighter">
                O seu próximo<br/>capítulo começa aqui.
              </h1>
              <p className="text-xl text-muted-foreground leading-relaxed mb-16 max-w-lg">
                Seja para um lançamento imobiliário, um projeto de endomarketing ou uma estratégia 360º de varejo, 
                nosso time está pronto para impulsionar seus resultados.
              </p>

              <div className="space-y-10">
                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 rounded-full bg-card border border-border flex items-center justify-center text-primary flex-shrink-0">
                    <Mail size={20} />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest block mb-1">E-mail</span>
                    <a href={`mailto:${footer.contact.email}`} className="text-2xl font-bold hover:text-primary transition-colors">
                      {footer.contact.email}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 rounded-full bg-card border border-border flex items-center justify-center text-primary flex-shrink-0">
                    <Phone size={20} />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest block mb-1">Telefone</span>
                    <a href={`tel:${footer.contact.phones[0]}`} className="text-2xl font-bold hover:text-primary transition-colors">
                      {footer.contact.phones[0]}
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-6">
                  <div className="w-12 h-12 rounded-full bg-card border border-border flex items-center justify-center text-primary flex-shrink-0">
                    <MapPin size={20} />
                  </div>
                  <div>
                    <span className="text-xs font-bold text-muted-foreground uppercase tracking-widest block mb-1">Localização</span>
                    <p className="text-xl font-medium text-foreground/80">
                      Campinas, SP<br/>
                      Brasil
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right side: Form Mockup */}
            <div className="bg-card border border-border rounded-[3rem] p-10 md:p-16 shadow-2xl relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-primary/10 blur-[80px]" />
               <h3 className="text-2xl font-bold mb-8">Envie uma mensagem</h3>
               
               <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest opacity-50">Nome Completo</label>
                    <input type="text" className="w-full bg-background border border-border rounded-xl px-4 py-4 focus:border-primary outline-none transition-colors" placeholder="Seu nome aqui..." />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest opacity-50">E-mail Corporativo</label>
                    <input type="email" className="w-full bg-background border border-border rounded-xl px-4 py-4 focus:border-primary outline-none transition-colors" placeholder="seu@email.com.br" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest opacity-50">Assunto / BU de interesse</label>
                    <select className="w-full bg-background border border-border rounded-xl px-4 py-4 focus:border-primary outline-none transition-colors appearance-none">
                      <option>Selecione uma opção</option>
                      <option>Trade & Retail</option>
                      <option>People & Culture</option>
                      <option>Health & Wellness</option>
                      <option>Real Estate</option>
                      <option>Outros</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-xs font-bold uppercase tracking-widest opacity-50">Mensagem</label>
                    <textarea rows={4} className="w-full bg-background border border-border rounded-xl px-4 py-4 focus:border-primary outline-none transition-colors resize-none" placeholder="Como podemos ajudar?" />
                  </div>
                  
                  <button type="submit" className="w-full btn btn-primary btn--lg justify-center gap-4 mt-8">
                    Enviar Mensagem <ArrowRight size={20} />
                  </button>
               </form>

               {/* Separator / WhatsApp CTA */}
               <div className="mt-8 pt-8 border-t border-border flex flex-col items-center text-center">
                 <span className="text-sm text-muted-foreground mb-4 font-bold uppercase tracking-widest opacity-50 block">Resposta Rápida</span>
                 <a 
                   href="https://wa.me/550000000000" // Numero real a ser preenchido
                   target="_blank" 
                   rel="noopener noreferrer" 
                   className="w-full flex items-center justify-center gap-3 py-4 rounded-xl text-white font-bold text-lg transition-transform hover:-translate-y-1 shadow-2xl"
                   style={{ background: '#25D366' }}
                 >
                   <WhatsAppIcon className="w-6 h-6" /> Falar no WhatsApp
                 </a>
               </div>
            </div>

           </div>
        </div>
      </StarsBackground>
    </div>
  );
}

