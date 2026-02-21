import { useSession, signIn, signOut } from "next-auth/react";
import Link from "next/link";

export default function Layout({ children }) {
  const { data: session } = useSession();

  return (
    <div className="min-h-screen bg-gray-50">
      <nav className="bg-white shadow-sm p-4 flex justify-between items-center">
        <Link href="/" className="text-xl font-bold text-blue-600">
          MyStore
        </Link>
        
        <div className="space-x-4 flex items-center">
          <Link href="/" className="hover:text-blue-500">Products</Link>
          <Link href="/cart" className="hover:text-blue-500">Cart</Link>
          
          {session ? (
            <div className="flex items-center space-x-4">
              <span className="text-sm text-gray-600">Hi, {session.user.name}</span>
              <button
                onClick={() => signOut()}
                data-testid="signout-button"
                className="bg-red-500 text-white px-4 py-1 rounded hover:bg-red-600"
              >
                Sign Out
              </button>
            </div>
          ) : (
            <button
              onClick={() => signIn()}
              data-testid="signin-button"
              className="bg-blue-500 text-white px-4 py-1 rounded hover:bg-blue-600"
            >
              Sign In
            </button>
          )}
        </div>
      </nav>

      <main className="container mx-auto py-8">
        {children}
      </main>
    </div>
  );
}