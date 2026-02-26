import { use } from "react";
import { setRequestLocale } from "next-intl/server";
import { ProfilePageClient } from "./ProfilePageClient";

type Props = {
  params: Promise<{ locale: string }>;
};

export default function ProfilePage({ params }: Props) {
  const { locale } = use(params);
  setRequestLocale(locale);

  return <ProfilePageClient />;
}
