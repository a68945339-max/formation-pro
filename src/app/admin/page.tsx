"use client";

import { useState, useEffect } from "react";
import { supabase } from "@/lib/supabase";
import { PlusCircleIcon, TrashIcon } from "@/lib/icons";

type Module = {
  id: number;
  title: string;
  slug: string;
  description: string | null;
  program: string | null;
  speciality: string | null;
  year: number | null;
};

export default function AdminPage() {
  const [modules, setModules] = useState<Module[]>([]);
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [slug, setSlug] = useState("");
  const [program, setProgram] = useState("");
  const [speciality, setSpeciality] = useState("");
  const [year, setYear] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  useEffect(() => {
    loadModules();
  }, []);

  async function loadModules() {
    const { data } = await supabase
      .from("modules")
      .select("*")
      .order("created_at", { ascending: false });
    if (data) setModules(data);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const { error } = await supabase.from("modules").insert({
      title,
      slug: slug || title.toLowerCase().replace(/\s+/g, "-"),
      description,
      program: program || null,
      speciality: speciality || null,
      year: year ? parseInt(year) : null,
    });

    if (error) {
      setMessage("Erreur : " + error.message);
    } else {
      setMessage("Module ajouté !");
      setTitle("");
      setDescription("");
      setSlug("");
      setProgram("");
      setSpeciality("");
      setYear("");
      loadModules();
    }
    setLoading(false);
  }

  async function handleDelete(id: number) {
    const { error } = await supabase.from("modules").delete().eq("id", id);
    if (!error) loadModules();
  }

  return (
    <main className="mx-auto max-w-lg px-4 pt-6">
      <header className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Administration</h1>
        <p className="mt-1 text-gray-500">Gérer les modules de formation</p>
      </header>

      <section className="mb-8 rounded-lg bg-white p-4 shadow-sm">
        <h2 className="mb-4 text-lg font-semibold text-gray-800">
          Ajouter un module
        </h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Titre du module
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              required
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Slug (URL) - laisser vide pour auto-générer
            </label>
            <input
              type="text"
              value={slug}
              onChange={(e) => setSlug(e.target.value)}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
            />
          </div>
          <div>
            <label className="mb-1 block text-sm font-medium text-gray-700">
              Description
            </label>
            <textarea
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={3}
              className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
            />
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Programme
              </label>
              <select
                value={program}
                onChange={(e) => setProgram(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
              >
                <option value="">--</option>
                <option value="AA">AA</option>
                <option value="TSG">TSG</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Année
              </label>
              <select
                value={year}
                onChange={(e) => setYear(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
              >
                <option value="">--</option>
                <option value="1">1ère</option>
                <option value="2">2ème</option>
              </select>
            </div>
            <div>
              <label className="mb-1 block text-sm font-medium text-gray-700">
                Spécialité
              </label>
              <select
                value={speciality}
                onChange={(e) => setSpeciality(e.target.value)}
                className="w-full rounded-lg border border-gray-300 px-3 py-2 text-sm focus:border-blue-500 focus:outline-none"
              >
                <option value="">--</option>
                <option value="transversal">Transversal</option>
                <option value="tronc-commun">Tronc commun</option>
                <option value="commerce">Commerce</option>
                <option value="gestion">Gestion</option>
                <option value="comptabilite">Comptabilité</option>
                <option value="rh">RH</option>
                <option value="bureau">Bureau</option>
              </select>
            </div>
          </div>
          <button
            type="submit"
            disabled={loading}
            className="flex w-full items-center justify-center gap-2 rounded-lg bg-blue-600 px-4 py-2 text-sm font-medium text-white transition hover:bg-blue-700 disabled:opacity-50"
          >
            <PlusCircleIcon className="h-5 w-5" />
            {loading ? "Ajout en cours..." : "Ajouter le module"}
          </button>
          {message && (
            <p className="text-sm text-gray-600">{message}</p>
          )}
        </form>
      </section>

      <section>
        <h2 className="mb-4 text-lg font-semibold text-gray-800">
          Modules existants ({modules.length})
        </h2>
        {modules.length === 0 ? (
          <div className="rounded-lg border border-dashed border-gray-300 p-8 text-center text-gray-400">
            Aucun module pour le moment.
          </div>
        ) : (
          <div className="space-y-3">
            {modules.map((module) => (
              <div
                key={module.id}
                className="flex items-center justify-between rounded-lg bg-white p-4 shadow-sm"
              >
                <div>
                  <h3 className="font-medium text-gray-900">{module.title}</h3>
                  <p className="text-xs text-gray-400">/{module.slug}</p>
                  <div className="mt-1 flex flex-wrap gap-1">
                    {module.program && (
                      <span className="rounded-full bg-blue-100 px-1.5 py-0.5 text-[10px] font-medium text-blue-700">
                        {module.program}
                      </span>
                    )}
                    {module.year && (
                      <span className="rounded-full bg-gray-100 px-1.5 py-0.5 text-[10px] font-medium text-gray-600">
                        {module.year}{module.year === 1 ? "ère" : "ème"}
                      </span>
                    )}
                    {module.speciality && (
                      <span className="rounded-full bg-green-100 px-1.5 py-0.5 text-[10px] font-medium text-green-700">
                        {module.speciality}
                      </span>
                    )}
                  </div>
                </div>
                <button
                  onClick={() => handleDelete(module.id)}
                  className="flex items-center gap-1 rounded-lg bg-red-50 px-3 py-1.5 text-sm text-red-600 transition hover:bg-red-100"
                >
                  <TrashIcon className="h-4 w-4" />
                  Supprimer
                </button>
              </div>
            ))}
          </div>
        )}
      </section>

      <footer className="mt-8 text-center text-xs text-gray-400">
        <a href="/" className="underline">Retour à l&apos;accueil</a>
      </footer>
    </main>
  );
}
