import Image from 'next/image';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="relative pt-6 bg-black text-white overflow-hidden">


      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="space-y-4 md:col-span-2">
            <div className="flex items-center gap-3">
              <Image src="/dereinne-logo-multi.svg" alt="Dereinne" width={160} height={48} />
            </div>

            <p className="text-[13px] text-[rgba(230,230,230,0.9)] max-w-[52ch]">
              Our one promise is superior execution. You will experience it from when you interact with us down to campaign delivery. This is the reason we exist: To do things others won’t do for your brand.
            </p>

            <div className="flex items-center gap-6 mt-4 text-[13px] text-[rgba(230,230,230,0.85)] mb-4 font-semibold">
              <a href="https://www.instagram.com/meetdereinne" target="_blank" rel="noopener noreferrer" className="hover:text-secondary cursor-pointer">Instagram</a>
              <a href="https://www.linkedin.com/company/meetdereinne" target="_blank" rel="noopener noreferrer" className="hover:text-secondary cursor-pointer">LinkedIn</a>
              <a href="https://www.tiktok.com/@meetdereinne" target="_blank" rel="noopener noreferrer" className="hover:text-secondary cursor-pointer">TikTok</a>
              <a href="https://x.com/meetdereinne" target="_blank" rel="noopener noreferrer" className="hover:text-secondary cursor-pointer">X</a>
            </div>

            <div className="grid text-[13px] text-[rgba(230,230,230,0.7)] mt-4 ">
              <p>
                Dereinne is a company registered in Nigeria with the Corporate Affairs Commission (CAC).
              </p>

              <p>
                <span className="font-semibold text-[13px]">Registration Number:</span> 8533832
              </p>
              <p>
                <span className="font-semibold text-[13px]">Office:</span> 7 Ibiyinka Olorunbe, Victoria Island, Lagos 101241, Lagos
              </p>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <ul className="mt-4 space-y-3 text-[13px] text-[rgba(230,230,230,0.85)]">
              <li>
                <Link href="/about" className="hover:text-secondary cursor-pointer block w-full text-left">About Us</Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-secondary cursor-pointer block w-full text-left">Services</Link>
              </li>
              <li>
                <Link href="/case-studies" className="hover:text-secondary cursor-pointer block w-full text-left">Case Studies</Link>
              </li>
              <li>
                <Link href="/careers" className="hover:text-secondary cursor-pointer block w-full text-left">Careers</Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-secondary cursor-pointer block w-full text-left">Blog</Link>
              </li>
              <li>
                <Link href="meet@dereinne.com" className="hover:text-secondary cursor-pointer block w-full text-left">Contact</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold">Legal & Policies</h3>
            <ul className="mt-4 space-y-3 text-[13px] text-[rgba(230,230,230,0.85)]">
              <li>
                <Link href="/privacy" className="hover:text-secondary cursor-pointer block w-full text-left">Privacy Policy</Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-secondary cursor-pointer block w-full text-left">Terms of Service</Link>
              </li>
              <li>
                <Link href="/regulatory" className="hover:text-secondary cursor-pointer block w-full text-left">Regulatory Compliance</Link>
              </li>
              <li>
                <Link href="/cookies" className="hover:text-secondary cursor-pointer block w-full text-left">Cookies Policy</Link>
              </li>
            </ul>
          </div>



        </div>
      </div>




      {/* Bottom section with trademark and copyright - separated and centered with a horizontal line */}
      <div className="mt-3">
        <hr className="border-t border-gray-700" />
        <div className="container mx-auto px-4 py-6">
          <div className="flex flex-col items-center text-center max-w-2xl mx-auto">
            <p className="text-[13px] text-[rgba(230,230,230,0.85)] mb-3">
              Dereinne is a registered trademark of Grand Seafood Okra Limited. We operate in strict compliance with Nigerian advertising, data protection,
              and influencer marketing regulations, ensuring all campaigns meet industry and legal standards.
            </p>
            <p className="text-[12px] text-[rgba(230,230,230,0.6)]">
              © {new Date().getFullYear()} Dereinne. All rights reserved.
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}