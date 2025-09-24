import Image from 'next/image';
import Link from 'next/link';
import { FaInstagram, FaLinkedin, FaTiktok, FaTwitter } from 'react-icons/fa';

export default function Footer() {
  return (
    <footer className="bg-primary text-white">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="space-y-4">
            <Image src="/dereinne-logo-multi.svg" alt="Dereinne Logo" width={150} height={50} />
            <p className="text-sm">
              Our one promise is superior execution. You will experience it from when you interact with us down to
              campaign delivery. This is the reason we exist: To do things others won’t do for your brand.
            </p>
          </div>
          <div>
            <h3 className="font-bold mb-4">Pages</h3>
            <ul className="space-y-2">
              <li><Link href="/about">About us</Link></li>
              <li><Link href="/blog">Blog</Link></li>
              <li><Link href="/contact">Contact us</Link></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold mb-4">Socials</h3>
            <div className="flex space-x-4">
              <a href="https://www.instagram.com/meetdereinne" target="_blank" rel="noopener noreferrer">
                <FaInstagram className="h-6 w-6 text-white hover:text-secondary" />
              </a>
              <a href="https://www.linkedin.com/company/meetdereinne" target="_blank" rel="noopener noreferrer">
                <FaLinkedin className="h-6 w-6 text-white hover:text-secondary" />
              </a>
              <a href="https://www.tiktok.com/@meetdereinne" target="_blank" rel="noopener noreferrer">
                <FaTiktok className="h-6 w-6 text-white hover:text-secondary" />
              </a>
              <a href="https://twitter.com/meetdereinne" target="_blank" rel="noopener noreferrer">
                <FaTwitter className="h-6 w-6 text-white hover:text-secondary" />
              </a>
            </div>
          </div>
        </div>
        <div className="border-t border-gray-800 mt-8 pt-8 text-sm text-gray-500">
          <div className="flex flex-col md:flex-row justify-between">
            <p>&copy; 2025 Dereinne®. All rights reserved.</p>
            <div className="mt-4 md:mt-0">
              <p>Dereinne is a company registered in Nigeria with the Corporate Affairs Commission (CAC). Registration Number: 8533832</p>
              <p>Office: 7 Ibiyinka Olorunbe, Victoria Island, Lagos 101241, Lagos</p>
              <p>Dereinne® is a registered trademark of Grand Seafood Okra Limited.</p>
              <p>We operate in strict compliance with Nigerian advertising, data protection, and influencer marketing regulations, ensuring all campaigns meet industry and legal standards.</p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
