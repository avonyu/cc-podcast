"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Loader2, User, Save, LogOut } from "lucide-react";
import { useAuthStore, usePodcastStore } from "@/stores";
import { authClient, signOut } from "@/lib/auth-client";

export function ProfilePageClient() {
  const router = useRouter();
  const t = useTranslations("profile");
  const { user, setUser } = useAuthStore();
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [name, setName] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    const checkSession = async () => {
      try {
        const { data: session } = await authClient.getSession();
        if (!session?.user) {
          router.push("/");
          return;
        }
        setUser({
          id: session.user.id,
          email: session.user.email,
          name: session.user.name,
          image: session.user.image ?? undefined,
        });
        setName(session.user.name || "");
      } catch {
        router.push("/");
      } finally {
        setLoading(false);
      }
    };

    checkSession();
  }, [router, setUser]);

  const handleUpdateProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    setSaving(true);
    setSuccess("");

    try {
      const { data, error } = await authClient.updateUser({
        name: name.trim() || undefined,
      });

      if (error) {
        throw new Error(error.message || "Failed to update profile");
      }

      if (data && "user" in data && data.user) {
        const updatedUser = data.user as { id: string; email: string; name: string | null; image: string | null };
        setUser({
          id: updatedUser.id,
          email: updatedUser.email,
          name: updatedUser.name ?? undefined,
          image: updatedUser.image ?? undefined,
        });
        setSuccess(t("success"));
      }
    } catch (err) {
      setSuccess("");
      console.error(err);
    } finally {
      setSaving(false);
    }
  };

  const handleSignOut = async () => {
    await signOut();
    useAuthStore.getState().clearAuth();
    usePodcastStore.getState().clearPodcastState();
    router.push("/");
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin" />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <main className="container mx-auto px-4 py-8">
        <div className="mx-auto max-w-2xl">
          {/* Page Header */}
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-foreground">{t("title")}</h1>
            <p className="mt-2 text-muted-foreground">
              {t("subtitle")}
            </p>
          </div>

          {success && (
            <div className="mb-6 p-3 text-sm text-green-600 bg-green-50 rounded-md">
              {success}
            </div>
          )}

          {/* Profile Form */}
          <div className="space-y-8">
            {/* Avatar Section */}
            <div className="flex items-center gap-6">
              <div className="h-24 w-24 rounded-full bg-muted flex items-center justify-center overflow-hidden shrink-0">
                {user?.image ? (
                  <img
                    src={user.image}
                    alt="Avatar"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <User className="h-12 w-12 text-muted-foreground" />
                )}
              </div>
              <div>
                <h2 className="text-lg font-semibold">{user?.name || "User"}</h2>
                <p className="text-sm text-muted-foreground">{user?.email}</p>
              </div>
            </div>

            {/* Form Fields */}
            <form onSubmit={handleUpdateProfile} className="space-y-6">
              <div className="grid gap-6 md:grid-cols-2">
                <div className="space-y-2">
                  <Label htmlFor="email">{t("email")}</Label>
                  <Input
                    id="email"
                    type="email"
                    value={user?.email || ""}
                    disabled
                    className="bg-muted"
                  />
                  <p className="text-xs text-muted-foreground">
                    {t("emailDisabled")}
                  </p>
                </div>

                <div className="space-y-2">
                  <Label htmlFor="name">{t("name")}</Label>
                  <Input
                    id="name"
                    type="text"
                    placeholder={t("namePlaceholder")}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                  />
                </div>
              </div>

              {/* Account Info */}
              <div className="pt-4 border-t">
                <p className="text-sm text-muted-foreground">
                  {t("accountId")}: <span className="font-mono text-xs">{user?.id}</span>
                </p>
              </div>

              {/* Actions */}
              <div className="flex gap-4 pt-4">
                <Button type="submit" disabled={saving}>
                  {saving ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Saving...
                    </>
                  ) : (
                    <>
                      <Save className="mr-2 h-4 w-4" />
                      {t("save")}
                    </>
                  )}
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  onClick={handleSignOut}
                >
                  <LogOut className="mr-2 h-4 w-4" />
                  {t("signOut")}
                </Button>
              </div>
            </form>
          </div>
        </div>
      </main>
    </div>
  );
}
