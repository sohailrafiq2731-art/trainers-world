
import Link from "next/link";
import Image from "next/image";
import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";

import {
  ArrowUpRight,
  Target,
  Eye,
  Dumbbell,
  Users,
  HeartPulse,
  Trophy,
  Activity,
  Zap,
  MoveUpRight,
  ShieldCheck,
  Flame,
  Footprints,
  Sparkles,
} from "lucide-react";

// TRAINING CATEGORIES
const trainingCategories = [
  {
    number: "01",
    title: "Body & Weight Fitness",
    description:
      "Build a healthier body through body fitness, weight management and fat-burning activities.",
    icon: HeartPulse,
  },
  {
    number: "02",
    title: "Strength & Conditioning",
    description:
      "Develop physical strength, endurance and performance through structured training.",
    icon: Zap,
  },
  {
    number: "03",
    title: "Sports & Martial Arts",
    description:
      "Explore sports skills and physical discipline through athletics, boxing and martial arts.",
    icon: Trophy,
  },
  {
    number: "04",
    title: "Mobility & Performance",
    description:
      "Improve flexibility, coordination and movement through specialized physical activities.",
    icon: Activity,
  },
];

// WHY CHOOSE TRAINERS WORLD
const features = [
  {
    number: "01",
    title: "Multiple Training Options",
    description:
      "Explore a variety of fitness programs and sports activities under one platform.",
    icon: Dumbbell,
  },
  {
    number: "02",
    title: "Flexible Training Modes",
    description:
      "Discover on-campus, home-based, online and personal training options.",
    icon: Users,
  },
  {
    number: "03",
    title: "Fitness & Sports",
    description:
      "Explore physical fitness, sports development and specialized training activities.",
    icon: HeartPulse,
  },
  {
    number: "04",
    title: "Goal-Oriented Approach",
    description:
      "Work towards personal goals through discipline, consistency and continuous improvement.",
    icon: Target,
  },
];

// TRAINING VALUES
const values = [
  {
    number: "01",
    title: "Consistency",
    description: "Small efforts create meaningful progress over time.",
    icon: Activity,
  },
  {
    number: "02",
    title: "Discipline",
    description: "Build strong habits and stay committed to your journey.",
    icon: ShieldCheck,
  },
  {
    number: "03",
    title: "Determination",
    description: "Challenge yourself and keep moving towards your goals.",
    icon: Flame,
  },
  {
    number: "04",
    title: "Growth",
    description: "Keep learning, improving and discovering your potential.",
    icon: Sparkles,
  },
];

