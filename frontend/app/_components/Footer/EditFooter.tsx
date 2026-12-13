"use client"
import Image from 'next/image';


import { Foooter, Linkk, Sajt } from '@/app/_lib/Interfaces';
import { useClientJSON } from '@/app/_context/CMSContext/clientJSONStore';

function EditFooter({ site,footer ,links}: { site:Sajt;footer:Foooter,links:Linkk[]; }) {

const json=useClientJSON().json;
 
  return (
    <footer id="footer" style={json['footer'].css || {}}>
      <div style={json['footer-body'].css || {}}>
        {/* LOGO + TEXT */}
        <div id="footer-body-logo" style={json['footer-body-logo'].css || {}}>
          {footer.hasLogo && (
            <div id="footer-body-logo-image" style={json['footer-body-logo-image'].css || {}}>
              <Image src={site.logoUrl} alt="logo" width={32} height={32} />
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
              <button
        
                key={link.linkId}
                id="footer-body-links-link"
                style={{
                  ...json['footer-body-links-link'].css,
                }}
              >
                {link.text}
              </button>
            ) 
        }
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

export default EditFooter;
