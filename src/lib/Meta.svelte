<script lang="ts">
	import { page } from '$app/state'

	type OgImage = {
		url: string
		alt?: string
		width?: number
		height?: number
		type?: string
	}

	type Article = {
		published: string
		updated?: string
		tags?: string[]
	}

	const page_url = $derived.by(() => {
		try {
			// this will throw when rendering article pages imperatively for atom.xml
			return page.url
		} catch {
			return new URL('https://www.linkplay.space/')
		}
	})

	const default_image: OgImage = {
		url: `${page_url.origin}/og-img.png`,
		alt: "cartoon avatar of Toni with the text “Heyo, I'm Toni!”",
		width: 2400,
		height: 1260,
		type: 'image/png',
	}

	let {
		title,
		description,
		image = default_image,
		article,
		locale = 'en_US',
	}: {
		title: string
		description?: string
		image?: OgImage
		article?: Article
		locale?: string
	} = $props()
</script>

<svelte:head>
	<title>{title} — linkplay.space</title>

	{#if description}
		<meta name="description" content={description} />
		<meta property="og:description" content={description} />
	{/if}

	<meta property="og:site_name" content="linkplay.space" />
	<meta property="og:type" content={article ? 'article' : 'website'} />
	<meta property="og:title" content={title} />
	<meta property="og:url" content={page_url.origin + page_url.pathname} />

	{#if image}
		<meta property="og:image" content={image.url} />
		{#if image.alt}<meta property="og:image:alt" content={image.alt} />{/if}
		{#if image.width}<meta property="og:image:width" content={String(image.width)} />{/if}
		{#if image.height}<meta property="og:image:height" content={String(image.height)} />{/if}
		{#if image.type}<meta property="og:image:type" content={image.type} />{/if}
	{/if}

	{#if article}
		<meta property="article:published_time" content={new Date(article.published).toISOString()} />
		{#if article.updated}
			<meta property="article:modified_time" content={new Date(article.updated).toISOString()} />
		{/if}
		{#each article.tags ?? [] as tag (tag)}
			<meta property="article:tag" content={tag} />
		{/each}
	{/if}

	<meta property="og:locale" content={locale} />
</svelte:head>
