"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { basePath } from "@/base-path";
import { DEMO_FORM } from "@/integrations";
import { GOOGLE_CALENDAR_URL, WEBINAR } from "./webinar";

type Status = "idle" | "sending" | "sent" | "error" | "tooMany";

// Mêmes bornes et même délai que la demande de démonstration (components/demo-form.tsx),
// dont l'inscription réutilise la route : l'équipe reçoit chaque inscription par e-mail.
const NAME_MAX = 120;
const QUESTION_MAX = 800;
const SEND_TIMEOUT_MS = 75_000;

const PROFESSIONS = [
  { value: "psychologist", label: "Psychologue" },
  { value: "psychiatrist", label: "Psychiatre" },
  { value: "advanced_practice_nurse", label: "Infirmier en pratique avancée" },
  { value: "nurse", label: "Infirmier" },
  { value: "general_practitioner", label: "Médecin généraliste" },
  { value: "organisation", label: "Structure" },
  { value: "other", label: "Autre" },
];

const FIELD =
  "h-12 w-full rounded-lg border border-outline bg-surface px-4 text-[16px] text-on-surface-strong placeholder:text-on-surface-variant focus:border-primary";

/** L'inscription au webinaire, envoyée à l'équipe comme une demande de démonstration. */
export function WebinarForm() {
  const [status, setStatus] = useState<Status>("idle");
  const [sentTo, setSentTo] = useState("");
  // Faux dans le HTML exporté : le bouton ne s'active qu'une fois le script chargé.
  const ready = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );

  // L'API s'endort sans trafic : on la réveille au premier geste dans le formulaire.
  const [touched, setTouched] = useState(false);
  useEffect(() => {
    if (!touched) return;
    fetch(new URL("/healthz", DEMO_FORM.endpoint), { mode: "no-cors" }).catch(() => {});
  }, [touched]);

  async function send(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const read = (key: string) => String(data.get(key) ?? "").trim();
    const email = read("email");
    const question = read("question");
    // Le préfixe permet à l'équipe de distinguer une inscription d'une demande de démo.
    const message = [
      `[Inscription webinaire] ${WEBINAR.label}`,
      question ? `Question : ${question}` : "",
    ]
      .filter(Boolean)
      .join("\n");
    setStatus("sending");
    try {
      const response = await fetch(DEMO_FORM.endpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: read("name"),
          email,
          profession: read("profession"),
          message,
          website: read("website"),
        }),
        signal: AbortSignal.timeout(SEND_TIMEOUT_MS),
      });
      if (response.ok) {
        setSentTo(email);
        setStatus("sent");
        window.umami?.track("webinaire-inscription");
      } else {
        setStatus(response.status === 429 ? "tooMany" : "error");
      }
    } catch {
      setStatus("error");
    }
  }

  const mailto = (
    <a
      href={`mailto:${DEMO_FORM.email}?subject=${encodeURIComponent(`Inscription au webinaire du ${WEBINAR.shortDate}`)}`}
      className="font-normal text-primary underline"
    >
      {DEMO_FORM.email}
    </a>
  );

  if (status === "sent") {
    return (
      <div role="status">
        <h3 className="text-[24px] font-medium text-on-surface-strong">
          Vous êtes inscrit.
        </h3>
        <p className="mt-3 text-[16px] leading-relaxed font-light">
          Nous vous enverrons le lien de connexion à {sentTo} avant le
          webinaire, puis un rappel la veille.
        </p>
        <div className="mt-6 flex flex-wrap gap-3">
          <a
            href={GOOGLE_CALENDAR_URL}
            target="_blank"
            rel="noopener"
            className="inline-flex h-12 items-center rounded-lg bg-primary px-6 text-[15px] font-medium text-on-primary transition-opacity hover:opacity-90"
          >
            Ajouter à Google Agenda
          </a>
          <a
            href={`${basePath}${WEBINAR.ics}`}
            download
            className="inline-flex h-12 items-center rounded-lg border border-outline px-6 text-[15px] font-medium text-on-surface-strong transition-colors hover:bg-primary-container"
          >
            Autre agenda (Apple, Outlook)
          </a>
        </div>
        <p className="mt-6 text-[15px] leading-relaxed font-light text-on-surface-variant">
          Un confrère pourrait être intéressé&nbsp;? Transmettez-lui
          simplement l’adresse pamoio.com/webinaire.
        </p>
      </div>
    );
  }

  return (
    <form method="post" onSubmit={send} onFocus={() => setTouched(true)} className="relative">
      <div className="space-y-3">
        <input
          name="name"
          required
          maxLength={NAME_MAX}
          autoComplete="name"
          aria-label="Prénom et nom"
          placeholder="Prénom et nom"
          className={FIELD}
        />
        <input
          name="email"
          type="email"
          required
          maxLength={320}
          pattern="[^\s@]+@[^\s@]+\.[^\s@]+"
          autoComplete="email"
          aria-label="E-mail"
          placeholder="E-mail"
          className={FIELD}
        />
        <select
          name="profession"
          required
          defaultValue=""
          aria-label="Métier"
          className={`${FIELD} invalid:text-on-surface-variant`}
        >
          <option value="" disabled>
            Métier
          </option>
          {PROFESSIONS.map((profession) => (
            <option key={profession.value} value={profession.value}>
              {profession.label}
            </option>
          ))}
        </select>
        <textarea
          name="question"
          rows={3}
          maxLength={QUESTION_MAX}
          aria-label="Une question pour le webinaire (facultatif)"
          placeholder="Une question pour le webinaire (facultatif)"
          className={`block py-3 ${FIELD.replace("h-12 ", "")}`}
        />
        {/* Champ piège : hors écran et hors tabulation, seul un robot le remplit. */}
        <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
          <label>
            Website
            <input name="website" tabIndex={-1} autoComplete="off" />
          </label>
        </div>
        <button
          type="submit"
          disabled={!ready || status === "sending"}
          className="h-12 w-full rounded-lg bg-primary px-6 text-[15px] font-medium text-on-primary transition-opacity hover:opacity-90 disabled:opacity-60"
        >
          {status === "sending" ? "Inscription en cours, jusqu'à une minute…" : "Je m’inscris"}
        </button>
      </div>
      <p className="mt-3 text-[13px] leading-relaxed font-light text-on-surface-variant">
        Votre adresse sert uniquement à vous envoyer le lien, le rappel et le
        replay. Ne mentionnez aucune information sur vos patients.
      </p>
      <p role="alert" className="mt-3 text-[15px] leading-relaxed empty:mt-0">
        {status === "error" || status === "tooMany" ? (
          <>
            {status === "tooMany"
              ? "Trop de demandes depuis votre connexion. Réessayez plus tard ou écrivez-nous à"
              : "L’inscription n’a pas abouti. Écrivez-nous à"}{" "}
            {mailto}
          </>
        ) : null}
      </p>
      <noscript>
        <p className="mt-3 text-[15px]">
          Le formulaire demande JavaScript. Pour vous inscrire, écrivez-nous à{" "}
          {mailto}
        </p>
      </noscript>
    </form>
  );
}
