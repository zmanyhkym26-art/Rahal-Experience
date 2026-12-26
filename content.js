/* Local catalogue: Rahal original journey, V2.1 multi-skill workshop, V3 lesson labels. */
(()=>{
  const SKILLS = {
    listening: { ar: 'الاستماع', en: 'Listening', zh: '听力' }, reading: { ar: 'القراءة', en: 'Reading', zh: '阅读' }, grammar: { ar: 'التراكيب', en: 'Grammar', zh: '语法' },
    speaking: { ar: 'المحادثة', en: 'Conversation', zh: '口语' }, writing: { ar: 'الكتابة', en: 'Writing', zh: '书写' }, vocab: { ar: 'المفردات', en: 'Vocabulary', zh: '词汇' },
    sentences: { ar: 'الجمل', en: 'Sentences', zh: '句子' }, characters: { ar: 'الرموز', en: 'Characters', zh: '汉字' }, pinyin: { ar: 'Pinyin والنغمات', en: 'Pinyin & tones', zh: '拼音与声调' }
  };
  const TYPES = {
    choice: { ar: 'اختيار', en: 'Choice', zh: '选择' }, listening: { ar: 'استماع', en: 'Listening', zh: '听力' }, matching: { ar: 'مطابقة', en: 'Matching', zh: '配对' },
    order: { ar: 'ترتيب', en: 'Ordering', zh: '排序' }, dialogue: { ar: 'محادثة تفاعلية', en: 'Dialogue', zh: '互动对话' }, conversation: { ar: 'محادثة', en: 'Conversation', zh: '对话' },
    comprehension: { ar: 'فهم وقراءة', en: 'Reading', zh: '阅读理解' }, writing: { ar: 'كتابة', en: 'Writing', zh: '书写' }
  };
  const OPT = (id, text) => ({ id, text });
  const M = (ar, en, zh) => ({ ar, en, zh });

  const QUESTIONS = [
    {
      id: 'en-listen', lang: 'en', world: 'en-w1', skill: 'listening', type: 'listening', scene: 'cafeteria', pin: [13, 54],
      title: { ar: 'استمع: في المقصف', en: 'Listen: at the cafeteria', zh: '听：在食堂' },
      prompt: { ar: 'استمع واختر ما يطلبه الزبون.', en: 'Listen and choose what the customer wants.', zh: '听录音，选择顾客想要什么。' },
      audioText: 'Two apples, please.', audioLang: 'en-US', transcript: 'Two apples, please.',
      options: [OPT('a', 'Two apples'), OPT('b', 'Two oranges'), OPT('c', 'One apple'), OPT('d', 'Some water')], correctOptionId: 'a',
      mistakes: {
        b: M('«Two oranges» تعني برتقالتين؛ النص ذكر «apples» (تفاح) لا oranges.', '“Two oranges” means oranges; the audio said “apples”, not oranges.', '“Two oranges”是橙子；录音说的是“apples”（苹果），不是橙子。'),
        c: M('«One apple» تفاحة واحدة؛ النص قال «Two» أي اثنتين.', '“One apple” is a single apple; the audio said “Two”.', '“One apple”只有一个苹果；录音说的是“Two”（两个）。'),
        d: M('«Some water» ماء؛ لكنه طلب تفاحًا في المقصف.', '“Some water” is water, but the customer ordered apples.', '“Some water”是水，但顾客点的是苹果。')
      },
      hint: { ar: 'ابحث عن العدد واسم الفاكهة.', en: 'Listen for the number and the fruit.', zh: '注意数字和水果。' },
      explain: { ar: '«Two apples, please» = تفاحتان من فضلك؛ العدد two والفاكهة apples.', en: '“Two apples, please” means two apples: two + apples, with please for politeness.', zh: '“Two apples, please”是两个苹果；two 表示二，apples 是苹果。' }
    },
    {
      id: 'en-match', lang: 'en', world: 'en-w1', skill: 'vocab', type: 'matching', scene: 'cafeteria', pin: [27, 68],
      title: { ar: 'طابق الكلمات', en: 'Match the words', zh: '配对词语' }, prompt: { ar: 'طابق كل كلمة إنجليزية مع معناها.', en: 'Match each English word with its meaning.', zh: '把英语单词与意思配对。' },
      pairs: [{ left: 'water', right: 'ماء' }, { left: 'bread', right: 'خبز' }, { left: 'apple', right: 'تفاح' }],
      hint: { ar: 'water هو ما نشربه، وbread هو الخبز.', en: 'You drink water and eat bread.', zh: 'water 是我们喝的水；bread 是面包。' },
      explain: { ar: 'water = ماء، bread = خبز، apple = تفاح.', en: 'Water means ماء, bread means خبز, and apple means تفاح.', zh: 'water=水，bread=面包，apple=苹果。' }
    },
    {
      id: 'en-order', lang: 'en', world: 'en-w2', skill: 'grammar', type: 'order', scene: 'market', pin: [39, 26],
      title: { ar: 'كوّن طلبًا مهذبًا', en: 'Build a polite request', zh: '组成礼貌请求' }, prompt: { ar: 'رتّب الكلمات لطلب الماء بأدب، وضع please في النهاية.', en: 'Ask for water politely. Put please at the end.', zh: '排列单词，礼貌地要水。把 please 放在句末。' },
      tokens: ['Can', 'I', 'have', 'water', 'please'], correctOrder: ['Can', 'I', 'have', 'water', 'please'],
      hint: { ar: 'ابدأ بـ Can ثم I ثم have.', en: 'Start with Can, then I, then have.', zh: '以 Can 开始，然后 I，再 have。' },
      explain: { ar: '«Can I have water, please?» سؤال مهذب وواضح.', en: '“Can I have water, please?” is a clear, polite request.', zh: '“Can I have water, please?” 清晰而有礼貌。' }
    },
    {
      id: 'en-convo', lang: 'en', world: 'en-w2', skill: 'speaking', type: 'dialogue', scene: 'friendHome', pin: [58, 38],
      title: { ar: 'محادثة: في بيت صديق', en: 'Dialogue: at a friend’s home', zh: '对话：在朋友家' }, prompt: { ar: 'أكمل المحادثة باختيار الردّ الأنسب في كل خطوة.', en: 'Complete the conversation by choosing the best reply at each step.', zh: '在每一步选择最合适的回应，完成对话。' },
      turns: [
        { speaker: 'Friend', line: 'You look thirsty. Would you like something to drink?', options: [OPT('a', 'Yes, could I have some water, please?'), OPT('b', 'Give me water now.'), OPT('c', 'Water.')], correctOptionId: 'a', mistakes: { b: M('«Give me water now» أمر مباشر غير مهذب في بيت صديق.', '“Give me water now” is a direct, impolite order at a friend’s home.', '“Give me water now”在朋友家是直接而不礼貌的命令。'), c: M('كلمة واحدة «Water» ليست ردًا كاملًا مهذبًا.', 'A single word “Water” is not a complete polite reply.', '只说“Water”一个词不是完整礼貌的回应。') } },
        { speaker: 'Friend', line: 'Of course. Still or sparkling?', options: [OPT('a', 'Still water, please. Thank you.'), OPT('b', 'I am water.'), OPT('c', 'No, give it.')], correctOptionId: 'a', mistakes: { b: M('«I am water» لا تجيب عن نوع الماء.', '“I am water” does not answer which kind of water.', '“I am water”没有回答要哪种水。'), c: M('«No, give it» غير مهذبة وغير واضحة.', '“No, give it” is impolite and unclear.', '“No, give it”不礼貌也不清楚。') } },
        { speaker: 'Friend', line: 'Here you are.', options: [OPT('a', 'Thank you so much!'), OPT('b', 'Okay, bye.'), OPT('c', 'I don’t want.')], correctOptionId: 'a', mistakes: { b: M('«Okay, bye» ينهي الحديث فجأة دون شكر.', '“Okay, bye” ends the chat abruptly without thanks.', '“Okay, bye”突然结束对话，没有道谢。'), c: M('«I don’t want» يرفض الماء بعد أن طلبته.', '“I don’t want” refuses the water you just asked for.', '“I don’t want”拒绝了你刚才要的水。') }, explain: M('بعد استلام الشيء نشكر: «Thank you so much!».', 'After receiving something we say thanks: “Thank you so much!”.', '收到东西后要道谢：“Thank you so much!”。') }
      ],
      hint: { ar: 'اختر ردًا مهذبًا وكاملًا يناسب كل خطوة.', en: 'Choose a polite, complete reply that fits each turn.', zh: '为每一步选择礼貌、完整、贴合情境的回应。' },
      explain: { ar: 'المحادثة المهذبة تطلب بلطف، تجيب عن السؤال، ثم تشكر.', en: 'A polite conversation asks kindly, answers the question, then gives thanks.', zh: '礼貌对话会温和请求、回答问题，然后道谢。' }
    },
    {
      id: 'en-compre', lang: 'en', world: 'en-w3', skill: 'reading', type: 'comprehension', scene: 'classroom', pin: [72, 56],
      title: { ar: 'اقرأ: صباح في المدرسة', en: 'Read: a morning at school', zh: '读：学校的早晨' }, passage: 'Sara walks to school early. She says “Good morning” to her teacher and eats an apple before class.',
      prompt: { ar: 'ماذا تأكل سارة قبل الحصة؟', en: 'What does Sara eat before class?', zh: '萨拉上课前吃什么？' },
      options: [OPT('a', 'an apple'), OPT('b', 'bread'), OPT('c', 'rice'), OPT('d', 'nothing')], correctOptionId: 'a',
      mistakes: { b: M('النص يذكر «apple» لا «bread».', 'The passage says “apple”, not “bread”.', '文中说的是“apple”，不是“bread”。'), c: M('«rice» الأرز لم يُذكر في النص.', '“rice” is not mentioned in the passage.', '文中没有提到“rice”。'), d: M('النص يقول إنها تأكل تفاحة فعلًا.', 'The passage says she does eat an apple.', '文中说她确实吃了一个苹果。') },
      hint: { ar: 'ابحث عن «eats» في النص.', en: 'Look for “eats” in the passage.', zh: '在文中找“eats”。' },
      explain: { ar: 'النص يقول: «eats an apple before class»؛ إذن تأكل تفاحة.', en: 'The passage says “eats an apple before class”, so she eats an apple.', zh: '文中说“eats an apple before class”，所以她吃苹果。' }
    },
    {
      id: 'en-write', lang: 'en', world: 'en-w3', skill: 'writing', type: 'writing', scene: 'cafeteria', pin: [86, 70],
      title: { ar: 'اكتب الكلمة الناقصة', en: 'Write the missing word', zh: '写出缺失的单词' }, prompt: { ar: 'أكمل: I would like a glass of ___, please. (ماء)', en: 'Complete: I would like a glass of ___, please. (H₂O)', zh: '填空：I would like a glass of ___, please.（水）' },
      acceptedAnswers: ['water'], placeholder: 'Type the word…',
      hint: { ar: 'تبدأ بـ w وتنتهي بـ r.', en: 'It starts with w and ends with r.', zh: '以 w 开头，以 r 结尾。' },
      explain: { ar: 'water = ماء؛ الكتابة الصحيحة: water.', en: 'The word is water: w-a-t-e-r.', zh: '正确拼写是 water：w-a-t-e-r。' }
    },
    {
      id: 'zh-listen', lang: 'zh', world: 'zh-w1', skill: 'listening', type: 'listening', scene: 'cafeteria', pin: [13, 54],
      title: { ar: 'استمع إلى الرمز', en: 'Listen to the character', zh: '听辨汉字' }, prompt: { ar: 'استمع واختر الـ Pinyin الصحيح.', en: 'Listen and choose the correct pinyin.', zh: '听录音，选择正确的拼音。' },
      audioText: '水', audioLang: 'zh-CN', transcript: '水 — shuǐ',
      options: [OPT('a', 'shuǐ'), OPT('b', 'shuì'), OPT('c', 'shǔ'), OPT('d', 'shū')], correctOptionId: 'a',
      mistakes: { b: M('«shuì» النغمة الرابعة (نوم)؛ 水 بالثالثة shuǐ.', '“shuì” is the fourth tone (sleep); 水 is third tone shuǐ.', '“shuì”是第四声（睡觉）；“水”是第三声 shuǐ。'), c: M('كلاهما بالنغمة الثالثة، لكن «shǔ» تنتهي بـ u و«shuǐ» تنتهي بـ ui.', 'Both have the third tone. The final is u in shǔ but ui in shuǐ.', '两个音节都是第三声，但 shǔ 的韵母是 u，shuǐ 的韵母是 ui。'), d: M('«shū» النغمة الأولى الثابتة؛ 水 تنخفض ثم ترتفع.', '“shū” is first tone (flat); 水 dips then rises.', '“shū”是第一声（高平）；“水”先降后升。') },
      hint: { ar: 'الرمز 水 يُقرأ بالنغمة الثالثة.', en: '水 uses the third tone.', zh: '“水”读第三声。' },
      explain: { ar: 'shuǐ بالحركة الثالثة؛ لا تخلطه مع shuì (نوم).', en: 'shuǐ has the third tone; do not confuse it with shuì (sleep).', zh: 'shuǐ 是第三声；不要与 shuì（睡觉）混淆。' }
    },
    {
      id: 'zh-match', lang: 'zh', world: 'zh-w1', skill: 'characters', type: 'matching', scene: 'tea', pin: [27, 68],
      title: { ar: 'طابق الكلمات ومعانيها', en: 'Match words and meanings', zh: '词语与意思配对' }, prompt: { ar: 'طابق كل كلمة صينية مع معناها بالعربية.', en: 'Match each Chinese word with its Arabic meaning.', zh: '把中文词语和相应的阿拉伯语词语配对。' },
      pairs: [{ left: '水', right: 'ماء' }, { left: '茶', right: 'شاي' }, { left: '苹果', right: 'تفاح' }],
      hint: { ar: '水 = ماء، 茶 = شاي.', en: '水 = water, 茶 = tea.', zh: '水和茶都可以喝。' },
      explain: { ar: '水 = ماء، 茶 = شاي، 苹果 = تفاح.', en: '水 = water, 茶 = tea, 苹果 = apple.', zh: '水是 ماء，茶是 شاي，苹果是 تفاح。' }
    },
    {
      id: 'zh-order', lang: 'zh', world: 'zh-w2', skill: 'sentences', type: 'order', scene: 'tea', pin: [39, 26],
      title: { ar: 'رتّب: أريد أن أشرب الماء', en: 'Order: I want to drink water', zh: '排序：表达口渴' }, prompt: { ar: 'رتّب الرموز لتكوين «أريد أن أشرب الماء».', en: 'Put the characters in order to say “I want to drink water.”', zh: '排列汉字，表达自己想喝什么。' },
      tokens: ['我', '想', '喝', '水'], correctOrder: ['我', '想', '喝', '水'],
      hint: { ar: 'ابدأ بـ 我 (أنا) ثم 想 (أريد).', en: 'Start with 我 (I), then 想 (want).', zh: '从“我”开始，然后“想”。' },
      explain: { ar: '我想喝水 = أريد أن أشرب الماء.', en: '我想喝水 = I want to drink water.', zh: '我想喝水 = 我想要喝水。' }
    },
    {
      id: 'zh-convo', lang: 'zh', world: 'zh-w2', skill: 'speaking', type: 'dialogue', scene: 'cafeteria', pin: [53, 37],
      title: { ar: 'محادثة: في المقصف', en: 'Dialogue: at the cafeteria', zh: '对话：在食堂' }, prompt: { ar: 'أكمل المحادثة مع الموظفة باختيار الردّ المناسب.', en: 'Complete the conversation with the server by choosing a fitting reply.', zh: '和食堂阿姨完成对话，选择合适回应。' },
      turns: [
        { speaker: '食堂阿姨', line: '你好！你想喝点什么？', options: [OPT('a', '请给我一杯茶。'), OPT('b', '茶，快！')], correctOptionId: 'a', mistakes: { b: M('«茶，快！» أمر قصير غير مهذب؛ الأفضل «请给我一杯茶».', '“茶，快！” is a short, impolite order; “请给我一杯茶” is better.', '“茶，快！”简短不礼貌；“请给我一杯茶”更好。') } },
        { speaker: '食堂阿姨', line: '好的，请稍等。', options: [OPT('a', '谢谢您。'), OPT('b', '不对。')], correctOptionId: 'a', mistakes: { b: M('«不对» رد غير مناسب بعد أن وافقت الموظفة على طلبك.', '“不对” does not fit after the server agrees to help.', '服务员答应帮忙后说“不对”不合适。') } },
        { speaker: '食堂阿姨', line: '这是你的茶。', options: [OPT('a', '谢谢！'), OPT('b', '我饿了。')], correctOptionId: 'a', mistakes: { b: M('بعد استلام الشاي نشكر؛ «我饿了» لا يردّ على الطلب.', 'After receiving tea we say thanks; “我饿了” does not respond to the tea.', '收到茶后要道谢；“我饿了”不是对此的回应。') }, explain: M('بعد استلام الطلب نشكر: «谢谢！».', 'After receiving the order we say thanks: “谢谢！”.', '收到东西后要道谢：“谢谢！”。') }
      ],
      hint: { ar: 'استخدم صيغة مهذبة ثم اشكر في النهاية.', en: 'Use a polite request and say thanks at the end.', zh: '用礼貌请求，最后道谢。' },
      explain: { ar: 'المحادثة المهذبة تطلب بلطف ثم تشكر.', en: 'A polite conversation asks kindly and then gives thanks.', zh: '礼貌对话会温和请求，然后道谢。' }
    },
    {
      id: 'zh-write-pinyin', lang: 'zh', world: 'zh-w2', skill: 'pinyin', type: 'writing', scene: 'tea', pin: [64, 23],
      title: { ar: 'اكتب Pinyin', en: 'Write the pinyin', zh: '写拼音' }, prompt: { ar: 'اكتب نطق الرمز 水 بالـ Pinyin مع النغمة.', en: 'Write the pinyin for 水 with its tone mark.', zh: '写出“水”的拼音和声调。' },
      acceptedAnswers: ['shuǐ', 'shui3'], placeholder: 'Pinyin…', showPad: false, tonePractice: true,
      hint: { ar: 'النغمة الثالثة: علامة v فوق i.', en: 'Third tone: a little v above the i.', zh: '第三声，标在 i 上。' },
      explain: { ar: 'الكتابة الصحيحة: shuǐ (أو shui3).', en: 'The correct pinyin is shuǐ (or shui3).', zh: '正确拼音是 shuǐ（也可写 shui3）。' }
    },
    {
      id: 'zh-compre', lang: 'zh', world: 'zh-w3', skill: 'reading', type: 'comprehension', scene: 'tea', pin: [72, 56],
      title: { ar: 'اقرأ: في المقصف', en: 'Read: at the cafeteria', zh: '读：在食堂' }, passage: '小明说：“请给我一杯茶。”',
      prompt: { ar: 'ماذا يريد 小明؟', en: 'What does 小明 want?', zh: '小明想要什么？' },
      options: [OPT('a', 'شاي'), OPT('b', 'ماء'), OPT('c', 'أرز'), OPT('d', 'تفاح')], correctOptionId: 'a',
      mistakes: { b: M('النص يذكر «茶» أي شاي، لا ماء.', 'The passage mentions “茶” (tea), not water.', '文中提到“茶”，不是水。'), c: M('«أرز» لم يُذكر في النص.', '“rice” is not mentioned in the passage.', '文中没有提到“米饭”。'), d: M('«تفاح» لم يُذكر في النص.', '“apple” is not mentioned in the passage.', '文中没有提到“苹果”。') },
      hint: { ar: '茶 تعني شاي.', en: '茶 means tea.', zh: '“茶”就是茶。' },
      explain: { ar: '«一杯茶» = كوب شاي؛ إذن يريد شايًا.', en: '“一杯茶” means a cup of tea, so he wants tea.', zh: '“一杯茶”就是一杯茶，所以他想要茶。' }
    },
    {
      id: 'zh-write-char', lang: 'zh', world: 'zh-w3', skill: 'writing', type: 'writing', scene: 'tea', pin: [86, 70],
      title: { ar: 'اكتب الرمز', en: 'Write the character', zh: '写汉字' }, prompt: { ar: 'اكتب رمز «ماء» بالصينية.', en: 'Write the Chinese character for “water”.', zh: '写出表示“water”的汉字。' },
      acceptedAnswers: ['水'], placeholder: '汉字…', showPad: true, strokeChar: '水',
      hint: { ar: 'الرمز يشبه جدولًا صغيرًا.', en: 'The character looks like a small stream.', zh: '这个字像一条小水流。' },
      explain: { ar: '水 = ماء؛ يمكنك التدرب على اللوحة ثم كتابته.', en: '水 means water; practise it on the pad if you like.', zh: '水表示水，可以在画板上练习。' }
    }
  ];

  const PLACEMENT = {
    en: { ids: ['en-match', 'en-order', 'en-compre', 'en-write'] },
    zh: { ids: ['zh-listen', 'zh-match', 'zh-order', 'zh-compre'] }
  };

  const STROKES = {
    '水': [
      { id: 's1', d: 'M50 12 C50 38 50 62 50 84 C50 90 46 93 39 90', name: { ar: 'عمودي مع عقفة (亅)', en: 'Vertical with hook (亅)', zh: '竖钩' }, tip: { ar: 'ابدأ من أعلى الوسط وانزل ثم اثنِ قليلًا إلى اليسار.', en: 'Start at top centre, go down, then hook slightly left.', zh: '从上中起笔向下，末端略向左钩。' } },
      { id: 's2', d: 'M21 40 L58 40 C50 52 38 64 27 73', name: { ar: 'أفقي ثم مائل لليسار (㇇)', en: 'Horizontal then left-falling (㇇)', zh: '横撇' }, tip: { ar: 'ابدأ من اليسار إلى اليمين ثم انزل مائلًا لليسار.', en: 'Go left to right, then sweep down-left.', zh: '先向右横，再向左下撇。' } },
      { id: 's3', d: 'M76 26 C71 43 64 55 57 64', name: { ar: 'مائل قصير لليسار (丿)', en: 'Short left-falling (丿)', zh: '撇' }, tip: { ar: 'ضربة قصيرة من أعلى اليمين نحو المركز.', en: 'A short stroke from upper right toward the centre.', zh: '从右上向中心短撇。' } },
      { id: 's4', d: 'M52 48 C65 62 76 74 87 84', name: { ar: 'مائل لليمين (㇏)', en: 'Right-falling (㇏)', zh: '捺' }, tip: { ar: 'اختم بضربة تمتد نحو أسفل اليمين.', en: 'Finish with a stroke sweeping down-right.', zh: '最后向右下按出捺。' } }
    ]
  };

  const TONES = [
    { tone: 1, mark: 'ā', example: 'mā', char: '妈', meaning: { ar: 'أم', en: 'mother', zh: '妈妈' }, contour: 'M10 28 L90 28', audioText: '妈，mā，第一声', playText: 'mā' },
    { tone: 2, mark: 'á', example: 'má', char: '麻', meaning: { ar: 'خدر / قنب', en: 'numb; hemp', zh: '麻' }, contour: 'M10 64 Q52 64 90 14', audioText: '麻，má，第二声', playText: 'má' },
    { tone: 3, mark: 'ǎ', example: 'mǎ', char: '马', meaning: { ar: 'حصان', en: 'horse', zh: '马' }, contour: 'M10 34 Q30 82 50 62 Q70 42 90 34', audioText: '马，mǎ，第三声', playText: 'mǎ' },
    { tone: 4, mark: 'à', example: 'mà', char: '骂', meaning: { ar: 'يوبّخ', en: 'scold', zh: '骂' }, contour: 'M10 14 L90 66', audioText: '骂，mà，第四声', playText: 'mà' }
  ];
  const TONE_QUIZ = [
    { id: 'tq1', tone: 1, audioText: '妈', example: 'mā' },
    { id: 'tq2', tone: 2, audioText: '麻', example: 'má' },
    { id: 'tq3', tone: 3, audioText: '马', example: 'mǎ' },
    { id: 'tq4', tone: 4, audioText: '骂', example: 'mà' }
  ];

  globalThis.Course = {SKILLS,QUESTIONS,PLACEMENT,STROKES,TONES,TONE_QUIZ,...{
 "units": [
  {
   "title": {
    "ar": "التحيات",
    "en": "Greetings",
    "zh": "问候"
   },
   "words": [
    [
     "مرحبًا",
     "Hello",
     "你好",
     "nǐ hǎo"
    ],
    [
     "صباح الخير",
     "Good morning",
     "早上好",
     "zǎoshang hǎo"
    ],
    [
     "شكرًا",
     "Thank you",
     "谢谢",
     "xièxie"
    ],
    [
     "عفوًا",
     "You're welcome",
     "不客气",
     "bú kèqi"
    ],
    [
     "آسف",
     "Sorry",
     "对不起",
     "duìbuqǐ"
    ],
    [
     "إلى اللقاء",
     "Goodbye",
     "再见",
     "zàijiàn"
    ]
   ],
   "i": 0
  },
  {
   "title": {
    "ar": "مدرستي",
    "en": "My school",
    "zh": "学校"
   },
   "words": [
    [
     "كتاب",
     "Book",
     "书",
     "shū"
    ],
    [
     "قلم رصاص",
     "Pencil",
     "铅笔",
     "qiānbǐ"
    ],
    [
     "حقيبة مدرسية",
     "Schoolbag",
     "书包",
     "shūbāo"
    ],
    [
     "معلّم",
     "Teacher",
     "老师",
     "lǎoshī"
    ],
    [
     "طالب",
     "Student",
     "学生",
     "xuésheng"
    ],
    [
     "مدرسة",
     "School",
     "学校",
     "xuéxiào"
    ]
   ],
   "i": 1
  },
  {
   "title": {
    "ar": "الألوان",
    "en": "Colours",
    "zh": "颜色"
   },
   "words": [
    [
     "أحمر",
     "Red",
     "红色",
     "hóngsè"
    ],
    [
     "أزرق",
     "Blue",
     "蓝色",
     "lánsè"
    ],
    [
     "أصفر",
     "Yellow",
     "黄色",
     "huángsè"
    ],
    [
     "أخضر",
     "Green",
     "绿色",
     "lǜsè"
    ],
    [
     "أبيض",
     "White",
     "白色",
     "báisè"
    ],
    [
     "أسود",
     "Black",
     "黑色",
     "hēisè"
    ]
   ],
   "i": 2
  },
  {
   "title": {
    "ar": "الحيوانات",
    "en": "Animals",
    "zh": "动物"
   },
   "words": [
    [
     "قط",
     "Cat",
     "猫",
     "māo"
    ],
    [
     "كلب",
     "Dog",
     "狗",
     "gǒu"
    ],
    [
     "أسد",
     "Lion",
     "狮子",
     "shīzi"
    ],
    [
     "طائر",
     "Bird",
     "鸟",
     "niǎo"
    ],
    [
     "سمكة",
     "Fish",
     "鱼",
     "yú"
    ],
    [
     "باندا",
     "Panda",
     "熊猫",
     "xióngmāo"
    ]
   ],
   "i": 3
  },
  {
   "title": {
    "ar": "عائلتي",
    "en": "Family",
    "zh": "家庭"
   },
   "words": [
    [
     "أبي",
     "Dad",
     "爸爸",
     "bàba"
    ],
    [
     "أمي",
     "Mom",
     "妈妈",
     "māma"
    ],
    [
     "أخي الأكبر",
     "Older brother",
     "哥哥",
     "gēge"
    ],
    [
     "أختي الكبرى",
     "Older sister",
     "姐姐",
     "jiějie"
    ],
    [
     "أخي الأصغر",
     "Younger brother",
     "弟弟",
     "dìdi"
    ],
    [
     "أختي الصغرى",
     "Younger sister",
     "妹妹",
     "mèimei"
    ]
   ],
   "i": 4
  },
  {
   "title": {
    "ar": "الطعام",
    "en": "Food",
    "zh": "食物"
   },
   "words": [
    [
     "ماء",
     "Water",
     "水",
     "shuǐ"
    ],
    [
     "تفاحة",
     "Apple",
     "苹果",
     "píngguǒ"
    ],
    [
     "خبز",
     "Bread",
     "面包",
     "miànbāo"
    ],
    [
     "حليب",
     "Milk",
     "牛奶",
     "niúnǎi"
    ],
    [
     "أرز مطبوخ",
     "Rice",
     "米饭",
     "mǐfàn"
    ],
    [
     "موز",
     "Banana",
     "香蕉",
     "xiāngjiāo"
    ]
   ],
   "i": 5
  },
  {
   "title": {
    "ar": "الأعداد",
    "en": "Numbers",
    "zh": "数字"
   },
   "words": [
    [
     "واحد",
     "One",
     "一",
     "yī"
    ],
    [
     "اثنان",
     "Two",
     "二",
     "èr"
    ],
    [
     "ثلاثة",
     "Three",
     "三",
     "sān"
    ],
    [
     "أربعة",
     "Four",
     "四",
     "sì"
    ],
    [
     "خمسة",
     "Five",
     "五",
     "wǔ"
    ],
    [
     "ستة",
     "Six",
     "六",
     "liù"
    ],
    [
     "سبعة",
     "Seven",
     "七",
     "qī"
    ],
    [
     "ثمانية",
     "Eight",
     "八",
     "bā"
    ],
    [
     "تسعة",
     "Nine",
     "九",
     "jiǔ"
    ],
    [
     "عشرة",
     "Ten",
     "十",
     "shí"
    ]
   ],
   "i": 6
  },
  {
   "title": {
    "ar": "أتحدّث",
    "en": "Let’s talk",
    "zh": "对话"
   },
   "words": [
    [
     "كيف حالك؟",
     "How are you?",
     "你好吗？",
     "nǐ hǎo ma"
    ],
    [
     "أنا بخير",
     "I'm fine.",
     "我很好。",
     "wǒ hěn hǎo"
    ],
    [
     "ما اسمك؟",
     "What's your name?",
     "你叫什么名字？",
     "nǐ jiào shénme míngzi"
    ],
    [
     "أنا من اليمن",
     "I'm from Yemen.",
     "我来自也门。",
     "wǒ láizì Yěmén"
    ],
    [
     "أحب القراءة",
     "I love reading.",
     "我喜欢看书。",
     "wǒ xǐhuan kàn shū"
    ],
    [
     "أريد أن أشرب ماءً",
     "I want to drink water.",
     "我想喝水。",
     "wǒ xiǎng hē shuǐ"
    ]
   ],
   "i": 7
  },
  {
   "title": {
    "ar": "الطقس",
    "en": "Weather",
    "zh": "天气"
   },
   "words": [
    [
     "الشمس",
     "Sun",
     "太阳",
     "tàiyáng"
    ],
    [
     "مطر",
     "Rain",
     "雨",
     "yǔ"
    ],
    [
     "ثلج",
     "Snow",
     "雪",
     "xuě"
    ],
    [
     "رياح",
     "Wind",
     "风",
     "fēng"
    ],
    [
     "حارّ",
     "Hot",
     "热",
     "rè"
    ],
    [
     "بارد",
     "Cold",
     "冷",
     "lěng"
    ]
   ],
   "i": 8
  },
  {
   "title": {
    "ar": "في الطريق",
    "en": "On the road",
    "zh": "路上"
   },
   "words": [
    [
     "حافلة",
     "Bus",
     "公共汽车",
     "gōnggòng qìchē"
    ],
    [
     "سيارة",
     "Car",
     "汽车",
     "qìchē"
    ],
    [
     "درّاجة",
     "Bicycle",
     "自行车",
     "zìxíngchē"
    ],
    [
     "قطار",
     "Train",
     "火车",
     "huǒchē"
    ],
    [
     "طائرة",
     "Airplane",
     "飞机",
     "fēijī"
    ],
    [
     "سفينة",
     "Ship",
     "船",
     "chuán"
    ]
   ],
   "i": 9
  },
  {
   "title": {
    "ar": "هواياتي",
    "en": "Hobbies",
    "zh": "爱好"
   },
   "words": [
    [
     "ألعب كرة القدم",
     "I play football.",
     "我踢足球。",
     "wǒ tī zúqiú"
    ],
    [
     "أرسم",
     "I draw.",
     "我画画。",
     "wǒ huàhuà"
    ],
    [
     "أسبح",
     "I swim.",
     "我游泳。",
     "wǒ yóuyǒng"
    ],
    [
     "أركض",
     "I run.",
     "我跑步。",
     "wǒ pǎobù"
    ],
    [
     "أغنّي",
     "I sing.",
     "我唱歌。",
     "wǒ chànggē"
    ],
    [
     "أقرأ كتابًا",
     "I read a book.",
     "我看书。",
     "wǒ kàn shū"
    ]
   ],
   "i": 10
  },
  {
   "title": {
    "ar": "يومي",
    "en": "My day",
    "zh": "我的一天"
   },
   "words": [
    [
     "أستيقظ",
     "I wake up.",
     "我醒来。",
     "wǒ xǐnglái"
    ],
    [
     "أنظّف أسناني",
     "I brush my teeth.",
     "我刷牙。",
     "wǒ shuā yá"
    ],
    [
     "أتناول الفطور",
     "I eat breakfast.",
     "我吃早饭。",
     "wǒ chī zǎofàn"
    ],
    [
     "أذهب للمدرسة",
     "I go to school.",
     "我去上学。",
     "wǒ qù shàngxué"
    ],
    [
     "أعود إلى البيت",
     "I go home.",
     "我回家。",
     "wǒ huí jiā"
    ],
    [
     "أنام",
     "I sleep.",
     "我睡觉。",
     "wǒ shuìjiào"
    ]
   ],
   "i": 11
  },
  {
   "title": {
    "ar": "من أنا؟",
    "en": "Who am I?",
    "zh": "我是谁"
   },
   "words": [
    [
     "أنا",
     "I",
     "我",
     "wǒ"
    ],
    [
     "أنت",
     "You",
     "你",
     "nǐ"
    ],
    [
     "هو",
     "He",
     "他",
     "tā"
    ],
    [
     "هي",
     "She",
     "她",
     "tā"
    ],
    [
     "اسم",
     "Name",
     "名字",
     "míngzi"
    ],
    [
     "صديق",
     "Friend",
     "朋友",
     "péngyou"
    ]
   ],
   "i": 12
  },
  {
   "title": {
    "ar": "عمري",
    "en": "My age",
    "zh": "年龄"
   },
   "words": [
    [
     "أحد عشر",
     "Eleven",
     "十一",
     "shíyī"
    ],
    [
     "اثنا عشر",
     "Twelve",
     "十二",
     "shí'èr"
    ],
    [
     "ثلاثة عشر",
     "Thirteen",
     "十三",
     "shísān"
    ],
    [
     "عشرون",
     "Twenty",
     "二十",
     "èrshí"
    ],
    [
     "سنة",
     "Year",
     "年",
     "nián"
    ],
    [
     "عيد ميلاد",
     "Birthday",
     "生日",
     "shēngrì"
    ]
   ],
   "i": 13
  },
  {
   "title": {
    "ar": "أقاربي",
    "en": "Relatives",
    "zh": "亲戚"
   },
   "words": [
    [
     "جدّي لأبي",
     "Grandpa on my dad's side",
     "爷爷",
     "yéye"
    ],
    [
     "جدّتي لأبي",
     "Grandma on my dad's side",
     "奶奶",
     "nǎinai"
    ],
    [
     "عمّي الأصغر من أبي",
     "Dad's younger brother",
     "叔叔",
     "shūshu"
    ],
    [
     "خالتي",
     "My mother's sister",
     "姨妈",
     "yímā"
    ],
    [
     "طفل",
     "Child",
     "孩子",
     "háizi"
    ],
    [
     "عائلة",
     "Family",
     "家庭",
     "jiātíng"
    ]
   ],
   "i": 14
  },
  {
   "title": {
    "ar": "غرف البيت",
    "en": "Rooms",
    "zh": "房间"
   },
   "words": [
    [
     "بيت",
     "Home",
     "家",
     "jiā"
    ],
    [
     "غرفة",
     "Room",
     "房间",
     "fángjiān"
    ],
    [
     "مطبخ",
     "Kitchen",
     "厨房",
     "chúfáng"
    ],
    [
     "غرفة نوم",
     "Bedroom",
     "卧室",
     "wòshì"
    ],
    [
     "حمّام",
     "Bathroom",
     "卫生间",
     "wèishēngjiān"
    ],
    [
     "غرفة جلوس",
     "Living room",
     "客厅",
     "kètīng"
    ]
   ],
   "i": 15
  },
  {
   "title": {
    "ar": "أشيائي",
    "en": "My things",
    "zh": "物品"
   },
   "words": [
    [
     "سرير",
     "Bed",
     "床",
     "chuáng"
    ],
    [
     "طاولة",
     "Table",
     "桌子",
     "zhuōzi"
    ],
    [
     "كرسي",
     "Chair",
     "椅子",
     "yǐzi"
    ],
    [
     "باب",
     "Door",
     "门",
     "mén"
    ],
    [
     "نافذة",
     "Window",
     "窗户",
     "chuānghu"
    ],
    [
     "مصباح",
     "Lamp",
     "灯",
     "dēng"
    ]
   ],
   "i": 16
  },
  {
   "title": {
    "ar": "أين هو؟",
    "en": "Where is it?",
    "zh": "在哪里"
   },
   "words": [
    [
     "فوق",
     "On top of",
     "上面",
     "shàngmiàn"
    ],
    [
     "تحت",
     "Under",
     "下面",
     "xiàmiàn"
    ],
    [
     "داخل",
     "Inside",
     "里面",
     "lǐmiàn"
    ],
    [
     "خارج",
     "Outside",
     "外面",
     "wàimiàn"
    ],
    [
     "بجانب",
     "Beside",
     "旁边",
     "pángbiān"
    ],
    [
     "خلف",
     "Behind",
     "后面",
     "hòumiàn"
    ]
   ],
   "i": 17
  },
  {
   "title": {
    "ar": "في الصف",
    "en": "In class",
    "zh": "课堂"
   },
   "words": [
    [
     "دفتر",
     "Notebook",
     "本子",
     "běnzi"
    ],
    [
     "مسطرة",
     "Ruler",
     "尺子",
     "chǐzi"
    ],
    [
     "ممحاة",
     "Eraser",
     "橡皮",
     "xiàngpí"
    ],
    [
     "سبّورة",
     "Blackboard",
     "黑板",
     "hēibǎn"
    ],
    [
     "قلم حبر جاف",
     "Ballpoint pen",
     "圆珠笔",
     "yuánzhūbǐ"
    ],
    [
     "زميل صف",
     "Classmate",
     "同学",
     "tóngxué"
    ]
   ],
   "i": 18
  },
  {
   "title": {
    "ar": "أفهم المعلّم",
    "en": "Understanding my teacher",
    "zh": "听懂老师"
   },
   "words": [
    [
     "افتح",
     "Open",
     "打开",
     "dǎkāi"
    ],
    [
     "أغلق",
     "Close",
     "关上",
     "guānshàng"
    ],
    [
     "استمع",
     "Listen",
     "听",
     "tīng"
    ],
    [
     "اكتب",
     "Write",
     "写",
     "xiě"
    ],
    [
     "اقرأ",
     "Read",
     "读",
     "dú"
    ],
    [
     "أجِب",
     "Answer",
     "回答",
     "huídá"
    ]
   ],
   "i": 19
  },
  {
   "title": {
    "ar": "ملابسي",
    "en": "Clothes",
    "zh": "衣服"
   },
   "words": [
    [
     "قميص",
     "Shirt",
     "衬衫",
     "chènshān"
    ],
    [
     "حذاء",
     "Shoe",
     "鞋",
     "xié"
    ],
    [
     "قبّعة",
     "Hat",
     "帽子",
     "màozi"
    ],
    [
     "سروال",
     "Pants",
     "裤子",
     "kùzi"
    ],
    [
     "جوارب",
     "Socks",
     "袜子",
     "wàzi"
    ],
    [
     "معطف",
     "Coat",
     "外套",
     "wàitào"
    ]
   ],
   "i": 20
  },
  {
   "title": {
    "ar": "مشاعري",
    "en": "Feelings",
    "zh": "感受"
   },
   "words": [
    [
     "سعيد",
     "Happy",
     "开心",
     "kāixīn"
    ],
    [
     "حزين",
     "Sad",
     "难过",
     "nánguò"
    ],
    [
     "متعب",
     "Tired",
     "累",
     "lèi"
    ],
    [
     "جائع",
     "Hungry",
     "饿",
     "è"
    ],
    [
     "عطشان",
     "Thirsty",
     "渴",
     "kě"
    ],
    [
     "خائف",
     "Scared",
     "害怕",
     "hàipà"
    ]
   ],
   "i": 21
  },
  {
   "title": {
    "ar": "جسمي",
    "en": "My body",
    "zh": "身体"
   },
   "words": [
    [
     "رأس",
     "Head",
     "头",
     "tóu"
    ],
    [
     "يد",
     "Hand",
     "手",
     "shǒu"
    ],
    [
     "عين",
     "Eye",
     "眼睛",
     "yǎnjing"
    ],
    [
     "أذن",
     "Ear",
     "耳朵",
     "ěrduo"
    ],
    [
     "أنف",
     "Nose",
     "鼻子",
     "bízi"
    ],
    [
     "فم",
     "Mouth",
     "嘴",
     "zuǐ"
    ]
   ],
   "i": 22
  },
  {
   "title": {
    "ar": "أصف الأشياء",
    "en": "Descriptions",
    "zh": "形容"
   },
   "words": [
    [
     "كبير",
     "Big",
     "大",
     "dà"
    ],
    [
     "صغير",
     "Small",
     "小",
     "xiǎo"
    ],
    [
     "طويل القامة",
     "Tall",
     "高",
     "gāo"
    ],
    [
     "قصير القامة",
     "Short in height",
     "矮",
     "ǎi"
    ],
    [
     "سريع",
     "Fast",
     "快",
     "kuài"
    ],
    [
     "بطيء",
     "Slow",
     "慢",
     "màn"
    ]
   ],
   "i": 23
  },
  {
   "title": {
    "ar": "في الحيّ",
    "en": "My neighbourhood",
    "zh": "社区"
   },
   "words": [
    [
     "مدينة",
     "City",
     "城市",
     "chéngshì"
    ],
    [
     "شارع",
     "Street",
     "街道",
     "jiēdào"
    ],
    [
     "حديقة عامة",
     "Park",
     "公园",
     "gōngyuán"
    ],
    [
     "مكتبة عامة",
     "Library",
     "图书馆",
     "túshūguǎn"
    ],
    [
     "متجر",
     "Shop",
     "商店",
     "shāngdiàn"
    ],
    [
     "مسجد",
     "Mosque",
     "清真寺",
     "qīngzhēnsì"
    ]
   ],
   "i": 24
  },
  {
   "title": {
    "ar": "الاتجاهات",
    "en": "Directions",
    "zh": "指路"
   },
   "words": [
    [
     "يسار",
     "Left",
     "左边",
     "zuǒbian"
    ],
    [
     "يمين",
     "Right",
     "右边",
     "yòubian"
    ],
    [
     "مباشرة للأمام",
     "Straight ahead",
     "一直往前",
     "yìzhí wǎng qián"
    ],
    [
     "انعطف",
     "Turn",
     "拐",
     "guǎi"
    ],
    [
     "تقاطع",
     "Intersection",
     "路口",
     "lùkǒu"
    ],
    [
     "الطريق",
     "Road",
     "路",
     "lù"
    ]
   ],
   "i": 25
  },
  {
   "title": {
    "ar": "رحلتي بالحافلة",
    "en": "By bus",
    "zh": "公交车"
   },
   "words": [
    [
     "محطّة حافلات",
     "Bus stop",
     "公交车站",
     "gōngjiāo chēzhàn"
    ],
    [
     "تذكرة",
     "Ticket",
     "票",
     "piào"
    ],
    [
     "سائق",
     "Driver",
     "司机",
     "sījī"
    ],
    [
     "راكب",
     "Passenger",
     "乘客",
     "chéngkè"
    ],
    [
     "اصعد للمركبة",
     "Get on",
     "上车",
     "shàng chē"
    ],
    [
     "انزل من المركبة",
     "Get off",
     "下车",
     "xià chē"
    ]
   ],
   "i": 26
  },
  {
   "title": {
    "ar": "في السوق",
    "en": "At the market",
    "zh": "市场"
   },
   "words": [
    [
     "سوق",
     "Market",
     "市场",
     "shìchǎng"
    ],
    [
     "خضار",
     "Vegetables",
     "蔬菜",
     "shūcài"
    ],
    [
     "طماطم",
     "Tomato",
     "西红柿",
     "xīhóngshì"
    ],
    [
     "بطاطس",
     "Potato",
     "土豆",
     "tǔdòu"
    ],
    [
     "جزر",
     "Carrot",
     "胡萝卜",
     "húluóbo"
    ],
    [
     "بصل",
     "Onion",
     "洋葱",
     "yángcōng"
    ]
   ],
   "i": 27
  },
  {
   "title": {
    "ar": "الفاكهة",
    "en": "Fruit",
    "zh": "水果"
   },
   "words": [
    [
     "برتقالة",
     "Orange",
     "橙子",
     "chéngzi"
    ],
    [
     "عنب",
     "Grapes",
     "葡萄",
     "pútao"
    ],
    [
     "بطيخ",
     "Watermelon",
     "西瓜",
     "xīguā"
    ],
    [
     "مانجو",
     "Mango",
     "芒果",
     "mángguǒ"
    ],
    [
     "ليمون",
     "Lemon",
     "柠檬",
     "níngméng"
    ],
    [
     "فراولة",
     "Strawberry",
     "草莓",
     "cǎoméi"
    ]
   ],
   "i": 28
  },
  {
   "title": {
    "ar": "في المكتبة",
    "en": "At the library",
    "zh": "图书馆"
   },
   "words": [
    [
     "رفّ كتب",
     "Bookshelf",
     "书架",
     "shūjià"
    ],
    [
     "قاموس",
     "Dictionary",
     "词典",
     "cídiǎn"
    ],
    [
     "بطاقة",
     "Card",
     "卡片",
     "kǎpiàn"
    ],
    [
     "أستعير",
     "Borrow",
     "借",
     "jiè"
    ],
    [
     "هادئ",
     "Quiet",
     "安静",
     "ānjìng"
    ],
    [
     "صفحة",
     "Page",
     "页",
     "yè"
    ]
   ],
   "i": 29
  },
  {
   "title": {
    "ar": "في المطعم",
    "en": "At a restaurant",
    "zh": "餐厅"
   },
   "words": [
    [
     "مطعم",
     "Restaurant",
     "餐厅",
     "cāntīng"
    ],
    [
     "قائمة طعام",
     "Menu",
     "菜单",
     "càidān"
    ],
    [
     "حساء",
     "Soup",
     "汤",
     "tāng"
    ],
    [
     "معكرونة صينية",
     "Noodles",
     "面条",
     "miàntiáo"
    ],
    [
     "لحم دجاج",
     "Chicken meat",
     "鸡肉",
     "jīròu"
    ],
    [
     "لحم بقر",
     "Beef",
     "牛肉",
     "niúròu"
    ]
   ],
   "i": 30
  },
  {
   "title": {
    "ar": "أطلب مشروبًا",
    "en": "Ordering drinks",
    "zh": "点饮料"
   },
   "words": [
    [
     "شاي",
     "Tea",
     "茶",
     "chá"
    ],
    [
     "عصير",
     "Juice",
     "果汁",
     "guǒzhī"
    ],
    [
     "كوب",
     "Cup",
     "杯子",
     "bēizi"
    ],
    [
     "زجاجة",
     "Bottle",
     "瓶子",
     "píngzi"
    ],
    [
     "سكّر",
     "Sugar",
     "糖",
     "táng"
    ],
    [
     "ثلج للمشروب",
     "Ice",
     "冰",
     "bīng"
    ]
   ],
   "i": 31
  },
  {
   "title": {
    "ar": "كيف أساعدك؟",
    "en": "Helping out",
    "zh": "帮忙"
   },
   "words": [
    [
     "يساعد",
     "Help",
     "帮助",
     "bāngzhù"
    ],
    [
     "يحمل باليد",
     "Carry by hand",
     "提",
     "tí"
    ],
    [
     "صندوق",
     "Box",
     "箱子",
     "xiāngzi"
    ],
    [
     "ثقيل",
     "Heavy",
     "重",
     "zhòng"
    ],
    [
     "خفيف الوزن",
     "Light in weight",
     "轻",
     "qīng"
    ],
    [
     "من فضلك",
     "Please",
     "请",
     "qǐng"
    ]
   ],
   "i": 32
  },
  {
   "title": {
    "ar": "عند الطبيب",
    "en": "At the clinic",
    "zh": "看病"
   },
   "words": [
    [
     "طبيب",
     "Doctor",
     "医生",
     "yīshēng"
    ],
    [
     "مستشفى",
     "Hospital",
     "医院",
     "yīyuàn"
    ],
    [
     "حمّى",
     "Fever",
     "发烧",
     "fāshāo"
    ],
    [
     "سعال",
     "Cough",
     "咳嗽",
     "késou"
    ],
    [
     "صداع",
     "Headache",
     "头疼",
     "tóuténg"
    ],
    [
     "يستريح",
     "Rest",
     "休息",
     "xiūxi"
    ]
   ],
   "i": 33
  },
  {
   "title": {
    "ar": "أبحث عن حقيبتي",
    "en": "Lost bag",
    "zh": "找书包"
   },
   "words": [
    [
     "يبحث عن",
     "Look for",
     "找",
     "zhǎo"
    ],
    [
     "يعثر على",
     "Find",
     "找到",
     "zhǎodào"
    ],
    [
     "يفقد",
     "Lose",
     "丢失",
     "diūshī"
    ],
    [
     "مفتاح",
     "Key",
     "钥匙",
     "yàoshi"
    ],
    [
     "هاتف محمول",
     "Mobile phone",
     "手机",
     "shǒujī"
    ],
    [
     "محفظة",
     "Wallet",
     "钱包",
     "qiánbāo"
    ]
   ],
   "i": 34
  },
  {
   "title": {
    "ar": "نزهة في الحديقة",
    "en": "At the park",
    "zh": "逛公园"
   },
   "words": [
    [
     "شجرة",
     "Tree",
     "树",
     "shù"
    ],
    [
     "زهرة",
     "Flower",
     "花",
     "huā"
    ],
    [
     "عشب",
     "Grass",
     "草",
     "cǎo"
    ],
    [
     "بحيرة",
     "Lake",
     "湖",
     "hú"
    ],
    [
     "جسر",
     "Bridge",
     "桥",
     "qiáo"
    ],
    [
     "مقعد طويل",
     "Bench",
     "长椅",
     "chángyǐ"
    ]
   ],
   "i": 35
  },
  {
   "title": {
    "ar": "متى؟",
    "en": "When?",
    "zh": "什么时候"
   },
   "words": [
    [
     "أمس",
     "Yesterday",
     "昨天",
     "zuótiān"
    ],
    [
     "اليوم",
     "Today",
     "今天",
     "jīntiān"
    ],
    [
     "غدًا",
     "Tomorrow",
     "明天",
     "míngtiān"
    ],
    [
     "الآن",
     "Now",
     "现在",
     "xiànzài"
    ],
    [
     "صباح",
     "Morning",
     "早上",
     "zǎoshang"
    ],
    [
     "مساء",
     "Evening",
     "晚上",
     "wǎnshang"
    ]
   ],
   "i": 36
  },
  {
   "title": {
    "ar": "الساعة",
    "en": "Time",
    "zh": "时间"
   },
   "words": [
    [
     "ساعة زمنية",
     "Hour",
     "小时",
     "xiǎoshí"
    ],
    [
     "دقيقة",
     "Minute",
     "分钟",
     "fēnzhōng"
    ],
    [
     "نصف",
     "Half",
     "半",
     "bàn"
    ],
    [
     "الظهر",
     "Noon",
     "中午",
     "zhōngwǔ"
    ],
    [
     "مبكّر",
     "Early",
     "早",
     "zǎo"
    ],
    [
     "متأخّر",
     "Late",
     "晚",
     "wǎn"
    ]
   ],
   "i": 37
  },
  {
   "title": {
    "ar": "أسبوعي",
    "en": "My week",
    "zh": "我的一周"
   },
   "words": [
    [
     "الاثنين",
     "Monday",
     "星期一",
     "xīngqīyī"
    ],
    [
     "الثلاثاء",
     "Tuesday",
     "星期二",
     "xīngqī'èr"
    ],
    [
     "الأربعاء",
     "Wednesday",
     "星期三",
     "xīngqīsān"
    ],
    [
     "الخميس",
     "Thursday",
     "星期四",
     "xīngqīsì"
    ],
    [
     "الجمعة",
     "Friday",
     "星期五",
     "xīngqīwǔ"
    ],
    [
     "السبت",
     "Saturday",
     "星期六",
     "xīngqīliù"
    ],
    [
     "الأحد",
     "Sunday",
     "星期天",
     "xīngqītiān"
    ]
   ],
   "i": 38
  },
  {
   "title": {
    "ar": "عاداتي",
    "en": "Habits",
    "zh": "习惯"
   },
   "words": [
    [
     "دائمًا",
     "Always",
     "总是",
     "zǒngshì"
    ],
    [
     "غالبًا",
     "Often",
     "经常",
     "jīngcháng"
    ],
    [
     "أحيانًا",
     "Sometimes",
     "有时候",
     "yǒushíhou"
    ],
    [
     "أبدًا مع النفي",
     "Never",
     "从不",
     "cóngbù"
    ],
    [
     "كل يوم",
     "Every day",
     "每天",
     "měitiān"
    ],
    [
     "كل أسبوع",
     "Every week",
     "每周",
     "měi zhōu"
    ]
   ],
   "i": 39
  },
  {
   "title": {
    "ar": "ماذا حدث؟",
    "en": "What happened?",
    "zh": "发生了什么"
   },
   "words": [
    [
     "ذهبتُ",
     "I went",
     "我去了",
     "wǒ qù le"
    ],
    [
     "رأيتُ",
     "I saw",
     "我看见了",
     "wǒ kànjiàn le"
    ],
    [
     "أكلتُ",
     "I ate",
     "我吃了",
     "wǒ chī le"
    ],
    [
     "اشتريتُ",
     "I bought",
     "我买了",
     "wǒ mǎi le"
    ],
    [
     "لعبتُ",
     "I played",
     "我玩了",
     "wǒ wán le"
    ],
    [
     "كتبتُ",
     "I wrote",
     "我写了",
     "wǒ xiě le"
    ]
   ],
   "i": 40
  },
  {
   "title": {
    "ar": "خطة الغد",
    "en": "Tomorrow",
    "zh": "明天的计划"
   },
   "words": [
    [
     "يخطّط",
     "Plan",
     "计划",
     "jìhuà"
    ],
    [
     "يسافر",
     "Travel",
     "旅行",
     "lǚxíng"
    ],
    [
     "يزور شخصًا",
     "Visit someone",
     "看望",
     "kànwàng"
    ],
    [
     "ينتظر",
     "Wait",
     "等",
     "děng"
    ],
    [
     "ينطلق",
     "Set out",
     "出发",
     "chūfā"
    ],
    [
     "يصل",
     "Arrive",
     "到达",
     "dàodá"
    ]
   ],
   "i": 41
  },
  {
   "title": {
    "ar": "أقارن",
    "en": "Comparisons",
    "zh": "比较"
   },
   "words": [
    [
     "أكبر حجمًا",
     "Bigger",
     "更大",
     "gèng dà"
    ],
    [
     "أصغر حجمًا",
     "Smaller",
     "更小",
     "gèng xiǎo"
    ],
    [
     "أسرع",
     "Faster",
     "更快",
     "gèng kuài"
    ],
    [
     "أبطأ",
     "Slower",
     "更慢",
     "gèng màn"
    ],
    [
     "أطول قامة",
     "Taller",
     "更高",
     "gèng gāo"
    ],
    [
     "أقصر قامة",
     "Shorter in height",
     "更矮",
     "gèng ǎi"
    ]
   ],
   "i": 42
  },
  {
   "title": {
    "ar": "دعوة صديق",
    "en": "Invitations",
    "zh": "邀请"
   },
   "words": [
    [
     "حفلة",
     "Party",
     "聚会",
     "jùhuì"
    ],
    [
     "يدعو",
     "Invite",
     "邀请",
     "yāoqǐng"
    ],
    [
     "ينضم",
     "Join",
     "参加",
     "cānjiā"
    ],
    [
     "معًا",
     "Together",
     "一起",
     "yìqǐ"
    ],
    [
     "مشغول",
     "Busy",
     "忙",
     "máng"
    ],
    [
     "لديه وقت",
     "Have time",
     "有空",
     "yǒu kòng"
    ]
   ],
   "i": 43
  },
  {
   "title": {
    "ar": "مغامرة في الطبيعة",
    "en": "Outdoors",
    "zh": "户外活动"
   },
   "words": [
    [
     "جبل",
     "Mountain",
     "山",
     "shān"
    ],
    [
     "بحر",
     "Sea",
     "海",
     "hǎi"
    ],
    [
     "نهر",
     "River",
     "河",
     "hé"
    ],
    [
     "غابة",
     "Forest",
     "森林",
     "sēnlín"
    ],
    [
     "جزيرة",
     "Island",
     "岛",
     "dǎo"
    ],
    [
     "سماء",
     "Sky",
     "天空",
     "tiānkōng"
    ]
   ],
   "i": 44
  },
  {
   "title": {
    "ar": "أرتب الخطوات",
    "en": "In sequence",
    "zh": "顺序"
   },
   "words": [
    [
     "أولًا",
     "First",
     "首先",
     "shǒuxiān"
    ],
    [
     "ثم",
     "Then",
     "然后",
     "ránhòu"
    ],
    [
     "أخيرًا",
     "Finally",
     "最后",
     "zuìhòu"
    ],
    [
     "يغسل",
     "Wash",
     "洗",
     "xǐ"
    ],
    [
     "يقطّع",
     "Cut",
     "切",
     "qiē"
    ],
    [
     "يخلط",
     "Mix",
     "搅拌",
     "jiǎobàn"
    ]
   ],
   "i": 45
  },
  {
   "title": {
    "ar": "عبر الهاتف",
    "en": "On the phone",
    "zh": "打电话"
   },
   "words": [
    [
     "يتصل هاتفيًا",
     "Make a phone call",
     "打电话",
     "dǎ diànhuà"
    ],
    [
     "رسالة قصيرة",
     "Text message",
     "短信",
     "duǎnxìn"
    ],
    [
     "يرسل",
     "Send",
     "发",
     "fā"
    ],
    [
     "يستلم",
     "Receive",
     "收到",
     "shōudào"
    ],
    [
     "صورة فوتوغرافية",
     "Photo",
     "照片",
     "zhàopiàn"
    ],
    [
     "رقم",
     "Number",
     "号码",
     "hàomǎ"
    ]
   ],
   "i": 46
  },
  {
   "title": {
    "ar": "مهاراتي",
    "en": "My skills",
    "zh": "技能"
   },
   "words": [
    [
     "يستطيع بعد تعلّم",
     "Know how to",
     "会",
     "huì"
    ],
    [
     "يتعلّم",
     "Learn",
     "学习",
     "xuéxí"
    ],
    [
     "يتدرّب",
     "Practice",
     "练习",
     "liànxí"
    ],
    [
     "يحاول",
     "Try",
     "尝试",
     "chángshì"
    ],
    [
     "ينجح",
     "Succeed",
     "成功",
     "chénggōng"
    ],
    [
     "يتذكّر",
     "Remember",
     "记得",
     "jìde"
    ]
   ],
   "i": 47
  },
  {
   "title": {
    "ar": "أشرح السبب",
    "en": "Reasons",
    "zh": "解释原因"
   },
   "words": [
    [
     "لأنّ",
     "Because",
     "因为",
     "yīnwèi"
    ],
    [
     "لذلك",
     "So",
     "所以",
     "suǒyǐ"
    ],
    [
     "لماذا",
     "Why",
     "为什么",
     "wèishénme"
    ],
    [
     "سبب",
     "Reason",
     "原因",
     "yuányīn"
    ],
    [
     "مهم",
     "Important",
     "重要",
     "zhòngyào"
    ],
    [
     "مفيد",
     "Useful",
     "有用",
     "yǒuyòng"
    ]
   ],
   "i": 48
  },
  {
   "title": {
    "ar": "ما أفضّله",
    "en": "Preferences",
    "zh": "偏好"
   },
   "words": [
    [
     "يفضّل",
     "Prefer",
     "更喜欢",
     "gèng xǐhuan"
    ],
    [
     "يختار",
     "Choose",
     "选择",
     "xuǎnzé"
    ],
    [
     "ممتع",
     "Interesting",
     "有趣",
     "yǒuqù"
    ],
    [
     "مملّ",
     "Boring",
     "无聊",
     "wúliáo"
    ],
    [
     "سهل",
     "Easy",
     "容易",
     "róngyì"
    ],
    [
     "صعب",
     "Difficult",
     "难",
     "nán"
    ]
   ],
   "i": 49
  },
  {
   "title": {
    "ar": "رأيي",
    "en": "My opinion",
    "zh": "观点"
   },
   "words": [
    [
     "أعتقد",
     "I think",
     "我觉得",
     "wǒ juéde"
    ],
    [
     "أوافق",
     "I agree",
     "我同意",
     "wǒ tóngyì"
    ],
    [
     "لا أوافق",
     "I disagree",
     "我不同意",
     "wǒ bù tóngyì"
    ],
    [
     "فكرة",
     "Idea",
     "主意",
     "zhǔyi"
    ],
    [
     "صحيح",
     "Correct",
     "对",
     "duì"
    ],
    [
     "خطأ",
     "Wrong",
     "错",
     "cuò"
    ]
   ],
   "i": 50
  },
  {
   "title": {
    "ar": "إذا حدث هذا",
    "en": "What if?",
    "zh": "如果"
   },
   "words": [
    [
     "إذا",
     "If",
     "如果",
     "rúguǒ"
    ],
    [
     "ربما",
     "Maybe",
     "也许",
     "yěxǔ"
    ],
    [
     "بالتأكيد",
     "Definitely",
     "一定",
     "yídìng"
    ],
    [
     "يبقى",
     "Stay",
     "待",
     "dāi"
    ],
    [
     "تمطر",
     "It rains",
     "下雨",
     "xià yǔ"
    ],
    [
     "مظلّة",
     "Umbrella",
     "雨伞",
     "yǔsǎn"
    ]
   ],
   "i": 51
  },
  {
   "title": {
    "ar": "حلّ مشكلة",
    "en": "Solutions",
    "zh": "解决问题"
   },
   "words": [
    [
     "مشكلة",
     "Problem",
     "问题",
     "wèntí"
    ],
    [
     "حلّ",
     "Solution",
     "解决办法",
     "jiějué bànfǎ"
    ],
    [
     "مكسور",
     "Broken",
     "坏了",
     "huài le"
    ],
    [
     "يصلح",
     "Repair",
     "修理",
     "xiūlǐ"
    ],
    [
     "يفحص",
     "Check",
     "检查",
     "jiǎnchá"
    ],
    [
     "مرّة أخرى",
     "Again",
     "再一次",
     "zài yí cì"
    ]
   ],
   "i": 52
  },
  {
   "title": {
    "ar": "أعمل مع فريق",
    "en": "Teamwork",
    "zh": "合作"
   },
   "words": [
    [
     "فريق",
     "Team",
     "队伍",
     "duìwǔ"
    ],
    [
     "مباراة",
     "Match",
     "比赛",
     "bǐsài"
    ],
    [
     "يفوز",
     "Win",
     "赢",
     "yíng"
    ],
    [
     "يخسر",
     "Lose a game",
     "输",
     "shū"
    ],
    [
     "يتعاون",
     "Work together",
     "合作",
     "hézuò"
    ],
    [
     "يشجّع",
     "Encourage",
     "鼓励",
     "gǔlì"
    ]
   ],
   "i": 53
  },
  {
   "title": {
    "ar": "البيئة",
    "en": "Our environment",
    "zh": "环境"
   },
   "words": [
    [
     "بيئة",
     "Environment",
     "环境",
     "huánjìng"
    ],
    [
     "نظيف",
     "Clean",
     "干净",
     "gānjìng"
    ],
    [
     "متّسخ",
     "Dirty",
     "脏",
     "zāng"
    ],
    [
     "نفايات",
     "Trash",
     "垃圾",
     "lājī"
    ],
    [
     "يحمي",
     "Protect",
     "保护",
     "bǎohù"
    ],
    [
     "يوفّر الموارد",
     "Conserve",
     "节约",
     "jiéyuē"
    ]
   ],
   "i": 54
  },
  {
   "title": {
    "ar": "أبحث وأتعلّم",
    "en": "Research",
    "zh": "研究"
   },
   "words": [
    [
     "حاسوب",
     "Computer",
     "电脑",
     "diànnǎo"
    ],
    [
     "إنترنت",
     "Internet",
     "互联网",
     "hùliánwǎng"
    ],
    [
     "موقع إلكتروني",
     "Website",
     "网站",
     "wǎngzhàn"
    ],
    [
     "درس",
     "Lesson",
     "课",
     "kè"
    ],
    [
     "لغة",
     "Language",
     "语言",
     "yǔyán"
    ],
    [
     "قاموس",
     "Dictionary",
     "词典",
     "cídiǎn"
    ]
   ],
   "i": 55
  },
  {
   "title": {
    "ar": "رسالة قصيرة",
    "en": "Short messages",
    "zh": "留言"
   },
   "words": [
    [
     "رسالة ورقية",
     "Letter",
     "信",
     "xìn"
    ],
    [
     "يكتب رسالة إلى",
     "Write a letter to",
     "写信给",
     "xiě xìn gěi"
    ],
    [
     "يشتاق إلى",
     "Miss someone",
     "想念",
     "xiǎngniàn"
    ],
    [
     "قريبًا",
     "Soon",
     "很快",
     "hěn kuài"
    ],
    [
     "يأمل",
     "Hope",
     "希望",
     "xīwàng"
    ],
    [
     "أخبار",
     "News",
     "消息",
     "xiāoxi"
    ]
   ],
   "i": 56
  },
  {
   "title": {
    "ar": "أحكي قصة",
    "en": "Telling stories",
    "zh": "讲故事"
   },
   "words": [
    [
     "قصة",
     "Story",
     "故事",
     "gùshi"
    ],
    [
     "فجأة",
     "Suddenly",
     "突然",
     "tūrán"
    ],
    [
     "في البداية",
     "At first",
     "一开始",
     "yì kāishǐ"
    ],
    [
     "بعد ذلك",
     "After that",
     "后来",
     "hòulái"
    ],
    [
     "في النهاية",
     "In the end",
     "最终",
     "zuìzhōng"
    ],
    [
     "يكتشف",
     "Discover",
     "发现",
     "fāxiàn"
    ]
   ],
   "i": 57
  },
  {
   "title": {
    "ar": "بلدي وثقافتي",
    "en": "Culture",
    "zh": "文化"
   },
   "words": [
    [
     "اليمن",
     "Yemen",
     "也门",
     "Yěmén"
    ],
    [
     "الصين",
     "China",
     "中国",
     "Zhōngguó"
    ],
    [
     "عاصمة",
     "Capital city",
     "首都",
     "shǒudū"
    ],
    [
     "تاريخ",
     "History",
     "历史",
     "lìshǐ"
    ],
    [
     "ثقافة",
     "Culture",
     "文化",
     "wénhuà"
    ],
    [
     "قديم",
     "Ancient",
     "古老",
     "gǔlǎo"
    ]
   ],
   "i": 58
  },
  {
   "title": {
    "ar": "حلمي",
    "en": "Dreams",
    "zh": "梦想"
   },
   "words": [
    [
     "حُلم",
     "Dream",
     "梦想",
     "mèngxiǎng"
    ],
    [
     "مستقبل",
     "Future",
     "未来",
     "wèilái"
    ],
    [
     "مهندس",
     "Engineer",
     "工程师",
     "gōngchéngshī"
    ],
    [
     "طيّار",
     "Pilot",
     "飞行员",
     "fēixíngyuán"
    ],
    [
     "عالِم",
     "Scientist",
     "科学家",
     "kēxuéjiā"
    ],
    [
     "يصبح",
     "Become",
     "成为",
     "chéngwéi"
    ]
   ],
   "i": 59
  }
 ],
 "stages": [
  {
   "ar": "انطلاقتي",
   "en": "First steps",
   "zh": "第一步"
  },
  {
   "ar": "عالمي الصغير",
   "en": "My little world",
   "zh": "我的小世界"
  },
  {
   "ar": "في المدينة",
   "en": "In the city",
   "zh": "在城里"
  },
  {
   "ar": "أحكي وأخطّط",
   "en": "Stories & plans",
   "zh": "故事与计划"
  },
  {
   "ar": "صوتي ورأيي",
   "en": "My voice",
   "zh": "我的观点"
  }
 ],
 "letters": [
  "Apple",
  "Ball",
  "Cat",
  "Dog",
  "Egg",
  "Fish",
  "Goat",
  "Hat",
  "Ice",
  "Jam",
  "Kite",
  "Lion",
  "Moon",
  "Nest",
  "Orange",
  "Pen",
  "Queen",
  "Rabbit",
  "Sun",
  "Tree",
  "Umbrella",
  "Van",
  "Water",
  "Box",
  "Yellow",
  "Zebra"
 ],
 "abc": [
  "تفاحة",
  "كرة",
  "قط",
  "كلب",
  "بيضة",
  "سمكة",
  "ماعز",
  "قبعة",
  "ثلج",
  "مربّى",
  "طائرة_ورقية",
  "أسد",
  "قمر",
  "عشّ",
  "برتقالة",
  "قلم",
  "ملكة",
  "أرنب",
  "شمس",
  "شجرة",
  "مظلة",
  "شاحنة_صغيرة",
  "ماء",
  "صندوق",
  "أصفر",
  "حمار_وحشي"
 ],
 "stories": [
  {
   "title": {
    "ar": "حقيبة ليلى",
    "en": "Layla’s bag",
    "zh": "蕾拉的书包"
   },
   "task": "صف حقيبتك واذكر شيئين فيها.",
   "lines": [
    [
     "هذه ليلى. حقيبتها زرقاء.",
     "This is Layla. Her schoolbag is blue.",
     "这是蕾拉。她的书包是蓝色的。",
     "zhè shì Lěilā. tā de shūbāo shì lánsè de"
    ],
    [
     "في الحقيبة كتابان وتفاحة.",
     "There are two books and an apple in the bag.",
     "书包里有两本书和一个苹果。",
     "shūbāo lǐ yǒu liǎng běn shū hé yí ge píngguǒ"
    ],
    [
     "التفاحة لأخيها الصغير.",
     "The apple is for her little brother.",
     "苹果是给她弟弟的。",
     "píngguǒ shì gěi tā dìdi de"
    ]
   ],
   "qs": [
    [
     "ما لون الحقيبة؟",
     "أزرق",
     "أحمر",
     "أصفر"
    ],
    [
     "كم كتابًا فيها؟",
     "اثنان",
     "واحد",
     "ثلاثة"
    ],
    [
     "لمن التفاحة؟",
     "لأخيها الصغير",
     "للمعلّم",
     "لأختها"
    ]
   ]
  },
  {
   "title": {
    "ar": "يوم مشمس",
    "en": "A sunny day",
    "zh": "晴天"
   },
   "task": "قل كيف هو الطقس اليوم واذكر نشاطًا تحبّه.",
   "lines": [
    [
     "اليوم مشمس. أذهب إلى الحديقة مع أبي.",
     "It is sunny today. I go to the park with Dad.",
     "今天是晴天。我和爸爸去公园。",
     "jīntiān shì qíngtiān. wǒ hé bàba qù gōngyuán"
    ],
    [
     "أبي يركب دراجته وأنا أركض.",
     "Dad rides his bike and I run.",
     "爸爸骑自行车，我跑步。",
     "bàba qí zìxíngchē, wǒ pǎobù"
    ],
    [
     "نشرب الماء ثم نعود إلى البيت.",
     "We drink water and then go home.",
     "我们喝水，然后回家。",
     "wǒmen hē shuǐ, ránhòu huí jiā"
    ]
   ],
   "qs": [
    [
     "من ذهب معي؟",
     "أبي",
     "أمي",
     "أختي"
    ],
    [
     "ماذا أفعل في الحديقة؟",
     "أركض",
     "أسبح",
     "أرسم"
    ],
    [
     "ماذا نفعل قبل العودة؟",
     "نشرب الماء",
     "نأكل الخبز",
     "نقرأ"
    ]
   ]
  },
  {
   "title": {
    "ar": "زيـارة صديق",
    "en": "Visiting a friend",
    "zh": "拜访朋友"
   },
   "task": "عرّف بنفسك واذكر عمرك وصف مكان شيء في غرفتك.",
   "lines": [
    [
     "اسمي سامي وعمري أحد عشر عامًا.",
     "My name is Sami. I am eleven years old.",
     "我叫萨米，今年十一岁。",
     "wǒ jiào Sàmǐ, jīnnián shíyī suì"
    ],
    [
     "هذا صديقي علي. منزله بجانب مدرستنا.",
     "This is my friend Ali. His home is beside our school.",
     "这是我的朋友阿里。他家在我们学校旁边。",
     "zhè shì wǒ de péngyou Ālǐ. tā jiā zài wǒmen xuéxiào pángbiān"
    ],
    [
     "نقرأ الكتب في غرفته. قطّه ينام تحت الطاولة.",
     "We read books in his room. His cat sleeps under the table.",
     "我们在他的房间里看书。他的猫在桌子下面睡觉。",
     "wǒmen zài tā de fángjiān lǐ kàn shū. tā de māo zài zhuōzi xiàmiàn shuìjiào"
    ]
   ],
   "qs": [
    [
     "كم عمر سامي؟",
     "١١",
     "١٠",
     "١٢"
    ],
    [
     "أين بيت علي؟",
     "بجانب المدرسة",
     "خلف السوق",
     "بجانب البحر"
    ],
    [
     "من تحت الطاولة؟",
     "القط",
     "سامي",
     "علي"
    ]
   ]
  },
  {
   "title": {
    "ar": "المسطرة المفقودة",
    "en": "The missing ruler",
    "zh": "丢失的尺子"
   },
   "task": "صف ثلاثة أشياء تستخدمها في الصف وأين تضعها.",
   "lines": [
    [
     "أحتاج إلى مسطرة طويلة لأرسم بيتًا.",
     "I need a long ruler to draw a house.",
     "我需要一把长尺子来画房子。",
     "wǒ xūyào yì bǎ cháng chǐzi lái huà fángzi"
    ],
    [
     "أفتح حقيبتي، لكنني لا أجد إلا دفترًا وقلمَ رصاصٍ.",
     "I open my bag, but I only find a notebook and a pencil.",
     "我打开书包，但只找到一个本子和一支铅笔。",
     "wǒ dǎkāi shūbāo, dàn zhǐ zhǎodào yí ge běnzi hé yì zhī qiānbǐ"
    ],
    [
     "يشير زميلي إلى النافذة. مسطرتي هناك!",
     "My classmate points to the window. My ruler is there!",
     "同学指着窗户。我的尺子在那里！",
     "tóngxué zhǐzhe chuānghu. wǒ de chǐzi zài nàlǐ"
    ]
   ],
   "qs": [
    [
     "ماذا أريد أن أرسم؟",
     "بيتًا",
     "شجرة",
     "قطًا"
    ],
    [
     "ما الذي لم يكن في الحقيبة؟",
     "المسطرة",
     "الدفتر",
     "قلم الرصاص"
    ],
    [
     "من ساعدني؟",
     "زميلي",
     "جدّي",
     "المعلّم"
    ]
   ]
  },
  {
   "title": {
    "ar": "رحلة إلى السوق",
    "en": "Market day",
    "zh": "去市场"
   },
   "task": "اذكر ثلاث فواكه تحبها.",
   "lines": [
    [
     "يوم الجمعة ذهبت إلى السوق بالحافلة مع أمّي.",
     "On Friday I took the bus to the market with Mom.",
     "星期五，我和妈妈坐公交车去了市场。",
     "xīngqīwǔ, wǒ hé māma zuò gōngjiāochē qù le shìchǎng"
    ],
    [
     "أردت المانجو لكن ثمنها كان غاليًا.",
     "I wanted mangoes, but they were expensive.",
     "我想买芒果，但是芒果太贵了。",
     "wǒ xiǎng mǎi mángguǒ, dànshì mángguǒ tài guì le"
    ],
    [
     "اشترينا البرتقال بدلًا منها. ساعدت أمّي في حمل الكيس.",
     "We bought oranges instead. I helped Mom carry the bag.",
     "我们买了橙子。我帮妈妈提袋子。",
     "wǒmen mǎi le chéngzi. wǒ bāng māma tí dàizi"
    ]
   ],
   "qs": [
    [
     "كيف ذهبنا؟",
     "بالحافلة",
     "سيرًا",
     "بالقطار"
    ],
    [
     "لماذا تركنا المانجو؟",
     "ثمنها غالٍ",
     "لم نجدها",
     "كانت صغيرة"
    ],
    [
     "ماذا اشترينا؟",
     "البرتقال",
     "المانجو",
     "التفاح"
    ]
   ]
  },
  {
   "title": {
    "ar": "أين المكتبة؟",
    "en": "Where is the library?",
    "zh": "图书馆在哪"
   },
   "task": "اشرح لصديق طريقًا خياليًا إلى مكتبة باستخدام ثلاث خطوات.",
   "lines": [
    [
     "سألت السائق عن الطريق إلى المكتبة.",
     "I asked the driver how to get to the library.",
     "我问司机怎么去图书馆。",
     "wǒ wèn sījī zěnme qù túshūguǎn"
    ],
    [
     "قال لي أن أنزل في المحطة التالية ثم أنعطف يمينًا.",
     "He told me to get off at the next stop and turn right.",
     "他让我在下一站下车，然后往右拐。",
     "tā ràng wǒ zài xià yí zhàn xià chē, ránhòu wǎng yòu guǎi"
    ],
    [
     "وجدت المكتبة بين مطعم وحديقة. استعرت كتابًا عن الحيوانات.",
     "I found the library between a restaurant and a park. I borrowed a book about animals.",
     "我在餐厅和公园之间找到了图书馆。我借了一本关于动物的书。",
     "wǒ zài cāntīng hé gōngyuán zhījiān zhǎodào le túshūguǎn. wǒ jiè le yì běn guānyú dòngwù de shū"
    ]
   ],
   "qs": [
    [
     "من أعطاني التعليمات؟",
     "السائق",
     "صديقي",
     "بائع"
    ],
    [
     "إلى أين انعطفت؟",
     "يمينًا",
     "يسارًا",
     "عدت للخلف"
    ],
    [
     "ما موضوع الكتاب؟",
     "الحيوانات",
     "الطبخ",
     "المدن"
    ]
   ]
  },
  {
   "title": {
    "ar": "موعد تغيّر",
    "en": "A change of plans",
    "zh": "计划变了"
   },
   "task": "احكِ عمّا فعلته أمس ثم اذكر خطتك غدًا وخطة بديلة.",
   "lines": [
    [
     "أمس اتفقنا على لعب الكرة في السابعة والنصف صباحًا.",
     "Yesterday we agreed to play football at seven thirty in the morning.",
     "昨天我们说好早上七点半踢足球。",
     "zuótiān wǒmen shuōhǎo zǎoshang qī diǎn bàn tī zúqiú"
    ],
    [
     "لكن المطر كان غزيرًا هذا الصباح، فأرسل لي صديقي رسالة.",
     "But it rained heavily this morning, so my friend sent me a message.",
     "可是今天早上下了大雨，所以朋友给我发了短信。",
     "kěshì jīntiān zǎoshang xià le dà yǔ, suǒyǐ péngyou gěi wǒ fā le duǎnxìn"
    ],
    [
     "اقترح أن نلتقي بعد الظهر. إذا لم يتوقف المطر فسنلعب الشطرنج في بيته.",
     "He suggested meeting in the afternoon. If the rain doesn't stop, we'll play chess at his house.",
     "他建议下午见面。如果雨不停，我们就在他家下棋。",
     "tā jiànyì xiàwǔ jiànmiàn. rúguǒ yǔ bù tíng, wǒmen jiù zài tā jiā xià qí"
    ]
   ],
   "qs": [
    [
     "متى كان الموعد الأول؟",
     "٧ ونصف صباحًا",
     "٧ مساءً",
     "ظهرًا"
    ],
    [
     "لماذا تغيّر الموعد؟",
     "المطر",
     "المرض",
     "الدراسة"
    ],
    [
     "ما الخطة البديلة إن استمر المطر؟",
     "اللعب في البيت",
     "السباحة",
     "كرة القدم"
    ]
   ]
  },
  {
   "title": {
    "ar": "رحلة إلى الجبل",
    "en": "A mountain trip",
    "zh": "爬山"
   },
   "task": "قارن بين الجبل والبحر ثم احكِ رحلة في أربع جمل مرتّبة.",
   "lines": [
    [
     "كنتُ قد زرت شاطئ البحر مرّتين، لكنني لم أصعد جبلًا من قبل.",
     "I had been to the seaside twice, but I had never climbed a mountain.",
     "以前我去过两次海边，但从来没爬过山。",
     "yǐqián wǒ qù guo liǎng cì hǎibiān, dàn cónglái méi pá guo shān"
    ],
    [
     "السبت الماضي انطلقنا مبكّرين. كان الطريق أطول ممّا توقّعت.",
     "Last Saturday we set out early. The road was longer than I expected.",
     "上星期六我们很早就出发了。路比我想的长。",
     "shàng xīngqīliù wǒmen hěn zǎo jiù chūfā le. lù bǐ wǒ xiǎng de cháng"
    ],
    [
     "توقّفنا لنستريح ثم وصلنا إلى القمّة. صوّرت النهر وأرسلت الصورة لجدّي.",
     "We stopped to rest and then reached the top. I took a photo of the river and sent it to Grandpa.",
     "我们休息了一会儿，然后到了山顶。我拍了一张河的照片，发给了爷爷。",
     "wǒmen xiūxi le yíhuìr, ránhòu dào le shāndǐng. wǒ pāi le yì zhāng hé de zhàopiàn, fā gěi le yéye"
    ]
   ],
   "qs": [
    [
     "أيّ تجربة كانت جديدة؟",
     "صعود الجبل",
     "زيارة البحر",
     "التصوير"
    ],
    [
     "كيف كان الطريق مقارنةً بتوقعي؟",
     "أطول",
     "أقصر",
     "كما توقعت"
    ],
    [
     "مَن تلقّى الصورة؟",
     "جدّي",
     "أبي",
     "صديقي"
    ]
   ]
  },
  {
   "title": {
    "ar": "فكرة لفريقنا",
    "en": "One team, one idea",
    "zh": "团队的想法"
   },
   "task": "اعرض مشكلة في المدرسة واقترح حلّين. اختر أحدهما واشرح السبب.",
   "lines": [
    [
     "بعد المباراة رأينا زجاجات فارغة كثيرة في الملعب.",
     "After the match we saw many empty bottles on the field.",
     "比赛结束后，我们看到球场上有很多空瓶子。",
     "bǐsài jiéshù hòu, wǒmen kàndào qiúchǎng shang yǒu hěn duō kōng píngzi"
    ],
    [
     "قال بعض الأصدقاء إن التنظيف صعب لأن الملعب كبير.",
     "Some friends said cleaning was difficult because the field was big.",
     "有些朋友说，球场很大，打扫起来很难。",
     "yǒuxiē péngyou shuō, qiúchǎng hěn dà, dǎsǎo qǐlái hěn nán"
    ],
    [
     "اقترحت أن تعمل كل مجموعة في جزء صغير. وافق الجميع وأنهينا العمل في عشر دقائق.",
     "I suggested that each group clean a small area. Everyone agreed, and we finished in ten minutes.",
     "我建议每组打扫一小块地方。大家都同意了，我们十分钟就做完了。",
     "wǒ jiànyì měi zǔ dǎsǎo yì xiǎo kuài dìfang. dàjiā dōu tóngyì le, wǒmen shí fēnzhōng jiù zuòwán le"
    ],
    [
     "في المرّة القادمة سنحضر زجاجاتنا الخاصة ونأخذها معنا بعد اللعب.",
     "Next time we'll bring our own bottles and take them home after the game.",
     "下次我们会自己带水瓶，踢完球再把水瓶带回家。",
     "xià cì wǒmen huì zìjǐ dài shuǐpíng, tī wán qiú zài bǎ shuǐpíng dài huí jiā"
    ]
   ],
   "qs": [
    [
     "ما سبب اعتراض بعض الأصدقاء؟",
     "مساحة الملعب",
     "قلّة الزجاجات",
     "بداية المباراة"
    ],
    [
     "كيف حلّ الفريق المشكلة؟",
     "قسّم العمل",
     "أجّل العمل",
     "ترك المكان"
    ],
    [
     "أيّ فكرة تمنع تكرار المشكلة؟",
     "إعادة الزجاجات للبيت",
     "اللعب بسرعة",
     "تغيير الموعد"
    ]
   ]
  },
  {
   "title": {
    "ar": "رسالة من صنعاء",
    "en": "A letter from Sana’a",
    "zh": "来自萨那的信"
   },
   "task": "أجب عن الرسالة بخمس جمل. عرّف بنفسك، صف مدينتك، احكِ شيئًا فعلته، واشرح حلمك وسببه.",
   "lines": [
    [
     "صديقي العزيز، سألتني في رسالتك لماذا أريد أن أصبح مهندسًا.",
     "Dear friend, in your letter you asked why I want to become an engineer.",
     "亲爱的朋友，你在信里问我为什么想成为工程师。",
     "qīn'ài de péngyou, nǐ zài xìn lǐ wèn wǒ wèishénme xiǎng chéngwéi gōngchéngshī"
    ],
    [
     "أحب بيوت صنعاء القديمة. كلّما مشيت مع جدّي حكى لي قصّة عن أحدها.",
     "I love the old houses of Sanaa. Every time I walk with Grandpa, he tells me a story about one of them.",
     "我喜欢萨那的老房子。每次和爷爷散步，他都会给我讲一座老房子的故事。",
     "wǒ xǐhuan Sànà de lǎo fángzi. měi cì hé yéye sànbù, tā dōu huì gěi wǒ jiǎng yí zuò lǎo fángzi de gùshi"
    ],
    [
     "أريد أن أتعلّم كيف أحمي هذه البيوت وأبني مدارس جديدة أيضًا.",
     "I want to learn how to protect these houses and build new schools too.",
     "我想学习怎样保护这些房子，也想建新的学校。",
     "wǒ xiǎng xuéxí zěnyàng bǎohù zhèxiē fángzi, yě xiǎng jiàn xīn de xuéxiào"
    ],
    [
     "رسمت أمس مدرسة صغيرة. سأرسل لك الرسم غدًا. ما حلمك أنت؟",
     "Yesterday I drew a small school. I'll send you the drawing tomorrow. What is your dream?",
     "昨天我画了一所很小的学校。明天我会把画发给你。你的梦想是什么？",
     "zuótiān wǒ huà le yì suǒ hěn xiǎo de xuéxiào. míngtiān wǒ huì bǎ huà fā gěi nǐ. nǐ de mèngxiǎng shì shénme"
    ]
   ],
   "qs": [
    [
     "من يروي قصص البيوت؟",
     "الجدّ",
     "المهندس",
     "الصديق"
    ],
    [
     "لماذا اختار الكاتب الهندسة؟",
     "ليحمي البيوت ويبني مدارس",
     "ليسافر كثيرًا",
     "ليصبح معلّمًا"
    ],
    [
     "ماذا يعد أن يرسل غدًا؟",
     "رسم مدرسة",
     "صورة جدّه",
     "مفتاح بيت"
    ]
   ]
  }
 ],
 "scenes": [
  [
   "صباح الخير يا معلّمي!",
   "Good morning, teacher!",
   "老师 早上 好",
   "lǎoshī zǎoshang hǎo"
  ],
  [
   "هذا كتابي.",
   "This is my book.",
   "这 是 我 的 书",
   "zhè shì wǒ de shū"
  ],
  [
   "أنا أحب اللون الأزرق.",
   "I like blue.",
   "我 喜欢 蓝色",
   "wǒ xǐhuan lánsè"
  ],
  [
   "لديّ قطّ.",
   "I have a cat.",
   "我 有 一只 猫",
   "wǒ yǒu yì zhī māo"
  ],
  [
   "أحبّ أمّي.",
   "I love my mom.",
   "我 爱 妈妈",
   "wǒ ài māma"
  ],
  [
   "أريد أن آكل تفاحة.",
   "I want to eat an apple.",
   "我 想 吃 一个 苹果",
   "wǒ xiǎng chī yí ge píngguǒ"
  ],
  [
   "عندي ثلاثة كتب.",
   "I have three books.",
   "我 有 三 本 书",
   "wǒ yǒu sān běn shū"
  ],
  [
   "أنا من اليمن.",
   "I am from Yemen.",
   "我 来自 也门",
   "wǒ láizì Yěmén"
  ],
  [
   "الجوّ حارّ اليوم.",
   "It is hot today.",
   "今天 天气 很 热",
   "jīntiān tiānqì hěn rè"
  ],
  [
   "أنا أركب الدرّاجة.",
   "I ride a bike.",
   "我 骑 自行车",
   "wǒ qí zìxíngchē"
  ],
  [
   "أحب لعب كرة القدم.",
   "I love playing football.",
   "我 喜欢 踢 足球",
   "wǒ xǐhuan tī zúqiú"
  ],
  [
   "أذهب إلى المدرسة صباحًا.",
   "I go to school in the morning.",
   "我 早上 去 上学",
   "wǒ zǎoshang qù shàngxué"
  ],
  [
   "اسمي علي.",
   "My name is Ali.",
   "我 叫 阿里",
   "wǒ jiào Ālǐ"
  ],
  [
   "عمري أحد عشر عامًا.",
   "I am eleven years old.",
   "我 十一 岁 了",
   "wǒ shíyī suì le"
  ],
  [
   "هذا جدّي.",
   "This is my grandfather.",
   "这 是 我 爷爷",
   "zhè shì wǒ yéye"
  ],
  [
   "إنها في المطبخ.",
   "She is in the kitchen.",
   "她 在 厨房",
   "tā zài chúfáng"
  ],
  [
   "يوجد سرير في غرفتي.",
   "There is a bed in my room.",
   "我 的 房间 里 有 一张 床",
   "wǒ de fángjiān lǐ yǒu yì zhāng chuáng"
  ],
  [
   "القط تحت الكرسي.",
   "The cat is under the chair.",
   "猫 在 椅子 下面",
   "māo zài yǐzi xiàmiàn"
  ],
  [
   "أحتاج إلى ممحاة.",
   "I need an eraser.",
   "我 需要 一块 橡皮",
   "wǒ xūyào yí kuài xiàngpí"
  ],
  [
   "نعم، أستطيع قراءته.",
   "Yes, I can read it.",
   "我 能 读 这个",
   "wǒ néng dú zhège"
  ],
  [
   "أرتدي قميصًا أبيض.",
   "I am wearing a white shirt.",
   "我 穿着 一件 白 衬衫",
   "wǒ chuānzhe yí jiàn bái chènshān"
  ],
  [
   "أنا متعب جدًّا.",
   "I am very tired.",
   "我 很 累",
   "wǒ hěn lèi"
  ],
  [
   "لديّ عينان.",
   "I have two eyes.",
   "我 有 两只 眼睛",
   "wǒ yǒu liǎng zhī yǎnjing"
  ],
  [
   "كلبي صغير جدًّا.",
   "My dog is very small.",
   "我 的 狗 很 小",
   "wǒ de gǒu hěn xiǎo"
  ],
  [
   "أنا ذاهب إلى المكتبة.",
   "I am going to the library.",
   "我 去 图书馆",
   "wǒ qù túshūguǎn"
  ],
  [
   "انعطف يسارًا عند التقاطع.",
   "Turn left at the intersection.",
   "在 路口 往 左 拐",
   "zài lùkǒu wǎng zuǒ guǎi"
  ],
  [
   "ننزل في المحطة التالية.",
   "We get off at the next stop.",
   "我们 在 下一站 下车",
   "wǒmen zài xià yí zhàn xià chē"
  ],
  [
   "أريد شراء بعض الخضار.",
   "I want to buy some vegetables.",
   "我 想 买 一些 蔬菜",
   "wǒ xiǎng mǎi yìxiē shūcài"
  ],
  [
   "أحب المانجو أكثر شيء.",
   "I like mangoes best.",
   "我 最 喜欢 芒果",
   "wǒ zuì xǐhuan mángguǒ"
  ],
  [
   "أريد استعارة قاموس.",
   "I want to borrow a dictionary.",
   "我 想 借 一本 词典",
   "wǒ xiǎng jiè yì běn cídiǎn"
  ],
  [
   "أودّ وعاءً من المعكرونة الصينية.",
   "I would like a bowl of noodles.",
   "我 想 要 一碗 面条",
   "wǒ xiǎng yào yì wǎn miàntiáo"
  ],
  [
   "أريد كوب شاي دون سكّر.",
   "I want a cup of tea without sugar.",
   "我 要 一杯 茶 不 加 糖",
   "wǒ yào yì bēi chá bù jiā táng"
  ],
  [
   "بالطبع أستطيع مساعدتك.",
   "Of course I can help you.",
   "当然 我 可以 帮 你",
   "dāngrán wǒ kěyǐ bāng nǐ"
  ],
  [
   "لديّ صداع.",
   "I have a headache.",
   "我 头 疼",
   "wǒ tóu téng"
  ],
  [
   "أبحث عن مفتاحي.",
   "I am looking for my key.",
   "我 在 找 我 的 钥匙",
   "wǒ zài zhǎo wǒ de yàoshi"
  ],
  [
   "أرى جسرًا طويلًا.",
   "I can see a long bridge.",
   "我 能 看见 一座 长桥",
   "wǒ néng kànjiàn yí zuò cháng qiáo"
  ],
  [
   "عدت إلى البيت أمس.",
   "I got home yesterday.",
   "我 昨天 回 家 了",
   "wǒ zuótiān huí jiā le"
  ],
  [
   "الساعة السابعة والنصف.",
   "It is half past seven.",
   "现在 七 点 半",
   "xiànzài qī diǎn bàn"
  ],
  [
   "لنلتقِ يوم الجمعة.",
   "Let's meet on Friday.",
   "我们 星期五 见面 吧",
   "wǒmen xīngqīwǔ jiànmiàn ba"
  ],
  [
   "أقرأ كل مساء.",
   "I read every evening.",
   "我 每天 晚上 都 看书",
   "wǒ měitiān wǎnshang dōu kàn shū"
  ],
  [
   "ذهبت إلى الحديقة أمس.",
   "I went to the park yesterday.",
   "我 昨天 去 了 公园",
   "wǒ zuótiān qù le gōngyuán"
  ],
  [
   "سأزور جدتي غدًا.",
   "I will visit my grandmother tomorrow.",
   "我 明天 打算 看望 奶奶",
   "wǒ míngtiān dǎsuàn kànwàng nǎinai"
  ],
  [
   "القطار أسرع من الدراجة.",
   "A train is faster than a bike.",
   "火车 比 自行车 快",
   "huǒchē bǐ zìxíngchē kuài"
  ],
  [
   "نعم، لنلعب معًا.",
   "Yes, let's play together.",
   "好 我们 一起 玩 吧",
   "hǎo wǒmen yìqǐ wán ba"
  ],
  [
   "نعم، رأيت البحر مرتين.",
   "Yes, I have seen the sea twice.",
   "我 看 过 两次 海",
   "wǒ kàn guo liǎng cì hǎi"
  ],
  [
   "أغسلها أولًا ثم أقطّعها.",
   "First I wash it, then I cut it.",
   "我 先 洗 水果 然后 切 水果",
   "wǒ xiān xǐ shuǐguǒ ránhòu qiē shuǐguǒ"
  ],
  [
   "لم تصلني بعد.",
   "I have not received it yet.",
   "我 还 没有 收到",
   "wǒ hái méiyǒu shōudào"
  ],
  [
   "لا أستطيع السباحة بعد.",
   "I cannot swim yet.",
   "我 还 不 会 游泳",
   "wǒ hái bú huì yóuyǒng"
  ],
  [
   "أتعلّم اللغات لأنها مفيدة.",
   "I learn languages because they are useful.",
   "因为 语言 很 有用 所以 我 学 语言",
   "yīnwèi yǔyán hěn yǒuyòng suǒyǐ wǒ xué yǔyán"
  ],
  [
   "أفضّل القراءة لأنها ممتعة.",
   "I prefer reading because it is interesting.",
   "我 更喜欢 看书 因为 看书 很 有趣",
   "wǒ gèng xǐhuan kàn shū yīnwèi kàn shū hěn yǒuqù"
  ],
  [
   "أعتقد أنها فكرة جيدة.",
   "I think it is a good idea.",
   "我 觉得 这 是 一个 好主意",
   "wǒ juéde zhè shì yí ge hǎo zhǔyi"
  ],
  [
   "إذا أمطرت فسأبقى في البيت.",
   "If it rains, I will stay at home.",
   "如果 下雨 我 就 待在 家里",
   "rúguǒ xià yǔ wǒ jiù dāi zài jiālǐ"
  ],
  [
   "دراجتي معطّلة لذلك أمشي.",
   "My bike is broken, so I am walking.",
   "我 的 自行车 坏了 所以 我 走路",
   "wǒ de zìxíngchē huài le suǒyǐ wǒ zǒulù"
  ],
  [
   "خسرنا لكننا تعلّمنا الكثير.",
   "We lost, but we learned a lot.",
   "我们 输 了 但是 学到 了 很多",
   "wǒmen shū le dànshì xuédào le hěn duō"
  ],
  [
   "علينا أن نوفّر الماء.",
   "We should save water.",
   "我们 应该 节约 用水",
   "wǒmen yīnggāi jiéyuē yòngshuǐ"
  ],
  [
   "أستخدم قاموسًا لأتعلّم كلمات جديدة.",
   "I use a dictionary to learn new words.",
   "我 用 词典 学习 生词",
   "wǒ yòng cídiǎn xuéxí shēngcí"
  ],
  [
   "آمل أن أراك قريبًا.",
   "I hope to see you soon.",
   "我 希望 很快 见到 你",
   "wǒ xīwàng hěn kuài jiàndào nǐ"
  ],
  [
   "في النهاية وجدنا القطّ.",
   "In the end, we found the cat.",
   "最终 我们 找到 了 猫",
   "zuìzhōng wǒmen zhǎodào le māo"
  ],
  [
   "صنعاء مدينة قديمة في اليمن.",
   "Sanaa is an ancient city in Yemen.",
   "萨那 是 也门 的 一座 古老 的 城市",
   "Sànà shì Yěmén de yí zuò gǔlǎo de chéngshì"
  ],
  [
   "أريد أن أصبح مهندسًا لأبني الجسور.",
   "I want to become an engineer to build bridges.",
   "为了 建造 桥梁 我 想 成为 一名 工程师",
   "wèile jiànzào qiáoliáng wǒ xiǎng chéngwéi yì míng gōngchéngshī"
  ]
 ],
 "talks": [
  [
   "كيف حالك اليوم؟",
   "How are you today?",
   "你今天好吗？",
   "nǐ jīntiān hǎo ma"
  ],
  [
   "ماذا في حقيبتك؟",
   "What's in your bag?",
   "你的书包里有什么？",
   "nǐ de shūbāo lǐ yǒu shénme"
  ],
  [
   "ما اللون الذي تحبّه؟",
   "What color do you like?",
   "你喜欢什么颜色？",
   "nǐ xǐhuan shénme yánsè"
  ],
  [
   "هل عندك حيوان أليف؟",
   "Do you have a pet?",
   "你有宠物吗？",
   "nǐ yǒu chǒngwù ma"
  ],
  [
   "من هذه؟",
   "Who is she?",
   "她是谁？",
   "tā shì shéi"
  ],
  [
   "ماذا تريد أن تأكل؟",
   "What do you want to eat?",
   "你想吃什么？",
   "nǐ xiǎng chī shénme"
  ],
  [
   "كم كتابًا عندك؟",
   "How many books do you have?",
   "你有几本书？",
   "nǐ yǒu jǐ běn shū"
  ],
  [
   "من أين أنت؟",
   "Where are you from?",
   "你来自哪里？",
   "nǐ láizì nǎlǐ"
  ],
  [
   "كيف الطقس اليوم؟",
   "How's the weather today?",
   "今天天气怎么样？",
   "jīntiān tiānqì zěnmeyàng"
  ],
  [
   "كيف تذهب إلى المدرسة؟",
   "How do you get to school?",
   "你怎么去学校？",
   "nǐ zěnme qù xuéxiào"
  ],
  [
   "ما هي هوايتك؟",
   "What's your hobby?",
   "你的爱好是什么？",
   "nǐ de àihào shì shénme"
  ],
  [
   "متى تذهب إلى المدرسة؟",
   "When do you go to school?",
   "你什么时候去上学？",
   "nǐ shénme shíhou qù shàngxué"
  ],
  [
   "ما اسمك؟",
   "What is your name?",
   "你叫什么名字？",
   "nǐ jiào shénme míngzi"
  ],
  [
   "كم عمرك؟",
   "How old are you?",
   "你多大了？",
   "nǐ duō dà le"
  ],
  [
   "مَن هذا؟",
   "Who is this?",
   "这是谁？",
   "zhè shì shéi"
  ],
  [
   "أين أمّي؟",
   "Where is Mom?",
   "妈妈在哪儿？",
   "māma zài nǎr"
  ],
  [
   "ماذا يوجد في غرفتك؟",
   "What is in your room?",
   "你的房间里有什么？",
   "nǐ de fángjiān lǐ yǒu shénme"
  ],
  [
   "أين القط؟",
   "Where is the cat?",
   "猫在哪里？",
   "māo zài nǎlǐ"
  ],
  [
   "ماذا تحتاج؟",
   "What do you need?",
   "你需要什么？",
   "nǐ xūyào shénme"
  ],
  [
   "هل يمكنك قراءة هذا؟",
   "Can you read this?",
   "你能读这个吗？",
   "nǐ néng dú zhège ma"
  ],
  [
   "ما لون قميصك؟",
   "What color is your shirt?",
   "你的衬衫是什么颜色的？",
   "nǐ de chènshān shì shénme yánsè de"
  ],
  [
   "كيف تشعر؟",
   "How do you feel?",
   "你感觉怎么样？",
   "nǐ gǎnjué zěnmeyàng"
  ],
  [
   "كم عينًا لديك؟",
   "How many eyes do you have?",
   "你有几只眼睛？",
   "nǐ yǒu jǐ zhī yǎnjing"
  ],
  [
   "كيف يبدو كلبك؟",
   "What does your dog look like?",
   "你的狗长什么样？",
   "nǐ de gǒu zhǎng shénme yàng"
  ],
  [
   "إلى أين تذهب؟",
   "Where are you going?",
   "你去哪儿？",
   "nǐ qù nǎr"
  ],
  [
   "كيف أصل إلى الحديقة؟",
   "How do I get to the park?",
   "去公园怎么走？",
   "qù gōngyuán zěnme zǒu"
  ],
  [
   "أين ننزل؟",
   "Where do we get off?",
   "我们在哪儿下车？",
   "wǒmen zài nǎr xià chē"
  ],
  [
   "ماذا تريد أن تشتري؟",
   "What do you want to buy?",
   "你想买什么？",
   "nǐ xiǎng mǎi shénme"
  ],
  [
   "أي فاكهة تحب أكثر؟",
   "Which fruit do you like best?",
   "你最喜欢什么水果？",
   "nǐ zuì xǐhuan shénme shuǐguǒ"
  ],
  [
   "أين القاموس؟",
   "Where is the dictionary?",
   "词典在哪里？",
   "cídiǎn zài nǎlǐ"
  ],
  [
   "ماذا تود أن تأكل؟",
   "What would you like to eat?",
   "您想吃点儿什么？",
   "nín xiǎng chī diǎnr shénme"
  ],
  [
   "أتريد الشاي أم العصير؟",
   "Would you like tea or juice?",
   "你要茶还是果汁？",
   "nǐ yào chá háishi guǒzhī"
  ],
  [
   "هل تساعدني في حمل هذا الصندوق؟",
   "Can you help me carry this box?",
   "你能帮我提这个箱子吗？",
   "nǐ néng bāng wǒ tí zhège xiāngzi ma"
  ],
  [
   "ما بك؟",
   "What's wrong?",
   "你怎么了？",
   "nǐ zěnme le"
  ],
  [
   "عمّ تبحث؟",
   "What are you looking for?",
   "你在找什么？",
   "nǐ zài zhǎo shénme"
  ],
  [
   "ماذا ترى قرب البحيرة؟",
   "What can you see by the lake?",
   "你在湖边看到了什么？",
   "nǐ zài húbiān kàndào le shénme"
  ],
  [
   "متى عدت إلى البيت؟",
   "When did you get home?",
   "你什么时候回家的？",
   "nǐ shénme shíhou huí jiā de"
  ],
  [
   "كم الساعة الآن؟",
   "What time is it now?",
   "现在几点？",
   "xiànzài jǐ diǎn"
  ],
  [
   "في أي يوم نلتقي؟",
   "What day shall we meet?",
   "我们星期几见面？",
   "wǒmen xīngqījǐ jiànmiàn"
  ],
  [
   "كم مرة تقرأ؟",
   "How often do you read?",
   "你多久读一次书？",
   "nǐ duōjiǔ dú yí cì shū"
  ],
  [
   "ماذا فعلت أمس؟",
   "What did you do yesterday?",
   "你昨天做了什么？",
   "nǐ zuótiān zuò le shénme"
  ],
  [
   "ماذا ستفعل غدًا؟",
   "What will you do tomorrow?",
   "你明天打算做什么？",
   "nǐ míngtiān dǎsuàn zuò shénme"
  ],
  [
   "أيهما أسرع، القطار أم الدراجة؟",
   "Which is faster, a train or a bike?",
   "火车和自行车哪个更快？",
   "huǒchē hé zìxíngchē nǎge gèng kuài"
  ],
  [
   "هل لديك وقت غدًا؟",
   "Are you free tomorrow?",
   "你明天有空吗？",
   "nǐ míngtiān yǒu kòng ma"
  ],
  [
   "هل رأيت البحر من قبل؟",
   "Have you ever seen the sea?",
   "你看过海吗？",
   "nǐ kàn guo hǎi ma"
  ],
  [
   "كيف تحضّر الفاكهة؟",
   "How do you prepare the fruit?",
   "你怎么准备水果？",
   "nǐ zěnme zhǔnbèi shuǐguǒ"
  ],
  [
   "هل وصلتك صورتي؟",
   "Did you get my photo?",
   "你收到我的照片了吗？",
   "nǐ shōudào wǒ de zhàopiàn le ma"
  ],
  [
   "هل تستطيع السباحة؟",
   "Can you swim?",
   "你会游泳吗？",
   "nǐ huì yóuyǒng ma"
  ],
  [
   "لماذا تتعلّم اللغات؟",
   "Why do you learn languages?",
   "你为什么学语言？",
   "nǐ wèishénme xué yǔyán"
  ],
  [
   "أتفضّل القراءة أم الرسم؟",
   "Do you prefer reading or drawing?",
   "你更喜欢看书还是画画？",
   "nǐ gèng xǐhuan kàn shū háishi huàhuà"
  ],
  [
   "ما رأيك في هذه الفكرة؟",
   "What do you think of this idea?",
   "你觉得这个主意怎么样？",
   "nǐ juéde zhège zhǔyi zěnmeyàng"
  ],
  [
   "ماذا ستفعل إذا أمطرت؟",
   "What will you do if it rains?",
   "如果下雨你会做什么？",
   "rúguǒ xià yǔ nǐ huì zuò shénme"
  ],
  [
   "لماذا تمشي اليوم؟",
   "Why are you walking today?",
   "你今天为什么走路？",
   "nǐ jīntiān wèishénme zǒulù"
  ],
  [
   "هل فزتم بالمباراة؟",
   "Did you win the match?",
   "你们赢了比赛吗？",
   "nǐmen yíng le bǐsài ma"
  ],
  [
   "كيف نحمي البيئة؟",
   "How can we protect the environment?",
   "我们怎么保护环境？",
   "wǒmen zěnme bǎohù huánjìng"
  ],
  [
   "كيف تتعلّم كلمات جديدة؟",
   "How do you learn new words?",
   "你是怎么学生词的？",
   "nǐ shì zěnme xué shēngcí de"
  ],
  [
   "ماذا كتبت لصديقك؟",
   "What did you write to your friend?",
   "你给朋友写了什么？",
   "nǐ gěi péngyou xiě le shénme"
  ],
  [
   "ماذا حدث في النهاية؟",
   "What happened in the end?",
   "最后发生了什么？",
   "zuìhòu fāshēng le shénme"
  ],
  [
   "أين تقع صنعاء؟",
   "Where is Sanaa?",
   "萨那在哪里？",
   "Sànà zài nǎlǐ"
  ],
  [
   "ماذا تريد أن تصبح في المستقبل؟",
   "What do you want to be in the future?",
   "你将来想做什么？",
   "nǐ jiānglái xiǎng zuò shénme"
  ]
 ]
}};
})();
