import { Logo } from "@/components/brand/Logo";
import { SocialIcon } from "@/components/brand/SocialIcon";
import { Container } from "@/components/ui/Container";
import { SmartLink } from "@/components/ui/SmartLink";
import { legalLinks, mainNav, siteConfig, socialLinks } from "@/data/site";
import { CurrentYear } from "./CurrentYear";

const footerNav = [
  ...mainNav.filter((item) => item.href !== "/#inicio"),
  { label: "Sites para pequenos negócios", href: "/sites/" },
];

const linkClass = "inline-flex min-h-11 items-center transition-colors hover:text-white";

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-surface-darker text-sm text-text-inverse-muted">
      <Container className="flex flex-col gap-6 py-8 xl:flex-row xl:items-center xl:justify-between xl:gap-10">
        <SmartLink href="/" aria-label="MOVYXA — página inicial" className="inline-block shrink-0">
          <Logo showTagline={false} />
        </SmartLink>

        <nav aria-label="Rodapé">
          <ul className="flex flex-wrap gap-x-6">
            {footerNav.map((item) => (
              <li key={item.label}>
                <SmartLink href={item.href} className={linkClass}>
                  {item.label}
                </SmartLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between xl:justify-end xl:gap-8">
          <ul className="flex gap-3" aria-label="Redes sociais">
            {socialLinks.map((social) => (
              <li key={social.network}>
                <a
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${social.label} (abre em nova aba)`}
                  className="inline-flex size-11 items-center justify-center rounded-full border border-white/15 text-white transition-colors hover:border-white/40 hover:bg-white/10"
                >
                  <SocialIcon network={social.network} className="size-[1.125rem]" />
                </a>
              </li>
            ))}
          </ul>

          <div className="text-xs sm:text-right">
            <ul className="flex flex-wrap gap-x-5 sm:justify-end">
              {legalLinks.map((link) => (
                <li key={link.label}>
                  <SmartLink href={link.href} className={linkClass}>
                    {link.label}
                  </SmartLink>
                </li>
              ))}
            </ul>
            <p>
              © <CurrentYear /> {siteConfig.name}. Todos os direitos reservados.
            </p>
            <p className="mt-1">Este site não utiliza cookies nem coleta dados pessoais.</p>
          </div>
        </div>
      </Container>
    </footer>
  );
}
