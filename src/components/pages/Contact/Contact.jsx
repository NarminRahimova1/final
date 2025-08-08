import React from 'react'
import PageHeader from '../../common/PageHeader'

function Contact() {
  return (
    <main className="mt-5 relative">
      <PageHeader title="Contact" path="/contact" />

      <section className="container flex gap-10 my-[40px]">
        {/* Left - Info */}
        <div className="w-1/2">
          <h2 className="text-[40px] font-semibold mb-4">Let’s Collaborate</h2>
          <p className="text-[#121212BF] mb-6 text-[16px]">
            The Best electronics products continue to drive innovation we live, work, and interact with our environment opportunities customers to test out products before making a purchase.
          </p>
          <div className="space-y-[30px]">
            <p className="text-[28px] text-[#121212B3]"><b className="font-bold">Phone:+</b> (2) 123 -456-789</p>
            <p className="text-[28px] text-[#121212B3]"><b className="font-bold">Email:</b> support@example.com</p>
            <p className="text-[28px] text-[#121212B3]"><b className="font-bold">Head Office:</b></p>
            <p className="text-[16px] text-[#121212B3] font-semibold">
              70 Vashington Square, New York, NY 10012, USA
            </p>
          </div>
        </div>

        {/* Right - Form */}
        <div className="w-1/2 bg-[#f3f3f3] p-8 rounded-lg mb-[50px]">
          <h3 className="text-[24px] font-bold mb-6">Say Hello</h3>

          <div className="mb-5">
            <label className="block text-[14px] font-medium mb-1">Name:</label>
            <input type="text" className="w-full border-b border-gray-400 outline-none py-2" />
          </div>

          <div className="mb-5">
            <label className="block text-[14px] font-medium mb-1">Email:</label>
            <input type="email" className="w-full border-b border-gray-400 outline-none py-2" />
          </div>

          <div className="mb-5">
            <label className="block text-[14px] font-medium mb-1">Phone Number:</label>
            <input type="text" className="w-full border-b border-gray-400 outline-none py-2" />
          </div>

          <div className="mb-6">
            <label className="block text-[14px] font-medium mb-1">Message:</label>
            <textarea rows="3" className="w-full border-b border-gray-400 outline-none py-2 resize-none" />
          </div>

          <button className="bg-black text-white px-6 py-3 rounded hover:bg-gray-900 transition">
            Send Now
          </button>
        </div>
      </section>

      <section className="mb-[20px]">
        <iframe
          src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2382.0264725761135!2d-6.26389281806656!3d53.34278231375439!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x48670e9b9e1777e3%3A0xf0c386e79dfddfc0!2s1-2%20Adam%20Court%2C%20Sr%C3%A1id%20Grafton%2C%20Dublin%202%2C%20D02%20W0Y7%2C%20%C4%B0rlanda!5e0!3m2!1str!2saz!4v1750103042204!5m2!1str!2saz"
          width="100%"
          height="600"
          style={{ border: 0 }}
          allowFullScreen=""
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
        ></iframe>
      </section>
    </main>
  )
}

export default Contact