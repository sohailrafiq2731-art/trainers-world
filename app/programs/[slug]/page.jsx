
import Link from "next/link";
import Image from "next/image";

import Navbar from "../../components/common/Navbar";
import Footer from "../../components/common/Footer";

import {
  ArrowUpRight,
  Dumbbell,
  Flame,
  Zap,
  Activity,
  HeartPulse,
  Footprints,
  Trophy,
  Target,
  Users,
  Monitor,
  Home,
  MapPin,
  UserRound,
  ShieldCheck,
  MoveUpRight,
  Sparkles,
  Timer,
  Accessibility,
  Swords,
} from "lucide-react";

// ALL TRAINING PROGRAMS
const programs = [
  {
    number: "01",
    title: "Body Fitness Training",
    category: "Fitness",
    description:
      "Develop overall physical fitness through structured exercises designed to improve strength, movement and general conditioning.",
    icon: Dumbbell,
    slug: "body-fitness-training",
  },
  {
    number: "02",
    title: "Weight Loss & Fat Burning",
    category: "Fitness",
    description:
      "Focus on active movement, cardiovascular exercises and consistent physical activity to support your fitness goals.",
    icon: Flame,
    slug: "weight-loss-fat-burning",
  },
  {
    number: "03",
    title: "TRX & Skipping Rope",
    category: "Functional Training",
    description:
      "Explore suspension-based exercises and skipping activities to develop coordination, endurance and body control.",
    icon: Activity,
    slug: "trx-skipping-rope",
  },
  {
    number: "04",
    title: "Resistance Training",
    category: "Fitness",
    description:
      "Improve muscular strength and physical conditioning through resistance-based training activities.",
    icon: Zap,
    slug: "resistance-training",
  },
  {
    number: "05",
    title: "Strength & Conditioning",
    category: "Performance",
    description:
      "Work on strength, endurance, coordination and overall physical performance through structured activities.",
    icon: ShieldCheck,
    slug: "strength-conditioning",
  },
  {
    number: "06",
    title: "Flexibility & Mobility",
    category: "Movement",
    description:
      "Improve flexibility, range of motion and movement quality through dedicated mobility activities.",
    icon: Accessibility,
    slug: "flexibility-mobility",
  },
  {
    number: "07",
    title: "Aerobics & Zumba",
    category: "Group Fitness",
    description:
      "Enjoy energetic movement-based activities that combine rhythm, coordination and cardiovascular exercise.",
    icon: HeartPulse,
    slug: "aerobics-zumba",
  },
  {
    number: "08",
    title: "Gymnastics",
    category: "Sports",
    description:
      "Explore balance, coordination, body control and movement skills through gymnastics-based activities.",
    icon: Sparkles,
    slug: "gymnastics",
  },
  {
    number: "09",
    title: "Athletics",
    category: "Sports",
    description:
      "Develop running, speed, agility and physical endurance through athletics-focused training.",
    icon: Footprints,
    slug: "athletics",
  },
  {
    number: "10",
    title: "Taekwondo",
    category: "Martial Arts",
    description:
      "Explore martial arts through movement, discipline, coordination and fundamental Taekwondo skills.",
    icon: Swords,
    slug: "taekwondo",
  },
  {
    number: "11",
    title: "Boxing & Kickboxing",
    category: "Combat Sports",
    description:
      "Develop coordination, movement, stamina and technique through boxing and kickboxing activities.",
    icon: Trophy,
    slug: "boxing-kickboxing",
  },
];

// TRAINING MODES
const trainingModes = [
  {
    number: "01",
    title: "On-Campus Training",
    description:
      "Explore training opportunities through an on-campus learning and activity environment.",
    icon: MapPin,
  },
  {
    number: "02",
    title: "Home-Based Training",
    description:
      "Discover training options designed around your home environment and personal routine.",
    icon: Home,
  },
  {
    number: "03",
    title: "Online Training",
    description:
      "Explore remote training guidance through online learning and communication.",
    icon: Monitor,
  },
  {
    number: "04",
    title: "Personal Training",
    description:
      "Explore individual training options based on personal needs and fitness objectives.",
    icon: UserRound,
  },
];

// FITNESS GOALS
const fitnessGoals = [
  {
    title: "Lose Fat",
    description: "Work towards your weight management goals.",
    icon: Flame,
  },
  {
    title: "Build Strength",
    description: "Develop physical strength and conditioning.",
    icon: Dumbbell,
  },
  {
    title: "Improve Mobility",
    description: "Work on flexibility and better movement.",
    icon: Accessibility,
  },
  {
    title: "Build Endurance",
    description: "Improve stamina through regular activity.",
    icon: Activity,
  },
  {
    title: "Develop Sports Skills",
    description: "Explore sports techniques and coordination.",
    icon: Trophy,
  },
  {
    title: "Become More Active",
    description: "Make movement a part of your daily routine.",
    icon: HeartPulse,
  },
];

