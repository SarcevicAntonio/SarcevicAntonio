<script>
	import Meta from '#lib/Meta.svelte'
	import Craft from './Craft.svelte'
	import Entries from './Entries.svelte'
	import Hero from './Hero.svelte'
	import Projects from './Projects.svelte'
	import Values from './Values.svelte'

	const { data } = $props()
</script>

<Meta title="my website" description="my corner of the internet" />

<Hero />
<section><Values /></section>
<section><Craft /></section>
<section><Entries content={data.content} /></section>
<!-- <section><Contact /></section> -->
<section><Projects /></section>

<style>
	section {
		text-align: center;
		scroll-margin-block-start: 2rem;
		margin-block: 25vh;
		font-size: var(--step-1);
	}
</style>
