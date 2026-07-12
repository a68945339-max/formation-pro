import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { AcademicCapIcon, BriefcaseIcon } from "@/lib/icons";

async function getYearData(year: number) {
  const { count: total } = await supabase
    .from("modules")
    .select("*", { count: "exact", head: true })
    .eq("year", year);
  const { count: aa } = await supabase
    .from("modules")
    .select("*", { count: "exact", head: true })
    .eq("year", year)
    .eq("program", "AA");
  const { count: tsg } = await supabase
    .from("modules")
    .select("*", { count: "exact", head: true })
    .eq("year", year)
    .eq("program", "TSG");
  return { total: total ?? 0, aa: aa ?? 0, tsg: tsg ?? 0 };
}

export default async function HomePage() {
  const [y1, y2] = await Promise.all([getYearData(1), getYearData(2)]);

  return (
    <main className="mx-auto max-w-lg px-4 pt-6">
      <header className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Formation Pro</h1>
        <p className="mt-1 text-gray-500">
          Plateforme pédagogique pour stagiaires OFPPT
        </p>
      </header>

      <div className="space-y-4">
        <Link
          href="/modules?year=1"
          className="block rounded-xl border-2 border-blue-200 bg-gradient-to-br from-blue-50 to-indigo-50 p-6 transition hover:from-blue-100 hover:to-indigo-100"
        >
          <div className="mb-2 flex items-center gap-2 text-blue-600">
            <AcademicCapIcon className="h-6 w-6" />
            <h2 className="text-xl font-bold text-gray-900">1ère Année</h2>
          </div>
          <p className="mt-1 text-sm text-gray-500">
            {y1.total === 0
              ? "Aucun module pour le moment"
              : `${y1.total} module${y1.total > 1 ? "s" : ""}`}
          </p>
          <div className="mt-4 flex gap-2">
            <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
              AA : {y1.aa}
            </span>
            <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-medium text-orange-700">
              TSG : {y1.tsg}
            </span>
          </div>
        </Link>

        <Link
          href="/modules?year=2"
          className="block rounded-xl border-2 border-orange-200 bg-gradient-to-br from-orange-50 to-red-50 p-6 transition hover:from-orange-100 hover:to-red-100"
        >
          <div className="mb-2 flex items-center gap-2 text-orange-600">
            <BriefcaseIcon className="h-6 w-6" />
            <h2 className="text-xl font-bold text-gray-900">2ème Année</h2>
          </div>
          <p className="mt-1 text-sm text-gray-500">
            {y2.total === 0
              ? "Aucun module pour le moment"
              : `${y2.total} module${y2.total > 1 ? "s" : ""}`}
          </p>
          <div className="mt-4 flex gap-2">
            <span className="rounded-full bg-blue-100 px-3 py-1 text-xs font-medium text-blue-700">
              AA : {y2.aa}
            </span>
            <span className="rounded-full bg-orange-100 px-3 py-1 text-xs font-medium text-orange-700">
              TSG : {y2.tsg}
            </span>
          </div>
        </Link>
      </div>
    </main>
  );
}
