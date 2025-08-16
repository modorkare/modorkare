import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";

export default function AboutPage() {
  return (
    <div className="px-4 sm:px-6 lg:px-8 xl:px-40 text-primary py-12 md:py-20">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto mb-16 md:mb-24">
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight text-[#7e61ae]">
          Skincare Rooted in Science & Simplicity
        </h1>
        <p className="mt-6 text-lg md:text-xl text-[#7b6899] max-w-3xl">
          At MODORKARE, we blend dermatological science with minimalist rituals to redefine everyday skincare with purity and intention.
        </p>
      </div>

      {/* Brand Story */}
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 md:gap-16 items-center mb-24">
        <div className="order-2 md:order-1">
          <h2 className="text-[40px] md:text-[50px] micarlo font-bold text-[#553f78] mb-6">
            Our Story
          </h2>
          <div className="space-y-6">
            <p className="text-[#7b6899] leading-relaxed">
              MODORKARE began as a response to noise — a market cluttered with promises, packed with preservatives, and lacking real care. We wanted to create something honest. Back in 2021, we launched with a single goal: to craft clean, high-performance skincare that doesn’t overwhelm — it empowers.
            </p>
            <p className="text-[#7b6899] leading-relaxed">
              Our journey started in a tiny lab corner, not a corporate suite. With research, real users, and relentless testing, we built a brand that puts transparency before trends and skin health before hype. Every product reflects our belief: skincare should be simple, backed by science, and always skin-first.
            </p>
          </div>
        </div>
        <div className="order-1 md:order-2 relative aspect-[4/5] w-full h-fit rounded-2xl overflow-hidden shadow-lg">
          <Image
            src="/model2.jpg"
            alt="MODORKARE skincare studio"
            fill
            className="object-cover"
            priority
          />
        </div>
      </div>

      {/* Philosophy */}
      <div className="bg-gray-50 p-16 md:p-24 mb-24">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-[37px] md:text-4xl font-bold text-[#745d9a] mb-12 text-center">
            Our Philosophy
          </h2>
          <div className="grid md:grid-cols-3 gap-8 md:gap-12">
            <div className="bg-white p-8 rounded-xl shadow-sm">
              <h3 className="text-xl font-semibold mb-4 text-[#7e61ae]">
                Simplicity Over Excess
              </h3>
              <p className="text-[#7e61ae]">
                We focus on fewer, better ingredients — eliminating fluff and focusing only on what your skin truly needs.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-sm">
              <h3 className="text-xl font-semibold mb-4 text-[#7e61ae]">
                Science with Soul
              </h3>
              <p className="text-[#7e61ae]">
                Every formula is backed by clinical research and dermatological insight, balanced with gentle, nurturing botanicals.
              </p>
            </div>
            <div className="bg-white p-8 rounded-xl shadow-sm">
              <h3 className="text-xl font-semibold mb-4 text-[#7e61ae]">
                Clean & Conscious
              </h3>
              <p className="text-[#7e61ae]">
                We formulate with sustainability in mind — cruelty-free, toxin-free, and always transparent about our impact.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Team Section */}
      {/* <div className="max-w-7xl mx-auto mb-24" id={"meet-founders"}>
        <h2 className="text-[37px] md:text-4xl font-bold text-[#7e61ae] mb-12 text-center">
          Meet the Founders
        </h2>

        <div className="grid md:grid-cols-2 gap-12 md:gap-16">
          <div className="flex flex-col md:flex-row gap-6">
            <div className="relative aspect-square w-full md:w-1/3 min-w-[200px] rounded-xl overflow-hidden shadow-md">
              <Image
                src="/model2.jpg"
                alt="Afiya Noor - Founder & Formulator"
                fill
                className="object-cover"
              />
            </div>
            <div className="md:w-2/3">
              <h3 className="text-2xl font-bold text-[#7e61ae]">
                Afiya Noor
              </h3>
              <p className="text-sm text-[#312d37] mb-4">Founder & Chief Formulator</p>
              <p className="text-[#7e61ae] leading-relaxed">
                Afiya, a biochemist turned skincare visionary, created MODORKARE to cut through the clutter of synthetic-heavy cosmetics. Her mission was simple: restore confidence in skin using formulas that are as effective as they are ethical.
              </p>
            </div>
          </div>

          <div className="flex flex-col md:flex-row gap-6">
            <div className="relative aspect-square w-full md:w-1/3 min-w-[200px] rounded-xl overflow-hidden shadow-md">
              <Image
                src="/model1.jpg"
                alt="Co-Founder"
                fill
                className="object-cover"
              />
            </div>
            <div className="md:w-2/3">
              <h3 className="text-2xl font-bold text-[#7e61ae]">
                Dev Mehta
              </h3>
              <p className="text-sm text-[#443a53] mb-4">Co-Founder & Brand Strategist</p>
              <p className="text-[#7e61ae] leading-relaxed">
                With a background in design and marketing, Dev brought MODORKARE’s vision to life — shaping it into a brand that not only delivers results but also builds a community around mindful beauty. Together, they’ve reimagined skincare as a ritual of self-respect.
              </p>
            </div>
          </div>
        </div>
      </div> */}

      {/* CTA */}
      <div className="bg-[#7e61ae] rounded-2xl p-8 md:p-12 text-center text-white max-w-7xl mx-auto">
        <h2 className="text-2xl md:text-3xl font-bold mb-4">
          Be Part of the MODORKARE Movement
        </h2>
        <p className="mb-8 max-w-2xl mx-auto text-indigo-100">
          Explore how clean formulations and conscious care can transform your skin, and your self-confidence.
        </p>
        <Button variant={"secondary"} asChild>
          <Link href="/shop">Explore Our Range</Link>
        </Button>
      </div>
    </div>
  );
}
