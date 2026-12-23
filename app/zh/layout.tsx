import type { Metadata } from "next";

export const metadata: Metadata = {
  title: {
    absolute:
      "岘港青龙列车官方网站 | 按摩·韩式理发护理价格及微信预约",
  },

  description:
    "岘港青龙列车官方网站。提供按摩、韩式理发护理、A·B·C套餐价格、店内环境、使用指南及微信预约信息。微信号：dananghyun。",

  keywords: [
    "岘港青龙列车",
    "青龙列车岘港",
    "岘港青龙列车官网",
    "岘港按摩",
    "岘港韩式理发",
    "岘港韩式理发护理",
    "青龙列车按摩",
    "青龙列车价格",
    "青龙列车预约",
    "岘港按摩价格",
    "岘港按摩预约",
    "岘港微信预约",
  ],

  alternates: {
    canonical: "https://danangcheongryong.com/zh",
    languages: {
      ko: "https://danangcheongryong.com",
      "zh-CN": "https://danangcheongryong.com/zh",
      ja: "https://danangcheongryong.com/ja",
      "x-default": "https://danangcheongryong.com",
    },
  },

  openGraph: {
    title: "岘港青龙列车官方网站 | 按摩·韩式理发护理及微信预约",
    description:
      "查看岘港青龙列车A·B·C套餐价格、按摩及韩式理发护理、店内环境和微信预约信息。",
    url: "https://danangcheongryong.com/zh",
    siteName: "岘港青龙列车",
    locale: "zh_CN",
    alternateLocale: ["ko_KR", "ja_JP"],
    type: "website",
    images: [
      {
        url: "/cheongryong-hero.png",
        width: 1672,
        height: 941,
        alt: "岘港青龙列车官方网站",
      },
    ],
  },

  twitter: {
    card: "summary_large_image",
    title: "岘港青龙列车官方网站",
    description:
      "岘港青龙列车按摩、韩式理发护理、套餐价格及微信预约信息。",
    images: ["/cheongryong-hero.png"],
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

export default function ChineseLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return <div lang="zh-CN">{children}</div>;
}