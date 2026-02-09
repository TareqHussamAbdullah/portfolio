import React, { useState } from 'react'
import Title from "../layouts/Title"
import { HiArrowLeft, HiArrowRight } from 'react-icons/hi'

const testimonialData = [
  {
    id: 1,
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&h=400&fit=crop&crop=face",
    name: "Jone Duone Joe",
    title: "Operation Officer",
    company: "BOUND - TROLOLA",
    project: "Travel Mobile App Design.",
    platform: "via Upwork",
    duration: "Mar 4, 2015 - Aug 30, 2021 test",
    rating: 5,
    testimonial: "Lorem ipsum dolor sit amet, consectetur adipisicing elit. A dolorum, eos natus ipsum numquam veniam officia necessitatibus ratione quos debitis exercitationem repudiandae facilis id neque nihil accusantium perspiciatis repellat? Iste."
  },
  {
    id: 2,
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400&h=400&fit=crop&crop=face",
    name: "John Smith",
    title: "Product Manager",
    company: "TECH - SOLUTIONS",
    project: "E-commerce Platform Design.",
    platform: "via Freelancer",
    duration: "Jan 15, 2020 - Dec 20, 2021",
    rating: 5,
    testimonial: "Excellent work on our e-commerce platform. The design was modern, user-friendly, and exactly what we needed. Highly professional and delivered on time."
  },
  {
    id: 3,
    image: "https://images.unsplash.com/photo-1494790108755-2616b612b5bb?w=400&h=400&fit=crop&crop=face",
    name: "Sarah Wilson",
    title: "Creative Director",
    company: "DESIGN - STUDIO",
    project: "Brand Identity & Web Design.",
    platform: "via Direct Contact",
    duration: "Sep 10, 2021 - Feb 28, 2022",
    rating: 5,
    testimonial: "Outstanding creative work! The brand identity perfectly captured our vision and the website design exceeded our expectations. Very professional and creative."
  }
]

const Testimonial = () => {
    const [currentTestimonial, setCurrentTestimonial] = useState(0)

    const nextTestimonial = () => {
        setCurrentTestimonial((prev) =>
            prev === testimonialData.length - 1 ? 0 : prev + 1
        )
    }

    const prevTestimonial = () => {
        setCurrentTestimonial((prev) =>
            prev === 0 ? testimonialData.length - 1 : prev - 1
        )
    }

    const current = testimonialData[currentTestimonial]
    console.log(current,currentTestimonial, testimonialData);
    return(
        <section className="w-full py-20 border-b-[1px] border-b-black bg-[#212428]">
           <div className="flex flex-col justify-center items-center">
                <Title title="WHAT CLIENTS SAY" des="Testimonial" />
                <div className="w-full max-w-7xl mx-auto px-4">
                    <div className="relative">
                        {/* Main testimonial content */}
                        <div className="bg-gradient-to-r from-[#1e2024] to-[#23272b] rounded-lg overflow-hidden relative">
                            {/* Navigation Arrows - positioned at top-right */}
                            <div className="absolute top-6 right-6 flex gap-3 z-10">
                                <button
                                    onClick={prevTestimonial}
                                    className="w-12 h-12 bg-[#0f1419] hover:bg-[#ff014f] text-gray-300 hover:text-white rounded-lg flex items-center justify-center transition-colors duration-300 shadow-lg"
                                >
                                    <HiArrowLeft className="text-lg" />
                                </button>
                                <button
                                    onClick={nextTestimonial}
                                    className="w-12 h-12 bg-[#0f1419] hover:bg-[#ff014f] text-gray-300 hover:text-white rounded-lg flex items-center justify-center transition-colors duration-300 shadow-lg"
                                >
                                    <HiArrowRight className="text-lg" />
                                </button>
                            </div>
                            <div className="flex">
                                {/* Left side - Client Image and Info */}
                                <div className="w-1/2 p-12 flex flex-col items-center justify-center">
                                    <div className="w-80 h-80 mb-8 overflow-hidden rounded-lg">
                                        <img
                                            src={current.image}
                                            alt={current.name}
                                            className="w-full h-full object-cover"
                                        />
                                    </div>
                                    <div className="text-center">
                                        <p className="text-[#ff014f] text-sm font-medium uppercase tracking-wide mb-4">
                                            {current.company}
                                        </p>
                                        <h3 className="text-3xl font-bold text-gray-300 mb-2">
                                            {current.name}
                                        </h3>
                                        <p className="text-gray-400">
                                            {current.title}
                                        </p>
                                    </div>
                                </div>

                                {/* Right side - Testimonial Content */}
                                <div className="w-1/2 p-12 flex flex-col justify-center relative">
                                    {/* Large Quote Icon */}
                                    <div className="absolute top-8 left-8 text-[120px] text-gray-600 leading-none font-serif">
                                        "
                                    </div>

                                    <div className="mt-20">
                                        <h4 className="text-2xl font-semibold text-gray-300 mb-4">
                                            {current.project}
                                        </h4>
                                        <div className="text-gray-400 mb-2">
                                            {current.platform} - {current.duration}
                                        </div>
                                        <div className="flex gap-1 mb-8">
                                            {[...Array(current.rating)].map((_, i) => (
                                                <span key={i} className="text-yellow-500 text-xl">★</span>
                                            ))}
                                        </div>
                                        <p className="text-gray-400 leading-relaxed text-lg">
                                            {current.testimonial}
                                        </p>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Dots Indicator */}
                        <div className="flex justify-center gap-3 mt-8">
                            {testimonialData.map((_, index) => (
                                <button
                                    key={index}
                                    onClick={() => setCurrentTestimonial(index)}
                                    className={`w-4 h-4 rounded-full transition-colors duration-300 ${
                                        index === currentTestimonial ? 'bg-[#ff014f]' : 'bg-gray-600'
                                    }`}
                                />
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </section>
    )
}


export default Testimonial