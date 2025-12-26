import React from 'react'

export default function Footer() {
  return (
    <div className="bg-black text-white md:px-6 px-2 md:py-6 py-2">
  <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-8">
    {/* Left - About */}
    <div>
      <h2 className="text-2xl font-semibold mb-3">Apna Home Tutorial</h2>
      <p className="text-gray-300 leading-relaxed">
        Apna Home Tutorial in Patna is one of the best tuition services in Patna, 
        providing well-experienced and qualified teachers for your children. 
        Our teachers are verified by our panel team. 
        We have plenty of responsible, competent, and dedicated home tutors 
        who go the extra mile to prepare a bright future for their students.
      </p>
    </div>

    {/* Right - Contact Info */}
    <div>
      <h2 className="text-2xl font-semibold mb-3">Contact Info</h2>
      <p className="text-gray-300">
        <span className="font-medium">Head Office:</span><br />
        Nagina Nagar, Near Kali Mandir, Wasudev Path, Kumhrar, Patna 800026
      </p>
      <p className="mt-3 text-gray-300">
        <span className="font-medium">Email:</span> 
        <a href="mailto:anishunique900@gmail.com" className="hover:text-blue-400 ml-1">apnahometutorial@gmail.com</a>
      </p>
      <p className="mt-3 text-gray-300">
        <span className="font-medium">Call:</span> 
        <a href="tel:+917903461477" className="hover:text-blue-400 ml-1">+91 7903461477</a>
      </p>
    </div>
  </div>

  {/* Bottom bar */}
  <div className="border-t border-gray-700 mt-8 pt-4 text-center text-gray-400 text-sm">
    Copyright © 2025 <span className="text-white font-medium">Apna Home Tutorial</span> - All Rights Reserved.
  </div>
</div>

  )
}
