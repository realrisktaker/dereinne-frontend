import React from 'react';

const BlogUnderConstruction = () => {
  return (
    <div className="bg-primary text-secondary min-h-screen flex flex-col items-center justify-center text-center p-5">
      <img
        src="/dereinne-logo-simple.svg" // Assuming this logo exists and is suitable
        alt="Dereinne Logo"
        className="h-24 mb-8"
      />
      <h1 className="text-5xl font-bold mb-5">
        Blog Under Construction
      </h1>
      <p className="text-lg max-w-2xl leading-relaxed">
        We're working hard to bring you exciting content. Please check back soon!
      </p>
      <p className="text-base mt-8">
        In the meantime, feel free to explore the rest of our site.
      </p>
    </div>
  );
};

export default BlogUnderConstruction;
