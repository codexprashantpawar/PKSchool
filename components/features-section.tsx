// "use client"

// import { useRef, useEffect, useState } from "react"
// import { BookOpen, Users, Trophy, Globe, Lightbulb, Palette } from "lucide-react"
// import { Button } from "@/components/ui/button"
// import { Carousel } from 'react-responsive-carousel'
// import 'react-responsive-carousel/lib/styles/carousel.min.css'

// const features = [
//   {
//     icon: <BookOpen className="h-10 w-10 text-primary" />,
//     title: "Academic Excellence",
//     description: "Comprehensive curriculum designed to nurture critical thinking and creativity.",
//   },
//   {
//     icon: <Users className="h-10 w-10 text-primary" />,
//     title: "Experienced Faculty",
//     description: "Dedicated teachers committed to bringing out the best in every student.",
//   },
//   {
//     icon: <Trophy className="h-10 w-10 text-primary" />,
//     title: "Sports & Activities",
//     description: "Wide range of sports and extracurricular activities for holistic development.",
//   },
//   {
//     icon: <Lightbulb className="h-10 w-10 text-primary" />,
//     title: "Innovation & Technology",
//     description: "Modern teaching methodologies and state-of-the-art technology integration.",
//   },
//   {
//     icon: <Globe className="h-10 w-10 text-primary" />,
//     title: "Global Perspective",
//     description: "International curriculum preparing students for a global future.",
//   },
//   {
//     icon: <Palette className="h-10 w-10 text-primary" />,
//     title: "Arts & Creativity",
//     description: "Programs that foster creative expression and artistic talents.",
//   },
// ]

// export default function FeaturesSection() {
//   const sectionRef = useRef<HTMLElement>(null)
//   const [animatedItems, setAnimatedItems] = useState<number[]>([])

//   useEffect(() => {
//     const observer = new IntersectionObserver(
//       (entries) => {
//         entries.forEach((entry) => {
//           if (entry.isIntersecting) {
//             const index = Number.parseInt(entry.target.getAttribute("data-index") || "0")
//             setAnimatedItems((prev) => [...prev, index])
//           }
//         })
//       },
//       { threshold: 0.1, rootMargin: "0px 0px -100px 0px" },
//     )

//     const featureElements = document.querySelectorAll(".feature-card")
//     featureElements.forEach((el) => {
//       observer.observe(el)
//     })

//     return () => {
//       featureElements.forEach((el) => {
//         observer.unobserve(el)
//       })
//     }
//   }, [])

//   return (
//     <section className="py-16 bg-white">
//       {/* Heading */}
//       <div className="text-center mb-10">
//         <h2 className="text-3xl md:text-4xl font-bold text-primary">
//           Why To Choose <span className="text-primary">P K International</span>
//         </h2>
//         <p className="text-lg text-gray-700 mt-4">
//           P K International English School is committed to fostering academic excellence and providing a nurturing environment for every student.
//         </p>
//       </div>

//       <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between">
//         {/* Content Section */}
//         <div className="w-full md:w-1/2 space-y-6">
//           <h2 className="text-2xl font-bold text-primary">P K International English School</h2>
//           <p className="text-lg text-gray-700">
//             P K International English School is located in Pimple Saudagar, Pune - 27, a co-educational secondary school institution affiliated with the Central Board of Secondary Education (CBSE) on a provisional basis since 2011.
//           </p>
//           <p className="text-lg text-gray-700">
//             The school has been operating officially under the trust/society V.H.B.P. Pandurang Kate Pratishthan, Tal. Haveli, Dist. Pune - 27. Equipped with modern classrooms and essential facilities, we provide a safe and nurturing environment for students.
//           </p>
//           <p className="text-lg text-gray-700">
//             For details on admissions, application forms, fees, school timings, vacation schedules, or facilities provided, please visit the relevant department of the school.
//           </p>
//           <Button className="bg-primary hover:bg-primary-600 text-white px-8 py-3 rounded-md">
//             Explore Our Programs
//           </Button>
//         </div>

//         {/* Image Section - Carousel */}
//         <div className="w-full md:w-1/2">
//           <Carousel>
//             <div>
//               <img src="/laboratory.jpg" alt="School Image 1" className="rounded-lg shadow-lg" />
//             </div>
//             <div>
//               <img src="/computer-lab.jpg" alt="School Image 2" className="rounded-lg shadow-lg" />
//             </div>
//             <div>
//               <img src="/library.jpg" alt="School Image 3" className="rounded-lg shadow-lg" />
//             </div>
//           </Carousel>
//         </div>
//       </div>

//       {/* Features Section */}
//       <div className="container mx-auto px-4 mt-16">
//         <h3 className="text-2xl font-bold text-center mb-10 text-primary">Key Features</h3>
//         <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
//           {features.map((feature, index) => (
//             <div
//               key={index}
//               data-index={index}
//               className={`feature-card bg-white p-8 rounded-lg shadow-soft hover:shadow-3d transition-all duration-500 transform ${
//                 animatedItems.includes(index) ? "opacity-100 translate-y-0" : "opacity-0 translate-y-20"
//               } hover:-translate-y-2 border-t-4 border-primary`}
//               style={{ transitionDelay: `${index * 100}ms` }}
//             >
//               <div className="mb-6 p-4 bg-smoke rounded-full inline-block">{feature.icon}</div>
//               <h3 className="text-xl font-semibold font-heading mb-3 text-secondary">{feature.title}</h3>
//               <p className="text-body mb-4">{feature.description}</p>
//             </div>
//           ))}
//         </div>
//       </div>
//     </section>
//   )
// }
"use client"

