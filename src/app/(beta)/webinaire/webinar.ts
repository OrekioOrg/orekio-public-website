// Le prochain webinaire. Pour une nouvelle session, changer ces valeurs et le
// fichier .ics de public/webinaire/.
export const WEBINAR = {
  title: "Ce qui se passe entre deux séances",
  subtitle: "Outiller le suivi de vos patients sans y passer vos soirées.",
  /** Date et heure de Paris, en toutes lettres. */
  date: "Lundi 11 janvier 2027",
  time: "19h00 à 19h45",
  shortDate: "11 janvier 2027",
  label: "lundi 11 janvier 2027 à 19h (heure de Paris)",
  /** Début, en heure de Paris (UTC+1 en janvier). */
  startDate: "2027-01-11T19:00:00+01:00",
  endDate: "2027-01-11T19:45:00+01:00",
  ics: "/webinaire/pamoio-webinaire-11-janvier-2027.ics",
} as const;
