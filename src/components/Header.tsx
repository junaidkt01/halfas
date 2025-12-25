'use client'

import Image from "next/image"
import Link from "next/link";
import { usePathname } from "next/navigation";



const links = [
    { name: "Works", href: "/works" },
    { name: "About", href: "/about" },
    { name: "Contact", href: "/contact" },
];

export const BannerHeader = () => {
    // const pathname = usePathname();
    return (
        <header className="absolute top-0 flex justify-between items-center w-full h-21 px-37.5" >
            <Image src="/header_icon.svg" alt="header icon" height={20} width={99} />
            <div className="flex gap-2.5" >
                {
                    links.map((link, i) => {
                        return <Link key={i} className="hover:underline" href={link.href} >{link.name}</Link>
                    })
                }
            </div>
        </header>
    )
}