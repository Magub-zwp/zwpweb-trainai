"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2, UserCheck, X } from "lucide-react";

interface User {
  id: string;
  name: string;
  email: string;
  role: string;
  createdAt: string;
}

interface UserManagerProps {
  users: User[];
  currentUserId: string;
}

export default function UserManager({ users, currentUserId }: UserManagerProps) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const clearMessages = () => {
    setError(null);
    setSuccess(null);
  };

  const handleRoleToggle = async (userId: string, currentRole: string) => {
    if (userId === currentUserId) {
      setError("You cannot change your own role.");
      return;
    }

    clearMessages();
    setLoading(true);

    const nextRole = currentRole === "admin" ? "writer" : "admin";

    try {
      const res = await fetch("/api/users", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id: userId, role: nextRole }),
      });
      const data = await res.json();

      if (res.ok) {
        setSuccess("User role updated successfully!");
        router.refresh();
      } else {
        setError(data.error || "An error occurred while changing permissions.");
      }
    } catch (err) {
      setError("A connection error occurred.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (userId: string) => {
    if (userId === currentUserId) {
      setError("You cannot delete your own account.");
      return;
    }

    if (!confirm("Are you sure you want to delete this user? Login credentials and written articles will be permanently deleted and cannot be recovered.")) return;
    
    clearMessages();
    setLoading(true);

    try {
      const res = await fetch(`/api/users?id=${userId}`, {
        method: "DELETE",
      });
      const data = await res.json();

      if (res.ok) {
        setSuccess("User deleted successfully!");
        router.refresh();
      } else {
        setError(data.error || "An error occurred during deletion.");
      }
    } catch (err) {
      setError("A connection error occurred.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="space-y-6 font-thai">
      <div>
        <h2 className="text-2xl font-bold text-slate-800 tracking-tight">User Management</h2>
        <p className="text-slate-500 text-sm mt-1">
          Administrators can manage roles between <span className="text-indigo-600 font-bold">Admin</span> (Full Access) and <span className="text-indigo-600 font-bold">Writer</span> (Write News Only), or delete accounts.
        </p>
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

      <div className="rounded-3xl border border-slate-200 bg-white p-6 shadow-sm overflow-hidden">
        <h3 className="font-bold text-slate-800 text-base mb-4">All Registered Users</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 text-xs font-bold uppercase tracking-wider text-slate-400">
                <th className="pb-3 pl-2">Name</th>
                <th className="pb-3">Email</th>
                <th className="pb-3">Role</th>
                <th className="pb-3">Registered At</th>
                <th className="pb-3 text-right pr-2">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-sm text-slate-700">
              {users.map((user) => (
                <tr key={user.id} className="hover:bg-slate-50/50 transition-colors">
                  <td className="py-4 pl-2 font-bold text-slate-800">
                    <div className="flex items-center gap-3">
                      <div className="h-9 w-9 rounded-xl bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center font-bold text-indigo-600 text-xs shrink-0">
                        {user.name?.charAt(0).toUpperCase() || "U"}
                      </div>
                      <span>
                        {user.name} {user.id === currentUserId && <span className="text-xs text-indigo-500 font-medium">(Your Account)</span>}
                      </span>
                    </div>
                  </td>
                  <td className="py-4 font-mono text-xs text-slate-500">{user.email}</td>
                  <td className="py-4">
                    <span className={`inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-bold border ${
                      user.role === "admin"
                        ? "bg-indigo-50 border-indigo-100 text-indigo-600"
                        : "bg-slate-100 border-slate-200 text-slate-500"
                    }`}>
                      {user.role === "admin" ? "Admin" : "Writer"}
                    </span>
                  </td>
                  <td className="py-4 text-xs text-slate-400">
                    {new Date(user.createdAt).toLocaleDateString("en-US")}
                  </td>
                  <td className="py-4 text-right pr-2">
                    <div className="flex justify-end gap-2">
                      <button
                        onClick={() => handleRoleToggle(user.id, user.role)}
                        disabled={loading || user.id === currentUserId}
                        className={`rounded-xl border px-3 py-1.5 text-xs font-semibold transition-all flex items-center gap-1.5 ${
                          user.id === currentUserId
                            ? "opacity-40 cursor-not-allowed bg-slate-50 text-slate-400 border-slate-200"
                            : "bg-white border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-indigo-600"
                        }`}
                        title="Toggle user role"
                      >
                        <UserCheck className="h-3.5 w-3.5" />
                        <span>Toggle Role</span>
                      </button>
                      <button
                        onClick={() => handleDelete(user.id)}
                        disabled={loading || user.id === currentUserId}
                        className={`rounded-xl border p-2 transition-all ${
                          user.id === currentUserId
                            ? "opacity-40 cursor-not-allowed bg-slate-50 text-slate-400 border-slate-200"
                            : "bg-white border-rose-200 text-rose-600 hover:bg-rose-50 hover:border-rose-300"
                        }`}
                        title="Delete user"
                      >
                        <Trash2 className="h-3.5 w-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
