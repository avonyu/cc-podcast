import { useTranslations } from "next-intl";
import PodcastGrid from "@/components/PodcastGrid";
import SearchBar from "@/components/SearchBar";
import { Button } from "@/components/ui/button";
import { PlusCircle } from "lucide-react";
import Link from "next/link";

export default function Home({
  searchParams,
}: {
  searchParams?: Promise<{ page?: string; search?: string }>;
}) {
  const t = useTranslations("home");
  const year = 2026;

  return (
    <div className="min-h-screen bg-background font-sans">
      <main className="container mx-auto px-4 py-8">
        <div className="mb-8 flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h1 className="text-4xl font-bold tracking-tight text-foreground">
              {t("title")}
            </h1>
            <p className="mt-2 text-lg text-muted-foreground">
              {t("subtitle")}
            </p>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row">
            <SearchBar />
            <Link href="/upload">
              <Button className="gap-2">
                <PlusCircle className="h-4 w-4" />
                {t("uploadPodcast")}
              </Button>
            </Link>
          </div>
        </div>
        <PodcastGrid searchParams={searchParams} />
      </main>
      <footer className="mt-12 border-t py-6 text-center text-sm text-muted-foreground">
        <p>© {year} Podcast Platform. All rights reserved.</p>
      </footer>
    </div>
  );
}
