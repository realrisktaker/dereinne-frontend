import React from 'react';

const BlogUnderConstruction = () => {
  return (
    <div
      style={{
        backgroundColor: '#20130d', // Primary Color
        color: '#7bba91', // Secondary Color for text
        minHeight: '100vh',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        textAlign: 'center',
        padding: '20px',
      }}
    >
      <img
        src="/dereinne-logo-simple.svg" // Assuming this logo exists and is suitable
        alt="Dereinne Logo"
        style={{
          height: '100px',
          marginBottom: '30px',
        }}
      />
      <h1
        style={{
          fontSize: '3em',
          marginBottom: '20px',
          fontWeight: 'bold',
        }}
      >
        Blog Under Construction
      </h1>
      <p
        style={{
          fontSize: '1.2em',
          maxWidth: '600px',
          lineHeight: '1.5',
        }}
      >
        We're working hard to bring you exciting content. Please check back soon!
      </p>
      <p
        style={{
          fontSize: '1em',
          marginTop: '30px',
        }}
      >
        In the meantime, feel free to explore the rest of our site.
      </p>
    </div>
  );
};

export default BlogUnderConstruction;
