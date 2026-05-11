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
    translation: '远程工作的快速转变从根本上改变了我们对城市生活和城市设计的理解。当数百万工作者发现他们可以有效地在家工作时，靠近办公室的传统重要性开始减弱。这种转变引发了人们对城市基础设施、住房需求和社区设计的重新思考。\n\n城市规划者如今正在努力解决几年前似乎无关紧要的问题。我们是否应该继续大力投资市中心办公区？如何重新利用商业地产？这对于围绕通勤模式设计的公共交通系统意味着什么？\n\n其影响超出了经济范畴。人们越来越关注城市的社会结构。当人们远程工作时，他们可能会失去那些促进创新和社区联系的偶然相遇。曾经服务于办公室工作人员的咖啡店和餐馆现在面临不确定的未来。然而，这一挑战也提供了一个机会，将城市空间重新想象为文化、娱乐和联系的目的地，而不仅仅是商业中心。\n\n环境因素也起着至关重要的作用。通勤减少可能导致碳排放降低，但如果工作者搬迁到郊区或农村地区，环境效益可能会被地方基础设施建设的增加和偶尔办公室访问的长途出行所抵消。城市必须在紧凑、可持续发展的愿望与分散居住模式的现实之间取得平衡。\n\n未来很可能采用混合模式。城市中心需要自我重塑，提供无法在家复制的便利设施和体验。学校、公园、医疗设施和文化机构对城市活力将变得更加重要。繁荣的城市将是那些成功将远程工作的好处与实体社区不可替代的价值相结合的城市。',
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
    translation: '在这样一个被持续连接所主导的时代，一股追求数字极简主义的潮流正在兴起。这一理念主张有意地、专注地使用科技，认为减少屏幕时间可以带来更有意义的体验和改善心理健康。\n\n现在普通人花无数小时盯着屏幕，从智能手机到笔记本电脑，不断查看通知和滚动浏览社交媒体动态。这种数字过载与焦虑、抑郁和注意力障碍的发生率增加有关。研究人员发现，数字设备的持续刺激会使我们的认知系统不堪重负，难以集中注意力和进行深度思考。\n\n数字极简主义者认为，我们应该审查自己的技术使用情况，消除不必要的应用程序、社交媒体账户和数字订阅。目标不是完全拒绝技术，而是更有意地使用它。通过精心策划我们的数字生活，我们可以重新获得时间和注意力，投入到真正重要的活动中。\n\n数字极简主义实践者常常描述减少屏幕时间后的一种解放感。他们报告说在日常生活中感觉更专注，体验更深入的对话，并享受更丰富的娱乐活动。有些人甚至发现减少数字消费改善了他们的睡眠质量和整体身体健康。\n\n然而，批评者警告不要将数字极简主义视为万能解决方案。他们指出，对许多人来说，社交媒体和数字工具对于工作、教育和维持重要关系至关重要。完全退出数字生活可能并非对每个人都实用或可取。\n\n大多数专家认为，关键在于找到平衡。与其妖魔化技术，不如与我们的设备建立更健康的关系。设定界限，例如指定无屏幕时间，并优先考虑现实世界的互动，可以帮助我们利用技术的好处，同时最大限度地减少其潜在危害。',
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
    translation: '睡眠长期以来被认为是身体健康所必需的，但新兴研究正在揭示其在记忆巩固中的关键作用。在睡眠期间，大脑并不只是休息——它积极处理和存储一天中收集的信息，将临时记忆转化为长期知识。\n\n记忆巩固过程主要发生在深度睡眠阶段，特别是快速眼动（REM）睡眠期间。在这些时期，大脑会重放与新学信息相关的神经模式，加强神经元之间的连接。这种重放机制有助于将新记忆与现有知识结构整合，形成更连贯的心理框架。\n\n不同类型的记忆在不同睡眠阶段得到巩固。涉及技能和习惯的程序性记忆似乎在非快速眼动睡眠期间处理。同时，情绪记忆和复杂的程序性任务似乎受益于快速眼动睡眠。这种专业化表明睡眠中的大脑正在进行复杂的信息处理，仔细分类和存储不同类型的体验。\n\n这对教育和学习的意义重大。为深夜学习牺牲睡眠的学生可能正在破坏他们记忆信息的努力。研究表明，睡眠不足的人难以回忆事实，考试表现不佳，即使他们比休息良好的同龄人花更多时间学习。\n\n幸运的是，有基于证据的策略可以优化睡眠对记忆的益处。保持一致的睡眠时间表、保证充足的睡眠时间以及在睡前安排学习时间，都可以增强大脑巩固新信息的能力。一些研究人员甚至建议在睡前简要复习材料可以提高记忆力。\n\n睡眠科学的未来可能会产生更精确的建议。随着我们对记忆巩固背后的神经机制的理解加深，我们可能能够开发有针对性的干预措施来改善学习成果。目前，证据很清楚：睡眠不是一种可以牺牲的奢侈品，而是支持我们认知功能的生物必需品。',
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
    translation: '在一个日益被数字技术主导的世界里，一个意想不到的趋势正在出现：模拟学习方法的复兴。从手写到阅读实体书，许多学习者正在发现传统方法在屏幕时代可以提供独特的好处。\n\n教育研究人员长期以来一直在研究使用数字设备与传统工具学习之间的差异。他们的发现表明，模拟方法的实体性比以前假设的更重要。当学生手写时，他们参与的认知过程与打字时不同。手写较慢的速度迫使信息得到更深层次的处理，从而导致更好的理解和记忆。\n\n神经科学研究支持这些观察结果。使用大脑成像的研究表明，手写会激活与阅读理解、语言处理和记忆形成相关的区域。这种神经参与似乎比在键盘上打字这种更被动的体验产生更强的记忆痕迹。\n\n好处超出了学术范围。许多人报告说，像阅读实体书或保持手写日记这样的模拟活动提供了数字体验所缺乏的存在感和专注力。在一个充满持续通知和信息过载的世界里，模拟学习所需的专注注意力可能感觉像是一种受欢迎的解脱。\n\n当然，数字工具在某些领域提供不可否认的优势。它们提供对大量信息的即时访问，实现协作学习，并适应不同的学习风格。目标不是完全拒绝技术，而是在数字和模拟方法之间找到正确的平衡。\n\n教育工作者越来越接受这种混合模式。他们不是专门选择一种方法，而是将数字和传统方法都融入教学中。关键是使学习活动与其最合适的媒介相匹配，在技术能增强学习的地方使用技术，在传统方法证明更优越的地方回归传统方法。',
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
