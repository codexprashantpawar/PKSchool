// "use client";
// import Image from "next/image";
// import Link from "next/link";
// import { Button } from "@/components/ui/button";
// import { ArrowLeft } from "lucide-react";
// import { motion } from "framer-motion";
// import TopBar from "@/components/top-bar";

// // Fade-in animation variant
// const fadeInUp = {
//   initial: { opacity: 0, y: 20 },
//   animate: { opacity: 1, y: 0 },
// };

// export default function PrincipalDeskPage() {
  
 
//   return (
//     <>
//   <TopBar/>
//     <main className="min-h-screen bg-gray-50" style={{maxWidth:'2000px'}}>
//       {/* Breadcrumb */}
//       <div className="bg-white border-b">
//         <div className="container mx-auto px-4 py-3">
//           <nav className="flex items-center text-sm">
//             <Link
//               href="/"
//               className="text-gray-500 hover:text-primary transition-colors"
//             >
//               Home
//             </Link>
//             <span className="mx-2 text-gray-400">› </span>
//             <Link
//               href="/about"
//               className="text-gray-500 hover:text-primary transition-colors"
//             >
//               About
//             </Link>
//             <span className="mx-2 text-gray-400">›</span>
//             <span className="text-primary font-medium">Principal's Desk</span>
//           </nav>
//         </div>
//       </div>

//       {/* Hero Section */}
//       <motion.div
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         className="bg-gradient-to-r from-primary to-primary-dark text-white py-10"
//         style={{height:'20px'}}
//       >
//         <div className="container mx-auto px-4 text-center">
//           <motion.h1
//             initial={{ y: 20, opacity: 0 }}
//             animate={{ y: 0, opacity: 1 }}
//             transition={{ delay: 0.2 }}
//             className="text-3xl md:text-5xl font-bold mb-4"
//             style={{marginTop:'-15px'}}
           
//           >
//             Principal's Desk
//           </motion.h1>
//           <p className="text-lg md:text-xl max-w-3xl mx-auto">
//             Leading our academic community with vision and dedication
//           </p>
//         </div>
//       </motion.div>

//       {/* Main Content */}
//       <div className="container mx-auto px-4 py-16">
//         <div className="max-w-6xl mx-auto space-y-16">
//           {/* Principal's Message Section */}
//           <motion.section
//             variants={fadeInUp}
//             initial="initial"
//             animate="animate"
//             transition={{ delay: 0.2 }}
//             className="relative bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-shadow"
//           >
//             <div className="absolute -top-6 left-6 bg-primary w-12 h-12 rounded-xl flex items-center justify-center">
//               <Image
//                 src="/placeholder.svg"
//                 alt="Principal Image"
//                 width={24}
//                 height={24}
//               />
//             </div>
//             <div className="flex items-center space-x-6 mb-6">
//               <Image
//                 src="/principle-img.png" // Replace with the principal's actual image
//                 alt="Prof. Dr. Dhanshri Sonawane"
//                 width={270}
//                 height={190}
//                 className="border-4 border-primary rounded-lg"
//                 style={{marginTop:'10px'}}
//               />
//               <div>
                
//             <div className="space-y-3 text-gray-600" >
//               <h2 className="text-2xl font-bold text-gray-800">Prof. Dr. Dhanshri Sonawane</h2>
//               <p className="text-gray-700 mb-4">Principal, P K International English School</p>

//               <div className="space-y-2">
//                 <p><strong>Status:</strong> Principal</p>
//                 <p><strong>Contact No:</strong> 8237070223/4</p>
//               </div>
//             </div>
                
//               </div>
//             </div>

//             <p className="leading-relaxed">
//                   <span className="text-xl font-semibold text-primary">
//                     Dear Readers,
//                   </span>
//                 </p>
//               <div className="space-y-3 text-gray-600">
//                 <p className="leading-relaxed" style={{marginTop:'10px'}}>
//                   P K International English School is a symbol of progressive & quality education. Our motto is
//                   ‘we build citizens of tomorrow.’ We focus on the holistic development of a learner. We encourage
//                   students not only to excel in academics but also in sports and creative fields. Hence, we provide all
//                   possible opportunities to our students.
//                 </p>
                
//                 <p className="leading-relaxed" style={{marginTop:'10px'}}>
//                   Most importantly, at the school, we are a team of dedicated teachers & staff, committed to the welfare
//                   of the children. For us, teaching is a ‘Passion,’ and the importance of instilling good values in our
//                   students is our prime objective. So, we try to foster the talents in our children in a manner that they
//                   reach their optimal potential.
//                 </p>

//                 <p className="leading-relaxed" style={{marginTop:'10px'}}>
//                   As Einstein remarked, “Education is not so much the feeding of facts into the mind as the awakening of
//                   curiosity in the Soul.” We stoke their spirit of discovery & enquiry. We want our students to be lifelong
//                   learners.
//                 </p>
              
