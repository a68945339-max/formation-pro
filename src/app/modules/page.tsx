import Link from "next/link";
import { supabase } from "@/lib/supabase";
import { BookOpenIcon, RocketIcon } from "@/lib/icons";

const SPECIALITY_LABELS: Record<string, string> = {
  transversal: "Transversal",
  "tronc-commun": "Tronc commun",
  commerce: "Commerce",
  gestion: "Gestion",
  comptabilite: "Comptabilité",
  rh: "Ressources Humaines",
  bureau: "Bureau",
};

const SPECIALITY_COLORS: Record<string, string> = {
  transversal: "bg-purple-100 text-purple-700",
  "tronc-commun": "bg-gray-100 text-gray-700",
  commerce: "bg-green-100 text-green-700",
  gestion: "bg-blue-100 text-blue-700",
  comptabilite: "bg-orange-100 text-orange-700",
  rh: "bg-pink-100 text-pink-700",
  bureau: "bg-teal-100 text-teal-700",
};

const SECTIONS = [
  { program: "AA", year: 1, label: "AA — 1ère année", color: "text-blue-700 border-blue-200" },
  { program: "AA", year: 2, label: "AA — 2ème année", color: "text-indigo-700 border-indigo-200" },
  { program: "TSG", year: 1, label: "TSG — 1ère année", color: "text-orange-700 border-orange-200" },
  { program: "TSG", year: 2, label: "TSG — 2ème année", color: "text-red-700 border-red-200" },
];

async function getModules(speciality?: string, q?: string) {
  let query = supabase
    .from("modules")
    .select("*")
    .order("program")
    .order("year")
    .order("title");

  if (speciality) query = query.eq("speciality", speciality);
  if (q) query = query.ilike("title", `%${q}%`);

  const { data } = await query;
  return data ?? [];
}

function FilterLink({
  href,
  active,
  label,
}: {
  href: string;
  active: boolean;
  label: string;
}) {
  return (
    <Link
      href={href}
      className={`rounded-full px-3 py-1 text-sm font-medium transition ${
        active
          ? "bg-blue-600 text-white"
          : "bg-gray-100 text-gray-600 hover:bg-gray-200"
      }`}
    >
      {label}
    </Link>
  );
}

export default async function ModulesPage({
  searchParams,
}: {
  searchParams: { speciality?: string; q?: string };
}) {
  const filters = searchParams || {};
  const q = filters.q?.trim() || "";
  const modules = await getModules(filters.speciality, q || undefined);

  const grouped = SECTIONS.map((s) => ({
    ...s,
    modules: modules.filter(
      (m) => m.program === s.program && m.year === s.year,
    ),
  }));

  const currentSpeciality = filters.speciality || "";
  const totalCount = modules.length;

  return (
    <main className="mx-auto max-w-lg px-4 pt-6">
      <header className="mb-6">
        <h1 className="text-2xl font-bold text-gray-900">Tous les modules</h1>
        <p className="mt-1 text-gray-500">
          {totalCount} module{totalCount > 1 ? "s" : ""} trouvé
          {totalCount > 1 ? "s" : ""}
        </p>
      </header>

      <form action="/modules" method="GET" className="mb-4 flex gap-2">
        <input
          type="text"
          name="q"
          defaultValue={q}
          placeholder="Rechercher un module..."
          className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
        />
        {currentSpeciality && (
          <input type="hidden" name="speciality" value={currentSpeciality} />
        )}
        <button
          type="submit"
          className="rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700"
        >
          Chercher
        </button>
      </form>

      <div className="mb-6 flex flex-wrap gap-2">
        <FilterLink
          href={q ? `/modules?q=${encodeURIComponent(q)}` : "/modules"}
          active={!currentSpeciality}
          label="Toutes spécialités"
        />
        {Object.entries(SPECIALITY_LABELS).map(([key, label]) => {
          const params = new URLSearchParams();
          if (q) params.set("q", q);
          if (key !== currentSpeciality) params.set("speciality", key);
          const href = params.toString() ? `/modules?${params.toString()}` : "/modules";
          return (
            <FilterLink
              key={key}
              href={href}
              active={currentSpeciality === key}
              label={label}
            />
          );
        })}
      </div>

      {totalCount === 0 ? (
        <div className="rounded-lg border border-dashed border-gray-300 p-8 text-center text-gray-400">
          Aucun module trouvé pour ces filtres.
        </div>
      ) : (
        <div className="space-y-6">
          {grouped.map(
            (section) =>
              section.modules.length > 0 && (
                <section key={section.label}>
                  <div className="mb-2 flex items-center gap-1.5 border-b pb-1">
                    {section.program === "AA" ? (
                      <BookOpenIcon className="h-5 w-5 text-blue-500" />
                    ) : (
                      <RocketIcon className="h-5 w-5 text-orange-500" />
                    )}
                    <h2 className={`text-lg font-semibold ${section.color}`}>
                      {section.label}
                    </h2>
                    <span className="ml-auto text-sm text-gray-400">
                      {section.modules.length}
                    </span>
                  </div>
                  <div className="space-y-2">
                    {section.modules.map((module) => {
                      const badgeColor =
                        SPECIALITY_COLORS[module.speciality] || "bg-gray-100 text-gray-600";
                      const badgeLabel =
                        SPECIALITY_LABELS[module.speciality] || module.speciality || "";

                      return (
                        <Link
                          key={module.id}
                          href={`/modules/${module.slug}`}
                          className="block rounded-lg bg-white p-4 shadow-sm transition hover:shadow-md"
                        >
                          <div className="flex items-start justify-between gap-2">
                            <h3 className="font-medium text-gray-900">
                              {module.title}
                            </h3>
                          </div>
                          {module.description && (
                            <p className="mt-1 text-sm text-gray-500 line-clamp-2">
                              {module.description}
                            </p>
                          )}
                          {badgeLabel && (
                            <span
                              className={`mt-2 inline-block rounded-full px-2 py-0.5 text-xs font-medium ${badgeColor}`}
                            >
                              {badgeLabel}
                            </span>
                          )}
                        </Link>
                      );
                    })}
                  </div>
                </section>
              ),
          )}
        </div>
      )}
    </main>
  );
}
