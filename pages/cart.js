import { useState, useEffect } from 'react';
import { useSession, signIn } from 'next-auth/react';

export default function CartPage() {
  const { data: session, status } = useSession();
  const [cart, setCart] = useState(null);

  useEffect(() => {
    if (session) {
      fetch('/api/cart')
        .then(res => res.json())
        .then(data => setCart(data));
    }
  }, [session]);

  if (status === "loading") return <p>Loading...</p>;
  if (!session) return <button onClick={() => signIn()} data-testid="signin-button">Sign In</button>;

  const removeItem = async (id) => {
    await fetch('/api/cart', {
      method: 'DELETE',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ productId: id }),
    });
    setCart({ ...cart, items: cart.items.filter(i => i.productId !== id) });
  };

  const total = cart?.items.reduce((acc, item) => acc + (item.product.price * item.quantity), 0) || 0;

  return (
    <div className="p-8">
      <h1 className="text-2xl font-bold mb-4">Your Cart</h1>
      {cart?.items.map(item => (
        <div key={item.id} data-testid={`cart-item-${item.productId}`} className="flex justify-between border-b p-4">
          <span>{item.product.name}</span>
          <input 
            type="number" 
            defaultValue={item.quantity} 
            data-testid={`quantity-input-${item.productId}`} 
            className="w-12 border"
          />
          <button 
            onClick={() => removeItem(item.productId)}
            data-testid={`remove-item-button-${item.productId}`}
            className="text-red-500"
          >
            Remove
          </button>
        </div>
      ))}
      <div className="mt-6 text-xl font-bold">
        Total: $<span data-testid="cart-total">{total.toFixed(2)}</span>
      </div>
      <button onClick={() => window.location.href='/api/auth/signout'} data-testid="signout-button">Sign Out</button>
    </div>
  );
}