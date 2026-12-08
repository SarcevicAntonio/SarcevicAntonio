import { fetchSlink } from '#lib/server/slink.js'

export const load = async ({ params }) => {
	const query = new URLSearchParams()
	let response = await fetchSlink(`/api/image/${params.id}/public?${query.toString()}`)
	return { img: response.data }
}
