"use client"

import TopBar from "@/components/top-bar";
import { motion } from "framer-motion";
import React from 'react';
import { FiInfo, FiFileText, FiDownload, FiAlertTriangle, FiBook, FiUsers, FiHome, FiYoutube } from "react-icons/fi";

function Page() {
  return (
    <>
      {/* MPD Section */}
      <TopBar/>
      <motion.section
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        className="container mx-auto px-4 py-16"
      >
        <div className="max-w-6xl mx-auto bg-white rounded-[2rem] shadow-2xl overflow-hidden">
          <div className="p-8 md:p-12 space-y-12">
            {/* Section Heading */}
            <motion.div
              initial={{ y: 20 }}
              whileInView={{ y: 0 }}
              className="text-center"
            >
              <h2 className="text-4xl font-bold bg-gradient-to-r from-primary to-primary-dark bg-clip-text text-transparent mb-4">
                Mandatory Public Disclosure
              </h2>
              <p className="text-slate-600">Last Updated: June 2024</p>
            </motion.div>

            {/* A: General Information */}
            <div className="space-y-6">
              <h3 className="text-2xl font-bold text-primary flex items-center">
                <FiInfo className="mr-2" /> A. General Information
              </h3>
              <div className="overflow-x-auto">
                <table className="w-full border-collapse">
                  <thead className="bg-primary/10">
                    <tr>
                      <th className="p-4 text-left">SL No.</th>
                      <th className="p-4 text-left">Information</th>
                      <th className="p-4 text-left">Details</th>
                    </tr>
                  </thead>
                  <tbody>
                    {generalInfo.map((item, idx) => (
                      <tr key={idx} className="border-b border-slate-100 even:bg-slate-50">
                        <td className="p-4 font-medium">{item.sl}</td>
                        <td className="p-4">{item.info}</td>
                        <td className="p-4">{item.details}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

          {/* Documents & Information Section */}
<div className="space-y-6">
  <h3 className="text-2xl font-bold text-primary flex items-center">
    <FiFileText className="mr-2" /> B. Documents & Information
  </h3>
  <div className="grid gap-4">
    {documents.map((doc, idx) => (
      <div key={idx} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
        <div>
          <div className="font-medium">{doc.sl}. {doc.title}</div>
         
        </div>

        {/* View PDF Button */}
        <a
          href={doc.pdfUrl} // Link to the PDF file
          target="_blank" // This will open the PDF in a new tab for viewing
          className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-dark transition-colors flex items-center"
        >
          <FiFileText className="mr-2" /> View
        </a>
      </div>
    ))}
  </div>
  <div className="bg-amber-50 p-4 rounded-lg text-amber-800 text-sm">
    <FiAlertTriangle className="inline mr-2" />
    Note: Self-attested copies to be uploaded by authorized personnel. Non-genuine documents may lead to disciplinary action.
  </div>
</div>


           {/* C: Results & Academics */}
<div className="space-y-6">
  <h3 className="text-2xl font-bold text-primary flex items-center">
    <FiBook className="mr-2" /> C. Results & Academics
  </h3>

  {/* Documents Section */}
  <div className="space-y-6">
    <h4 className="text-xl font-semibold">Documents & Information</h4>
    <div className="grid gap-4">
      {academicDocuments.map((doc, idx) => (
        <div key={idx} className="flex items-center justify-between p-4 bg-slate-50 rounded-lg">
          <div>
            <div className="font-medium">{doc.sl}. {doc.title}</div>
           
          </div>

          {/* View Document Link */}
          <a
            href={doc.pdfUrl}
            target="_blank"
            className="bg-primary text-white px-4 py-2 rounded-lg hover:bg-primary-dark transition-colors flex items-center"
          >
            <FiFileText className="mr-2" /> View
          </a>
        </div>
      ))}
    </div>
  </div>

  {/* Class X Results */}
  <div className="space-y-6">
    <h4 className="text-xl font-semibold">Class X Results (2024)</h4>
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead className="bg-primary/10">
          <tr>
            <th className="p-4 text-left">SL No.</th>
            <th className="p-4 text-left">Year</th>
            <th className="p-4 text-left">No. of Registered Students</th>
            <th className="p-4 text-left">No. of Students Passed</th>
            <th className="p-4 text-left">Pass Percentage</th>
          </tr>
        </thead>
        <tbody>
          {classXResults.map((result, idx) => (
            <tr key={idx} className="border-b border-slate-100 even:bg-slate-50">
              <td className="p-4 font-medium">{result.sl}</td>
              <td className="p-4">{result.year}</td>
              <td className="p-4">{result.registered}</td>
              <td className="p-4">{result.passed}</td>
              <td className="p-4">{result.passPercentage}%</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>

  {/* Class XII Results */}
  <div className="space-y-6">
    <h4 className="text-xl font-semibold">Class XII Results (2024)</h4>
    <div className="overflow-x-auto">
      <table className="w-full border-collapse">
        <thead className="bg-primary/10">
          <tr>
            <th className="p-4 text-left">SL No.</th>
            <th className="p-4 text-left">Year</th>
            <th className="p-4 text-left">No. of Registered Students</th>
            <th className="p-4 text-left">No. of Students Passed</th>
            <th className="p-4 text-left">Pass Percentage</th>
            <th className="p-4 text-left">Remarks</th>
          </tr>
        </thead>
        <tbody>
          {classXIIResults.map((result, idx) => (
            <tr key={idx} className="border-b border-slate-100 even:bg-slate-50">
              <td className="p-4 font-medium">{result.sl}</td>
              <td className="p-4">{result.year}</td>
              <td className="p-4">{result.registered}</td>
              <td className="p-4">{result.passed}</td>
              <td className="p-4">{result.passPercentage}%</td>
              <td className="p-4">{result.remarks}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
</div>


          {/* D: Staff (Teaching) */}
<div className="space-y-6">
  <h3 className="text-2xl font-bold text-primary flex items-center">
    <FiUsers className="mr-2" /> D. Staff (Teaching)
  </h3>

  {/* Staff Table */}
  <div className="overflow-x-auto bg-slate-50 p-6 rounded-xl">
    <h4 className="text-lg font-semibold mb-4">Staff Information</h4>
    <table className="w-full border-collapse">
      <thead className="bg-primary/10">
        <tr>
          <th className="p-4 text-left">SL No.</th>
          <th className="p-4 text-left">Information</th>
          <th className="p-4 text-left">Details</th>
        </tr>
      </thead>
      <tbody>
        {/* Principal Row */}
        <tr className="border-b border-slate-100">
          <td className="p-4 font-medium">1</td>
          <td className="p-4">Principal</td>
          <td className="p-4">Prof.Dr. Dhanshri Amar Sonawane</td>
        </tr>

        {/* Total Teachers Row */}
        <tr className="border-b border-slate-100">
          <td className="p-4 font-medium">2</td>
          <td className="p-4">Total No. of Teachers</td>
          <td className="p-4">47</td>
        </tr>

        {/* PGT Teachers Row */}
        <tr className="border-b border-slate-100">
          <td className="p-4 font-medium"></td>
          <td className="p-4">PGT (Post Graduate Teachers)</td>
          <td className="p-4">4</td>
        </tr>

        {/* TGT Teachers Row */}
        <tr className="border-b border-slate-100">
          <td className="p-4 font-medium"></td>
          <td className="p-4">TGT (Trained Graduate Teachers)</td>
          <td className="p-4">26</td>
        </tr>

        {/* PRT Teachers Row */}
        <tr className="border-b border-slate-100">
          <td className="p-4 font-medium"></td>
          <td className="p-4">PRT (Primary Teachers)</td>
          <td className="p-4">18</td>
        </tr>

        {/* Teacher-Student Ratio Row */}
        <tr className="border-b border-slate-100">
          <td className="p-4 font-medium">6</td>
          <td className="p-4">Teacher-Student Ratio</td>
          <td className="p-4">1:1.5</td>
        </tr>

        {/* Special Educator Row */}
        <tr className="border-b border-slate-100">
          <td className="p-4 font-medium">7</td>
          <td className="p-4">Special Educator</td>
          <td className="p-4">1</td>
        </tr>

        {/* Counsellor & Wellness Teacher Row */}
        <tr className="border-b border-slate-100">
          <td className="p-4 font-medium">8</td>
          <td className="p-4">Counsellor & Wellness Teacher</td>
          <td className="p-4">1</td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

           
            {/* E: School Infrastructure */}
<div className="space-y-6">
  <h3 className="text-2xl font-bold text-primary flex items-center">
    <FiHome className="mr-2" /> E. School Infrastructure
  </h3>

  {/* School Infrastructure Table */}
  <div className="overflow-x-auto bg-slate-50 p-6 rounded-xl">
    <h4 className="text-lg font-semibold mb-4">Infrastructure Information</h4>
    <table className="w-full border-collapse">
      <thead className="bg-primary/10">
        <tr>
          <th className="p-4 text-left">SL No.</th>
          <th className="p-4 text-left">Information</th>
          <th className="p-4 text-left">Details</th>
        </tr>
      </thead>
      <tbody>
        {/* Total Campus Area Row */}
        <tr className="border-b border-slate-100">
          <td className="p-4 font-medium">1</td>
          <td className="p-4">Total Campus Area of the School (in sq mtr)</td>
          <td className="p-4">4486</td>
        </tr>

        {/* Class Rooms Row */}
        <tr className="border-b border-slate-100">
          <td className="p-4 font-medium">2</td>
          <td className="p-4">No. and Size of the Class Rooms (in sq mtr)</td>
          <td className="p-4">506</td>
        </tr>

        {/* Laboratories Row */}
        <tr className="border-b border-slate-100">
          <td className="p-4 font-medium">3</td>
          <td className="p-4">No. and Size of Laboratories Including Computer Labs (in sq mtr)</td>
          <td className="p-4">4 & 600</td>
        </tr>

        {/* Internet Facility Row */}
        <tr className="border-b border-slate-100">
          <td className="p-4 font-medium">4</td>
          <td className="p-4">Internet Facility</td>
          <td className="p-4">Yes</td>
        </tr>

        {/* Girls Toilets Row */}
        <tr className="border-b border-slate-100">
          <td className="p-4 font-medium">5</td>
          <td className="p-4">No. of Girls Toilets</td>
          <td className="p-4">13</td>
        </tr>

        {/* Boys Toilets Row */}
        <tr className="border-b border-slate-100">
          <td className="p-4 font-medium">6</td>
          <td className="p-4">No. of Boys Toilets</td>
          <td className="p-4">13</td>
        </tr>

        {/* YouTube Video Link Row */}
        <tr className="border-b border-slate-100">
          <td className="p-4 font-medium">7</td>
          <td className="p-4">Link of YouTube Video of the Inspection of School Covering the Infrastructure</td>
          <td className="p-4">
            <a href="#" className="text-primary hover:underline">Watch the School Inspection Video</a>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</div>

          </div>
        </div>
      </motion.section>
    </>
  );
}

const generalInfo = [
  { sl: 1, info: 'Name of the School', details: 'P K International English School' },
  { sl: 2, info: 'Affiliation No.', details: '1130442' },
  { sl: 3, info: 'School Code', details: '30575' },
  { sl: 4, info: 'Complete Address with Pin Code', details: 'Sr.No 136 V.H.B.P Pandurang Kate Pratishatan, Near Govind Garden, Pimple Saudagar, Pin-code: 411027' },
  { sl: 5, info: 'Principal Name', details: 'Prof.Dr. Dhanshri Amar Sonawane (D.T.Ed, B.Sc., B.Ed., M.A. Lit. Doing)' },
  { sl: 6, info: 'School Email ID', details: 'pkschool.org@gmail.com' },
  { sl: 7, info: 'Contact Details (Landline/Mobile)', details: ' +91 8237070223/4' },
];

const documents = [
  { sl: 1, title: 'COPIES OF AFFILIATION/UPGRADATION LETTER AND RECENT EXTENSION OF AFFILIATION, IF ANY',  pdfUrl: '/1- UPGRADATION.pdf' },
  { sl: 2, title: 'COPIES OF SOCIETIES/TRUST/COMPANY REGISTRATION/RENEWAL CERTIFICATE, AS APPLICABLE',  pdfUrl: '/2- CPOY OF SOCIETY.pdf' },
  { sl: 3, title: 'COPY OF NO OBJECTION CERTIFICATE (NOC) ISSUED, IF APPLICABLE, BY THE STATE GOVT./U', pdfUrl: '/NOC.pdf' },
  { sl: 4, title: 'COPIES OF RECOGNITION CERTIFICATE UNDER RTE ACT, 2009, AND IT’S RENEWAL IF APPLICABLE', pdfUrl: '/Recognition.pdf' },
  { sl: 5, title: 'COPY OF VALID BUILDING SAFETY CERTIFICATE AS PER THE NATIONAL BUILDING CODE', pdfUrl: '/Land Building Safety Certificate.pdf' },
  { sl: 6, title: 'COPY OF THE DEO CERTIFICATE SUBMITTED BY THE SCHOOL FORAFFILIATION/ UPGRADATION/EXTENSION OF AFFILIATION OR SELF CERTIFICATION BY SCHOOL',  pdfUrl: '/7 -eXTENTION.pdf' },
  { sl: 7, title: 'COPIES OF VALID WATER, HEALTH AND SANITATION CERTIFICATES',  pdfUrl: '/Water & sanitary certificate.pdf' },
  { sl: 8, title: 'COPY OF VALID FIRE SAFETY CERTIFICATE', pdfUrl: '/Agnishaman Vibhag.pdf' },
];

const infrastructure = [
  { label: 'Total Campus Area', value: '4486 sq.mtr' },
  { label: 'Class Rooms', value: '506 sq.mtr' },
  { label: 'Laboratories (including Computer Labs)', value: '4 (600 sq.mtr)' },
  { label: 'Internet Facility', value: 'Yes' },
  { label: 'Number of Girls Toilets', value: '13' },
  { label: 'Number of Boys Toilets', value: '13' },
];
const academicDocuments = [
    { sl: 1, title: 'Fee Structure of the School',  pdfUrl: '/fees structure.pdf' },
    { sl: 2, title: 'Annual Academic Calendar',  pdfUrl: '/calendar.pdf' },
    { sl: 3, title: 'List of School Management Committee (SMC)',  pdfUrl: '/3 -SMC SCHOOL.pdf' },
    { sl: 4, title: 'List of Parents Teachers Association (PTA) Members',  pdfUrl: '/4 -Parent Teacher Asociation.pdf' },
    { sl: 5, title: 'Last Three-Year Result of the Board Examination As per applicability',  pdfUrl: '/Board Resault.pdf' },
  ];
  
  const classXResults = [
    { sl: 1, year: 2024, registered: 57, passed: 53, passPercentage: 92.98 },
  ];
  
  const classXIIResults = [
    { sl: 1, year: 2024, registered: 42, passed: 41, passPercentage: 97.61, remarks: 'Distinction' },
  ];
  

export default Page;
