<script lang="ts">
	import { onNavigate } from '$app/navigation';
	import favicon from '$lib/assets/favicon.svg';
	import '../app.css';

	let { children } = $props();

	let dark = $state(false);

	$effect(() => {
		if (typeof document === 'undefined') return;
		dark = document.documentElement.classList.contains('dark');
	});

	onNavigate((navigation) => {
		if (typeof document === 'undefined' || !document.startViewTransition)
			return navigation.complete;
		const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
		if (prefersReducedMotion) return navigation.complete;
		return new Promise<void>((resolve) => {
			document.startViewTransition(async () => {
				resolve();
				await navigation.complete;
			});
		});
	});

	function toggleTheme() {
		const root = document.documentElement;
		const next = !root.classList.contains('dark');
		if (next) {
			root.classList.add('dark');
			localStorage.setItem('theme', 'dark');
		} else {
			root.classList.remove('dark');
			localStorage.setItem('theme', 'light');
		}
		dark = next;
	}
</script>

<svelte:head>
	<link rel="icon" href={favicon} />
</svelte:head>

<header
	class="sticky top-0 z-100 border-b border-stone-200 bg-stone-50/70 backdrop-blur-2xl dark:border-stone-700 dark:bg-stone-950/70"
>
	<nav
		class="mx-auto flex h-14 max-w-7xl items-center justify-between gap-8 px-6"
		aria-label="Main"
	>
		<a
			href="/"
			class="font-heading text-2xl font-bold tracking-tight text-stone-900 transition-colors hover:text-amber-600 dark:text-stone-100 dark:hover:text-amber-400"
		>
			The Shop
		</a>

		<div class="flex items-center gap-4">
			<button
				type="button"
				onclick={toggleTheme}
				class="flex h-9 items-center gap-2 rounded-full px-2 py-1.5 text-stone-600 transition-colors hover:bg-stone-200 hover:text-stone-900 dark:text-stone-400 dark:hover:bg-stone-700 dark:hover:text-stone-100 md:gap-2.5 md:px-3"
				aria-label={dark ? 'Switch to light mode' : 'Switch to dark mode'}
			>
				{#if dark}
					<svg
						class="h-5 w-5 shrink-0"
						fill="none"
						stroke="currentColor"
						viewBox="0 0 24 24"
						aria-hidden="true"
					>
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z"
						/>
					</svg>
				{:else}
					<svg
						class="h-5 w-5 shrink-0"
						fill="none"
						stroke="currentColor"
						viewBox="0 0 24 24"
						aria-hidden="true"
					>
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M20.354 15.354A9 9 0 018.646 3.646 9.003 9.003 0 0012 21a9.003 9.003 0 008.354-5.646z"
						/>
					</svg>
				{/if}
				<span class="hidden text-sm font-medium md:inline">{dark ? 'Light' : 'Dark'}</span>
			</button>
			<a
				href="/"
				class="text-sm text-stone-600 transition-colors hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100"
				>Account</a
			>
			<a
				href="/"
				class="flex h-9 w-9 items-center justify-center rounded-full bg-amber-100 text-amber-700 transition-colors hover:bg-amber-200 dark:bg-amber-900/40 dark:text-amber-400 dark:hover:bg-amber-800/50"
				aria-label="Cart"
			>
				<svg class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z"
					/>
				</svg>
			</a>
		</div>
	</nav>
</header>

<main class="min-h-[calc(100vh-56px)]" style="view-transition-name: main-content;">
	{@render children()}
</main>
