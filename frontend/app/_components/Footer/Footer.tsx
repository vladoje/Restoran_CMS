export const instant = false;
import Link from 'next/link';
import { connection } from 'next/server';
import SiteLogoImage from '@/app/_components/SiteLogoImage';

import { getServerSession } from 'next-auth';
import { options } from '../../api/auth/[...nextauth]/options';
import { _json, convertJSON, getDefaultGlobalStyles } from '../../[restaurantSlug]/(user)/_json';
import createGlobalStylesObject from '../../_lib/CMS/createGlobalStylesObject';
import { getUserFooter } from '../../_lib/getUserHeaderFooter';

async function Footer({ slug, isEditing = false }: { slug: string; isEditing?: boolean }) {
  await connection();

  const [{restoran,site,footer,links},session] = await Promise.all([
    getUserFooter(slug),
     getServerSession(options)
  ]);

  const globalStyles = createGlobalStylesObject(site) || getDefaultGlobalStyles();
  const json = convertJSON(site.jsonCSS || _json(restoran), globalStyles);
  return (
    <footer
      id="footer"
      style={{
        backgroundColor: 'var(--restaurant-footer)',
        color: 'var(--restaurant-footer-text)',
        ...json['footer'].css,
      }}
    >
      <div style={json['footer-body'].css || {}}>
        {/* LOGO + TEXT */}
        <div id="footer-body-logo" style={json['footer-body-logo'].css || {}}>
          {footer.hasLogo && (
            <div id="footer-body-logo-image" style={json['footer-body-logo-image'].css || {}}>
              <SiteLogoImage
                src={site.logoUrl}
                alt=""
                width={32}
                height={32}
                className="h-8 w-8 object-contain"
                fallbackClassName="h-8 w-8 text-sm"
                fallbackText={
                  json['footer-body-logo-image-text']?.text?.trim().charAt(0) ||
                  'R'
                }
              />
              <span
                id="footer-body-logo-image-text"
                style={json['footer-body-logo-image-text'].css || {}}
              >
                {json['footer-body-logo-image-text'].text}
              </span>
            </div>
          )}

          <p id="footer-body-logo-text" style={json['footer-body-logo-text'].css || {}}>
            {json['footer-body-logo-text'].text}
          </p>
        </div>

        {/* LINKOVI */}
        <div id="footer-body-links" style={json['footer-body-links'].css || {}}>
          <span id="footer-body-links-naslov" style={json['footer-body-links-naslov'].css || {}}>
            {json['footer-body-links-naslov'].text}
          </span>

          {links.map((link) =>
            isEditing ? (
              <button
                key={link.linkId}
                id="footer-body-links-link"
                style={{
                  ...json['footer-body-links-link'].css,
                  ...(!session?.user ? { pointerEvents: 'none' } : {}),
                }}
              >
                {link.text}
              </button>
            ) : (
              <Link
                key={link.linkId}
                href={
                  !isEditing
                    ? link.url
                    : `/${slug}/admin/edit/${link.url.replace(`${slug}/`, '').replace(`/${slug}/`, '')}`
                }
                id="footer-body-links-link"
                style={{
                  ...json['footer-body-links-link'].css,
                  ...(!session?.user ? { pointerEvents: 'none' } : {}),
                }}
              >
                {link.text}
              </Link>
            ),
          )}
        </div>

        {/* KONTAKT (placeholder za kasnije CMS) */}
        {footer.hasContactInfo && (
          <div id="footer-body-contact" style={json['footer-body-contact'].css || {}}>
            <span
              id="footer-body-contact-naslov"
              style={json['footer-body-contact-naslov'].css || {}}
            >
              {json['footer-body-contact-naslov'].text}
            </span>

            <p id="footer-body-contact-adresa" style={json['footer-body-contact-adresa'].css || {}}>
              {json['footer-body-contact-adresa'].text}
            </p>
            <p
              id="footer-body-contact-adresa"
              style={json['footer-body-contact-telefon'].css || {}}
            >
              {json['footer-body-contact-telefon'].text}
            </p>
          </div>
        )}
      </div>

      {/* BOTTOM BAR */}
      <div id="footer-reserved" style={json['footer-reserved'].css || {}}>
        {json['footer-reserved'].text}
      </div>
    </footer>
  );
}

export default Footer;
