"use client"

import React from 'react'
import { 
  FiMail, 
  FiPhoneCall, 
  FiMapPin
} from "react-icons/fi";
import { motion } from "framer-motion";
import TopBar from '@/components/top-bar';

export default function page() {
  return (
    <>
      <TopBar/>
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="container mx-auto px-4 py-16"
      >
        <div className="max-w-6xl mx-auto bg-white rounded-[2rem] shadow-2xl overflow-hidden">
          <div className="p-8 md:p-12 space-y-12">

            {/* Welcome Section */}
            <motion.div
              initial={{ y: 20, opacity: 0 }}
              whileInView={{ y: 0, opacity: 1 }}
              transition={{ duration: 0.5 }}
              className="text-center space-y-6"
            >
              <h2 className="text-4xl font-bold bg-gradient-to-r from-primary to-primary-dark bg-clip-text text-transparent">
                Contact Us
              </h2>
              <p className="text-slate-600 max-w-3xl mx-auto leading-relaxed">
                We welcome you to join the P K International English School family and to give your child the best when it comes to an integrated, holistic, and empowering learning experience.
              </p>
            </motion.div>

            {/* Contact Details */}
            <motion.div 
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="grid md:grid-cols-3 gap-6"
            >
              {/* Address */}
              <div className="flex flex-col items-center bg-primary/5 p-6 rounded-xl shadow-sm hover:shadow-md transition-all">
                <FiMapPin className="text-primary text-3xl mb-3" />
                <h4 className="font-semibold text-slate-800 mb-1">Address</h4>
                <p className="text-sm text-slate-600 text-center">
                  Survey No. 136, Pimple Saudagar,<br /> Pune (MH) 411027 - India
                </p>
              </div>

              {/* Email */}
              <div className="flex flex-col items-center bg-primary/5 p-6 rounded-xl shadow-sm hover:shadow-md transition-all">
                <FiMail className="text-primary text-3xl mb-3" />
                <h4 className="font-semibold text-slate-800 mb-1">Email</h4>
                <a
                  href="mailto:pkschool.org@gmail.com"
                  className="text-sm text-slate-600 hover:text-primary transition-colors"
                >
                  pkschool.org@gmail.com
                </a>
              </div>

              {/* Phone */}
              <div className="flex flex-col items-center bg-primary/5 p-6 rounded-xl shadow-sm hover:shadow-md transition-all">
                <FiPhoneCall className="text-primary text-3xl mb-3" />
                <h4 className="font-semibold text-slate-800 mb-1">Call Us</h4>
                <a
                  href="tel:+918237070223"
                  className="text-sm text-slate-600 hover:text-primary transition-colors"
                >
                  +91 8237070223 / 4
                </a>
              </div>
            </motion.div>

            {/* Embedded Google Map */}
            <motion.div
              initial={{ scale: 0.95, opacity: 0 }}
              whileInView={{ scale: 1, opacity: 1 }}
              transition={{ duration: 0.6 }}
              className="rounded-2xl overflow-hidden shadow-xl mt-8"
            >
              <iframe
                title="PK International English School Map"
                src="https://www.google.com/maps?q=Survey+No+136,+Pimple+Saudagar,+Pune&output=embed"
                width="100%"
                height="450"
                style={{ border: 0 }}
                allowFullScreen
                loading="lazy"
              ></iframe>
            </motion.div>

          </div>
        </div>
      </motion.section>
    </>
  );
}
