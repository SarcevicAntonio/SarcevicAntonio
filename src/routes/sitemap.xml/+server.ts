import { get_blog_posts } from '#lib/server/entries.js'
import { SitemapStream, streamToPromise } from 'sitemap'

export const prerender = true

const pages = ['/', '/txt']

export const GET = async ({ url }) => {
	const posts = get_blog_posts()
	const stream = new SitemapStream({ hostname: url.origin })
	for (const page of pages) stream.write({ url: page })
	for (const { href, published, updated } of posts) {
		stream.write({ url: href, lastmod: new Date(updated || published).toISOString() })
	}
	stream.end()
	return new Response((await streamToPromise(stream)).toString(), {
		headers: { 'content-type': 'application/xml; charset=utf-8' },
	})
}
