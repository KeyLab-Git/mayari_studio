import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Header from "@/components/Header";
import { OurGamesData } from "@/data/dummyData";

type PrivacyPageProps = {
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

export async function generateMetadata({ params }: PrivacyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const game = getGame(slug);
  const title = `${game.fullTitle} Privacy Policy`;
  const description = `Privacy information for ${game.fullTitle} by Mayari Studios.`;
  const url = `/games/${game.slug}/privacy-policy`;

  return {
    title,
    description,
    alternates: { canonical: url },
    ...(!game.privacyPolicy && { robots: { index: false, follow: true } }),
    openGraph: { title, description, url, images: [{ url: game.img, alt: game.title }] },
    twitter: { card: "summary_large_image", title, description, images: [game.img] },
  };
}

export default async function GamePrivacyPolicy({ params }: PrivacyPageProps) {
  const { slug } = await params;
  const game = getGame(slug);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-nova">
      <Header />
      <main className="mx-auto max-w-3xl px-4 pt-32 pb-20 md:pt-40">
        <Link href={`/games/${game.slug}`} className="text-sm text-[#E3FF04] hover:underline">Back to {game.title}</Link>
        <p className="mt-10 text-sm uppercase tracking-[0.2em] text-[#E3FF04]">{game.fullTitle}</p>
        <h1 className="mt-4 text-4xl sm:text-5xl">Privacy policy</h1>

        {game.privacyPolicy ? (
          <>
            <p className="mt-5 text-sm text-[#AAAAB0]">
              Effective and last updated: <time dateTime={game.privacyPolicy.updatedAt}>{game.privacyPolicy.updatedLabel}</time>
            </p>
            <p className="mt-8 text-lg leading-8 text-[#AAAAB0]">
              Mayari Studios develops Side Hustle: Grill and Grind. This policy explains the privacy practices of the game. It covers the game itself; storefronts, this website, and community services may have separate privacy practices.
            </p>
            <div className="mt-10 space-y-10 border-t border-[#353535] pt-10 text-base leading-8 text-[#AAAAB0] [&_h2]:mb-4 [&_h2]:text-2xl [&_h2]:leading-tight [&_h2]:text-white">
              <section aria-labelledby="data-collection">
                <h2 id="data-collection">Information collected by the game</h2>
                <p>Side Hustle does not collect or transmit personal information or player activity to Mayari Studios. The game does not use advertising trackers or third-party analytics to monitor players.</p>
              </section>
              <section aria-labelledby="local-saves">
                <h2 id="local-saves">Game saves and device storage</h2>
                <p>Game progress and settings are stored locally on your device. These files are used to save your progress and preferences. They are not uploaded to Mayari Studios or a cloud-save service by the game, and we cannot access them remotely.</p>
                <p className="mt-4">You control these files through your device. Deleting local save data may permanently remove your progress. Uninstalling the game may leave save files behind, depending on your device and installation method.</p>
              </section>
              <section aria-labelledby="sharing">
                <h2 id="sharing">Data sharing and selling</h2>
                <p>Because the game does not collect player information, Mayari Studios has no personal information from gameplay to sell, share, or retain on its servers.</p>
              </section>
              <section aria-labelledby="third-parties">
                <h2 id="third-parties">Storefronts and other services</h2>
                <p>If you buy or download the game through itch.io, that platform and its payment providers handle information under their own privacy policies. Their account, purchase, and website practices are separate from the game. Read the <a href="https://itch.io/docs/legal/privacy-policy" target="_blank" rel="noopener noreferrer" className="text-[#E3FF04] underline underline-offset-4">itch.io privacy policy</a> for details.</p>
                <p className="mt-4">If you visit our social pages or contact us through a community platform, that platform also processes information under its own policies.</p>
              </section>
              <section aria-labelledby="contact-information">
                <h2 id="contact-information">Information you choose to send us</h2>
                <p>If you send a support request, bug report, or message, we receive the information you choose to include and the contact details provided by the messaging service. We use that information to respond and address your request. Please avoid including sensitive information in reports or screenshots.</p>
                <p className="mt-4">We keep support correspondence only as long as needed to resolve the request and meet applicable legal obligations. You may contact us to request access, correction, or deletion of information you have sent us, subject to applicable law and the platform&apos;s own controls.</p>
              </section>
              <section aria-labelledby="children">
                <h2 id="children">Children&apos;s privacy</h2>
                <p>The game does not collect personal information from players of any age. If you believe a child has sent personal information to Mayari Studios through a support or community channel, please contact us so we can address it.</p>
              </section>
              <section aria-labelledby="policy-changes">
                <h2 id="policy-changes">Changes to this policy</h2>
                <p>If the game&apos;s privacy practices change, we will update this page and its revision date. Any future features that collect personal information will be described in an updated policy before they are introduced.</p>
              </section>
              <section aria-labelledby="privacy-contact">
                <h2 id="privacy-contact">Contact Mayari Studios</h2>
                <p>For privacy questions or requests relating to Side Hustle: Grill and Grind, message <a href="https://www.facebook.com/profile.php?id=61570756795274" target="_blank" rel="noopener noreferrer" className="text-[#E3FF04] underline underline-offset-4">Mayari Studios on Facebook</a>. Please mention the game and your privacy request.</p>
              </section>
            </div>
          </>
        ) : (
          <section className="mt-10 border-t border-[#353535] pt-8">
            <h2 className="text-2xl">Privacy policy coming soon</h2>
            <p className="mt-5 text-base leading-8 text-[#AAAAB0]">{game.title} is an upcoming game. Its privacy policy will be published here before release, with details about game data, device storage, and any third-party services.</p>
            <p className="mt-4 text-base leading-8 text-[#AAAAB0]">For questions in the meantime, contact <a href="https://www.facebook.com/profile.php?id=61570756795274" target="_blank" rel="noopener noreferrer" className="text-[#E3FF04] hover:underline">Mayari Studios on Facebook</a>.</p>
          </section>
        )}
      </main>
    </div>
  );
}
