import type { Metadata } from "next";

export const metadata: Metadata = {
  title:
    "ダナン青龍列車公式サイト | マッサージ・韓国式理容ケア料金・LINE予約",

  description:
    "ベトナム・ダナンの青龍列車公式サイト。マッサージ、韓国式理容ケア、A・B・Cコースの料金、店内写真、ご利用案内、LINE予約情報をご紹介します。",

  keywords: [
    "ダナン青龍列車",
    "ダナン青龍列車公式サイト",
    "青龍列車ダナン",
    "ダナンマッサージ",
    "ダナン韓国式マッサージ",
    "ダナン韓国式理容",
    "ダナン理容室",
    "ダナン床屋",
    "ダナンマッサージ料金",
    "ダナンマッサージ予約",
    "ダナンLINE予約",
    "ベトナムダナンマッサージ",
  ],

  alternates: {
    canonical: "https://danangcheongryong.com/ja",
    languages: {
      ko: "https://danangcheongryong.com/",
      "zh-CN": "https://danangcheongryong.com/zh",
      ja: "https://danangcheongryong.com/ja",
      "x-default": "https://danangcheongryong.com/",
    },
  },

  openGraph: {
    title:
      "ダナン青龍列車公式サイト | マッサージ・韓国式理容ケア・LINE予約",
    description:
      "ダナン青龍列車のA・B・Cコース料金、マッサージ、韓国式理容ケア、店内写真、LINE予約情報をご案内します。",
    url: "https://danangcheongryong.com/ja",
    siteName: "ダナン青龍列車",
    locale: "ja_JP",
    type: "website",
    images: [
      {
        url: "https://danangcheongryong.com/cheongryong-hero.png",
        width: 1672,
        height: 941,
        alt: "ダナン青龍列車公式サイト",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "ダナン青龍列車公式サイト",
    description:
      "ダナン青龍列車のマッサージ、韓国式理容ケア、コース料金、LINE予約情報。",
    images: [
      "https://danangcheongryong.com/cheongryong-hero.png",
    ],
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
    },
  },
};

export default function JapaneseLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <div lang="ja">{children}</div>;
}