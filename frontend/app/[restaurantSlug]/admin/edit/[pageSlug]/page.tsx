export const instant = false;
import AdminEditNavigation from '@/app/_components/AdminEditNavigationAndOptions/AdminEditNavigation';
import { _json, convertJSON, getDefaultGlobalStyles } from '@/app/[restaurantSlug]/(user)/_json';
import { Sidebar } from '@/app/_components/AdminEditPages/Sidebar';

import Profile from '@/app/_components/User/Profile/Profile';
import createGlobalStylesObject from '@/app/_lib/CMS/createGlobalStylesObject';
import { getEditPageData } from '@/app/_lib/getEditPageData';

import ClientLogin from '@/app/_components/User/UserLogin/ClientLogin';
import ClientRegister from '@/app/_components/User/UserRegister/ClientRegister';
import PresetSwitches from '@/app/_components/AdminEditNavigationAndOptions/PresetSwitches';
import { connection } from 'next/server';
import CMSClickHandler from '@/app/_components/AdminEditPages/CMSClickHandler';
import EditFooter from '@/app/_components/Footer/EditFooter';
import EditUserReservations from '@/app/_components/User/UserReservations/EditUserReservations';
import { getServerSession } from 'next-auth';
import NewUserDashboard from '@/app/_components/NewUserDashboard';
import { options } from '@/app/api/auth/[...nextauth]/options';
import EditReservation from '@/app/_components/User/Reservation/EditReservation';
import EditPrivacyPolicy from '@/app/_components/User/PrivacyPolicy/EditPrivacyPolicy';
import EditHomepage from '@/app/_components/User/Homepage/EditHomepage';
import EditHeader from '@/app/_components/Header/EditHeader';
import { ClientJSONProvider } from '@/app/_context/CMSContext/ClientJSONProvider';
import { SelectedElementOutline } from '@/app/_components/AdminEditPages/SelectedElementOutline';
import { getLogoUrl } from '@/app/_lib/addLogo';


export interface CMSEditProps {
  params: Promise<{
    pageSlug: string;
    restaurantSlug: string;
  }>;
  searchParams: Promise<{
    preset?: string;
  }>;
}
export default async function Page({ params, searchParams }: CMSEditProps) {
  await connection();

  const [{ restaurantSlug: slug, pageSlug }, { preset }] = await Promise.all([
    params,
    searchParams,
  ]);

  return (
    <div className="flex h-[calc(100vh-64px)] overflow-hidden">
      <Sidebar  />
      <Main preset={preset} pageSlug={pageSlug} slug={slug} />
    </div>
  );
}

export async function Main({
  slug,
  pageSlug,
  preset,
}: {
  slug: string;
  pageSlug?: string;
  preset?: string;
}) {
  const session = await getServerSession(options);
  if (!session?.user) return <NewUserDashboard restaurantSlug={slug} />;

  const withReservations =
    !pageSlug || pageSlug === 'reservation' || pageSlug === 'reservations';

  // Jedini poziv ka bazi na ovoj stranici.
  const {
    restoran,
    site,
    header,
    footer,
    links,
    footerLinks,
    sala,
    tables,
    openingHours,
    slobodniDani,
    rezervacije,
    activeReservations,
    pastReservations,
  } = await getEditPageData(slug, session.user.id, { withReservations });

  let logoUrl
  if(site.logoUrl){

     logoUrl= await getLogoUrl(site.logoUrl);
  }

  const globalStyles = createGlobalStylesObject(site) || getDefaultGlobalStyles();
  const json = convertJSON(site.jsonCSS || _json(restoran), globalStyles);
  return (
    <main className="min-w-0 flex-1 bg-gray-100 overflow-y-auto overflow-x-hidden h-full">
      <div className="flex min-h-full w-full flex-col items-center px-4 py-8 box-border">
        {/* Editor navigation */}
        <div className="mb-5 w-full max-w-3xl">
          <AdminEditNavigation slug={slug} links={links} />
        </div>
        <PresetSwitches pageSlug={pageSlug} />
        {/* Phone */}
        <div className="w-93.75 h-187.5 shrink-0 border-10 border-slate-900 rounded-[40px] shadow-2xl bg-white flex flex-col overflow-hidden relative">
          <div
            data-cms-preview
            className="flex-1 overflow-y-auto overflow-x-hidden w-full"
          >
            <ClientJSONProvider  initialJSON={json}>
              <SelectedElementOutline />
              <CMSClickHandler restoranId={restoran.restoranId} siteId={site.siteId}  >
                <EditHeader
                  links={links}
                  header={header}
                  logoUrl={logoUrl}
                  slug={slug}
                  isEditing={true}
                />

                <div className="m-2">
                  {!pageSlug && (
                    <EditHomepage
                      activeReservations={activeReservations}
                      allTables={tables}
                      globalStyles={globalStyles}
                      isEditing={true}
                      preset={preset}
                      slug={slug}
                    />
                  )}

                  {pageSlug === 'profile' && (
                    <Profile isEditing={true} slug={slug} />
                  )}

                  {pageSlug === 'privacy-policy' && (
                    <EditPrivacyPolicy isEditing={true} restoran={restoran} />
                  )}

                  {pageSlug === 'reservation' && (
                    <EditReservation
                      preset={preset}
                      isEditing={true}
                      rezervacije={rezervacije}
                      openingHours={openingHours}
                      specialDates={slobodniDani}
                      allTables={tables}
                      user={{ ...session.user, userId: session.user.id }}
                      restoran={restoran}
                      slug={slug}
                      sala={sala!}
                    />
                  )}

                  {pageSlug === 'reservations' && (
                    <EditUserReservations
                      activeReservations={activeReservations}
                      pastReservations={pastReservations}
                      restoran={restoran}
                      sala={sala!}
                      allTables={tables}
                      preset={preset}
                      isEditing={true}
                      slug={slug}
                    />
                  )}

                  {pageSlug === 'login' && (
                    <ClientLogin
                      isEditing={true}
                      restoranId={restoran.restoranId}
                      restaurantSlug={slug}
                    />
                  )}
                  {pageSlug === 'register' && (
                    <ClientRegister
                      restoranId={restoran.restoranId}
                      isEditing={true}
                      restaurantSlug={slug}
                    />
                  )}
                </div>

                <EditFooter
                  site={site}
                  links={footerLinks.length ? footerLinks : links}
                  footer={footer}
                />
              </CMSClickHandler>
            </ClientJSONProvider>
          </div>
        </div>
      </div>
    </main>
  );
}
