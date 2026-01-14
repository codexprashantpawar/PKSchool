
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

export default function ChairmanDeskPage() {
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
            src="/chaiman2.jpeg"
            alt="School Campus"
            layout="fill" // This makes the image fill the container fully
            className="object-cover opacity-70" // Cover the full width and height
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
                Chairman's Desk
              </h1>
            </motion.div>
          </div>
        </motion.section>

        {/* Main Content */}
        <div className="container mx-auto px-4 py-16">
          <div className="max-w-6xl mx-auto space-y-16">
            {/* Chairman's Message Section */}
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
                  alt="Chairman Image"
                  width={24}
                  height={24}
                />
              </div>
              <div className="flex items-center space-x-6 mb-6">
                <Image
                  src="/chairmain-sir.jpg" // Add the correct path to the chairman's image
                  alt="Dr. Jagannath P. Kate"
                  width={190}
                  height={170}
                  className="border-4 border-primary"
                />
                <div>
                  <p className="leading-relaxed">
                    <span className="text-xl font-semibold text-primary">
                      Dear Readers,
                    </span>
                  </p>
                  <div className="space-y-3 text-gray-600 mt-5">
                    <p className="leading-relaxed">
                      Children learn what they live. If a child lives with acceptance,
                      he learns to love. If a child lives with encouragement, he learns
                      that it is good to have a goal. If a child lives with honesty and
                      fairness, he learns what truth and justice are.
                    </p>
                    We understand that the most important part of education is to include
                    in students the spirit of <span className="font-bold">" We can do it "</span>.
                    The confidence of the students who have been with us is greater than ever.
                    Our contentment lies in seeing the child step out of the school with feet
                    firmly on the ground, the mind fearless, and the head held high.
                  </div>
                </div>
              </div>

              <div className="space-y-3 text-gray-600">
                <h2 className="text-2xl font-bold text-gray-800">
                  Dr. Jagannath P. Kate
                </h2>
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
