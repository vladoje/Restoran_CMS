import NewUserDashboard from '@/app/_components/NewUserDashboard';
import {  getSiteAndRestoran } from '@/app/_lib/getRestoran';
import { options } from '@/app/api/auth/[...nextauth]/options';
import { getServerSession } from 'next-auth';
import createGlobalStylesObject from '@/app/_lib/CMS/createGlobalStylesObject';
import { _json, getDefaultGlobalStyles, convertJSON } from '@/app/[restaurantSlug]/(user)/_json';
import {
  PrivacyContactInfo,
  PrivacyHeader,
  PrivacySection,
} from '@/app/_components/User/PrivacyPolicy/PrivacyHelpers';


export async function PrivacyPolicy({
  slug,
  isEditing = false,
}: {
  slug: string;
  isEditing?: boolean;
}) {
  // const session = await getServerSession(options);
  // const {restoran,site} =await getSiteAndRestoran(slug);
  const [{restoran,site},session] =await Promise.all([
   getSiteAndRestoran(slug),
  getServerSession(options)
  ]);
  

  if (!session?.user) return <NewUserDashboard restaurantSlug={slug} />;

  const globalStyles = createGlobalStylesObject(site) || getDefaultGlobalStyles();
  const json = convertJSON(site.jsonCSS || _json(restoran), globalStyles);

  return (
    <div style={json['privacy']?.css || {}}>
      {/* HEADER */}
      <PrivacyHeader restaurantName={restoran.name} json={json} isEditing={isEditing} />

      {/* SADRŽAJ DOKUMENTA */}
      <div style={json['privacy-body']?.css || {}}>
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
      <p id="privacy-footer" style={json['privacy-footer']?.css || {}}>{json['privacy-footer']?.text}</p>
    </div>
  );
}

export default PrivacyPolicy;
