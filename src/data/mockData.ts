import { Article } from '../types';

export const mockArticles: Article[] = [
  {
    id: '2024-6-reading-1',
    year: 2024,
    month: '6',
    type: '仔细阅读',
    title: 'The Impact of Remote Work on Urban Planning',
    content: `The rapid shift to remote work has fundamentally altered our understanding of urban living and city planning. As millions of workers discovered they could perform their jobs effectively from home, the traditional emphasis on proximity to offices began to diminish. This transformation has sparked a rethinking of urban infrastructure, housing needs, and community design.

Urban planners are now grappling with questions that seemed irrelevant just a few years ago. Should we continue to invest heavily in downtown office districts? How do we repurpose commercial real estate? What does this mean for public transportation systems that were designed around commuter patterns?

The implications extend beyond economics. There's a growing concern about the social fabric of cities. When people work remotely, they may lose the serendipitous encounters that foster innovation and community bonds. Coffee shops and restaurants that catered to office workers now face uncertain futures. Yet, this challenge also presents an opportunity to reimagine urban spaces as destinations for culture, recreation, and connection rather than mere centers of commerce.

Environmental considerations also play a crucial role. Reduced commuting could lead to lower carbon emissions, but if workers relocate to suburban or rural areas, the environmental benefits might be offset by increased local infrastructure development and longer trips for occasional office visits. Cities must balance the desire for compact, sustainable development with the reality of dispersed living patterns.

The future likely involves a hybrid approach. Urban centers will need to reinvent themselves, offering amenities and experiences that cannot be replicated at home. Schools, parks, healthcare facilities, and cultural institutions will become even more vital to urban vitality. The cities that thrive will be those that successfully blend the benefits of remote work with the irreplaceable value of physical community.`,
    translation: '远程工作的快速转变从根本上改变了我们对城市生活和城市设计的理解。当数百万工作者发现他们可以有效地在家工作时，靠近办公室的传统重要性开始减弱。这种转变引发了人们对城市基础设施、住房需求和社区设计的重新思考。',
    vocabulary: [
      {
        id: 'v1',
        word: 'remote work',
        phonetic: '/rɪˈmoʊt wɜːrk/',
        pos: 'phrase',
        definition: '远程工作，指在家或其他非传统办公场所完成工作任务',
        example: {
          sentence: 'The rapid shift to remote work has fundamentally altered our understanding of urban living.',
          source: '2024年6月仔细阅读'
        },
        frequency: 15
      },
      {
        id: 'v2',
        word: 'urban planning',
        phonetic: '/ˈɜːrbən ˈplænɪŋ/',
        pos: 'phrase',
        definition: '城市规划，政府对城市发展和土地利用的规划与管理',
        example: {
          sentence: 'Urban planners are now grappling with questions about the future of cities.',
          source: '2024年6月仔细阅读'
        },
        frequency: 12
      },
      {
        id: 'v3',
        word: 'infrastructure',
        phonetic: '/ˈɪnfrəstrʌktʃər/',
        pos: 'n.',
        definition: '基础设施，支撑社会运行的基础设施系统',
        example: {
          sentence: 'This transformation has sparked a rethinking of urban infrastructure.',
          source: '2024年6月仔细阅读'
        },
        frequency: 18
      },
      {
        id: 'v4',
        word: 'repurpose',
        phonetic: '/riːˈpɜːrpəs/',
        pos: 'v.',
        definition: '重新利用，改变原有用途以作他用',
        example: {
          sentence: 'How do we repurpose commercial real estate?',
          source: '2024年6月仔细阅读'
        },
        frequency: 8
      },
      {
        id: 'v5',
        word: 'serendipitous',
        phonetic: '/ˌserənˈdɪpɪtəs/',
        pos: 'adj.',
        definition: '偶然的，意外发现美好事物的',
        example: {
          sentence: 'People may lose the serendipitous encounters that foster innovation.',
          source: '2024年6月仔细阅读'
        },
        frequency: 5
      },
      {
        id: 'v6',
        word: 'implication',
        phonetic: '/ˌɪmplɪˈkeɪʃn/',
        pos: 'n.',
        definition: '可能的影响或后果',
        example: {
          sentence: 'The implications extend beyond economics.',
          source: '2024年6月仔细阅读'
        },
        frequency: 22
      },
      {
        id: 'v7',
        word: 'commute',
        phonetic: '/kəˈmjuːt/',
        pos: 'v.',
        definition: '通勤，往返于工作地点和居住地之间',
        example: {
          sentence: 'Reduced commuting could lead to lower carbon emissions.',
          source: '2024年6月仔细阅读'
        },
        frequency: 14
      },
      {
        id: 'v8',
        word: 'dispersed',
        phonetic: '/dɪˈspɜːrst/',
        pos: 'adj.',
        definition: '分散的，散布在各处的',
        example: {
          sentence: 'The reality of dispersed living patterns must be acknowledged.',
          source: '2024年6月仔细阅读'
        },
        frequency: 7
      },
      {
        id: 'v9',
        word: 'amenities',
        phonetic: '/əˈmenətiz/',
        pos: 'n.',
        definition: '便利设施，使生活更舒适便利的设施',
        example: {
          sentence: 'Urban centers will need to offer amenities that cannot be replicated at home.',
          source: '2024年6月仔细阅读'
        },
        frequency: 9
      },
      {
        id: 'v10',
        word: 'vitality',
        phonetic: '/vaɪˈtæləti/',
        pos: 'n.',
        definition: '活力，生命力',
        example: {
          sentence: 'Schools and cultural institutions will become even more vital to urban vitality.',
          source: '2024年6月仔细阅读'
        },
        frequency: 11
      }
    ],
    questions: [
      {
        id: 'q1',
        question: 'What is the main topic of the passage?',
        options: [
          'A. The rise of remote work technology',
          'B. How remote work is changing cities',
          'C. The history of urban planning',
          'D. Environmental benefits of working from home'
        ],
        answer: 'B',
        explanation: 'The passage discusses how remote work is transforming urban planning and city design.'
      },
      {
        id: 'q2',
        question: 'According to the passage, what might people lose when working remotely?',
        options: [
          'A. Job security',
          'B. Salary benefits',
          'C. Serendipitous encounters',
          'D. Career advancement'
        ],
        answer: 'C',
        explanation: 'The passage mentions that remote workers may lose "the serendipitous encounters that foster innovation and community bonds."'
      },
      {
        id: 'q3',
        question: 'What does the author suggest about the future of cities?',
        options: [
          'A. Cities will become obsolete',
          'B. Cities need to reinvent themselves',
          'C. Remote work will disappear',
          'D. Only large cities will survive'
        ],
        answer: 'B',
        explanation: 'The passage suggests that urban centers "will need to reinvent themselves" to remain relevant.'
      }
    ],
    difficulty: 'medium'
  },
  {
    id: '2023-12-reading-1',
    year: 2023,
    month: '12',
    type: '仔细阅读',
    title: 'Digital Minimalism and Mental Health',
    content: `In an era dominated by constant connectivity, a growing movement toward digital minimalism is gaining momentum. This philosophy advocates for intentional and mindful use of technology, suggesting that less screen time can lead to more meaningful experiences and improved mental well-being.

The average person now spends countless hours staring at screens, from smartphones to laptops, constantly checking notifications and scrolling through social media feeds. This digital overload has been linked to increased rates of anxiety, depression, and attention disorders. Researchers have found that the constant stimulation from digital devices can overwhelm our cognitive systems, making it difficult to focus and engage in deep thinking.

Digital minimalists argue that we should audit our technology usage and eliminate unnecessary apps, social media accounts, and digital subscriptions. The goal is not complete rejection of technology, but rather a more deliberate approach to its use. By curating our digital lives, we can reclaim time and attention for activities that truly matter.

Practitioners of digital minimalism often describe a sense of liberation after reducing their screen time. They report feeling more present in their daily lives, experiencing deeper conversations, and enjoying richer recreational activities. Some have even found that cutting back on digital consumption has improved their sleep quality and overall physical health.

Critics, however, warn against viewing digital minimalism as a universal solution. They point out that for many people, social media and digital tools are essential for work, education, and maintaining important relationships. Complete withdrawal from digital life may not be practical or desirable for everyone.

The key, according to most experts, lies in finding balance. Rather than demonizing technology, we should develop healthier relationships with our devices. Setting boundaries, such as designated screen-free times, and prioritizing real-world interactions can help us harness the benefits of technology while minimizing its potential harms.`,
    translation: '在这样一个被持续连接所主导的时代，一股追求数字极简主义的潮流正在兴起。这一理念主张有意地、专注地使用科技，认为减少屏幕时间可以带来更有意义的体验和改善心理健康。',
    vocabulary: [
      {
        id: 'v11',
        word: 'digital minimalism',
        phonetic: '/ˈdɪdʒɪtl ˈmɪnɪməlɪzəm/',
        pos: 'phrase',
        definition: '数字极简主义，主张少用科技产品的理念',
        example: {
          sentence: 'A growing movement toward digital minimalism is gaining momentum.',
          source: '2023年12月仔细阅读'
        },
        frequency: 10
      },
      {
        id: 'v12',
        word: 'overload',
        phonetic: '/ˌoʊvərˈloʊd/',
        pos: 'n.',
        definition: '超负荷，过度负载',
        example: {
          sentence: 'This digital overload has been linked to increased anxiety.',
          source: '2023年12月仔细阅读'
        },
        frequency: 13
      },
      {
        id: 'v13',
        word: 'cognitive',
        phonetic: '/ˈkɑːɡnətɪv/',
        pos: 'adj.',
        definition: '认知的，脑力的',
        example: {
          sentence: 'Digital devices can overwhelm our cognitive systems.',
          source: '2023年12月仔细阅读'
        },
        frequency: 16
      },
      {
        id: 'v14',
        word: 'audit',
        phonetic: '/ˈɔːdɪt/',
        pos: 'v.',
        definition: '审计，审查',
        example: {
          sentence: 'We should audit our technology usage regularly.',
          source: '2023年12月仔细阅读'
        },
        frequency: 7
      },
      {
        id: 'v15',
        word: 'curate',
        phonetic: '/ˈkjʊreɪt/',
        pos: 'v.',
        definition: '策划，挑选和管理',
        example: {
          sentence: 'By curating our digital lives, we can reclaim time.',
          source: '2023年12月仔细阅读'
        },
        frequency: 9
      },
      {
        id: 'v16',
        word: 'liberation',
        phonetic: '/ˌlɪbəˈreɪʃn/',
        pos: 'n.',
        definition: '解放，获得自由',
        example: {
          sentence: 'Practitioners describe a sense of liberation after reducing screen time.',
          source: '2023年12月仔细阅读'
        },
        frequency: 6
      },
      {
        id: 'v17',
        word: 'practical',
        phonetic: '/ˈpræktɪkl/',
        pos: 'adj.',
        definition: '实际的，可行的',
        example: {
          sentence: 'Complete withdrawal may not be practical for everyone.',
          source: '2023年12月仔细阅读'
        },
        frequency: 20
      },
      {
        id: 'v18',
        word: 'demonize',
        phonetic: '/ˈdiːmənaɪz/',
        pos: 'v.',
        definition: '妖魔化，将...视为邪恶',
        example: {
          sentence: 'Rather than demonizing technology, we should develop healthier relationships.',
          source: '2023年12月仔细阅读'
        },
        frequency: 4
      }
    ],
    questions: [
      {
        id: 'q4',
        question: 'What is digital minimalism according to the passage?',
        answer: 'It is a philosophy that advocates intentional and mindful use of technology, suggesting that less screen time can lead to better mental well-being.',
        explanation: 'The passage clearly defines digital minimalism in the first paragraph.'
      }
    ],
    difficulty: 'medium'
  },
  {
    id: '2023-6-reading-1',
    year: 2023,
    month: '6',
    type: '仔细阅读',
    title: 'The Science of Sleep and Memory Consolidation',
    content: `Sleep has long been recognized as essential for physical health, but emerging research is revealing its crucial role in memory consolidation. During sleep, the brain doesn't simply rest—it actively processes and stores information gathered throughout the day, transforming temporary memories into long-term knowledge.

The process of memory consolidation occurs primarily during deep sleep stages, particularly rapid eye movement (REM) sleep. During these periods, the brain replays neural patterns associated with newly learned information, strengthening the connections between neurons. This replay mechanism helps integrate new memories with existing knowledge structures, creating a more cohesive mental framework.

Different types of memories are consolidated during different sleep phases. Procedural memories, which involve skills and habits, appear to be processed during non-REM sleep. Meanwhile, emotional memories and complex procedural tasks seem to benefit from REM sleep. This specialization suggests that the sleeping brain is engaged in sophisticated information processing, carefully categorizing and storing different kinds of experiences.

The implications for education and learning are significant. Students who sacrifice sleep for late-night study sessions may be undermining their efforts to retain information. Research has shown that sleep-deprived individuals struggle to recall facts and perform poorly on tests, even if they spent more time studying than well-rested peers.

Fortunately, there are evidence-based strategies for optimizing sleep's memory benefits. Maintaining a consistent sleep schedule, allowing for sufficient sleep duration, and scheduling study sessions before sleep can all enhance the brain's ability to consolidate new information. Some researchers even suggest that brief review of material right before sleep can improve retention.

The future of sleep science may yield even more precise recommendations. As our understanding of the neural mechanisms underlying memory consolidation grows, we may be able to develop targeted interventions to improve learning outcomes. For now, the evidence is clear: sleep is not a luxury to be sacrificed but a biological necessity that supports our cognitive functioning.`,
    translation: '睡眠长期以来被认为是身体健康所必需的，但新兴研究正在揭示其在记忆巩固中的关键作用。在睡眠期间，大脑并不只是休息——它积极处理和存储一天中收集的信息，将临时记忆转化为长期知识。',
    vocabulary: [
      {
        id: 'v19',
        word: 'consolidation',
        phonetic: '/kənˌsɑːlɪˈdeɪʃn/',
        pos: 'n.',
        definition: '巩固，将信息固化为长期记忆的过程',
        example: {
          sentence: 'Sleep plays a crucial role in memory consolidation.',
          source: '2023年6月仔细阅读'
        },
        frequency: 11
      },
      {
        id: 'v20',
        word: 'neural',
        phonetic: '/ˈnʊrəl/',
        pos: 'adj.',
        definition: '神经的，与神经系统相关的',
        example: {
          sentence: 'The brain replays neural patterns during sleep.',
          source: '2023年6月仔细阅读'
        },
        frequency: 14
      },
      {
        id: 'v21',
        word: 'procedural',
        phonetic: '/prəˈsiːdʒərəl/',
        pos: 'adj.',
        definition: '程序性的，关于技能和习惯的',
        example: {
          sentence: 'Procedural memories involve skills and habits.',
          source: '2023年6月仔细阅读'
        },
        frequency: 8
      },
      {
        id: 'v22',
        word: 'intervention',
        phonetic: '/ˌɪntərˈvenʃn/',
        pos: 'n.',
        definition: '干预，介入以改善某种情况',
        example: {
          sentence: 'We may develop targeted interventions to improve learning.',
          source: '2023年6月仔细阅读'
        },
        frequency: 17
      },
      {
        id: 'v23',
        word: 'retention',
        phonetic: '/rɪˈtenʃn/',
        pos: 'n.',
        definition: '保持力，记住所学内容的能力',
        example: {
          sentence: 'Brief review before sleep can improve retention.',
          source: '2023年6月仔细阅读'
        },
        frequency: 12
      },
      {
        id: 'v24',
        word: 'sacrifice',
        phonetic: '/ˈsækrɪfaɪs/',
        pos: 'v.',
        definition: '牺牲，放弃',
        example: {
          sentence: 'Students who sacrifice sleep may undermine their learning.',
          source: '2023年6月仔细阅读'
        },
        frequency: 15
      },
      {
        id: 'v25',
        word: 'sophisticated',
        phonetic: '/səˈfɪstɪkeɪtɪd/',
        pos: 'adj.',
        definition: '复杂的，高级的',
        example: {
          sentence: 'The sleeping brain performs sophisticated information processing.',
          source: '2023年6月仔细阅读'
        },
        frequency: 19
      },
      {
        id: 'v26',
        word: 'biological',
        phonetic: '/ˌbaɪəˈlɑːdʒɪkl/',
        pos: 'adj.',
        definition: '生物的，与生物相关的',
        example: {
          sentence: 'Sleep is a biological necessity.',
          source: '2023年6月仔细阅读'
        },
        frequency: 13
      }
    ],
    questions: [],
    difficulty: 'hard'
  },
  {
    id: '2022-12-reading-1',
    year: 2022,
    month: '12',
    type: '仔细阅读',
    title: 'The Renaissance of Analog Learning',
    content: `In a world increasingly dominated by digital technology, an unexpected trend is emerging: the revival of analog learning methods. From handwriting practice to reading physical books, many learners are discovering that traditional approaches can offer unique benefits in an age of screens.

Educational researchers have long studied the differences between learning with digital devices versus traditional tools. Their findings suggest that the physicality of analog methods matters more than previously assumed. When students write by hand, they engage different cognitive processes than when typing. The slower pace of handwriting forces deeper processing of information, leading to better understanding and retention.

Neuroscience research supports these observations. Studies using brain imaging have shown that writing by hand activates regions associated with reading comprehension, language processing, and memory formation. This neural engagement appears to create stronger memory traces than the more passive experience of typing on a keyboard.

The benefits extend beyond academics. Many people report that analog activities like reading physical books or keeping handwritten journals provide a sense of presence and mindfulness that digital experiences lack. In a world of constant notifications and information overload, the focused attention required by analog learning can feel like a welcome relief.

Of course, digital tools offer undeniable advantages in certain areas. They provide instant access to vast amounts of information, enable collaborative learning, and accommodate different learning styles. The goal is not to reject technology entirely but to find the right balance between digital and analog approaches.

Educators are increasingly embracing this hybrid model. Rather than choosing one approach exclusively, they incorporate both digital and traditional methods into their teaching. The key is matching the learning activity to its most appropriate medium, using technology where it enhances learning and returning to traditional methods where they prove superior.`,
    translation: '在一个日益被数字技术主导的世界里，一个意想不到的趋势正在出现：模拟学习方法的复兴。从手写到阅读实体书，许多学习者正在发现传统方法在屏幕时代可以提供独特的好处。',
    vocabulary: [
      {
        id: 'v27',
        word: 'renaissance',
        phonetic: '/ˈrenəsɑːns/',
        pos: 'n.',
        definition: '复兴，文艺复兴',
        example: {
          sentence: 'The unexpected trend is the renaissance of analog learning.',
          source: '2022年12月仔细阅读'
        },
        frequency: 6
      },
      {
        id: 'v28',
        word: 'analog',
        phonetic: '/ˈænəlɑːɡ/',
        pos: 'adj.',
        definition: '模拟的，传统的（非数字的）',
        example: {
          sentence: 'Many learners are discovering traditional analog approaches.',
          source: '2022年12月仔细阅读'
        },
        frequency: 9
      },
      {
        id: 'v29',
        word: 'physicality',
        phonetic: '/ˌfɪzɪˈkæləti/',
        pos: 'n.',
        definition: '物质性，实体性',
        example: {
          sentence: 'The physicality of analog methods matters more than assumed.',
          source: '2022年12月仔细阅读'
        },
        frequency: 4
      },
      {
        id: 'v30',
        word: 'cognitive',
        phonetic: '/ˈkɑːɡnətɪv/',
        pos: 'adj.',
        definition: '认知的，脑力的',
        example: {
          sentence: 'Writing engages different cognitive processes.',
          source: '2022年12月仔细阅读'
        },
        frequency: 21
      },
      {
        id: 'v31',
        word: 'neuroscience',
        phonetic: '/ˈnʊroʊsaɪəns/',
        pos: 'n.',
        definition: '神经科学',
        example: {
          sentence: 'Neuroscience research supports these observations.',
          source: '2022年12月仔细阅读'
        },
        frequency: 10
      },
      {
        id: 'v32',
        word: 'hybrid',
        phonetic: '/ˈhaɪbrɪd/',
        pos: 'adj.',
        definition: '混合的，结合的',
        example: {
          sentence: 'Educators are embracing a hybrid model of learning.',
          source: '2022年12月仔细阅读'
        },
        frequency: 8
      },
      {
        id: 'v33',
        word: 'presence',
        phonetic: '/ˈprezns/',
        pos: 'n.',
        definition: '存在感，临在感',
        example: {
          sentence: 'Analog activities provide a sense of presence.',
          source: '2022年12月仔细阅读'
        },
        frequency: 12
      },
      {
        id: 'v34',
        word: 'unddeniable',
        phonetic: '/ˌʌndɪˈnaɪəbl/',
        pos: 'adj.',
        definition: '不可否认的',
        example: {
          sentence: 'Digital tools offer undeniable advantages.',
          source: '2022年12月仔细阅读'
        },
        frequency: 5
      }
    ],
    questions: [],
    difficulty: 'medium'
  }
];

export const getArticleById = (id: string): Article | undefined => {
  return mockArticles.find(article => article.id === id);
};

export const getArticlesByYear = (year: number): Article[] => {
  return mockArticles.filter(article => article.year === year);
};

export const getArticlesByType = (type: Article['type']): Article[] => {
  return mockArticles.filter(article => article.type === type);
};

export const getAvailableYears = (): number[] => {
  return [...new Set(mockArticles.map(article => article.year))].sort((a, b) => b - a);
};

export const getAvailableTypes = (): Article['type'][] => {
  return ['仔细阅读', '选词填空', '段落匹配'];
};
