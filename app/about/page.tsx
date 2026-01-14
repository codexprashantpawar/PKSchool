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

// export default function AboutUsPage() {
//   return (
//     <>
//       <TopBar />

//       <main className="min-h-screen bg-gray-50">
//         {/* Hero Section for Chairman's Desk */}
//         <motion.section
//           initial={{ opacity: 0 }}
//           animate={{ opacity: 1 }}
//           className="relative h-96 bg-gray-900 mb-16 overflow-hidden"
//         >
//           <Image
//             src="/chaiman2.jpeg"
//             alt="Chairman Desk"
//             layout="fill" // This makes the image fill the container fully
//             className="object-cover opacity-70" // Cover the full width and height
//             priority
//           />
//           <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/50" />

//           <div className="relative container mx-auto h-full flex items-center justify-center">
//             <motion.div
//               initial={{ y: 20, opacity: 0 }}
//               animate={{ y: 0, opacity: 1 }}
//               transition={{ delay: 0.2 }}
//               className="text-center"
//             >
//               <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
//                 Chairman's Desk
//               </h1>
//             </motion.div>
//           </div>
//         </motion.section>

//         {/* Main Content */}
//         <div className="flex min-h-screen bg-gray-50">
//           {/* Main Content Area */}
//           <div className="flex-1 p-8 bg-white">
//             {/* Breadcrumb */}
//             <div className="mb-6">
//               <nav className="text-sm text-gray-500">
//                 <Link href="/" className="hover:text-primary">Home</Link>
//                 <span className="mx-2">›</span>
//                 <Link href="/about" className="hover:text-primary">About</Link>
//                 <span className="mx-2">›</span>
//                 <span className="text-primary font-medium">About Us</span>
//               </nav>
//             </div>

//             {/* Main Content */}
//             <div className="max-w-6xl mx-auto space-y-16">
          

//               {/* School Information Section */}
//               <motion.section
//                 variants={fadeInUp}
//                 initial="initial"
//                 animate="animate"
//                 transition={{ delay: 0.3 }}
//                 className="relative bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-shadow"
//               >
//                 <h2 className="text-3xl font-semibold text-gray-800 mb-4">School Information</h2>
//                 <div className="space-y-4">
//                   <p><strong>School Name:</strong> P K International English School</p>
//                   <p><strong>Address:</strong> Survey No. 136, Pimple Saudagar, Pune (MH) 411027 - India.</p>
//                   <p><strong>Head/Principal:</strong> Mrs. Dhanshri Sonawane (M.Sc. B.Ed.)</p>
//                   <p><strong>Status:</strong> Secondary School</p>
//                   <p><strong>Phone Number:</strong> 8956220244</p>
//                   <p><strong>School Type:</strong> Independent</p>
//                   <p><strong>Affiliation Number:</strong> 1130442</p>
//                   <p><strong>School Code:</strong> 45508</p>
//                   <p><strong>CBSE Affiliation Type:</strong> Provisional</p>
//                   <p><strong>CBSE Affiliation Period:</strong> 1/4/2017 to 31/3/2020</p>
//                   <p><strong>Founded In:</strong> 2011</p>
//                   <p><strong>Fax Number:</strong> Not Specified</p>
//                   <p><strong>Email:</strong> pkschool.org@gmail.com</p>
//                   <p><strong>Opening Date:</strong> 11/6/2011</p>
//                   <p><strong>School Trust:</strong> V.H.B.P. Pandurang Kate Pratishthan, Tal. Haveli, Dist. Pune</p>
//                   <p><strong>School Category:</strong> Co-Educational</p>
//                   <p><strong>Total Classrooms:</strong> 23</p>
//                   <p><strong>Nearest Railway Station:</strong> Pimpri Railway Station (2 km)</p>
//                   <p><strong>Nearest Police Station:</strong> Pimpri Saudagar Police Chowky (1 km)</p>
//                   <p><strong>Nearest Bank:</strong> Punjab National Bank (0.5 km)</p>
//                   <p><strong>Facilities:</strong></p>
//                   <ul className="list-disc pl-6 text-gray-600">
//                     <li>Swimming Pool</li>
//                     <li>Indoor Games</li>
//                     <li>Dance Rooms</li>
//                     <li>Gym</li>
//                     <li>Music Rooms</li>
//                     <li>Health Check-up</li>
//                     <li>Hostel</li>
//                   </ul>
//                   <p className="mt-3 text-gray-600">
//                     P K International English School is a co-educational secondary school located in Pimple Saudagar, Pune, affiliated with the CBSE board. The school has been operating since 2011 under the V.H.B.P. Pandurang Kate Pratishthan trust. The school provides 23 classrooms and essential facilities for a holistic learning environment. For more details regarding admissions, fees, school timings, holidays, and other facilities, please contact the relevant department of the school.
//                   </p>
//                 </div>
//               </motion.section>

