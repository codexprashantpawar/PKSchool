
// "use client"
// import { useRef, useEffect, useState } from "react";
// import Image from "next/image";
// import { Button } from "@/components/ui/button";
// import { ArrowRight } from "lucide-react";

// export default function AboutSection() {
//   const sectionRef = useRef<HTMLDivElement>(null);
//   const [isVisible, setIsVisible] = useState(false);

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       (entries) => {
//         if (entries[0].isIntersecting) {
//           setIsVisible(true);
//         }
//       },
//       { threshold: 0.1 }
//     );

//     if (sectionRef.current) {
//       observer.observe(sectionRef.current);
//     }

//     return () => {
//       if (sectionRef.current) {
//         observer.unobserve(sectionRef.current);
//       }
//     };
//   }, []);

//   return (
//     <div ref={sectionRef} className="py-20 bg-white relative overflow-hidden">
//       <div className="container mx-auto px-4">
//         <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
//           {/* Image with 3D effect */}
//           <div
//             className={`relative ${isVisible ? "opacity-100" : "opacity-0"} transition-opacity duration-1000`}
//             style={{
//               transformStyle: "preserve-3d",
//               transform: "perspective(1000px) rotateX(3deg) rotateY(-3deg)",
//               transition: "transform 0.3s ease",
//             }}
//           >
//             <div className="relative h-[500px] rounded-lg overflow-hidden shadow-3d">
//               <Image
//                 src="http://mypkschool.com/WebsitePages/img/slider/slidre.jpg"
//                 alt="School Campus"
//                 fill
//                 className="object-cover"
//               />
//             </div>
//           </div>

//           {/* Content */}
//           <div className={`${isVisible ? "animate-slideRight" : "opacity-0"}`}>
//             <h2 className="text-3xl md:text-4xl font-bold font-heading mb-6 text-secondary">
//               About <span className="text-primary">P K International School</span>
//             </h2>

//             <p className="text-body mb-6">
//               At P K International School, we are committed to building the citizens of tomorrow through holistic
//               education. Our motto, "We Build Citizens of Tomorrow," reflects our focus on nurturing well-rounded
//               individuals who excel not only academically but also in sports, creativity, and life skills.
//             </p>

           

            

//             <Button className="bg-primary hover:bg-primary-600 text-white shadow-teal-glow group">
//               Learn More About Us <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
//             </Button>
//           </div>
//         </div>
//       </div>
//     </div>
//   );
// }
"use client"
import { useRef, useEffect, useState } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";
import Link from "next/link"; // Import Link from Next.js

export default function AboutSection() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.1 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => {
      if (sectionRef.current) {
        observer.unobserve(sectionRef.current);
      }
    };
  }, []);

  return (
    <div ref={sectionRef} className="py-20 bg-white relative overflow-hidden">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Image with 3D effect */}
          <div
            className={`relative ${isVisible ? "opacity-100" : "opacity-0"} transition-opacity duration-1000`}
            style={{
              transformStyle: "preserve-3d",
              transform: "perspective(1000px) rotateX(3deg) rotateY(-3deg)",
              transition: "transform 0.3s ease",
            }}
          >
            <div className="relative h-[500px] rounded-lg overflow-hidden shadow-3d">
              <Image
                src="http://mypkschool.com/WebsitePages/img/slider/slidre.jpg"
                alt="School Campus"
                fill
                className="object-cover"
              />
            </div>
          </div>

          {/* Content */}
          <div className={`${isVisible ? "animate-slideRight" : "opacity-0"}`}>
            <h2 className="text-3xl md:text-4xl font-bold font-heading mb-6 text-secondary">
              About <span className="text-primary">P K International School</span>
            </h2>

            <p className="text-body mb-6">
              At P K International School, we are committed to building the citizens of tomorrow through holistic
              education. Our motto, "We Build Citizens of Tomorrow," reflects our focus on nurturing well-rounded
              individuals who excel not only academically but also in sports, creativity, and life skills.
            </p>

            {/* Wrap Button in Link component */}
            <Link href="/about" passHref>
              <Button className="bg-primary hover:bg-primary-600 text-white shadow-teal-glow group">
                Learn More About Us <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
