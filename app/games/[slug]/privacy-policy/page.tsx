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
        <h1 className="mt-4 text-4xl sm:text-5xl">Privacy Policy</h1>

        {game.privacyPolicy ? (
          <>
            <p className="mt-5 text-sm text-[#AAAAB0]">
              <span className="block"><strong>Originally effective:</strong> <time dateTime={game.privacyPolicy.effectiveAt}>{game.privacyPolicy.effectiveLabel}</time></span>
              <span className="mt-2 block"><strong>Last updated:</strong> <time dateTime={game.privacyPolicy.updatedAt}>{game.privacyPolicy.updatedLabel}</time></span>
            </p>
            <p className="mt-8 text-lg leading-8 text-[#AAAAB0]">
              Mayari Studios develops and operates Side Hustle: Grill and Grind. This Privacy Policy describes how information is processed when players access the game across supported platforms, including Windows PC, Android, and iOS.
            </p>
            <div className="mt-10 space-y-10 border-t border-[#353535] pt-10 text-base leading-8 text-[#AAAAB0] [&_h2]:mb-4 [&_h2]:text-2xl [&_h2]:leading-tight [&_h2]:text-white [&_p+p]:mt-4 [&_ul]:my-4 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-6 [&_a]:text-[#E3FF04] [&_a]:underline [&_a]:underline-offset-4">
              <section aria-labelledby="data-collection">
                <h2 id="data-collection">1. Information We Process</h2>
                <p>Side Hustle is designed to minimize the collection of personal information. Players are not required to provide their real name, email address, telephone number, or other personal contact information to access regular gameplay.</p>
                <p>The game does not use advertising trackers or collect personal information for targeted advertising.</p>
              </section>
              <section aria-labelledby="online-multiplayer">
                <h2 id="online-multiplayer">2. Online Multiplayer</h2>
                <p>Side Hustle offers online multiplayer functionality that allows players to connect and interact within shared game sessions.</p>
                <p>To provide multiplayer functionality, the game may process technical and gameplay-related information, including:</p>
                <ul>
                  <li>Player display names and session identifiers.</li>
                  <li>Network addresses and connection information.</li>
                  <li>Lobby and room identifiers.</li>
                  <li>Player movements, actions, and gameplay states.</li>
                  <li>Network latency and connection status.</li>
                </ul>
                <p>This information is processed to establish multiplayer connections, synchronize gameplay, maintain session functionality, and troubleshoot technical issues.</p>
                <p>Depending on the connection method, certain network information may be accessible to session hosts, connected players, or networking service providers.</p>
              </section>
              <section aria-labelledby="local-saves">
                <h2 id="local-saves">3. Game Saves and Device Storage</h2>
                <p>Game progress, preferences, and settings are stored locally on your device.</p>
                <p>During multiplayer sessions, relevant gameplay information may be transmitted between connected devices to synchronize the game environment.</p>
                <p>Deleting local save data may permanently remove your progress. Uninstalling the game may remove or retain save files depending on your platform and installation method.</p>
              </section>
              <section aria-labelledby="in-app-purchases">
                <h2 id="in-app-purchases">4. In-App Purchases</h2>
                <p>Side Hustle may offer optional purchases, including permanent access to the full game and additional digital content.</p>
                <p>Transactions are processed through the applicable distribution platform, including Google Play, the Apple App Store, and itch.io.</p>
                <p>Mayari Studios does not directly receive or store your complete credit card information, banking credentials, or payment passwords.</p>
                <p>Purchase identifiers, transaction information, and purchase entitlement status may be processed to verify purchases, restore purchased content, prevent unauthorized access, and manage refunds.</p>
              </section>
              <section aria-labelledby="third-parties">
                <h2 id="third-parties">5. Third-Party Services</h2>
                <section aria-labelledby="epic-online-services" className="mb-6">
                  <h3 id="epic-online-services" className="mb-4 text-xl leading-tight text-white">Epic Online Services (EOS)</h3>
                  <p>Side Hustle: Grill and Grind uses Epic Online Services, provided by Epic Games, to facilitate online multiplayer functionality, private multiplayer rooms, player identification, networking, and voice communication.</p>
                  <p>Epic Online Services may process player display names, unique user identifiers, IP addresses, device and connection information, multiplayer session information, technical diagnostics, and voice communications necessary to deliver these services.</p>
                  <p>This information is processed to establish multiplayer connections, synchronize gameplay, facilitate voice communication, maintain service reliability, and support online functionality.</p>
                  <p>For more information regarding Epic&apos;s data processing and privacy practices, please refer to:</p>
                  <ul>
                    <li><a href="https://legal.epicgames.com/epicgames/privacy-policy" target="_blank" rel="noopener noreferrer">Epic Games Privacy Policy</a></li>
                    <li><a href="https://onlineservices.epicgames.com/services/terms/trust-statement" target="_blank" rel="noopener noreferrer">Epic Online Services Data Privacy, Security and Trust Commitment</a></li>
                  </ul>
                </section>
                <p>Applicable privacy policies include:</p>
                <ul>
                  <li><a href="https://policies.google.com/privacy" target="_blank" rel="noopener noreferrer">Google Privacy Policy</a></li>
                  <li><a href="https://www.apple.com/legal/privacy/" target="_blank" rel="noopener noreferrer">Apple Privacy Policy</a></li>
                  <li><a href="https://itch.io/docs/legal/privacy-policy" target="_blank" rel="noopener noreferrer">itch.io Privacy Policy</a></li>
                  <li><a href="https://www.revenuecat.com/privacy" target="_blank" rel="noopener noreferrer">RevenueCat Privacy Policy</a></li>
                </ul>
                <p>Where RevenueCat is integrated, purchase history and associated customer identifiers are processed to verify transactions, manage purchased content, restore access, and provide purchase-related analytics.</p>
              </section>
              <section aria-labelledby="sharing">
                <h2 id="sharing">6. Data Sharing and Selling</h2>
                <p>Mayari Studios does not sell personal information or use player information for targeted advertising.</p>
                <p>Information may be transmitted to connected players and authorized service providers when necessary to facilitate multiplayer gameplay, verify purchases, provide technical support, or comply with applicable legal obligations.</p>
              </section>
              <section aria-labelledby="retention-security">
                <h2 id="retention-security">7. Data Retention and Security</h2>
                <p>Information processed during multiplayer sessions is retained only as necessary to operate the service and address applicable technical, security, or legal requirements.</p>
                <p>Purchase-related records may be retained as necessary to maintain purchased content, process refunds, prevent fraud, and meet applicable legal obligations.</p>
                <p>Mayari Studios takes reasonable measures to protect information against unauthorized access, disclosure, alteration, and misuse.</p>
              </section>
              <section aria-labelledby="contact-information">
                <h2 id="contact-information">8. Information You Choose to Send Us</h2>
                <p>When you voluntarily submit a support request, bug report, or message, we may receive the information and contact details you choose to provide.</p>
                <p>This information is used to respond to inquiries, investigate technical issues, and improve the game.</p>
                <p>Please avoid submitting sensitive personal information through support requests or screenshots.</p>
              </section>
              <section aria-labelledby="privacy-rights">
                <h2 id="privacy-rights">9. Your Privacy Rights</h2>
                <p>Subject to applicable law, players may request access, correction, or deletion of personal information held by Mayari Studios.</p>
                <p>Local game data can be managed or deleted directly through the player&apos;s device.</p>
                <p>Requests concerning information held by third-party platforms may also be subject to their respective privacy policies and procedures.</p>
              </section>
              <section aria-labelledby="children">
                <h2 id="children">10. Children&apos;s Privacy</h2>
                <p>Mayari Studios does not knowingly collect personal contact information from children in violation of applicable privacy laws.</p>
                <p>Parents and guardians are encouraged to supervise children&apos;s participation in online multiplayer activities and interactions with other players.</p>
                <p>If you believe a child has provided personal information inappropriately, please contact us.</p>
              </section>
              <section aria-labelledby="international-processing">
                <h2 id="international-processing">11. International Data Processing</h2>
                <p>Online multiplayer services and third-party providers may process information in countries other than the player&apos;s country of residence, subject to applicable privacy requirements.</p>
              </section>
              <section aria-labelledby="policy-changes">
                <h2 id="policy-changes">12. Changes to This Privacy Policy</h2>
                <p>Mayari Studios may update this Privacy Policy to reflect changes in gameplay features, technical infrastructure, third-party services, and applicable legal requirements.</p>
                <p>The latest version will be published on our official website with an updated revision date.</p>
              </section>
              <section aria-labelledby="privacy-contact">
                <h2 id="privacy-contact">13. Contact Information</h2>
                <p>For privacy questions, support requests, or data-related inquiries, contact:</p>
                <p><strong>Mayari Studios</strong><br />Developer of Side Hustle: Grill and Grind<br />General Santos City, Philippines</p>
                <p><a href="https://www.facebook.com/profile.php?id=61570756795274" target="_blank" rel="noopener noreferrer">Official Facebook Page</a></p>
                <p>Please include the game title and the nature of your privacy request.</p>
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
