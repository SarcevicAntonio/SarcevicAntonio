<script lang="ts">
	import { page } from '$app/state'
	import BackArrow from '~icons/material-symbols/arrow-back-rounded'
	import Logo from '../../Logo.svelte'

	const { data } = $props()
	const attributes = $derived(data.img.attributes)
	const metadata = $derived(data.img.metadata)
</script>

<svelte:head>
	<title>image — linkplay.space</title>
	{#if attributes.description}
		<meta name="description" content={attributes.description} />
	{/if}

	<meta property="og:type" content="website" />
	<meta property="og:title" content="image on linkplay.space" />
	<meta property="og:url" content={page.url.toString()} />
	{#if attributes.description}
		<meta property="og:description" content={attributes.description} />
	{/if}
	<meta property="og:image" content="https://slink.linkplay.space{data.img.url}" />
	<meta property="og:image:alt" content={attributes.alt} />
	<meta property="og:image:width" content={metadata.width} />
	<meta property="og:image:height" content={metadata.height} />
	<meta property="og:image:type" content={metadata.mimeType} />
</svelte:head>

<figure>
	<img src="https://slink.linkplay.space{data.img.url}" alt={data.img.attributes.alt || ''} />
	{#if data.img.attributes.description}
		<figcaption>{data.img.attributes.description}</figcaption>
	{/if}
</figure>

<section class="links">
	<a href="/img" class="arrow-link">
		<BackArrow aria-hidden="true" />/img
	</a>
	<a href="/" class="arrow-link" aria-label="homepage">
		<BackArrow aria-hidden="true" /><Logo />
	</a>
</section>

<style>
	figure {
		margin: auto;
	}
	img {
		display: block;
		max-width: min(var(--content-width), calc(100dvw - calc(var(--body-padding) * 2)));
		margin: auto;
		max-height: 90dvh;
	}

	figcaption {
		margin-block-start: 1rem;
		text-align: center;
	}

	.links {
		margin-block-start: 2rem;
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}
</style>
