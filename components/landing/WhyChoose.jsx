import Image from 'next/image'
import React from 'react'

const WhyChoose = () => {
  return (
    <div className='md:-mt-0  pt-1 md:pt-20 relative'>
        <div className="hidden md:block absolute inset-0 -z-10">
            <div className="absolute top-70 left-1/12 w-96 h-32 bg-purple-400/40 rounded-full blur-3xl"></div>
            <div className="absolute bottom-10 right-1/12 w-96 h-32 bg-purple-400/40 rounded-full blur-3xl"></div>
            <div className="absolute bottom-10 left-1/12 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl"></div>
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-transparent to-purple-300/40 dark:to-gray-900/50"></div>
        </div>
        <div className="md:hidden block absolute inset-0 -z-10">
            {/* <div className="absolute top-70 left-1/12 w-96 h-32 bg-purple-400/40 rounded-full blur-3xl"></div>
            <div className="absolute bottom-10 right-1/12 w-96 h-32 bg-purple-400/40 rounded-full blur-3xl"></div>
            <div className="absolute bottom-10 left-1/12 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl"></div> */}
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-transparent to-purple-300/40 dark:to-gray-900/50"></div>
            {/* <div className="absolute inset-0 bg-gradient-to-tl from-transparent via-transparent to-purple-300/40 dark:to-gray-900/50"></div> */}
        </div>
        <p className='text-center lg:text-[60px] mt-10 micarlo text-[38px] text-[#5f4885]'>Why Choose MODORKARE</p>
        <div className='relative sm:w-[50vw] w-[62vw] md:w-[30vw] md:h-[100vh] sm:h-[85vh] drop-shadow-2xl h-[85vh] mx-auto'>
            <Image
            src="/suncreenimg3.png"
            alt="Brand 1"
            fill
            className="object-cover z-2 -rotate-[30deg]"
            
            />
            <div id='circle' className='absolute inset-0 m-auto z-0 rounded-full bg-[#b49ed7] w-[250px] h-[250px] md:w-[280px] md:h-[280px] lg:w-[320px] drop-shadow-2xl lg:h-[320px]'/>
        </div>
        <div className='md:w-[20vw] md:absolute top-80 left-30 w-[70vw] mx-auto text-center'>
            <p className='text-xl text-[#5f4885]'>Absorption</p>
            <p className='text-md text-[#886db3]'>lightweight and non stick, modorkare melts into your skin instantly, dlivering hydration without any greasy residue</p>
        </div>
        <div className='md:w-[20vw] md:absolute top-60 right-30 w-[70vw] mx-auto text-center mt-15'>
            <p className='text-xl text-[#5f4885]'>Barrier Support</p>
            <p className='text-md text-[#886db3]'>Infused with skin-loving ingredients, ModorCare helps reinforce your natural skin barrier, keeping it resilient against environmental stressors.</p>
        </div>
        <div className='md:w-[20vw] md:absolute bottom-20 left-30 w-[70vw] mx-auto text-center mt-15'>
            <p className='text-xl text-[#5f4885]'>Even Skin Tone</p>
            <p className='text-md text-[#886db3]'>By protecting your skin from sun-induced pigmentation, ModorCare Sunscreen supports a brighter, more even complexion over time.</p>
        </div>
        <div className='md:w-[20vw] md:absolute bottom-20 right-30 w-[70vw] mx-auto text-center mt-15'>
            <p className='text-xl text-[#5f4885]'>UV Protection</p>
            <p className='text-md text-[#886db3]'>ModorCare Sunscreen offers broad-spectrum SPF 50+ PA+++ protection, shielding your skin from harmful UVA and UVB rays throughout the day.</p>
        </div>
        
    </div>
  )
}

export default WhyChoose