
"use client"

import React from 'react'
import { 
    FiClipboard, 
   
    FiClock, 
    FiFileText, 
    FiFile, 
    FiPhoneCall, 
    FiMail 
  } from "react-icons/fi";
  import { motion } from "framer-motion";
import TopBar from '@/components/top-bar';


export default function page() {
  return (
  <>
  {/* Admission Section */}
  <TopBar/>
<motion.section
  initial={{ opacity: 0 }}
  whileInView={{ opacity: 1 }}
  viewport={{ once: true }}
  className="container mx-auto px-4 py-16"
>
  <div className="max-w-6xl mx-auto bg-white rounded-[2rem] shadow-2xl overflow-hidden">
    <div className="p-8 md:p-12 space-y-8">
      <motion.div
        initial={{ y: 20 }}
        whileInView={{ y: 0 }}
        className="text-center space-y-4"
      >
        <h2 className="text-4xl font-bold bg-gradient-to-r from-primary to-primary-dark bg-clip-text text-transparent">
          Admissions 2024-25
        </h2>
        <div className="bg-emerald-100 text-emerald-700 px-6 py-3 rounded-full inline-block text-sm font-medium">
          Admissions Now Open for Classes I to XII
        </div>
      </motion.div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Admission Procedure */}
        <motion.div
          initial={{ x: -50 }}
          whileInView={{ x: 0 }}
          className="space-y-6"
        >
          <div className="bg-primary/5 p-6 rounded-xl">
            <h3 className="text-2xl font-semibold text-slate-800 mb-4 flex items-center">
              <FiClipboard className="mr-2 text-primary" />
              Admission Procedure
            </h3>
            <ul className="space-y-4 text-slate-600">
              <li className="flex items-start">
              
                <div>
                  <div className="text-sm text-slate-500 mt-1">Children Completing 6 years on or before 30th Sept of the coming academic session are only eligible for admission in Ist STD. And Same Age Criteria will be applicable for next level classes.</div>
                </div>
              </li>
              <li className="flex items-start">
                
                <div>
                <div className="text-sm text-slate-500 mt-1">Those Students are eligible for admission should submit the duly filled admission form along with the required documents & fees.</div>
                
                </div>
              </li>
            </ul>
          </div>

          {/* School Timings */}
          <div className="bg-primary/5 p-6 rounded-xl">
            <h3 className="text-2xl font-semibold text-slate-800 mb-4 flex items-center">
              <FiClock className="mr-2 text-primary" />
              School Timings
            </h3>
            <div className="flex items-center justify-between bg-white p-4 rounded-lg shadow-sm">
              <span className="font-medium">Classes I to X</span>
              <span className="text-primary font-semibold">8:30 AM - 3:00 PM</span>
            </div>
          </div>
        </motion.div>

        {/* Required Documents */}
        <motion.div
          initial={{ x: 50 }}
          whileInView={{ x: 0 }}
          className="bg-primary/5 p-6 rounded-xl h-fit"
        >
          <h3 className="text-2xl font-semibold text-slate-800 mb-4 flex items-center">
            <FiFileText className="mr-2 text-primary" />
            Required Documents
          </h3>
          <ul className="space-y-4">
            {[
              'Birth Certificate',
              'Address Proof',
              'Caste Certificate (if applicable)',
              'Income Proof (BPL candidates)',
              'Aadhar Card Copy'
            ].map((doc, idx) => (
              <li key={idx} className="flex items-center p-3 bg-white rounded-lg shadow-sm hover:shadow-md transition-all">
                <FiFile className="text-primary mr-3" />
                {doc}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      {/* Contact CTA */}
      <motion.div
        initial={{ scale: 0.95 }}
        whileInView={{ scale: 1 }}
        className="bg-gradient-to-r from-primary to-primary-dark text-white p-8 rounded-2xl text-center"
      >
        <h3 className="text-2xl font-bold mb-4">Need Assistance with Admission?</h3>
        <p className="mb-6 opacity-90">Our admission team is ready to help you</p>
        <div className="flex flex-col md:flex-row justify-center items-center gap-4">
          <a 
            href="tel:+91234567890"
            className="bg-white text-primary px-6 py-3 rounded-full font-semibold hover:bg-opacity-90 transition-all flex items-center"
          >
            <FiPhoneCall className="mr-2" />
            +91 8237070223/4
          </a>
          <span className="hidden md:block">|</span>
          <a
            href="mailto:admissions@pkinternational.edu"
            className="bg-white text-primary px-6 py-3 rounded-full font-semibold hover:bg-opacity-90 transition-all flex items-center"
          >
            <FiMail className="mr-2" />
            pkschool.org@gmail.com
          </a>
        </div>
      </motion.div>
    </div>
  </div>
</motion.section>
  
  </>
  )
}
