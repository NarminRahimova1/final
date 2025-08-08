import React, { useState } from 'react'
import PageHeader from '../../common/PageHeader'
import faq1 from '../../../assets/images/faq.webp'
import { FaPlus, FaMinus } from "react-icons/fa6";

const faqData = [
  {
    question: "Do we offer any warranties on our cars?",
    answer:"There is a limited warranty on the parts and components of the car. There are also warranties for the paint, tires, and other parts. The limited warranty is what you are entitled to when the car is purchased."
  },
  {
    question: "Do you need to pay for your car in full before you get it?",
    answer: "You can actually purchase a car with financing. The best way to finance your car is by getting a loan from the dealership or bank."
  },
  {
    question: "What is the average cost of a new car these days?",
    answer: "The average cost of a new car these days is $36,000. This includes the price, warranty, taxes, and title transfer."
  }
];

function Faq() {
  const [openIndex, setOpenIndex] = useState(0); // İlk sual açıq

  const toggleFAQ = (index) => {
    setOpenIndex(prev => (prev === index ? null : index));
  };

  return (
    <main className="mt-5 mb-8">
      {/* Page Header (breadcrumb) */}
      <PageHeader title="FAQ" path="/faq" />

      {/* FAQ Section */}
      <section className="container flex flex-col md:flex-row gap-10">
        {/* Left - Accordion */}
        <div className="w-full md:w-1/2">
          <h2 className="font-bold text-[25px] mb-6">Shipping Information</h2>

          {faqData.map((item, index) => (
            <div key={index} className="border-b border-gray-300 py-4">
              <div
                className="flex justify-between items-center cursor-pointer"
                onClick={() => toggleFAQ(index)}
              >
                <h3 className="text-lg font-medium text-gray-800">{item.question}</h3>
                {openIndex === index ? (
                  <FaMinus className="text-gray-600" />
                ) : (
                  <FaPlus className="text-gray-600" />
                )}
              </div>

              {openIndex === index && (
                <p className="mt-2 text-gray-600 text-[15px] leading-relaxed">
                  {item.answer}
                </p>
              )}
            </div>
          ))}
        </div>

        {/* Right - Image */}
        <div className="w-full md:w-1/2 flex justify-center items-start">
          <img
            src={faq1}
            alt="FAQ"
            className="w-full max-w-[700px] h-auto object-cover"
          />
        </div>
      </section>
    </main>
  );
}

export default Faq;