import Image from 'next/image'; // Next.js ka Image component

const HomePage = () => {
  return (
    <div className="flex flex-col items-center text-center">
      <h1 className="text-4xl font-bold my-8">Welcome to Our Website!</h1>
      <p className="text-lg mb-8">This is a simple website built with Next.js 15, TypeScript, and Tailwind CSS.</p>
      
      {/* Image from public folder */}
      <div className="w-full max-w-4xl shadow-lg rounded-lg overflow-hidden">
        <Image
          src="/image.png" // public folder se image ka path
          alt="A beautiful landscape"
          width={1000}
          height={500}
          className="object-cover"
        />
      </div>
    </div>
  );
};

export default HomePage;