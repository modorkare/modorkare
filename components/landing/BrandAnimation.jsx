'use client'
import React from 'react'
import Image from 'next/image'
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Marquee from 'react-fast-marquee'

gsap.registerPlugin(ScrollTrigger)

const BrandAnimation = () => {
  useGSAP(() => {
    // Set initial state with gsap.set (Tailwind won't help here)
    gsap.set('#animate1', {
      x: -500,
      opacity: 0,
      borderRadius: '0px',
    })

    gsap.set('#animate2', {
      x: 500,
      opacity: 0,
      borderRadius: '0px',
    })

    // Animate to visible state
    gsap.to('#animate1', {
      x: 0,
      opacity: 1,
      borderRadius: '16px',
      duration: 3,
      ease: 'back.inOut',
      scrollTrigger: {
        trigger: '#animate',
        start: 'top 80%',
        end: 'top 10%',
        // markers: true,
      },
    })

    gsap.to('#animate2', {
      x: 0,
      opacity: 1,
      borderRadius: '16px',
      duration: 3,
      ease: 'back.inOut',
      scrollTrigger: {
        trigger: '#animate',
        start: 'top 80%',
        end: 'top 10%',
        // markers: true,
      },
    })
  })

  return (
    <div className='relative -mt-6'>
       <div className="hidden md:block absolute inset-0 -z-10">
        <div className="absolute top-20 left-1/6 w-96 h-32 bg-purple-400/40 rounded-full blur-3xl"></div>
        <div className="absolute bottom-20 right-1/6 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl"></div>
        <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-transparent to-purple-300/40 dark:to-gray-900/50"></div>
      </div>
      {/* Image Animation Section */}
      <div
        id="animate"
        className="flex flex-row md:mt-6 -mt-40 w-[95vw] mx-auto h-auto overflow-x-hidden  py-10 gap-6  justify-center"
      >
      {/* <div
        id="animate"
        className="flex flex-row w-[90vw] mx-auto h-auto overflow-x-auto bg-black py-10 gap-6 sm:overflow-x-hidden"
        > */}

        {/* Left Image */}
        <div
          id="animate1"
          className="relative sm:w-[30vw] w-[50vw] sm:h-[75vh] h-[60vh] rounded-lg"
        >
          <Image
            src="/femaleModel2.png"
            alt="female Model"
            fill
            className="object-cover rounded-2xl drop-shadow-2xl"
            priority
          />
        </div>

        {/* Right Image */}
        <div
          id="animate2"
          className="relative sm:w-[30vw] w-[50vw] sm:h-[75vh] h-[60vh] rounded-lg"
        >
          <Image
            src="/femaleModel.png"
            alt="Female Model"
            fill
            className="object-cover rounded-2xl drop-shadow-2xl"
            priority
          />
        </div>
      </div>

      {/* Top Marquee */}
      <div className="bg-[#9b7acf] -mt-8 rotate-3 text-white px-2 py-3 drop-shadow-2xl">
        <Marquee speed={35} autoFill={true}>
          <div className="flex flex-row sm:gap-20 gap-10">
            <p>Skincare, redefined in luxury.</p>
            <p>Visible Results.</p>
            <p className="mr-10">Healthy Skin.</p>
          </div>
        </Marquee>
      </div>

      {/* Bottom Marquee */}
      <div className="bg-primary -mt-10 -rotate-3 text-white px-2 py-3 drop-shadow-2xl">
        <Marquee direction="right" speed={35} autoFill={true}>
          <div className="flex flex-row sm:gap-20 gap-10">
            <p>Skincare, redefined in luxury.</p>
            <p>Visible Results.</p>
            <p className="mr-10">Healthy Skin.</p>
          </div>
        </Marquee>
      </div>
    </div>
  )
}

export default BrandAnimation
