"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2, Edit3, Plus, X, Check } from "lucide-react";

interface Category {
  id: string;
  name: string;
  slug: string;
  _count?: {
    posts: number;
  };
}

interface CategoryManagerProps {
  categories: Category[];
}

export default function CategoryManager({ categories }: CategoryManagerProps) {
  const router = useRouter();
  const [name, setName] = useState("");
  const [slug, setSlug] = useState("");
  const [editingId, setEditingId] = useState<string | null>(null);
  const [editName, setEditName] = useState("");
  const [editSlug, setEditSlug] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const clearMessages = () => {
    setError(null);
    setSuccess(null);
  };

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setName(val);
    // Auto slugify
    setSlug(val.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, ""));
  };

  const handleEditNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setEditName(val);
    setEditSlug(val.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, ""));
  };

  const handleCreate = async (e: React.FormEvent) => {
    e.preventDefault();
    clearMessages();
    setLoading(true);

    try {
      const res = await fetch("/api/categories", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, slug }),
      });
      const data = await res.json();

      if (res.ok) {
        setSuccess("Category created successfully!");
        setName("");
        setSlug("");
        router.refresh();
      } else {
        setError(data.error || "An error occurred while saving.");
      }
    } catch (err: any) {
      setError("A connection error occurred.");
    } finally {
      setLoading(false);
    }
  };

  const handleUpdate = async (id: string) => {
    clearMessages();
    setLoading(true);

    try {
      const res = await fetch("/api/categories", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, name: editName, slug: editSlug }),
      });
      const data = await res.json();

      if (res.ok) {
        setSuccess("Category updated successfully!");
        setEditingId(null);
        router.refresh();
      } else {
        setError(data.error || "An error occurred while saving.");
      }
    } catch (err: any) {
      setError("A connection error occurred.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Are you sure you want to delete this category? Written articles in this category will be affected.")) return;
    clearMessages();
    setLoading(true);

    try {
      const res = await fetch(`/api/categories?id=${id}`, {
        method: "DELETE",
      });
      const data = await res.json();

      if (res.ok) {
        setSuccess("Category deleted successfully!");
        router.refresh();
      } else {
        setError(data.error || "An error occurred during deletion.");
      }
    } catch (err: any) {
      setError("A connection error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 font-thai">
      <div>
        <h2 className="text-2xl font-bold text-slate-800 tracking-tight">News Categories</h2>
        <p className="text-slate-500 text-sm mt-1">Manage and create categories for your news portal.</p>
      </div>

      {error && (
        <div className="rounded-2xl bg-rose-50 border border-rose-100 p-4 text-sm text-rose-600 flex items-start gap-2.5">
          <span className="font-medium flex-1">{error}</span>
          <button onClick={clearMessages} className="text-rose-400 hover:text-rose-600">
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      {success && (
        <div className="rounded-2xl bg-emerald-50 border border-emerald-100 p-4 text-sm text-emerald-600 flex items-start gap-2.5">
          <span className="font-medium flex-1">{success}</span>
          <button onClick={clearMessages} className="text-emerald-400 hover:text-emerald-600">
            <X className="h-4 w-4" />
          </button>
        </div>
      )}

      <div className="grid gap-8 lg:grid-cols-3">
        {/* Creation Form */}
        <div className="lg:col-span-1">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm">
            <h3 className="font-bold text-slate-800 text-base mb-4 flex items-center gap-2">
              <Plus className="h-5 w-5 text-indigo-500" />
              <span>Add New Category</span>
            </h3>
            <form onSubmit={handleCreate} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase">Category Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Technology, Sports"
                  value={name}
                  onChange={handleNameChange}
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-500 mb-1.5 uppercase">Slug (for URL)</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. tech-updates"
                  value={slug}
                  onChange={(e) => setSlug(e.target.value.toLowerCase().replace(/\s+/g, "-"))}
                  className="w-full rounded-2xl border border-slate-200 bg-slate-50/50 px-4 py-3 text-sm text-slate-800 placeholder-slate-400 focus:border-indigo-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-all font-mono"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full rounded-2xl bg-indigo-600 py-3 text-sm font-semibold text-white shadow-md shadow-indigo-600/10 hover:bg-indigo-700 active:scale-[0.99] transition-all disabled:opacity-50"
              >
                {loading ? "Saving..." : "Add Category"}
              </button>
            </form>
          </div>
        </div>

        {/* Categories List */}
        <div className="lg:col-span-2">
          <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm overflow-hidden">
            <h3 className="font-bold text-slate-800 text-base mb-4">Categories</h3>
            {categories.length === 0 ? (
              <p className="text-sm text-slate-400 italic text-center py-10">No categories found.</p>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="border-b border-slate-100 text-xs font-bold uppercase tracking-wider text-slate-400">
                      <th className="pb-3 pl-2">Category Name</th>
                      <th className="pb-3">Slug</th>
                      <th className="pb-3 text-center">Articles</th>
                      <th className="pb-3 text-right pr-2">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
                    {categories.map((cat) => (
                      <tr key={cat.id} className="hover:bg-slate-50/50 transition-colors">
                        <td className="py-4 pl-2 font-semibold">
                          {editingId === cat.id ? (
                            <input
                              type="text"
                              value={editName}
                              onChange={handleEditNameChange}
                              className="rounded-xl border border-slate-200 px-3 py-1.5 text-xs focus:outline-indigo-500 w-full"
                            />
                          ) : (
                            <span className="text-slate-800">{cat.name}</span>
                          )}
                        </td>
                        <td className="py-4 font-mono text-xs">
                          {editingId === cat.id ? (
                            <input
                              type="text"
                              value={editSlug}
                              onChange={(e) => setEditSlug(e.target.value)}
                              className="rounded-xl border border-slate-200 px-3 py-1.5 text-xs focus:outline-indigo-500 w-full"
                            />
                          ) : (
                            <span className="text-slate-500">/{cat.slug}</span>
                          )}
                        </td>
                        <td className="py-4 text-center">
                          <span className="rounded-full bg-slate-100 px-2.5 py-0.5 text-xs font-bold text-slate-500">
                            {cat._count?.posts || 0}
                          </span>
                        </td>
                        <td className="py-4 text-right pr-2">
                          <div className="flex justify-end gap-2">
                            {editingId === cat.id ? (
                              <>
                                <button
                                  onClick={() => handleUpdate(cat.id)}
                                  disabled={loading}
                                  className="rounded-lg bg-emerald-50 border border-emerald-100 p-1.5 text-emerald-600 hover:bg-emerald-100 transition-colors"
                                  title="Save"
                                >
                                  <Check className="h-4 w-4" />
                                </button>
                                <button
                                  onClick={() => setEditingId(null)}
                                  className="rounded-lg bg-slate-50 border border-slate-100 p-1.5 text-slate-500 hover:bg-slate-100 transition-colors"
                                  title="Cancel"
                                >
                                  <X className="h-4 w-4" />
                                </button>
                              </>
                            ) : (
                              <>
                                <button
                                  onClick={() => {
                                    setEditingId(cat.id);
                                    setEditName(cat.name);
                                    setEditSlug(cat.slug);
                                  }}
                                  className="rounded-lg bg-slate-50 border border-slate-100 p-1.5 text-slate-600 hover:bg-slate-100 hover:text-indigo-600 transition-colors"
                                  title="Edit"
                                >
                                  <Edit3 className="h-4 w-4" />
                                </button>
                                <button
                                  onClick={() => handleDelete(cat.id)}
                                  disabled={loading}
                                  className="rounded-lg bg-rose-50 border border-rose-100 p-1.5 text-rose-600 hover:bg-rose-100 hover:text-rose-700 transition-colors"
                                  title="Delete"
                                >
                                  <Trash2 className="h-4 w-4" />
                                </button>
                              </>
                            )}
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
