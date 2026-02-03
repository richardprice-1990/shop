import { getProductById } from '$lib/products';

export function load({ params }) {
	const product = getProductById(params.id);
	return { product };
}
