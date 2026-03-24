"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import { StarsBackground } from "@/components/ui/stars-background";
import { ArrowLeft, ArrowRight, UploadCloud, CheckCircle2 } from "lucide-react";
import Link from "next/link";

export default function CadastroCurriculoPage() {
  const [formData, setFormData] = useState({
    tipo: "",
    nome: "",
    email: "",
    telefone: "",
    linkedin: "",
    cargo: "",
    portfolio: "",
    curriculo_url: ""
  });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.tipo) {
      setErrorMsg("Por favor, selecione o modelo de trabalho (Fixo ou Freelancer).");
      return;
    }

    setLoading(true);
    setErrorMsg("");

    try {
      const table = formData.tipo === "Freelancer" ? "candidaturas_freelancer" : "candidaturas_fixo";
      const { error } = await supabase.from(table).insert([
        {
          nome: formData.nome,
          email: formData.email,
          telefone: formData.telefone,
          linkedin: formData.linkedin,
          cargo: formData.cargo,
          portfolio: formData.portfolio,
          curriculo_url: formData.curriculo_url
        }
      ]);

      if (error) throw error;
      setSuccess(true);
    } catch (err: any) {
      setErrorMsg(err.message || "Ocorreu um erro ao enviar sua candidatura. Tente novamente.");
    } finally {
      setLoading(false);
    }
  };

  if (success) {
    return (
      <div className="flex flex-col w-full min-h-screen bg-background items-center justify-center p-6 text-center">
        <StarsBackground className="fixed inset-0" />
        <div className="relative z-10 max-w-lg bg-card border border-border rounded-[2rem] p-12 flex flex-col items-center shadow-2xl">
          <CheckCircle2 className="w-16 h-16 text-primary mb-6" />
          <h2 className="text-3xl font-bold mb-4">Candidatura Enviada!</h2>
          <p className="text-muted-foreground mb-8">
            Seu perfil entrou no nosso banco de talentos. Se houver fit com as nossas oportunidades atuais, entraremos em contato.
          </p>
          <Link href="/" className="btn btn-primary w-full justify-center">
            Voltar para a Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col w-full min-h-screen bg-background">
      <StarsBackground className="relative pt-32 pb-24 px-6 border-b border-border">
        <div className="relative z-10 max-w-3xl mx-auto w-full">
          <Link href="/carreiras" className="inline-flex items-center text-sm font-bold text-muted-foreground hover:text-foreground transition-colors mb-10 group">
            <ArrowLeft className="w-4 h-4 mr-2 transition-transform group-hover:-translate-x-1" /> Voltar para Carreiras
          </Link>

          <span className="font-light text-sm uppercase tracking-[0.2em] mb-4 block" style={{ color: 'var(--color-brand-amarelo)' }}>
            TALENTOS PORTAL
          </span>
          <h1 className="text-5xl md:text-6xl font-bold mb-6 leading-tight tracking-tighter">
            Trabalhe Conosco.
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed mb-12">
            Preencha os dados abaixo com atenção. Essa é a primeira etapa para fazer parte do nosso time.
          </p>

          <div className="bg-card border border-border rounded-[2rem] p-8 md:p-12 shadow-2xl">
            {errorMsg && (
              <div className="w-full bg-red-500/10 border border-red-500/50 text-red-500 rounded-xl p-4 mb-8 text-sm font-medium">
                {errorMsg}
              </div>
            )}
            
            <form onSubmit={handleSubmit} className="space-y-8">
              
              {/* Tipo de Vaga */}
              <div className="space-y-3">
                <label className="text-xs font-bold uppercase tracking-widest text-primary">Modelo de Trabalho <span className="text-red-500">*</span></label>
                <div className="grid grid-cols-2 gap-4">
                  <label className={`border rounded-xl p-4 cursor-pointer transition-all flex items-center justify-center text-sm font-bold ${formData.tipo === 'Fixo' ? 'border-primary bg-primary/10 text-primary' : 'border-border bg-background hover:border-foreground/30 text-muted-foreground'}`}>
                    <input type="radio" name="tipo" value="Fixo" checked={formData.tipo === 'Fixo'} onChange={handleChange} className="hidden" />
                    Sou Time Fixo (CLT/PJ Integrado)
                  </label>
                  <label className={`border rounded-xl p-4 cursor-pointer transition-all flex items-center justify-center text-sm font-bold ${formData.tipo === 'Freelancer' ? 'border-[var(--color-brand-rosa)] bg-[var(--color-brand-rosa)]/10 text-[var(--color-brand-rosa)]' : 'border-border bg-background hover:border-foreground/30 text-muted-foreground'}`}>
                    <input type="radio" name="tipo" value="Freelancer" checked={formData.tipo === 'Freelancer'} onChange={handleChange} className="hidden" />
                    Sou Freelancer
                  </label>
                </div>
              </div>

              {/* Informações Pessoais */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest opacity-50">Nome Completo <span className="text-red-500">*</span></label>
                  <input required name="nome" value={formData.nome} onChange={handleChange} type="text" className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:border-primary outline-none transition-colors" placeholder="Ex: Maria Silva" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest opacity-50">Cargo de Interesse <span className="text-red-500">*</span></label>
                  <input required name="cargo" value={formData.cargo} onChange={handleChange} type="text" className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:border-primary outline-none transition-colors" placeholder="Ex: Diretor de Arte Sênior" />
                </div>
              </div>

              {/* Contato */}
               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest opacity-50">E-mail <span className="text-red-500">*</span></label>
                  <input required name="email" value={formData.email} onChange={handleChange} type="email" className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:border-primary outline-none transition-colors" placeholder="seu@email.com" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest opacity-50">Telefone / WhatsApp <span className="text-red-500">*</span></label>
                  <input required name="telefone" value={formData.telefone} onChange={handleChange} type="tel" className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:border-primary outline-none transition-colors" placeholder="(00) 00000-0000" />
                </div>
              </div>

              {/* Links e Portfólio */}
              <div className="space-y-6 pt-4 border-t border-border">
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest opacity-50">URL do LinkedIn</label>
                  <input name="linkedin" value={formData.linkedin} onChange={handleChange} type="url" className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:border-primary outline-none transition-colors" placeholder="https://linkedin.com/in/seuperfil" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest opacity-50">Portfólio / Behance / GitHub</label>
                  <input name="portfolio" value={formData.portfolio} onChange={handleChange} type="url" className="w-full bg-background border border-border rounded-xl px-4 py-3 focus:border-primary outline-none transition-colors" placeholder="Link para seus projetos (opcional)" />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold uppercase tracking-widest opacity-50 block mb-2">Currículo ou Apresentação (PDF, DOC, PPT)</label>
                  <label className="flex flex-col items-center justify-center w-full h-32 border-2 border-dashed border-border rounded-xl cursor-pointer bg-background hover:bg-muted/50 transition-colors">
                    <div className="flex flex-col items-center justify-center pt-5 pb-6">
                      <UploadCloud className="w-8 h-8 mb-3 text-muted-foreground" />
                      <p className="mb-2 text-sm text-muted-foreground"><span className="font-bold">Clique para enviar</span> ou arraste o arquivo</p>
                      <p className="text-xs text-muted-foreground opacity-70">PDF, DOCX ou PPTX (Max. 10MB)</p>
                    </div>
                    <input type="file" className="hidden" accept=".pdf,.doc,.docx,.ppt,.pptx" />
                  </label>
                </div>
              </div>

              <button 
                type="submit" 
                disabled={loading}
                className="w-full btn btn-primary btn--lg justify-center gap-4 mt-8"
              >
                {loading ? 'Enviando...' : 'Enviar Candidatura'} {!loading && <ArrowRight size={20} />}
              </button>
            </form>
          </div>
        </div>
      </StarsBackground>
    </div>
  );
}
