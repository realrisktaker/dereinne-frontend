import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import Footer from "@/components/Footer";

const services = [
  {
    title: "Quick-turn content",
    body: "For brands that need just one-off brand promotion by creators or influencers, no long term baggage, just quick and effective content that lands the essence of your product to a waiting audience.",
    cta: "Get started",
  },
  {
    title: "Paid amplification",
    body: "This is organic content enjoying a turbo boost. No more praying for algorithms to favour your content, our paid experts help you maximise ROI, no gimmick, just unmatched know-how.",
    cta: "Get started",
  },
  {
    title: "Always-on",
    body: "A simple but genius way to cut through the noise and build a fanbase for your product from outside-in. We source and manage creators that deliver ongoing content for your brand and fit right into your marketing calendar, monthly or all-year long.",
    cta: "Get started",
  },
  {
    title: "Product seeding",
    body: "We situate your products right in the middle of culture and create FOMO by placing your iconic products in the hands of niche creators with clout or incredibly powerful influencers with massive buzz.",
    cta: "Get started",
  },
  {
    title: "UGC",
    body: "We turn happy customers into your best marketers on social media, creating authentic stories that sell better than any ad. This is user-generated content the way it should be done!",
    cta: "Get started",
  },
  {
    title: "Brand ambassador training & onboarding",
    body: "From signing to shining, we transform A-listers into authentic brand voices. Our elite onboarding ensures your celebrity or up-and-coming ambassadors don't just endorse, they embody your brand story flawlessly.",
    cta: "Get started",
  },
  {
    title: "Creator programmes",
    body: "Make creators part of your DNA. We embed authentic voices directly into your business strategy, from youation and cultural integration that builds loyal communities and ROI that compounds over time.",
    cta: "Get started",
  },
  {
    title: "Content creation",
    body: "Let’s help you build a best-in-class content team, one that can deliver quick, reactive and proactive content, with a test and learn approach. The best part? They are exclusively yours!",
    cta: "Get started",
  },
];

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen">
      <main className="flex-grow">
        <section className="bg-gray-900 text-white">
          <div className="container mx-auto px-4 py-20 text-center">
            <h1 className="text-4xl font-bold md:text-6xl">
              We are a social-first advertising agency
            </h1>
            <p className="mt-4 text-lg md:text-xl">
              Dereinne uses the power of influencers and content creators to
              drive desire, sales and loyalty for your products whether on
              their platform or yours.
            </p>
            <Button className="mt-8">Contact sales</Button>
          </div>
        </section>
        <section className="bg-white text-gray-900">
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
        <section className="bg-gray-100 text-gray-900">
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
            <h2 className="text-3xl font-bold text-center mb-12">
              Our services
            </h2>
            <div className="flex overflow-x-auto space-x-8 pb-8">
              {services.map((service, index) => (
                <div key={index} className="flex-shrink-0 w-80">
                  <Card>
                    <CardHeader>
                      <CardTitle>{service.title}</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <p>{service.body}</p>
                    </CardContent>
                    <CardFooter>
                      <Button>{service.cta}</Button>
                    </CardFooter>
                  </Card>
                </div>
              ))}
            </div>
          </div>
        </section>
        <section className="bg-gray-100 py-20">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-4">
              We are category-agnostic
            </h2>
            <p className="text-xl text-center mb-12">Industries we serve:</p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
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
          </div>
        </section>
        <section className="bg-white py-20">
          <div className="container mx-auto px-4 text-center">
            <h2 className="text-3xl font-bold md:text-5xl">
              Work with us your way.
            </h2>
            <p className="mt-4 text-lg md:text-xl max-w-3xl mx-auto">
              Partner with us as your agency of record and we'll manage your
              entire creator ecosystem, from platform strategy to talent
              relationships. Or bring us in project by project when you need
              our expertise on specific campaigns or creator activations.
              Either way, we're managing the complexity so you can focus on
              results.
            </p>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
