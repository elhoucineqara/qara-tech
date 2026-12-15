/** A cell that starts with = + - or @ would be run as a formula by spreadsheets: neutralise it. */
export function csvCell(v: unknown): string {
	let t = String(v ?? '');
	if (/^[=+\-@\t\r]/.test(t)) t = `'${t}`;
	return `"${t.replace(/"/g, '""')}"`;
}

export function csvResponse(name: string, head: string[], rows: unknown[][]): Response {
	const lines = [head.map(csvCell).join(',')].concat(rows.map((r) => r.map(csvCell).join(',')));
	return new Response('\ufeff' + lines.join('\r\n'), {
		headers: {
			'content-type': 'text/csv; charset=utf-8',
			'content-disposition': `attachment; filename="${name}-${new Date().toISOString().slice(0, 10)}.csv"`,
			'cache-control': 'no-store'
		}
	});
}
