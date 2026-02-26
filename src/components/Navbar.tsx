"use client";

import { useRouter } from "next/navigation";
import { useLocale, useTranslations } from "next-intl";
import { Button } from "@/components/ui/button";
import { Link } from "@/i18n/navigation";
import {
  Search,
  User,
  LogIn,
  LogOut,
  Upload,
  Sun,
  Moon,
  Compass,
  Radio,
  Globe,
} from "lucide-react";
import { useAuthStore } from "@/stores";
import { useSession, signOut as signOutAction } from "@/lib/auth-client";
import { useState, useEffect } from "react";
import { useTheme } from "next-themes";

export default function Navbar() {
  const router = useRouter();
  const locale = useLocale();
  const t = useTranslations("Navbar");
  const clearStore = useAuthStore((state) => state.clearAuth);
  const { data: session } = useSession();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const isLoading = false;
  const [searchQuery, setSearchQuery] = useState("");

  // 避免水合不匹配
  useEffect(() => {
    setMounted(true);
  }, []);

  const user = session?.user;

  const toggleTheme = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  const toggleLanguage = () => {
    const newLocale = locale === "en" ? "zh" : "en";
    // 切换到带locale前缀的路由
    const currentPath = window.location.pathname;
    // 如果当前在根路径，跳转到新的locale路径
    if (currentPath === "/" || currentPath === "") {
      router.push(`/${newLocale}`);
    } else {
      // 保持当前路径但切换locale
      const newPath = currentPath.replace(/^\/(en|zh)/, `/${newLocale}`);
      router.push(newPath || `/${newLocale}`);
    }
  };

  const handleSearch = (e: React.SubmitEvent) => {
    e.preventDefault();
    console.log("Searching for:", searchQuery);
  };

  const handleLogout = async () => {
    await signOutAction();
    clearStore();
    window.location.href = "/";
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-backdrop-filter:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-8">
          <Link href="/" className="flex items-center gap-2">
            <div className="h-8 w-8 rounded-lg bg-primary" />
            <span className="text-xl font-bold">PodcastHub</span>
          </Link>
          <nav className="hidden md:flex items-center gap-6">
            <Link
              href="/discover"
              className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
            >
              <Compass className="h-4 w-4" />
              {t("discover")}
            </Link>
            <Link
              href="/subscriptions"
              className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
            >
              <Radio className="h-4 w-4" />
              {t("subscriptions")}
            </Link>
            <Link
              href="/upload"
              className="flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
            >
              <Upload className="h-4 w-4" />
              {t("upload")}
            </Link>
          </nav>
        </div>

        <div className="flex items-center gap-4">
          <form onSubmit={handleSearch} className="hidden sm:flex items-center">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="search"
                placeholder={t("searchPlaceholder")}
                className="pl-10 pr-4 py-2 w-64 rounded-lg border bg-background text-sm focus:outline-none focus:ring-2 focus:ring-primary"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Button type="submit" variant="ghost" size="sm" className="ml-2">
              {t("search")}
            </Button>
          </form>

          <Button
            variant="ghost"
            size="sm"
            onClick={toggleTheme}
            className="gap-2"
            aria-label="Toggle theme"
          >
            {!mounted ? null : theme === "dark" ? (
              <Moon className="h-4 w-4" />
            ) : (
              <Sun className="h-4 w-4" />
            )}
          </Button>

          <Button
            key={locale}
            variant="ghost"
            size="sm"
            onClick={toggleLanguage}
            className="gap-2"
            aria-label="Toggle language"
          >
            <Globe className="h-4 w-4" />
            {locale.toUpperCase()}
          </Button>

          {isLoading ? (
            <div className="w-20 h-8 bg-muted animate-pulse rounded" />
          ) : user ? (
            <div className="flex items-center gap-3">
              <Link href="/profile">
                <Button variant="ghost" size="sm" className="gap-2">
                  <User className="h-4 w-4" />
                  {user.name || user.email}
                </Button>
              </Link>
              <Button
                variant="outline"
                size="sm"
                onClick={handleLogout}
                className="gap-2"
              >
                <LogOut className="h-4 w-4" />
                {t("logout")}
              </Button>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <Link href="/auth/login">
                <Button variant="ghost" size="sm" className="gap-2">
                  <LogIn className="h-4 w-4" />
                  {t("login")}
                </Button>
              </Link>
              <Link href="/auth/register">
                <Button size="sm">{t("signup")}</Button>
              </Link>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
