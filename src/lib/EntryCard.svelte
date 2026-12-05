<script>
	import { date_string } from '#lib/date_helpers.js'
	import MaterialSymbolsDocs from '~icons/material-symbols/docs'
	import MaterialSymbolsLink from '~icons/material-symbols/link'

	let { entry, h_level = 2, show_tags = false } = $props()
</script>

<!-- todo: fixup link names by refactoring card as click forward -->
<a href={entry.href} class={['content-box', { 'blog-post': entry.type === 'blog_post' }]}>
	<div class="meta">
		<span>{date_string(entry.updated || entry.published)}</span>
		<span>
			{#if entry.type === 'blog_post'}
				<span>linkplay.space</span>
				<MaterialSymbolsDocs aria-label="Blog Post" />
			{:else if entry.type === 'appearance'}
				{new URL(entry.href).hostname.split('.').splice(-2, 2).join('.')}
				<MaterialSymbolsLink aria-label="External Link" />
			{/if}
		</span>
	</div>
	<hr />
	<svelte:element this={`h${h_level}`} class="heading">
		{entry.title}
		<span class="detail">
			{#if entry.lang === 'DE'}
				<span class="screen-reader-only"> (Content In German Language) </span>
				<span aria-hidden="true"> 🇩🇪 </span>
			{/if}
		</span>
	</svelte:element>
	{#if entry.summary}
		<p>{entry.summary}</p>
	{/if}
	{#if show_tags && entry.tags?.length}
		<hr />
		<ul class="tags">
			{#each entry.tags as tag (tag)}
				<li>
					#{tag}
				</li>
			{/each}
		</ul>
	{/if}
</a>

<style>
	hr {
		width: 100%;
	}

	a.content-box {
		display: flex;
		flex-direction: column;
		border: 0.25rem solid var(--as-text-3);
		padding: 1.5rem 2rem;
		border-radius: 1rem;
		color: inherit;
		text-align: start;
		font-size: var(--step-0);
		text-decoration: none;

		.heading {
			text-decoration: underline;
		}

		&:hover,
		&:focus {
			& hr {
				border-color: var(--as-text-3);
			}
		}
	}

	.meta {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		color: var(--as-text-2);
		font-size: var(--step-0);
		:global(svg) {
			vertical-align: middle;
		}
	}

	.heading {
		font-size: var(--step-2);
		margin-block: 0;
	}

	.tags {
		display: flex;
		flex-wrap: wrap;
		justify-content: center;
		list-style: none;
		padding: 0;
		gap: 2rem;
		row-gap: 0.5rem;
		font-size: var(--step-0);
		color: var(--as-text-2);
	}

	a.content-box.blog-post {
		border-color: var(--as-text-1);
		background-color: var(--as-text-1);
		color: var(--as-back-1);
		.tags,
		.meta {
			color: var(--as-back-2);
			color: var(--as-back-2);
		}
		hr {
			border-color: var(--as-text-3);
		}
		&:hover,
		&:focus {
			& hr {
				border-color: var(--as-back-2);
			}
		}
	}
</style>