//               {/* Back Button */}
//               <motion.div
//                 initial={{ opacity: 0 }}
//                 animate={{ opacity: 1 }}
//                 transition={{ delay: 0.8 }}
//                 className="flex justify-center mt-12"
//               >
//                 <Link href="/about">
//                   <Button
//                     variant="ghost"
//                     className="group flex items-center gap-2 text-primary hover:bg-primary/10"
//                   >
//                     <ArrowLeft className="h-5 w-5 transition-transform group-hover:-translate-x-1" />
//                     Back to About Us
//                   </Button>
//                 </Link>
//               </motion.div>
//             </div>
//           </div>

//           {/* Sidebar */}
//           <div className="lg:col-span-1 animate-fadeIn delay-300">
//             <div className="bg-white p-6 rounded-lg shadow-lg sticky top-24" style={{ marginTop: "50px" }}>
//               <h3 className="text-xl font-bold mb-6 text-primary">About Us</h3>
//               <ul className="space-y-4">
//                 <li className="border-l-4 border-transparent hover:border-primary pl-3 text-gray-600 hover:text-primary transition-colors duration-300">
//                   <Link href="/about/vision-mission">Vision & Mission</Link>
//                 </li>
//                 <li className="border-l-4 border-transparent hover:border-primary pl-3 text-gray-600 hover:text-primary transition-colors duration-300">
//                   <Link href="/about/chairman-desk">Chairman's Desk</Link>
//                 </li>
//                 <li className="border-l-4 border-transparent hover:border-primary pl-3 text-gray-600 hover:text-primary transition-colors duration-300">
//                   <Link href="/about/principal-desk">Principal Desk</Link>
//                 </li>
//                 <li className="border-l-4 border-transparent hover:border-primary pl-3 text-gray-600 hover:text-primary transition-colors duration-300">
//                   <Link href="/about/infrastructure">Infrastructure</Link>
//                 </li>
//                 <li className="border-l-4 border-primary pl-3 text-primary font-medium">
//                   <Link href="/about">School Management Committee</Link>
//                 </li>
//                 <li className="border-l-4 border-transparent hover:border-primary pl-3 text-gray-600 hover:text-primary transition-colors duration-300">
//                   <Link href="/TC.pdf">TC Format</Link>
//                 </li>
//               </ul>

//               {/* Enhanced "Have a Question?" Card */}
//               <div className="mt-12 p-6 bg-gradient-to-r from-primary to-primary-dark text-white rounded-xl shadow-xl transition-all transform hover:scale-105 hover:shadow-2xl duration-300">
//                 <h4 className="font-semibold text-white mb-2">Have a question?</h4>
//                 <p className="text-sm mb-4">Contact our office for more information about our school.</p>
//                 <Button className="w-full bg-primary hover:bg-primary-dark text-white transition-colors duration-300">
//                   Contact Us
//                 </Button>
//               </div>
//             </div>
//           </div>
//         </div>
//       </main>
//     </>
//   );
// }
"use client";

import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { ArrowLeft, MapPin, Phone, Mail, Clock, Users, School, BookOpen } from "lucide-react";
import { motion, useScroll, useTransform } from "framer-motion";
import TopBar from "@/components/top-bar";
import { cn } from "@/lib/utils";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
};

