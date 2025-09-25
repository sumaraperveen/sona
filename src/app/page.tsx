'use client';

import Image from 'next/image';

export default function Home() {
  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="bg-white rounded-2xl shadow-sm p-8 grid grid-cols-1 md:grid-cols-2 gap-6 items-center">
        <div>
          <h1 className="text-3xl md:text-4xl font-bold text-primary">
            Sumara Bilal:
          </h1>
          <p className="mt-3 text-gray-600">
            Welcome to my personal website! Here you can know more about me and
            my work.
          </p>
        </div>
        <div className="left -left">
          {/* Picture – replace /images/myphoto.jpg with your image in public/images */}
          <div className="w-48 h-48 rounded-full overflow-hidden shadow-left">
            <Image
              src="/dd.jpeg"
              alt="My Photo"
              width={122}
              height={122}
              className="object-cover w-full h-full"
            />
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="bg-white rounded-2xl shadow-sm p-8">
        <h2 className="text-2xl font-bold mb-4">About Me</h2>
        <p className="text-gray-700 leading-relaxed">
          I am a passionate developer/designer who loves creating beautiful and
          functional websites. This is a short description about me — my skills,
          my interests, and i am doing teaching,teaching is my passion.
        </p>
      </section>
    </div>
  );
}
