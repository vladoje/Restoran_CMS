export const instant=false;
import NewUserDashboard from "@/app/_components/NewUserDashboard";
import SettingsInputs from "@/app/_components/SettingsInputs";
import { getRestoranWithSlug } from "@/app/_lib/getRestoran";
import { Restoran } from "@/app/_lib/Interfaces";
import { options } from "@/app/api/auth/[...nextauth]/options";
import { getServerSession, Session } from "next-auth";

async function Page({
  params,
}: {
  params: Promise<{ restaurantSlug: string }>;
}) {
  const { restaurantSlug } = await params;
  const [restoran,session]: [Restoran,Session | null ] = await Promise.all([
    getRestoranWithSlug(restaurantSlug),
    getServerSession(options)
  ]);
  if (!session?.user) return <NewUserDashboard restaurantSlug={restaurantSlug} />;
  return (
    <div className="mx-auto w-full max-w-7xl space-y-6 px-4 py-6 sm:px-6 sm:py-8">
      <header>
      <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--restaurant-secondary)]">
        Podešavanja
      </p>
      <h1 className="mt-1 text-3xl font-bold tracking-tight text-[var(--restaurant-text)]">
        Podaci o restoranu
      </h1>
      <p className="mt-2 text-sm text-[var(--restaurant-text-muted)]">
        Ažurirajte osnovne informacije koje se koriste na vašoj stranici.
      </p>
      </header>
      <SettingsInputs restoran={restoran} />
    </div>
  );
}

export default Page;
