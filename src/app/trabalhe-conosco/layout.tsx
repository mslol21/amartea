import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Trabalhe conosco | Clínica Amar-TEA",
  description: "Informações para profissionais interessados na Clínica Amar-TEA, em Suzano.",
  alternates: { canonical: "/trabalhe-conosco" },
  robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
  openGraph: {
    title: "Trabalhe conosco | Clínica Amar-TEA",
    description: "Informações para profissionais interessados na Clínica Amar-TEA, em Suzano.",
    url: "/trabalhe-conosco", type: "website", siteName: "Clínica Amar-TEA",
    images: ["/clinica.jpeg"],
  },
  twitter: { card: "summary_large_image", title: "Trabalhe conosco | Clínica Amar-TEA", description: "Informações para profissionais interessados na Amar-TEA.", images: ["/clinica.jpeg"] },
};

export default function CareersLayout({ children }: { children: React.ReactNode }) {
  return children;
}
