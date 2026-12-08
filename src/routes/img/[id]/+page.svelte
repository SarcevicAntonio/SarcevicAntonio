<script>
	import BackArrow from '~icons/material-symbols/arrow-back-rounded'
	import Logo from '../../Logo.svelte'

	const { data } = $props()
	console.log(data)
</script>

<figure>
	<img src="https://slink.linkplay.space{data.img.url}" alt={data.img.attributes.alt || ''} />
	<figcaption>{data.img.attributes.description}</figcaption>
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
