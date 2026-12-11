import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { basePath } from "@/base-path";
import { JsonLd } from "@/components/json-ld";
import { BrowserFrame, PhoneFrame } from "@/components/product-frames";
import { SITE_URL } from "@/site";
import { WEBINAR } from "./webinar";
import { WebinarForm } from "./webinar-form";

// Page d'annonce et d'inscription du webinaire, à l'adresse courte
// pamoio.com/webinaire, faite pour être partagée (LinkedIn, e-mails).
// Elle partage la mise en page sans en-tête de /beta. En français seulement.
export const metadata: Metadata = {
  title: `Webinaire Pamoio du ${WEBINAR.shortDate}`,
  description: `Webinaire gratuit pour les soignants, ${WEBINAR.label}. 45 minutes pour outiller le suivi de vos patients entre les consultations, avec une démonstration de Pamoio.`,
  alternates: { canonical: "/webinaire" },
  openGraph: {
    type: "website",
    url: "/webinaire",
    siteName: "Pamoio",
    locale: "fr_FR",
    title: `Webinaire Pamoio, ${WEBINAR.shortDate} à 19h`,
    description: `${WEBINAR.title}. ${WEBINAR.subtitle} Gratuit, en ligne, 45 minutes.`,
    images: [{ url: "/og.png", width: 1200, height: 630 }],
  },
  twitter: { card: "summary_large_image" },
};

const PROGRAM = [
  {
    title: "Ce qui se perd entre deux consultations",
    text: "Exercices non faits, ressenti oublié, moments difficiles non signalés : ce qui échappe au suivi, à partir d’un cas concret.",
  },
  {
    title: "Démonstration de Pamoio en direct",
    text: "Vous ouvrez un outil à votre patient, il le remplit sur son téléphone, vous retrouvez l’essentiel avant de le revoir. Sur des données fictives.",
  },
  {
    title: "Vos questions",
    text: "Confidentialité, hébergement des données, tarifs : posez vos questions dans le chat, ou dès maintenant en vous inscrivant.",
  },
];

const PRACTICAL = [
  {
    title: "En ligne et gratuit",
    text: "Le lien de connexion vous est envoyé par e-mail après votre inscription, puis rappelé la veille.",
  },
];

const eventSchema = {
  "@context": "https://schema.org",
  "@type": "Event",
  name: "Webinaire Pamoio",
  description: WEBINAR.subtitle,
  startDate: WEBINAR.startDate,
  endDate: WEBINAR.endDate,
  eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
  eventStatus: "https://schema.org/EventScheduled",
  inLanguage: "fr",
  isAccessibleForFree: true,
  location: { "@type": "VirtualLocation", url: `${SITE_URL}/webinaire` },
  organizer: { "@type": "Organization", name: "Pamoio", url: SITE_URL },
  offers: {
    "@type": "Offer",
    price: 0,
    priceCurrency: "EUR",
    availability: "https://schema.org/InStock",
    url: `${SITE_URL}/webinaire`,
  },
};

