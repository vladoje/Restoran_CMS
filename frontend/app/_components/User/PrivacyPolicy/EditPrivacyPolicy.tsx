"use client"
import {
  PrivacyContactInfo,
  PrivacyHeader,
  PrivacySection,
} from '@/app/_components/User/PrivacyPolicy/PrivacyHelpers';
import { useClientJSON } from '@/app/_context/CMSContext/clientJSONStore';
import { Restoran } from '@/app/_lib/Interfaces';


export function EditPrivacyPolicy({
restoran,
  isEditing = false,
}: {
restoran:Restoran;
  isEditing?: boolean;
}) {
  // const session = await getServerSession(options);
  // const {restoran,site} =await getSiteAndRestoran(slug);
//   const [{restoran,site},session] =await Promise.all([
//    getSiteAndRestoran(slug),
//   getServerSession(options)
//   ]);
  

 const json = useClientJSON().json;

  return (
    <div
      id="privacy"
      className="mx-auto flex w-full flex-col bg-[var(--restaurant-bg)]"
      style={{
        display: 'flex',
        flexDirection: 'column',
        gap: '1.5rem',
        ...json['privacy']?.css,
      }}
    >
      {/* HEADER */}
      <PrivacyHeader restaurantName={restoran.name} json={json} isEditing={isEditing} />

      {/* SADRŽAJ DOKUMENTA */}
      <div
        id="privacy-body"
        className="grid"
        style={{
          display: 'grid',
          gap: '1rem',
          ...json['privacy-body']?.css,
        }}
      >
        {/* Sekcija 1 */}
        <PrivacySection
          title={json['privacy-body-section-header-naslov']?.text}
          bodyText={json['privacy-body-section-body']?.text}
          sectionStyle={json['privacy-body-section']?.css}
          headerStyle={json['privacy-body-section-header']?.css}
          circleStyle={json['privacy-body-section-header-circle']?.css}
          titleStyle={json['privacy-body-section-header-naslov']?.css}
          bodyStyle={json['privacy-body-section-body']?.css}
          isEditing={isEditing}
        />

        {/* Sekcija 2 */}
        <PrivacySection
          title={json['privacy-body-section-header-naslov2']?.text}
          bodyText={json['privacy-body-section-body2']?.text}
          sectionStyle={json['privacy-body-section']?.css}
          headerStyle={json['privacy-body-section-header']?.css}
          circleStyle={json['privacy-body-section-header-circle']?.css}
          titleStyle={json['privacy-body-section-header-naslov2']?.css}
          bodyStyle={json['privacy-body-section-body2']?.css}
          isEditing={isEditing}
        />

        {/* INFO BOX / KONTAKT */}
        <PrivacyContactInfo restaurantEmail={restoran.email} json={json} isEditing={isEditing} />
      </div>

      {/* FOOTER */}
      <p
        id="privacy-footer"
        className="rounded-xl border-l-2 border-[var(--restaurant-secondary)] bg-[var(--restaurant-bg-muted)] px-4 py-4 text-sm leading-6 text-[var(--restaurant-text-muted)]"
        style={json['privacy-footer']?.css || {}}
      >
        {json['privacy-footer']?.text}
      </p>
    </div>
  );
}

export default EditPrivacyPolicy;
