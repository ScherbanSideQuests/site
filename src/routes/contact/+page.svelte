<script>
	import { company } from '$lib/company.js';
</script>

<svelte:head>
	<title>Contact — {company.legalName}</title>
	<meta name="description" content="Reach {company.legalName} at {company.email}." />
</svelte:head>

<section class="contact">
	<p class="label eyebrow">Contact</p>
	<h1>One address reaches us.</h1>

	<p class="address">
		<a href="mailto:{company.email}">{company.email}</a>
	</p>

	<div class="prose">
		<p>
			It is read by a person. Questions about the products, about billing, or about {company.legalName}
			as a business all go to the same place — say what you need and it will find the right answer.
		</p>
		<p>
			Inquiries from payment, platform, and compliance providers are welcome at this address too.
		</p>
	</div>
</section>

<style>
	.contact {
		max-inline-size: var(--shell);
		margin: 0 auto;
		padding: clamp(2.5rem, 9vw, 6rem) var(--gutter) 0;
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
	}

	.address {
		margin: clamp(1.75rem, 4vw, 2.5rem) 0 0;
		font-family: var(--utility);
		font-weight: 500;
		font-size: clamp(1rem, 3.1vw, 1.5rem);
		letter-spacing: -0.01em;
		word-break: break-word;
	}

	.address a {
		display: inline-block;
		background: var(--plate);
		border: 1px solid var(--edge);
		border-radius: 2px;
		padding: 0.7rem 1rem;
		color: var(--ink);
		text-decoration: none;
	}

	.address a:hover {
		border-color: var(--patina);
		color: var(--patina-deep);
	}

	.prose {
		margin-top: 2.25rem;
		color: var(--graphite);
	}
</style>
