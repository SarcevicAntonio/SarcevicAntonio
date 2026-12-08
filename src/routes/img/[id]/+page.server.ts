import { fetch_slink } from '#lib/server/slink.js'

export const load = async ({ params }) => {
	const query = new URLSearchParams()
	const response = await fetch_slink(`/api/image/${params.id}/public?${query.toString()}`)
	return { img: response.data }
}
