
"use client";

import React from "react";

const VIDEO_PATH = "/videos/background.mp4";

const sections = [
  {
    number: "01",
    title: "About Me",
    paragraphs: [
      "Lilith is more than a name or a nickname to me. I never consciously chose it as an identity. Somehow, it found its way into my life and stayed with me, almost as if it had always belonged there.",
      "Since childhood, I have felt an inexplicable connection to this name. I did not understand it at the time, but the feeling never disappeared. Eventually, I stopped asking why I was drawn to it and began to understand what it represented to me.",
      "I prefer to keep my real name private. Lilith is the name through which I express a part of myself: my personality, aesthetic, interests, energy and perception of the world.",
      "I am Algerian, with Turkish ancestry, currently living in Algeria. But nationality, age and background are only the outer layers of a person. What interests me most is everything that lies beneath them."
    ]
  },
  {
    number: "02",
    title: "My Journey",
    paragraphs: [
      "At the heart of my journey is the search for union with my Higher Self. This does not mean becoming perfect or escaping the human experience. It means understanding every part of myself, including the parts I once rejected, feared, misunderstood or tried to conceal.",
      "My journey revolves around finding balance between the opposing forces within me: light and darkness, Yin and Yang, soul and matter, heart and mind, intuition and reason, strength and vulnerability, creation and destruction, acceptance and transformation.",
      "I do not believe that one side must eliminate the other. Wisdom lies in understanding both and recognising their place within the whole. Light alone cannot reveal everything, nor can darkness. It is through understanding their relationship that I move towards inner integration."
    ]
  },
  {
    number: "03",
    title: "My Message & Mission",
    paragraphs: [
      "My message revolves around awareness, self-discovery and liberation from unconscious programming. I am interested in examining the beliefs, conditioning, inherited ideas and patterns that shape the way people perceive themselves and the world.",
      "I believe that genuine transformation requires more than repeating spiritual terminology or adopting an identity associated with awakening. It requires questioning what we have accepted without examination, recognising our shadows and taking responsibility for our own development.",
      "My mission is not to think for others, impose beliefs or offer ready-made answers. It is to encourage deeper observation, reveal what often remains hidden beneath the surface and create space for people to question what they have been conditioned to accept.",
      "I am interested in the process of becoming conscious, not in creating another system of beliefs for people to follow. Freedom begins when we learn to examine even the ideas we once considered unquestionable."
    ]
  },
  {
    number: "04",
    title: "Spiritual Exploration",
    paragraphs: [
      "My interest in spirituality goes beyond labels and terminology. I am drawn to exploring intuition, inner perception, symbolism, energetic concepts and the different ways people experience their relationship with themselves and the world around them.",
      "I approach these subjects through personal reflection, observation and exploration. I do not consider every feeling or unusual experience proof of a supernatural ability, and I believe discernment is just as important as openness.",
      "For me, spirituality should deepen self-awareness rather than disconnect us from reality. I remain curious about what I experience, what I can understand and what still requires questioning."
    ]
  },
  {
    number: "05",
    title: "Shadow Work",
    paragraphs: [
      "My spiritual path is deeply connected to shadow work: exploring the parts of ourselves we avoid acknowledging. Our fears, wounds, contradictions, suppressed emotions, insecurities and unconscious patterns can quietly influence the way we think, feel, choose and behave.",
      "My perspective is not about romanticising darkness. It is about becoming conscious of it. What we refuse to confront does not necessarily disappear. It may continue shaping our decisions and reactions from beneath the surface.",
      "There were moments when I felt as though everything within me had burned to the ground. Yet I returned, not as the person I had been. I carried the ashes of my former self and began building something different from what remained.",
      "That is what rebirth means to me: not erasing the past or pretending the fire never happened, but understanding what it left behind, recognising what survived, and choosing what to build next."
    ]
  },
  {
    number: "06",
    title: "My Philosophy",
    paragraphs: [
      "Two philosophies deeply resonate with my understanding of transformation: alchemy and Stoicism. I see alchemy as a metaphor for transformation, taking what seems broken, painful or ordinary and extracting deeper meaning and understanding from it.",
      "Stoicism reminds me of discipline, self-mastery, inner sovereignty and the importance of distinguishing between what I can and cannot control.",
      "My philosophy is built around balance rather than extremes: transforming without losing myself, accepting without surrendering, feeling without being consumed, and rebuilding without denying my past."
    ]
  }
];

