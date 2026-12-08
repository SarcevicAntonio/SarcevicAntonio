import { fetchSlink } from '#lib/server/slink.js'

export const load = async ({ url }) => {
	const query = new URLSearchParams()
	query.set('limit', '10')
	query.set('orderBy', 'attributes.createdAt')
	const cursor = String(url.searchParams.get('cursor'))
	if (cursor) query.set('cursor', cursor)
	const response = await fetchSlink(`/api/images?${query.toString()}`)
	return {
		imgs: response.data,
		meta: response.meta,
	}
}
