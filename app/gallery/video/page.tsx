"use client";

import React from "react";

export default function VideosPage() {
  // const baseUrl = process.env.NEXT_PUBLIC_STATIC_ASSETS;
  const baseUrl = "http://mypkschool.com/assets/";


  // Generate video URLs
  const videos = Array.from({ length: 11 }, (_, i) =>
    `${baseUrl}videos/C${String(i + 1).padStart(4, "0")}.MP4`
  );

  return (
    <div className="container mx-auto py-12 px-4">
      {/* Main Heading */}
      <div className="text-center mb-6">
        <h1 className="text-5xl font-extrabold text-slate-800">Videos</h1>
        <p className="text-xl text-primary mt-2">Our School Events and Camp's</p>
      </div>

      {/* Video Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {videos.map((src, idx) => (
          <div
            key={idx}
            className="rounded-lg shadow-lg overflow-hidden relative h-64"
          >
            <video
              src={src}
              className="w-full h-full object-cover"
              autoPlay
              loop
              muted
              controls
            />
          </div>
        ))}
      </div>
    </div>
  );
}
