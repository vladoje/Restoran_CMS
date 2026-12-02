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
    <div className="mt-8">
      <h1 className="text-3xl font-bold m-6">
        Osnovni podaci o vasem restoranu
      </h1>
      <SettingsInputs restoran={restoran} />
    </div>
  );
}

export default Page;
