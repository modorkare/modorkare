
import React from "react";
import Link from "next/link";
import Image from "next/image";
import { IconBrandThreads , IconBrandX , IconBrandLinkedin,IconBrandInstagram } from '@tabler/icons-react';

const Footer = () => {
  const linkGroups = [
    {
      title: "Shop",
      links: [
        { name: "New Arrivals", href: "/shop" },
        { name: "Sunscreen", href: "/shop?category=sunscreen" },
        { name: "Cleanser", href: "/shop?category=cleanser" },
        // { name: "Women's Collection", href: "/shop?category=women" },
        // { name: "Casual Collection", href: "/shop?category=casual" },
      ],
    },
    {
      title: "Support",
      links: [
        { name: "Contact Us", href: "/contact" },
        { name: "Shipping Info", href: "/shipping-policy" },
        { name: "Returns & Exchanges", href: "/return-policy" },
        { name: "About Us", href: "/about" },
      ],
    },
    {
      title: "Legal",
      links: [
        { name: "Terms of Service", href: "/privacy-policy" },
        { name: "Privacy Policy", href: "/privacy-policy" },
        { name: "Refund Policy", href: "/return-policy" },
        { name: "Shipping Policy", href: "/shipping-policy" },
      ],
    },
  ];

  const socialLinks = [
    { icon: <IconBrandInstagram size={18} color="white" />, href: "https://www.instagram.com/kosmo._clothing?igsh=M2hucndpMGx5MGtk" },
    // { icon: <IconBrandThreads size={18} color="white"/>, href: "https://www.threads.com/@kosmo._clothing?igshid=NTc4MTIwNjQ2YQ==" },
    // { icon: <IconBrandX size={18} color="white" />, href: "https://x.com/kosmo_clothing?s=21" },
    // { icon: <IconBrandLinkedin size={18} color="white"/>, href: "https://www.linkedin.com/in/kosmo-clothing-44aa00363?utm_source=share&utm_campaign=share_via&utm_content=profile&utm_medium=ios_app" },
  ];

  return (
    <footer className="border-t border-gray-100 dark:border-gray-800 bg-[#7e61ae] dark:bg-gray-950">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-12 md:py-16">
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-10">
          {/* Brand column */}
          <div className="lg:col-span-2 space-y-6">
            <div className="flex items-center gap-3   w-[80vw] sm:w-fit px-5 py-1 rounded-4xl">
              <Image
                src="/modokareLogo12.png"
                alt="Kosmo Logo"
                width={50}
                height={50}
                className="rounded-full"
                priority
              />
              <Image
                src="/modokareLogo2.png"
                alt="Kosmo Logo"
                width={150}
                height={150}
                className="rounded-full"
                priority
              />
              {/* <h2 className="text-3xl text-[#fdfdfd] font-bold">MODORKARE</h2> */}
            </div>
            <p className="text-white dark:text-gray-400 text-[15px] leading-relaxed max-w-xs">
              {/* At Modorkare, skincare is more than a routine—it’s a mindful ritual crafted with nature and backed by science. Every product is designed to restore, protect, and bring out your natural glow, because your skin deserves more than care—it deserves Modorkare */}
            </p>
            
           
          </div>
          <div className="w-[2vw]  mx-30 sm:hidden"></div>

          {/* Link groups */}
          {linkGroups.map((group) => (
            <div key={group.title} className="space-y-2">
              <h3 className="sm:text-lg text-sm font-semibold text-gray-100 dark:text-white uppercase tracking-wider">
                {group.title}
              </h3>
              <ul className="space-y-2">
                {group.links.map((link) => (
                  <li key={link.name}>
                    <Link
                      href={link.href}
                      className="text-sm text-white/70  hover:text-white  transition-colors"
                    >
                      {link.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* Bottom section */}
        <div className="mt-16 pt-8 border-t border-gray-100/30 dark:border-gray-800 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-md text-gray-200 ">
            Designed by <Link href={"https://www.webcodge.in"} className="hover:underline">webcodge</Link>
          </p>
          <p className="text-md text-gray-200 ">
            © {new Date().getFullYear()} modorkare
          </p>
          
          <div className="flex items-center gap-4">
            <div className="flex gap-4">
              {socialLinks.map((social, index) => (
                <Link
                  key={index}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-gray-900 dark:hover:text-white transition-colors"
                >
                  {social.icon}
                </Link>
              ))}
            </div>
            
            <div className="hidden md:flex items-center gap-4">
              <Link href="/terms-of-service" className="text-xs text-gray-100 hover:text-white dark:hover:text-white transition-colors">
                Terms
              </Link>
              <Link href="/privacy-policy" className="text-xs text-gray-100 hover:text-white dark:hover:text-white transition-colors">
                Privacy
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;