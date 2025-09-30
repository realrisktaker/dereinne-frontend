import { Button } from "./ui/button";

const HeroSection = () => {
  return (
    <section className="rough-web-bg text-primary min-h-screen flex items-center">
      <div className="container mx-auto px-4 py-16 text-center">
        <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight">
          We are a <span className="paint-highlight">social-first</span> advertising agency
        </h1>
        <p className="mt-6 text-lg md:text-xl max-w-3xl mx-auto leading-relaxed">
          Dereinne uses the power of influencers and content creators to drive desire, sales and loyalty for your products whether on their platform or yours.
        </p>
        <div className="mt-10">
          <Button size="lg" className="bg-secondary text-primary hover:bg-secondary/90 px-8 py-3 text-lg">
            Contact sales
          </Button>
        </div>
      </div>
    </section>
  );
};

export default HeroSection;