import prisma from "../lib/prisma";
import { signIn, useSession } from "next-auth/react";

export async function getServerSideProps() {
  const products = await prisma.product.findMany();
  return { props: { products: JSON.parse(JSON.stringify(products)) } };
}

export default function Home({ products }) {
  const { data: session } = useSession();

  return (
    <div style={{ padding: "40px" }}>
      <nav>
        {!session ? (
          <button onClick={() => signIn("github")} data-testid="signin-button">
            Sign in with GitHub
          </button>
        ) : (
          <p>Logged in as: {session.user.email}</p>
        )}
      </nav>

      <h1>Store Catalog</h1>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: "20px" }}>
        {products.map((product) => (
          <div key={product.id} style={{ border: "1px solid #ddd", padding: "15px" }}>
            <h3>{product.name}</h3>
            <p>${product.price}</p>
            <a href={`/products/${product.id}`}>View Product</a>
          </div>
        ))}
      </div>
    </div>
  );
}