export default function WebinarPage() {
  return (
    <div className="bg-surface text-on-surface">
      <JsonLd data={eventSchema} />

      <header className="bg-ink text-on-ink">
        <div className="mx-auto max-w-5xl px-4 pt-6 pb-14 sm:px-8 sm:pt-8 sm:pb-20">
          <div className="flex items-center justify-between gap-4">
            <Link href="/fr" className="flex items-center gap-2.5">
              <Image
                src={`${basePath}/brand/pamoio-symbole-nav.svg`}
                alt=""
                width={30}
                height={30}
              />
              <span className="text-[19px]">Pamoio</span>
            </Link>
            <span className="rounded-full border border-white/15 px-3 py-1 text-[13px] text-on-ink/75">
              11 janvier, 19h
            </span>
          </div>

          <p className="mt-16 inline-flex items-center gap-2.5 rounded-full bg-accent px-4 py-1.5 text-[15px] font-medium text-ink sm:mt-24">
            <span aria-hidden className="size-2 rounded-full bg-ink" />
            Webinaire en ligne et gratuit
          </p>
          <h1 className="mt-6 max-w-3xl text-[40px] leading-[1.05] font-medium tracking-[-0.03em] text-balance sm:text-[60px]">
            {WEBINAR.title}
          </h1>
          <p className="mt-6 max-w-2xl text-[18px] leading-relaxed font-light text-on-ink/75 sm:text-[20px]">
            45 minutes pour les soignants :{" "}
            {WEBINAR.subtitle.charAt(0).toLowerCase() + WEBINAR.subtitle.slice(1, -1)},
            avec une démonstration en direct et vos questions.
          </p>

          <dl className="mt-10 grid max-w-2xl gap-3 sm:grid-cols-3">
            <Fact label="Date" value={WEBINAR.date} />
            <Fact label="Heure de Paris" value={WEBINAR.time} />
            <Fact label="Où" value="En ligne, gratuit" />
          </dl>

          <div className="mt-10 flex flex-wrap gap-3">
            <a
              href="#inscription"
              className="inline-flex h-12 items-center rounded-full bg-on-ink px-7 text-[16px] font-medium text-ink transition-transform hover:-translate-y-0.5"
            >
              Je m’inscris
            </a>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-5xl px-4 py-16 sm:px-8 sm:py-24">
        {/* Ce que montre la démonstration : l'outil du praticien, l'app du patient. */}
        <section aria-label="Aperçu de Pamoio" className="mb-20 sm:mb-28">
          <div className="relative">
          <div className="overflow-hidden rounded-[28px] bg-primary-container px-[5%] pt-[5%] pb-[16%] sm:pb-[5%]">
            <BrowserFrame
              src="praticien-vue-ensemble.png"
              alt="L’outil du praticien sur ordinateur : vue d’ensemble d’un patient de démonstration"
              intrinsic={[1600, 1000]}
              className="w-full sm:w-[82%]"
            />
          </div>
          <div className="absolute right-[4%] -bottom-[6%] w-[30%] max-w-[200px] sm:right-[5%] sm:bottom-[6%] sm:w-[22%]">
            {/* `!w-full` : la largeur suit le cadre ci-dessus, pas la largeur fixe du composant. */}
            <PhoneFrame
              src="accueil-patient.png"
              alt="L’application du patient sur téléphone : écran d’accueil"
              width={200}
              intrinsic={[720, 1468]}
              className="!w-full"
            />
          </div>
          </div>
          <div className="mt-6 flex flex-wrap gap-x-8 gap-y-1 text-[15px] text-on-surface-variant">
            <span>Sur ordinateur : l’outil du praticien</span>
            <span>Sur téléphone : l’application du patient</span>
          </div>
        </section>

        <section aria-labelledby="programme">
          <h2
            id="programme"
            className="text-[30px] leading-tight font-medium tracking-[-0.02em] text-on-surface-strong sm:text-[40px]"
          >
            Au programme
          </h2>
          {/* Une frise verticale : un point par étape, reliés par une ligne. */}
          <ol className="relative mt-10 grid max-w-2xl gap-8">
            <span
              aria-hidden
              className="absolute top-2 bottom-2 left-[7px] w-px bg-primary/25"
            />
            {PROGRAM.map((item) => (
              <li key={item.title} className="relative pl-9">
                <span
                  aria-hidden
                  className="absolute top-0.5 left-0 size-[15px] rounded-full border-[3px] border-surface bg-primary ring-1 ring-primary/30"
                />
                <h3 className="text-[19px] font-medium text-on-surface-strong">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-[16px] leading-[1.6] font-light">
                  {item.text}
                </p>
              </li>
            ))}
          </ol>
        </section>

        <section
          id="inscription"
          aria-labelledby="inscription-titre"
          className="mt-20 grid scroll-mt-8 gap-10 rounded-[28px] bg-primary-container p-6 sm:mt-28 sm:p-12 md:grid-cols-[1fr_1.1fr]"
        >
          <div>
            <h2
              id="inscription-titre"
              className="text-[30px] leading-tight font-medium tracking-[-0.02em] text-on-primary-container sm:text-[40px]"
            >
              Inscrivez-vous au webinaire
            </h2>
            <p className="mt-4 text-[17px] leading-relaxed font-light text-on-primary-container/85">
              {WEBINAR.date}, de {WEBINAR.time}, heure
              de Paris. Inscription gratuite, ouverte jusqu’au début du
              webinaire.
            </p>
            <ul className="mt-8 space-y-5">
              {PRACTICAL.map((item) => (
                <li key={item.title}>
                  <p className="text-[16px] font-medium text-on-primary-container">
                    {item.title}
                  </p>
                  <p className="mt-1 text-[15px] leading-relaxed font-light text-on-primary-container/85">
                    {item.text}
                  </p>
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl bg-surface p-6 shadow-[0_16px_40px_rgba(18,63,58,0.08)] sm:p-8">
            <WebinarForm />
          </div>
        </section>

        <footer className="mt-12 flex flex-wrap items-center justify-between gap-4 text-[15px] font-light text-on-surface-variant">
          <span>
            Pamoio, le suivi entre les consultations.{" "}
            <Link href="/fr/confidentialite" className="underline">
              Confidentialité
            </Link>
          </span>
          <Link href="/fr" className="font-normal text-primary hover:underline">
            Découvrir Pamoio
          </Link>
        </footer>
      </main>
    </div>
  );
}

function Fact({ label, value }: { label: string; value: string }) {
  return (
    <div className="rounded-2xl border border-white/15 px-5 py-4">
      <dt className="text-[13px] text-on-ink/60">{label}</dt>
      <dd className="mt-1 text-[17px] font-medium">{value}</dd>
    </div>
  );
}
