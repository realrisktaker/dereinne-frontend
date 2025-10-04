import React from 'react';

const BlogPage = () => {
  return (
    <div className="min-h-screen bg-white flex flex-col items-center justify-center p-4">
      <div className="max-w-md w-full text-center">
        <div className="mb-8">
          <img 
            src="/dereinne-logo-simple.svg" 
            alt="Dereinne Logo" 
            className="w-32 h-32 mx-auto"
          />
        </div>
        <h1 className="text-3xl font-bold text-gray-800 mb-4">Dereinne Blog</h1>
        <p className="text-gray-600 mb-8">
          We're working hard to bring you an amazing experience. Stay tuned!
        </p>
        <div className="bg-gray-100 rounded-lg p-6">
          <p className="text-gray-700">Coming Soon</p>
        </div>
      </div>
    </div>
  );
};

export default BlogPage;
