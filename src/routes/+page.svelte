<script lang="ts">
	import { products } from '$lib/products';
</script>

<div class="min-h-screen bg-stone-50 dark:bg-stone-950">
	<!-- Hero: compact, left-aligned in container -->
	<header class="border-b border-stone-200 dark:border-stone-800">
		<div class="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16">
			<p class="text-label mb-3 text-amber-600 dark:text-amber-400">New arrivals</p>
			<h1
				class="mb-3 max-w-2xl text-hero font-bold leading-[1.1] tracking-tight text-stone-900 dark:text-stone-100"
			>
				Spring collection
			</h1>
			<p class="mb-8 max-w-xl text-lg text-stone-600 dark:text-stone-400">
				Clothes that move with you. Fewer pieces, better made.
			</p>
			<a
				href="#products"
				class="btn-primary inline-flex items-center justify-center rounded-full bg-amber-600 px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:bg-amber-700 focus-visible:outline-none dark:bg-amber-500 dark:hover:bg-amber-600"
			>
				Shop the collection
			</a>
		</div>
	</header>

	<!-- Products: uniform grid, 3 cols desktop -->
	<section
		id="products"
		class="mx-auto max-w-6xl px-4 py-12 sm:px-6 md:py-16"
		aria-labelledby="products-heading"
	>
		<div
			class="mb-8 flex items-baseline justify-between gap-4 border-b border-stone-200 pb-4 dark:border-stone-800"
		>
			<div>
				<h2
					id="products-heading"
					class="text-2xl font-semibold tracking-tight text-stone-900 dark:text-stone-100"
				>
					Featured
				</h2>
				<p class="mt-1 text-sm text-stone-500 dark:text-stone-400">The best of the season</p>
			</div>
		</div>

		<ul class="grid grid-cols-2 gap-x-4 gap-y-8 sm:gap-x-6 md:grid-cols-3 md:gap-y-10">
			{#each products as product (product.id)}
				<li>
					<a href="/product/{product.id}" class="group block text-inherit no-underline">
						<div
							class="aspect-square overflow-hidden rounded-lg bg-stone-100 dark:bg-stone-800"
							style="view-transition-name: product-{product.id};"
						>
							<img
								src={product.image}
								alt={product.name}
								width="400"
								height="400"
								loading={product.id <= 3 ? 'eager' : 'lazy'}
								class="h-full w-full object-cover transition-transform duration-200 group-hover:scale-105"
							/>
						</div>
						<div class="mt-3">
							<h3
								class="font-semibold text-stone-900 dark:text-stone-100"
								style="view-transition-name: product-{product.id}-name;"
							>
								{product.name}
							</h3>
							<p
								class="mt-0.5 text-sm text-stone-500 dark:text-stone-400"
								style="view-transition-name: product-{product.id}-tagline;"
							>
								{product.tagline}
							</p>
							<p
								class="mt-1 text-sm font-medium text-stone-900 dark:text-stone-100"
								style="view-transition-name: product-{product.id}-price;"
							>
								£ {product.price}
							</p>
						</div>
					</a>
				</li>
			{/each}
		</ul>
	</section>

	<!-- CTA: single line bar, not a box -->
	<section class="border-t border-stone-200 dark:border-stone-800" aria-labelledby="cta-heading">
		<div class="mx-auto max-w-6xl px-4 py-6 sm:px-6 md:py-8">
			<div class="flex flex-col items-center justify-between gap-4 sm:flex-row sm:gap-6">
				<div>
					<h2 id="cta-heading" class="sr-only">Shipping and returns</h2>
					<p class="font-medium text-stone-900 dark:text-stone-100">Free shipping on every order</p>
					<p class="text-sm text-stone-500 dark:text-stone-400">
						Easy returns. Join the collection.
					</p>
				</div>
				<a
					href="/"
					class="shrink-0 text-sm font-medium text-amber-600 underline-offset-4 hover:text-amber-700 dark:text-amber-400 dark:hover:text-amber-300"
				>
					Learn more
				</a>
			</div>
		</div>
	</section>

	<!-- Footer: one row -->
	<footer class="border-t border-stone-200 dark:border-stone-800">
		<div class="mx-auto max-w-6xl px-4 py-8 sm:px-6">
			<div class="flex flex-wrap items-center justify-between gap-4">
				<p class="text-sm text-stone-500 dark:text-stone-400">Curated clothing. Simple returns.</p>
				<p class="text-sm text-stone-500 dark:text-stone-400">
					© {new Date().getFullYear()} Shop
				</p>
				<nav class="flex gap-6 text-sm font-medium" aria-label="Footer">
					<a href="/">Privacy</a>
					<a href="/">Terms</a>
					<a href="/">Contact</a>
				</nav>
			</div>
		</div>
	</footer>
</div>
