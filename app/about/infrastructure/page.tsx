// "use client"
// import Link from "next/link";
// import { Button } from "@/components/ui/button";
// import { ArrowLeft } from "lucide-react";
// import { motion } from "framer-motion";

// const fadeInUp = {
//   initial: { opacity: 0, y: 20 },
//   animate: { opacity: 1, y: 0 },
// };

// export default function InfrastructurePage() {
//   return (
//     <main className="min-h-screen bg-gray-50">
//       {/* Breadcrumb */}
//       <div className="bg-white border-b">
//         <div className="container mx-auto px-4 py-3">
//           <nav className="flex items-center text-sm">
//             <Link href="/" className="text-gray-500 hover:text-primary transition-colors">
//               Home
//             </Link>
//             <span className="mx-2 text-gray-400">›</span>
//             <Link href="/about" className="text-gray-500 hover:text-primary transition-colors">
//               About
//             </Link>
//             <span className="mx-2 text-gray-400">›</span>
//             <span className="text-primary font-medium">Infrastructure</span>
//           </nav>
//         </div>
//       </div>

//       {/* Hero Section */}
//       <motion.div 
//         initial={{ opacity: 0 }}
//         animate={{ opacity: 1 }}
//         className="bg-gradient-to-r from-primary to-primary-dark text-white py-10"
//       >
//         <div className="container mx-auto px-4 text-center">
//           <motion.h1 
//             initial={{ y: 20, opacity: 0 }}
//             animate={{ y: 0, opacity: 1 }}
//             transition={{ delay: 0.2 }}
//             className="text-4xl md:text-5xl font-bold mb-4"
//           >
//             School Infrastructure
//           </motion.h1>
//         </div>
//       </motion.div>

//       {/* Main Content */}
//       <div className="container mx-auto px-4 py-16">
//         <div className="max-w-6xl mx-auto space-y-16 ">

//           {/* School Campus Section */}
//           <motion.section 
//             variants={fadeInUp}
//             initial="initial"
//             animate="animate"
//             transition={{ delay: 0.2 }}
//             className="bg-white rounded-2xl p-8 shadow-xl"
//           >
//             <div className="flex items-center mb-6">
//               <div className="w-90">
//                 <img src="/school-campus.png" alt="School Campus" className="rounded-xl w-full" />
//               </div>
//               <div className="w-1/2 pl-8">
//                 <h2 className="text-3xl font-bold text-gray-800">School Campus</h2>
//                 <p className="text-gray-600 mt-4">
//                   Our school is situated on a spacious 2.5-acre campus, offering a large area for various outdoor activities, learning spaces, and community events.
//                 </p>
//               </div>
//             </div>
//           </motion.section>

//           {/* Playground Section */}
//           <motion.section 
//             variants={fadeInUp}
//             initial="initial"
//             animate="animate"
//             transition={{ delay: 0.4 }}
//             className="bg-white rounded-2xl p-8 shadow-xl"
//           >
//             <div className="flex items-center mb-6">
             
//               <div className="w-90 pl-8">
//                 <h2 className="text-3xl font-bold text-gray-800">Huge Playground</h2>
//                 <p className="text-gray-600 mt-4">
//                   The school playground is essential for students' physical well-being, allowing them time for fun, relaxation, and sports activities. It promotes a healthy, active lifestyle.
//                 </p>
//               </div>
//               <div className="w-1/2">
//                 <img src="/huge-playground.jpg" alt="School Playground" className="rounded-xl w-full" />
//               </div>
//             </div>
//           </motion.section>

//           {/* Library Section */}
//           <motion.section 
//             variants={fadeInUp}
//             initial="initial"
//             animate="animate"
//             transition={{ delay: 0.6 }}
//             className="bg-white rounded-2xl p-8 shadow-xl"
//           >
//             <div className="flex items-center mb-6">
//               <div className="w-1/2">
//                 <img src="/library.jpg" alt="Library" className="rounded-xl w-full" />
//               </div>
//               <div className="w-1/2 pl-8">
//                 <h2 className="text-3xl font-bold text-gray-800">Library</h2>
//                 <p className="text-gray-600 mt-4">
//                   Our school library is a treasure trove of knowledge, encouraging students to develop the habit of reading and exploring new information and ideas.
//                 </p>
//               </div>
//             </div>
//           </motion.section>

//           {/* Laboratory Section */}
//           <motion.section 
//             variants={fadeInUp}
//             initial="initial"
//             animate="animate"
//             transition={{ delay: 0.8 }}
//             className="bg-white rounded-2xl p-8 shadow-xl"
//           >
//             <div className="flex items-center mb-6">
             
//               <div className="w-1/2 pl-8">
//                 <h2 className="text-3xl font-bold text-gray-800">Science Laboratory</h2>
//                 <p className="text-gray-600 mt-4">
//                   Our fully equipped and well-maintained science lab provides students with the opportunity to engage in hands-on experiments and learn practical scientific concepts.
//                 </p>
//               </div>
//               <div className="w-1/2">
//                 <img src="/laboratory.jpg" alt="Library" className="rounded-xl w-full" />
//               </div>
//             </div>
//           </motion.section>

