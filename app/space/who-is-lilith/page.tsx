
'use client'

import { useState } from 'react'
import Link from 'next/link'

type Animal = {
  label: string
  name: string
  title: string
  description: string
}

type Zodiac = {
  placement: string
  sign: string
  symbol: string
}

type Character = {
  name: string
  description: string
}

type PersonalItem = {
  label: string
  value: string
  description: string
}

type Card = {
  id: string
  number: string
  title: string
  category: string
  content: string[]
  type?: string
  tags?: string[]
  animals?: Animal[]
  zodiac?: Zodiac[]
  languages?: {
    current: { language: string; level: string }[]
    learning: { language: string }[]
  }
  mbti?: {
    type: string
    title: string
    description: string
  }
  characters?: Character[]
  celebrity?: {
    name: string
    description: string
  }
  personal?: PersonalItem[]
}

type ContentSet = {
  back: string
  title: string
  subtitle: string
  langToggle: string
  introLabel: string
  introText: string
  archiveLabel: string
  filesLabel: string
  footerText: string
  modalFooter: string
  close: string
  currentLanguages: string
  learningLanguages: string
  personalityLabel: string
  celebrityLabel: string
  cards: Card[]
}

const CONTENT: Record<'en' | 'ar', ContentSet> = {
  en: {
    back: '← BACK TO ECLIPSE',
    title: 'LILITH',
    subtitle: 'VAMPY  ·　　　　　 ·  SIREN',
    langToggle: 'العربية',
    introLabel: 'GETTING TO KNOW LILITH',
    introText:
      'An introduction to the person behind the name — my journey, interests, identity, curiosities, and the things that make me who I am.',
    archiveLabel: 'PERSONAL ARCHIVE',
    filesLabel: 'FILES',
    footerText: 'WRITE IT. FEEL IT. RELEASE IT. RETURN TO YOURSELF.',
    modalFooter: "LILITH'S PERSONAL ARCHIVE",
    close: 'CLOSE FILE',
    currentLanguages: 'LANGUAGES I SPEAK',
    learningLanguages: 'LANGUAGES I AM LEARNING',
    personalityLabel: 'PERSONALITY TYPE',
    celebrityLabel: 'CELEBRITY CRUSH',

    cards: [
      {
        id: 'getting-to-know',
        number: '01',
        title: 'GETTING TO KNOW LILITH',
        category: 'THE NAME',
        content: [
          'There is a lot behind the name Lilith.',
          'Lilith is my chosen name, but to me, it represents much more than a nickname. It embodies a part of my personality, my aesthetic, my energy, and the way I perceive the world. In some way, the name has been calling to me since childhood, long before I fully understood why I felt so drawn to it.',
          'I experience this connection as something deeply personal, almost as though the name reflects an ancient part of myself. It represents the qualities I have always felt connected to: independence, curiosity, mystery, transformation, femininity, introspection, and the courage to question what lies beneath the surface.',
          'I keep my birth name private because I believe that not everything meaningful about a person needs to be publicly revealed.',
          'And then there is Eclipse.',
          'The name carries a symbolic meaning inspired by a Japanese legend about the Sun and the Moon, two celestial beings who loved one another but existed at different times and could never meet. In the story, an eclipse becomes the moment when they finally encounter one another.',
          'To me, this image represents connection beyond ordinary circumstances, the meeting of opposites, and the beauty of two different worlds briefly becoming one. It also resonates with my personal understanding of the twin flame journey.'
        ]
      },
      {
        id: 'about',
        number: '02',
        title: 'A LITTLE ABOUT ME',
        category: 'IDENTITY',
        content: [
          'I am in my late twenties.',
          'I am Algerian, currently living in Algeria, with Turkish ancestry.',
          'I tend to be a private person. I value independence, personal space, and the freedom to decide which parts of my life I share with the world.',
          'I am someone who is constantly learning, questioning, creating, and rebuilding myself.',
          'I have never been particularly interested in living only on the surface of things.',
          'I want to understand why.',
          'Why people behave the way they do. Why we become who we become. Why certain symbols appear throughout history. Why we dream. Why cultures develop differently. Why humans fear certain things. Why we are drawn to beauty, darkness, mystery, and the unknown.',
          'I am fascinated by the layers underneath ordinary life, and I rarely stop at the first explanation.'
        ]
      },
      {
        id: 'journey',
        number: '03',
        title: 'MY INNER JOURNEY',
        category: 'TRANSFORMATION',
        content: [
          'My journey is centred around self-discovery, inner integration, and the relationship between the different aspects of existence.',
          'I am interested in the process of becoming whole: recognising the parts of ourselves we reject, understanding our contradictions, and learning to coexist with what we once considered incompatible.',
          'For me, inner union is not about becoming perfect, escaping reality, or eliminating every difficult emotion. It is about bringing different aspects of the self into greater awareness and balance.',
          'Light and darkness. The conscious and the unconscious. The heart and the mind. Intuition and reason. Strength and vulnerability. Creation and destruction.',
          'I am drawn to the space between these opposites, where transformation becomes possible.',
          'I believe that understanding ourselves requires honesty, reflection, and the willingness to face what we would normally prefer not to see.',
          'This is an ongoing journey. I am still learning, integrating, and becoming.'
        ]
      },
      {
        id: 'education',
        number: '04',
        title: 'EDUCATION & KNOWLEDGE',
        category: 'KNOWLEDGE',
        content: [
          'My academic background is quite diverse.',
          'I obtained my Baccalaureate in Technical Mathematics, specialising in Civil Engineering.',
          'I then pursued a Master’s degree in English Linguistics.',
          'Alongside my formal education, I have independently explored subjects that interest me deeply, including psychology, abnormal psychology, forensic psychology, psychoanalytic perspectives, Jungian concepts, human behaviour, and what is often referred to as dark psychology.',
          'I also have a background in web development and continue to expand my knowledge of programming, cybersecurity, robotics, artificial intelligence, and autonomous systems.',
          'I believe learning should extend far beyond academic qualifications. A degree can be an important foundation, but curiosity should never stop there.',
          'I am interested in moving between different fields of knowledge and discovering the connections that exist between them.'
        ]
      },
      {
        id: 'career',
        number: '05',
        title: 'WHAT I DO & WHERE I AM GOING',
        category: 'CAREER & FUTURE',
        content: [
          'I work as an English instructor across university and private educational settings, alongside independent work.',
          'I have almost four years of teaching experience across different educational sectors.',
          'Teaching is an important part of my professional life. I enjoy language, communication, knowledge, and helping people understand new ideas.',
          'However, I am also pursuing a different long-term ambition: becoming a Robotics & Autonomous Systems Engineer specialising in Extreme Environment Exploration.',
          'I am fascinated by the possibility of developing autonomous robotic systems capable of exploring places that are dangerous, inaccessible, or impossible for humans to reach easily.',
          'My curiosity extends from the deepest oceans to the vastness of space.',
          'I want to explore the unknown through technology, engineering, and scientific discovery.'
        ]
      },
      {
        id: 'certificates',
        number: '06',
        title: 'TRAINING & CERTIFICATES',
        category: 'PROFESSIONAL DEVELOPMENT',
        content: [
          'Alongside my academic qualifications and professional experience, I have pursued additional training in areas that reflect my personal interests.',
          'I hold a Chakra Healing Practitioner certificate issued through the International Association of Therapists. The exact certificate title should be understood according to the wording on the original document.',
          'I have also undertaken training related to psychoanalytic and Jungian concepts, as well as additional professional training through an internationally operating education and training provider.',
          'I see additional training as an opportunity to explore new perspectives and expand my knowledge. I distinguish between academic degrees, professional experience, and individual training certificates.'
        ]
      },
      {
        id: 'mind',
        number: '07',
        title: 'THE THINGS THAT LIVE IN MY MIND',
        category: 'CURIOSITY',
        content: [
          'My interests are probably one of the hardest things to summarise because they extend in so many directions.',
          'I am interested in shadow work, psychology, abnormal psychology, forensic psychology, human behaviour, neuroscience, philosophy, emotional intelligence, body language, astrology, spirituality, mythology, ancient civilisations, Ancient Greek culture, Japanese culture, ancient symbols, symbolism, astronomy, space, lunar phases, parallel universe theories, dreams, lucid dreaming, mystery, horror, true crime, crime documentaries, gothic aesthetics, dark academia, cosmic and vintage aesthetics, storytelling, art, music, hidden meanings in films, cultures, languages, technology, artificial intelligence, meditation, energy concepts, tarot, self-development, fitness, healthy living, and animals.',
          'And perhaps most importantly, I love understanding things that make people pause and ask questions.'
        ]
      },
      {
        id: 'aesthetic',
        number: '08',
        title: 'MY AESTHETIC',
        category: 'VISUAL LANGUAGE',
        type: 'tags',
        tags: [
          'ALTERNATIVE',
          'GOTHIC',
          'NU-GOTH',
          'TRADITIONAL GOTH',
          'BOHO',
          'DARK ACADEMIA',
          'COSMIC',
          'VINTAGE',
          'VAMPIRE',
          'SIREN',
          'ECLIPSE',
          'MIDNIGHT BLUE',
          'BLACK',
          'SILVER',
          'MOONLIGHT',
          'MYSTERY'
        ],
        content: [
          'My aesthetic is alternative and gothic, but I do not enjoy being restricted to a single category.',
          'Sometimes I lean towards Nu-Goth, sometimes Traditional Goth, sometimes Boho, and sometimes something darker, more cosmic, vintage, or mysterious.',
          'I love the combination of darkness, elegance, mystery, femininity, and cosmic symbolism.',
          'I am drawn to black, deep blue, silver, eclipses, snakes, ravens, old symbols, moonlight, rainy weather, gothic architecture, vintage imagery, mysterious places, and landscapes that feel as though they exist somewhere between reality and a dream.',
          'For me, darkness is not automatically something negative. It can also represent depth, mystery, introspection, and the unknown.'
        ]
      },
      {
        id: 'animals',
        number: '09',
        title: 'MY SPIRIT ANIMALS',
        category: 'SYMBOLISM',
        type: 'animals',
        animals: [
          {
            label: 'PRIMARY SPIRIT ANIMAL',
            name: 'SNAKE',
            title: 'Transformation • Rebirth • Hidden Wisdom',
            description: 'The snake represents transformation, renewal, and hidden wisdom. Like a snake shedding its skin, I see myself as someone who evolves, leaves old versions of herself behind, and continues searching for deeper truths. It reflects my connection to self-discovery, shadow work, and personal transformation.'
          },
          {
            label: 'GUIDE ANIMAL',
            name: 'OWL',
            title: 'Intuition • Insight • Observation',
            description: 'The owl represents intuition, insight, observation, and the ability to notice what others might overlook. It symbolises my desire to understand what exists beneath the obvious.'
          },
          {
            label: 'SHADOW ANIMAL',
            name: 'RAVEN',
            title: 'Mystery • The Unconscious • Transformation',
            description: 'The raven represents mystery, the unconscious, transformation, and wisdom found in darkness. It reflects my willingness to explore difficult emotions, uncomfortable questions, and the parts of life that people sometimes avoid.'
          },
          {
            label: 'PROTECTIVE ANIMAL',
            name: 'BLACK JAGUAR',
            title: 'Strength • Protection • Instinct',
            description: 'The black jaguar represents strength, protection, courage, instinct, and silent power. It reminds me to stand in my own power and trust myself when moving through uncertainty.'
          },
          {
            label: 'HIGHER PERSPECTIVE ANIMAL',
            name: 'EAGLE',
            title: 'Freedom • Vision • Perspective',
            description: 'The eagle represents freedom, independence, vision, and the ability to see the bigger picture. It reflects my desire to rise above limitations and understand life from a wider perspective.'
          }
        ],
        content: [
          'These animals are symbolic representations of qualities and themes that resonate with different parts of me.'
        ]
      },
      {
        id: 'zodiac',
        number: '10',
        title: 'MY COSMIC BLUEPRINT',
        category: 'ASTROLOGY',
        type: 'zodiac',
        zodiac: [
          { placement: 'RISING', sign: 'LEO', symbol: '♌' },
          { placement: 'SUN', sign: 'TAURUS', symbol: '♉' },
          { placement: 'MOON', sign: 'LIBRA', symbol: '♎' },
          { placement: 'VENUS', sign: 'GEMINI', symbol: '♊' },
          { placement: 'MERCURY', sign: 'ARIES', symbol: '♈' },
          { placement: 'MARS', sign: 'SCORPIO', symbol: '♏' },
          { placement: 'LILITH', sign: 'SCORPIO', symbol: '⚸' }
        ],
        content: [
          'My astrological placements are Leo Rising, Taurus Sun, Libra Moon, Gemini Venus, Aries Mercury, Scorpio Mars, and Scorpio Lilith.',
          'Astrology is one of the symbolic systems I enjoy exploring. I find it fascinating as a language of archetypes, symbolism, personality, and self-reflection.'
        ]
      },
      {
        id: 'personality',
        number: '11',
        title: 'MY PERSONALITY',
        category: 'MBTI',
        type: 'mbti',
        mbti: {
          type: 'INTJ-T',
          title: 'THE ARCHITECT',
          description: 'I naturally gravitate towards strategy, independence, observation, analysis, long-term thinking, and understanding the systems behind things.'
        },
        content: [
          'I enjoy figuring things out for myself.',
          'I tend to question things rather than simply accepting them, and I value depth over superficiality.',
          'I do not see MBTI as a complete definition of who I am. I see it as one framework that describes certain tendencies in the way I think, process information, and approach the world.'
        ]
      },
      {
        id: 'languages',
        number: '12',
        title: 'LANGUAGES',
        category: 'CULTURE & COMMUNICATION',
        type: 'languages',
        languages: {
          current: [
            { language: 'ARABIC', level: 'SPOKEN' },
            { language: 'ENGLISH', level: 'SPOKEN' },
            { language: 'FRENCH', level: 'INTERMEDIATE' }
          ],
          learning: [
            { language: 'JAPANESE' },
            { language: 'GERMAN' },
            { language: 'ITALIAN' }
          ]
        },
        content: [
          'Languages fascinate me because learning a language is not simply learning vocabulary.',
          'It is stepping into another culture, another way of thinking, and sometimes another version of yourself.',
          'I enjoy discovering how language shapes identity, expression, and the way people understand the world.'
        ]
      },
      {
        id: 'hobbies',
        number: '13',
        title: 'WHAT I DO FOR FUN',
        category: 'OFF THE RECORD',
        content: [
          'I have far too many hobbies to have just one.',
          'I love reading, writing, cooking — which genuinely calms me — fitness, yoga, crochet, although I am still a beginner, learning random things, watching crime documentaries, exploring mythology, studying psychology, listening to music, storytelling, and exploring films and their hidden meanings.',
          'I am the kind of person who can spend hours going down an unexpected research rabbit hole simply because one question led to another.'
        ]
      },
      {
        id: 'characters',
        number: '14',
        title: 'CHARACTERS THAT REPRESENT DIFFERENT SIDES OF ME',
        category: 'FICTIONAL ARCHETYPES',
        type: 'characters',
        characters: [
          {
            name: 'MAKIMA',
            description: 'Represents aspects of the powerful, controlled, intimidating feminine archetype that fascinates me.'
          },
          {
            name: 'ESDEATH',
            description: 'Represents another expression of the commanding, composed, and powerful feminine archetype that I find psychologically fascinating.'
          },
          {
            name: 'EFFY STONEM',
            description: 'Represents complexity, emotional contradiction, mystery, vulnerability, and detachment.'
          },
          {
            name: 'HANNIBAL',
            description: 'Represents my fascination with intelligence, psychology, aesthetics, symbolism, philosophy, and the darker sides of human nature.'
          }
        ],
        content: [
          'These characters do not define me literally. I simply find different fragments of their fictional archetypes fascinating.'
        ]
      },
      {
        id: 'energy',
        number: '15',
        title: 'THE ENERGY I AM DRAWN TO',
        category: 'ATTRACTION & AESTHETICS',
        type: 'celebrity',
        celebrity: {
          name: 'MEGAN FOX',
          description: 'If I had to describe the kind of beauty and energy I am naturally drawn towards, Megan Fox would probably be the closest celebrity reference. She is also my celebrity crush, so there is that.'
        },
        content: []
      },
      {
        id: 'personal',
        number: '16',
        title: 'A MORE PRIVATE PART OF ME',
        category: 'PERSONAL',
        type: 'personal',
        personal: [
          {
            label: 'ORIENTATION',
            value: 'AROACE',
            description: 'I identify as aromantic and asexual.'
          },
          {
            label: 'ATTRACTION',
            value: 'SAPIOSEXUAL',
            description: 'I am particularly drawn to intelligence, depth of thought, and meaningful intellectual connection.'
          },
          {
            label: 'WORLDVIEW',
            value: 'ANTINATALIST',
            description: 'I identify with antinatalism, a philosophical position concerning the ethical implications of bringing new life into existence.'
          },
          {
            label: 'PHILOSOPHY',
            value: 'ALCHEMY • STOICISM',
            description: 'Alchemy and Stoicism influence the way I think about transformation, discipline, suffering, meaning, self-mastery, and becoming.'
          },
          {
            label: 'PERSONAL EXPERIENCE',
            value: 'AVOIDANT PATTERNS',
            description: 'I have experienced avoidant patterns that have influenced the way I understand boundaries, vulnerability, relationships, identity, and self-awareness.'
          }
        ],
        content: [
          'I identify as aromantic and asexual — aroace.',
          'I also identify with sapiosexuality, particularly in the sense that intelligence, depth of thought, and meaningful intellectual connection strongly influence the kind of attraction I experience.',
          'Antinatalism is part of my philosophical worldview, alongside my interest in alchemy and Stoicism.',
          'I have also experienced avoidant patterns. They are part of my personal story, but I do not want them to become the definition of who I am.',
          'These things are parts of my story, not the entirety of my identity.'
        ]
      },
      {
        id: 'why',
        number: '17',
        title: 'WHY LILITH?',
        category: 'THE CORE',
        content: [
          'Perhaps the easiest way to explain everything above is this:',
          'I have always been drawn to the things that exist between opposites.',
          'Light and darkness. Science and mystery. Logic and intuition. Beauty and horror. The physical and the symbolic. The known and the unknown.',
          'I do not want to choose only one side.',
          'I want to explore the space between them.',
          'Lilith represents that journey to me: independence, curiosity, transformation, depth, and the courage to question what lies beneath the surface.',
          'It is also a symbol of my personal connection to the parts of myself I once struggled to understand.',
          'Not perfection. Not darkness for the sake of darkness. But the freedom to explore every part of existence without denying the complexity of being human.',
          'I am still becoming.',
          'Still learning.',
          'Still shedding old skins.',
          'Still asking questions.',
          'Still building the person I want to become.',
          'I am Lilith — and I am still discovering what that means.'
        ]
      }
    ]
  },

  ar: {
    back: 'العودة إلى الكسوف',
    title: 'ليليث',
    subtitle: 'مصاصة دماء  ·　　　　　 ·  حورية',
    langToggle: 'English',
    introLabel: 'التعرّف إلى ليليث',
    introText: 'مقدمة عن الإنسانة التي تقف خلف الاسم: رحلتي، واهتماماتي، وهويتي، وفضولي، والأشياء التي تشكّل جزءًا مني.',
    archiveLabel: 'الأرشيف الشخصي',
    filesLabel: 'ملفات',
    footerText: 'اكتبها. اشعر بها. تحرّر منها. ثم عُد إلى ذاتك.',
    modalFooter: 'الأرشيف الشخصي لليليث',
    close: 'إغلاق الملف',
    currentLanguages: 'اللغات التي أتحدثها',
    learningLanguages: 'اللغات التي أتعلمها',
    personalityLabel: 'نمط الشخصية',
    celebrityLabel: 'إعجاب بمشهورة',

    cards: [
      {
        id: 'getting-to-know',
        number: '٠١',
        title: 'التعرّف إلى ليليث',
        category: 'الاسم',
        content: [
          'هناك الكثير مما يقف خلف اسم ليليث.',
          'ليليث هو الاسم الذي اخترته لنفسي، لكنه بالنسبة إليّ يتجاوز كونه مجرد اسم مستعار. إنه يجسّد جانبًا من شخصيتي، وجمالي، وطاقة حضوري، والطريقة التي أنظر بها إلى العالم. وبشكل ما، ظل هذا الاسم يناديني منذ طفولتي، قبل وقت طويل من أن أفهم تمامًا سبب انجذابي إليه.',
          'أعيش هذا الارتباط بوصفه تجربة شخصية عميقة، وكأن الاسم يعكس جزءًا قديمًا في داخلي. إنه يرمز إلى صفات لطالما شعرت بالقرب منها: الاستقلال، والفضول، والغموض، والتحوّل، والأنوثة، والتأمل في الذات، والشجاعة اللازمة للتساؤل عمّا يكمن تحت السطح.',
          'أفضّل الاحتفاظ باسمي الحقيقي لنفسي، لأنني أؤمن بأن ليس كل ما يحمل معنى في حياة الإنسان يجب أن يكون مكشوفًا للجميع.',
          'ثم يأتي اسم Eclipse — الكسوف.',
          'يحمل هذا الاسم معنى رمزيًا مستوحى من أسطورة يابانية عن الشمس والقمر، اللذين أحبا بعضهما، لكنهما كانا يوجدان في أوقات مختلفة، فلم يتمكنا من اللقاء. ووفقًا للحكاية، أصبح الكسوف اللحظة التي يلتقيان فيها أخيرًا.',
          'تمثل لي هذه الصورة فكرة الاتصال الذي يتجاوز الظروف المعتادة، والتقاء الأضداد، وجمال اتحاد عالمين مختلفين ولو للحظات. كما أنها تتقاطع مع فهمي الشخصي لرحلة توأم الشعلة.'
        ]
      },
      {
        id: 'about',
        number: '٠٢',
        title: 'قليل عني',
        category: 'الهوية',
        content: [
          'أنا في أواخر العشرينيات من عمري.',
          'أنا جزائرية، أعيش حاليًا في الجزائر، ولديّ أصول تركية.',
          'أميل إلى الخصوصية، وأقدّر الاستقلال والمساحة الشخصية وحرية اختيار الجوانب التي أشاركها مع العالم.',
          'أنا إنسانة لا تتوقف عن التعلم، والتساؤل، والإبداع، وإعادة بناء ذاتها.',
          'لم أكن يومًا مهتمة بالعيش على سطح الأشياء فقط.',
          'أريد أن أفهم: لماذا؟',
          'لماذا يتصرف الناس بالطريقة التي يتصرفون بها؟ لماذا نصبح ما نصبح عليه؟ لماذا تتكرر رموز معينة عبر التاريخ؟ لماذا نحلم؟ لماذا تتطور الثقافات بطرق مختلفة؟ لماذا يخاف البشر من أشياء بعينها؟ ولماذا ننجذب إلى الجمال والظلام والغموض والمجهول؟',
          'تأسرني الطبقات الخفية التي تكمن تحت الحياة اليومية، ونادرًا ما أكتفي بالتفسير الأول.'
        ]
      },
      {
        id: 'journey',
        number: '٠٣',
        title: 'رحلتي الداخلية',
        category: 'التحوّل',
        content: [
          'تتمحور رحلتي حول اكتشاف الذات، والتكامل الداخلي، والعلاقة بين الجوانب المختلفة للوجود.',
          'أهتم بعملية الوصول إلى حالة أكثر تكاملًا مع الذات: الاعتراف بالأجزاء التي نرفضها في أنفسنا، وفهم تناقضاتنا، وتعلّم التعايش مع الجوانب التي كنا نظن أنها لا يمكن أن تجتمع.',
          'الاتحاد الداخلي بالنسبة إليّ لا يعني بلوغ الكمال، أو الهروب من الواقع، أو إلغاء المشاعر الصعبة. بل يعني إدخال الجوانب المختلفة للذات في مساحة أوسع من الوعي والتوازن.',
          'النور والظلام. الوعي واللاوعي. القلب والعقل. الحدس والمنطق. القوة والهشاشة. الخلق والهدم.',
          'يجذبني المجال الواقع بين هذه الأضداد، حيث يصبح التحوّل ممكنًا.',
          'أؤمن بأن فهم الذات يحتاج إلى الصدق والتأمل والاستعداد لمواجهة ما نفضّل عادةً ألّا نراه.',
          'إنها رحلة مستمرة؛ ما زلت أتعلم، وأتكامل، وأتشكّل.'
        ]
      },
      {
        id: 'education',
        number: '٠٤',
        title: 'التعليم والمعرفة',
        category: 'المعرفة',
        content: [
          'خلفيتي الأكاديمية متنوعة إلى حد كبير.',
          'حصلت على شهادة البكالوريا في الرياضيات التقنية، تخصص الهندسة المدنية.',
          'ثم تابعت دراستي للحصول على درجة الماجستير في اللسانيات الإنجليزية.',
          'وإلى جانب تعليمي الأكاديمي، استكشفت بصورة مستقلة مجالات تثير اهتمامي، من بينها علم النفس، وعلم النفس غير السوي، وعلم النفس الجنائي، والمنظورات التحليلية النفسية، والمفاهيم اليونغية، والسلوك البشري، وما يُعرف عادةً بعلم النفس المظلم.',
          'كما أمتلك خلفية في تطوير الويب، وأعمل على توسيع معرفتي بالبرمجة، والأمن السيبراني، والروبوتات، والذكاء الاصطناعي، والأنظمة المستقلة.',
          'أؤمن بأن التعلم يتجاوز حدود الشهادات الأكاديمية. فالشهادة قد تكون أساسًا مهمًا، لكن الفضول لا ينبغي أن يتوقف عندها.',
          'أحب الانتقال بين مجالات معرفية مختلفة واكتشاف الروابط التي تجمع بينها.'
        ]
      },
      {
        id: 'career',
        number: '٠٥',
        title: 'عملي والاتجاه الذي أسعى إليه',
        category: 'المهنة والمستقبل',
        content: [
          'أعمل مدرّسة للغة الإنجليزية في الجامعة وفي مؤسسات تعليمية خاصة، إلى جانب عملي المستقل.',
          'لديّ ما يقارب أربع سنوات من الخبرة في التدريس ضمن قطاعات تعليمية مختلفة.',
          'التدريس جزء مهم من حياتي المهنية؛ فأنا أحب اللغة والتواصل والمعرفة ومساعدة الآخرين على فهم أفكار جديدة.',
          'لكنني أسعى أيضًا إلى تحقيق طموح مهني طويل المدى: أن أصبح مهندسة في الروبوتات والأنظمة المستقلة، متخصصة في استكشاف البيئات القصوى.',
          'تثير اهتمامي إمكانية تطوير أنظمة روبوتية مستقلة قادرة على استكشاف أماكن خطرة أو يصعب الوصول إليها، أو لا يستطيع الإنسان بلوغها بسهولة.',
          'يمتد فضولي من أعماق المحيطات إلى اتساع الفضاء.',
          'أريد استكشاف المجهول من خلال التكنولوجيا والهندسة والاكتشاف العلمي.'
        ]
      },
      {
        id: 'certificates',
        number: '٠٦',
        title: 'التدريبات والشهادات',
        category: 'التطوير المهني',
        content: [
          'إلى جانب مؤهلاتي الأكاديمية وخبرتي المهنية، تابعت تدريبات إضافية في مجالات تعكس اهتماماتي الشخصية.',
          'أحمل شهادة Chakra Healing Practitioner صادرة من خلال International Association of Therapists، مع ضرورة اعتماد المسمى الدقيق كما ورد في الشهادة الأصلية.',
          'كما تابعت تدريبًا مرتبطًا بالمفاهيم التحليلية النفسية واليونغية، إلى جانب تدريبات مهنية إضافية لدى جهة تعليمية وتدريبية تعمل على المستوى الدولي.',
          'أرى في التدريبات الإضافية فرصة لاستكشاف وجهات نظر جديدة وتوسيع المعرفة. وأحرص على التمييز بين الشهادات الجامعية، والخبرة المهنية، وشهادات التدريب المستقلة.'
        ]
      },
      {
        id: 'mind',
        number: '٠٧',
        title: 'الأشياء التي تشغل ذهني',
        category: 'الفضول',
        content: [
          'من أصعب الأمور بالنسبة إليّ تلخيص اهتماماتي، لأنها تمتد في اتجاهات كثيرة.',
          'أهتم بعمل الظل، وعلم النفس، وعلم النفس غير السوي، وعلم النفس الجنائي، والسلوك البشري، وعلم الأعصاب، والفلسفة، والذكاء العاطفي، ولغة الجسد، وعلم التنجيم، والروحانيات، والأساطير، والحضارات القديمة، والثقافة اليونانية القديمة، والثقافة اليابانية، والرموز القديمة، وعلم الرموز، وعلم الفلك، والفضاء، وأطوار القمر، ونظريات الأكوان المتوازية، والأحلام، والأحلام الواعية، والغموض، والرعب، والجرائم الحقيقية، والوثائقيات الجنائية، والجماليات القوطية، والـDark Academia، والجماليات الكونية والعتيقة، وسرد القصص، والفن، والموسيقى، والمعاني الخفية في الأفلام، والثقافات، واللغات، والتكنولوجيا، والذكاء الاصطناعي، والتأمل، ومفاهيم الطاقة، والتاروت، وتطوير الذات، واللياقة والحياة الصحية، والحيوانات.',
          'وربما الأهم من كل ذلك أنني أحب فهم الأشياء التي تجعل الإنسان يتوقف للحظة ويطرح الأسئلة.'
        ]
      },
      {
        id: 'aesthetic',
        number: '٠٨',
        title: 'جمالي البصري',
        category: 'اللغة البصرية',
        type: 'tags',
        tags: [
          'ALTERNATIVE',
          'GOTHIC',
          'NU-GOTH',
          'TRADITIONAL GOTH',
          'BOHO',
          'DARK ACADEMIA',
          'COSMIC',
          'VINTAGE',
          'VAMPIRE',
          'SIREN',
          'ECLIPSE',
          'MIDNIGHT BLUE',
          'BLACK',
          'SILVER',
          'MOONLIGHT',
          'MYSTERY'
        ],
        content: [
          'يميل جمالي البصري إلى الأسلوب البديل والقوطي، لكنني لا أحب حصر نفسي في تصنيف واحد.',
          'أميل أحيانًا إلى الـNu-Goth، وأحيانًا إلى القوطي التقليدي، وأحيانًا إلى الـBoho، وأحيانًا إلى شيء أكثر ظلمة أو كونية أو عتيقًا أو غموضًا.',
          'أحب اجتماع الظلام والأناقة والغموض والأنوثة والرمزية الكونية.',
          'أنجذب إلى الأسود، والأزرق الداكن، والفضي، والكسوفات، والثعابين، والغربان، والرموز القديمة، وضوء القمر، والطقس الماطر، والعمارة القوطية، والصور العتيقة، والأماكن الغامضة، والمشاهد الكونية، وكل ما يوحي بأنه ينتمي إلى مساحة بين الواقع والحلم.',
          'الظلام بالنسبة إليّ ليس أمرًا سلبيًا بالضرورة؛ فقد يرمز أيضًا إلى العمق والغموض والتأمل والمجهول.'
        ]
      },
      {
        id: 'animals',
        number: '٠٩',
        title: 'حيواناتي الروحية',
        category: 'الرمزية',
        type: 'animals',
        animals: [
          {
            label: 'الحيوان الروحي الأساسي',
            name: 'الثعبان',
            title: 'التحوّل • التجدد • الحكمة الخفية',
            description: 'يمثل الثعبان التحوّل والتجدد والحكمة الخفية. وكما يتخلّص الثعبان من جلده القديم، أرى نفسي إنسانة تتطور باستمرار، وتترك نسخًا قديمة من ذاتها خلفها، وتواصل البحث عن حقائق أعمق. وهو يعكس انجذابي إلى اكتشاف الذات وعمل الظل والتحوّل الشخصي.'
          },
          {
            label: 'حيوان الدليل',
            name: 'البومة',
            title: 'الحدس • البصيرة • الملاحظة',
            description: 'تمثل البومة الحدس والبصيرة ودقة الملاحظة والقدرة على رؤية ما قد يغفل عنه الآخرون. وهي ترمز إلى رغبتي في فهم ما يكمن خلف الظاهر.'
          },
          {
            label: 'حيوان الظل',
            name: 'الغراب',
            title: 'الغموض • اللاوعي • التحوّل',
            description: 'يمثل الغراب الغموض واللاوعي والتحوّل والحكمة التي يمكن العثور عليها في الظلام. وهو يعكس استعدادي لاستكشاف المشاعر الصعبة والأسئلة غير المريحة والجوانب التي يفضّل الناس أحيانًا تجنبها.'
          },
          {
            label: 'الحيوان الحامي',
            name: 'اليغور الأسود',
            title: 'القوة • الحماية • الغريزة',
            description: 'يمثل اليغور الأسود القوة والحماية والشجاعة والغريزة والقوة الصامتة. ويذكّرني بالثبات في قوتي الخاصة والثقة بنفسي عند مواجهة المجهول.'
          },
          {
            label: 'حيوان الرؤية العليا',
            name: 'النسر',
            title: 'الحرية • الرؤية • المنظور',
            description: 'يمثل النسر الحرية والاستقلال والرؤية والقدرة على رؤية الصورة الأكبر. وهو يعكس رغبتي في تجاوز القيود وفهم الحياة من منظور أوسع.'
          }
        ],
        content: [
          'تمثل هذه الحيوانات رموزًا وصفات وموضوعات أجد أنها تعبّر عن جوانب مختلفة مني.'
        ]
      },
      {
        id: 'zodiac',
        number: '١٠',
        title: 'خريطتي الكونية',
        category: 'علم التنجيم',
        type: 'zodiac',
        zodiac: [
          { placement: 'الطالع', sign: 'الأسد', symbol: '♌' },
          { placement: 'الشمس', sign: 'الثور', symbol: '♉' },
          { placement: 'القمر', sign: 'الميزان', symbol: '♎' },
          { placement: 'الزهرة', sign: 'الجوزاء', symbol: '♊' },
          { placement: 'عطارد', sign: 'الحمل', symbol: '♈' },
          { placement: 'المريخ', sign: 'العقرب', symbol: '♏' },
          { placement: 'ليليث', sign: 'العقرب', symbol: '⚸' }
        ],
        content: [
          'مواقعي الفلكية هي: الطالع في الأسد، والشمس في الثور، والقمر في الميزان، والزهرة في الجوزاء، وعطارد في الحمل، والمريخ في العقرب، وليليث في العقرب.',
          'علم التنجيم أحد الأنظمة الرمزية التي أحب استكشافها، وأجده لغة مثيرة للتأمل في النماذج الرمزية والشخصية ومعاني الذات.'
        ]
      },
      {
        id: 'personality',
        number: '١١',
        title: 'شخصيتي',
        category: 'MBTI',
        type: 'mbti',
        mbti: {
          type: 'INTJ-T',
          title: 'المهندسة المعمارية',
          description: 'أميل بطبيعتي إلى الاستراتيجية والاستقلالية والملاحظة والتحليل والتفكير بعيد المدى وفهم الأنظمة والبنى التي تقف خلف الأشياء.'
        },
        content: [
          'أستمتع بفهم الأشياء والوصول إلى استنتاجاتي بنفسي.',
          'أميل إلى التساؤل بدلًا من قبول الأشياء كما هي، وأقدّر العمق أكثر من السطحية.',
          'لا أرى MBTI تعريفًا كاملًا لهويتي، بل إطارًا يساعد على وصف بعض الميول في طريقة تفكيري ومعالجتي للمعلومات وتعاملي مع العالم.'
        ]
      },
      {
        id: 'languages',
        number: '١٢',
        title: 'اللغات',
        category: 'الثقافة والتواصل',
        type: 'languages',
        languages: {
          current: [
            { language: 'العربية', level: 'أتحدثها' },
            { language: 'الإنجليزية', level: 'أتحدثها' },
            { language: 'الفرنسية', level: 'متوسطة' }
          ],
          learning: [
            { language: 'اليابانية' },
            { language: 'الألمانية' },
            { language: 'الإيطالية' }
          ]
        },
        content: [
          'تثير اللغات اهتمامي لأن تعلم لغة جديدة لا يعني حفظ المفردات فحسب.',
          'إنه دخول إلى ثقافة أخرى وطريقة مختلفة في التفكير، وأحيانًا إلى نسخة أخرى من الذات.',
          'أحب اكتشاف الطريقة التي تشكّل بها اللغة الهوية والتعبير وفهم الإنسان للعالم.'
        ]
      },
      {
        id: 'hobbies',
        number: '١٣',
        title: 'ماذا أفعل في وقت فراغي؟',
        category: 'خارج السجل',
        content: [
          'لديّ من الهوايات ما يجعل اختزالها في هواية واحدة أمرًا صعبًا.',
          'أحب القراءة والكتابة والطبخ — فهو يبعث في نفسي الهدوء فعلًا — واللياقة البدنية واليوغا والكروشيه رغم أنني ما زلت مبتدئة فيه، وتعلم الأشياء العشوائية لمجرد الفضول، ومشاهدة وثائقيات الجرائم، واستكشاف الأساطير، ودراسة علم النفس، والاستماع إلى الموسيقى، وسرد القصص، وتحليل الأفلام وما تخفيه من معانٍ.',
          'أنا من النوع الذي يمكنه قضاء ساعات في الغوص داخل موضوع بحثي غير متوقع، لمجرد أن سؤالًا واحدًا قاده إلى سؤال آخر.'
        ]
      },
      {
        id: 'characters',
        number: '١٤',
        title: 'شخصيات تمثل جوانب مختلفة مني',
        category: 'النماذج الخيالية',
        type: 'characters',
        characters: [
          {
            name: 'MAKIMA',
            description: 'تمثل بعض جوانب النموذج الأنثوي القوي والمتحكم والمهيب الذي يثير اهتمامي.'
          },
          {
            name: 'ESDEATH',
            description: 'تمثل تعبيرًا آخر عن النموذج الأنثوي الحازم والمتزن والقوي الذي أجده مثيرًا للاهتمام من الناحية النفسية.'
          },
          {
            name: 'EFFY STONEM',
            description: 'تمثل التعقيد والتناقض العاطفي والغموض والهشاشة والانفصال.'
          },
          {
            name: 'HANNIBAL',
            description: 'يمثل افتتاني بالذكاء وعلم النفس والجماليات والرمزية والفلسفة والجوانب الأكثر ظلمة في الطبيعة البشرية.'
          }
        ],
        content: [
          'هذه الشخصيات لا تعرّفني حرفيًا، وإنما أجد جوانب مختلفة من نماذجها الخيالية مثيرة للاهتمام.'
        ]
      },
      {
        id: 'energy',
        number: '١٥',
        title: 'الطاقة التي أنجذب إليها',
        category: 'الانجذاب والجماليات',
        type: 'celebrity',
        celebrity: {
          name: 'MEGAN FOX',
          description: 'إذا أردت وصف نوع الجمال والطاقة التي أنجذب إليها بطبيعتي، فربما تكون ميغان فوكس أقرب مرجع معروف يمكن أن أستحضره. وهي أيضًا الشخصية المشهورة التي أُعجب بها، لذلك نعم، هناك ذلك أيضًا.'
        },
        content: []
      },
      {
        id: 'personal',
        number: '١٦',
        title: 'جانب أكثر خصوصية مني',
        category: 'شخصي',
        type: 'personal',
        personal: [
          {
            label: 'التوجّه',
            value: 'AROACE',
            description: 'أعرّف نفسي بأنني لا رومانسية ولا جنسية.'
          },
          {
            label: 'الانجذاب',
            value: 'SAPIOSEXUAL',
            description: 'ينجذب اهتمامي بصورة خاصة إلى الذكاء وعمق التفكير والاتصال الفكري ذي المعنى.'
          },
          {
            label: 'نظرتي إلى الإنجاب',
            value: 'اللاإنجابية',
            description: 'أتوافق مع الفلسفة اللاإنجابية، وهي موقف فلسفي يتناول الأبعاد الأخلاقية لجلب حياة جديدة إلى الوجود.'
          },
          {
            label: 'الفلسفة',
            value: 'الخيمياء • الرواقية',
            description: 'تؤثر الخيمياء والرواقية في نظرتي إلى التحوّل والانضباط والمعاناة والمعنى وإتقان الذات وعملية التكوّن.'
          },
          {
            label: 'تجربة شخصية',
            value: 'أنماط تجنّبية',
            description: 'مررت بأنماط تجنّبية أثّرت في فهمي للحدود والهشاشة والعلاقات والهوية والوعي بالذات.'
          }
        ],
        content: [
          'أعرّف نفسي بأنني لا رومانسية ولا جنسية — AROACE.',
          'كما أصف نوع الانجذاب لديّ بأنه SAPIOSEXUAL، خصوصًا بمعنى أن الذكاء وعمق التفكير والاتصال الفكري الحقيقي عوامل ذات أهمية كبيرة بالنسبة إليّ.',
          'اللاإنجابية جزء من رؤيتي الفلسفية، إلى جانب اهتمامي بالخيمياء والرواقية.',
          'مررت أيضًا بأنماط تجنّبية، وهي جزء من تجربتي الشخصية، لكنني لا أريد لها أن تتحول إلى تعريف كامل لي.',
          'هذه كلها أجزاء من قصتي، وليست قصتي بأكملها.'
        ]
      },
      {
        id: 'why',
        number: '١٧',
        title: 'لماذا ليليث؟',
        category: 'الجوهر',
        content: [
          'ربما تكون أسهل طريقة لشرح كل ما سبق هي التالية:',
          'لطالما انجذبت إلى الأشياء التي تقع بين المتناقضات.',
          'النور والظلام. العلم والغموض. المنطق والحدس. الجمال والرعب. المادي والرمزي. المعروف والمجهول.',
          'لا أريد اختيار جانب واحد فقط.',
          'أريد استكشاف المساحة الواقعة بينهما.',
          'ليليث تمثل لي هذه الرحلة: الاستقلال والفضول والتحوّل والعمق والشجاعة اللازمة للتساؤل عمّا يكمن تحت السطح.',
          'إنها أيضًا رمز لارتباطي الشخصي بالأجزاء التي حاولت يومًا فهمها والتصالح معها في داخلي.',
          'ليست الكمال، وليست الظلام لمجرد الظلام، بل حرية استكشاف جوانب الوجود دون إنكار تعقيد التجربة الإنسانية.',
          'ما زلت في طور التكوّن.',
          'ما زلت أتعلم.',
          'ما زلت أخلع جلودي القديمة.',
          'ما زلت أطرح الأسئلة.',
          'وما زلت أبني الإنسانة التي أريد أن أصبحها.',
          'أنا ليليث — وما زلت أكتشف ما الذي يعنيه ذلك.'
        ]
      }
    ]
  }
}

