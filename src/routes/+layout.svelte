<script>
	import favicon from '$lib/assets/favicon.svg';
	import { base } from '$app/paths';

	let { children } = $props();
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<div class="container">
	<nav>
		<a href="{base}/">Home</a>
		<a href="{base}/projects">Projects</a>
		<a href="{base}/about">About</a>
	</nav>

	<main>
		{@render children()}
	</main>

	<footer>
		<div class="footer-content">
			<span class="blink">&gt;_</span> exploring the digital frontier
		</div>
		<div class="copyright">
			&copy; {new Date().getFullYear()} Scherban's Side Projects LLC
		</div>
	</footer>
</div>

<style>
	:global(*) {
		box-sizing: border-box;
	}

	:global(body) {
		font-family: 'Courier New', 'Monaco', monospace;
		margin: 0;
		padding: 0;
		background: #0a0a0a;
		color: #e0e0e0;
		min-height: 100vh;
	}

	.container {
		max-width: 900px;
		margin: 0 auto;
		padding: 2rem;
		min-height: 100vh;
		display: flex;
		flex-direction: column;
	}

	nav {
		display: flex;
		gap: 2rem;
		padding-bottom: 1.5rem;
		border-bottom: 1px solid #333;
		margin-bottom: 2rem;
	}

	nav a {
		color: #00ffff;
		text-decoration: none;
		text-transform: uppercase;
		letter-spacing: 0.1em;
		font-size: 0.9rem;
		transition: all 0.2s;
	}

	nav a:hover {
		color: #ff00ff;
		text-shadow: 0 0 10px #ff00ff;
	}

	main {
		flex: 1;
	}

	footer {
		margin-top: auto;
		padding-top: 2rem;
		border-top: 1px solid #333;
		text-align: center;
	}

	.footer-content {
		color: #666;
		font-size: 0.85rem;
		letter-spacing: 0.15em;
	}

	.blink {
		color: #39ff14;
		animation: blink 1s step-end infinite;
	}

	@keyframes blink {
		0%, 100% { opacity: 1; }
		50% { opacity: 0; }
	}

	.copyright {
		margin-top: 0.75rem;
		color: #888;
		font-size: 0.8rem;
	}
</style>
