import Image from "next/image";

export default function JapaneseHome() {
  const courses = [
    {
      name: "A コース",
      price: "1,600,000 VND",
      label: "BASIC",
      description:
        "マッサージまたは理容ケアを選べる基本コースです。",
    },
    {
      name: "B コース",
      price: "2,000,000 VND",
      label: "SIGNATURE",
      description:
        "青龍列車を代表するシグネチャーコースです。",
    },
    {
      name: "C コース",
      price: "3,000,000 VND",
      label: "PREMIUM",
      description:
        "スタッフの写真付きプロフィールを確認し、選択できるプレミアムコースです。",
    },
  ];

  const barberServices = [
    "シェービング",
    "洗顔",
    "角質ケア",
    "フェイスパック",
    "シャンプー",
    "耳掃除",
    "手足の爪のお手入れ",
  ];

  const gallery = [
    {
      src: "/interior-1.jpg",
      alt: "青龍列車が入る建物の外観",
    },
    {
      src: "/interior-2.jpg",
      alt: "青龍列車の待合スペース",
    },
    {
      src: "/interior-3.jpg",
      alt: "青龍列車のマッサージルーム",
    },
    {
      src: "/interior-4.jpg",
      alt: "青龍列車の受付",
    },
  ];

  const faqs = [
    {
      question: "A・B・Cコースの違いは何ですか？",
      answer:
        "Aコースは1,600,000 VND、Bコースは2,000,000 VND、Cコースは3,000,000 VNDです。コースによって利用方法やスタッフの担当方法が異なる場合があります。",
    },
    {
      question: "マッサージと理容ケアは選べますか？",
      answer:
        "はい。コースご利用時にマッサージまたは理容ケアをお選びいただけます。",
    },
    {
      question: "Cコースではスタッフを選べますか？",
      answer:
        "はい。Cコースでは写真付きプロフィールを確認してからお選びいただけます。",
    },
    {
      question: "A・Bコースでもスタッフを選べますか？",
      answer:
        "A・Bコースでは原則としてスタッフはお任せとなります。",
    },
    {
      question: "理容ケアにはどのようなサービスが含まれますか？",
      answer:
        "シェービング、洗顔、角質ケア、フェイスパック、シャンプー、耳掃除、手足の爪のお手入れなどが含まれます。",
    },
    {
      question: "予約方法を教えてください。",
      answer:
        "LINEでご来店希望日、人数、ご希望のコースをお知らせください。空き状況をご案内します。",
    },
    {
      question: "当日予約はできますか？",
      answer:
        "当日予約も可能ですが、空き状況によってご案内時間が異なります。ご来店前にLINEでご確認ください。",
    },
    {
      question: "体調や肌の状態に不安があっても利用できますか？",
      answer:
        "皮膚疾患や体調によって一部のサービスをご利用いただけない場合があります。事前にお知らせください。",
    },
  ];

  return (
    <main lang="ja" className="min-h-screen bg-[#06162b] text-white">

      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-[#d7ad58]/20 bg-[#06162b]/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-3 px-4 py-4 md:px-6">

          <a
            href="#top"
            className="text-xl font-black tracking-tight md:text-2xl"
          >
            <span className="text-[#e7c06e]">青龍列車</span>
          </a>

          <div className="flex flex-wrap items-center gap-3 sm:gap-4">

            <nav className="flex items-center gap-4 text-xs font-semibold text-gray-300 sm:gap-6 sm:text-sm">

              <a href="#price" className="transition hover:text-[#e7c06e]">
                料金
              </a>

              <a href="#gallery" className="transition hover:text-[#e7c06e]">
                店内
              </a>

              <a href="#service" className="transition hover:text-[#e7c06e]">
                サービス
              </a>

              <a href="#faq" className="transition hover:text-[#e7c06e]">
                FAQ
              </a>

            </nav>

            <a
              href="/"
              lang="ko"
              className="rounded-full border border-[#d7ad58]/40 px-3 py-2 text-xs font-black text-[#e7c06e]"
            >
              한국어
            </a>

            <a
              href="/zh"
              lang="zh"
              className="rounded-full border border-[#d7ad58]/40 bg-[#091d38] px-3 py-2 text-xs font-black text-[#e7c06e] transition hover:bg-[#d7ad58] hover:text-[#06162b]"
            >
              中文
            </a>

            <span
              aria-current="page"
              className="rounded-full bg-[#d7ad58] px-3 py-2 text-xs font-black text-[#06162b]"
            >
              日本語
            </span>

          </div>
        </div>
      </header>

      {/* HERO */}
      <section id="top" className="relative overflow-hidden">

        <Image
          src="/cheongryong-hero.png"
          alt="ダナン青龍列車のマッサージ・理容ケア"
          width={1672}
          height={941}
          priority
          className="h-[330px] w-full object-cover sm:h-[430px] md:h-[580px]"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-[#06162b]/80 via-[#06162b]/35 to-black/10" />

        <div className="absolute inset-0 flex items-end">
          <div className="mx-auto w-full max-w-6xl px-5 pb-8 md:px-6 md:pb-14">

            <div className="max-w-xl rounded-3xl border border-[#d7ad58]/25 bg-[#06162b]/75 p-5 shadow-2xl backdrop-blur-md md:p-8">

              <p className="text-xs font-black tracking-[0.3em] text-[#e7c06e]">
                DANANG CHEONGRYONG
              </p>

              <h1 className="mt-3 text-3xl font-black leading-tight md:text-5xl">
                ダナン青龍列車（チョンリョン）公式サイト
              </h1>

              <p className="mt-3 text-base text-gray-200 md:text-lg">
                マッサージ・理容ケアの料金・ご利用案内・ご予約
              </p>

              <div className="mt-6 flex flex-col gap-3 sm:flex-row">

                <a
                  href="#price"
                  className="rounded-xl bg-[#d7ad58] px-6 py-3 text-center font-black text-[#06162b] transition hover:bg-[#e8c676]"
                >
                  コース料金を見る
                </a>

                <a
                  href="https://line.me/ti/p/NBvMuW5ehT"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-xl bg-[#06C755] px-6 py-3 text-center font-black text-white transition hover:bg-[#05a849]"
                >
                  LINEで予約
                </a>

              </div>
            </div>
          </div>
        </div>
      </section>

      {/* INTRO */}
      <section>
        <div className="mx-auto max-w-6xl px-5 py-14 text-center md:px-6 md:py-20">

          <p className="text-xs font-black tracking-[0.3em] text-[#d7ad58]">
            CHEONGRYONG
          </p>

          <h2 className="mt-3 text-3xl font-black md:text-4xl">
            青龍列車のマッサージ・理容ケア
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-gray-300">
            マッサージと理容ケアを一か所で便利にご利用いただけるよう、コースやご利用方法をご案内します。
          </p>

        </div>
      </section>

      {/* PRICE */}
      <section
        id="price"
        className="border-y border-[#d7ad58]/15 bg-[#091d38]"
      >

        <div className="mx-auto max-w-6xl px-5 py-16 md:px-6 md:py-20">

          <div className="text-center">

            <p className="text-xs font-black tracking-[0.3em] text-[#d7ad58]">
              COURSE & PRICE
            </p>

            <h2 className="mt-3 text-3xl font-black md:text-4xl">
              コース・料金案内
            </h2>

            <p className="mt-4 text-gray-400">
              ご希望やご予算に合わせてコースをお選びください。
            </p>

          </div>

          <div className="mt-10 grid items-stretch gap-5 md:grid-cols-3">

            {courses.map((course) => (

              <div
                key={course.name}
                className="relative flex h-full flex-col overflow-hidden rounded-3xl border border-[#d7ad58]/25 bg-[#06162b] p-6 shadow-xl"
              >

                {course.label === "SIGNATURE" && (
                  <div className="absolute right-4 top-4 rounded-full bg-[#d7ad58] px-3 py-1 text-xs font-black text-[#06162b]">
                    BEST
                  </div>
                )}

                <p className="text-xs font-black tracking-[0.2em] text-[#d7ad58]">
                  {course.label}
                </p>

                <h3 className="mt-3 text-3xl font-black">
                  {course.name}
                </h3>

                <p className="mt-5 text-3xl font-black text-[#e7c06e]">
                  {course.price}
                </p>

                <p className="mt-5 min-h-[60px] text-sm leading-7 text-gray-400">
                  {course.description}
                </p>

                <a
                  href="https://line.me/ti/p/NBvMuW5ehT"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-auto block rounded-xl bg-[#06C755] px-5 py-3 text-center font-bold text-white transition hover:bg-[#05a849]"
                >
                  LINEで予約
                </a>

              </div>

            ))}

          </div>

          <div className="mt-7 rounded-2xl border border-[#d7ad58]/20 bg-[#06162b] p-5 text-center">

            <p className="text-sm leading-7 text-gray-300">
              コースご利用時にマッサージまたは理容ケアをお選びいただけます。
            </p>

          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section id="gallery">

        <div className="mx-auto max-w-6xl px-5 py-16 md:px-6 md:py-20">

          <p className="text-xs font-black tracking-[0.3em] text-[#d7ad58]">
            GALLERY
          </p>

          <h2 className="mt-3 text-3xl font-black md:text-4xl">
            店内・施設のご案内
          </h2>

          <p className="mt-4 max-w-2xl leading-7 text-gray-400">
            青龍列車が入る建物の外観と店内の様子を写真でご覧ください。
          </p>

          <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">

            {gallery.map((image) => (

              <div
                key={image.src}
                className="group overflow-hidden rounded-2xl border border-[#d7ad58]/20 bg-[#091d38]"
              >

                <Image
                  src={image.src}
                  alt={image.alt}
                  width={700}
                  height={700}
                  className="h-52 w-full object-cover transition duration-500 group-hover:scale-105 md:h-72"
                />

              </div>

            ))}

          </div>
        </div>
      </section>

      {/* BARBER SERVICE */}
      <section
        id="service"
        className="border-y border-[#d7ad58]/15 bg-[#091d38]"
      >

        <div className="mx-auto max-w-6xl px-5 py-16 md:px-6 md:py-20">

          <p className="text-xs font-black tracking-[0.3em] text-[#d7ad58]">
            BARBER SERVICE
          </p>

          <h2 className="mt-3 text-3xl font-black">
            理容ケアに含まれるサービス
          </h2>

          <p className="mt-4 max-w-2xl leading-7 text-gray-400">
            旅行中にも気軽に利用できる、さまざまな身だしなみケアが含まれます。
          </p>

          <div className="mt-8 grid grid-cols-2 gap-3 md:grid-cols-4">

            {barberServices.map((service) => (

              <div
                key={service}
                className="rounded-2xl border border-[#d7ad58]/20 bg-[#06162b] px-4 py-5 text-center font-bold text-gray-200"
              >
                {service}
              </div>

            ))}

          </div>
        </div>
      </section>

      {/* STAFF */}
      <section>

        <div className="mx-auto max-w-6xl px-5 py-16 md:px-6 md:py-20">

          <p className="text-xs font-black tracking-[0.3em] text-[#d7ad58]">
            STAFF GUIDE
          </p>

          <h2 className="mt-3 text-3xl font-black">
            スタッフについて
          </h2>

          <div className="mt-8 grid gap-4 md:grid-cols-2">

            <div className="rounded-2xl border border-[#d7ad58]/20 bg-[#091d38] p-6">

              <p className="text-sm font-black text-[#d7ad58]">
                A · B コース
              </p>

              <p className="mt-2 text-lg font-bold">
                担当スタッフはお任せ
              </p>

            </div>

            <div className="rounded-2xl border border-[#d7ad58]/20 bg-[#091d38] p-6">

              <p className="text-sm font-black text-[#d7ad58]">
                C コース
              </p>

              <p className="mt-2 text-lg font-bold">
                写真付きプロフィールから選択可能
              </p>

            </div>

          </div>

          <p className="mt-5 text-sm leading-7 text-gray-400">
            マッサージと理容ケアでは担当スタッフが異なる場合があります。
          </p>

        </div>
      </section>

      {/* FAQ */}
      <section
        id="faq"
        className="border-y border-[#d7ad58]/15 bg-[#091d38]"
      >

        <div className="mx-auto max-w-6xl px-5 py-16 md:px-6 md:py-20">

          <p className="text-xs font-black tracking-[0.3em] text-[#d7ad58]">
            FAQ
          </p>

          <h2 className="mt-3 text-3xl font-black md:text-4xl">
            よくあるご質問
          </h2>

          <p className="mt-4 max-w-2xl leading-7 text-gray-400">
            ご来店前によくいただくご質問をまとめました。
          </p>

          <div className="mt-8 space-y-4">

            {faqs.map((faq) => (

              <div
                key={faq.question}
                className="rounded-2xl border border-[#d7ad58]/20 bg-[#06162b] p-5 md:p-6"
              >

                <h3 className="font-bold leading-7 text-[#e7c06e]">
                  Q. {faq.question}
                </h3>

                <p className="mt-3 text-sm leading-7 text-gray-300">
                  A. {faq.answer}
                </p>

              </div>

            ))}

          </div>
        </div>
      </section>

      {/* NOTICE */}
      <section id="notice">

        <div className="mx-auto max-w-6xl px-5 py-16 md:px-6 md:py-20">

          <p className="text-xs font-black tracking-[0.3em] text-[#d7ad58]">
            NOTICE
          </p>

          <h2 className="mt-3 text-3xl font-black">
            ご利用前の注意事項
          </h2>

          <div className="mt-8 space-y-3">

            <div className="rounded-2xl border border-[#d7ad58]/20 bg-[#091d38] p-5 text-sm leading-7 text-gray-300">
              皮膚疾患や肌の状態によって、一部のサービスをご利用いただけない場合があります。
            </div>

            <div className="rounded-2xl border border-[#d7ad58]/20 bg-[#091d38] p-5 text-sm leading-7 text-gray-300">
              体調や施術歴など、サービスに影響する可能性のある事項は事前にお知らせください。
            </div>

            <div className="rounded-2xl border border-[#d7ad58]/20 bg-[#091d38] p-5 text-sm leading-7 text-gray-300">
              当日の状況やご利用条件によって、プログラム内容が一部変更される場合があります。
            </div>

          </div>
        </div>
      </section>

            {/* RESERVATION */}
      <section id="reservation" className="bg-[#091d38]">
        <div className="mx-auto max-w-6xl px-5 py-16 md:px-6 md:py-20">

          <div className="rounded-3xl border border-[#d7ad58]/30 bg-[#06162b] p-7 text-center shadow-2xl md:p-12">

            <p className="text-xs font-black tracking-[0.3em] text-[#d7ad58]">
              RESERVATION
            </p>

            <h2 className="mt-3 text-3xl font-black md:text-4xl">
              青龍列車のご予約・お問い合わせ
            </h2>

            <p className="mx-auto mt-4 max-w-xl leading-7 text-gray-400">
              ご来店希望日、人数、ご希望のコースをお知らせください。空き状況をご案内します。
            </p>

            <a
              href="https://line.me/ti/p/NBvMuW5ehT"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-7 inline-block w-full rounded-xl bg-[#06C755] px-8 py-4 font-black text-white transition hover:bg-[#05a849] sm:w-auto"
            >
              LINEで予約・お問い合わせ
            </a>

            {/* LINE ID */}
            <div className="mx-auto mt-6 max-w-sm rounded-2xl border border-[#d7ad58]/30 bg-[#091d38] p-5">

              <p className="text-sm font-bold tracking-widest text-gray-300">
                LINE ID
              </p>

              <p className="mt-2 select-all text-2xl font-black text-[#e7c06e]">
                danangking
              </p>

              <p className="mt-3 text-sm leading-6 text-gray-400">
                LINE IDで友だち検索も可能です。
              </p>

            </div>

            {/* LINE QR CODE */}
            <div className="mx-auto mt-6 w-fit rounded-2xl bg-white p-3">

              <Image
                src="/line-qr.png"
                alt="青龍列車 LINE ID danangking 友だち追加用QRコード"
                width={180}
                height={180}
              />

            </div>

            <p className="mt-4 text-sm leading-7 text-gray-300">
              QRコードを読み取るか、LINE IDで検索して友だち追加してください。
            </p>

            <p className="mt-2 text-sm text-gray-400">
              LINEからお気軽にお問い合わせください。
            </p>

          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#d7ad58]/15 bg-[#06162b] py-8 text-center text-sm text-gray-500">
        © 2026 青龍列車. All Rights Reserved.
      </footer>

      {/* FLOATING LINE BUTTON */}
      <a
        href="https://line.me/ti/p/NBvMuW5ehT"
        target="_blank"
        rel="noopener noreferrer"
        aria-label="LINEで予約・お問い合わせ"
        className="fixed bottom-5 right-4 z-50 flex items-center gap-3 rounded-full bg-[#06C755] px-5 py-3 font-bold text-white shadow-xl transition hover:bg-[#05b34c]"
      >
        <span className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-xs font-bold text-[#06C755]">
          LINE
        </span>
        <span className="text-sm">
          LINEで予約
        </span>
      </a>

    </main>
  );
}