import {  useEffect, useState } from "react"
import { BookOpen, Users, Trophy, Globe, Lightbulb, Palette } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Carousel } from 'react-responsive-carousel'
import 'react-responsive-carousel/lib/styles/carousel.min.css'

const features = [
  {
    icon: <BookOpen className="h-12 w-12 text-white" />,
    title: "Academic Excellence",
    description: "CBSE curriculum with innovative teaching methodologies",
    bg: "bg-gradient-to-br from-blue-600 to-purple-600",
  },
  {
    icon: <Users className="h-12 w-12 text-white" />,
    title: "Expert Faculty",
    description: "47+ qualified teachers with 1:15 teacher-student ratio",
    bg: "bg-gradient-to-br from-green-600 to-cyan-600",
  },
  {
    icon: <Trophy className="h-12 w-12 text-white" />,
    title: "Holistic Development",
    description: "Sports, arts, and 20+ extracurricular activities",
    bg: "bg-gradient-to-br from-red-600 to-orange-600",
  },
  {
    icon: <Lightbulb className="h-12 w-12 text-white" />,
    title: "Smart Campus",
    description: "4 labs, 5000+ sq.mtr campus with digital infrastructure",
    bg: "bg-gradient-to-br from-purple-600 to-pink-600",
  },
  {
    icon: <Globe className="h-12 w-12 text-white" />,
    title: "Global Exposure",
    description: "International collaborations & exchange programs",
    bg: "bg-gradient-to-br from-yellow-600 to-amber-600",
  },
  {
    icon: <Palette className="h-12 w-12 text-white" />,
    title: "Creative Arts",
    description: "Dedicated studios for visual & performing arts",
    bg: "bg-gradient-to-br from-cyan-600 to-blue-600",
  },
]

export default function FeaturesSection() {
  const [animatedItems, setAnimatedItems] = useState<number[]>([])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = Number(entry.target.getAttribute("data-index") || "0")
            setAnimatedItems((prev) => [...prev, index])
          }
        })
      },
      { threshold: 0.1, rootMargin: "0px 0px -100px 0px" }
    )

    document.querySelectorAll(".feature-card").forEach(el => observer.observe(el))
    return () => observer.disconnect()
  }, [])

  return (
    <section className="py-20 bg-gradient-to-b from-slate-50 to-white relative overflow-hidden">
      {/* Floating Background Elements */}
      <div className="absolute inset-0 opacity-5 [mask-image:linear-gradient(to_bottom,transparent,white)]">
        <div className="absolute -left-20 -top-20 w-96 h-96 bg-primary/20 rounded-full blur-3xl"></div>
        <div className="absolute -right-20 -bottom-20 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"></div>
      </div>

      <div className="container mx-auto px-4 max-w-7xl">
        {/* Hero Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-dark to-dark-600 mb-4">
            Why Choose <span className="text-primary">P K International</span>
          </h2>
         
        </div>

        {/* Content Grid */}
        <div className="grid lg:grid-cols-2 gap-12 xl:gap-16 mb-24">
          {/* Text Content */}
          <div className="space-y-6 relative z-10">
            <div className="space-y-4">
              
             
              
               <p>P K International English school is located in Pimple Saudagar, Pune - 27, is a co-educational secondary school institution affiliated to Central Board of Secondary Education(CBSE) on provisional basis since 2011.</p>
               <p>
               The School has been Operating officially under the trust/society V.H.B.P. Pandurang Kate Pratishthan, Tal.Haveli, Dist. Pune - 27. The School is well equipped with Classroom & all essential facilities.If you are looking for details in admission / application form, fees, school timing, Vacations / holidays Schedules or Facilities Provided, Kindly visit the relevant department of the School.
               </p>
             
            </div>
            
            <Button 
              className="h-14 px-8 text-lg bg-gradient-to-r from-primary to-primary-dark-600 hover:from-primary/90 hover:to-purple-600/90 text-white rounded-xl transition-transform hover:scale-[1.02]"
            >
              Read More →
            </Button>
          </div>

          {/* Image Carousel */}
          <div className="relative group rounded-2xl overflow-hidden shadow-2xl hover:shadow-3xl transition-shadow">
            <Carousel 
              showArrows={false} 
              showStatus={false}
              showThumbs={false}
              infiniteLoop
              autoPlay
              interval={5000}
              stopOnHover
              swipeable
              emulateTouch
            >
              {['/laboratory.jpg', '/computer-lab.jpg', '/library.jpg'].map((img, idx) => (
                <div key={idx} className="relative h-[400px]">
                  <img 
                    src={img} 
                    alt={`Campus Facility ${idx + 1}`} 
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent flex items-end p-6">
                    <div className="text-white">
                      <h3 className="text-xl font-semibold mb-2">
                        {['Advanced Science Lab', 'Computer Center', 'Digital Library'][idx]}
                      </h3>
                      <p className="text-slate-200">
                        {['Equipped with modern scientific instruments', 
                          'State-of-the-art computing facilities', 
                          '10,000+ books with digital access'][idx]}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </Carousel>
          </div>
        </div>

        
      </div>
    </section>
  )
}