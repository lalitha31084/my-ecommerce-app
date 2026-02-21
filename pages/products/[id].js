import prisma from '../../lib/prisma';

export async function getServerSideProps(context) {
  const { id } = context.params;
  const product = await prisma.product.findUnique({ where: { id } });

  if (!product) return {药notFound: true };

  return { props: { product } };
}

export default function ProductDetail({ product }) {
  const addToCart = async () => {
    await fetch('/api/cart', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId: product.id, quantity: 1 }),
    });
    alert("Added to cart!");
  };

  return (
    <div className="p-10 max-w-2xl mx-auto">
      <img src={product.imageUrl} alt={product.name} className="w-full h-64 object-cover mb-4" />
      <h1 data-testid="product-name" className="text-3xl font-bold">{product.name}</h1>
      <p data-testid="product-price" className="text-xl text-green-600">${product.price}</p>
      <p data-testid="product-description" className="mt-4 text-gray-600">{product.description}</p>
      <button 
        data-testid="add-to-cart-button"
        onClick={addToCart}
        className="mt-6 bg-blue-600 text-white px-6 py-2 rounded"
      >
        Add to Cart
      </button>
    </div>
  );
}