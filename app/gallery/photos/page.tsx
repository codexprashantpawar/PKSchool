"use client";

import Image from "next/image";

export default function GalleryPage() {
  // const baseUrl = process.env.NEXT_PUBLIC_STATIC_ASSETS;
  const baseUrl = "http://mypkschool.com/assets/";


  // Define all gallery sections in the order you want
  const gallerySections = [
    {
      title: "Pre-Primary",
      folder: "preprimary",
      count: 14,
    },
    {
      title: "Science Day",
      folder: "SCIENCEDAY",
      count: 10,
    },
    {
      title: "Shiv Jayanti Celebration",
      folder: "SHIVJAYANTI",
      count: 11,
    },
    {
      title: "Yoga Day",
      folder: "yoga",
      count: 19, // assuming only yoga1.jpg, increase if more
    },
    {
      title: "Eye Check Up Camp",
      folder: "Eyecheckup",
      count: 8,
    },
    {
      title: "Other Events",
      folder: "other",
      count: 6,
    },
  ];

  return (
    <div className="container mx-auto py-12 px-4">
        {/* Main Gallery Heading */}
<div className="text-center mb-3 mt-0">
  <h1 className="text-5xl font-extrabold text-slate-800">
    Gallery
  </h1>
  <p className="text-xl text-primary mt-2">
    Explore Our Events and Activities
  </p>
</div>

      {gallerySections.map((section, sectionIdx) => {
        const images = Array.from({ length: section.count }, (_, i) =>
          `${baseUrl}images/${section.folder}/${section.folder}${i + 1}.jpg`
        );

        return (
          <div key={sectionIdx} className="mb-12">
            {/* Section Heading */}
            <div className="text-center mb-5">
              <h2 className="text-3xl font-bold text-slate-800">{section.title}</h2>
            </div>

            {/* Section Image Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
              {images.map((src, idx) => (
                <div
                  key={idx}
                  className="rounded-lg shadow-lg overflow-hidden relative aspect-[4/3] hover:scale-105 transition-transform duration-300"
                >
                  <Image
                    src={src}
                    alt={`${section.title} ${idx + 1}`}
                    fill
                    style={{ objectFit: "cover" }}
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  />
                </div>
              ))}
            </div>
          </div>
        );
      })}
    </div>
  );
}