export default function WhoIsLilithPage() {
  const [lang, setLang] = useState<'en' | 'ar'>('en')
  const [activeCard, setActiveCard] = useState<string | null>(null)

  const t = CONTENT[lang]
  const isRTL = lang === 'ar'
  const activeCardData = t.cards.find((card) => card.id === activeCard)

  return (
    <div
      dir={isRTL ? 'rtl' : 'ltr'}
      lang={lang}
      className={`relative min-h-screen overflow-hidden bg-[#03050b] text-white ${
        isRTL ? 'font-arabic' : 'font-nav'
      }`}
    >
      <style jsx global>{`
        @import url('https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@400;700;900&family=Cormorant+Garamond:wght@400;500;600;700&family=Noto+Naskh+Arabic:wght@400;500;600;700&display=swap');

        .font-nav {
          font-family: 'Cormorant Garamond', Georgia, serif;
        }

        .font-arabic {
          font-family: 'Noto Naskh Arabic', serif;
        }

        .lilith-title {
          font-family: 'Cinzel Decorative', serif;
          letter-spacing: 0.025em;
          background: linear-gradient(
            120deg,
            #ffffff 0%,
            #a9c8e7 35%,
            #e5eaf1 60%,
            #6f91ba 100%
          );
          -webkit-background-clip: text;
          background-clip: text;
          color: transparent;
          filter: drop-shadow(0 0 28px rgba(120, 160, 210, 0.17));
        }

        .archive-row {
          background-image: linear-gradient(
            90deg,
            transparent,
            rgba(160, 190, 225, 0.055),
            transparent
          );
          background-size: 200% 100%;
          background-position: 100% 0;
          transition: background-position 0.65s ease, border-color 0.4s ease;
        }

        .archive-row:hover {
          background-position: 0 0;
        }

        .silver-line {
          background: linear-gradient(
            90deg,
            transparent,
            rgba(190, 210, 235, 0.55),
            transparent
          );
        }

        .modal-scroll {
          scrollbar-width: thin;
          scrollbar-color: rgba(180, 200, 225, 0.35) transparent;
        }

        .modal-scroll::-webkit-scrollbar {
          width: 5px;
        }

        .modal-scroll::-webkit-scrollbar-thumb {
          background: rgba(180, 200, 225, 0.3);
          border-radius: 10px;
        }

        @media (prefers-reduced-motion: reduce) {
          *,
          *::before,
          *::after {
            scroll-behavior: auto !important;
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
          }
        }
      `}</style>

      {/* VIDEO BACKGROUND */}

      <div className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-[#03050b]">
        <video
          autoPlay
          loop
          muted
          playsInline
          preload="auto"
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover opacity-40"
        >
          <source src="/lilith-bg.mp4" type="video/mp4" />
        </video>

        <div className="absolute inset-0 bg-black/55" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#03050b]/50 via-[#03050b]/30 to-[#03050b]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_50%_35%,rgba(18,48,91,0.24),transparent_65%)]" />
      </div>

      <main className="relative z-10 min-h-screen">
        {/* NAVIGATION */}

        <header className="mx-auto flex w-full max-w-7xl items-center justify-between px-5 py-6 sm:px-8 md:px-12 lg:px-16">
          <Link
            href="/"
            className="text-[10px] tracking-[0.25em] text-white/50 transition-colors duration-300 hover:text-white"
          >
            {t.back}
          </Link>

          <button
            type="button"
            aria-label={isRTL ? 'Switch to English' : 'التبديل إلى العربية'}
            onClick={() => setLang(isRTL ? 'en' : 'ar')}
            className="border border-white/20 bg-white/[0.025] px-5 py-2.5 text-[10px] tracking-[0.2em] text-white/70 backdrop-blur-sm transition-all duration-300 hover:border-[#9db9dc]/70 hover:bg-white/[0.06] hover:text-white"
          >
            {t.langToggle}
          </button>
        </header>

        {/* HERO */}

        <section className="mx-auto flex min-h-[75vh] w-full max-w-7xl items-center px-5 py-24 sm:px-8 md:px-12 lg:px-16">
          <div className="w-full max-w-5xl">
            <div className="mb-9 flex items-center gap-4">
              <span className="h-px w-12 bg-[#7898bd]/70" />
              <span className="text-[10px] tracking-[0.35em] text-white/45">
                {t.introLabel}
              </span>
            </div>

            <div className="mb-7 text-[11px] tracking-[0.32em] text-[#9bb6d5]/55">
              · · ─ ·☽◯☾· ─ · ·
            </div>

            <h1
              className={`lilith-title text-[clamp(4.7rem,16vw,13rem)] font-normal leading-[0.95] ${
                isRTL ? 'font-arabic' : ''
              }`}
            >
              {t.title}
            </h1>

            <div className="mt-9 flex flex-wrap items-center gap-5">
              <span className="h-px w-14 bg-white/35" />
              <span className="whitespace-pre-wrap text-[10px] tracking-[0.24em] text-white/65 sm:text-xs sm:tracking-[0.32em]">
                {t.subtitle}
              </span>
            </div>

            <p className="mt-12 max-w-2xl text-base font-light leading-9 text-white/55 md:text-lg md:leading-10">
              {t.introText}
            </p>

            <div className="mt-16 flex flex-wrap items-center gap-5 text-[9px] tracking-[0.28em] text-white/30">
              <span>01 — 17</span>
              <span className="h-px w-16 bg-white/20" />
              <span>{t.archiveLabel}</span>
            </div>
          </div>
        </section>

        {/* ARCHIVE */}

        <section className="mx-auto w-full max-w-7xl px-5 pb-32 sm:px-8 md:px-12 lg:px-16">
          <div className="mb-8 flex items-center justify-between border-b border-white/10 pb-5">
            <span className="text-[10px] tracking-[0.28em] text-white/40">
              {t.archiveLabel}
            </span>

            <span className="text-[9px] tracking-[0.2em] text-white/25">
              {t.cards.length.toString().padStart(2, '0')} {t.filesLabel}
            </span>
          </div>

          <div className="border-t border-white/10">
            {t.cards.map((card) => (
              <button
                type="button"
                key={card.id}
                onClick={() => setActiveCard(card.id)}
                className={`archive-row group relative flex w-full items-center border-b border-white/10 py-7 text-start transition-all duration-500 hover:border-[#8caed3]/30 sm:py-9 ${
                  isRTL ? 'text-right' : 'text-left'
                }`}
              >
                <span className="w-12 shrink-0 text-[10px] tracking-[0.15em] text-white/25 transition-colors group-hover:text-[#a6c3e3] sm:w-16">
                  {card.number}
                </span>

                <div className="min-w-0 flex-1 px-2 sm:px-4">
                  <span className="block text-[clamp(1.05rem,2.6vw,1.8rem)] font-normal tracking-[0.035em] text-white/80 transition-all duration-300 group-hover:text-white">
                    {card.title}
                  </span>

                  <span className="mt-2 block text-[9px] tracking-[0.22em] text-white/30">
                    {card.category}
                  </span>
                </div>

                <span className="px-2 text-lg font-light text-white/25 transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#a6c3e3]">
                  {isRTL ? '←' : '→'}
                </span>

                <span
                  className={`absolute bottom-0 h-px w-0 bg-[#91afd1]/70 transition-all duration-500 group-hover:w-24 ${
                    isRTL ? 'right-0' : 'left-0'
                  }`}
                />
              </button>
            ))}
          </div>
        </section>

        {/* FOOTER */}

        <footer className="mx-auto flex w-full max-w-7xl flex-col items-center justify-between gap-5 border-t border-white/10 px-5 py-10 sm:px-8 md:flex-row md:px-12 lg:px-16">
          <span className="text-[10px] tracking-[0.3em] text-white/30">
            LILITH'S ECLIPSE
          </span>

          <span className="text-center text-[9px] tracking-[0.17em] text-white/30">
            {t.footerText}
          </span>
        </footer>
      </main>

      {/* MODAL */}

      {activeCardData && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5 md:p-8"
          role="dialog"
          aria-modal="true"
          aria-labelledby="archive-modal-title"
        >
          <button
            type="button"
            aria-label="Close file"
            onClick={() => setActiveCard(null)}
            className="absolute inset-0 cursor-default bg-black/85 backdrop-blur-lg"
          />

          <div
            className={`relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden border border-white/15 bg-[#070a12]/[0.98] shadow-[0_25px_100px_rgba(0,0,0,0.7)] ${
              isRTL ? 'text-right' : 'text-left'
            }`}
          >
            {/* MODAL HEADER */}

            <div className="flex shrink-0 items-start justify-between gap-5 border-b border-white/10 px-5 py-6 sm:px-8 md:px-10">
              <div className="flex min-w-0 items-start gap-4 sm:gap-6">
                <span className="pt-1 text-[10px] tracking-[0.2em] text-[#9bb6d5]">
                  {activeCardData.number}
                </span>

                <div className="min-w-0">
                  <span className="mb-2 block text-[9px] tracking-[0.25em] text-white/35">
                    {activeCardData.category}
                  </span>

                  <h2
                    id="archive-modal-title"
                    className="text-lg font-normal leading-relaxed tracking-[0.035em] text-white sm:text-2xl md:text-3xl"
                  >
                    {activeCardData.title}
                  </h2>
                </div>
              </div>

              <button
                type="button"
                aria-label={t.close}
                onClick={() => setActiveCard(null)}
                className="flex h-9 w-9 shrink-0 items-center justify-center border border-white/15 text-xl font-light text-white/50 transition-colors hover:border-[#9bb6d5]/60 hover:text-white"
              >
                ×
              </button>
            </div>

            {/* MODAL BODY */}

            <div className="modal-scroll overflow-y-auto px-5 py-8 sm:px-8 md:px-10 md:py-12">
              {activeCardData.content.length > 0 && (
                <div className="max-w-4xl space-y-6">
                  {activeCardData.content.map((paragraph, index) => (
                    <p
                      key={index}
                      className={`text-sm font-light leading-8 text-white/65 sm:text-base sm:leading-9 ${
                        index === 0
                          ? `border-[#7898bd]/70 text-white/90 ${
                              isRTL
                                ? 'border-r pr-5'
                                : 'border-l pl-5'
                            }`
                          : ''
                      }`}
                    >
                      {paragraph}
                    </p>
                  ))}
                </div>
              )}

              {/* TAGS */}

              {activeCardData.type === 'tags' && activeCardData.tags && (
                <div className="mt-10 grid grid-cols-2 border-l border-t border-white/10 sm:grid-cols-3 md:grid-cols-4">
                  {activeCardData.tags.map((tag) => (
                    <div
                      key={tag}
                      className="border-b border-r border-white/10 px-3 py-5 text-center text-[9px] tracking-[0.13em] text-white/50 transition-colors hover:text-[#b6cce5]"
                    >
                      {tag}
                    </div>
                  ))}
                </div>
              )}

              {/* ANIMALS */}

              {activeCardData.type === 'animals' && activeCardData.animals && (
                <div className="mt-10 grid gap-px border border-white/10 bg-white/10 md:grid-cols-2">
                  {activeCardData.animals.map((animal) => (
                    <div
                      key={animal.name}
                      className="bg-[#070a12] p-6 sm:p-8"
                    >
                      <span className="text-[9px] tracking-[0.18em] text-[#9bb6d5]">
                        {animal.label}
                      </span>

                      <h3 className="mt-5 text-2xl font-normal tracking-[0.08em] text-white">
                        {animal.name}
                      </h3>

                      <p className="mt-3 text-[10px] tracking-[0.12em] text-white/45">
                        {animal.title}
                      </p>

                      <p className="mt-6 text-sm leading-8 text-white/55">
                        {animal.description}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* ZODIAC */}

              {activeCardData.type === 'zodiac' && activeCardData.zodiac && (
                <div className="mt-10 grid gap-px border border-white/10 bg-white/10 sm:grid-cols-2 md:grid-cols-3">
                  {activeCardData.zodiac.map((item) => (
                    <div
                      key={item.placement}
                      className="bg-[#070a12] p-6 sm:p-8"
                    >
                      <span className="text-[9px] tracking-[0.2em] text-[#9bb6d5]">
                        {item.placement}
                      </span>

                      <div className="mt-4 flex items-center gap-3">
                        <span className="text-3xl text-[#9bb6d5]/70">
                          {item.symbol}
                        </span>
                        <h3 className="text-xl font-normal tracking-[0.08em] text-white">
                          {item.sign}
                        </h3>
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* MBTI */}

              {activeCardData.type === 'mbti' && activeCardData.mbti && (
                <div className="mt-10 border border-white/10 p-6 sm:p-9 md:p-12">
                  <span className="text-[9px] tracking-[0.25em] text-[#9bb6d5]">
                    {t.personalityLabel}
                  </span>

                  <div className="mt-8 flex flex-col gap-8 md:flex-row md:items-end md:justify-between">
                    <div>
                      <div className="text-[clamp(3.8rem,11vw,7rem)] font-normal leading-none tracking-[-0.04em] text-white">
                        {activeCardData.mbti.type}
                      </div>

                      <div className="mt-4 text-[10px] tracking-[0.25em] text-white/35">
                        {activeCardData.mbti.title}
                      </div>
                    </div>

                    <p className="max-w-md text-sm leading-8 text-white/55">
                      {activeCardData.mbti.description}
                    </p>
                  </div>
                </div>
              )}

              {/* LANGUAGES */}

              {activeCardData.type === 'languages' && activeCardData.languages && (
                <div className="mt-10 grid gap-10 md:grid-cols-2">
                  <div>
                    <span className="text-[9px] tracking-[0.2em] text-[#9bb6d5]">
                      {t.currentLanguages}
                    </span>

                    <div className="mt-5 border-t border-white/10">
                      {activeCardData.languages.current.map((item) => (
                        <div
                          key={item.language}
                          className="flex items-center justify-between gap-4 border-b border-white/10 py-5"
                        >
                          <span className="text-sm tracking-[0.1em] text-white/75">
                            {item.language}
                          </span>

                          <span className="text-[9px] tracking-[0.13em] text-white/35">
                            {item.level}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div>
                    <span className="text-[9px] tracking-[0.2em] text-[#9bb6d5]">
                      {t.learningLanguages}
                    </span>

                    <div className="mt-5 border-t border-white/10">
                      {activeCardData.languages.learning.map((item) => (
                        <div
                          key={item.language}
                          className="border-b border-white/10 py-5 text-sm tracking-[0.1em] text-white/75"
                        >
                          {item.language}
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* CHARACTERS */}

              {activeCardData.type === 'characters' && activeCardData.characters && (
                <div className="mt-10 grid gap-px border border-white/10 bg-white/10 md:grid-cols-2">
                  {activeCardData.characters.map((character) => (
                    <div
                      key={character.name}
                      className="bg-[#070a12] p-7 sm:p-9"
                    >
                      <h3 className="text-lg tracking-[0.15em] text-white">
                        {character.name}
                      </h3>

                      <p className="mt-5 text-sm leading-8 text-white/55">
                        {character.description}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* CELEBRITY */}

              {activeCardData.type === 'celebrity' && activeCardData.celebrity && (
                <div className="mt-10 border border-white/10 p-7 sm:p-10 md:p-14">
                  <span className="text-[9px] tracking-[0.2em] text-[#9bb6d5]">
                    {t.celebrityLabel}
                  </span>

                  <h3 className="mt-7 break-words text-[clamp(2.7rem,9vw,6rem)] font-normal leading-none tracking-[-0.035em] text-white">
                    {activeCardData.celebrity.name}
                  </h3>

                  <p className="mt-8 max-w-2xl text-sm leading-8 text-white/55">
                    {activeCardData.celebrity.description}
                  </p>
                </div>
              )}

              {/* PERSONAL */}

              {activeCardData.type === 'personal' && activeCardData.personal && (
                <div className="mt-10 border-t border-white/10">
                  {activeCardData.personal.map((item) => (
                    <div
                      key={item.label}
                      className="grid gap-4 border-b border-white/10 py-7 md:grid-cols-[150px_190px_1fr] md:items-start md:gap-6"
                    >
                      <span className="text-[9px] tracking-[0.16em] text-white/35">
                        {item.label}
                      </span>

                      <h3 className="text-sm tracking-[0.1em] text-white">
                        {item.value}
                      </h3>

                      <p className="text-sm leading-8 text-white/55">
                        {item.description}
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* MODAL FOOTER */}

            <div className="flex shrink-0 items-center justify-between gap-4 border-t border-white/10 px-5 py-4 sm:px-8 md:px-10">
              <span className="text-[8px] tracking-[0.2em] text-white/30">
                {t.modalFooter}
              </span>

              <button
                type="button"
                onClick={() => setActiveCard(null)}
                className="text-[9px] tracking-[0.2em] text-white/45 transition-colors hover:text-white"
              >
                {t.close}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
