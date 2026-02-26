import { use } from "react";
import { setRequestLocale } from "next-intl/server";
import { LoginPageClient } from "./LoginPageClient";

type Props = {
  params: Promise<{ locale: string }>;
};

export default function LoginPage({ params }: Props) {
  const { locale } = use(params);
  setRequestLocale(locale);

  return <LoginPageClient />;
}
