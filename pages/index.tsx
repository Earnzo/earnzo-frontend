import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center">
      <div className="bg-white p-8 rounded-xl shadow max-w-sm w-full text-center">
        <h1 className="text-2xl font-bold mb-6">Earnzo Wallet</h1>
        <Link href="/signup" className="block bg-black text-white rounded-lg p-3">Sign Up</Link>
        <Link href="/dashboard" className="block mt-3 border rounded-lg p-3">Dashboard</Link>
      </div>
    </main>
  );
}