//           {/* Computer Lab Section */}
//           <motion.section 
//             variants={fadeInUp}
//             initial="initial"
//             animate="animate"
//             transition={{ delay: 1 }}
//             className="bg-white rounded-2xl p-8 shadow-xl"
//           >
//             <div className="flex items-center mb-6">
//               <div className="w-1/2">
//                 <img src="/computer-lab.jpg" alt="Computer Lab" className="rounded-xl w-full" />
//               </div>
//               <div className="w-1/2 pl-8">
//                 <h2 className="text-3xl font-bold text-gray-800">Computer Lab</h2>
//                 <p className="text-gray-600 mt-4">
//                   Our computer lab is equipped with modern computers, allowing students to perform research, access online learning tools, and engage in various digital activities.
//                 </p>
//               </div>
//             </div>
//           </motion.section>

//           {/* Transportation Section */}
//           <motion.section 
//             variants={fadeInUp}
//             initial="initial"
//             animate="animate"
//             transition={{ delay: 1.2 }}
//             className="bg-white rounded-2xl p-8 shadow-xl"
//           >
//             <div className="flex items-center mb-6">
              
//               <div className="w-1/2 pl-8">
//                 <h2 className="text-3xl font-bold text-gray-800">Transportation</h2>
//                 <p className="text-gray-600 mt-4">
//                   We provide a safe and reliable school bus facility, ensuring that students are transported comfortably and on time to and from school.
//                 </p>
//               </div>
//               <div className="w-1/2">
//                 <img src="/transportation.jpg" alt="School Bus" className="rounded-xl w-full" />
//               </div>
//             </div>
//           </motion.section>

//           {/* Back Button */}
//           <motion.div
//             initial={{ opacity: 0 }}
//             animate={{ opacity: 1 }}
//             transition={{ delay: 1.4 }}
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
//   );
// }
"use client"
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { motion } from "framer-motion";
import TopBar from "@/components/top-bar";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
};

export default function InfrastructurePage() {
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
            <span className="text-primary font-medium">Infrastructure</span>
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
            className="text-3xl md:text-5xl font-bold mb-4"
            style={{marginTop:'-15px'}}
          >
            School Infrastructure
          </motion.h1>
        </div>
      </motion.div>

      {/* Image and Cards Section */}
      <div className="container mx-auto px-4 py-16">
       

        {/* Three Cards Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 ">
          <motion.div
            variants={fadeInUp}
            initial="initial"
            animate="animate"
            transition={{ delay: 0.2 }}
            className="bg-white p-6 rounded-xl shadow-lg text-center"
          >
            <img src="/school-campus.png" alt="Campus" className="mx-auto mb-4 w-50 h-50" />
            <h3 className="text-xl font-semibold  text-primary-800"> School Campus</h3>
            <p className="text-gray-600 mt-2">
              Our expansive campus features modern facilities, including spacious classrooms, sports grounds, and recreational areas.
            </p>
          </motion.div>
          <motion.div
            variants={fadeInUp}
            initial="initial"
            animate="animate"
            transition={{ delay: 0.4 }}
            className="bg-white p-6 rounded-xl shadow-lg text-center"
          >
            <img src="/library.jpg" alt="Library" className="mx-auto mb-4 w-50 h-50" />
            <h3 className="text-xl font-semibold text-primary-800">Library</h3>
            <p className="text-gray-600 mt-2">
            A library is an important source of knowledge to young minds in schools.It develops the important habit of reading among the students.
            </p>
          </motion.div>


       
          <motion.div
            variants={fadeInUp}
            initial="initial"
            animate="animate"
            transition={{ delay: 0.6 }}
            className="bg-white p-6 rounded-xl shadow-lg text-center"
          >
            <img src="/huge-playground.jpg" alt="Computer Lab" className="mx-auto mb-4 w-50 h-50" />
            <h3 className="text-xl font-semibold text-primary-800">Huge playground</h3>
            <p className="text-gray-600 mt-2">
            School playground and school playtime are vitally important to children for their fun and relaxation as well as for their good health and well-being.
            </p>
          </motion.div>
        </div>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div
            variants={fadeInUp}
            initial="initial"
            animate="animate"
            transition={{ delay: 0.2 }}
            className="bg-white p-6 rounded-xl shadow-lg text-center"
          >
            <img src="/laboratory.jpg" alt="Campus" className="mx-auto mb-4 w-50 h-50" />
            <h3 className="text-xl font-semibold text-primary-800">Laboratory</h3>
            <p className="text-gray-600 mt-2">
            Fully equipped & well maintained science Lab
            </p>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            initial="initial"
            animate="animate"
            transition={{ delay: 0.4 }}
            className="bg-white p-6 rounded-xl shadow-lg text-center"
          >
            <img src="/computer-lab.jpg" alt="Library" className="mx-auto mb-4 w-50 h-50" />
            <h3 className="text-xl font-semibold text-primary-800">Computer Lab
            </h3>
            <p className="text-gray-600 mt-2">
            Computers allow students to perform good research and also communicate with different education providers.


            </p>
          </motion.div>

          <motion.div
            variants={fadeInUp}
            initial="initial"
            animate="animate"
            transition={{ delay: 0.6 }}
            className="bg-white p-6 rounded-xl shadow-lg text-center"
          >
            <img src="/transportation.jpg" alt="Computer Lab" className="mx-auto mb-4 ww-50 h-50" />
            <h3 className="text-xl font-semibold text-primary-800">Transportation</h3>
            <p className="text-gray-600 mt-2">
            School Bus Facility
            </p>
          </motion.div>
        
      </div>
      
     

      

          {/* Back Button */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.4 }}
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
    
    
    </main>
    </>
  );
}
