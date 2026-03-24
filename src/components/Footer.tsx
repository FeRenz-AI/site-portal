import Link from "next/link";
import { footer, socialLinks } from "@/lib/content";

const FacebookIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/></svg>
);
const InstagramIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>
);
const LinkedinIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"/><rect x="2" y="9" width="4" height="12"/><circle cx="4" cy="4" r="2"/></svg>
);

const TikTokIcon = ({ className }: { className?: string }) => (
  <svg className={className} xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 448 512" fill="currentColor">
    <path d="M448,209.91a210.06,210.06,0,0,1-122.77-39.25V349.38A162.55,162.55,0,1,1,185,188.31V278.2a74.62,74.62,0,1,0,52.23,71.18V0l88,0a121.18,121.18,0,0,0,1.86,22.17h0A122.18,122.18,0,0,0,381,102.39a121.43,121.43,0,0,0,67,20.14Z"/>
  </svg>
);

export default function Footer() {
  const getPlatformIcon = (platform: string) => {
    switch (platform) {
      case "facebook": return <FacebookIcon />;
      case "instagram": return <InstagramIcon />;
      case "linkedin": return <LinkedinIcon />;
      case "tiktok": return <TikTokIcon className="w-5 h-5" />;
      default: return null;
    }
  };

  return (
    <footer className="bg-card w-full pt-20 pb-10 border-t border-border mt-auto">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-16 mb-20">
        
        {/* Left CTA */}
        <div>
          <span className="text-primary font-light text-xs uppercase tracking-widest mb-4 block">
            Próximo Passo
          </span>
          <h2 className="text-3xl md:text-5xl font-extrabold mb-8 leading-[1.1]">
            {footer.ctaHeadline}
          </h2>
          <Link href={footer.ctaHref} className="btn btn-primary btn--lg w-fit">
            {footer.ctaLabel}
          </Link>
        </div>

        {/* Right Info */}
        <div className="flex flex-col justify-end md:items-end pt-8 md:pt-0">
          <div className="flex gap-6 mb-12 text-muted-foreground justify-end w-full">
            {socialLinks.map((social) => (
              <a 
                key={social.platform} 
                href={social.url} 
                target="_blank" 
                rel="noreferrer"
                className="hover:text-foreground transition-colors p-3 rounded-full border border-border hover:bg-muted"
                aria-label={social.platform}
              >
                {getPlatformIcon(social.platform)}
              </a>
            ))}
          </div>

          <div className="flex gap-12 text-right justify-end w-full">
            <div className="space-y-4">
              <span className="text-foreground block font-bold mb-1">Empresa</span>
              <ul className="text-muted-foreground text-sm space-y-2">
                <li><Link href="/a-portal" className="hover:text-primary">A Portal</Link></li>
                <li><Link href="/clientes" className="hover:text-primary">Nossos Clientes</Link></li>
                <li><Link href="/carreiras" className="hover:text-primary">Trabalhe Conosco</Link></li>
              </ul>
            </div>
            <div className="space-y-4">
              <span className="text-foreground block font-bold mb-1">Especialidades</span>
              <ul className="text-muted-foreground text-sm space-y-2">
                <li><Link href="/servicos/trade-retail" className="hover:text-primary">Trade & Retail</Link></li>
                <li><Link href="/servicos/people-culture" className="hover:text-primary">People & Culture</Link></li>
                <li><Link href="/servicos/health-wellness" className="hover:text-primary">Health & Wellness</Link></li>
                <li><Link href="/servicos/real-estate" className="hover:text-primary">Real Estate</Link></li>
              </ul>
            </div>
          </div>

          <div className="space-y-4 text-right mt-12 w-full flex flex-col items-end">
            <p className="text-muted-foreground">
              <span className="text-foreground block font-bold mb-1">Contato</span>
              {footer.contact.email}
            </p>
            <p className="text-muted-foreground">
              <span className="text-foreground block font-bold mb-1">Telefone</span>
              {footer.contact.phones.join(" / ")}
            </p>
          </div>
        </div>

      </div>

      {/* Bottom Bar */}
      <div className="max-w-7xl mx-auto px-6 pt-10 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
        <Link href="/" className="hover:opacity-80 transition-opacity opacity-50">
          <img src="/logo.svg" alt="Portal Publicidade" className="h-8 w-auto pointer-events-none" />
        </Link>
        <div className="text-xs text-muted-foreground">
          &copy; {footer.copyrightYear} Portal Publicidade. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
}

