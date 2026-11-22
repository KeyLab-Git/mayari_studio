import Link from "next/link"
import Image from 'next/image'

export default function Header() {
  return (
    <nav aria-label="Main navigation" className="fixed top-0 left-0 w-full px-4 md:px-20 h-[100px] flex justify-between gap-4 items-center font-nova z-50 bg-black/80 text-white backdrop-blur-md">
        <Link href="/" aria-label="Mayari Studios home" className="relative w-28 sm:w-40 h-13 shrink-0">
        <Image 
          src="/logo_white.svg" 
          alt="Mayari Studios Logo" 
          fill
          priority
          className="object-contain object-left"
        />
      </Link>
        <ul className="flex items-center gap-x-4 sm:gap-x-5 md:absolute md:left-1/2 md:-translate-x-1/2">
            <li>
                <Link href={'/'}>Home</Link>
            </li>
            <li><Link href={'/#about'}>About</Link></li>
            <li><Link href={'/#games'}>Games</Link></li>
        </ul>
    </nav>
  )
}
