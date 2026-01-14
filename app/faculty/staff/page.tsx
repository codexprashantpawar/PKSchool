
"use client";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { FiArrowUpRight, FiAward, FiBookOpen, FiUserCheck, FiUsers, FiCheckCircle, FiHeart } from "react-icons/fi";
import TopBar from "@/components/top-bar";

const fadeInUp = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
};

const stagger = {
  animate: {
    transition: {
      staggerChildren: 0.1
    }
  }
};

const qualifications = [
  { level: 'Pre-Primary', requirements: 'Graduate + TTC / ECCE or Montessori' },
  { level: 'Primary', requirements: 'D.Ed / B.Sc D.Ed / BA. D.Ed / B.Ed' },
  { level: 'Secondary', requirements: 'BA / B.Sc B.Ed / MA / M.Sc B.Ed' },
  { level: 'Higher Secondary', requirements: 'MA. B.Ed / M.Sc. B.Ed' },
];

export default function StaffPage() {
  return (
    <>
    <TopBar/>
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white">
    
       <div className="bg-white border-b">
        <div className="container mx-auto px-4 py-3">
          <nav className="flex items-center text-sm">
            <Link
              href="/"
              className="text-gray-500 hover:text-primary transition-colors"
            >
              Home
            </Link>
            <span className="mx-2 text-gray-400">› </span>
            <Link
              href="/about"
              className="text-gray-500 hover:text-primary transition-colors"
            >
              About
            </Link>
            <span className="mx-2 text-gray-400">›</span>
            <span className="text-primary font-medium">Staff</span>
          </nav>
        </div>
      </div>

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
            Staff
          </motion.h1>
       
        </div>
      </motion.div>

      {/* Leadership Section */}
      <section className="container mx-auto px-4 py-16">
        <motion.div
          variants={stagger}
          initial="initial"
          animate="animate"
          className="grid md:grid-cols-2 gap-12 max-w-6xl mx-auto"
        >
          {/* Principal Card */}
          <motion.div
            variants={fadeInUp}
            className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 group"
          >
            <div className="relative h-96 rounded-xl overflow-hidden">
              <Image
                src="/principle-img.png"
                alt="Prof. Dr. Dhanshri Amar Sonawane"
                layout="fill"
                objectFit="cover"
                className="group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-2xl font-bold text-white mb-2">
                  Prof. Dr. Dhanshri Amar Sonawane
                </h3>
                <div className="flex items-center space-x-2">
                  <span className="bg-primary px-3 py-1 rounded-full text-sm text-white">Principal</span>
                  <FiAward className="text-amber-400" />
                </div>
              </div>
            </div>
            <div className="mt-6 space-y-2">
              <p className="text-slate-600 flex items-center">
                <FiBookOpen className="mr-2 text-primary" />
                D.T.Ed, B.Sc, B.Ed, MA. Lit. (Doing)
              </p>
            </div>
          </motion.div>

          {/* Chairman Card */}
          <motion.div
            variants={fadeInUp}
            className="bg-white rounded-2xl p-8 shadow-xl hover:shadow-2xl transition-all duration-300 group"
          >
            <div className="relative h-96 rounded-xl overflow-hidden">
              <Image
                src="/chairmain-sir.jpg"
                alt="Dr. Jagannath P. Kate"
                layout="fill"
                objectFit="cover"
                className="group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6">
                <h3 className="text-2xl font-bold text-white mb-2">
                  Dr. Jagannath P. Kate
                </h3>
                <div className="flex items-center space-x-2">
                  <span className="bg-primary px-3 py-1 rounded-full text-sm text-white">Chairman</span>
                  <FiUserCheck className="text-amber-400" />
                </div>
              </div>
            </div>
            <div className="mt-6 space-y-2">
              <p className="text-slate-600 flex items-center">
                <FiAward className="mr-2 text-primary" />
                20+ Years of Educational Leadership
              </p>
            </div>
          </motion.div>
        </motion.div>
      </section>

      {/* Enhanced Staff Section */}
<motion.section
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
  viewport={{ once: true, margin: "-100px" }}
  className="container mx-auto px-4 py-16"
>
  <div className="max-w-6xl mx-auto bg-white rounded-[2rem] shadow-2xl overflow-hidden">
    <div className="p-8 md:p-12 space-y-8">
    
<motion.div
initial={{ y: 20 }}
whileInView={{ y: 0 }}
className="text-center space-y-4"
>
<FiUsers className="text-4xl text-primary mx-auto" />
<h2 className="text-4xl font-bold bg-gradient-to-r from-primary to-primary-dark bg-clip-text text-transparent">
 Meet Our Staff
</h2>

</motion.div>

      <div className="grid md:grid-cols-1 gap-8"> {/* Changed to single column */}
        <motion.div
          initial={{ x: 50 }}
          whileInView={{ x: 0 }}
          className="relative w-full h-[600px] rounded-xl overflow-hidden shadow-xl"
        >
          <Image
            src="/staff.png"
            alt="Teaching Team"
            fill
            className="object-cover object-center"
            priority
            sizes="(max-width: 768px) 100vw, 80vw"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-900/40 via-transparent to-transparent" />
          <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
            <p className="text-lg font-medium">
              "Education is not filling a pail, but lighting a fire."
            </p>
            <p className="text-sm mt-2 opacity-90">- William Butler Yeats</p>
          </div>
        </motion.div>

        {/* Credentials Card - Moved below image */}
        <motion.div
          initial={{ x: -50 }}
          whileInView={{ x: 0 }}
          className="bg-gradient-to-br from-primary/5 to-primary/20 p-6 rounded-xl w-full"
        >
          <h4 className="text-xl font-semibold text-slate-800 mb-4">
            Academic Credentials
          </h4>
          <div className="grid gap-4">
            {qualifications.map((q, idx) => (
              <motion.div
                key={idx}
                whileHover={{ scale: 1.02 }}
                className="flex justify-between items-center p-4 bg-white rounded-lg shadow-sm hover:shadow-md transition-all"
              >
                <span className="font-medium text-slate-700">{q.level}</span>
                <span className="text-primary text-sm text-right font-medium">
                  {q.requirements}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  </div>
</motion.section>
    </main>
    </>
  );
}


