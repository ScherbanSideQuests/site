/**
 * Canonical company facts. Every surface reads from here so the legal
 * name renders identically everywhere — Stripe's business verification
 * compares the name on the website against the name on the account, so
 * this string must match the Stripe account exactly.
 *
 * Nothing here is inferred. Add a field only when it is verified fact.
 */
export const company = {
	legalName: 'Alberich Labs LLC',
	shortName: 'Alberich Labs',
	/** Christopher's own description of the business, grammar-corrected only. */
	summary: 'Running a portfolio of SaaS products using AI-enabled development.',
	email: 'hello@alberichlabs.com'
};
