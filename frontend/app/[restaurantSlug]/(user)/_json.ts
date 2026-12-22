import { Foooter, Headerr, MojJSON, Restoran } from '@/app/_lib/Interfaces';


/* 
* Dodati dodavanje i mijenjanje logo-a restorana kao i vidjeti sta je sa admin settings-om
* user profile osposobiti backend dio 
* 
* 
* smjesti goste neradnim danom ne radi
* icon selector
* newUserDashboard i admin verzija istog, trenutna je ocajna
* */

//https://nbrpipqxlnihbtkwdxoi.supabase.co/storage/v1/object/public/site_logos/


export function getDefaultGlobalStyles() {
  return {
    bg: 'white',
    primary: 'gray-900',
    secondary: 'gray-200',
    surface: 'gray-50',
    text: 'gray-600',
  };
}
export function convertCSS(
  globalStyles: Record<string, string>,
  css?: Record<string, string>
) {
  if (!css) return;

  return Object.fromEntries(
    Object.entries(css).map(([key, style]) => [
      key,
      style
        .replace(/\{([a-zA-Z0-9_-]+)\}/g, (_, key) => {
          return globalStyles[key] || '';
        })
        .replace(/\s+/g, ' ')
        .trim(),
    ])
  );
}
export function convertJSON(json: Record<string, MojJSON>, globalStyles: Record<string, string>) {
  const newJSON: Record<string, MojJSON> = {};
  Object.entries(json).map(([ime, { css, text, icon }]) => {
    newJSON[ime] = { css: convertCSS(globalStyles, css), text, icon };
  });
  return newJSON;
}
export function _json(
  restoran?: Restoran,
  header?: Headerr,
  footer?: Foooter,
): Record<string, MojJSON> {
  return {
    header: {
      css: {
        width: '100%',
        maxWidth: '100%',
        boxSizing: 'border-box',
        paddingTop: '0.75rem',
        paddingRight: '0.75rem',
        paddingBottom: '0.75rem',
        paddingLeft: '0.75rem',
        borderBottomWidth: '1px',
        borderBottomStyle: 'solid',
        borderColor: '#e5e7eb',
        position: 'sticky',
        top: '0px',
        zIndex: '50',
        backgroundColor: '#ffffff',
      },
    },
    'header-logo': {
      css: {
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        minWidth: '0',
        maxWidth: '50%',
        flexShrink: '1',
        textDecoration: 'none',
      },
    },
    'header-logo-logo': {
      css: {
        position: 'relative',
        height: ' 3rem',
        width: ' 3rem',
        flexShrink: '0',
      },
    },
    'header-logo-naslov': {
      text: `${header?.text || ''}`,
      css: {
        minWidth: '0',

        fontSize: '1.125rem',
        lineHeight: '1.75rem',
        fontWeight: 'bold',

        overflow: 'hidden',
        textOverflow: 'ellipsis',
        whiteSpace: 'nowrap',
      },
    },
    'header-navigation': {
      css: {
        minWidth: '0',
      },
    },
    'header-navigation-link': {
      css: {
        fontSize: '0.875rem',
        lineHeight: '1.25rem',
        fontWeight: 'bold',
        whiteSpace: 'nowrap',
        paddingTop: '0.375rem',
        paddingRight: '0.5rem',
        paddingBottom: '0.375rem',
        paddingLeft: '0.5rem',
        opacity: '0.7',
        transitionProperty: 'color, background-color, border-color, opacity',
        transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
        transitionDuration: '150ms',
        textDecoration: 'none',
      },
    },
    footer: {
      css: {
        marginTop: '4rem',
        borderTopWidth: '1px',
        width: '100%',
      },
    },
    'footer-body': {
      css: {
        marginLeft: 'auto',
        marginRight: 'auto',
        gap: '2rem',
        paddingLeft: '1.5rem',
        paddingRight: '1.5rem',
        paddingTop: '2.5rem',
        paddingBottom: '2.5rem',
        display: 'flex',
        maxWidth: '80rem',
        flexDirection: 'column',
      },
    },
    'footer-body-logo': {
      css: {
        gap: '0.75rem',
        display: 'flex',
        maxWidth: '24rem',
        flexDirection: 'column',
      },
    },
    'footer-body-logo-image': {
      css: {
        alignItems: 'center',
        gap: '0.5rem',
        display: 'flex',
      },
    },
    'footer-body-links': {
      css: {
        gap: '0.5rem',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
      },
    },
    'footer-body-links-naslov': {
      text: 'Navigacija',
      css: {
        marginBottom: '0.5rem',
        fontSize: '0.875rem',
        lineHeight: '1.25rem',
        fontWeight: 'bold',
      },
    },
    'footer-body-links-link': {
      css: {
        fontSize: '0.875rem',
        lineHeight: '1.25rem',
        opacity: '1',
        transitionProperty:
          'color, backgroundColor, border-color, text-decoration-color, fill, stroke, opacity, box-shadow, transform, filter, backdrop-filter',
        transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
        transitionDuration: '150ms',
      },
    },
    'footer-body-contact': {
      css: {
        gap: '0.5rem',
        display: 'flex',
        flexDirection: 'column',
      },
    },
    'footer-body-contact-naslov': {
      text: 'Kontakt',
      css: {
        marginBottom: '0.5rem',
        fontSize: '0.875rem',
        lineHeight: '1.25rem',
        fontWeight: 'bold',
      },
    },
    'footer-body-contact-adresa': {
      text: 'Adresa',
      css: {
        fontSize: '0.875rem',
        lineHeight: '1.25rem',
        opacity: '0.8',
      },
    },
    'footer-body-contact-telefon': {
      text: 'Telefon',
      css: {
        fontSize: '0.875rem',
        lineHeight: '1.25rem',
        opacity: '0.8',
      },
    },
    'footer-reserved': {
  text: `© 2026 ${footer?.text || ''}. Sva prava zadržana.`,
  css: {
  paddingLeft:"1rem",
    paddingTop: '1rem',
    paddingBottom: '1rem',
    textAlign: 'center',
    fontSize: '0.75rem',
    lineHeight: '1rem',
    opacity: '0.6',
    width: 'fit-content',
  },
},
    'footer-body-logo-image-text': {
      text: `${footer?.text || ''}`,
      css: {
        fontSize: '1.125rem',
        lineHeight: '1.75rem',
        fontWeight: 'bold',
      },
    },
    'footer-body-logo-text': {
      text: `${footer?.text || ''}`,
      css: {
        fontSize: '0.875rem',
        lineHeight: '1.25rem',
        opacity: '0.7',
      },
    },
    homepage:{
      css:{}
    },
    'homepage-header-text': {
      text: 'Uživajte u vrhunskom gastronomskom iskustvu i odličnoj usluzi.',
      css: {
        marginBottom: '1rem',
      },
    },
    'homepage-header-information': {
      css: {
        marginTop: '1rem',
        fontSize: '0.875rem',
        lineHeight: '1.25rem',
        fontWeight: 'bold',
        display: 'flex',
        gap: '1.5rem',
      },
    },
    'homepage-brzeAkcije-naslov': {
      text: 'Nova rezervacija',
      css: {
        marginBottom: '1rem',
        fontSize: '1.25rem',
        lineHeight: '1.75rem',
        color: 'rgb(17,24,39)',
      },
    },
    'homepage-brzeAkcije-text': {
      text: 'rezervišite sto brzo i jednostavno.',
      css: {
        marginBottom: '1rem',
        fontSize: '0.875rem',
        lineHeight: '1.25rem',
      },
    },
    'homepage-rezervacije-naslov': {
      text: 'Vaše rezervacije',
      css: {
        marginBottom: '1.5rem',
        fontSize: '1.5rem',
        lineHeight: '2rem',
        color: 'rgb(17,24,39)',
      },
    },
    'homepage-rezervacije-nema': {
      text: 'Nema rezervacija',
      css: {
        fontSize: '0.875rem',
        lineHeight: '1.25rem',
      },
    },
    'homepage-rezervacije-datum': {
      css: {
        color: 'rgb(17,24,39)',
      },
    },
    'homepage-rezervacije-tacka': {
      text: '•',
      css: {
        color: 'rgb(156,163,175)',
      },
    },
    'homepage-rezervacije-start': {
      css: {
        color: 'rgb(17,24,39)',
      },
    },
    'homepage-rezervacije-gost': {
    },
    'homepage-rezervacije-sto': {
      css: {
        fontSize: '0.875rem',
        lineHeight: '1.25rem',
      },
    },
    'homepage-header-naslov': {
      text: restoran?.name || '',
      css: {
        marginBottom: '0.5rem',
        fontSize: '1.875rem',
        lineHeight: '2.25rem',
        color: 'rgb(17,24,39)',
      },
    },
    'homepage-header-information-address': {
      text: `Adresa: ${restoran?.address || ''}`,
    },
    'homepage-header-information-phone': {
      text: `Telefon: ${restoran?.phone || ''}`,
    },
    'homepage-header': {
      css: {
        marginBottom: '2rem',
        borderRadius: '0.5rem',
        borderTopWidth: '1px',
        borderBottomWidth: '1px',
        borderLeftWidth: '1px',
        borderRightWidth: '1px',
        paddingTop: '2rem',
        paddingRight: '2rem',
        paddingBottom: '2rem',
        paddingLeft: '2rem',
      },
    },
    'homepage-brzeAkcije': {
      css: {
        width: '100%',
        marginBottom: '2rem',
        borderRadius: '0.75rem',
        borderTopWidth: '1px',
        borderBottomWidth: '1px',
        borderLeftWidth: '1px',
        borderRightWidth: '1px',
        borderStyle: 'solid',
        borderColor: '#e5e7eb',
        paddingTop: '1.5rem',
        paddingRight: '1.5rem',
        paddingBottom: '1.5rem',
        paddingLeft: '1.5rem',
        backgroundColor: '#ffffff',
        boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.08), 0 2px 4px -2px rgba(0, 0, 0, 0.06)',
        boxSizing: 'border-box',
      },
    },
    'homepage-brzeAkcije-link': {
      text: 'rezerviši',
      css: {
        display: 'inline-block',
        borderRadius: '0.5rem',

        paddingLeft: '1.5rem',
        paddingRight: '1.5rem',
        paddingTop: '0.75rem',
        paddingBottom: '0.75rem',

        backgroundColor: '#111827',
        color: '#ffffff',

        fontWeight: 'bold',
        textDecoration: 'none',

        transitionProperty: 'background-color, color, transform',
        transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
        transitionDuration: '150ms',
      },
    },
    'homepage-rezervacije': {
      css: {
        width: '100%',
        borderRadius: '0.75rem',
        borderTopWidth: '1px',
        borderBottomWidth: '1px',
        borderLeftWidth: '1px',
        borderRightWidth: '1px',
        borderStyle: 'solid',
        borderColor: '#e5e7eb',
        paddingTop: '1rem',
        paddingRight: '1rem',
        paddingBottom: '1rem',
        paddingLeft: '1rem',
        backgroundColor: '#ffffff',
        boxSizing: 'border-box',
      },
    },

    'homepage-rezervacije-rezervacija': {
      css: {
        marginTop: '0.5rem',
        borderRadius: '0.75rem',
        borderTopWidth: '1px',
        borderBottomWidth: '1px',
        borderLeftWidth: '1px',
        borderRightWidth: '1px',
        borderStyle: 'solid',
        borderColor: '#d1d5db',
        paddingTop: '0.875rem',
        paddingRight: '0.875rem',
        paddingBottom: '0.875rem',
        paddingLeft: '0.875rem',
        backgroundColor: '#ffffff',
        boxSizing: 'border-box',
        transitionProperty: 'color, background-color, border-color, box-shadow',
        transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
        transitionDuration: '150ms',
      },
    },

    'homepage-rezervacije-izmjeni': {
      text: 'Izmeni',
      css: {
        borderRadius: '0.5rem',
        borderTopWidth: '1px',
        borderBottomWidth: '1px',
        borderLeftWidth: '1px',
        borderRightWidth: '1px',
        borderStyle: 'solid',
        borderColor: '#d1d5db',
        paddingLeft: '0.875rem',
        paddingRight: '0.875rem',
        paddingTop: '0.625rem',
        paddingBottom: '0.625rem',
        fontSize: '0.875rem',
        lineHeight: '1.25rem',
        fontWeight: 'bold',
        backgroundColor: '#ffffff',
        color: '#374151',
      },
    },

    'homepage-rezervacije-otkazi': {
      text: 'Otkazi',
      css: {
        borderRadius: '0.5rem',
        borderTopWidth: '1px',
        borderBottomWidth: '1px',
        borderLeftWidth: '1px',
        borderRightWidth: '1px',
        borderStyle: 'solid',
        borderColor: '#fca5a5',
        paddingLeft: '0.875rem',
        paddingRight: '0.875rem',
        paddingTop: '0.625rem',
        paddingBottom: '0.625rem',
        fontSize: '0.875rem',
        lineHeight: '1.25rem',
        fontWeight: 'bold',
        color: '#dc2626',
        backgroundColor: '#fef2f2',
      },
    },
    "homepage-rezervacije-show-less": {
      text: 'Prikazi manje',
    },
"homepage-rezervacije-show-more": {
      text: 'Prikazi vise',
     css: {
  paddingTop: '0.5rem',
  paddingRight: '0.75rem',
  paddingBottom: '0.5rem',
  paddingLeft: '0.75rem',
  marginTop: '0.5rem',
  borderTopWidth: '0',
  borderBottomWidth: '0',
  borderLeftWidth: '0',
  borderRightWidth: '0',
  borderStyle: 'none',
  borderColor: 'rgba(0 ,0 ,0 , 0)',
  borderRadius: '0.375rem',
  fontSize: '0.875rem',
  fontWeight: 'bold',
  color: '#2563eb',
  backgroundColor: 'rgba(0 ,0 ,0 , 0)',
  cursor: 'pointer',
  transition: 'color 0.2s ease',
},

    },
    'homepage-rezervacije-modal': {
  css: {
    width: 'min(100% - 2rem, 26rem)',
    paddingTop: '2rem',
    paddingRight: '2rem',
    paddingBottom: '2rem',
    paddingLeft: '2rem',
    backgroundColor: '#ffffff',
    borderRadius: '1rem',
    boxShadow: '0 20px 60px rgba(0, 0, 0, 0.18)',
    display: 'flex',
    flexDirection: 'column',
    alignItems: 'center',
    textAlign: 'center',
    gap: '1rem',
    boxSizing: 'border-box',
  },
},

'homepage-rezervacije-modal-icon': {
  css: {
    width: '3.5rem',
    height: '3.5rem',
    borderRadius: '50%',
    backgroundColor: '#fef2f2',
    color: '#dc2626',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '1.75rem',
    fontWeight: 'bold',
    flexShrink: '0',
  },
},

'homepage-rezervacije-modal-naslov': {
  text: 'Otkazivanje rezervacije',
  css: {
    marginTop: '0',
    marginRight: '0',
    marginBottom: '0',
    marginLeft: '0',
    fontSize: '1.375rem',
    lineHeight: '1.8rem',
    fontWeight: 'bold',
    color: '#111827',
  },
},

'homepage-rezervacije-modal-opis': {
  text: 'Da li ste sigurni da želite otkazati ovu rezervaciju? Ova radnja se ne može poništiti.',
  css: {
    marginTop: '0',
    marginRight: '0',
    marginBottom: '0',
    marginLeft: '0',
    fontSize: '0.95rem',
    lineHeight: '1.5rem',
    color: '#6b7280',
    maxWidth: '22rem',
  },
},

'homepage-rezervacije-modal-dugmici': {
  css: {
    display: 'flex',
    width: '100%',
    gap: '0.75rem',
    marginTop: '0.5rem',
  },
},

'homepage-rezervacije-modal-nazad': {
  text: 'Nazad',
  css: {
    flex: '1',
    paddingTop: '0.75rem',
    paddingRight: '1rem',
    paddingBottom: '0.75rem',
    paddingLeft: '1rem',
    borderTopWidth: '1px',
    borderBottomWidth: '1px',
    borderLeftWidth: '1px',
    borderRightWidth: '1px',
    borderStyle: 'solid',
    borderColor: '#d1d5db',
    borderRadius: '0.625rem',
    backgroundColor: '#ffffff',
    color: '#374151',
    fontSize: '0.9rem',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'background-color 0.2s ease',
  },
},

'homepage-rezervacije-modal-potvrdi': {
  text: 'Da, otkaži',
  css: {
    flex: '1',
    paddingTop: '0.75rem',
    paddingRight: '1rem',
    paddingBottom: '0.75rem',
    paddingLeft: '1rem',
    borderTopWidth: '1px',
    borderBottomWidth: '1px',
    borderLeftWidth: '1px',
    borderRightWidth: '1px',
    borderStyle: 'solid',
    borderColor: '#dc2626',
    borderRadius: '0.625rem',
    backgroundColor: '#dc2626',
    color: '#ffffff',
    fontSize: '0.9rem',
    fontWeight: 'bold',
    cursor: 'pointer',
    transition: 'background-color 0.2s ease',
  },
},
reservations:{
  css:{}
},
    'reservations-nema': {
      text: 'Nema rezervacija',
      css: {
        marginTop: '1.5rem',
        borderRadius: '1rem',
        borderTopWidth: '1.5px',
        borderBottomWidth: '1.5px',
        borderLeftWidth: '1.5px',
        borderRightWidth: '1.5px',
        borderStyle: 'dashed',
        borderColor: 'rgb(229, 231, 235)',
        backgroundColor: 'rgb(250, 250, 250)',
        color: 'rgb(156, 163, 175)',
        paddingTop: '2.5rem',
        paddingRight: '1.5rem',
        paddingBottom: '2.5rem',
        paddingLeft: '1.5rem',
        textAlign: 'center',
        fontSize: '0.875rem',
        fontWeight: 'bold',
      },
    },
    'reservations-active': {
      css: {
        display: 'flex',
        flexDirection: 'column',
        gap: '0.875rem',
        marginBottom: '2.5rem',
      },
    },
    'reservations-active-naslov': {
      text: 'Aktivni termini',
      css: {
        fontSize: '1rem',
        fontWeight: 'bold',
        color: 'rgb(17, 24, 39)',
        letterSpacing: '-0.01em',
      },
    },
    'reservations-active-ukupno': {
      css: {
        fontSize: '0.75rem',
        color: 'rgb(107, 114, 128)',
        fontWeight: 'bold',
        backgroundColor: 'rgb(243, 244, 246)',
        paddingTop: '0.2rem',
        paddingRight: '0.6rem',
        paddingBottom: '0.2rem',
        paddingLeft: '0.6rem',
        borderRadius: '9999px',
        marginLeft: '0.5rem',
      },
    },
    'reservations-inactive': {
      css: {
        display: 'flex',
        flexDirection: 'column',
        gap: '0.75rem',
        marginTop: '2rem',
      },
    },
    'reservations-inactive-naslov': {
      text: 'Prošli termini',
      css: {
        fontSize: '0.875rem',
        fontWeight: 'bold',
        color: 'rgb(107, 114, 128)',
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
      },
    },
    'reservations-inactive-ukupno': {
      css: {
        fontSize: '0.75rem',
        color: 'rgb(156, 163, 175)',
        fontWeight: 'bold',
        marginLeft: '0.375rem',
      },
    },
    'reservationList-nema': {
      text: 'Nema rezervacija',
      css: {
        marginTop: '1.5rem',
        borderRadius: '1rem',
        borderTopWidth: '1.5px',
        borderBottomWidth: '1.5px',
        borderLeftWidth: '1.5px',
        borderRightWidth: '1.5px',
        borderStyle: 'dashed',
        borderColor: 'rgb(229, 231, 235)',
        backgroundColor: 'rgb(250, 250, 250)',
        color: 'rgb(156, 163, 175)',
        paddingTop: '2.5rem',
        paddingRight: '1.5rem',
        paddingBottom: '2.5rem',
        paddingLeft: '1.5rem',
        textAlign: 'center',
        fontSize: '0.875rem',
        fontWeight: 'bold',
      },
    },

    'reservationList-res-card': {
      css: {
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        gap: '0.75rem',
        paddingTop: '0.75rem',
        paddingRight: '0.75rem',
        paddingBottom: '0.75rem',
        paddingLeft: '0.75rem',
        borderRadius: '0.75rem',
        borderTopWidth: '1px',
        borderBottomWidth: '1px',
        borderLeftWidth: '1px',
        borderRightWidth: '1px',
        borderStyle: 'solid',
        borderColor: 'rgb(229, 231, 235)',
        backgroundColor: 'rgb(255, 255, 255)',
      },
    },

    'reservationList-res-information-poravnanje': {
      css: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'flex-start',
        minWidth: '0',
        gap: '0.25rem',
      },
    },

    'reservationList-res-datum-start': {
      css: {
        display: 'flex',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '0.35rem 0.5rem',
        fontSize: '0.875rem',
        lineHeight: '1.25rem',
      },
    },

    'reservationList-res-datum': {
      css: {
        fontWeight: 'bold',
        color: 'rgb(31, 41, 55)',
      },
    },

    'reservationList-res-tacka': {
      text: '•',
      css: {
        color: 'rgb(209, 213, 219)',
      },
    },

    'reservationList-res-start': {
      css: {
        fontWeight: 'bold',
        color: 'rgb(107, 114, 128)',
      },
    },

    'reservationList-res-gost': {
      css: {
        fontSize: '0.875rem',
        fontWeight: 'bold',
        color: 'rgb(17, 24, 39)',
      },
    },

    'reservationList-res-status-past': {
      text: 'Završeno',
      css: {
        borderRadius: '0.375rem',
        backgroundColor: 'rgb(243, 244, 246)',
        color: 'rgb(107, 114, 128)',
        paddingTop: '0.125rem',
        paddingRight: '0.5rem',
        paddingBottom: '0.125rem',
        paddingLeft: '0.5rem',
        fontSize: '0.75rem',
        fontWeight: 'bold',
        letterSpacing: '0.025em',
        whiteSpace: 'nowrap',
      },
    },

    'reservationList-res-status-new': {
      text: 'Aktivna',
      css: {
        borderRadius: '0.375rem',
        backgroundColor: 'rgb(236, 253, 245)',
        color: 'rgb(5, 150, 105)',
        paddingTop: '0.125rem',
        paddingRight: '0.5rem',
        paddingBottom: '0.125rem',
        paddingLeft: '0.5rem',
        fontSize: '0.75rem',
        fontWeight: 'bold',
        whiteSpace: 'nowrap',
      },
    },

    'reservationList-res-sto': {
      css: {
        fontSize: '0.8125rem',
        color: 'rgb(156, 163, 175)',
        fontWeight: 'bold',
      },
    },

    'reservationList-brzeAkcije': {
      css: {
        display: 'flex',
        alignItems: 'center',
        flexWrap: 'wrap',
        gap: '0.5rem',
        marginTop: '0.25rem',
      },
    },

    'reservationList-res-izmjeni': {
      text: 'Izmeni',
      css: {
        borderRadius: '0.5rem',
        borderTopWidth: '1px',
        borderBottomWidth: '1px',
        borderLeftWidth: '1px',
        borderRightWidth: '1px',
        borderStyle: 'solid',
        borderColor: 'rgb(229, 231, 235)',
        backgroundColor: 'rgb(255, 255, 255)',
        color: 'rgb(55, 65, 81)',
        paddingTop: '0.375rem',
        paddingRight: '0.75rem',
        paddingBottom: '0.375rem',
        paddingLeft: '0.75rem',
        fontSize: '0.8125rem',
        fontWeight: 'bold',
        // cursor: 'pointer',
      },
    },

    'reservationList-res-otkazi': {
      text: 'Otkaži',
      css: {
        borderRadius: '0.5rem',
        borderTopWidth: '0px',
        borderBottomWidth: '0px',
        borderLeftWidth: '0px',
        borderRightWidth: '0px',
        backgroundColor: 'rgba(0 ,0 ,0 , 0)',
        color: 'rgb(239, 68, 68)',
        paddingTop: '0.375rem',
        paddingRight: '0.5rem',
        paddingBottom: '0.375rem',
        paddingLeft: '0.5rem',
        fontSize: '0.8125rem',
        fontWeight: 'bold',
        // cursor: 'pointer',
      },
    },

    'reservationList-res-sala': {
      css: {
        flexShrink: '0',
      },
    },

    'reservationList-showMore-div': {
      css: {
        display: 'flex',
        justifyContent: 'center',
        paddingTop: '1.25rem',
        marginTop: '0.5rem',
      },
    },
    'reservationList-showMore-button-manje': {
      text: 'Prikaži manje',
      css: {
        borderRadius: '0.5rem',
        borderTopWidth: '1px',
        borderBottomWidth: '1px',
        borderLeftWidth: '1px',
        borderRightWidth: '1px',
        borderStyle: 'solid',
        borderColor: 'rgb(229, 231, 235)',
        backgroundColor: 'rgb(255, 255, 255)',
        color: 'rgb(75, 85, 99)',
        paddingTop: '0.5rem',
        paddingRight: '1rem',
        paddingBottom: '0.5rem',
        paddingLeft: '1rem',
        fontSize: '0.8125rem',
        fontWeight: 'bold',
        cursor: 'pointer',
      },
    },

    'reservationList-showMore-button-jos': {
      text: 'Prikaži još prošlih rezervacija',
      css: {
        borderRadius: '0.5rem',
        borderTopWidth: '1px',
        borderBottomWidth: '1px',
        borderLeftWidth: '1px',
        borderRightWidth: '1px',
        borderStyle: 'solid',
        borderColor: 'rgb(229, 231, 235)',
        backgroundColor: 'rgb(255, 255, 255)',
        color: 'rgb(75, 85, 99)',
        paddingTop: '0.5rem',
        paddingRight: '1rem',
        paddingBottom: '0.5rem',
        paddingLeft: '1rem',
        fontSize: '0.8125rem',
        fontWeight: 'bold',
        cursor: 'pointer',
      },
    },
    'reservationList-showMore-button-jos-active':{
      text: 'Prikaži još aktivnih rezervacija',
    },
    'reserve-table': {
      css: {
        marginLeft: 'auto',
        marginRight: 'auto',
        paddingLeft: '1rem',
        paddingRight: '1rem',
        paddingTop: '1.5rem',
        paddingBottom: '1.5rem',
        minHeight: '100vh',
        maxWidth: '80rem',
      },
    },
    'reserve-table-grid': {
      css: {
        gap: '1.5rem',
        display: 'grid',
        gridTemplateColumns: 'repeat(1, minmax(0, 1fr))',
      },
    },
    'reserve-table-odaberi-sto': {
      css: {
        overflow: 'hidden',
        borderRadius: '1rem',
        paddingTop: '1rem',
        paddingRight: '1rem',
        paddingBottom: '1rem',
        paddingLeft: '1rem',
      },
    },
    'reserve-table-odaberi-sto-naslov': {
      text: 'Odaberi sto',
      css: {
        marginBottom: '1rem',
        fontSize: '1.125rem',
        lineHeight: '1.75rem',
        fontWeight: 'bold',
      },
    },
    'prezentacija-sale-sala': {
      css: {
        backgroundColor: 'rgb(249, 250, 251)',
        borderTopWidth: '1px',
        borderBottomWidth: '1px',
        borderLeftWidth: '1px',
        borderRightWidth: '1px',
        borderStyle: 'solid',
        borderColor: 'rgb(229, 231, 235)',
        overflow: 'hidden',
        boxSizing: 'border-box',
        flexShrink: '0',
        caretColor: 'rgba(0 ,0 ,0 , 0)',
        position: 'relative',
        marginLeft: 'auto',
        marginRight: 'auto',
        borderRadius: '0.75rem',
      },
    },
    'prezentacija-sale-sto-reserved': {
      text: 'Sto {tableNumber} ({capacity} mjesta)',
      css: {
        transform: 'translate(0, 0) rotate(0) skewX(0) skewY(0) scaleX(1.05) scaleY(1.05)',
        cursor: 'pointer',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: '0.5rem',
        fontSize: '0.75rem',
        lineHeight: '1rem',
        fontWeight: 'bold',
        transitionProperty: 'all',
        transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
        transitionDuration: '150ms',
                      backgroundColor: 'rgb(16, 185, 129)',
              color: '#ffffff',
              boxShadow: '0 0 0 2px rgba(16, 185, 129, 0.3)',
      },
    },
    'prezentacija-sale-sto-not-reserved': {
      css: {
        cursor: 'pointer',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: '0.5rem',
        borderTopWidth: '1px',
        borderBottomWidth: '1px',
        borderLeftWidth: '1px',
        borderRightWidth: '1px',
        fontSize: '0.75rem',
        lineHeight: '1rem',
        fontWeight: 'bold',
        transitionProperty: 'all',
        transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
        transitionDuration: '150ms',
        transform: 'translate(0, 0) rotate(0) skewX(0) skewY(0) scaleX(1.05) scaleY(1.05)',
        backgroundColor: 'rgb(229, 231, 235)',
              color: 'rgb(107, 114, 128)',
              opacity: "0.6",
      },
    },
    profile: {
      css: {
        marginLeft: 'auto',
        marginRight: 'auto',
        paddingLeft: '1.5rem',
        paddingRight: '1.5rem',
        paddingTop: '2.5rem',
        maxWidth: '28rem',
      },
    },
    'profile-inputs': {
      css: {
        marginTop: 'calc(1rem * calc(1 - 0))',
        marginBottom: 'calc(1rem * 0)',
      },
    },
    'profile-input-username': {
      text: 'Korisničko ime',
      icon: 'FaUser',
      css: {
        alignItems: 'center',
        gap: '0.5rem',
        display: 'flex',
      },
    },
    'profile-save-button': {
      text: 'Sacuvaj promjene',
      icon: 'FaSave',
      css: {
        marginTop: '1rem',
        // cursor: 'pointer',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.75rem',
        borderRadius: '1rem',
        paddingTop: '1rem',
        paddingBottom: '1rem',
        fontWeight: 'bold',
        transitionProperty: 'all',
        transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
        transitionDuration: '150ms',
        transform: 'translate(0, 0) rotate(0) skewX(0) skewY(0) scaleX(0.97) scaleY(0.97)',
        display: 'flex',
        width: '100%',
      },
    },
    'user-avatar': {
      css: {
        marginBottom: '2.5rem',
        alignItems: 'center',
        display: 'flex',
        flexDirection: 'column',
      },
    },
    'user-avatar-prvo-slovo': {
      css: {
        marginBottom: '1rem',
        display: 'flex',
        height: '6rem',
        width: '6rem',
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: '9999px',
        backgroundColor: 'rgb(107,114,128)',
        fontSize: '1.875rem',
        lineHeight: '2.25rem',
        fontWeight: 'bold',
        color: 'rgb(255,255,255)',
      },
    },
    'user-avatar-naslov-username': {
      text: '',
      css: {
        fontSize: '1.5rem',
        lineHeight: '2rem',
        fontWeight: 'bold',
      },
    },
    'input-label': {
      css: {
        marginBottom: '0.5rem',
        marginLeft: '0.25rem',
        fontSize: '0.75rem',
        lineHeight: '1rem',
        fontWeight: 'bold',
        display: 'block',
        textTransform: 'uppercase',
        letterSpacing: '0.025em',
      },
    },
    input: {
      css: {
        width: '100%',
        borderRadius: '1rem',
        borderTopWidth: '2px',
        borderBottomWidth: '2px',
        borderLeftWidth: '2px',
        borderRightWidth: '2px',
        borderColor: 'rgb(226,232,240)',
        paddingLeft: '1.25rem',
        paddingRight: '1.25rem',
        paddingTop: '0.875rem',
        paddingBottom: '0.875rem',
        fontSize: '1rem',
        lineHeight: '1.5rem',
        fontWeight: 'bold',
        outline: '2px solid rgba(0 ,0 ,0 , 0)',
        outlineOffset: '2px',
        transitionProperty: 'all',
        transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
        transitionDuration: '150ms',
        color: 'rgb(148,163,184)',
        // cursor: 'not-allowed',
        opacity: '0.6',
      },
    },

    'profile-actions': {
      css: {
        marginTop: '2rem',
        alignItems: 'center',
        gap: '1rem',
        display: 'flex',
        flexDirection: 'column',
      },
    },
    'profile-actions-odjavi-button': {
      text: ' Odjavi se sa profila',
      css: {
        // cursor: 'pointer',
        fontSize: '0.75rem',
        lineHeight: '1rem',
        fontWeight: 'bold',
        color: 'rgb(239,68,68)',
        transitionProperty:
          'color, backgroundColor, border-color, text-decoration-color, fill, stroke',
        transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
        transitionDuration: '150ms',
      },
    },
    'profile-actions-obrisi-button': {
      text: ' Obrisi profil',
      css: {
        // cursor: 'pointer',
        fontSize: '0.75rem',
        lineHeight: '1rem',
        fontWeight: 'bold',
        color: 'rgb(239,68,68)',
        transitionProperty:
          'color, backgroundColor, border-color, text-decoration-color, fill, stroke',
        transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
        transitionDuration: '150ms',
      },
    },
    'profile-actions-privacy-policy-link': {
      text: 'Politika Privatnosti',
      icon: 'FaShieldHalved',
      css: {
        alignItems: 'center',
        gap: '0.5rem',
        fontSize: '10px',
        fontWeight: 'bold',
        textTransform: 'uppercase',
        letterSpacing: '0.1em',
        transitionProperty:
          'color, backgroundColor, border-color, text-decoration-color, fill, stroke',
        transitionTimingFunction: 'cubic-bezier(0.4, 0, 0.2, 1)',
        transitionDuration: '150ms',
        color: 'rgb(99,102,241)',
        display: 'flex',
      },
    },
    window: {
      css: {
        gap: '1.5rem',
        display: 'flex',
        flexDirection: 'column',
      },
    },
    'window-naslov-odjavi': {
      text: 'Da li ste sigurni da želite da se odjavite?',
      css: {
        fontSize: '1.25rem',
        lineHeight: '1.75rem',
        fontWeight: 'bold',
      },
    },
    'window-naslov-obrisi': {
      text: 'Da li ste sigurni da želite trajno obrisati svoj profil?',
    },
    'window-paragraf-odjavi': {
      text: 'Nakon odjave, moraćete ponovo da se ulogujete da biste pristupili svom nalogu.',
      css: {
        fontSize: '0.875rem',
        lineHeight: '1.25rem',
      },
    },
    'window-paragraf-obrisi': {
      text: 'Ova akcija se ne može poništiti.',
    },
    'window-buttons': {
      css: {
        display: 'flex',
        gap: '0.75rem',
        justifyContent: 'flex-end',
      },
    },
    'close-button': {
      text: 'Odustani',
      css: {
        flex: '1 1 0%',
        borderRadius: '0.75rem',
        borderTopWidth: '2px',
        borderBottomWidth: '2px',
        borderLeftWidth: '2px',
        borderRightWidth: '2px',
        borderColor: 'rgb(229, 231, 235)',
        paddingLeft: '1rem',
        paddingRight: '1rem',
        paddingTop: '0.75rem',
        paddingBottom: '0.75rem',
        fontSize: '0.875rem',
        lineHeight: '1.25rem',
        fontWeight: 'bold',
        color: 'rgb(55, 65, 81)',
        backgroundColor: 'rgb(243, 244, 246)',
      },
    },
    'window-button-odjavi': {
      text: 'Odjavi se',
      css: {
        flex: '1 1 0%',
        borderRadius: '0.75rem',
        borderTopWidth: '2px',
        borderBottomWidth: '2px',
        borderLeftWidth: '2px',
        borderRightWidth: '2px',
        borderColor: 'rgba(0 ,0 ,0 , 0)',
        paddingLeft: '1rem',
        paddingRight: '1rem',
        paddingTop: '0.75rem',
        paddingBottom: '0.75rem',
        fontSize: '0.875rem',
        lineHeight: '1.25rem',
        fontWeight: 'bold',
        color: 'rgb(255, 255, 255)',
        backgroundColor: 'rgb(185, 28, 28)',
      },
    },
    'window-button-obrisi': {
      text: 'Obriši',
    },
    privacy: {
      css: {
        marginLeft: 'auto',
        marginRight: 'auto',
        paddingLeft: '1rem',
        paddingRight: '1rem',
        paddingTop: '3rem',
        paddingBottom: '3rem',
        color: 'rgb(30,41,59)',
        WebkitFontSmoothing: 'antialiased',
        MozOsxFontSmoothing: 'grayscale',
        minHeigh: '100vh',

        maxWidth: '42rem',
      },
    },
    'privacy-header': {
      css: {
        marginBottom: '2.5rem',
        alignItems: 'center',
        textAlign: 'center',
        display: 'flex',

        flexDirection: 'column',
      },
    },
    'privacy-header-naslov': {
      text: 'Politika Privatnosti',
      css: {
        fontSize: '1.875rem',
        lineHeight: '2.25rem',
        fontWeight: 'bold',
        letterSpacing: '-0.025em',
        color: 'rgb(15,23,42)',
      },
    },
    'privacy-header-paragraf': {
      text: 'Za ugostiteljski objekat: ',
      css: {
        fontSize: '1.875rem',
        lineHeight: '2.25rem',
        fontWeight: 'bold',
        letterSpacing: '-0.025em',
        color: 'rgb(15,23,42)',
      },
    },
    'privacy-body': {
      css: {
        marginTop: 'calc(2.5rem * calc(1 - 0))',
        marginBottom: 'calc(2.5rem * 0)',
        borderRadius: '1rem',
        borderTopWidth: '1px',
        borderBottomWidth: '1px',
        borderLeftWidth: '1px',
        borderRightWidth: '1px',
        borderColor: 'rgb(226,232,240)',
        paddingTop: '1.5rem',
        paddingRight: '1.5rem',
        paddingBottom: '1.5rem',
        paddingLeft: '1.5rem',
      },
    },
    'privacy-body-section': {
      css: {
        marginTop: 'calc(0.75rem * calc(1 - 0))',
        marginBottom: 'calc(0.75rem * 0)',
      },
    },
    'privacy-body-section-header': {
      css: {
        alignItems: 'center',
        gap: '0.5rem',
        fontWeight: 'bold',
        color: 'rgb(15,23,42)',
        display: 'flex',
      },
    },
    'privacy-body-section-header-circle': {
      css: {
        fontSize: '0.75rem',
        lineHeight: '1rem',
        color: 'rgb(37,99,235)',
      },
    },
    'privacy-body-section-header-naslov': {
      text: '1. Prikupljanje Podataka',
      css: {
        fontSize: '0.875rem',
        lineHeight: '1.25rem',
        fontWeight: 'bold',
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
      },
    },
    'privacy-body-section-header-naslov2': {
      text: '2. Upotreba i Sigurnost',
      css: {
        fontSize: '0.875rem',
        lineHeight: '1.25rem',
        fontWeight: 'bold',
        textTransform: 'uppercase',
        letterSpacing: '0.05em',
      },
    },
    'privacy-body-section-body2': {
      text: `Prilikom korištenja naših usluga, rezervacije stola ili narudžbe, ${restoran?.name || ''}
              prikuplja minimalne neophodne podatke: ime, prezime, kontakt
              telefon i email adresu, isključivo u svrhu realizacije Vaše
              usluge.`,
      css: {
        paddingLeft: '1.25rem',
        fontSize: '0.875rem',
        lineHeight: '1.625',
        color: 'rgb(71,85,105)',
      },
    },
    'privacy-info': {
      css: {
        marginTop: '2rem',
        display: 'flex',
        alignItems: 'flex-start',
        gap: '0.75rem',
        borderTopWidth: '1px',
        borderColor: 'rgb(241,245,249)',
        paddingTop: '1.5rem',
        fontSize: '0.75rem',
        lineHeight: '1rem',
        color: 'rgb(100,116,139)',
      },
    },
    'privacy-info-koverta': {
      css: {
        marginTop: '0.125rem',
        flexShrink: '0',
        fontSize: '1rem',
        lineHeight: '1.5rem',
        color: 'rgb(148,163,184)',
      },
    },
    'privacy-info-div': {
      css: {
        marginTop: 'calc(0.25rem * calc(1 - 0))',
        marginBottom: 'calc(0.25rem * 0)',
      },
    },
    'privacy-info-div-paragraf': {
      text: 'Zadnja izmjena dokumenta: ',
    },
    'privacy-info-div-paragraf2': {
      text: ' Za sva pitanja u vezi sa Vašim podacima, možete direktno kontaktirati objekat na: ',
    },
    'privacy-info-div-paragraf-span': {
      text: `2026.`,
      css: {
        fontWeight: 'bold',
        color: 'rgb(30,41,59)',
      },
    },
    'privacy-info-div-paragraf2-anchor': {
      text: `${restoran?.email || ''}`,
      css: {
        fontWeight: 'bold',
        color: 'rgb(29,78,216)',
        textDecorationLine: 'underline',
        textUnderlineOffset: '2px',
      },
    },
    'privacy-footer': {
      text: `  Ova politika privatnosti je pravno obavezujuća između Vas kao korisnika
        i ugostiteljskog objekta ${restoran?.name || ''}. Platforma restoranCMS pruža
        isključivo tehničku infrastrukturu.`,
      css: {
        marginLeft: 'auto',
        marginRight: 'auto',
        marginTop: '2rem',
        maxWidth: '28rem',
        textAlign: 'center',
        fontSize: '11px',
        lineHeight: '1.625',
        color: 'rgb(148,163,184)',
      },
    },
    'privacy-header-paragraf-restoran': {
      text: `${restoran?.name || ''}`,
      css: {
        fontWeight: 'bold',
        color: 'rgb(15,23,42)',
      },
    },
    'privacy-body-section-body': {
      text: 'Prilikom korištenja naših usluga, rezervacije stola ili narudžbe, \n              prikuplja minimalne neophodne podatke: ime, prezime, kontakt\n              telefon i email adresu, isključivo u svrhu realizacije Vaše\n              usluge.',
      css: {
        paddingLeft: '1.25rem',
        fontSize: '0.875rem',
        lineHeight: '1.625',
        color: 'rgb(71,85,105)',
      },
    },
     "select-broj-gostiju-option":{css:{}},
    'select-broj-gostiju': {
      css: {
        width: '100%',
        borderRadius: '0.75rem',
        borderTopWidth: '1px',
        borderBottomWidth: '1px',
        borderLeftWidth: '1px',
        borderRightWidth: '1px',
        backgroundColor: 'rgb(255,255,255)',
        paddingTop: '0.75rem',
        paddingRight: '0.75rem',
        paddingBottom: '0.75rem',
        paddingLeft: '0.75rem',
        outline: '2px solid rgba(0 ,0 ,0 , 0)',
        outlineOffset: '2px',
        boxShadow: '0 0 0 0px rgba(255, 255, 255, 1), 0 0 0 calc(2px + 0px) rgba(59, 130, 246, 0.5), 0 0 0 0px rgba(0, 0, 0, 0)',
      },
    },
    'res-detalji': {
      css: {
        backgroundColor: '#FFFFFF',
        borderRadius: '1rem',
        boxShadow: '0 10px 15px -3px rgba(0, 0, 0, 0.1), 0 4px 6px -4px rgba(0, 0, 0, 0.1)',
        paddingTop: '1rem',
        paddingRight: '1rem',
        paddingBottom: '1rem',
        paddingLeft: '1rem',
        gap: '1.25rem',
        display: 'flex',
        flexDirection: 'column',
      },
    },

    'naslov-detalji': {
      css: {
        fontSize: '1.125rem',
        fontWeight: 'bold',
      },
      text: 'Detalji rezervacije',
    },

    'izabrani-sto': {
      css: {
        paddingTop: '0.75rem',
        paddingRight: '0.75rem',
        paddingBottom: '0.75rem',
        paddingLeft: '0.75rem',
        backgroundColor: '#f3f4f6',
        borderRadius: '0.5rem',
        fontSize: '0.875rem',
      },
      text: 'Sto {tableNumber} (kapacitet {capacity})',
    },

    'bez-stola': {
      text: 'Niste izabrali sto',
    },

    'vrijeme-label': {
      css: {
        fontSize: '0.875rem',
        color: '#4b5563',
        marginBottom: '0.5rem',
      },
      text: 'Vrijeme',
    },

    'restoran-zatvoren': {
      css: {
        alignItems: 'center',
        justifyContent: 'center',
        borderRadius: '0.75rem',
        borderTopWidth: '1px',
        borderBottomWidth: '1px',
        borderLeftWidth: '1px',
        borderRightWidth: '1px',
        borderStyle: 'solid',
        borderColor: '#e5e7eb',
        backgroundColor: '#f9fafb',
        paddingTop: '2.5rem',
        paddingBottom: '2.5rem',
        textAlign: 'center',
        display: 'flex',
        flexDirection: 'column',
      },
    },

    'restoran-zatvoren-label1': {
      css: {
        fontSize: '0.875rem',
        fontWeight: 'bold',
        color: '#4b5563',
      },
      text: 'Nije dostupno za rezervacije',
    },

    'restoran-zatvoren-label2': {
      css: {
        marginTop: '0.25rem',
        fontSize: '0.75rem',
        color: '#9ca3af',
      },
      text: 'Restoran je zatvoren ovaj dan',
    },

    'broj-gostiju-label': {
      css: {
        fontSize: '0.875rem',
        color: '#4b5563',
        marginBottom: '0.5rem',
      },
      text: 'Broj gostiju',
    },

    'poruka-label': {
      css: {
        fontSize: '0.875rem',
        color: '#4b5563',
        marginBottom: '0.5rem',
      },
      text: 'Poruka restoranu',
    },

    'poruka-text': {
      css: {
        borderTopWidth: '1px',
        borderBottomWidth: '1px',
        borderLeftWidth: '1px',
        borderRightWidth: '1px',
        borderStyle: 'solid',
        borderColor: '#d1d5db',
        borderRadius: '0.5rem',
        paddingTop: '0.5rem',
        paddingRight: '0.5rem',
        paddingBottom: '0.5rem',
        paddingLeft: '0.5rem',
        width: '100%',
        resize: 'none',
      },
      text: 'Specijalni zahtjevi...',
    },

    potvrdi: {
      css: {
        marginTop: '0.5rem',
        backgroundColor: '#000000',
        color: '#FFFFFF',
        paddingTop: '0.75rem',
        paddingBottom: '0.75rem',
        borderRadius: '0.75rem',
        width: '100%',
      },
      text: 'Potvrdite rezervaciju',
    },
    'login-container': {
      css: {
        display: 'flex',
        minHeight: '100vh',
        alignItems: 'center',
        justifyContent: 'center',
        paddingTop: '3rem',
        paddingRight: '1rem',
        paddingBottom: '3rem',
        paddingLeft: '1rem',
        backgroundColor: 'rgb(250, 250, 250)',
      },
    },

    'login-content': {
      css: {
        width: '100%',
        maxWidth: '28rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '2rem',
      },
    },

    'login-header': {
      css: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      },
    },

    'login-title': {
      text: 'Dobrodošli nazad',
      css: {
        fontSize: '2.25rem',
        lineHeight: '2.5rem',
        fontWeight: 'bold',
        letterSpacing: '-0.025em',
        textAlign: 'center',
        color: 'rgb(15,23,42)',
        marginTop: '0',
        marginRight: '0',
        marginBottom: '0',
        marginLeft: '0',
      },
    },

    'login-subtitle': {
      text: 'Ulogujte se na vaš nalog',
      css: {
        marginTop: '0.5rem',
        fontSize: '0.875rem',
        lineHeight: '1.25rem',
        fontWeight: 'bold',
        textAlign: 'center',
        color: 'rgb(100,116,139)',
        fontStyle: 'italic',
      },
    },

    'login-card': {
      css: {
        paddingTop: '2rem',
        paddingRight: '2rem',
        paddingBottom: '2rem',
        paddingLeft: '2rem',
        backgroundColor: 'rgba(255,255,255,0.9)',
        backdropFilter: 'blur(12px)',
        boxShadow: '0 20px 25px -5px rgba(226,232,240,0.8), 0 8px 10px -6px rgba(226,232,240,0.8)',
        borderRadius: '1.5rem',
        borderTopWidth: '1px',
        borderBottomWidth: '1px',
        borderLeftWidth: '1px',
        borderRightWidth: '1px',
        borderStyle: 'solid',
        borderColor: 'rgba(226,232,240,0.6)',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.5rem',
      },
    },

    'login-inputs': {
      css: {
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
      },
    },

    'login-options': {
      css: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: '0',
        paddingRight: '0.125rem',
        paddingBottom: '0',
        paddingLeft: '0.125rem',
        fontSize: '0.875rem',
        lineHeight: '1.25rem',
      },
    },

    'login-remember-label': {
      css: {
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        cursor: 'pointer',
      },
    },

    'login-remember-checkbox': {
      css: {
        width: '1rem',
        height: '1rem',
        borderRadius: '0.25rem',
        borderTopWidth: '1px',
        borderBottomWidth: '1px',
        borderLeftWidth: '1px',
        borderRightWidth: '1px',
        borderStyle: 'solid',
        borderColor: 'rgb(203,213,225)',
        backgroundColor: '#FFFFFF',
        accentColor: 'rgb(79,70,229)',
        cursor: 'pointer',
      },
    },

    'login-remember-text': {
      text: 'Zapamti me',
      css: {
        fontWeight: 'bold',
        color: 'rgb(71,85,105)',
        transition: 'color 150ms',
      },
    },

    'login-forgot-password': {
      text: 'Zaboravili ste šifru?',
      css: {
        fontWeight: 'bold',
        color: 'rgb(79,70,229)',
        cursor: 'pointer',
        backgroundColor: 'rgba(0 ,0 ,0 , 0)',
        borderTopWidth: '0',
        borderBottomWidth: '0',
        borderLeftWidth: '0',
        borderRightWidth: '0',
        borderStyle: 'none',
        borderColor: 'rgba(0 ,0 ,0 , 0)',
        paddingTop: '0',
        paddingRight: '0',
        paddingBottom: '0',
        paddingLeft: '0',
        transition: 'color 150ms',
      },
    },

    'login-buttons': {
      css: {
        display: 'flex',
        flexDirection: 'column',
        gap: '0.75rem',
        paddingTop: '0.5rem',
      },
    },

    'login-submit': {
      text: 'Uloguj se',
      css: {
        width: '100%',
        paddingTop: '0.875rem',
        paddingRight: '1rem',
        paddingBottom: '0.875rem',
        paddingLeft: '1rem',
        borderRadius: '0.75rem',
        fontWeight: 'bold',
        letterSpacing: '0.025em',
        backgroundColor: 'rgb(79,70,229)',
        color: '#FFFFFF',
        boxShadow: '0 10px 15px -3px rgba(79,70,229,0.2)',
        transition: 'all 150ms',
        borderTopWidth: '0',
        borderBottomWidth: '0',
        borderLeftWidth: '0',
        borderRightWidth: '0',
        borderStyle: 'none',
        borderColor: 'rgba(0 ,0 ,0 , 0)',
        cursor: 'pointer',
      },
    },

    'login-loading': {
      text: 'Provjera podataka...',
      css: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.5rem',
      },
    },

    'login-spinner': {
      css: {
        width: '1.25rem',
        height: '1.25rem',
        borderTopWidth: '3px',
        borderBottomWidth: '3px',
        borderLeftWidth: '3px',
        borderRightWidth: '3px',
        borderStyle: 'solid',
        borderColor: '#FFFFFF',
        borderTopColor: 'rgba(0 ,0 ,0 , 0)',
        borderRadius: '9999px',
        animation: 'login-spin 1s linear infinite',
      },
    },

    'login-google-button': {
      text: 'Nastavi putem Google-a',
      css: {
        width: '100%',
        paddingTop: '0.875rem',
        paddingRight: '1rem',
        paddingBottom: '0.875rem',
        paddingLeft: '1rem',
        borderRadius: '0.75rem',
        fontWeight: 'bold',
        letterSpacing: '0.025em',
        borderTopWidth: '1px',
        borderBottomWidth: '1px',
        borderLeftWidth: '1px',
        borderRightWidth: '1px',
        borderStyle: 'solid',
        borderColor: 'rgb(226,232,240)',
        backgroundColor: '#FFFFFF',
        color: 'rgb(51,65,85)',
        boxShadow: '0 1px 2px 0 rgba(0,0,0,0.05)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.75rem',
        transition: 'all 150ms',
        cursor: 'pointer',
      },
    },

    'login-google-logo': {
      css: {
        width: '1.25rem',
        height: '1.25rem',
      },
    },

    'login-footer': {
      text: 'Još nemate nalog?',
      css: {
        textAlign: 'center',
        fontSize: '0.875rem',
        lineHeight: '1.25rem',
        color: 'rgb(100,116,139)',
      },
    },

    'login-register-link': {
      text: 'Napravite nalog',
      css: {
        fontWeight: 'bold',
        color: 'rgb(79,70,229)',
        textDecoration: 'none',
        transition: 'color 150ms',
      },
    },
    'register-container': {
      css: {
        display: 'flex',
        minHeight: '100vh',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundImage: 'linear-gradient(to bottom right, rgb(248,250,252), rgb(241,245,249))',
        color: 'rgb(30,41,59)',
        paddingTop: '3rem',
        paddingRight: '1rem',
        paddingBottom: '3rem',
        paddingLeft: '1rem',
      },
    },

    'register-content': {
      css: {
        width: '100%',
        maxWidth: '28rem',
        display: 'flex',
        flexDirection: 'column',
        gap: '2rem',
      },
    },

    'register-header': {
      css: {
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
      },
    },

    'register-title': {
      text: 'Dobrodošli',
      css: {
        fontSize: '2.25rem',
        lineHeight: '2.5rem',
        fontWeight: 'bold',
        letterSpacing: '-0.025em',
        textAlign: 'center',
        color: 'rgb(15,23,42)',
        marginTop: '0',
        marginRight: '0',
        marginBottom: '0',
        marginLeft: '0',
      },
    },

    'register-subtitle': {
      text: 'Napravite vaš nalog',
      css: {
        marginTop: '0.5rem',
        fontSize: '0.875rem',
        lineHeight: '1.25rem',
        fontWeight: 'bold',
        textAlign: 'center',
        color: 'rgb(100,116,139)',
        fontStyle: 'italic',
      },
    },

    'register-card': {
      css: {
        paddingTop: '2rem',
        paddingRight: '2rem',
        paddingBottom: '2rem',
        paddingLeft: '2rem',
        backgroundColor: 'rgba(255,255,255,0.9)',
        backdropFilter: 'blur(12px)',
        boxShadow: '0 20px 25px -5px rgba(226,232,240,0.8), 0 8px 10px -6px rgba(226,232,240,0.8)',
        borderRadius: '1.5rem',
        borderTopWidth: '1px',
        borderBottomWidth: '1px',
        borderLeftWidth: '1px',
        borderRightWidth: '1px',
        borderStyle: 'solid',
        borderColor: 'rgba(226,232,240,0.6)',
        display: 'flex',
        flexDirection: 'column',
        gap: '1.5rem',
      },
    },

    'register-inputs': {
      css: {
        display: 'flex',
        flexDirection: 'column',
        gap: '1rem',
      },
    },

    'register-options': {
      css: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        paddingTop: '0',
        paddingRight: '0.125rem',
        paddingBottom: '0',
        paddingLeft: '0.125rem',
        fontSize: '0.875rem',
        lineHeight: '1.25rem',
      },
    },

    'register-remember-label': {
      css: {
        display: 'flex',
        alignItems: 'center',
        gap: '0.5rem',
        cursor: 'pointer',
      },
    },

    'register-remember-checkbox': {
      css: {
        width: '1rem',
        height: '1rem',
        borderRadius: '0.25rem',
        borderTopWidth: '1px',
        borderBottomWidth: '1px',
        borderLeftWidth: '1px',
        borderRightWidth: '1px',
        borderStyle: 'solid',
        borderColor: 'rgb(203,213,225)',
        backgroundColor: '#FFFFFF',
        accentColor: 'rgb(79,70,229)',
        cursor: 'pointer',
      },
    },

    'register-remember-text': {
      text: 'Zapamti me',
      css: {
        fontWeight: 'bold',
        color: 'rgb(71,85,105)',
        transition: 'color 150ms',
      },
    },

    'register-buttons': {
      css: {
        display: 'flex',
        flexDirection: 'column',
        gap: '0.75rem',
        paddingTop: '0.5rem',
      },
    },

    'register-submit': {
      text: 'Napravi nalog',
      css: {
        width: '100%',
        paddingTop: '0.875rem',
        paddingRight: '1rem',
        paddingBottom: '0.875rem',
        paddingLeft: '1rem',
        borderRadius: '0.75rem',
        fontWeight: 'bold',
        letterSpacing: '0.025em',
        backgroundColor: 'rgb(79,70,229)',
        color: '#FFFFFF',
        boxShadow: '0 10px 15px -3px rgba(79,70,229,0.2)',
        transition: 'all 150ms',
        borderTopWidth: '0',
        borderBottomWidth: '0',
        borderLeftWidth: '0',
        borderRightWidth: '0',
        borderStyle: 'none',
        borderColor: 'rgba(0 ,0 ,0 , 0)',
        cursor: 'pointer',
      },
    },
    'register-submit-disabled': {
      css: {
        opacity: '0.5',
        cursor: 'not-allowed',
        boxShadow: 'none',
      },
    },

    'register-loading': {
      text: 'Pravljenje naloga...',
      css: {
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.5rem',
      },
    },

    'register-spinner': {
      css: {
        width: '1.25rem',
        height: '1.25rem',
        borderTopWidth: '3px',
        borderBottomWidth: '3px',
        borderLeftWidth: '3px',
        borderRightWidth: '3px',
        borderStyle: 'solid',
        borderColor: '#FFFFFF',
        borderTopColor: 'rgba(0 ,0 ,0 , 0)',
        borderRadius: '9999px',
      },
    },

    'register-google-button': {
      text: 'Nastavi putem Google-a',
      css: {
        width: '100%',
        paddingTop: '0.875rem',
        paddingRight: '1rem',
        paddingBottom: '0.875rem',
        paddingLeft: '1rem',
        borderRadius: '0.75rem',
        fontWeight: 'bold',
        letterSpacing: '0.025em',
        borderTopWidth: '1px',
        borderBottomWidth: '1px',
        borderLeftWidth: '1px',
        borderRightWidth: '1px',
        borderStyle: 'solid',
        borderColor: 'rgb(226,232,240)',
        backgroundColor: '#FFFFFF',
        color: 'rgb(51,65,85)',
        boxShadow: '0 1px 2px 0 rgba(0,0,0,0.05)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.75rem',
        transition: 'all 150ms',
        cursor: 'pointer',
      },
    },
    'register-google-button-disabled': {
      css: {
        opacity: '0.5',
        cursor: 'not-allowed',
      },
    },

    'register-google-logo': {
      css: {
        width: '1.25rem',
        height: '1.25rem',
      },
    },

    'register-footer': {
      text: 'Već imate nalog?',
      css: {
        textAlign: 'center',
        fontSize: '0.875rem',
        lineHeight: '1.25rem',
        color: 'rgb(100,116,139)',
      },
    },

    'register-login-link': {
      text: 'Ulogujte se',
      css: {
        fontWeight: 'bold',
        color: 'rgb(79,70,229)',
        textDecoration: 'none',
        transition: 'color 150ms',
      },
    },
  };

}
