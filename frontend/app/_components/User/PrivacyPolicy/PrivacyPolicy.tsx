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
    <div className="bg-[var(--restaurant-bg)] px-4 py-8 sm:py-12">
      <main
        id="privacy"
        className="mx-auto flex w-full flex-col"
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "1.5rem",
          ...json["privacy"]?.css,
        }}
      >
        <PrivacyHeader restaurantName={restoran.name} json={json} isEditing={isEditing} />

        <div
          id="privacy-body"
          className="grid"
          style={{
            display: "grid",
            gap: "1rem",
            ...json["privacy-body"]?.css,
          }}
        >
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

        <PrivacyContactInfo restaurantEmail={restoran.email} json={json} isEditing={isEditing} />
        </div>

        <p
          id="privacy-footer"
          className="rounded-xl border-l-2 border-[var(--restaurant-secondary)] bg-[var(--restaurant-bg-muted)] px-4 py-4 text-sm leading-6 text-[var(--restaurant-text-muted)]"
          style={json["privacy-footer"]?.css || {}}
        >
          {json["privacy-footer"]?.text}
        </p>
      </main>
    </div>
  );
}

export default PrivacyPolicy;
