import Link from 'next/link';

export default function ProductCard({ product }) {
  return (
    <div 
      data-testid={`product-card-${product.id}`} 
      className="bg-white border rounded-lg overflow-hidden shadow-sm hover:shadow-md transition-shadow"
    >
      <div className="h-48 bg-gray-200">
        <img 
          src={product.imageUrl || 'https://via.placeholder.com/300'} 
          alt={product.name} 
          className="w-full h-full object-cover"
        />
      </div>
      
      <div className="p-4">
        <h3 className="text-lg font-semibold truncate">{product.name}</h3>
        <p className="text-gray-600 mt-1">${product.price.toFixed(2)}</p>
        
        <div className="mt-4 flex flex-col gap-2">
          <Link 
            href={`/products/${product.id}`}
            className="text-center text-blue-600 border border-blue-600 py-1 rounded hover:bg-blue-50 transition-colors"
          >
            View Details
          </Link>
          
          <button
            data-testid={`add-to-cart-button-${product.id}`}
            className="bg-blue-600 text-white py-1 rounded hover:bg-blue-700 transition-colors"
            onClick={() => {
              // Redirect to product page to handle adding to cart
              window.location.href = `/products/${product.id}`;
            }}
          >
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  );
}