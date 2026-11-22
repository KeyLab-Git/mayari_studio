import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import GameRequirements from "@/components/GameRequirements";
import { OurGamesData } from "@/data/dummyData";

type GamePageProps = {
  params: Promise<{ slug: string }>;
};

function getGame(slug: string) {
  const game = OurGamesData.find((game) => game.slug === slug);

  if (!game) notFound();

  return game;
}

export function generateStaticParams() {
  return OurGamesData.map((game) => ({ slug: game.slug }));
}

export async function generateMetadata({
  params,
}: GamePageProps): Promise<Metadata> {
  const { slug } = await params;
  const game = getGame(slug);
  const url = `/games/${game.slug}`;

  return {
    title: game.fullTitle,
    description: game.summary,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      title: game.fullTitle,
      description: game.summary,
      url,
      siteName: "Mayari Studios",
      images: [{ url: game.img, alt: `${game.title} cover art` }],
    },
    twitter: {
      card: "summary_large_image",
      title: game.fullTitle,
      description: game.summary,
      images: [game.img],
    },
  };
}

export default async function GamePage({ params }: GamePageProps) {
  const { slug } = await params;
  const game = getGame(slug);
  const otherGames = OurGamesData.filter((other) => other.slug !== game.slug);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-nova">
      <Header />
      <main className="mx-auto max-w-7xl px-4 pt-32 pb-16 md:px-10 md:pt-40">
        <nav aria-label="Breadcrumb" className="mb-10 text-sm text-[#AAAAB0]">
          <ol className="flex flex-wrap items-center gap-3">
            <li>
              <Link href="/#games" className="transition-colors hover:text-[#E3FF04]">
                All games
              </Link>
            </li>
            <li aria-hidden="true">/</li>
            <li aria-current="page" className="text-white">{game.title}</li>
          </ol>
        </nav>

        <section aria-labelledby="game-title" className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-12">
          <div>
            <p className="mb-5 text-sm uppercase tracking-[0.2em] text-[#E3FF04]">
              A Mayari Studios game
            </p>
            <h1 id="game-title" className="text-4xl leading-tight sm:text-5xl xl:text-6xl">
              {game.fullTitle}
            </h1>
            <p className="mt-6 max-w-lg text-lg leading-relaxed text-[#AAAAB0]">
              {game.summary}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              {game.comingSoon ? (
                <span className="border border-[#E3FF04]/40 px-5 py-3 text-sm text-[#E3FF04]">
                  Coming soon
                </span>
              ) : (
                <a
                  href={game.storeUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-[#E3FF04] px-6 py-3 text-base text-black transition-colors hover:bg-[#d2d99a] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E3FF04]"
                >
                  Play on itch.io
                </a>
              )}
              <a href="#about-game" className="px-2 py-3 text-base underline decoration-[#353535] underline-offset-8 hover:text-[#E3FF04]">
                About the game
              </a>
            </div>
            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-3 text-sm text-[#AAAAB0]">
              <a href="#requirements" className="hover:text-[#E3FF04]">System requirements</a>
              <Link href={`/games/${game.slug}/privacy-policy`} className="hover:text-[#E3FF04]">Privacy policy</Link>
            </div>
          </div>
          <div className="relative aspect-video overflow-hidden border border-[#353535] bg-[#151515]">
            <Image
              src={game.img}
              alt={`${game.fullTitle} cover art`}
              fill
              priority
              sizes="(min-width: 1024px) 55vw, 100vw"
              className="object-cover"
            />
          </div>
        </section>

        <section id="about-game" aria-labelledby="about-game-title" className="mt-16 grid scroll-mt-32 gap-10 border-t border-[#353535] pt-10 md:mt-24 md:grid-cols-[1.5fr_1fr] md:gap-20">
          <div>
            <h2 id="about-game-title" className="text-3xl sm:text-4xl">About the game</h2>
            <p className="mt-6 text-base leading-8 text-[#AAAAB0]">{game.description}</p>
            {game.comingSoon && (
              <p className="mt-6 text-base leading-8 text-[#AAAAB0]">
                Stay connected with Mayari Studios for future game announcements.
              </p>
            )}
            <a
              href="https://www.facebook.com/profile.php?id=61570756795274"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-block text-base text-[#E3FF04] underline-offset-4 hover:underline"
            >
              Follow studio updates
            </a>
          </div>
          <div>
            <h2 className="text-xl">Game information</h2>
            <dl className="mt-4 divide-y divide-[#353535] text-base">
              <div className="flex justify-between gap-6 py-4">
                <dt className="text-[#AAAAB0]">Developer</dt>
                <dd className="text-right">Mayari Studios</dd>
              </div>
              <div className="flex justify-between gap-6 py-4">
                <dt className="text-[#AAAAB0]">Genre</dt>
                <dd className="text-right">{game.genre}</dd>
              </div>
              <div className="flex justify-between gap-6 py-4">
                <dt className="text-[#AAAAB0]">Playable on</dt>
                <dd className="text-right">{game.platforms.length ? game.platforms.join(", ") : "To be announced"}</dd>
              </div>
              <div className="flex justify-between gap-6 py-4">
                <dt className="text-[#AAAAB0]">Status</dt>
                <dd className="text-right">{game.status}</dd>
              </div>
              <div className="flex justify-between gap-6 py-4">
                <dt className="text-[#AAAAB0]">{game.comingSoon ? "Release" : "Find it on"}</dt>
                <dd className="text-right">{game.comingSoon ? "Coming soon" : "itch.io"}</dd>
              </div>
              <div className="flex justify-between gap-6 py-4">
                <dt className="text-[#AAAAB0]">Privacy</dt>
                <dd className="text-right"><Link href={`/games/${game.slug}/privacy-policy`} className="text-[#E3FF04] hover:underline">Privacy policy</Link></dd>
              </div>
            </dl>
          </div>
        </section>

        <GameRequirements game={game} />

        <section aria-labelledby="more-games-title" className="mt-16 border-t border-[#353535] pt-10 md:mt-24">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <h2 id="more-games-title" className="text-3xl sm:text-4xl">More from Mayari</h2>
            <Link href="/#games" className="text-sm text-[#E3FF04] hover:underline">View all games</Link>
          </div>
          <div className="mt-8 grid gap-8 sm:grid-cols-2">
            {otherGames.map((other) => (
              <Link
                key={other.slug}
                href={`/games/${other.slug}`}
                className="group focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#E3FF04]"
              >
                <div className="relative aspect-video overflow-hidden bg-[#151515]">
                  <Image
                    src={other.img}
                    alt={`${other.title} cover art`}
                    fill
                    sizes="(min-width: 640px) 50vw, 100vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  {other.comingSoon && (
                    <span className="absolute bottom-4 left-4 bg-black/80 px-3 py-2 text-sm text-[#E3FF04]">Coming soon</span>
                  )}
                </div>
                <h3 className="mt-4 text-xl group-hover:text-[#E3FF04]">{other.title}</h3>
                <p className="mt-2 text-sm text-[#AAAAB0]">{other.comingSoon ? "Coming soon" : other.genre}</p>
              </Link>
            ))}
          </div>
        </section>
      </main>
      <footer className="border-t border-[#353535] px-4 py-8 text-center text-sm text-[#AAAAB0]">
        <p>Made in the Philippines by <Link href="/" className="text-white hover:text-[#E3FF04]">Mayari Studios</Link></p>
        <Link href={`/games/${game.slug}/privacy-policy`} className="mt-3 inline-block hover:text-[#E3FF04]">{game.title} privacy policy</Link>
      </footer>
    </div>
  );
}
