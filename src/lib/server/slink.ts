import { error } from '@sveltejs/kit'
import { join } from 'node:path'

export async function fetch_slink(path: string) {
	const response = await fetch(join('https://slink.linkplay.space/', path), {
		signal: AbortSignal.timeout(2500),
	}).catch(() => new Response(null, { status: 503, statusText: '/img is unavailable right now' }))
	if (!response.ok) error(response.status, `Fetch error: ${response.statusText}`)
	return response.json()
}
