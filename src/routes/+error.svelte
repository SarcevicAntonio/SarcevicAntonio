<script>
	import Meta from '#lib/Meta.svelte'
	import { resolve } from '$app/paths'
	import { page } from '$app/state'
	import BackArrow from '~icons/material-symbols/arrow-back-rounded'
	import Logo from './Logo.svelte'

	let { error } = $props()
</script>

<Meta title={page.status === 404 ? 'not found' : 'error'} />

<div class="error">
	<section>
		<h1>{page.status}</h1>

		{#if page.status === 404}
			<p>
				{#if error.message}
					{error.message}
				{:else}
					Looks like `{page.url.pathname}` was not found...
				{/if}
			</p>
			<p>Sorry about that 🫤</p>
			<p>
				Maybe you can find what you were looking for under
				<a href={resolve('/[content=type_filter]/[[tag]]', { content: 'txt' })} class="arrow-link">
					<BackArrow aria-hidden="true" />/txt
				</a>.
			</p>
		{:else}
			<p>{page.error?.message}</p>
		{/if}

		<a href="/" class="arrow-link" aria-label="homepage">
			<BackArrow aria-hidden="true" /><Logo />
		</a>
	</section>
</div>

<style>
	.error {
		display: grid;
		place-content: center;
		position: relative;
		min-height: 100svh;
	}

	section {
		max-width: 25rem;
	}

	p .arrow-link {
		display: inline;
	}

	.arrow-link {
		justify-content: flex-start;
	}
</style>
