import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Footer from "@/components/Footer";
import Image from "next/image";

const services = [
  {
    title: "Quick-turn content",
    body: "For brands that need just one-off brand promotion by creators or influencers, no long term baggage, just quick and effective content that lands the essence of your product to a waiting audience.",
    cta: "Get started",
    image: "/ugc-creator-with-product-1.jpg",
  },
  {
    title: "Paid amplification",
    body: "This is organic content enjoying a turbo boost. No more praying for algorithms to favour your content, our paid experts help you maximise ROI, no gimmick, just unmatched know-how.",
    cta: "Get started",
    image: "/ugc-creator-with-product-2.jpg",
  },
  {
    title: "Always-on",
    body: "A simple but genius way to cut through the noise and build a fanbase for your product from outside-in. We source and manage creators that deliver ongoing content for your brand and fit right into your marketing calendar, monthly or all-year long.",
    cta: "Get started",
    image: "/ugc-creator-with-product-3.jpg",
  },
  {
    title: "Product seeding",
    body: "We situate your products right in the middle of culture and create FOMO by placing your iconic products in the hands of niche creators with clout or incredibly powerful influencers with massive buzz.",
    cta: "Get started",
    image: "/ugc-creator-with-product-4.jpg",
  },
  {
    title: "UGC",
    body: "We turn happy customers into your best marketers on social media, creating authentic stories that sell better than any ad. This is user-generated content the way it should be done!",
    cta: "Get started",
    image: "/ugc-creator-with-product-5.jpg",
  },
  {
    title: "Brand ambassador training & onboarding",
    body: "From signing to shining, we transform A-listers into authentic brand voices. Our elite onboarding ensures your celebrity or up-and-coming ambassadors don't just endorse, they embody your brand story flawlessly.",
    cta: "Get started",
    image: "/ugc-creator-with-product-6.jpg",
  },
  {
    title: "Creator programmes",
    body: "Make creators part of your DNA. We embed authentic voices directly into your business strategy, from youation and cultural integration that builds loyal communities and ROI that compounds over time.",
    cta: "Get started",
    image: "/african-creator-grid-1.jpg",
  },
  {
    title: "Content creation",
    body: "Let’s help you build a best-in-class content team, one that can deliver quick, reactive and proactive content, with a test and learn approach. The best part? They are exclusively yours!",
    cta: "Get started",
    image: "/african-creator-grid-2.jpg",
  },
];

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-grow">
        <section className="relative bg-primary text-white">
          <div className="absolute inset-0">
            <Image
              src="/african-creators-group.jpg"
              alt="African creators group"
              layout="fill"
              objectFit="cover"
              className="opacity-30"
            />
          </div>
          <div className="relative container mx-auto px-4 py-40 text-center">
            <h1 className="text-4xl font-bold md:text-6xl">
              We are a social-first advertising agency
            </h1>
            <p className="mt-4 text-lg md:text-xl">
              Dereinne uses the power of influencers and content creators to
              drive desire, sales and loyalty for your products whether on
              their platform or yours.
            </p>
            <Button size="lgx" className="mt-8 bg-secondary text-primary hover:bg-secondary/90">
              <img src="/dereinne-logo-inner.svg" alt="Dereinne Logo" className="h-10 w-10 transform scale-200 -mt-3" />
              Contact sales
            </Button>
          </div>
        </section>

        <section className="bg-white text-primary">
          <div className="container mx-auto px-4 py-20 text-center">
            <h2 className="text-3xl font-bold md:text-5xl">
              Intelligent creator marketing made for an era of artificial
              intelligence
            </h2>
            <p className="mt-4 text-lg md:text-xl">
              Our brand-first thinking ensures that we deliver creator or
              influencer campaigns that understand the nuances of your
              industry and that meet your specific business objectives.
            </p>
          </div>
        </section>

        <section className="bg-gray-100 text-primary">
          <div className="container mx-auto px-4 py-20 text-center">
            <h2 className="text-3xl font-bold md:text-5xl">
              Creator marketing is what we know how to do best
            </h2>
            <p className="mt-4 text-lg md:text-xl">
              There are a lot of good influencer marketing agencies out there,
              but no one does it with the brand-thinking, platform acumen and
              specialist flair of Dereinne.
            </p>
          </div>
        </section>

        <section className="bg-white py-20">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12 text-primary">
              Our services
            </h2>
            <div className="flex overflow-x-auto space-x-8 pb-8">
              {services.map((service, index) => (
                <div key={index} className="flex-shrink-0 w-80">
                  <Card className="flex flex-col h-full p-0 gap-0">
                    <Image src={service.image} alt={service.title} width={320} height={200} className="rounded-t-xl" />
                    <div className="p-6 flex flex-col flex-grow">
                      <CardHeader className="p-0">
                        <CardTitle className="text-primary">{service.title}</CardTitle>
                      </CardHeader>
                      <CardContent className="p-0 flex-grow mt-4">
                        <p className="text-primary">{service.body}</p>
                      </CardContent>
                      <CardFooter className="p-0 mt-auto pt-4">
                        <Button className="bg-secondary text-primary hover:bg-secondary/90">
                          <img src="/dereinne-logo-inner.svg" alt="Dereinne Logo" className="h-9 w-9 transform scale-200 -mt-3" />
                          {service.cta}
                        </Button>
                      </CardFooter>
                    </div>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-gray-100 py-20">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-4 text-primary">
              We are category-agnostic
            </h2>
            <p className="text-xl text-center mb-12 text-primary">Industries we serve:</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 text-primary">
              <ul className="space-y-4">
                <li>Food and beverages</li>
                <li>FMCG (Fast-Moving Consumer Goods)</li>
                <li>Fashion & Beauty</li>
                <li>E-commerce & retail</li>
              </ul>
              <ul className="space-y-4">
                <li>Travel & hospitality</li>
                <li>Technology & Electronics</li>
                <li>Financial Services</li>
                <li>Entertainment & Media</li>
              </ul>
              <ul className="space-y-4">
                <li>Automotive & Mobility</li>
                <li>NGOs, Advocacy & Government Programmes</li>
                <li>Fitness and health</li>
              </ul>
            </div>
            <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-4">
              <Image src="/african-ugc-creator-1.jpg" alt="African UGC creator" width={200} height={200} className="rounded-full object-cover w-40 h-40 mx-auto" />
              <Image src="/african-ugc-creator-2.jpg" alt="African UGC creator" width={200} height={200} className="rounded-full object-cover w-40 h-40 mx-auto" />
              <Image src="/african-ugc-creator-3.jpg" alt="African UGC creator" width={200} height={200} className="rounded-full object-cover w-40 h-40 mx-auto" />
              <Image src="/african-ugc-creator-4.jpg" alt="African UGC creator" width={200} height={200} className="rounded-full object-cover w-40 h-40 mx-auto" />
            </div>
          </div>
        </section>

        <section className="bg-white py-20">
          <div className="container mx-auto px-4 grid md:grid-cols-2 gap-12 items-center">
            <div className="text-center md:text-left">
              <h2 className="text-3xl font-bold md:text-5xl text-primary">Work with us your way.</h2>
              <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto md:mx-0 text-primary">
                Partner with us as your agency of record and we'll manage your
                entire creator ecosystem, from platform strategy to talent
                relationships. Or bring us in project by project when you need
                our expertise on specific campaigns or creator activations.
                Either way, we're managing the complexity so you can focus on
                results.
              </p>
            </div>
            <div>
              <Image src="/african-campaign-team.jpg" alt="Campaign team" width={600} height={400} className="rounded-xl" />
            </div>
          </div>
        </section>

        <section className="bg-gray-100 py-20">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold md:text-5xl">
              Ready to build a brand you love with us?
            </h2>
            <Button size="lgx" className="mt-8 bg-secondary text-primary hover:bg-secondary/90">
              <img src="/dereinne-logo-inner.svg" alt="Dereinne Logo" className="h-10 w-10 transform scale-200 -mt-3" />
              Contact sales
            </Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