function ProgramsPage() {
  return (
    <>
      <Navbar />

      <main className="overflow-hidden bg-[#F7F6F2] text-[#17151A]">

        {/* HERO SECTION */}
        <section className="relative flex min-h-[650px] items-center bg-[#17151A] px-6 py-28 text-white md:min-h-[750px] md:px-12 lg:px-20">

          <div className="absolute inset-0">

            <Image
              src="/images/programs_hero.jpg"
              alt="Fitness and sports training"
              fill
              priority
              sizes="100vw"
              className="object-cover opacity-40"
            />

          </div>

          <div className="absolute inset-0 bg-gradient-to-r from-[#17151A] via-[#17151A]/85 to-[#17151A]/30" />

          <div className="relative z-10 mx-auto w-full max-w-7xl">

            <div className="max-w-4xl">

              <span className="mb-6 inline-flex items-center gap-3 text-xs font-bold uppercase tracking-[0.3em] text-[#FEE847] md:text-sm">
                <span className="h-[2px] w-8 bg-[#FEE847]" />
                Our Training Programs
              </span>

              <h1 className="text-5xl font-black uppercase leading-[1.05] tracking-tight sm:text-6xl md:text-7xl lg:text-8xl">
                Train Beyond
                <span className="block text-[#FEE847]">
                  Limits.
                </span>
                Discover Your Potential.
              </h1>

              <p className="mt-8 max-w-xl text-base leading-8 text-white/75 md:text-lg">
                Explore fitness, sports and specialized training
                activities designed to help you move better,
                develop skills and work towards your personal goals.
              </p>

              <div className="mt-10 flex flex-wrap gap-4">

                <Link
                  href="#all-programs"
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
                  Get In Touch
                </Link>

              </div>

            </div>

          </div>

          <div className="absolute bottom-10 right-10 hidden text-xs font-semibold uppercase tracking-[0.3em] text-white/50 md:block">
            Fitness · Sports · Performance
          </div>

        </section>

        {/* INTRODUCTION */}
        <section className="px-6 py-24 md:px-12 md:py-28 lg:px-20">

          <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2">

            <div>

              <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#8D68F3]">
                Find Your Direction
              </span>

              <h2 className="mt-5 text-4xl font-black uppercase leading-tight sm:text-5xl">
                One Platform.
                <span className="block text-[#8D68F3]">
                  Multiple Ways To Grow.
                </span>
              </h2>

            </div>

            <div>

              <p className="leading-8 text-[#85838A]">
                Every individual has different interests, abilities
                and fitness goals. That is why Trainers World brings
                together a variety of training disciplines and
                physical activities.
              </p>

              <p className="mt-5 leading-8 text-[#85838A]">
                Whether you want to improve your physical fitness,
                explore sports or develop new skills, discover
                different ways to challenge yourself.
              </p>

            </div>

          </div>

        </section>

        {/* ALL TRAINING PROGRAMS */}
        <section
          id="all-programs"
          className="bg-white px-6 py-24 md:px-12 md:py-32 lg:px-20"
        >

          <div className="mx-auto max-w-7xl">

            <div className="mb-16 flex flex-col justify-between gap-6 md:flex-row md:items-end">

              <div>

                <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#8D68F3]">
                  Explore Our Programs
                </span>

                <h2 className="mt-5 text-4xl font-black uppercase sm:text-5xl">
                  Choose Your
                  <span className="block text-[#8D68F3]">
                    Training Path.
                  </span>
                </h2>

                <p className="mt-5 max-w-xl leading-7 text-[#85838A]">
                  Discover our range of fitness, sports and
                  specialized physical training programs.
                </p>

              </div>

              <span className="text-sm font-bold uppercase tracking-wider text-[#85838A]">
                11 Training Programs
              </span>

            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

              {programs.map((program) => {
                const Icon = program.icon;

                return (
                  <Link
                    key={program.number}
                    href={`/programs/${program.slug}`}
                    className="group relative flex min-h-[310px] flex-col overflow-hidden rounded-2xl border border-[#E8E7E4] bg-[#F7F6F2] p-7 transition-all duration-500 hover:-translate-y-2 hover:border-[#FEE847] hover:shadow-xl md:p-8"
                  >

                    <div className="flex items-center justify-between">

                      <span className="text-sm font-bold tracking-wider text-[#85838A]">
                        {program.number}
                      </span>

                      <span className="rounded-full bg-white px-4 py-2 text-[10px] font-bold uppercase tracking-wider text-[#8D68F3]">
                        {program.category}
                      </span>

                    </div>

                    <div className="mt-9 flex h-14 w-14 items-center justify-center rounded-xl bg-[#FEE847] transition-all duration-300 group-hover:rotate-6 group-hover:bg-[#8D68F3] group-hover:text-white">
                      <Icon size={26} />
                    </div>

                    <h3 className="mt-7 text-xl font-black uppercase leading-snug">
                      {program.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-[#85838A]">
                      {program.description}
                    </p>

                    <div className="mt-auto flex items-center justify-between pt-7">

                      <span className="text-xs font-bold uppercase tracking-wider">
                        Explore Program
                      </span>

                      <div className="flex h-10 w-10 items-center justify-center rounded-full border border-[#E8E7E4] transition-all duration-300 group-hover:border-[#FEE847] group-hover:bg-[#FEE847]">
                        <ArrowUpRight
                          size={18}
                          className="transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1"
                        />
                      </div>

                    </div>

                  </Link>
                );
              })}

            </div>

          </div>

        </section>

        {/* TRAINING MODES */}
        <section className="bg-[#17151A] px-6 py-24 text-white md:px-12 md:py-32 lg:px-20">

          <div className="mx-auto max-w-7xl">

            <div className="mx-auto mb-16 max-w-2xl text-center">

              <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#FEE847]">
                How You Can Train
              </span>

              <h2 className="mt-5 text-4xl font-black uppercase sm:text-5xl">
                Training That
                <span className="block text-[#FEE847]">
                  Fits Your Life.
                </span>
              </h2>

              <p className="mt-6 leading-8 text-white/60">
                Explore different training modes and discover
                an approach that suits your routine and needs.
              </p>

            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

              {trainingModes.map((mode) => {
                const Icon = mode.icon;

                return (
                  <div
                    key={mode.number}
                    className="group rounded-2xl border border-white/10 bg-white/[0.04] p-7 transition-all duration-500 hover:-translate-y-2 hover:border-[#FEE847]/60 hover:bg-white/[0.08]"
                  >

                    <div className="flex items-center justify-between">

                      <span className="text-sm font-bold text-white/40">
                        {mode.number}
                      </span>

                      <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FEE847] text-[#17151A] transition-all duration-300 group-hover:bg-[#8D68F3] group-hover:text-white">
                        <Icon size={23} />
                      </div>

                    </div>

                    <h3 className="mt-9 text-xl font-black uppercase">
                      {mode.title}
                    </h3>

                    <p className="mt-4 text-sm leading-7 text-white/55">
                      {mode.description}
                    </p>

                  </div>
                );
              })}

            </div>

          </div>

        </section>

        {/* FITNESS GOALS */}
        <section className="px-6 py-24 md:px-12 md:py-32 lg:px-20">

          <div className="mx-auto max-w-7xl">

            <div className="mb-16 max-w-2xl">

              <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#8D68F3]">
                Your Goals Matter
              </span>

              <h2 className="mt-5 text-4xl font-black uppercase sm:text-5xl">
                What Do You
                <span className="block text-[#8D68F3]">
                  Want To Achieve?
                </span>
              </h2>

              <p className="mt-6 leading-8 text-[#85838A]">
                Everyone starts somewhere. Identify what matters
                to you and explore training activities that align
                with your personal development goals.
              </p>

            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">

              {fitnessGoals.map((goal, index) => {
                const Icon = goal.icon;

                return (
                  <div
                    key={goal.title}
                    className="group flex items-start gap-5 rounded-2xl border border-[#E8E7E4] bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-[#FEE847]"
                  >

                    <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#FEE847] transition-all duration-300 group-hover:bg-[#8D68F3] group-hover:text-white">
                      <Icon size={23} />
                    </div>

                    <div>

                      <span className="text-xs font-bold tracking-wider text-[#8D68F3]">
                        0{index + 1}
                      </span>

                      <h3 className="mt-2 text-lg font-black uppercase">
                        {goal.title}
                      </h3>

                      <p className="mt-3 text-sm leading-7 text-[#85838A]">
                        {goal.description}
                      </p>

                    </div>

                  </div>
                );
              })}

            </div>

          </div>

        </section>

        {/* PERFORMANCE BANNER */}
        <section className="relative flex min-h-[480px] items-center bg-[#17151A] px-6 py-24 text-white md:px-12 lg:px-20">

          <div className="absolute inset-0">

            <Image
              src="/images/programs_training.jpg"
              alt="Athletes participating in sports training"
              fill
              sizes="100vw"
              className="object-cover opacity-35"
            />

          </div>

          <div className="absolute inset-0 bg-gradient-to-r from-[#17151A] via-[#17151A]/75 to-transparent" />

          <div className="relative z-10 mx-auto w-full max-w-7xl">

            <div className="max-w-2xl">

              <span className="text-sm font-bold uppercase tracking-[0.25em] text-[#FEE847]">
                More Than A Workout
              </span>

              <h2 className="mt-5 text-4xl font-black uppercase leading-tight sm:text-5xl md:text-6xl">
                Build Strength.
                <span className="block text-[#FEE847]">
                  Develop Skills.
                </span>
                Keep Moving.
              </h2>

              <p className="mt-7 max-w-xl leading-8 text-white/70">
                Physical development is a journey of learning,
                movement and continuous improvement. Find your
                direction and take the next step.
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
                Ready To Find
                <span className="block">
                  Your Training Path?
                </span>
              </h2>

              <p className="mt-5 max-w-xl leading-7 text-[#17151A]/70">
                Explore your options, discover new activities
                and take the first step towards an active lifestyle.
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

export default ProgramsPage;
