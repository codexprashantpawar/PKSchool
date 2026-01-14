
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

export default function SchoolManagementCommitteePage() {

  return (
    <>
      <TopBar />
   
      <main className="flex min-h-screen bg-gray-50">
        {/* Main Content Area */}
        <div className="flex-1 p-8 bg-white">
          {/* Breadcrumb */}
          <div className="mb-6">
            <nav className="text-sm text-gray-500">
              <Link href="/" className="hover:text-primary">Home</Link>
              <span className="mx-2">›</span>
              <Link href="/about" className="hover:text-primary">About</Link>
              <span className="mx-2">›</span>
              <span className="text-primary font-medium">School Management Committee</span>
            </nav>
          </div>

          {/* Hero Section */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-gradient-to-r from-primary to-primary-dark text-white py-10 mb-8"
            style={{ height: '20px' }}
          >
            <div className="container mx-auto text-center">
              <motion.h1
                initial={{ y: 10, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-2xl md:text-3xl font-bold mb-4"
                style={{ marginTop: '-15px' }}
              >
                School Management Committee
              </motion.h1>
            </div>
          </motion.div>

          {/* Main Content */}
          <div className="max-w-6xl mx-auto space-y-16">
            {/* Committee Members Section */}
            <motion.section
              variants={fadeInUp}
              initial="initial"
              animate="animate"
              transition={{ delay: 0.2 }}
              className="bg-white rounded-2xl p-8 shadow-xl"
            >
              <div className="overflow-x-auto">
                <table className="min-w-full table-auto text-left text-sm text-gray-500">
                  <thead className="bg-primary text-white">
                    <tr>
                      <th className="px-6 py-3">Name</th>
                      <th className="px-6 py-3">Role</th>
                    </tr>
                  </thead>
                  <tbody>
                    {/* Member Rows */}
                    <tr className="border-b hover:bg-gray-100 transition-colors">
                      <td className="px-6 py-4 font-semibold">Prof. Dr. Mr. Jagannath P.Kate</td>
                      <td className="px-6 py-4">President</td>
                    </tr>
                    <tr className="border-b hover:bg-gray-100 transition-colors">
                      <td className="px-6 py-4 font-semibold">Prof. Dr. Mrs. Dhanshri A. Sonawane</td>
                      <td className="px-6 py-4">Vice President (Principal)</td>
                    </tr>
                    <tr className="border-b hover:bg-gray-100 transition-colors">
                      <td className="px-6 py-4 font-semibold">Miss. Bhakti Lovekar</td>
                      <td className="px-6 py-4">Coordinator (Secretary)</td>
                    </tr>
                    <tr className="border-b hover:bg-gray-100 transition-colors">
                      <td className="px-6 py-4 font-semibold">Mr. Kurkute Bhausaheb Appa</td>
                      <td className="px-6 py-4">Member (Educationalist)</td>
                    </tr>
                    <tr className="border-b hover:bg-gray-100 transition-colors">
                      <td className="px-6 py-4 font-semibold">Dr. Priti Manekar</td>
                      <td className="px-6 py-4">Member (Educationalist)</td>
                    </tr>
                    <tr className="border-b hover:bg-gray-100 transition-colors">
                      <td className="px-6 py-4 font-semibold">Mrs. Nair Pradipa</td>
                      <td className="px-6 py-4">Principal (Mastermind Global School, Bhosari)</td>
                    </tr>
                    <tr className="border-b hover:bg-gray-100 transition-colors">
                      <td className="px-6 py-4 font-semibold">Mr. Lalit K.V.</td>
                      <td className="px-6 py-4">Principal (K.V. CME, Dapodi, Phugewadi)</td>
                    </tr>
                    <tr className="border-b hover:bg-gray-100 transition-colors">
                      <td className="px-6 py-4 font-semibold">Mr. Rahul Kore</td>
                      <td className="px-6 py-4">Member (Teacher)</td>
                    </tr>
                    <tr className="border-b hover:bg-gray-100 transition-colors">
                      <td className="px-6 py-4 font-semibold">Mr. Mahesh Zinjurde</td>
                      <td className="px-6 py-4">Member (Parent)</td>
                    </tr>
                    <tr className="border-b hover:bg-gray-100 transition-colors">
                      <td className="px-6 py-4 font-semibold">Mr. Ajay Sutar</td>
                      <td className="px-6 py-4">Member (Parent)</td>
                    </tr>
                    <tr className="border-b hover:bg-gray-100 transition-colors">
                      <td className="px-6 py-4 font-semibold">Dr. Mrs. Kundatai Bhise</td>
                      <td className="px-6 py-4">Social Worker</td>
                    </tr>
                    <tr className="border-b hover:bg-gray-100 transition-colors">
                      <td className="px-6 py-4 font-semibold">Adv. Chandrakant Nanekar</td>
                      <td className="px-6 py-4">Advocate</td>
                    </tr>
                    <tr className="border-b hover:bg-gray-100 transition-colors">
                      <td className="px-6 py-4 font-semibold">Dr. Ramesh Jagdale</td>
                      <td className="px-6 py-4">B.H.M.S.</td>
                    </tr>
                    <tr className="border-b hover:bg-gray-100 transition-colors">
                      <td className="px-6 py-4 font-semibold">Mr. Amarsing Sonawane</td>
                      <td className="px-6 py-4">Member</td>
                    </tr>
                    <tr className="border-b hover:bg-gray-100 transition-colors">
                      <td className="px-6 py-4 font-semibold">Mrs. Ankita Rohan Kate</td>
                      <td className="px-6 py-4">Member</td>
                    </tr>
                  </tbody>
                </table>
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
                  className="group flex items-center gap-2 text-primary hover:bg-primary/10 transition-colors duration-300"
                >
                  <ArrowLeft className="h-5 w-5 transition-transform group-hover:-translate-x-1" />
                  Back to About Us
                </Button>
              </Link>
            </motion.div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="lg:col-span-1 animate-fadeIn delay-300">
          <div className="bg-white p-6 rounded-lg shadow-lg sticky top-24" style={{ marginTop: "50px" }}>
            <h3 className="text-xl font-bold mb-6 text-primary">About Us</h3>
            <ul className="space-y-4">
              <li className="border-l-4 border-transparent hover:border-primary pl-3 text-gray-600 hover:text-primary transition-colors duration-300">
                <Link href="/about/vision-mission">Vision & Mission</Link>
              </li>
              <li className="border-l-4 border-transparent hover:border-primary pl-3 text-gray-600 hover:text-primary transition-colors duration-300">
                <Link href="/about/chairman-desk">Chairman's Desk</Link>
              </li>
              <li className="border-l-4 border-transparent hover:border-primary pl-3 text-gray-600 hover:text-primary transition-colors duration-300">
                <Link href="/about/principal-desk">Principal Desk</Link>
              </li>
              <li className="border-l-4 border-transparent hover:border-primary pl-3 text-gray-600 hover:text-primary transition-colors duration-300">
                <Link href="/about/infrastructure">Infrastructure</Link>
              </li>
               <li className="border-l-4 border-primary pl-3 text-primary font-medium">
                                 <Link href="/about">School Management Committee</Link>
                               </li>
              <li className="border-l-4 border-transparent hover:border-primary pl-3 text-gray-600 hover:text-primary transition-colors duration-300">
                <Link href="/TC.pdf">TC Format</Link>
              </li>
            </ul>

            {/* Enhanced "Have a Question?" Card */}
            <div className="mt-12 p-6 bg-gradient-to-r from-primary to-primary-dark text-white rounded-xl shadow-xl transition-all transform hover:scale-105 hover:shadow-2xl duration-300">
              <h4 className="font-semibold text-white mb-2">Have a question?</h4>
              <p className="text-sm mb-4">Contact our office for more information about our school.</p>
              <Button className="w-full bg-primary hover:bg-primary-dark text-white transition-colors duration-300">
                Contact Us
              </Button>
            </div>
          </div>
        </div>
      </main>
    </>
  );
}
