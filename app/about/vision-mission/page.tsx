// import Link from "next/link";
// import { Button } from "@/components/ui/button";
// import {
//   ArrowLeft,
//   Target,
//   Compass,
//   Award,
//   Users,
//   BookOpen,
//   Globe,
// } from "lucide-react";

// export default function VisionMissionPage() {
//   return (
//     <main className="min-h-screen bg-gray-10">
//        <div className="bg-white border-b">
//         <div className="container mx-auto px-4 py-3">
//           <div className="flex items-center text-sm">
//             <Link href="/" className="text-gray-500 hover:text-primary">
//               Home
//             </Link>
//             <span className="mx-2 text-gray-400">/</span>
//             <Link href="/about" className="text-gray-500 hover:text-primary">
//               About
//             </Link>
//             <span className="mx-2 text-gray-400">/</span>
//             <span className="text-primary font-medium">Vision & Mission</span>
//           </div>
//         </div>
//       </div>
//       {/* Header */}
//       <div className="bg-primary text-white py-16" style={{height:'50px'}}>
//         <div className="container mx-auto px-4 text-center">
//           <h1 className="text-3xl md:text-3xl font-bold mb-4">
//             Vision & Mission
//           </h1>
          
//         </div>
//       </div>

//       {/* Breadcrumb */}
     

//       {/* Content */}
//       <div className="container mx-auto px-4 py-12">
//         <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
//           {/* Sidebar */}
          
//           {/* Main Content */}
//           <div className="lg:col-span-2 space-y-8">
//             {/* Vision Section */}
//             <div className="bg-white p-6 rounded-lg shadow-md">
//               <div className="flex items-center mb-4">
//                 <Target className="h-8 w-8 text-primary mr-3" />
//                 <h2 className="text-2xl font-bold text-primary">Our Vision</h2>
//               </div>
//               <div className="pl-11">
//                 <p className="text-gray-700 mb-4">
//                   Our vision is to empower students to acquire, demonstrate,
//                   articulate and value knowledge and skills that will support
//                   them as lifelong learners.
//                 </p>

//                 <p className="text-gray-700 mb-4">
//                   Even the school focus to develop core values like respect,
//                   inclusion and excellence. Various kinds of activities are
//                   introduced by the school among the students to have creative
//                   effervescence in the path of knowledge, wisdom and
//                   enlightnment.
//                 </p>
//                 <p className="text-gray-700 mb-4">
//                   We consider the talent and skills of every student. PIES
//                   School is inspired by the ‘Holistic Approach’ and hence
//                   provide students a friendly happy and safe environment for
//                   learning.
//                 </p>
//               </div>
//             </div>

//             {/* Mission Section */}
//             <div className="bg-white p-6 rounded-lg shadow-md">
//               <div className="flex items-center mb-4">
//                 <Compass className="h-8 w-8 text-primary mr-3" />
//                 <h2 className="text-2xl font-bold text-primary">Our Mission</h2>
//               </div>
//               <div className="pl-11">
//                 <p className="text-gray-700 mb-4">
//                   SNBP INTERNATIONAL School is committed to providing a holistic
//                   education that balances academic excellence with character
//                   development. We strive to:
//                 </p>
//                 <ul className="space-y-4 mt-6">
//                   <li className="flex">
//                     <BookOpen className="h-6 w-6 text-accent mr-3 flex-shrink-0 mt-0.5" />
//                     <p className="text-gray-700">
//                       <span className="font-semibold">
//                         Foster Academic Excellence:
//                       </span>{" "}
//                       Provide a rigorous and comprehensive curriculum that
//                       challenges students to think critically, solve problems
//                       creatively, and communicate effectively.
//                     </p>
//                   </li>
//                   <li className="flex">
//                     <Users className="h-6 w-6 text-accent mr-3 flex-shrink-0 mt-0.5" />
//                     <p className="text-gray-700">
//                       <span className="font-semibold">
//                         Develop Character and Values:
//                       </span>{" "}
//                       Instill integrity, respect, responsibility, and empathy,
//                       preparing students to be ethical leaders and responsible
//                       citizens.
//                     </p>
//                   </li>
//                   <li className="flex">
//                     <Globe className="h-6 w-6 text-accent mr-3 flex-shrink-0 mt-0.5" />
//                     <p className="text-gray-700">
//                       <span className="font-semibold">
//                         Promote Global Awareness:
//                       </span>{" "}
//                       Cultivate an understanding and appreciation of diverse
//                       cultures, perspectives, and global issues, preparing
//                       students to thrive in an interconnected world.
//                     </p>
//                   </li>
//                   <li className="flex">
//                     <Award className="h-6 w-6 text-accent mr-3 flex-shrink-0 mt-0.5" />
//                     <p className="text-gray-700">
//                       <span className="font-semibold">
//                         Nurture Individual Talents:
//                       </span>{" "}
//                       Recognize and develop the unique abilities and interests
//                       of each student through a balanced program of academics,
//                       arts, athletics, and extracurricular activities.
//                     </p>
//                   </li>
//                 </ul>
//               </div>
//             </div>

