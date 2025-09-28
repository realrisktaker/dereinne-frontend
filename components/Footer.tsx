import Image from 'next/image';
import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="relative bg-black text-white overflow-hidden">
      

      <div className="container mx-auto px-4 py-16">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="space-y-4 md:col-span-2">
            <div className="flex items-center gap-3">
              <Image src="/dereinne-logo-multi.svg" alt="Dereinne" width={160} height={48} />
            </div>

            <p className="text-sm text-[rgba(230,230,230,0.9)] max-w-[52ch]">
              At Dereinne®, the difference is always in the execution. Superior execution isn't just our promise—it's our
              standard. From creator partnerships to content delivery, every detail is handled with precision, urgency,
              and impact.
            </p>

            <h4 className="mt-3 font-semibold">Compliance</h4>
            <p className="text-sm text-[rgba(230,230,230,0.65)] max-w-[64ch]">
              We stay ahead of industry regulations so you don't have to. Dereinne® ensures every campaign complies with
              advertising, influencer, and data protection laws—giving you peace of mind while we focus on performance.
            </p>

            <div className="flex items-center gap-6 mt-4 text-sm text-[rgba(230,230,230,0.85)] mb-4 font-semibold">
              <a href="https://www.instagram.com/meetdereinne" target="_blank" rel="noopener noreferrer" className="hover:text-secondary cursor-pointer">Instagram</a>
              <a href="https://www.linkedin.com/company/meetdereinne" target="_blank" rel="noopener noreferrer" className="hover:text-secondary cursor-pointer">LinkedIn</a>
              <a href="https://www.tiktok.com/@meetdereinne" target="_blank" rel="noopener noreferrer" className="hover:text-secondary cursor-pointer">TikTok</a>
              <a href="https://x.com/meetdereinne" target="_blank" rel="noopener noreferrer" className="hover:text-secondary cursor-pointer">X</a>
            </div>
          </div>

          <div>
            <h3 className="text-lg font-semibold">Quick Links</h3>
            <ul className="mt-4 space-y-3 text-sm text-[rgba(230,230,230,0.85)]">
              <li>
                <Link href="/about" className="hover:text-secondary cursor-pointer">About Us</Link>
              </li>
              <li>
                <Link href="/services" className="hover:text-secondary cursor-pointer">Services</Link>
              </li>
              <li>
                <Link href="/case-studies" className="hover:text-secondary cursor-pointer">Case Studies</Link>
              </li>
              <li>
                <Link href="/careers" className="hover:text-secondary cursor-pointer">Careers</Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-secondary cursor-pointer">Blog</Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-secondary cursor-pointer">Contact</Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-lg font-semibold">Legal & Policies</h3>
            <ul className="mt-4 space-y-3 text-sm text-[rgba(230,230,230,0.85)]">
              <li>
                <Link href="/privacy" className="hover:text-secondary cursor-pointer">Privacy Policy</Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-secondary cursor-pointer">Terms of Service</Link>
              </li>
              <li>
                <Link href="/regulatory" className="hover:text-secondary cursor-pointer">Regulatory Compliance</Link>
              </li>
              <li>
                <Link href="/cookies" className="hover:text-secondary cursor-pointer">Cookies Policy</Link>
              </li>
            </ul>
          </div>
        </div>

        

        <div className="grid gap-3 text-[13px] text-[rgba(230,230,230,0.7)]">
          <p>
            Dereinne® is a company registered in Nigeria with the Corporate Affairs Commission (CAC).
          </p>

            <p>
            <span className="font-medium text-[rgba(230,230,230,0.9)]">Registration Number:</span> 8533832
            </p>
            <p>
            <span className="font-medium text-[rgba(230,230,230,0.9)]">Registered Office:</span> 7 Ibiyinka Olorunbe, Victoria Island, Lagos 101241, Lagos
            </p>

          <p>
            Dereinne® is a registered trademark of Grand Seafood Okra Limited. We operate in strict compliance with Nigerian advertising, data protection,
            and influencer marketing regulations, ensuring all campaigns meet industry and legal standards.
          </p>

            <p className="text-[12px] text-[rgba(230,230,230,0.6)]">
            © {new Date().getFullYear()} Dereinne®. All rights reserved.
            </p>
        </div>
      </div>
    </footer>
  );
}