const hoverScale = {
  whileHover: { scale: 1.02 },
  whileTap: { scale: 0.98 },
};

export default function AboutUsPage() {
  const { scrollYProgress } = useScroll();
  const y = useTransform(scrollYProgress, [0, 1], ['0%', '50%']);

  return (
    <>
      <TopBar />

      <main className="min-h-screen bg-gradient-to-b from-gray-50 to-white">
        {/* Parallax Hero Section */}
        <motion.section
          style={{ y }}
          className="relative h-[60vh] bg-gray-900 mb-24 overflow-hidden"
        >
          <Image
            src="/chaiman2.jpeg"
            alt="Chairman Desk"
            fill
            className="object-cover opacity-80"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40" />

          <div className="relative container mx-auto h-full flex items-center justify-center">
            <motion.div
              initial={{ y: 40, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.8 }}
              className="text-center space-y-6"
            >
              <h1 className="text-5xl md:text-6xl font-bold text-white mb-4 bg-clip-text text-transparent bg-gradient-to-r from-primary to-cyan-400">
                Chairman's Desk
              </h1>
              <motion.div
                initial={{ width: 0 }}
                animate={{ width: '100%' }}
                transition={{ delay: 0.4, duration: 1.2 }}
                className="h-1 bg-gradient-to-r from-primary to-cyan-400 mx-auto"
              />
            </motion.div>
          </div>
        </motion.section>

        {/* Main Content */}
        <div className="flex flex-col lg:flex-row min-h-screen">
          {/* Main Content Area */}
          <div className="flex-1 p-8 lg:pr-16">
            {/* Animated Breadcrumb */}
            <motion.nav
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mb-8 flex items-center space-x-3 text-sm text-gray-500"
            >
              <Link href="/" className="hover:text-primary flex items-center gap-1.5">
                <span className="bg-primary/10 p-1.5 rounded-lg">
                  <ArrowLeft className="h-4 w-4" />
                </span>
                Back to Home
              </Link>
              <span className="text-gray-300">|</span>
              <Link href="/about" className="hover:text-primary">
                About Us
              </Link>
            </motion.nav>

            {/* School Information Grid */}
            <div className="max-w-6xl mx-auto space-y-16">
              <motion.section
                variants={fadeInUp}
                initial="initial"
                animate="animate"
                transition={{ delay: 0.3 }}
                className="relative bg-white rounded-2xl p-8 shadow-2xl hover:shadow-[0_20px_50px_rgba(0,_0,_0,_0.07)] transition-all"
              >
                <div className="absolute -top-6 left-6 bg-primary text-white px-6 py-2 rounded-full shadow-lg">
                  <School className="h-5 w-5 inline mr-2" />
                  School Profile
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mt-8">
                  <InfoCard 
                    icon={<MapPin className="h-6 w-6" />}
                    title="Location"
                    content="Survey No. 136, Pimple Saudagar, Pune (MH) 411027 - India."
                  />
                  <InfoCard 
                    icon={<Phone className="h-6 w-6" />}
                    title="Contact"
                    content={
                      <>
                        <p>8956220244</p>
                        <p className="mt-1">pkschool.org@gmail.com</p>
                      </>
                    }
                  />
                  <InfoCard 
                    icon={<Clock className="h-6 w-6" />}
                    title="Established"
                    content="11th June 2011"
                  />
                  <InfoCard 
                    icon={<Users className="h-6 w-6" />}
                    title="Management"
                    content="V.H.B.P. Pandurang Kate Pratishthan"
                  />
                </div>

                <div className="mt-12 space-y-6">
                  <h3 className="text-2xl font-semibold text-gray-800 flex items-center gap-3">
                    <BookOpen className="h-6 w-6 text-primary" />
                    Key Facilities
                  </h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    {['Swimming Pool', 'Gym', 'Music Rooms', 'Hostel'].map((facility, i) => (
                      <motion.div
                        key={facility}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 + i * 0.1 }}
                        className="p-4 bg-gray-50 rounded-xl hover:bg-primary/10 transition-colors"
                      >
                        <span className="text-sm font-medium">{facility}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </motion.section>

              {/* Interactive Timeline */}
              <motion.div
                variants={fadeInUp}
                className="bg-white rounded-2xl p-8 shadow-2xl"
              >
                <h3 className="text-2xl font-semibold mb-6">Our Journey</h3>
                <div className="relative pl-8 border-l-2 border-primary">
                  {timelineData.map((item, i) => (
                    <div key={i} className="relative mb-8 group">
                      <div className="absolute w-4 h-4 bg-primary rounded-full -left-[25px] top-1 ring-4 ring-primary/20" />
                      <motion.div
                        {...hoverScale}
                        className="p-6 rounded-xl bg-gray-50 hover:bg-primary/5 cursor-pointer transition-colors"
                      >
                        <h4 className="font-semibold text-primary">{item.year}</h4>
                        <p className="text-gray-600 mt-2">{item.event}</p>
                      </motion.div>
                    </div>
                  ))}
                </div>
              </motion.div>
            </div>
          </div>

          {/* Sticky Sidebar */}
          <div className="lg:w-96 p-8 lg:border-l lg:border-gray-200">
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="sticky top-28"
            >
              <div className="bg-gradient-to-b from-primary/5 to-cyan-100/30 p-8 rounded-2xl shadow-inner border border-gray-100">
                <h3 className="text-xl font-bold mb-6 text-gray-800">Explore About Us</h3>
                <div className="space-y-4">
                  {sidebarLinks.map((link, i) => (
                    <motion.div
                      key={link.href}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: 0.2 + i * 0.1 }}
                    >
                      <Link
                        href={link.href}
                        className={cn(
                          "flex items-center gap-3 p-3 rounded-xl transition-all",
                          "hover:bg-white hover:shadow-md hover:border hover:border-gray-200",
                          link.active ? "bg-white shadow-md border border-gray-200" : "bg-transparent"
                        )}
                      >
                        <link.icon className="h-5 w-5 text-primary" />
                        <span className="text-gray-600 hover:text-gray-900">{link.label}</span>
                      </Link>
                    </motion.div>
                  ))}
                </div>

                {/* Interactive Contact Card */}
                <motion.div
                  {...hoverScale}
                  className="mt-12 p-6 bg-white rounded-xl shadow-lg border border-gray-200"
                >
                  <div className="bg-primary/10 p-4 rounded-lg mb-4">
                    <h4 className="font-semibold text-primary mb-2">Need Assistance?</h4>
                    <p className="text-sm text-gray-600">Our team is here to help you</p>
                  </div>
                  <Button className="w-full bg-primary hover:bg-primary/90 text-white transition-transform active:scale-95">
                    Schedule a Visit
                  </Button>
                </motion.div>
              </div>
            </motion.div>
          </div>
        </div>
      </main>
    </>
  );
}

// Reusable Info Card Component
const InfoCard = ({ icon, title, content }: any) => (
  <motion.div
    {...hoverScale}
    className="p-6 bg-gradient-to-br from-white to-gray-50 rounded-xl border border-gray-200 hover:border-primary/30 transition-all"
  >
    <div className="flex items-center gap-3 mb-4">
      <div className="p-2 bg-primary/10 rounded-lg">{icon}</div>
      <h4 className="text-lg font-semibold">{title}</h4>
    </div>
    <div className="text-gray-600">{content}</div>
  </motion.div>
);

// Timeline Data
const timelineData = [
  { year: "2011", event: "School Foundation Established" },
  { year: "2017", event: "CBSE Provisional Affiliation" },
  { year: "2020", event: "Infrastructure Expansion" },
  { year: "2023", event: "Digital Classroom Initiative" },
];

// Sidebar Links Data
const sidebarLinks = [
  { href: "/about/vision-mission", label: "Vision & Mission", icon: BookOpen, active: false },
  { href: "/about/chairman-desk", label: "Chairman's Desk", icon: Users, active: true },
  { href: "/about/principal-desk", label: "Principal Desk", icon: School, active: false },
  { href: "/about/infrastructure", label: "Infrastructure", icon: MapPin, active: false },
];