const interests = [
  "Psychology", "Philosophy", "Spirituality", "Neuroscience",
  "Technology", "Artificial Intelligence", "Robotics",
  "Cybersecurity", "Astronomy", "Physics", "Mythology",
  "Symbolism", "Literature", "Human Behaviour",
  "Programming", "Space Exploration"
];

const animals = [
  {
    name: "The Snake",
    meaning: "Transformation",
    description: "Transformation, renewal and the shedding of old identities."
  },
  {
    name: "The Owl",
    meaning: "Observation",
    description: "Wisdom, observation and the ability to perceive what others overlook."
  },
  {
    name: "The Raven",
    meaning: "Mystery",
    description: "Mystery, intelligence and the unknown."
  },
  {
    name: "The Black Jaguar",
    meaning: "Silent Strength",
    description: "Independence, silent strength and power."
  },
  {
    name: "The Eagle",
    meaning: "Freedom",
    description: "Perspective, freedom, vision and the ability to see beyond the obvious."
  }
];

const astrology = [
  ["☉", "Taurus Sun"],
  ["☽", "Libra Moon"],
  ["ASC", "Leo Rising"],
  ["♀", "Gemini Venus"],
  ["☿", "Aries Mercury"],
  ["♂", "Scorpio Mars"],
  ["⚸", "Scorpio Lilith"]
];

const languages = [
  { name: "Arabic", status: "Fluent" },
  { name: "English", status: "Fluent" },
  { name: "French", status: "Intermediate" },
  { name: "Japanese", status: "Learning" },
  { name: "German", status: "Learning" },
  { name: "Italian", status: "Learning" }
];