function AboutPage() {
  return (
    <>
      <Navbar />

      <main className="overflow-hidden bg-[#F7F6F2] text-[#17151A]">

        {/* HERO SECTION */}
        <section className="relative flex min-h-[650px] items-center bg-[#17151A] px-6 py-28 text-white md:min-h-[750px] md:px-12 lg:px-20">

          <div
            className="absolute inset-0 bg-cover bg-center opacity-40"
            style={{
              backgroundImage: "url('/images/about_hero.jpg')",
            }}
          />

          <div className="absolute inset-0 bg-gradient-to-r from-[#17151A] via-[#17151A]/85 to-[#17151A]/30" />

          <div className="relative z-10 mx-auto w-full max-w-7xl">

            <div className="max-w-4xl">

              <span className="mb-6 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-[#FEE847] md:text-sm">
                <span className="h-[2px] w-8 bg-[#FEE847]" />
                About Trainers World
              </span>

              <h1 className="text-5xl font-black uppercase leading-[1.05] tracking-tight sm:text-6xl md:text-7xl lg:text-8xl">
                Stronger
                <span className="block text-[#FEE847]">
                  Every Day.
                </span>
                Better Every Step.
              </h1>

              <p className="mt-8 max-w-xl text-base leading-8 text-white/75 md:text-lg">
                Your journey towards a stronger, healthier and more active
                lifestyle starts with the right mindset. Explore fitness
                and sports training opportunities with Trainers World.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">

                <Link
                  href="/programs"
                  className="group inline-flex items-center gap-3 rounded-full bg-[#FEE847] px-7 py-4 text-sm font-bold text-[#17151A] transition-all duration-300 hover:bg-white"
                >
                  Explore Programs

                  <ArrowUpRight
                    size={18}
                    className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                  />
                </Link>

                <Link
                  href="/contact"
                  className="inline-flex items-center gap-3 rounded-full border border-white/40 px-7 py-4 text-sm font-semibold text-white transition-all duration-300 hover:border-[#FEE847] hover:text-[#FEE847]"
                >
                  Contact Us
                </Link>

              </div>

            </div>

          </div>

          <div className="absolute bottom-10 right-10 hidden text-xs font-semibold uppercase tracking-[0.3em] text-white/50 md:block">
            Fitness · Sports · Performance
          </div>

        </section>

        {/* WHO WE ARE */}
        <section className="px-6 py-24 md:px-12 md:py-32 lg:px-20">

          <div className="mx-auto grid max-w-7xl items-center gap-16 lg:grid-cols-2">

            <div className="relative">

              <div className="relative h-[430px] overflow-hidden rounded-2xl md:h-[550px]">

                <Image
                  src="/images/about_who_we_are.jpg"
                  alt="People participating in fitness and physical training"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover transition-transform duration-700 hover:scale-105"
                />

              </div>

              <div className="absolute -bottom-8 -right-3 rounded-2xl bg-[#FEE847] p-6 md:-right-8 md:p-8">

                <p className="text-3xl font-black uppercase leading-tight md:text-4xl">
                  Move.
                  <br />
                  Train.
                  <br />
                  Grow.
                </p>

              </div>

            </div>

            <div className="lg:pl-8">

              <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#8D68F3]">
                Who We Are
              </span>

              <h2 className="mt-5 text-4xl font-black uppercase leading-tight sm:text-5xl">
                More Than Just
                <span className="block text-[#8D68F3]">
                  Training.
                </span>
              </h2>

              <p className="mt-7 leading-8 text-[#85838A]">
                Trainers World is a fitness and sports training platform
                focused on helping individuals explore physical fitness,
                develop skills and build an active lifestyle.
              </p>

              <p className="mt-5 leading-8 text-[#85838A]">
                From body fitness and strength development to sports,
                martial arts and specialized physical activities, we
                bring different training opportunities together in
                one place.
              </p>

              <p className="mt-5 leading-8 text-[#85838A]">
                We believe fitness goes beyond physical appearance.
                It is about discipline, consistency, confidence and
                making positive changes through continuous effort.
              </p>

              <Link
                href="/programs"
                className="mt-9 inline-flex items-center gap-3 border-b-2 border-[#FEE847] pb-2 text-sm font-bold uppercase tracking-wider transition-colors hover:text-[#8D68F3]"
              >
                Discover Our Programs
                <ArrowUpRight size={18} />
              </Link>

            </div>

          </div>

        </section>

        {/* MISSION & VISION */}
        <section className="bg-[#17151A] px-6 py-24 text-white md:px-12 md:py-28 lg:px-20">

          <div className="mx-auto max-w-7xl">

            <div className="mx-auto mb-16 max-w-2xl text-center">

              <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#FEE847]">
                What Drives Us
              </span>

              <h2 className="mt-5 text-4xl font-black uppercase sm:text-5xl">
                Our Purpose.
                <span className="text-[#FEE847]"> Our Direction.</span>
              </h2>

              <p className="mt-6 leading-8 text-white/60">
                Our purpose is built around encouraging movement,
                developing physical abilities and inspiring active living.
              </p>

            </div>

            <div className="grid gap-6 md:grid-cols-2">

              {/* MISSION */}
              <div className="group rounded-2xl border border-white/10 bg-white/[0.04] p-8 transition-all duration-500 hover:-translate-y-2 hover:border-[#FEE847]/60 hover:bg-white/[0.07] md:p-12">

                <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-xl bg-[#FEE847] text-[#17151A]">
                  <Target size={28} />
                </div>

                <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#FEE847]">
                  Our Mission
                </span>

                <h3 className="mt-5 text-3xl font-black uppercase">
                  Make Fitness a Lifestyle.
                </h3>

                <p className="mt-6 leading-8 text-white/60">
                  Our mission is to encourage individuals to embrace
                  physical activity, explore different training
                  opportunities and make fitness a consistent part
                  of their everyday lives.
                </p>

              </div>

              {/* VISION */}
              <div className="group rounded-2xl border border-white/10 bg-white/[0.04] p-8 transition-all duration-500 hover:-translate-y-2 hover:border-[#8D68F3]/70 hover:bg-white/[0.07] md:p-12">

                <div className="mb-8 flex h-14 w-14 items-center justify-center rounded-xl bg-[#8D68F3] text-white">
                  <Eye size={28} />
                </div>

                <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#8D68F3]">
                  Our Vision
                </span>

                <h3 className="mt-5 text-3xl font-black uppercase">
                  Inspire Active Living.
                </h3>

                <p className="mt-6 leading-8 text-white/60">
                  Our vision is to inspire a community where people
                  feel motivated to challenge themselves, discover
                  their abilities and develop healthier habits
                  through fitness and sports.
                </p>

              </div>

            </div>

          </div>

        </section>

        {/* TRAINING PHILOSOPHY */}
        <section className="px-6 py-24 md:px-12 md:py-32 lg:px-20">

          <div className="mx-auto grid max-w-7xl items-center gap-14 lg:grid-cols-2">

            <div>

              <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#8D68F3]">
                Our Philosophy
              </span>

              <h2 className="mt-5 text-4xl font-black uppercase leading-tight sm:text-5xl">
                Progress Comes
                <span className="block text-[#8D68F3]">
                  With Consistency.
                </span>
              </h2>

              <p className="mt-7 leading-8 text-[#85838A]">
                We believe meaningful progress is built through regular
                effort, a positive mindset and a willingness to improve.
                Every step forward matters.
              </p>

              <p className="mt-5 leading-8 text-[#85838A]">
                Every individual has different needs and goals. Our
                approach encourages people to understand their abilities,
                challenge themselves and work towards their own
                development.
              </p>

              <div className="mt-10 grid grid-cols-2 gap-5">

                {values.map((value) => {
                  const Icon = value.icon;

                  return (
                    <div
                      key={value.number}
                      className="border-l-4 border-[#FEE847] pl-4"
                    >

                      <div className="mb-3 flex items-center gap-2">
                        <Icon size={18} className="text-[#8D68F3]" />

                        <h4 className="text-sm font-black uppercase">
                          {value.title}
                        </h4>
                      </div>

                      <p className="text-sm leading-6 text-[#85838A]">
                        {value.description}
                      </p>

                    </div>
                  );
                })}

              </div>

            </div>

            <div className="relative h-[430px] overflow-hidden rounded-2xl md:h-[540px]">

              <Image
                src="/images/our_philosophy.jpg"
                alt="Athlete focused on physical training"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover transition-transform duration-700 hover:scale-105"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#17151A]/80 via-transparent to-transparent" />

              <div className="absolute bottom-8 left-8 text-white">

                <p className="text-sm font-bold uppercase tracking-[0.25em] text-[#FEE847]">
                  The Training Mindset
                </p>

                <h3 className="mt-3 text-3xl font-black uppercase">
                  Better Starts
                  <br />
                  With You.
                </h3>

              </div>

            </div>

          </div>

        </section>

        {/* TRAINING CATEGORIES */}
        <section className="bg-white px-6 py-24 md:px-12 md:py-28 lg:px-20">

          <div className="mx-auto max-w-7xl">

            <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">

              <div>

                <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#8D68F3]">
                  What We Offer
                </span>

                <h2 className="mt-5 text-4xl font-black uppercase sm:text-5xl">
                  Explore Your
                  <span className="block text-[#8D68F3]">
                    Potential.
                  </span>
                </h2>

                <p className="mt-5 max-w-xl leading-7 text-[#85838A]">
                  Discover different training disciplines designed
                  to help you move, improve and challenge yourself.
                </p>

              </div>

              <Link
                href="/programs"
                className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider transition-colors hover:text-[#8D68F3]"
              >
                View All Programs
                <ArrowUpRight size={18} />
              </Link>

            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

              {trainingCategories.map((category) => {
                const Icon = category.icon;

                return (
                  <div
                    key={category.number}
                    className="group rounded-2xl border border-[#E8E7E4] p-7 transition-all duration-500 hover:-translate-y-2 hover:border-[#FEE847] hover:bg-[#F7F6F2]"
                  >

                    <div className="flex items-center justify-between">

                      <span className="text-sm font-bold text-[#85838A]">
                        {category.number}
                      </span>

                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FEE847] transition-all duration-300 group-hover:rotate-6 group-hover:bg-[#8D68F3] group-hover:text-white">
                        <Icon size={23} />
                      </div>

                    </div>

                    <h3 className="mt-9 text-xl font-black uppercase">
                      {category.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-[#85838A]">
                      {category.description}
                    </p>

                  </div>
                );
              })}

            </div>

          </div>

        </section>

        {/* WHY CHOOSE US */}
        <section className="px-6 py-24 md:px-12 md:py-32 lg:px-20">

          <div className="mx-auto max-w-7xl">

            <div className="mx-auto mb-16 max-w-2xl text-center">

              <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#8D68F3]">
                Why Trainers World
              </span>

              <h2 className="mt-5 text-4xl font-black uppercase sm:text-5xl">
                A Better Way
                <span className="block text-[#8D68F3]">
                  To Stay Active.
                </span>
              </h2>

              <p className="mt-6 leading-8 text-[#85838A]">
                Explore different ways to train, stay active and work
                towards your personal fitness goals.
              </p>

            </div>

            <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-4">

              {features.map((feature) => {
                const Icon = feature.icon;

                return (
                  <div
                    key={feature.number}
                    className="group text-center"
                  >

                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#FEE847] transition-all duration-300 group-hover:rotate-6 group-hover:bg-[#8D68F3] group-hover:text-white">
                      <Icon size={28} />
                    </div>

                    <span className="mt-6 block text-xs font-bold tracking-[0.2em] text-[#8D68F3]">
                      {feature.number}
                    </span>

                    <h3 className="mt-3 text-lg font-black uppercase">
                      {feature.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-[#85838A]">
                      {feature.description}
                    </p>

                  </div>
                );
              })}

            </div>

          </div>

        </section>

        {/* TRAINING ENVIRONMENT */}
        <section className="relative bg-[#17151A] px-6 py-24 text-white md:px-12 md:py-32 lg:px-20">

          <div
            className="absolute inset-0 bg-cover bg-center opacity-20"
            style={{
              backgroundImage:
                "url('/images/training_env_background.jpg')",
            }}
          />

          <div className="absolute inset-0 bg-[#17151A]/75" />

          <div className="relative z-10 mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">

            <div>

              <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#FEE847]">
                Training Environment
              </span>

              <h2 className="mt-5 text-4xl font-black uppercase leading-tight sm:text-5xl">
                Find Your
                <span className="block text-[#FEE847]">
                  Strength.
                </span>
                Build Your Journey.
              </h2>

              <p className="mt-7 max-w-xl leading-8 text-white/65">
                Every training journey begins with a decision to take
                action. Explore fitness and sports activities that
                challenge you, motivate you and keep you moving forward.
              </p>

              <Link
                href="/sports"
                className="group mt-9 inline-flex items-center gap-3 rounded-full bg-[#FEE847] px-7 py-4 text-sm font-bold text-[#17151A] transition-all duration-300 hover:bg-white"
              >
                Explore Sports

                <MoveUpRight
                  size={18}
                  className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                />
              </Link>

            </div>

            <div className="grid grid-cols-2 gap-4">

              <div className="relative h-56 overflow-hidden rounded-2xl md:h-72">

                <Image
                  src="/images/training_env_image1.jpg"
                  alt="Fitness and physical activity"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 hover:scale-110"
                />

              </div>

              <div className="relative mt-10 h-56 overflow-hidden rounded-2xl md:h-72">

                <Image
                  src="/images/training_env_image2.jpg"
                  alt="Sports training activity"
                  fill
                  sizes="(max-width: 1024px) 50vw, 25vw"
                  className="object-cover transition-transform duration-700 hover:scale-110"
                />

              </div>

            </div>

          </div>

        </section>

        {/* FINAL CTA */}
        <section className="bg-[#FEE847] px-6 py-24 md:px-12 md:py-28 lg:px-20">

          <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-10 md:flex-row md:items-center">

            <div className="max-w-2xl">

              <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#17151A]/60">
                Your Journey Starts Here
              </span>

              <h2 className="mt-5 text-4xl font-black uppercase leading-tight sm:text-5xl md:text-6xl">
                Ready To Move
                <span className="block">
                  Beyond Limits?
                </span>
              </h2>

              <p className="mt-5 max-w-xl leading-7 text-[#17151A]/70">
                Take the first step towards an active lifestyle.
                Explore our training programs and find the right
                starting point for your journey.
              </p>

            </div>

            <Link
              href="/contact"
              className="group inline-flex shrink-0 items-center gap-4 rounded-full bg-[#17151A] px-8 py-5 text-sm font-bold uppercase tracking-wider text-white transition-all duration-300 hover:bg-[#8D68F3]"
            >
              Start Your Journey

              <ArrowUpRight
                size={20}
                className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
              />
            </Link>

          </div>

        </section>

      </main>

      <Footer />
    </>
  );
}

export default AboutPage;
