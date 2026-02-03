export const products = [
	{
		id: 1,
		name: 'Oversized Cotton Tee',
		tagline: 'Soft, everyday.',
		price: 48,
		image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=600&h=600&fit=crop'
	},
	{
		id: 2,
		name: 'Wool Blend Coat',
		tagline: 'Built for the long run.',
		price: 289,
		image: 'https://images.unsplash.com/photo-1539533018447-63fcce2678e3?w=600&h=600&fit=crop'
	},
	{
		id: 3,
		name: 'Wide-Leg Trousers',
		tagline: 'Dress up or down.',
		price: 128,
		image: 'https://images.unsplash.com/photo-1594938298603-c8148c4dae35?w=600&h=600&fit=crop'
	},
	{
		id: 4,
		name: 'Canvas Cap',
		tagline: 'Simple, durable.',
		price: 42,
		image: 'https://images.unsplash.com/photo-1588850561407-ed78c282e89b?w=600&h=600&fit=crop'
	},
	{
		id: 5,
		name: 'Linen Shirt',
		tagline: 'Light enough for the long day.',
		price: 98,
		image: 'https://images.unsplash.com/photo-1596755094514-f87e34085b2c?w=600&h=600&fit=crop'
	},
	{
		id: 6,
		name: 'Denim Jacket',
		tagline: 'Classic, season after season.',
		price: 165,
		image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=600&h=600&fit=crop'
	}
] as const;

export type Product = (typeof products)[number];

export function getProductById(id: string | number): Product | undefined {
	const n = typeof id === 'string' ? parseInt(id, 10) : id;
	return products.find((p) => p.id === n);
}
