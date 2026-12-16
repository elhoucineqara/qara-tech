/* Number, money and date formatting shared by the admin pages (French locale). */

export const fmt = (n: number) => n.toLocaleString('fr-FR');

export function money(n: number, currency: string): string {
	try {
		return new Intl.NumberFormat('fr-FR', { style: 'currency', currency, maximumFractionDigits: n % 1 === 0 ? 0 : 2 }).format(n);
	} catch {
		return `${fmt(n)} ${currency}`;
	}
}

export const dateTime = (iso: string) =>
	iso ? new Date(iso).toLocaleString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' }) : '';

export const dateShort = (iso: string) => (iso ? new Date(iso).toLocaleDateString('fr-FR', { day: '2-digit', month: 'short', year: 'numeric' }) : '');

export const dayLabel = (day: string) => new Date(day + 'T00:00:00').toLocaleDateString('fr-FR', { day: '2-digit', month: 'short' });

export const flag = (code: string) =>
	!code || code === 'XX' || code.length !== 2 ? '🌍' : String.fromCodePoint(...[...code.toUpperCase()].map((c) => 127397 + c.charCodeAt(0)));

/** "+12 %" / "-5 %" against the previous period, or null when there is nothing to compare. */
export function trendPct(now: number, before: number): number | null {
	return before > 0 ? Math.round(((now - before) / before) * 100) : null;
}
