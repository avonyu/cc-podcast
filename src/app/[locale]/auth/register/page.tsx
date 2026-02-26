import { use } from "react";
import { setRequestLocale } from "next-intl/server";
import { RegisterPageClient } from "./RegisterPageClient";

type Props = {
  params: Promise<{ locale: string }>;
};

export default function RegisterPage({ params }: Props) {
  const { locale } = use(params);
  setRequestLocale(locale);

  return <RegisterPageClient />;
}
