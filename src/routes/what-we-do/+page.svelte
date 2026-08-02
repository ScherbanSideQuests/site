<script>
	import { base } from '$app/paths';
	import { company } from '$lib/company.js';
</script>

<svelte:head>
	<title>What we do — {company.legalName}</title>
	<meta
		name="description"
		content="How {company.legalName} builds and operates its portfolio of software-as-a-service products."
	/>
</svelte:head>

<article>
	<header class="head">
		<p class="label eyebrow">What we do</p>
		<h1>Several small products, each built to run on its own.</h1>
	</header>

	<section class="band">
		<h2 class="label">A portfolio, not a product</h2>
		<div class="prose">
			<p>
				Most software companies concentrate on one product and grow it. {company.shortName} is
				arranged the other way round: several small products, each with its own customers, its own
				economics, and its own reason to exist.
			</p>
			<p>
				A product earns its place by being useful enough to cover what it costs to run, and simple
				enough that it does not need daily supervision. That constraint shapes the engineering more
				than anything else. Products are built on managed infrastructure, kept to a small operating
				budget, and designed so that no routine human chore sits in the loop. If a product would
				only work while someone watched it, it is the wrong product for this company.
			</p>
		</div>
	</section>

	<section class="band">
		<h2 class="label">What the products are</h2>
		<div class="prose">
			<p>
				Each one is a web application. A customer signs up, uses it in a browser, and their data
				stays in their own account. The business is the products themselves — {company.shortName}
				sells access to software it wrote and runs, rather than anyone else’s.
			</p>
			<p>
				Where a product charges, it is sold as a subscription, billed directly by {company.legalName}.
			</p>
			<!--
				Christopher: this is the spot to name individual products, once you have
				decided which of them should be public. Deliberately left unnamed rather
				than guessed. A short list with one honest line each and a link would sit
				well here, or as its own /products route added to the nav in
				src/routes/+layout.svelte.
			-->
		</div>
	</section>

	<section class="band">
		<h2 class="label">AI-enabled development</h2>
		<div class="prose">
			<p>
				AI-enabled development is not a feature of the products. It is how they get made. Design,
				implementation, code review, and much of the operational work are carried out by AI systems
				under the direction of a person who stays responsible for what ships. Nothing reaches a
				customer without someone deciding it should.
			</p>
			<p>
				This is what makes a portfolio possible at this size. The work that normally sets the
				ceiling on how many products one company can carry — the routine building, the reviewing,
				the keeping up with everything already shipped — is exactly the work that this approach
				absorbs.
			</p>
		</div>
	</section>

	<section class="band">
		<h2 class="label">Getting in touch</h2>
		<div class="prose">
			<p>
				Questions about the company, its products, or its billing go to
				<a href="mailto:{company.email}">{company.email}</a>. There is more on the
				<a href="{base}/contact">contact page</a>.
			</p>
		</div>
	</section>
</article>

<style>
	article {
		max-inline-size: var(--shell);
		margin: 0 auto;
		padding: clamp(2.5rem, 8vw, 5rem) var(--gutter) 0;
	}

	.head {
		padding-bottom: clamp(2rem, 5vw, 3.5rem);
		border-bottom: 1px solid var(--edge);
	}

	.eyebrow {
		margin-bottom: 1.2rem;
		color: var(--patina);
	}

	h1 {
		font-size: clamp(1.9rem, 4.6vw, 3.1rem);
		font-weight: 640;
		font-stretch: 84%;
		letter-spacing: -0.028em;
		max-inline-size: 22ch;
	}

	/* label-left / prose-right — the same structure as the business-details
	   plate on the home page, so the site reads as one system */
	.band {
		display: grid;
		grid-template-columns: 11rem 1fr;
		gap: 0 2rem;
		padding: clamp(2rem, 4vw, 2.75rem) 0;
		border-bottom: 1px solid var(--edge-soft);
	}

	.band:last-of-type {
		border-bottom: 0;
	}

	.band > .label {
		margin: 0;
		padding-top: 0.4rem;
	}

	@media (max-width: 46rem) {
		.band {
			grid-template-columns: 1fr;
			gap: 0.85rem;
		}

		.band > .label {
			padding-top: 0;
		}
	}
</style>
