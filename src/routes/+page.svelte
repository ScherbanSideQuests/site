<script>
	import { base } from '$app/paths';
	import { company } from '$lib/company.js';

	/**
	 * Every row here is verified fact. Do not add a row that cannot be
	 * substantiated on request — a claim that fails a check is worse than
	 * a short table.
	 */
	const details = [
		{ term: 'Legal name', value: company.legalName },
		{ term: 'Business', value: 'Independent software company' },
		{
			term: 'What we build',
			value: 'Software-as-a-service web applications, built and operated in-house'
		},
		{
			term: 'How we build it',
			value: 'AI-enabled development, across design, implementation, review and operation'
		},
		{ term: 'Contact', value: company.email, href: `mailto:${company.email}` }
	];
</script>

<svelte:head>
	<title>{company.legalName}</title>
	<meta
		name="description"
		content="{company.legalName} is an independent software company. {company.summary}"
	/>
</svelte:head>

<section class="hero">
	<p class="label eyebrow">{company.legalName}</p>
	<h1>{company.summary}</h1>
	<div class="prose lede">
		<p>
			{company.legalName} is an independent software company. Instead of one product it builds and
			operates a portfolio of them: web applications, each self-contained, each meant to keep
			running without constant attention.
		</p>
		<p>
			AI-enabled development is what makes that shape of business workable. It is used across the
			whole of the work — design, implementation, review, and the day-to-day of operating the
			products once they are live.
		</p>
	</div>
	<p class="onward">
		<a href="{base}/what-we-do">How the portfolio works</a>
	</p>
</section>

<section class="details" aria-labelledby="details-heading">
	<h2 class="label" id="details-heading">Business details</h2>

	<dl class="plate">
		{#each details as row (row.term)}
			<div class="row">
				<dt class="label">{row.term}</dt>
				<dd>
					{#if row.href}
						<a href={row.href}>{row.value}</a>
					{:else}
						{row.value}
					{/if}
				</dd>
			</div>
		{/each}
	</dl>
</section>

<style>
	.hero {
		max-inline-size: var(--shell);
		margin: 0 auto;
		padding: clamp(2.5rem, 9vw, 6rem) var(--gutter) clamp(2.5rem, 6vw, 4rem);
	}

	.eyebrow {
		margin-bottom: 1.4rem;
		color: var(--patina);
	}

	h1 {
		font-size: clamp(2.15rem, 6.2vw, 4.15rem);
		font-weight: 640;
		font-stretch: 84%;
		letter-spacing: -0.03em;
		line-height: 1.03;
		max-inline-size: 20ch;
	}

	.lede {
		margin-top: 2rem;
		font-size: clamp(1.075rem, 1.6vw, 1.2rem);
		color: var(--graphite);
	}

	.onward {
		margin-top: 2rem;
		font-family: var(--utility);
		font-weight: 500;
		font-size: 0.78rem;
		letter-spacing: 0.1em;
		text-transform: uppercase;
	}

	.onward a {
		text-decoration: none;
		border-bottom: 1px solid var(--edge);
		padding-bottom: 0.25rem;
	}

	.onward a:hover {
		border-bottom-color: var(--patina);
	}

	.details {
		max-inline-size: var(--shell);
		margin: 0 auto;
		padding: 0 var(--gutter);
	}

	.details > .label {
		margin: 0 0 0.9rem;
	}

	.plate {
		margin: 0;
		background: var(--plate);
		border: 1px solid var(--edge);
		border-radius: 2px;
	}

	.row {
		display: grid;
		grid-template-columns: 11rem 1fr;
		gap: 0 2rem;
		padding: 1.05rem 1.4rem;
		border-top: 1px solid var(--edge-soft);
	}

	.row:first-child {
		border-top: 0;
	}

	dt {
		padding-top: 0.25rem;
	}

	dd {
		margin: 0;
		max-inline-size: 40rem;
	}

	@media (max-width: 40rem) {
		.row {
			grid-template-columns: 1fr;
			gap: 0.3rem;
			padding: 0.95rem 1.1rem;
		}

		dt {
			padding-top: 0;
		}
	}
</style>