//                 <p className="leading-relaxed" style={{marginTop:'10px'}}>
//                   Our aim, importantly, is to make education a fun-filled, enjoyable, learning, and growing experience
//                   built on the solid foundation of values. We believe that it is important to create an environment where
//                   students eagerly look forward to coming to school. We want them to have fond memories of their time spent
//                   with us, long after they have left the portals of the school.
//                 </p>
//                 </div>
//           </motion.section>

//           {/* Back Button */}
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ delay: 0.8 }}
//             className="flex justify-center mt-12"
//           >
//             <Link href="/about">
//               <Button
//                 variant="ghost"
//                 className="group flex items-center gap-2 text-primary hover:bg-primary/10"
//               >
//                 <ArrowLeft className="h-5 w-5 transition-transform group-hover:-translate-x-1" />
//                 Back to About Us
//               </Button>
//             </Link>
//           </motion.div>
//         </div>
//       </div>
//     </main>
//     </>
//   );
// }
"use client";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import TopBar from "@/components/top-bar";

// Fade-in animation variant
const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
};

export default function PrincipalDeskPage() {
  return (
    <>
      <TopBar />
      <main className="min-h-screen bg-gray-50">
        {/* Hero Section */}
        <motion.section
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="relative h-96 bg-gray-900 mb-16 overflow-hidden"
        >
          <Image
            src="/principle-img2.jpeg" // Replace with the principal hero image
            alt="Principal's Hero Image"
            fill
            className="object-cover opacity-70"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50" />

          <div className="relative container mx-auto h-full flex items-center justify-center">
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="text-center"
            >
              <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
                Principal's Desk
              </h1>
            </motion.div>
          </div>
        </motion.section>


        {/* Main Content */}
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-6xl mx-auto space-y-16">
            {/* Principal's Message Section */}
            <motion.section
              variants={fadeInUp}
              initial="initial"
              animate="animate"
              transition={{ delay: 0.2 }}
              className="relative bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-shadow"
            >
              <div className="absolute -top-6 left-6 bg-primary w-12 h-12 rounded-xl flex items-center justify-center">
                <Image
                  src="/placeholder.svg"
                  alt="Principal Image"
                  width={24}
                  height={24}
                />
              </div>
              <div className="flex items-center space-x-6 mb-6">
                <Image
                  src="/principle-img.png" // Replace with the principal's actual image
                  alt="Prof. Dr. Dhanshri Sonawane"
                  width={270}
                  height={190}
                  className="border-4 border-primary rounded-lg"
                  style={{ marginTop: '10px' }}
                />
                <div>
                  <div className="space-y-3 text-gray-600">
                    <h2 className="text-2xl font-bold text-gray-800">
                      Prof. Dr. Dhanshri Sonawane
                    </h2>
                    <p className="text-gray-700 mb-4">Principal, P K International English School</p>

                    <div className="space-y-2">
                      <p><strong>Status:</strong> Principal</p>
                      <p><strong>Contact No:</strong> +91 8237070223/4</p>
                    </div>
                  </div>
                </div>
              </div>

              <p className="leading-relaxed">
                <span className="text-xl font-semibold text-primary">
                  Dear Readers,
                </span>
              </p>
              <div className="space-y-3 text-gray-600">
                <p className="leading-relaxed" style={{ marginTop: '10px' }}>
                  P K International English School is a symbol of progressive & quality education. Our motto is
                  ‘we build citizens of tomorrow.’ We focus on the holistic development of a learner. We encourage
                  students not only to excel in academics but also in sports and creative fields. Hence, we provide all
                  possible opportunities to our students.
                </p>

                <p className="leading-relaxed" style={{ marginTop: '10px' }}>
                  Most importantly, at the school, we are a team of dedicated teachers & staff, committed to the welfare
                  of the children. For us, teaching is a ‘Passion,’ and the importance of instilling good values in our
                  students is our prime objective. So, we try to foster the talents in our children in a manner that they
                  reach their optimal potential.
                </p>

                <p className="leading-relaxed" style={{ marginTop: '10px' }}>
                  As Einstein remarked, “Education is not so much the feeding of facts into the mind as the awakening of
                  curiosity in the Soul.” We stoke their spirit of discovery & enquiry. We want our students to be lifelong
                  learners.
                </p>

                <p className="leading-relaxed" style={{ marginTop: '10px' }}>
                  Our aim, importantly, is to make education a fun-filled, enjoyable, learning, and growing experience
                  built on the solid foundation of values. We believe that it is important to create an environment where
                  students eagerly look forward to coming to school. We want them to have fond memories of their time spent
                  with us, long after they have left the portals of the school.
                </p>
              </div>
            </motion.section>

            {/* Back Button */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.8 }}
              className="flex justify-center mt-12"
            >
              <Link href="/about">
                <Button
                  variant="ghost"
                  className="group flex items-center gap-2 text-primary hover:bg-primary/10"
                >
                  <ArrowLeft className="h-5 w-5 transition-transform group-hover:-translate-x-1" />
                  Back to About Us
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>
      </main>
    </>
  );
}
