import { redirect } from '@sveltejs/kit'
export const GET = ({ params }) => redirect(301, `/${params.slug}`)