//             {/* Core Values */}
//             <div className="bg-white p-6 rounded-lg shadow-md">
//               <h2 className="text-2xl font-bold mb-6 text-primary">
//                 Our Core Values
//               </h2>

//               <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
//                 <div className="bg-gray-50 p-4 rounded-lg">
//                   <h3 className="font-bold text-lg mb-2 text-primary">
//                     Excellence
//                   </h3>
//                   <p className="text-gray-700">
//                     We strive for the highest standards in all aspects of
//                     education, encouraging our students to reach their full
//                     potential.
//                   </p>
//                 </div>

//                 <div className="bg-gray-50 p-4 rounded-lg">
//                   <h3 className="font-bold text-lg mb-2 text-primary">
//                     Integrity
//                   </h3>
//                   <p className="text-gray-700">
//                     We promote honesty, ethical behavior, and accountability in
//                     all interactions and decisions.
//                   </p>
//                 </div>

//                 <div className="bg-gray-50 p-4 rounded-lg">
//                   <h3 className="font-bold text-lg mb-2 text-primary">
//                     Respect
//                   </h3>
//                   <p className="text-gray-700">
//                     We value diversity, foster inclusivity, and treat all
//                     individuals with dignity and consideration.
//                   </p>
//                 </div>

//                 <div className="bg-gray-50 p-4 rounded-lg">
//                   <h3 className="font-bold text-lg mb-2 text-primary">
//                     Innovation
//                   </h3>
//                   <p className="text-gray-700">
//                     We embrace creativity, critical thinking, and adaptability
//                     in our approach to teaching and learning.
//                   </p>
//                 </div>

//                 <div className="bg-gray-50 p-4 rounded-lg">
//                   <h3 className="font-bold text-lg mb-2 text-primary">
//                     Collaboration
//                   </h3>
//                   <p className="text-gray-700">
//                     We believe in the power of teamwork and partnership among
//                     students, teachers, parents, and the community.
//                   </p>
//                 </div>

//                 <div className="bg-gray-50 p-4 rounded-lg">
//                   <h3 className="font-bold text-lg mb-2 text-primary">
//                     Service
//                   </h3>
//                   <p className="text-gray-700">
//                     We encourage compassion, social responsibility, and a
//                     commitment to making a positive difference in the world.
//                   </p>
//                 </div>
//               </div>
//             </div>

//             <div className="mt-6">
//               <Link href="/about">
//                 <Button variant="outline" className="flex items-center">
//                   <ArrowLeft className="mr-2 h-4 w-4" />
//                   Back to About Us
//                 </Button>
//               </Link>
//             </div>
//           </div>
//         </div>
//       </div>
//     </main>
//   );
// }
"use client"
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Target, Compass, Award, Users, BookOpen, Globe } from "lucide-react";
import { motion } from "framer-motion";
import TopBar from "@/components/top-bar";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
};

