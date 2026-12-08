import { appearances } from '#lib/appearances.js'
import { by_most_up_to_date } from '#lib/date_helpers.js'
import { parseHTML } from 'linkedom'
import type { Component } from 'svelte'
import { render } from 'svelte/server'
import * as v from 'valibot'

const BlogMetadata = v.object({
	href: v.string(),
	type: v.optional(v.string(), 'blog_post'),
	title: v.string(),
	summary: v.string(),
	published: v.string(),
	updated: v.optional(v.string()),
	tags: v.optional(v.array(v.string())),
	html: v.optional(v.string()),
	lang: v.optional(v.string(), 'EN'),
})
export type BlogMetadata = v.InferOutput<typeof BlogMetadata>

const blog_post_modules = import.meta.glob<{
	metadata: Omit<BlogMetadata, 'href' | 'type'>
	default: Component
}>('/src/routes/\\(blog\\)/*/+page.svx', { eager: true })

function render_blog_post(component: Component) {
	const raw_html = render(component).body
	const { document } = parseHTML(raw_html)
	const [article] = document.getElementsByTagName('article')
	article.getElementsByTagName('aside')[0].remove()
	article.getElementsByTagName('h1')[0].remove()
	return article.innerHTML
}

export function get_blog_posts(rendered = false): BlogMetadata[] {
	const map_blog_post = ([path, { metadata, default: component }]: [
		string,
		(typeof blog_post_modules)[string],
	]): BlogMetadata => {
		const href = `/${path.split('/').at(-2)!}`
		try {
			return v.parse(BlogMetadata, {
				href,
				...metadata,
				...(rendered ? { html: render_blog_post(component) } : {}),
			})
		} catch (e) {
			throw new Error(`Blog parse error at /${href}`, { cause: e })
		}
	}
	return Object.entries(blog_post_modules).map(map_blog_post).sort(by_most_up_to_date)
}

const domain_pattern = /^(?:https?:\/\/)?(?:[^@/\n]+@)?(?:www\.)?([^:/\n]+)/

const Appearance = v.object({
	type: v.optional(v.string(), 'appearance'),
	title: v.string(),
	href: v.string(),
	lang: v.optional(v.string(), 'EN'),
	published: v.string(),
	updated: v.optional(v.string()),
	summary: v.optional(v.string()),
	tags: v.array(v.string()),
	domain: v.optional(v.string()),
})

export type AppearanceSource = v.InferInput<typeof Appearance>
export type Appearance = v.InferOutput<typeof Appearance>

export function get_all_appearances(): Appearance[] {
	const map_appearances = (appearance: (typeof appearances)[number]): Appearance => {
		try {
			return v.parse(Appearance, {
				domain: (domain_pattern.exec(appearance.href) || [])[1],
				...appearance,
			})
		} catch (e) {
			throw new Error(`Appearance parse error at /${appearance.href}`, { cause: e })
		}
	}
	return Object.values(appearances).map(map_appearances).sort(by_most_up_to_date)
}

export function get_all_tags(posts: (BlogMetadata | Appearance)[]): string[] {
	const counts = new Map<string, number>()
	for (const { tags = [] } of posts) {
		for (const tag of tags) counts.set(tag, (counts.get(tag) || 0) + 1)
	}
	return [...counts].sort(([, a], [, b]) => b - a).map(([tag]) => tag)
}
