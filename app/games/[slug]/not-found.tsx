import Link from "next/link";
import Header from "@/components/Header";

export default function GameNotFound() {
  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-nova">
      <Header />
      <main className="mx-auto max-w-2xl px-4 pt-44 pb-20 text-center">
        <p className="text-sm text-[#E3FF04]">404</p>
        <h1 className="mt-4 text-4xl sm:text-5xl">Game not found</h1>
        <p className="mt-6 text-base text-[#AAAAB0]">We couldn&apos;t find that game. Explore our games to find your next experience.</p>
        <Link href="/#games" className="mt-8 inline-block bg-[#E3FF04] px-6 py-3 text-black hover:bg-[#d2d99a]">Explore our games</Link>
      </main>
    </div>
  );
}