export default function WhoIsLilithPage() {
  return (
    <main className="relative min-h-screen bg-[#020611] text-[#DCE5F5] overflow-hidden">

      {/* VIDEO BACKGROUND */}
      <div className="fixed inset-0 z-0 overflow-hidden">
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          className="absolute inset-0 w-full h-full object-cover"
          aria-hidden="true"
        >
          <source src={VIDEO_PATH} type="video/mp4" />
          Your browser does not support background video.
        </video>

        <div className="absolute inset-0 bg-[#020611]/65" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#020611]/50 via-transparent to-[#020611]" />
      </div>

      {/* ATMOSPHERE */}
      <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
        <div className="absolute top-[10%] left-[5%] w-72 h-72 rounded-full bg-blue-900/10 blur-[120px]" />
        <div className="absolute top-[45%] right-[0%] w-96 h-96 rounded-full bg-indigo-900/10 blur-[140px]" />
        <div className="absolute bottom-[5%] left-[20%] w-80 h-80 rounded-full bg-blue-800/10 blur-[130px]" />
      </div>

      {/* HERO */}
      <header className="relative z-10 min-h-screen flex flex-col items-center justify-center text-center px-6 py-24">

        <p className="text-[#9BB9E8] text-sm md:text-base tracking-[0.6em] mb-8 animate-fade">
          · · ─ ·☽◯☾· ─ · ·
        </p>

        <h1
          className="text-6xl sm:text-7xl md:text-9xl lg:text-[10rem] text-white tracking-wide leading-none"
          style={{
            fontFamily: "'UnifrakturMaguntia', 'Old English Text MT', fantasy",
            textShadow: "0 0 25px rgba(90,140,255,.4), 0 0 75px rgba(40,80,180,.3)"
          }}
        >
          LILITH
        </h1>

        <div className="flex items-center justify-between w-full max-w-[340px] mt-10 text-[#B7C9E8]">
          <span className="font-serif italic text-xl md:text-2xl tracking-[0.15em]">
            Vampy
          </span>
          <span className="text-[#7398D0] text-lg">·</span>
          <span className="text-[#7398D0] text-lg">·</span>
          <span className="font-serif italic text-xl md:text-2xl tracking-[0.15em]">
            Siren
          </span>
        </div>

        <div className="mt-20 text-[#8FA6CB] animate-bounce">
          <span className="text-2xl">↓</span>
          <p className="text-[9px] tracking-[0.3em] mt-2">ENTER MY WORLD</p>
        </div>
      </header>

      {/* MAIN CONTENT */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 md:px-12 pb-32">

        {sections.map((section) => (
          <section
            key={section.number}
            className="py-16 md:py-24 border-t border-[#A9C3EB]/20"
          >
            <p className="text-[#789BCF] text-xs tracking-[0.4em] mb-4">
              {section.number} / LILITH'S UNIVERSE
            </p>

            <h2 className="font-serif text-3xl md:text-5xl text-white mb-10 tracking-wide">
              {section.title}
            </h2>

            <div className="space-y-6 max-w-4xl">
              {section.paragraphs.map((paragraph, index) => (
                <p
                  key={index}
                  className="text-[#D0D9E9]/85 text-base md:text-lg leading-[2] font-light"
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </section>
        ))}

        {/* LILITH CONNECTION */}
        <section className="py-20 border-t border-[#A9C3EB]/20 text-center">
          <p className="text-[#789BCF] text-xs tracking-[0.4em] mb-5">
            07 / THE CONNECTION
          </p>

          <h2 className="font-serif text-3xl md:text-5xl text-white mb-10">
            The Reincarnation of Lilith
          </h2>

          <div className="max-w-3xl mx-auto space-y-6 text-[#D0D9E9]/85 leading-[2] text-base md:text-lg font-light">
            <p>
              I have always felt a connection to Lilith that goes beyond
              admiration or symbolism. I sometimes understand this connection
              as a sense of reincarnation, as though her essence is something
              I recognise within myself rather than something I simply
              discovered through mythology.
            </p>

            <p>
              Whether understood spiritually, symbolically or through
              personal experience, Lilith represents a part of my identity
              that I cannot easily explain. She is woven into the way I
              perceive myself, my independence, my shadow and my relationship
              with the world.
            </p>
          </div>
        </section>

        {/* EDUCATION */}
        <section className="py-16 md:py-24 border-t border-[#A9C3EB]/20">
          <p className="text-[#789BCF] text-xs tracking-[0.4em] mb-4">
            08 / KNOWLEDGE
          </p>

          <h2 className="font-serif text-3xl md:text-5xl text-white mb-10">
            Education & Qualifications
          </h2>

          <div className="grid md:grid-cols-2 gap-5">
            <article className="border border-[#A9C3EB]/20 bg-[#050C1B]/60 backdrop-blur-md rounded-lg p-7">
              <p className="text-[#91ACD8] text-xs tracking-[0.25em] mb-3">
                FORMAL EDUCATION
              </p>

              <h3 className="text-white text-xl font-serif mb-4">
                Academic Background
              </h3>

              <ul className="space-y-4 text-[#D0D9E9]/80 leading-relaxed">
                <li>Baccalaureate in Technical Mathematics, specialising in Civil Engineering.</li>
                <li>Master's degree in English Linguistics.</li>
              </ul>
            </article>

            <article className="border border-[#A9C3EB]/20 bg-[#050C1B]/60 backdrop-blur-md rounded-lg p-7">
              <p className="text-[#91ACD8] text-xs tracking-[0.25em] mb-3">
                INDEPENDENT STUDY
              </p>

              <h3 className="text-white text-xl font-serif mb-4">
                Areas of Exploration
              </h3>

              <p className="text-[#D0D9E9]/80 leading-relaxed">
                Psychology, including abnormal psychology and dark psychology,
                web development, technology, programming and cybersecurity.
              </p>
            </article>

            <article className="md:col-span-2 border border-[#A9C3EB]/20 bg-[#050C1B]/60 backdrop-blur-md rounded-lg p-7">
              <p className="text-[#91ACD8] text-xs tracking-[0.25em] mb-3">
                CERTIFICATES & TRAINING
              </p>

              <h3 className="text-white text-xl font-serif mb-5">
                Additional Qualifications
              </h3>

              <ul className="space-y-4 text-[#D0D9E9]/80 leading-relaxed">
                <li>
                  <strong className="text-white">Taster Chakra Healing Practitioner</strong>
                  <br />
                  International Association of Therapists.
                </li>

                <li>
                  <strong className="text-white">Psychoanalytic and Jungian training</strong>
                  <br />
                  British psychotherapy training certificate.
                </li>

                <li>
                  <strong className="text-white">Professional training</strong>
                  <br />
                  Training through an internationally operating education and training provider.
                </li>
              </ul>

              <p className="text-[#8FA6CB] text-xs mt-6 leading-relaxed">
                Certificates and training are listed as educational qualifications;
                they do not by themselves imply clinical licensure.
              </p>
            </article>
          </div>

          <div className="mt-12">
            <h3 className="font-serif text-2xl text-white mb-5">
              My Future in Technology
            </h3>

            <p className="text-[#D0D9E9]/85 leading-[2] text-lg">
              I am currently expanding my knowledge of programming and
              cybersecurity, with a long-term ambition of becoming a Robotics
              & Autonomous Systems Engineer specialising in Extreme Environment
              Exploration.
            </p>

            <p className="text-[#D0D9E9]/85 leading-[2] text-lg mt-5">
              I want to contribute to the development of autonomous robotic
              systems capable of exploring environments that are difficult,
              dangerous or inaccessible to humans, including extreme
              environments on Earth and, eventually, beyond it.
            </p>
          </div>
        </section>

        {/* WORK */}
        <section className="py-16 md:py-24 border-t border-[#A9C3EB]/20">
          <p className="text-[#789BCF] text-xs tracking-[0.4em] mb-4">
            09 / PROFESSION
          </p>

          <h2 className="font-serif text-3xl md:text-5xl text-white mb-10">
            My Work
          </h2>

          <div className="space-y-6 text-[#D0D9E9]/85 text-lg leading-[2]">
            <p>
              Teaching has been one of the most consistent parts of my life.
              I work as an English teacher and university instructor,
              alongside private education and freelance work. I have almost
              four years of teaching experience across different educational
              sectors.
            </p>

            <p>
              Teaching allows me to combine language, communication,
              creativity and an understanding of people. At the same time,
              I continue developing my future in technology, programming,
              cybersecurity and robotics.
            </p>

            <div className="border border-[#A9C3EB]/20 bg-[#050C1B]/60 p-7 rounded-lg">
              <p className="text-[#91ACD8] text-xs tracking-[0.3em] mb-3">
                CURRENTLY DEVELOPING
              </p>

              <h3 className="font-serif text-2xl text-white">
                An Upcoming Project
              </h3>

              <p className="text-[#D0D9E9]/70 mt-3">
                A new project is currently in development. More details will
                be announced soon.
              </p>
            </div>
          </div>
        </section>

        {/* INTERESTS */}
        <section className="py-16 md:py-24 border-t border-[#A9C3EB]/20">
          <p className="text-[#789BCF] text-xs tracking-[0.4em] mb-4">
            10 / CURIOSITY
          </p>

          <h2 className="font-serif text-3xl md:text-5xl text-white mb-8">
            My Interests
          </h2>

          <div className="space-y-5 text-[#D0D9E9]/85 text-lg leading-[2]">
            <p>
              I have never been able to confine my curiosity to a single
              category. What connects my interests is not one particular
              subject, but a desire to understand what lies beneath the obvious.
            </p>

            <p>
              I am particularly fascinated by the intersection of seemingly
              unrelated disciplines, and by the possibilities that emerge
              when different fields of knowledge meet.
            </p>
          </div>

          <div className="flex flex-wrap gap-3 mt-10">
            {interests.map((interest) => (
              <span
                key={interest}
                className="border border-[#A9C3EB]/25 bg-[#050C1B]/60 rounded-full px-4 py-2 text-xs tracking-wider text-[#C1D0E8] hover:border-[#8CAFE8] hover:bg-[#152748]/60 transition-all duration-300"
              >
                {interest}
              </span>
            ))}
          </div>
        </section>

        {/* AESTHETIC */}
        <section className="py-16 md:py-24 border-t border-[#A9C3EB]/20">
          <p className="text-[#789BCF] text-xs tracking-[0.4em] mb-4">
            11 / VISUAL IDENTITY
          </p>

          <h2 className="font-serif text-3xl md:text-5xl text-white mb-10">
            My Aesthetic
          </h2>

          <div className="space-y-6 text-[#D0D9E9]/85 text-lg leading-[2]">
            <p>
              My aesthetic is alternative, but it refuses to remain within
              a single category. I move between Nu-Goth, Traditional Goth,
              Gothic and, occasionally, Boho.
            </p>

            <p>
              I am drawn to black, deep blue, cosmic darkness, eclipses,
              the moon, vintage elements, gothic architecture, sirens,
              vampires, snakes, shadows and ancient symbolism.
            </p>

            <p>
              I appreciate darkness when it feels elegant, mysterious
              and meaningful rather than exaggerated. To me, darkness is
              not inherently negative. Sometimes it is simply where the
              hidden becomes visible.
            </p>
          </div>
        </section>

        {/* SPIRIT ANIMALS */}
        <section className="py-16 md:py-24 border-t border-[#A9C3EB]/20">
          <p className="text-[#789BCF] text-xs tracking-[0.4em] mb-4">
            12 / PERSONAL SYMBOLISM
          </p>

          <h2 className="font-serif text-3xl md:text-5xl text-white mb-8">
            Spirit Animals
          </h2>

          <p className="text-[#D0D9E9]/85 leading-[2] text-lg mb-10">
            I see these animals as personal symbols and archetypes, each
            representing qualities and themes that resonate with my journey.
          </p>

          <div className="grid sm:grid-cols-2 gap-5">
            {animals.map((animal) => (
              <article
                key={animal.name}
                className="border border-[#A9C3EB]/20 bg-[#050C1B]/65 backdrop-blur-md rounded-lg p-7 hover:border-[#8CAFE8]/60 transition-all duration-500"
              >
                <p className="text-[#91ACD8] text-xs tracking-[0.3em] uppercase mb-2">
                  {animal.meaning}
                </p>

                <h3 className="font-serif text-2xl text-white mb-3">
                  {animal.name}
                </h3>

                <p className="text-[#D0D9E9]/75 leading-relaxed">
                  {animal.description}
                </p>
              </article>
            ))}
          </div>
        </section>

        {/* ASTROLOGY */}
        <section className="py-16 md:py-24 border-t border-[#A9C3EB]/20">
          <p className="text-[#789BCF] text-xs tracking-[0.4em] mb-4">
            13 / COSMIC BLUEPRINT
          </p>

          <h2 className="font-serif text-3xl md:text-5xl text-white mb-8">
            My Zodiac
          </h2>

          <p className="text-[#D0D9E9]/85 text-lg leading-[2] mb-10">
            I enjoy exploring astrology as a symbolic language for
            understanding personality, tendencies, inner contrasts and
            different dimensions of human experience. I approach it as
            a framework for reflection rather than a fixed definition
            of who I am.
          </p>

          <div className="max-w-xl mx-auto border border-[#A9C3EB]/20 rounded-lg overflow-hidden bg-[#050C1B]/70 backdrop-blur-md">
            {astrology.map(([symbol, placement]) => (
              <div
                key={placement}
                className="flex items-center justify-between px-7 py-5 border-b last:border-0 border-[#A9C3EB]/10"
              >
                <span className="text-[#9BB9E8] text-2xl">{symbol}</span>
                <span className="font-serif text-lg text-white">{placement}</span>
              </div>
            ))}
          </div>
        </section>

        {/* LANGUAGES */}
        <section className="py-16 md:py-24 border-t border-[#A9C3EB]/20">
          <p className="text-[#789BCF] text-xs tracking-[0.4em] mb-4">
            14 / COMMUNICATION
          </p>

          <h2 className="font-serif text-3xl md:text-5xl text-white mb-8">
            Languages
          </h2>

          <p className="text-[#D0D9E9]/85 text-lg leading-[2] mb-10">
            Languages fascinate me because every language carries its own
            worldview, rhythm and way of expressing reality. Learning
            a language is also an opportunity to explore another way of thinking.
          </p>

          <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-4">
            {languages.map((language) => (
              <div
                key={language.name}
                className="border border-[#A9C3EB]/20 bg-[#050C1B]/60 p-5 rounded-lg"
              >
                <h3 className="font-serif text-xl text-white">
                  {language.name}
                </h3>

                <p className="text-[#91ACD8] text-xs tracking-[0.2em] mt-2">
                  {language.status}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* CHARACTERS */}
        <section className="py-16 md:py-24 border-t border-[#A9C3EB]/20">
          <p className="text-[#789BCF] text-xs tracking-[0.4em] mb-4">
            15 / FICTION & INSPIRATION
          </p>

          <h2 className="font-serif text-3xl md:text-5xl text-white mb-10">
            Characters That Resonate With Me
          </h2>

          <div className="space-y-6 text-[#D0D9E9]/85 text-lg leading-[2]">
            <p>
              Some fictional characters fascinate me because of their
              symbolism, complexity and presence. Makima and Esdeath are
              characters whose fictional archetypes I find compelling.
              Effy Stonem and Hannibal Lecter also represent the
              psychologically complex and darker characters I enjoy exploring.
            </p>

            <p>
              As for celebrity aesthetics and presence, Megan Fox is someone
              whose appearance and energy I find particularly captivating.
              And yes, she is my celebrity crush.
            </p>

            <p className="text-[#91ACD8] italic">
              These are fictional and aesthetic references that resonate
              with me; they do not mean I consider myself identical to
              these characters.
            </p>
          </div>
        </section>

        {/* PERSONAL SIDE */}
        <section className="py-16 md:py-24 border-t border-[#A9C3EB]/20">
          <p className="text-[#789BCF] text-xs tracking-[0.4em] mb-4">
            16 / BEYOND THE AESTHETIC
          </p>

          <h2 className="font-serif text-3xl md:text-5xl text-white mb-10">
            My Personal Side
          </h2>

          <div className="space-y-6 text-[#D0D9E9]/85 text-lg leading-[2]">
            <p>
              I identify as aroace: aromantic and asexual. I also have
              personal experiences with avoidant patterns that have
              influenced parts of my journey involving emotional boundaries,
              relationships, self-understanding and healing.
            </p>

            <p>
              However, I refuse to reduce myself to a diagnosis, a label
              or a difficult chapter of my life. My struggles are part
              of my story, but they are not the entirety of who I am.
            </p>
          </div>
        </section>

        {/* FUTURE */}
        <section className="py-16 md:py-24 border-t border-[#A9C3EB]/20">
          <p className="text-[#789BCF] text-xs tracking-[0.4em] mb-4">
            17 / WHAT COMES NEXT
          </p>

          <h2 className="font-serif text-3xl md:text-5xl text-white mb-10">
            My Future
          </h2>

          <div className="space-y-6 text-[#D0D9E9]/85 text-lg leading-[2]">
            <p>
              Everything eventually comes back to one thing: creation.
              I do not want my journey to end with simply understanding
              myself. I want to create, learn, build, explore, teach,
              write, design, experiment and connect seemingly unrelated worlds.
            </p>

            <p>
              I want to bring together the human and the technological,
              psychology and philosophy, mystery and science, the Earth
              and the cosmos. My path may evolve, but the direction remains
              the same: to become more conscious, capable and useful,
              and eventually create something that exists beyond me and
              contributes something meaningful to humanity.
            </p>
          </div>
        </section>

        {/* WHY LILITH */}
        <section className="py-24 md:py-32 border-t border-[#A9C3EB]/20 text-center">
          <p className="text-[#789BCF] text-xs tracking-[0.4em] mb-6">
            THE FINAL CHAPTER
          </p>

          <h2 className="font-serif text-4xl md:text-6xl text-white mb-12">
            Why Lilith?
          </h2>

          <div className="max-w-3xl mx-auto space-y-7 text-[#D0D9E9]/85 text-base md:text-lg leading-[2]">
            <p>
              Because Lilith is more than an aesthetic. She represents
              a journey: from fragmentation towards integration, from
              fear towards understanding, from wounds towards healing,
              from unconscious patterns towards awareness, from destruction
              towards reconstruction, and from darkness towards the wisdom
              hidden within it.
            </p>

            <p>
              Perhaps most importantly, she represents the transition
              from searching outside myself for answers to learning
              how to return to myself.
            </p>

            <p>
              I have been many versions of myself. Some I loved.
              Some I outgrew. Some I had to leave behind. Some broke me.
              Some saved me. And some are still waiting to be discovered.
            </p>

            <p>
              My journey is not about choosing light over darkness or
              darkness over light. It is about learning to hold both.
              Not heart against mind, but heart alongside mind.
              Not destroying the shadow, but meeting it.
              Not becoming someone else, but becoming more fully myself.
            </p>
          </div>

          <p className="text-[#9BB9E8] text-sm tracking-[0.45em] mt-16">
            · · ─ ·☽◯☾· ─ · ·
          </p>

          <p
            className="text-4xl md:text-6xl text-white mt-8"
            style={{
              fontFamily: "'UnifrakturMaguntia', 'Old English Text MT', fantasy"
            }}
          >
            LILITH
          </p>

          <p className="text-[#91ACD8] text-xs tracking-[0.4em] mt-6">
            THE END IS ANOTHER BEGINNING
          </p>
        </section>
      </div>

      {/* TYPOGRAPHY & ANIMATIONS */}
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=UnifrakturMaguntia&display=swap');

        html {
          scroll-behavior: smooth;
        }

        body {
          background: #020611;
        }

        @keyframes fadeIn {
          from {
            opacity: 0;
            transform: translateY(15px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade {
          animation: fadeIn 2s ease-out both;
        }

        ::selection {
          background: rgba(80, 130, 220, 0.4);
          color: white;
        }
      `}</style>
    </main>
  );
}
