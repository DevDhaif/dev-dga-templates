import type { ReactNode } from 'react';
import {
  Button,
  Footer,
  FooterCaption,
  FooterColumn,
  FooterGroup,
  FooterIcons,
  FooterLegal,
  FooterLegalInfo,
  FooterLegalLinks,
  FooterLink,
  FooterLinks,
  FooterLogos,
  FooterMeta,
  FooterNav,
  Link,
} from '@dev-dga/react';
import {
  InstagramIcon,
  Linkedin02Icon,
  NewTwitterIcon,
  SearchAddIcon,
  SignLanguageCIcon,
  ViewIcon,
} from '@/assets/dga-icons';
import { PlatformLogo, YearOfAiLogo } from '@/assets/logos';
import { useIsMobile } from '@/hooks/use-media-query';
import { useCopy } from '@/i18n/locale-context';

const SOCIAL_ICONS = { x: NewTwitterIcon, linkedin: Linkedin02Icon, instagram: InstagramIcon };
const ACCESS_ICONS = { hand: SignLanguageCIcon, zoom: SearchAddIcon, eye: ViewIcon };
const COLUMN = ['social', 'accessibility'] as const;

function LibraryCredit() {
  const c = useCopy().footer.developedBy;
  const link = {
    tone: 'onColor',
    size: 'sm',
    inline: true,
    target: '_blank',
    rel: 'noopener noreferrer',
  } as const;
  return (
    <>
      <Link href={c.authorUrl} {...link}>
        {c.author}
      </Link>
      {c.infix}
      <Link href={c.libraryUrl} {...link}>
        {c.library}
      </Link>
    </>
  );
}

const COMPACT = { nav: '', column: '', legal: '', info: '', caption: 'mt-[52px]' };
const FULL = {
  nav: 'max-md:pb-12',
  column: 'max-md:mt-0',
  legal: 'gap-6',
  info: 'text-start',
  caption: '',
};

interface FooterSectionProps {
  className?: string;
  onColor?: boolean;
  logo?: ReactNode;
}

export function FooterSection({ className = '', onColor = true, logo }: FooterSectionProps) {
  const c = useCopy().footer;
  const mobile = useIsMobile();
  const compact = mobile && !logo;
  const layout = compact ? COMPACT : FULL;
  const logos = mobile ? c.logos.mobile : c.logos.desktop;

  return (
    <Footer
      aria-label={c.label}
      background={onColor ? 'dark' : 'default'}
      className={`[--ddga-footer-legal-gap:24px] [--ddga-footer-logo-opacity:1] ${className}`}
    >
      <FooterNav className={layout.nav} aria-label={c.navLabel}>
        {c.groups.map((group) => (
          <FooterGroup key={group.label} label={group.label}>
            <FooterLinks>
              {group.links.map((link) => (
                <FooterLink key={link} href="#">
                  {link}
                </FooterLink>
              ))}
            </FooterLinks>
          </FooterGroup>
        ))}
        <FooterColumn className={layout.column}>
          {(mobile ? c.mobileColumn : COLUMN).map((group) =>
            group === 'social' ? (
              <FooterGroup key={group} label={compact ? c.social.mobileLabel : c.social.label}>
                <FooterIcons>
                  {c.social.items.map((item) => {
                    const Icon = SOCIAL_ICONS[item.icon];
                    return (
                      <Button
                        key={item.icon}
                        asChild
                        variant="outline"
                        size="icon-md"
                        aria-label={item.label}
                        onColor={onColor}
                        startIcon={<Icon className="size-5" />}
                      >
                        <a href="#" />
                      </Button>
                    );
                  })}
                </FooterIcons>
              </FooterGroup>
            ) : (
              <FooterGroup key={group} label={c.accessibility.label}>
                <FooterIcons>
                  {c.accessibility.items.map((item) => {
                    const Icon = ACCESS_ICONS[item.icon];
                    return (
                      <Button
                        key={item.icon}
                        variant="outline"
                        size="icon-md"
                        aria-label={item.label}
                        onColor={onColor}
                        startIcon={<Icon className="size-5" />}
                      />
                    );
                  })}
                </FooterIcons>
              </FooterGroup>
            ),
          )}
        </FooterColumn>
      </FooterNav>
      <FooterLegal className={layout.legal}>
        <FooterLegalInfo className={layout.info}>
          {compact ? null : (
            <FooterLegalLinks className="justify-start" aria-label={c.legalLabel}>
              {c.legalLinks.map((link) => (
                <FooterLink key={link} href="#" underline>
                  {link}
                </FooterLink>
              ))}
            </FooterLegalLinks>
          )}
          <FooterCaption className={layout.caption}>{c.caption}</FooterCaption>
          <FooterMeta className="flex-col">
            <p>
              {c.developedBy.prefix}
              {logo ? c.developedBy.placeholder : <LibraryCredit />}
            </p>
            <p>{c.lastModified}</p>
          </FooterMeta>
        </FooterLegalInfo>
        <FooterLogos>
          {logo ? (
            <>
              <PlatformLogo label={c.platformLogo} size={32} layout="side" />
              {logo}
            </>
          ) : (
            logos.map((item, i) =>
              item === 'ai' ? (
                <YearOfAiLogo key={i} label={c.aiLogo} width={c.aiLogoWidth} onColor />
              ) : (
                <PlatformLogo key={i} label={c.platformLogo} size={32} layout="side" />
              ),
            )
          )}
        </FooterLogos>
      </FooterLegal>
    </Footer>
  );
}
