<script lang="ts">
	let { data } = $props();
	const product = $derived(data?.product);
</script>

{#if product}
	<div class="min-h-screen bg-stone-50 dark:bg-stone-950">
		<div class="mx-auto max-w-6xl px-4 py-8 sm:px-6 md:py-12">
			<a
				href="/"
				class="mb-8 inline-flex items-center gap-2 text-sm font-medium text-stone-600 hover:text-amber-600 dark:text-stone-400 dark:hover:text-amber-400"
			>
				<svg
					class="h-4 w-4"
					fill="none"
					stroke="currentColor"
					viewBox="0 0 24 24"
					aria-hidden="true"
				>
					<path
						stroke-linecap="round"
						stroke-linejoin="round"
						stroke-width="2"
						d="M15 19l-7-7 7-7"
					/>
				</svg>
				Back to collection
			</a>

			<div class="grid gap-8 md:grid-cols-2 md:gap-12">
				<div
					class="aspect-square overflow-hidden rounded-xl bg-stone-100 dark:bg-stone-800"
					style="view-transition-name: product-{product.id};"
				>
					<img
						src={product.image}
						alt={product.name}
						width="600"
						height="600"
						class="h-full w-full object-cover"
					/>
				</div>
				<div class="flex flex-col justify-center">
					<h1
						class="text-3xl font-bold tracking-tight text-stone-900 dark:text-stone-100 md:text-4xl"
						style="view-transition-name: product-{product.id}-name;"
					>
						{product.name}
					</h1>
					<p
						class="mt-2 text-lg text-stone-600 dark:text-stone-400"
						style="view-transition-name: product-{product.id}-tagline;"
					>
						{product.tagline}
					</p>
					<p
						class="mt-6 text-2xl font-semibold text-stone-900 dark:text-stone-100"
						style="view-transition-name: product-{product.id}-price;"
					>
						$ {product.price}
					</p>
					<p class="mt-6 text-sm leading-relaxed text-stone-500 dark:text-stone-400">
						Clothes that move with you. Fewer pieces, better made. Free shipping on every order.
					</p>
					<div class="mt-8 flex flex-wrap gap-4">
						<a
							href="/"
							class="btn-primary inline-flex items-center justify-center rounded-full bg-amber-600 px-8 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:bg-amber-700 focus-visible:outline-none dark:bg-amber-500 dark:hover:bg-amber-600"
						>
							Add to cart
						</a>
						<a
							href="/"
							class="inline-flex items-center justify-center rounded-full border-2 border-stone-300 bg-white px-8 py-3.5 text-sm font-semibold text-stone-700 transition-all duration-200 hover:border-amber-400 hover:text-amber-700 dark:border-stone-600 dark:bg-stone-900 dark:text-stone-200 dark:hover:border-amber-500 dark:hover:text-amber-400"
						>
							Back to shop
						</a>
					</div>
				</div>
			</div>
		</div>
	</div>
{:else}
	<div class="min-h-screen bg-stone-50 dark:bg-stone-950 px-4 py-16 text-center">
		<p class="text-stone-500 dark:text-stone-400">Product not found.</p>
		<a
			href="/"
			class="mt-4 inline-block text-sm font-medium text-amber-600 hover:text-amber-700 dark:text-amber-400 dark:hover:text-amber-300"
		>
			Back to collection
		</a>
	</div>
{/if}
