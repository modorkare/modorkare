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

const Apply = () => {

    useGSAP(()=>{
        gsap.from('#image2',{
            opacity:0,
            y:180,
            duration:1.5,
            ease:'power2.inOut',
            scrollTrigger:{
                trigger:'#image2',
                start:'top 70%',
                // markers:true
            }
        })
        gsap.from('#content2',{
            opacity:0,
            // y:180,
            scale:0.8,
            duration:1.8,
            ease:'power2.inOut',
            scrollTrigger:{
                trigger:'#content2',
                start:'top 70%',
                // markers:true
            }
        })
    })

  return (
    <div className=' overflow-hidden  md:pr-50 md:pl-40 relative flex md:mt-0 md:flex-row-reverse flex-col justify-center items-center w-vw md:w-[100vw] mx-auto md:h-[80dvh] gap-0 mt-0 pt-14 pb-10'>
         <div className="absolute inset-0 -z-10">
            <div className="absolute md:top-80 top-20 left-1/6 md:left-1/12 w-96 h-32 md:bg-purple-400/40 bg-purple-400/30 rounded-full blur-3xl"></div>
            <div className="absolute bottom-20 right-1/6 w-64 h-64 bg-purple-500/20 rounded-full blur-3xl"></div>
            <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-transparent sm:to-purple-300/40 to-purple-100/20 dark:to-gray-900/50"></div>
            <div className="absolute inset-0 bg-gradient-to-br from-transparent via-transparent to-purple-300/40 dark:to-gray-900/50"></div>
        
        </div>
        
        <div id='image2' className='relative w-[90vw] md:w-[40vw] h-[60vh]'>
        <Image
            src="/femaleModel3.png"
            alt="Kosmo Logo"
            fill
            className="object-cover rounded-[4rem]"
            priority
            />
        </div>
        <div  id='content2'  className='text-center md:w-[70vw] md:pl-20  flex flex-col gap-3 items-center md:items-start'>
            <h1 className='text-[#7457a3] micarlo text-[35px] md:text-[50px] lg:text-[65px]'>How To Apply</h1>
            <p className='text-[#8d75b3] lg:text-[18.5px] md:w-[30vw] w-[90vw] md:pl-0 pl-5 text-start md:text-start'>
                <strong>·</strong> gently wash you face with a mild cleanser and pat dry <br />
                ·scoop cream using clean finger and rub lightly between your fingertips to activate the ingredients <br />
                ·massage onto face and neck in upward <br />
                ·allow the cream to fully absorb before applying spf or makeup
                {/* crafted with care and backed by science, each velvea formula is clean, cruelty-free and designed to nourish your skin from the very first touch it also works in harmony with you skin */}
                 </p>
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
            
            {/* <button className='bg-[#9378c0] text-xl md:text-[20px] mt-1 px-4 py-3 rounded-full w-fit text-white'>Shop Now</button> */}
        </div>
    </div>
  )
}

export default Apply