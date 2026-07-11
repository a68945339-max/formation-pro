import { notFound } from "next/navigation";
import Link from "next/link";
import { supabase } from "@/lib/supabase";

async function getModule(slug: string) {
  const { data } = await supabase
    .from("modules")
    .select("*, chapitres(*)")
    .eq("slug", slug)
    .single();
  return data;
}

export default async function ModuleDetailPage({
  params,
}: {
  params: { slug: string };
}) {
  const mod = await getModule(params.slug);

  if (!mod) notFound();

  const chapitres = mod.chapitres ?? [];

  return (
    <main className="mx-auto max-w-lg px-4 pt-6">
      <Link
        href="/modules"
        className="mb-4 inline-flex items-center text-sm text-blue-600"
      >
        &larr; Retour aux modules
      </Link>

      <header className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">{mod.title}</h1>
        {mod.description && (
          <p className="mt-2 text-gray-500">{mod.description}</p>
        )}
      </header>

      <section>
        <h2 className="mb-4 text-lg font-semibold text-gray-800">
          Chapitres ({chapitres.length})
        </h2>

        {chapitres.length === 0 ? (
          <div className="rounded-lg border border-dashed border-gray-300 p-8 text-center text-gray-400">
            Aucun chapitre dans ce module pour le moment.
          </div>
        ) : (
          <div className="space-y-3">
            {chapitres.map((chapitre: any) => (
              <div
                key={chapitre.id}
                className="rounded-lg bg-white p-4 shadow-sm"
              >
                <h3 className="font-medium text-gray-900">
                  {chapitre.title}
                </h3>
                {chapitre.description && (
                  <p className="mt-1 text-sm text-gray-500">
                    {chapitre.description}
                  </p>
                )}
              </div>
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
