<script>
	import '../app.css';
	import favicon from '$lib/assets/favicon.svg';
	import { base } from '$app/paths';
	import { page } from '$app/state';
	import { company } from '$lib/company.js';

	let { children } = $props();

	const nav = [
		{ href: '/', label: 'Home' },
		{ href: '/what-we-do', label: 'What we do' },
		{ href: '/contact', label: 'Contact' }
	];

	const path = $derived(page.url.pathname.replace(base, '') || '/');
	const year = new Date().getFullYear();

	const orgJsonLd = JSON.stringify({
		'@context': 'https://schema.org',
		'@type': 'Organization',
		name: company.legalName,
		legalName: company.legalName,
		description: company.summary,
		email: company.email
	});
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
	<meta name="theme-color" content="#d7dbd9" />
	{@html `<script type="application/ld+json">${orgJsonLd}<\/script>`}
</svelte:head>

<a class="skip" href="#main">Skip to content</a>

<div class="shell">
	<header>
		<a class="brand" href="{base}/" aria-label="{company.legalName} — home">
			<span class="mark" aria-hidden="true">AL</span>
			<span class="wordmark">{company.shortName}</span>
		</a>

		<nav aria-label="Primary">
			{#each nav as item (item.href)}
				<a href="{base}{item.href}" aria-current={path === item.href ? 'page' : undefined}>
					{item.label}
				</a>
			{/each}
		</nav>
	</header>

	<main id="main">
		{@render children()}
	</main>

	<footer>
		<div class="footer-inner">
			<div class="footer-brand">
				<span class="mark mark-dark" aria-hidden="true">AL</span>
				<span class="footer-wordmark">{company.legalName}</span>
			</div>

			<div class="footer-cols">
				<div class="footer-col">
					<h2 class="label">Contact</h2>
					<p><a href="mailto:{company.email}">{company.email}</a></p>
				</div>

				<div class="footer-col">
					<h2 class="label">Policies</h2>
					<!--
						Terms and Privacy are deliberately not links yet: no such documents
						exist. Inventing legal text — or shipping a "coming soon" page a
						reviewer can click into — is worse than saying so plainly. When the
						text exists, add /terms and /privacy routes and turn the two spans
						below into anchors.
					-->
					<p class="pending">
						<span>Terms of Service</span>
						<span>Privacy Policy</span>
					</p>
					<p class="pending-note">Not yet published.</p>
				</div>
			</div>

			<p class="copyright">&copy; {year} {company.legalName}</p>
		</div>
	</footer>
</div>

<style>
	.skip {
		position: absolute;
		inset-inline-start: -9999px;
		top: 0;
		z-index: 10;
		background: var(--plate);
		padding: 0.6rem 1rem;
		border: 1px solid var(--edge);
	}

	.skip:focus {
		inset-inline-start: 0.5rem;
		top: 0.5rem;
	}

	.shell {
		min-height: 100vh;
		display: flex;
		flex-direction: column;
	}

	/* --- header --- */

	header {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		justify-content: space-between;
		gap: 1rem 1.5rem;
		max-inline-size: var(--shell);
		inline-size: 100%;
		margin: 0 auto;
		padding: 1.5rem var(--gutter);
	}

	.brand {
		display: flex;
		align-items: center;
		gap: 0.7rem;
		color: var(--ink);
		text-decoration: none;
	}

	.wordmark {
		font-family: var(--display);
		font-stretch: 86%;
		font-weight: 600;
		font-size: 1.0625rem;
		letter-spacing: -0.01em;
	}

	nav {
		display: flex;
		gap: 1.5rem;
	}

	nav a {
		font-family: var(--utility);
		font-weight: 500;
		font-size: 0.72rem;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: var(--graphite);
		text-decoration: none;
		padding-block: 0.35rem;
		border-bottom: 1px solid transparent;
	}

	nav a:hover {
		color: var(--ink);
		border-bottom-color: var(--edge);
	}

	nav a[aria-current='page'] {
		color: var(--ink);
		border-bottom-color: var(--patina);
	}

	main {
		flex: 1;
	}

	/* --- footer --- */

	footer {
		margin-top: 5rem;
		background: var(--ink);
		color: var(--zinc);
	}

	.footer-inner {
		max-inline-size: var(--shell);
		margin: 0 auto;
		padding: 3rem var(--gutter);
		display: grid;
		gap: 2.25rem;
	}

	.footer-brand {
		display: flex;
		align-items: center;
		gap: 0.8rem;
	}

	.mark-dark {
		background: transparent;
		border-color: rgba(215, 219, 217, 0.3);
		color: var(--zinc);
		text-shadow: 0 -1px 0 rgba(0, 0, 0, 0.6);
	}

	.footer-wordmark {
		font-family: var(--display);
		font-stretch: 84%;
		font-weight: 600;
		font-size: clamp(1.35rem, 4vw, 1.75rem);
		letter-spacing: -0.02em;
		color: #fff;
	}

	.footer-cols {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(15rem, 1fr));
		gap: 2rem;
		padding-top: 2.25rem;
		border-top: 1px solid rgba(215, 219, 217, 0.16);
	}

	.footer-col :global(.label) {
		color: #909c9e;
		margin: 0 0 0.65rem;
	}

	.footer-col a {
		color: #82ccc0;
	}

	.footer-col a:hover {
		color: #a8ded5;
	}

	.pending {
		display: flex;
		flex-wrap: wrap;
		gap: 0.4rem 1.25rem;
		color: #909c9e;
	}

	.pending span {
		color: #a2adaf;
	}

	.pending-note {
		margin-top: 0.5rem;
		font-size: 0.9rem;
		color: #767f81;
	}

	.copyright {
		font-family: var(--utility);
		font-weight: 500;
		font-size: 0.7rem;
		letter-spacing: 0.1em;
		color: #767f81;
		padding-top: 2rem;
		border-top: 1px solid rgba(215, 219, 217, 0.16);
	}

	@media (max-width: 34rem) {
		nav {
			gap: 1.1rem;
		}
	}
</style>
