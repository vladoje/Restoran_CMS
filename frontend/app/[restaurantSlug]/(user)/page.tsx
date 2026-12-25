export const instant=false;
import Homepage from "@/app/_components/User/Homepage/Homepage";
import { connection } from "next/server";

async function Page({ params }: { params: { restaurantSlug: string } }) {
 await connection()
  const slug = (await params).restaurantSlug;

  return (
    <div
     
    >
     <Homepage slug={slug}/>
    </div>
  );
}

export default Page;
