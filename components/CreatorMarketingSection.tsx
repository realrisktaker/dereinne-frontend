import Image from 'next/image';

const CreatorMarketingSection = () => {
  return (
    <section className="relative bg-[#991B1B] py-16 md:py-24">
      <div className="container mx-auto px-4">
      {/* Main Heading */}
      <div className="text-center max-w-4xl mx-auto mb-12 md:mb-16">
        <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-4">
          Creator marketing is what {/* <br className="hidden md:block" /> */} we know how to do best
        </h2>
        <p className="text-lg md:text-xl text-white/90 font-light leading-relaxed max-w-3xl mx-auto">
          There are a lot of good influencer marketing agencies out there, but no one does it with the brand-thinking, platform acumen and specialist flair of Dereinne.
        </p>
      </div>

      {/* Content Grid - 4 Columns for Desktop, Stacked on Mobile */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 md:gap-8 max-w-7xl mx-auto items-start">
        {/* Left Column: Top Performing Creators Card - Full Image */}
        <div className="md:col-span-1">
          <div className="bg-white rounded-3xl  shadow-lg">
            <Image
              src="/creator-mkt1.svg" // Replace with your exact downloaded image filename for the left creators card
              alt="Top performing creators"
              width={320}
              height={400} // Adjust dimensions based on your image's aspect ratio to match screenshot proportions
              className="w-full h-auto rounded-2xl"
            />
          </div>
        </div>

        {/* Middle Column: Trending Now - Full Image - more significantly dropped */}
        <div className="md:col-span-1 md:translate-y-16">
          <div className="bg-white rounded-3xl  shadow-lg">
            <Image
              src="/creator-mkt2.png" // Replace with your exact downloaded image filename for the middle trending card
              alt="Trending Now"
              width={320}
              height={400}
              className="w-full h-auto rounded-2xl scale-110"
            />
          </div>
        </div>

        {/* Active Campaigns Card - Full Image - more significantly dropped */}
        <div className="md:col-span-1 md:translate-y-16">
          <div className="bg-white rounded-3xl  shadow-lg">
            <Image
              src="/creator-mkt3.svg" // Replace with your exact downloaded image filename for the top-right campaigns card
              alt="Active campaigns"
              width={320}
              height={400} // Shorter height to match the pie charts card proportions
              className="w-full h-auto rounded-2xl scale-110"
            />
          </div>
        </div>
        
        {/* Active Channels Card - Full Image */}
        <div className="md:col-span-1">
          <div className="bg-white rounded-3xl  shadow-lg">
            <Image
              src="/creator-mkt4.svg" // Replace with your exact downloaded image filename for the bottom-right channels card
              alt="Active channels"
              width={320}
              height={400} // Adjusted for the channels card's slimmer profile
              className="w-full h-auto rounded-2xl"
            />
          </div>
        </div>
      </div>
    </div>
    </section>
  );
};

export default CreatorMarketingSection;