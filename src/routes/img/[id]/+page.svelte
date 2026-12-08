<script lang="ts">
	import Meta from '#lib/Meta.svelte'
	import BackArrow from '~icons/material-symbols/arrow-back-rounded'
	import Logo from '../../Logo.svelte'

	const { data } = $props()
	const attributes = $derived(data.img.attributes)
	const metadata = $derived(data.img.metadata)
	const img_src = $derived(`https://slink.linkplay.space${data.img.url}`)
</script>

<Meta
	title="image"
	description={attributes.description}
	image={{
		url: img_src,
		alt: attributes.alt,
		width: metadata.width,
		height: metadata.height,
		type: metadata.mimeType,
	}}
/>

<figure>
	<img src={img_src} alt={attributes.alt || ''} />
	{#if attributes.description}<figcaption>{attributes.description}</figcaption>{/if}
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
