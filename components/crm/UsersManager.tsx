"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2, Key, AlertCircle } from "lucide-react";
import type { CrmUser } from "@/lib/crm/users";
import UserSourcesEditor from "@/components/crm/UserSourcesEditor";
import { useT } from "@/lib/crm/LangContext";

export default function UsersManager({ users: initialUsers }: { users: CrmUser[] }) {
  const router = useRouter();
  const t = useT();
  const [users, setUsers] = useState(initialUsers);
  const [name, setName] = useState("");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [creatingUser, setCreatingUser] = useState(false);
  const [error, setError] = useState("");
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const [resetingId, setResetingId] = useState<string | null>(null);
  const [newPassword, setNewPassword] = useState("");
  const [showResetPrompt, setShowResetPrompt] = useState<string | null>(null);

  async function createUser(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !username.trim() || !password.trim()) {
      setError(t("users.allFieldsRequired"));
      return;
    }

    setCreatingUser(true);
    setError("");
    try {
      const res = await fetch("/api/crm-users", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, username, password }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "failed to create user");
      }

      const newUser = await res.json();
      setUsers([...users, newUser]);
      setName("");
      setUsername("");
      setPassword("");
    } catch (err) {
      console.error("[UsersManager] failed to create user:", err);
      setError(err instanceof Error ? err.message : t("users.createError"));
    } finally {
      setCreatingUser(false);
    }
  }

  async function deleteUser(id: string) {
    if (!window.confirm(t("users.confirmDelete"))) return;

    setDeletingId(id);
    try {
      const res = await fetch(`/api/crm-users/${id}`, {
        method: "DELETE",
        headers: { "Content-Type": "application/json" },
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "failed to delete user");
      }

      setUsers(users.filter((u) => u.id !== id));
    } catch (err) {
      console.error("[UsersManager] failed to delete user:", err);
      alert(err instanceof Error ? err.message : t("users.deleteError"));
    } finally {
      setDeletingId(null);
    }
  }

  async function resetPassword() {
    if (!showResetPrompt || !newPassword.trim()) return;

    setResetingId(showResetPrompt);
    try {
      const res = await fetch(`/api/crm-users/${showResetPrompt}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ newPassword }),
      });

      if (!res.ok) {
        const data = await res.json();
        throw new Error(data.error || "failed to reset password");
      }

      setShowResetPrompt(null);
      setNewPassword("");
      alert(t("users.pwResetOk"));
    } catch (err) {
      console.error("[UsersManager] failed to reset password:", err);
      alert(err instanceof Error ? err.message : t("users.pwResetError"));
    } finally {
      setResetingId(null);
    }
  }

  return (
    <div className="space-y-6">
      {/* טבלת משתמשים */}
      <div className="overflow-x-auto rounded-2xl border border-crm-border bg-crm-surface shadow-card-light">
        <table className="w-full text-start text-sm">
          <thead className="border-b border-crm-border bg-slate-50 text-crm-muted">
            <tr>
              <th className="px-4 py-3 text-start font-medium">{t("users.name")}</th>
              <th className="px-4 py-3 text-start font-medium">{t("users.username")}</th>
              <th className="px-4 py-3 text-start font-medium">{t("users.role")}</th>
              <th className="px-4 py-3 text-start font-medium">{t("users.access")}</th>
              <th className="px-4 py-3 text-start font-medium">{t("users.actions")}</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr
                key={user.id}
                className="border-b border-crm-border last:border-0 hover:bg-slate-50"
              >
                <td className="px-4 py-3 text-slate-700">{user.name}</td>
                <td className="px-4 py-3 text-slate-700">{user.username}</td>
                <td className="px-4 py-3">
                  {user.isAdmin ? (
                    <span className="inline-block rounded-full bg-sky-100 px-2.5 py-0.5 text-xs font-medium text-sky-700">
                      {t("users.admin")}
                    </span>
                  ) : (
                    <span className="inline-block rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-700">
                      {t("users.regular")}
                    </span>
                  )}
                </td>
                <td className="px-4 py-3">
                  <UserSourcesEditor
                    userId={user.id}
                    isAdmin={user.isAdmin}
                    allowedSources={user.allowedSources}
                  />
                </td>
                <td className="px-4 py-3">
                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setShowResetPrompt(user.id)}
                      disabled={resetingId === user.id}
                      className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-lg border border-crm-border bg-crm-surface px-3 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-50 disabled:opacity-60"
                      title={t("users.resetPw")}
                    >
                      <Key className="h-3.5 w-3.5" />
                      {t("users.resetPw")}
                    </button>
                    <button
                      onClick={() => deleteUser(user.id)}
                      disabled={deletingId === user.id}
                      className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-lg border border-rose-200 bg-rose-50 px-3 text-xs font-medium text-rose-700 transition-colors hover:bg-rose-100 disabled:opacity-60"
                      title={t("users.delete")}
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                      {t("users.delete")}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Reset Password Prompt */}
      {showResetPrompt && (
        <div className="rounded-2xl border border-amber-200 bg-amber-50 p-4">
          <div className="flex items-start gap-3">
            <AlertCircle className="h-5 w-5 shrink-0 text-amber-700 mt-0.5" />
            <div className="flex-1">
              <h3 className="font-semibold text-amber-900">{t("users.resetPw")}</h3>
              <p className="mt-1 text-sm text-amber-800 mb-3">{t("users.resetPrompt")}</p>
              <input
                type="password"
                value={newPassword}
                onChange={(e) => setNewPassword(e.target.value)}
                placeholder={t("users.newPassword")}
                className="h-11 w-full rounded-lg border border-crm-border bg-white px-3 text-base text-slate-800 focus:outline-none focus:ring-2 focus:ring-sky-400"
              />
              <div className="mt-3 flex gap-2">
                <button
                  onClick={resetPassword}
                  disabled={!newPassword.trim() || resetingId === showResetPrompt}
                  className="inline-flex min-h-[44px] cursor-pointer items-center rounded-lg bg-amber-600 px-4 text-sm font-semibold text-white transition-colors hover:bg-amber-700 disabled:opacity-60"
                >
                  {resetingId === showResetPrompt ? t("users.updating") : t("users.updatePw")}
                </button>
                <button
                  onClick={() => {
                    setShowResetPrompt(null);
                    setNewPassword("");
                  }}
                  className="inline-flex min-h-[44px] cursor-pointer items-center rounded-lg border border-crm-border px-4 text-sm font-medium text-slate-700 transition-colors hover:bg-slate-50"
                >
                  {t("users.cancel")}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* טופס הוספת משתמש */}
      <div className="rounded-2xl border border-crm-border bg-crm-surface p-5 shadow-card-light">
        <h3 className="text-sm font-semibold text-slate-900">{t("users.addUserHeading")}</h3>
        <form onSubmit={createUser} className="mt-4 space-y-3">
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder={t("users.fullName")}
            disabled={creatingUser}
            className="h-11 w-full rounded-lg border border-crm-border bg-white px-3 text-base text-slate-800 placeholder-crm-muted focus:outline-none focus:ring-2 focus:ring-sky-400 disabled:opacity-60"
          />
          <input
            type="text"
            value={username}
            onChange={(e) => setUsername(e.target.value)}
            placeholder={t("users.username")}
            autoCapitalize="off"
            autoCorrect="off"
            disabled={creatingUser}
            className="h-11 w-full rounded-lg border border-crm-border bg-white px-3 text-base text-slate-800 placeholder-crm-muted focus:outline-none focus:ring-2 focus:ring-sky-400 disabled:opacity-60"
          />
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder={t("users.tempPassword")}
            disabled={creatingUser}
            className="h-11 w-full rounded-lg border border-crm-border bg-white px-3 text-base text-slate-800 placeholder-crm-muted focus:outline-none focus:ring-2 focus:ring-sky-400 disabled:opacity-60"
          />
          {error && (
            <p role="alert" className="flex items-center gap-1.5 text-sm text-rose-600">
              <AlertCircle className="h-3.5 w-3.5 shrink-0" />
              {error}
            </p>
          )}
          <button
            type="submit"
            disabled={creatingUser}
            className="inline-flex min-h-[44px] cursor-pointer items-center rounded-lg bg-sky-600 px-5 text-sm font-semibold text-white transition-colors hover:bg-sky-700 disabled:opacity-60 w-full justify-center sm:w-auto"
          >
            {creatingUser ? t("users.creating") : t("users.addUserBtn")}
          </button>
        </form>
      </div>
    </div>
  );
}
