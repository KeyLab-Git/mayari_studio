import Image from 'next/image'
import Link from 'next/link'
import { OurGamesData } from '@/data/dummyData'

export default function OurGames() {
  return (
    <section id="games" data-scroll-section aria-labelledby="our-games-title" className='scroll-mt-28 px-4 md:px-20 flex justify-between items-center font-nova'>
        <div className="max-w-7xl mx-auto flex flex-col gap-y-15 border-b border-b-[#353535] py-10 w-full">
             <div className="flex flex-col gap-y-5">
                <span className='text-[#E3FF04] text-sm'>02 / GAMES</span>
                <h2 id="our-games-title" className='text-6xl'>Our games</h2>
             </div>
             <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                {OurGamesData.map((data) => (
                    <Link
                        key={data.id}
                        href={`/games/${data.slug}`}
                        aria-label={`View ${data.fullTitle}`}
                        className="group flex flex-col items-start gap-y-2 rounded-sm focus-visible:outline-2 focus-visible:outline-offset-8 focus-visible:outline-[#E3FF04]"
                    >
                        <div className='relative w-full h-52 overflow-hidden'>
                            <Image src={data.img} alt={`${data.title} cover art`} fill sizes="(min-width: 768px) 33vw, 100vw" className='object-cover transition-transform duration-300 group-hover:scale-105' />
                            {data.comingSoon && (
                                <div className='absolute inset-0 bg-black/40 flex items-center justify-center backdrop-blur-xs'>
                                    <span className='text-white font-semibold text-base'>Coming Soon</span>
                                </div>
                            )}
                        </div>
                        <h3 className='text-lg'>{data.title}</h3>
                        <p className='text-[#AAAAB0] text-sm'>{data.comingSoon ? 'Coming soon' : data.genre}</p>
                        <span className='text-[#E3FF04] group-hover:text-[#d2d99a] text-sm'>View game</span>
                    </Link>
                ))}
             </div>
        </div>
    </section>
  )
}
