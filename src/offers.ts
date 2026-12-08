// L'offre commerciale, seule source du site : les textes fr et en s'en déduisent.
// La décision vit dans l'épic du tunnel (OrekioOrg/Pamoio#2378) et la spécification
// (§ 3.4) ; dans l'app, les plafonds dans `billing/domain/offers.ts` et les prix chez Stripe.
// Une offre qui change se change ici, et se confronte à ces deux endroits.

/**
 * Les prix sont en centimes, sans TVA : la vente est en franchise en base (TVA non applicable,
 * art. 293 B du CGI, OrekioOrg/Pamoio#2897). Ni TTC ni HT ne se disent.
 */
export const OFFERS = {
  zelai: { maxPatients: 30, month: 2999, year: 32989 },
  mendi: { month: 3999, year: 43989 },
  founders: {
    seats: 100,
    freeMonths: 2,
    /** Le tarif reste réservé ce nombre de jours après les mois gratuits (`FOUNDERS_TARIFF_GRACE_DAYS` dans l'app). */
    graceDays: 30,
    zelai: { month: 1999, year: 21989 },
    mendi: { month: 2999, year: 32989 },
  },
  /** Le mois gratuit après les places Fondateurs. */
  freeMonths: 1,
} as const;

/** « 29,99 € » */
export function eurFr(cents: number): string {
  return `${(cents / 100).toFixed(2).replace(".", ",")} €`;
}

/** « €29.99 » */
export function eurEn(cents: number): string {
  return `€${(cents / 100).toFixed(2)}`;
}
