'use client'
import Image from 'next/image'
import React from 'react'
import { Button } from "../ui/button";
import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { useGSAP } from '@gsap/react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'


gsap.registerPlugin(ScrollTrigger)

const Explore = () => {

    useGSAP(()=>{
        gsap.from('#image',{
            opacity:0,
            y:180,
            duration:1.5,
            ease:'power2.inOut',
            scrollTrigger:{
                trigger:'#image',
                start:'top 70%',
                // markers:true
            }
        })
        gsap.from('#content',{
            opacity:0,
            // y:180,
            scale:0.8,
            duration:1.8,
            ease:'power2.inOut',
            scrollTrigger:{
                trigger:'#content',
                start:'top 70%',
                // markers:true
            }
        })
    })

  return (
    <div className=' overflow-hidden md:pl-50 md:pr-5 relative flex md:mt-35 md:flex-row flex-col justify-center items-center w-vw md:w-[100vw] mx-auto md:h-[80dvh] gap-20 mt-20  pb-8'>
        
        <div className="absolute inset-0 -z-10">
            <div className="absolute top-28 left-1/6 w-96 h-32 bg-purple-400/60 rounded-full blur-3xl"></div>
            <div className="absolute bottom-20 right-1/6 w-64 h-64 bg-purple-400/20 rounded-full blur-3xl"></div>
            <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent sm:to-purple-300/40 to-purple-100/20 dark:to-gray-900/50"></div>
        </div>

        <div id='image' className='relative w-[90vw] md:w-[40vw] h-[60vh]'>
        <Image
            src="/sunscreen-bg.png"
            alt="Kosmo Logo"
            fill
            className="object-cover rounded-[4rem]"
            priority
            />
        </div>
        <div id='content' className='text-center md:w-[70vw] md:pl-20  flex flex-col gap-3 items-center md:items-start'>
            <h1 className='text-[#7457a3] micarlo text-[35px] md:text-[50px]'>Your Skin, But Better</h1>
            <p className='text-[#8d75b3] lg:text-[19px] md:w-[30vw] w-[90vw] md:text-start'>crafted with care and backed by science, each velvea formula is clean, cruelty-free and designed to nourish your skin from the very first touch it also works in harmony with you skin </p>
             <Button
                className="group mx-auto mt-6 flex items-center bg-[#9378c0] group-hover:bg-[#9378c0] hover:bg-[#9378c0] text-white rounded-full px-6 py-8 font-semibold shadow-xl w-fit"
                asChild
                >
                <Link href={"/shop"}>
                    Explore It{" "}
                    <span className="ml-2 bg-white text-black p-2 rounded-full transition-all duration-300 ease-in-out group-hover:translate-x-2">
                    <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
                    </span>
                </Link>
            </Button>
            {/* <button className='bg-[#9378c0] md:text-xl text-xl md:mt-3 mt-1 px-5 py-3 rounded-full w-fit text-white'>Explore Products</button> */}
        </div>
    </div>
  )
}

export default Explore