export default function VisionMissionPage() {
  return (
    <>
    <TopBar/>
   
    <main className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-3">
          <nav className="flex items-center text-sm">
            <Link href="/" className="text-gray-500 hover:text-primary transition-colors">
              Home
            </Link>
            <span className="mx-2 text-gray-400">›</span>
            <Link href="/about" className="text-gray-500 hover:text-primary transition-colors">
              About
            </Link>
            <span className="mx-2 text-gray-400">›</span>
            <span className="text-primary font-medium">Vision & Mission</span>
          </nav>
        </div>
      </div>

      {/* Hero Section */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-gradient-to-r from-primary to-primary-dark text-white py-10"
        style={{height:'20px'}}
      >
        <div className="container mx-auto px-4 text-center">
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.2 }}
            className="text-4xl md:text-5xl font-bold mb-4"
            style={{marginTop:'-15px'}}
          >
           Vision & Mission
          </motion.h1>

        </div>
      </motion.div>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto space-y-16 ">
          {/* Vision Section */}
          <motion.section 
            variants={fadeInUp}
            initial="initial"
            animate="animate"
            transition={{ delay: 0.2 }}
            className="relative bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-shadow "
            
          >
            <div className="absolute -top-6 left-6 bg-primary w-12 h-12 rounded-xl flex items-center justify-center" >
              <Target className="h-6 w-6 text-white" />
           
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Vision</h2>
            <div className="space-y-3 text-gray-600">
              <p className="leading-relaxed">
              Our vision is to empower students to acquire, demonstrate, articulate and value knowledge and skills that will support them as lifelong learners. 
              </p>
              <p className="leading-relaxed">
              Even the school focus to develop core values like respect, inclusion and excellence. Various kinds of activities are introduced by the school among the students to have creative effervescence in the path of knowledge, wisdom and enlightnment.
                </p>
                <p className="leading-relaxed">
                We consider the talent and skills of every student. PIES School is inspired by the ‘Holistic Approach’ and hence provide students a friendly happy and safe environment for learning.
                </p>
             </div>
          </motion.section>

          {/* Mission Section */}
          <motion.section 
            variants={fadeInUp}
            initial="initial"
            animate="animate"
            transition={{ delay: 0.4 }}
            className="relative bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-shadow"
            
          >
            <div className="absolute -top-6 left-6 bg-primary w-12 h-12 rounded-xl flex items-center justify-center">
              <Compass className="h-6 w-6 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-gray-800 mb-6">Our Mission</h2>
            <div className="space-y-4 text-gray-600">
            
            <p className="leading-relaxed">Our mission is to make education a fun-filled, enjoyable, learning and growing experience on the solid foundation of values. </p>
            <p className="leading-relaxed"> We belive that it is important to create an environment where student look eagerly forward to come to school. We want them to have fond memories of their time spent with us, long after they have left the portal of the school.</p>
              

            </div>
          </motion.section>

          {/* Core Values */}
          <motion.section 
            variants={fadeInUp}
            initial="initial"
            animate="animate"
            transition={{ delay: 0.6 }}
            className="bg-white rounded-2xl p-8 shadow-xl"
          >
            <h2 className="text-3xl font-bold text-gray-800 mb-8">Core Values</h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {[
                { icon: <Award />, title: "Excellence", text: "Pursuing exceptional standards in all endeavors" },
                { icon: <div>✓</div>, title: "Integrity", text: "Upholding ethical practices and transparency" },
                { icon: <div>❤️</div>, title: "Respect", text: "Valuing diversity and promoting inclusivity" },
                { icon: <div>💡</div>, title: "Innovation", text: "Embracing creativity and progressive thinking" },
                { icon: <div>🤝</div>, title: "Collaboration", text: "Building partnerships for collective success" },
                { icon: <div>🌍</div>, title: "Service", text: "Committing to social and environmental stewardship" },
              ].map((value, index) => (
                <motion.div
                  key={index}
                  whileHover={{ y: -5 }}
                  className="p-6 bg-gray-50 rounded-xl border border-gray-100 transition-all"
                >
                  <div className="text-2xl mb-4">{value.icon}</div>
                  <h3 className="text-lg font-semibold mb-2">{value.title}</h3>
                  <p className="text-gray-600 text-sm">{value.text}</p>
                </motion.div>
              ))}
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