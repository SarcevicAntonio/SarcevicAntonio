<script>
	import BackArrow from '~icons/material-symbols/arrow-back-rounded'
	import Logo from '../../Logo.svelte'

	const { data } = $props()
</script>

<svelte:head>
	<title>image — linkplay.space</title>
	{#if data.img.attributes.description}
		<meta
			name="description"
			content={data.img.attributes.description || 'an image on the internet'}
		/>
	{/if}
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
