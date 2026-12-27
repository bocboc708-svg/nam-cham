// Nâng cấp hệ thống học thuật Năm Chấm: đủ 12 bài đọc chuẩn B1/IELTS 5.0,
// mở rộng RBANK thích ứng, bộ từ vựng Collocations & Từ nối B1,
// từ điển tra nhanh offline, bộ chấm Viết/Nói theo 4 tiêu chí IELTS + bắt lỗi người Việt,
// hội thoại nhập vai offline 12 tình huống, và cố vấn học tập thích ứng.

(() => {
  // 1. Bổ sung 9 bài đọc (r4 → r12) tương ứng Tầng 4 → Tầng 12 (đủ 12 tầng offline 100%)
  const EXTRA_READ = [
    {
      id: 'r4',
      title: 'The night the power went out',
      vi: 'Một tối mất điện bất ngờ và cách cả khu chung cư xoay xở',
      text: [
        'Last Friday evening, a heavy storm hit the city and the electricity went out across our entire street. At first, everyone in the apartment building felt annoyed because the Wi-Fi stopped and the lift did not work.',
        'I lit two small candles and walked down to the lobby to check the news with my neighbours. An older couple from the third floor brought out a flask of hot tea and a box of biscuits, and soon six people were sitting together on the stairs.',
        'We talked for nearly two hours about our jobs, our hometowns and funny mistakes we had made when we first moved to the city. When the lights finally came back on at ten o’clock, nobody rushed back inside.'
      ],
      qs: [
        { q: 'The electricity went out because of a storm.', opts: TF, a: 0 },
        { q: 'The lift continued working during the power cut.', opts: TF, a: 1 },
        { q: 'The older couple lived on the fifth floor.', opts: TF, a: 1 },
        { q: 'Everyone immediately went back to their flats when the lights returned.', opts: TF, a: 1 },
        { q: 'The neighbours talked together for nearly ______ hours. (1 word)', a: ['two', '2'] }
      ]
    },
    {
      id: 'r5',
      title: 'Why cheaper is not always better',
      vi: 'So sánh giá rẻ và độ bền khi mua đồ dùng hằng ngày',
      text: [
        'When people shop online, the lowest price is often the first thing they notice. A cheap backpack or pair of headphones can look almost identical to a more expensive brand in product photos.',
        'However, consumer tests show that very cheap items frequently break within a few months. Buying the same low-quality product three times in two years usually costs more than choosing a stronger model at the start.',
        'Smart shoppers compare more than just price. They read reviews from buyers who have used the item for several months, check the warranty, and ask whether repairing the product is easier than replacing it.'
      ],
      qs: [
        { q: 'Cheap items always look completely different in online photos.', opts: TF, a: 1 },
        { q: 'Replacing a cheap product several times can be more expensive in the long run.', opts: TF, a: 0 },
        { q: 'Most online shoppers never read customer reviews.', opts: TF, a: 2 },
        { q: 'What is one thing smart shoppers check besides price?', opts: ['The delivery driver', 'The warranty and long-term reviews', 'The colour of the box'], a: 1 },
        { q: 'Very cheap items frequently ______ within a few months. (1 word)', a: ['break'] }
      ]
    },
    {
      id: 'r6',
      title: 'Small breaks, sharper eyes',
      vi: 'Thói quen nghỉ ngắn bảo vệ mắt và cổ cho người làm máy tính',
      text: [
        'People who work on screens for eight or nine hours a day often suffer from dry eyes, stiff necks and afternoon headaches. Many believe they should push through without stopping in order to finish faster.',
        'Health researchers, however, recommend the 20-20-20 rule: every twenty minutes, you should look at something twenty feet away for twenty seconds. Standing up to stretch once an hour also improves blood flow and reduces back pain.',
        'Surprisingly, teams that take short, regular breaks do not produce less work. They make fewer small mistakes near the end of the day and report feeling much less exhausted when they get home.'
      ],
      qs: [
        { q: 'Working non-stop on a screen always helps people make fewer mistakes.', opts: TF, a: 1 },
        { q: 'The 20-20-20 rule advises looking away from your screen every twenty minutes.', opts: TF, a: 0 },
        { q: 'Standing up once an hour can help reduce back pain.', opts: TF, a: 0 },
        { q: 'Doctors say workers must avoid coffee completely.', opts: TF, a: 2 },
        { q: 'Teams taking regular breaks feel much less ______ at the end of the day. (1 word)', a: ['exhausted'] }
      ]
    },
    {
      id: 'r7',
      title: 'Inside a fast-moving creative team',
      vi: 'Nhịp làm việc hằng ngày và cách nhóm sáng tạo cập nhật tiến độ',
      text: [
        'At nine o’clock each morning, the five members of Studio Moss gather around a whiteboard for ten minutes. They usually share three quick things: what they finished yesterday, what they are working on right now, and what is blocking them.',
        'This week, the team is preparing a visual campaign for a local coffee brand. While two designers are testing colour palettes and typography, the copywriter is rewriting short headlines for social media.',
        'Because everyone knows what their colleagues are doing, urgent problems appear early instead of one hour before the deadline. The studio rarely works overtime anymore, even during busy seasons.'
      ],
      qs: [
        { q: 'The morning whiteboard meeting lasts half an hour.', opts: TF, a: 1 },
        { q: 'This week the studio is working on a campaign for a coffee brand.', opts: TF, a: 0 },
        { q: 'The studio often works overtime during busy seasons.', opts: TF, a: 1 },
        { q: 'The coffee brand has shops in five different countries.', opts: TF, a: 2 },
        { q: 'Sharing progress early helps the team spot urgent ______ before the deadline. (1 word)', a: ['problems'] }
      ]
    },
    {
      id: 'r8',
      title: 'How to stop over-planning your week',
      vi: 'Vì sao lịch quá kín dễ vỡ và cách chừa khoảng thở thông minh',
      text: [
        'On Sunday night, many people write an ambitious to-do list for the coming week. They plan to finish three big projects, go to the gym every evening and learn fifty new English words a day.',
        'By Wednesday afternoon, one unexpected client call or heavy rainstorm delays everything, and the whole plan collapses. When people feel behind schedule, they often give up completely until the following Monday.',
        'Productivity coaches suggest leaving twenty percent of your calendar empty. If you are going to build a habit that lasts, it is better to complete two realistic tasks every day than to promise ten and finish none.'
      ],
      qs: [
        { q: 'Unexpected events can easily disrupt an overly tight weekly plan.', opts: TF, a: 0 },
        { q: 'Coaches advise filling 100 percent of your calendar in advance.', opts: TF, a: 1 },
        { q: 'People who miss one day always switch to paper notebooks.', opts: TF, a: 2 },
        { q: 'According to the passage, what builds a lasting habit?', opts: ['Working late on Sundays', 'Completing a few realistic tasks daily', 'Deleting your to-do list'], a: 1 },
        { q: 'Coaches suggest leaving ______ percent of your calendar empty. (1 word)', a: ['twenty', '20'] }
      ]
    },
    {
      id: 'r9',
      title: 'Five years since the first client',
      vi: 'Hành trình năm năm từ người mới sang freelancer độc lập',
      text: [
        'Minh has worked as an independent designer since 2021, when a friend asked him to design a menu for a tiny noodle shop. Before that, he had spent four years in a large agency doing repetitive banner edits.',
        'Over the past five years, he has learned that communication matters just as much as technical skill. He has already worked with clients in Singapore and Australia, and every project has taught him to write clearer emails and ask better questions early.',
        'Although he has never had a huge office, he has built a steady income and a flexible schedule. He has just started mentoring younger designers who want to improve both their portfolios and their English.'
      ],
      qs: [
        { q: 'Minh’s first freelance project was designing a website for a bank.', opts: TF, a: 1 },
        { q: 'Minh believes communication is as important as technical skill.', opts: TF, a: 0 },
        { q: 'Minh has worked with clients outside Vietnam.', opts: TF, a: 0 },
        { q: 'Minh plans to move to Australia next year.', opts: TF, a: 2 },
        { q: 'He has just started ______ younger designers. (1 word)', a: ['mentoring'] }
      ]
    },
    {
      id: 'r10',
      title: 'Packing smart for a short work trip',
      vi: 'Mẹo chuẩn bị gọn nhẹ và xử lý sự cố khi đi công tác xa',
      text: [
        'If you travel for a three-day client shoot, carrying only cabin luggage will save you at least forty minutes at the airport. You will not have to wait at baggage claim, and the airline cannot lose your main bag.',
        'Experienced travellers always keep chargers, a passport copy and backup files in a small personal pouch. If a flight is delayed or a hotel room is not ready on arrival, having power and offline files lets you stay calm and productive.',
        'Finally, check the local weather forecast the night before you leave. If it rains unexpectedly, a light foldable jacket will be far more useful than three extra pairs of shoes.'
      ],
      qs: [
        { q: 'Travelling with cabin luggage only can save time at the airport.', opts: TF, a: 0 },
        { q: 'Experienced travellers pack their passport copy in checked baggage.', opts: TF, a: 1 },
        { q: 'Airlines always give free hotel upgrades when a flight is delayed.', opts: TF, a: 2 },
        { q: 'What helps you stay productive if your flight is delayed?', opts: ['Packing three pairs of shoes', 'Keeping chargers and offline files handy', 'Arriving without a booking'], a: 1 },
        { q: 'Check the local weather ______ the night before you leave. (1 word)', a: ['forecast'] }
      ]
    },
    {
      id: 'r11',
      title: 'How audiences watch short videos',
      vi: 'Đọc số liệu và xu hướng xem video ngắn, nền tảng cho Task 1',
      text: [
        'A recent media survey tracked how four age groups watched short vertical videos between 2021 and 2025. Overall, daily viewing time increased across every single group, though the sharpest rise occurred among adults aged 25 to 34.',
        'In 2021, teenagers spent the highest proportion of their free time on short clips, averaging 55 minutes a day. By 2025, that figure had risen slightly to 62 minutes, while viewing time for the 25–34 group nearly doubled from 28 to 54 minutes.',
        'By contrast, viewers over 50 showed a much slower change. Their average remained stable at around 15 minutes until 2023 before climbing gradually to 24 minutes in 2025.'
      ],
      qs: [
        { q: 'Daily viewing time decreased for viewers over 50.', opts: TF, a: 1 },
        { q: 'The 25–34 age group experienced the sharpest rise in viewing time.', opts: TF, a: 0 },
        { q: 'By 2025, teenagers watched an average of 62 minutes per day.', opts: TF, a: 0 },
        { q: 'Most short videos in the survey were about cooking.', opts: TF, a: 2 },
        { q: 'Viewing time for the 25–34 group nearly ______ between 2021 and 2025. (1 word)', a: ['doubled'] }
      ]
    },
    {
      id: 'r12',
      title: 'Should creative work stay human?',
      vi: 'Hai góc nhìn về AI và vai trò con người, chuẩn luyện lập luận Task 2',
      text: [
        'Some people argue that automated design tools will soon handle most commercial artwork because they are fast and inexpensive. In addition, small businesses with tight budgets can now create presentable social media posts in minutes.',
        'However, many creative directors disagree. Although software can remix existing styles quickly, it does not truly understand local culture, subtle humour or a client’s long-term brand story. Because of this limitation, purely automated campaigns often feel repetitive and forgettable.',
        'Therefore, the most effective future may combine both strengths. Automation can speed up routine drafts and resizing, while human designers focus on direction, emotional taste and meaningful decisions.'
      ],
      qs: [
        { q: 'Automated tools can help small businesses with limited budgets.', opts: TF, a: 0 },
        { q: 'Creative directors believe software already understands local humour perfectly.', opts: TF, a: 1 },
        { q: 'Purely automated campaigns can sometimes feel repetitive.', opts: TF, a: 0 },
        { q: 'The writer thinks automated tools should be banned by law.', opts: TF, a: 2 },
        { q: 'What is the writer’s main conclusion?', opts: ['Humans should stop using digital tools', 'Combining automation with human judgement works best', 'Small businesses do not need branding'], a: 1 }
      ]
    }
  ];
  EXTRA_READ.forEach(r => { if (!READ.some(x => x.id === r.id)) READ.push(r); });

  // 2. Mở rộng ngân hàng câu đọc thích ứng RBANK (10 → 18 câu, trải đều A1 → B2)
  const EXTRA_RBANK = [
    [-1.8, '“Open 7 a.m. – 9 p.m.” Quán mở cửa tới mấy giờ?', ['7 giờ sáng', '9 giờ tối', 'Suốt 24 giờ'], 1],
    [-1.4, '“Please take off your shoes here.” Bạn cần làm gì?', ['Mang giày vào', 'Cởi giày ra', 'Mua giày mới'], 1],
    [-0.95, '“He hardly ever drinks coffee at night.” Anh ấy…', ['hầu như không uống cà phê buổi tối', 'uống cà phê mỗi tối', 'chỉ uống cà phê nóng'], 0],
    [-0.3, '“I’d rather take the train than drive.” Người nói thích…', ['lái xe hơn', 'đi tàu hơn', 'đi bộ hơn'], 1],
    [0.05, '“She has been living here for six years.” Cô ấy…', ['đã chuyển đi sáu năm trước', 'vẫn đang sống ở đây', 'sắp chuyển tới đây'], 1],
    [0.4, '“Despite the rain, the outdoor shoot went ahead.” Buổi chụp…', ['bị huỷ vì mưa', 'vẫn diễn ra dù trời mưa', 'dời sang tuần sau'], 1],
    [0.75, '“Sales levelled off after a sharp increase.” Doanh số…', ['tiếp tục tăng vọt', 'chững lại ổn định sau khi tăng mạnh', 'giảm sâu ngay lập tức'], 1],
    [1.65, '“Not only did the campaign cut costs, but it also doubled reach.” Chiến dịch này…', ['tốn kém hơn nhưng tiếp cận rộng', 'vừa tiết kiệm chi phí vừa tăng gấp đôi lượt tiếp cận', 'chỉ giảm chi phí, không tăng lượt xem'], 1]
  ];
  EXTRA_RBANK.forEach(item => RBANK.push(item));

  // 3. Bổ sung bộ Từ nối & Collocations B1 cốt lõi (có đủ IPA, ví dụ, mẹo nhớ và PRON)
  const B1_CARDS = [
    { id: 'b1/however', set: 'Từ nối & B1', en: 'however', ipa: '/haʊˈevə/', vi: 'tuy nhiên', ex: 'It is fast. However, it needs careful checking.', exvi: 'Nó nhanh. Tuy nhiên, vẫn cần kiểm tra kỹ.', icon: 'balance-scale', c: '#a3b2ff', tip: 'Mở câu mới để lật ý, luôn có dấu phẩy ngay sau However.' },
    { id: 'b1/although', set: 'Từ nối & B1', en: 'although', ipa: '/ɔːlˈðəʊ/', vi: 'mặc dù', ex: 'Although it rained, we finished the shoot.', exvi: 'Mặc dù trời mưa, chúng tôi vẫn hoàn thành buổi chụp.', icon: 'umbrella-with-rain-drops', c: '#a3b2ff', tip: 'Đã dùng Although thì KHÔNG dùng thêm "but" ở vế sau!' },
    { id: 'b1/therefore', set: 'Từ nối & B1', en: 'therefore', ipa: '/ˈðeəfɔː/', vi: 'do đó, vì vậy', ex: 'The budget is tight; therefore, we kept it simple.', exvi: 'Ngân sách eo hẹp; do đó chúng tôi làm đơn giản.', icon: 'right-arrow', c: '#a3b2ff', tip: 'Dùng để chốt kết quả trong IELTS Writing Task 2 cực ăn điểm.' },
    { id: 'b1/in-addition', set: 'Từ nối & B1', en: 'in addition', ipa: '/ɪn əˈdɪʃn/', vi: 'thêm vào đó', ex: 'In addition, the app saves your mistakes.', exvi: 'Thêm vào đó, app tự lưu lỗi sai của bạn.', icon: 'sparkles', c: '#a3b2ff', tip: 'Cộng thêm ý mới (addition = phép cộng), lịch sự hơn "Also".' },
    { id: 'b1/on-the-other-hand', set: 'Từ nối & B1', en: 'on the other hand', ipa: '/ɒn ði ˈʌðə hænd/', vi: 'mặt khác', ex: 'On the other hand, remote work can feel lonely.', exvi: 'Mặt khác, làm từ xa đôi khi hơi cô đơn.', icon: 'open-hands', c: '#a3b2ff', tip: 'Tưởng tượng xòe 2 bàn tay: tay này là ưu điểm, tay kia (other hand) là nhược điểm.' },
    { id: 'b1/because-of', set: 'Từ nối & B1', en: 'because of', ipa: '/bɪˈkɒz əv/', vi: 'bởi vì (+ danh từ)', ex: 'The flight was delayed because of the storm.', exvi: 'Chuyến bay bị hoãn vì cơn bão.', icon: 'cloud-with-lightning-and-rain', c: '#a3b2ff', tip: 'Because + Mệnh đề (S+V), còn Because of + Danh từ / V-ing.' },
    { id: 'b1/make-a-decision', set: 'Từ nối & B1', en: 'make a decision', ipa: '/meɪk ə dɪˈsɪʒn/', vi: 'đưa ra quyết định', ex: 'We need to make a decision by Friday.', exvi: 'Chúng ta cần đưa ra quyết định trước thứ Sáu.', icon: 'bullseye', c: '#6edcb2', tip: 'Luôn đi với MAKE, không nói "do a decision".' },
    { id: 'b1/meet-a-deadline', set: 'Từ nối & B1', en: 'meet a deadline', ipa: '/miːt ə ˈdedlaɪn/', vi: 'kịp hạn chót', ex: 'Our team worked hard to meet the deadline.', exvi: 'Nhóm chúng tôi cố gắng làm kịp hạn chót.', icon: 'alarm-clock', c: '#6edcb2', tip: 'Gặp (meet) được deadline đúng hẹn, không bị trễ.' },
    { id: 'b1/figure-out', set: 'Từ nối & B1', en: 'figure out', ipa: '/ˈfɪɡər aʊt/', vi: 'tìm ra, hiểu ra', ex: 'Can you help me figure out this bug?', exvi: 'Bạn giúp tôi tìm ra lỗi này được không?', icon: 'light-bulb', c: '#6edcb2', tip: 'Cụm động từ B1 siêu tự nhiên thay cho "understand / solve".' },
    { id: 'b1/put-off', set: 'Từ nối & B1', en: 'put off', ipa: '/pʊt ɒf/', vi: 'trì hoãn, dời lại', ex: 'They put off the meeting until Monday.', exvi: 'Họ dời cuộc họp sang thứ Hai.', icon: 'hourglass-not-done', c: '#6edcb2', tip: 'Đẩy (put) việc ra xa (off) = hoãn lại (= postpone).' },
    { id: 'b1/look-forward-to', set: 'Từ nối & B1', en: 'look forward to', ipa: '/lʊk ˈfɔːwəd tuː/', vi: 'mong chờ (+ V-ing)', ex: 'I look forward to hearing from you.', exvi: 'Tôi mong sớm nhận được phản hồi từ bạn.', icon: 'star-struck', c: '#6edcb2', tip: 'Bẫy kinh điển: sau "look forward to" PHẢI là V-ing hoặc Danh từ!' },
    { id: 'b1/pay-attention', set: 'Từ nối & B1', en: 'pay attention', ipa: '/peɪ əˈtenʃn/', vi: 'chú ý, tập trung', ex: 'Pay attention to the final sounds.', exvi: 'Hãy chú ý đến các âm cuối từ.', icon: 'eyes', c: '#6edcb2', tip: 'Trả (pay) sự chú ý — luôn đi với giới từ "to".' }
  ];
  B1_CARDS.forEach(c => {
    if (!DECK.some(x => x.id === c.id)) DECK.push(c);
    if (!TIPS[c.en]) TIPS[c.en] = { s: c.tip };
  });
  Object.assign(PRON, {
    addition: 'AH D IH SH AH N',
    decision: 'D IH S IH ZH AH N',
    figure: 'F IH G Y ER',
    attention: 'AH T EH N SH AH N',
    therefore: 'DH EH R F AO R'
  });

  // 4. Từ điển tra nhanh offline (phủ các từ học thuật trong 12 bài đọc + bài tập)
  const GLOSSARY = {
    studio: ['studio', '/ˈstjuːdiəʊ/', 'xưởng thiết kế, phòng chụp', 'She works in a small design studio.'],
    remote: ['remote', '/rɪˈməʊt/', 'từ xa', 'Many designers prefer remote work.'],
    rent: ['rent', '/rent/', 'tiền thuê nhà/văn phòng', 'The company saves money on rent.'],
    psychologist: ['psychologist', '/saɪˈkɒlədʒɪst/', 'nhà tâm lý học', 'Psychologists study how memory works.'],
    superiority: ['superiority', '/suːˌpɪəriˈɒrəti/', 'tính vượt trội', 'Pictures have a memory superiority effect.'],
    familiar: ['familiar', '/fəˈmɪliə/', 'quen thuộc', 'This song sounds very familiar.'],
    recognise: ['recognise', '/ˈrekəɡnaɪz/', 'nhận ra', 'It is easier to recognise a word than produce it.'],
    recognize: ['recognize', '/ˈrekəɡnaɪz/', 'nhận ra', 'It is easier to recognize a word than produce it.'],
    produce: ['produce', '/prəˈdjuːs/', 'tạo ra, tự nói/viết ra', 'Try to produce the sentence yourself.'],
    effort: ['effort', '/ˈefət/', 'nỗ lực, cố gắng', 'Small daily effort brings big results.'],
    attempt: ['attempt', '/əˈtempt/', 'lần thử', 'Her second attempt was much better.'],
    artificial: ['artificial', '/ˌɑːtɪˈfɪʃl/', 'nhân tạo', 'Artificial intelligence helps with rough drafts.'],
    intelligence: ['intelligence', '/ɪnˈtelɪdʒəns/', 'trí tuệ, trí thông minh', 'AI stands for artificial intelligence.'],
    sketch: ['sketch', '/sketʃ/', 'bản phác thảo', 'He drew three quick sketches first.'],
    rough: ['rough', '/rʌf/', 'thô, sơ bộ', 'This is just a rough draft.'],
    generated: ['generated', '/ˈdʒenəreɪtɪd/', 'được tạo ra (bởi máy/AI)', 'Check generated images for small errors.'],
    contain: ['contain', '/kənˈteɪn/', 'chứa đựng', 'The report contains useful data.'],
    shift: ['shift', '/ʃɪft/', 'chuyển dịch, thay đổi', 'The role of designers is shifting.'],
    disappear: ['disappear', '/ˌdɪsəˈpɪə/', 'biến mất', 'Human creativity will not disappear.'],
    valuable: ['valuable', '/ˈvæljuəbl/', 'có giá trị', 'Clear feedback is very valuable.'],
    electricity: ['electricity', '/ɪˌlekˈtrɪsəti/', 'điện', 'The electricity went out during the storm.'],
    annoyed: ['annoyed', '/əˈnɔɪd/', 'bực mình, khó chịu', 'He felt annoyed when the Wi-Fi stopped.'],
    candle: ['candle', '/ˈkændl/', 'cây nến', 'We lit a candle in the living room.'],
    lobby: ['lobby', '/ˈlɒbi/', 'sảnh (tòa nhà, khách sạn)', 'Meet me in the hotel lobby at eight.'],
    flask: ['flask', '/flɑːsk/', 'bình giữ nhiệt', 'She brought a flask of hot tea.'],
    rush: ['rush', '/rʌʃ/', 'vội vã', 'There is no need to rush.'],
    identical: ['identical', '/aɪˈdentɪkl/', 'giống hệt nhau', 'The two bags look almost identical.'],
    consumer: ['consumer', '/kənˈsjuːmə/', 'người tiêu dùng', 'Consumer reviews help buyers choose wisely.'],
    frequently: ['frequently', '/ˈfriːkwəntli/', 'thường xuyên', 'Cheap cables break frequently.'],
    warranty: ['warranty', '/ˈwɒrənti/', 'bảo hành', 'Check the warranty before buying a laptop.'],
    replace: ['replace', '/rɪˈpleɪs/', 'thay thế', 'It is cheaper to repair it than replace it.'],
    suffer: ['suffer', '/ˈsʌfə/', 'chịu đựng, bị (đau/bệnh)', 'Many office workers suffer from back pain.'],
    stiff: ['stiff', '/stɪf/', 'cứng, mỏi (cổ/vai)', 'My neck feels stiff after sitting all day.'],
    researcher: ['researcher', '/rɪˈsɜːtʃə/', 'nhà nghiên cứu', 'Health researchers suggest short breaks.'],
    recommend: ['recommend', '/ˌrekəˈmend/', 'khuyên, đề xuất', 'I recommend taking a five-minute break.'],
    stretch: ['stretch', '/stretʃ/', 'vươn vai, giãn cơ', 'Stand up and stretch every hour.'],
    improve: ['improve', '/ɪmˈpruːv/', 'cải thiện', 'Daily practice will improve your speaking.'],
    reduce: ['reduce', '/rɪˈdjuːs/', 'giảm bớt', 'Short walks reduce stress.'],
    gather: ['gather', '/ˈɡæðə/', 'tập trung, tụ họp', 'The team gathers at nine every morning.'],
    campaign: ['campaign', '/kæmˈpeɪn/', 'chiến dịch', 'They launched a new ad campaign.'],
    palette: ['palette', '/ˈpælət/', 'bảng màu', 'This warm colour palette looks fresh.'],
    headline: ['headline', '/ˈhedlaɪn/', 'tiêu đề chính', 'Make the headline short and clear.'],
    ambitious: ['ambitious', '/æmˈbɪʃəs/', 'tham vọng, đầy mục tiêu', 'Her three-month goal is ambitious but realistic.'],
    unexpected: ['unexpected', '/ˌʌnɪkˈspektɪd/', 'bất ngờ, ngoài dự kiến', 'An unexpected call changed our schedule.'],
    collapse: ['collapse', '/kəˈlæps/', 'sụp đổ, vỡ kế hoạch', 'A tight schedule can easily collapse.'],
    productivity: ['productivity', '/ˌprɒdʌkˈtɪvəti/', 'năng suất', 'Good sleep improves productivity.'],
    realistic: ['realistic', '/ˌrɪəˈlɪstɪk/', 'thực tế, khả thi', 'Set realistic daily targets.'],
    independent: ['independent', '/ˌɪndɪˈpendənt/', 'độc lập, tự do', 'He works as an independent designer.'],
    repetitive: ['repetitive', '/rɪˈpetətɪv/', 'lặp đi lặp lại, nhàm chán', 'Automation handles repetitive tasks well.'],
    communication: ['communication', '/kəˌmjuːnɪˈkeɪʃn/', 'giao tiếp', 'Clear communication builds client trust.'],
    steady: ['steady', '/ˈstedi/', 'ổn định, đều đặn', 'She built a steady income over time.'],
    flexible: ['flexible', '/ˈfleksəbl/', 'linh hoạt', 'Freelancers enjoy a flexible schedule.'],
    mentor: ['mentor', '/ˈmentɔː/', 'hướng dẫn, cố vấn', 'He mentors junior designers.'],
    cabin: ['cabin', '/ˈkæbɪn/', 'khoang hành khách (hành lý xách tay)', 'Cabin luggage saves time at the airport.'],
    pouch: ['pouch', '/paʊtʃ/', 'túi nhỏ', 'Keep your chargers in one small pouch.'],
    arrival: ['arrival', '/əˈraɪvl/', 'lúc đến nơi', 'Check in on arrival at the hotel.'],
    foldable: ['foldable', '/ˈfəʊldəbl/', 'gấp gọn được', 'Bring a light foldable jacket.'],
    survey: ['survey', '/ˈsɜːveɪ/', 'khảo sát', 'A recent survey compared four age groups.'],
    overall: ['overall', '/ˌəʊvərˈɔːl/', 'nhìn chung, tổng thể', 'Overall, sales increased steadily.'],
    gradually: ['gradually', '/ˈɡrædʒuəli/', 'dần dần, từ từ', 'Her confidence grew gradually.'],
    contrast: ['contrast', '/ˈkɒntrɑːst/', 'sự tương phản; ngược lại', 'By contrast, older viewers watched less.'],
    automated: ['automated', '/ˈɔːtəmeɪtɪd/', 'tự động hoá', 'Automated tools speed up resizing.'],
    subtle: ['subtle', '/ˈsʌtl/', 'tinh tế, kín đáo', 'Good ads often use subtle humour.'],
    limitation: ['limitation', '/ˌlɪmɪˈteɪʃn/', 'hạn chế, giới hạn', 'Every tool has its own limitations.'],
    meaningful: ['meaningful', '/ˈmiːnɪŋfl/', 'có ý nghĩa', 'Focus on meaningful design decisions.'],
    although: ['although', '/ɔːlˈðəʊ/', 'mặc dù', 'Although it was late, we finished on time.'],
    however: ['however', '/haʊˈevə/', 'tuy nhiên', 'The price is low. However, quality is poor.'],
    therefore: ['therefore', '/ˈðeəfɔː/', 'do đó, vì vậy', 'He practised daily; therefore, he reached B1.']
  };

  const lemmaCandidates = raw => {
    const w = raw.toLowerCase().replace(/[^a-z']/g, '');
    const out = [w];
    if (w.endsWith('ies') && w.length > 4) out.push(w.slice(0, -3) + 'y');
    if (w.endsWith('es') && w.length > 3) out.push(w.slice(0, -2), w.slice(0, -1));
    if (w.endsWith('s') && w.length > 3) out.push(w.slice(0, -1));
    if (w.endsWith('ied') && w.length > 4) out.push(w.slice(0, -3) + 'y');
    if (w.endsWith('ed') && w.length > 4) out.push(w.slice(0, -2), w.slice(0, -1));
    if (w.endsWith('ing') && w.length > 5) out.push(w.slice(0, -3), w.slice(0, -3) + 'e', w.slice(0, -4));
    if (w.endsWith('er') && w.length > 4) out.push(w.slice(0, -2), w.slice(0, -1));
    if (w.endsWith('est') && w.length > 5) out.push(w.slice(0, -3), w.slice(0, -2));
    return [...new Set(out)];
  };

  const offlineLookup = (raw, deckList) => {
    const cands = lemmaCandidates(raw);
    for (const c of cands) {
      const hitDeck = deckList.find(d => d.en.toLowerCase() === c);
      if (hitDeck) return { fromDeck: hitDeck };
      if (GLOSSARY[c]) {
        const [en, ipa, vi, ex] = GLOSSARY[c];
        return { en, ipa, vi, ex, exvi: '', cmu: PRON[en]?.split('|')[0] || '', tip: '' };
      }
    }
    return null;
  };

  // 5. Bộ phát hiện lỗi kinh điển của người Việt + Chấm IELTS 4 tiêu chí offline
  const VN_TRAPS = [
    { re: /\bvery\s+like\b/gi, fix: 'really like', why: 'Không nói "very like". Dùng "really like" hoặc "like ... very much".' },
    { re: /\balthough\b[^.!?]{2,80}\bbut\b/gi, fix: 'Although ..., ... (bỏ "but")', why: 'Đã có "although" thì không dùng "but" trong cùng một câu.' },
    { re: /\bbecause\b[^.!?]{2,80}\bso\b/gi, fix: 'Because ..., ... (bỏ "so")', why: 'Chỉ dùng "because" hoặc "so", không ghép cả hai trong một câu.' },
    { re: /\b(?:i\s+am|i'm|he\s+is|she\s+is|we\s+are|they\s+are)\s+boring\b/gi, fix: 'am/is/are bored', why: 'Cảm thấy chán dùng đuôi -ed ("bored"); "boring" nghĩa là gây nhàm chán.' },
    { re: /\b(?:i\s+am|i'm|he\s+is|she\s+is|we\s+are|they\s+are)\s+exciting\b/gi, fix: 'am/is/are excited', why: 'Cảm thấy hào hứng dùng "excited" (-ed), không dùng "exciting" (-ing).' },
    { re: /\bopen\s+the\s+(light|lights|tv|fan|air conditioner|ac)\b/gi, fix: 'turn on the $1', why: 'Bật thiết bị điện dùng "turn on", không dịch word-by-word thành "open".' },
    { re: /\bclose\s+the\s+(light|lights|tv|fan|air conditioner|ac)\b/gi, fix: 'turn off the $1', why: 'Tắt thiết bị điện dùng "turn off", không dùng "close".' },
    { re: /\b(should|must|can|could|will|would)\s+to\s+([a-z]+)\b/gi, fix: '$1 $2', why: 'Sau động từ khuyết thiếu (should, must, can, will...) dùng động từ nguyên mẫu không "to".' },
    { re: /\bdidn['’]?t\s+(went|did|saw|had|made|bought|ate|took|came|got|finished|worked|played)\b/gi, fix: "didn't + động từ nguyên mẫu", why: 'Sau "didn’t" động từ phải trở về dạng nguyên mẫu (ví dụ: didn’t go, didn’t work).' },
    { re: /\b(?:i\s+am|i'm)\s+(agree|disagree|know|want|need|like|work|live|think)\b/gi, fix: 'I $1', why: 'Trước động từ thường không thêm "am" (nói "I agree", "I work", không phải "I am agree").' },
    { re: /\bmore\s+(cheaper|better|bigger|smaller|faster|slower|easier|harder|higher|lower|heavier)\b/gi, fix: '$1', why: 'Không dùng "more" trước tính từ đã ở dạng so sánh hơn (-er / better).' },
    { re: /\bif\s+[^,.!?]{1,35}\bwill\b/gi, fix: 'If + hiện tại đơn, ... will ...', why: 'Trong mệnh đề "if" (điều kiện loại 1) dùng hiện tại đơn, không đặt "will" ngay sau "if".' },
    { re: /\blook\s+forward\s+to\s+(hear|see|meet|work|visit|receive|talk)\b/gi, fix: 'look forward to $1ing', why: 'Sau cụm "look forward to" phải là V-ing (ví dụ: looking forward to hearing).' },
    { re: /\b(informations|advices|equipments|luggages|feedbacks|homeworks)\b/gi, fix: 'bỏ -s (danh từ không đếm được)', why: 'Information, advice, equipment, luggage, feedback là danh từ không đếm được, không thêm -s.' },
    { re: /\b(i|we|they|you|he|she)\s+going\s+to\b/gi, fix: '$1 am/is/are going to', why: 'Cấu trúc dự định cần động từ to be: "I am going to", "She is going to".' },
    { re: /\b(he|she|it)\s+(work|go|have|do|live|like|start|finish|make|need)\b/g, fix: '$1 + động từ thêm -s/-es', why: 'Ngôi thứ 3 số ít (he/she/it) ở hiện tại đơn cần chia động từ thêm -s/-es (works, has, does).' }
  ];

  const detectTraps = text => {
    const found = [];
    for (const t of VN_TRAPS) {
      t.re.lastIndex = 0;
      const m = t.re.exec(text);
      if (m) {
        const right = m[0].replace(t.re, t.fix);
        found.push({ wrong: m[0], right, why: t.why });
        if (found.length >= 5) break;
      }
    }
    return found;
  };

  const B1_LINKS = ['however', 'although', 'because', 'therefore', 'overall', 'for example', 'in addition', 'on the other hand', 'whereas', 'by contrast', 'first', 'finally', 'moreover', 'while', 'since', 'however,', 'so that', 'as a result'];
  const TREND_WORDS = ['increase', 'increased', 'decrease', 'decreased', 'rise', 'rose', 'fall', 'fell', 'peak', 'stable', 'fluctuate', 'double', 'doubled', 'highest', 'lowest', 'sharply', 'slightly', 'gradually', 'proportion', 'average', 'overall', 'compare', 'compared'];

  const offlineReview = (kind, task, text, meta = {}) => {
    const clean = text.trim();
    const words = clean.split(/\s+/).filter(Boolean);
    const nw = words.length;
    const sents = clean.split(/[.!?]+/).map(s => s.trim()).filter(Boolean);
    const unique = new Set(words.map(w => w.toLowerCase().replace(/[^a-z']/g, '')).filter(Boolean));
    const ttr = unique.size / Math.max(1, nw);
    const low = clean.toLowerCase();
    const linksUsed = B1_LINKS.filter(l => low.includes(l));
    const trendsUsed = TREND_WORDS.filter(w => new RegExp('\\b' + w + '\\b', 'i').test(low));
    const fixes = detectTraps(clean);

    // Check capitalization & basic punctuation for writing
    if (kind === 'write' && sents.length > 0 && /^[a-z]/.test(clean)) {
      fixes.push({ wrong: clean.slice(0, 18) + '…', right: clean[0].toUpperCase() + clean.slice(1, 18) + '…', why: 'Chữ cái đầu câu trong bài viết cần viết hoa.' });
    }
    if (kind === 'write' && /\bi\b/.test(clean)) {
      fixes.push({ wrong: ' i ', right: ' I ', why: 'Đại từ "I" luôn phải viết hoa trong mọi vị trí.' });
    }

    const minTarget = meta.min || (kind === 'speak' ? 35 : 60);
    const hasChart = !!meta.chart;

    // Score each IELTS criterion honestly on 3.0 – 6.5 scale
    const roundHalf = v => Math.max(2.5, Math.min(6.5, Math.round(v * 2) / 2));
    const lenRatio = Math.min(1.2, nw / Math.max(25, minTarget));

    let taskScore = 3.0 + lenRatio * 1.8 + (hasChart && trendsUsed.length >= 2 ? 0.7 : 0);
    if (nw < 20) taskScore = Math.min(taskScore, 3.5);

    let cohScore = 3.2 + Math.min(1.5, linksUsed.length * 0.45) + (sents.length >= 3 ? 0.6 : 0);
    let lexScore = 3.2 + (ttr > 0.62 ? 0.9 : ttr > 0.48 ? 0.5 : 0.2) + Math.min(1.0, (words.filter(w => w.length >= 7).length / Math.max(1, nw)) * 4.5) + (hasChart ? Math.min(0.6, trendsUsed.length * 0.2) : 0);
    let gramScore = 4.6 - fixes.length * 0.45 + (sents.length >= 3 && nw / Math.max(1, sents.length) >= 9 ? 0.6 : 0);
    if (nw < 25) { cohScore = Math.min(cohScore, 4.0); lexScore = Math.min(lexScore, 4.0); gramScore = Math.min(gramScore, 4.0); }

    const crit = kind === 'speak'
      ? [['Mạch lạc', roundHalf(cohScore)], ['Từ vựng', roundHalf(lexScore)], ['Ngữ pháp', roundHalf(gramScore)]]
      : [['Đúng yêu cầu', roundHalf(taskScore)], ['Mạch lạc', roundHalf(cohScore)], ['Từ vựng', roundHalf(lexScore)], ['Ngữ pháp', roundHalf(gramScore)]];

    const band = (Math.floor(crit.reduce((a, x) => a + x[1], 0) / crit.length * 2) / 2).toFixed(1);

    const goods = [];
    if (nw >= minTarget) goods.push(`Đạt đủ độ dài mục tiêu (${nw} từ)`);
    if (linksUsed.length >= 2) goods.push(`đã dùng tốt từ nối (${linksUsed.slice(0, 3).join(', ')})`);
    if (hasChart && trendsUsed.length >= 2) goods.push(`có từ vựng tả số liệu/xu hướng (${trendsUsed.slice(0, 3).join(', ')})`);
    if (!fixes.length && nw >= 20) goods.push('không dính các bẫy ngữ pháp phổ biến của người Việt');
    const good = goods.length
      ? goods.join(', ') + '.'
      : `Bạn đã chủ động diễn đạt ý tưởng bằng tiếng Anh (${nw} từ, ${sents.length} câu).`;

    let focus = '';
    if (fixes.length) focus = `Sửa trước lỗi "${fixes[0].wrong}" → "${fixes[0].right}", sau đó đọc lại cả câu cho quen miệng.`;
    else if (nw < minTarget) focus = `Bài hơi ngắn (${nw}/${minTarget} từ). Hãy thêm 1 lý do ("because...") và 1 ví dụ cụ thể ("For example, ...") để đạt chuẩn B1/5.0.`;
    else if (linksUsed.length < 2) focus = 'Thêm 2–3 từ nối B1 như "However,", "Although", "For example," hoặc "Therefore," để các câu liên kết mượt hơn.';
    else focus = 'Thử đa dạng hoá từ vựng bằng collocations (make a decision, meet a deadline, overall...) và nối câu ngắn thành câu ghép.';

    // Build a clean improved version applying exact grammatical rewrites + B1 framing
    const PAST_BASE = { went: 'go', did: 'do', saw: 'see', had: 'have', made: 'make', bought: 'buy', ate: 'eat', took: 'take', came: 'come', got: 'get', finished: 'finish', worked: 'work', played: 'play' };
    let better = clean.replace(/\bi\b/g, 'I');
    if (better && /^[a-z]/.test(better)) better = better[0].toUpperCase() + better.slice(1);
    better = better
      .replace(/\bvery\s+like\b/gi, 'really like')
      .replace(/\b(although\b[^.!?]{2,80}?),?\s*\bbut\b/gi, '$1,')
      .replace(/\b(because\b[^.!?]{2,80}?),?\s*\bso\b/gi, '$1,')
      .replace(/\b(i\s+am|i'm|he\s+is|she\s+is|we\s+are|they\s+are)\s+boring\b/gi, '$1 bored')
      .replace(/\b(i\s+am|i'm|he\s+is|she\s+is|we\s+are|they\s+are)\s+exciting\b/gi, '$1 excited')
      .replace(/\bopen\s+the\s+(light|lights|tv|fan|air conditioner|ac)\b/gi, 'turn on the $1')
      .replace(/\bclose\s+the\s+(light|lights|tv|fan|air conditioner|ac)\b/gi, 'turn off the $1')
      .replace(/\b(should|must|can|could|will|would)\s+to\s+([a-z]+)\b/gi, '$1 $2')
      .replace(/\bdidn['’]?t\s+(went|did|saw|had|made|bought|ate|took|came|got|finished|worked|played)\b/gi, (_, v) => "didn't " + (PAST_BASE[v.toLowerCase()] || v))
      .replace(/\b(?:i\s+am|i'm)\s+(agree|disagree|know|want|need|like|work|live|think)\b/gi, 'I $1')
      .replace(/\bmore\s+(cheaper|better|bigger|smaller|faster|slower|easier|harder|higher|lower|heavier)\b/gi, '$1')
      .replace(/\blook\s+forward\s+to\s+(hear|see|meet|work|visit|receive|talk)\b/gi, (_, v) => 'look forward to ' + (v.endsWith('e') && v !== 'see' ? v.slice(0, -1) : v) + 'ing')
      .replace(/\b(informations|advices|equipments|luggages|feedbacks|homeworks)\b/gi, m => m.slice(0, -1))
      .replace(/\b(I)\s+going\s+to\b/g, 'I am going to')
      .replace(/\b(we|they|you)\s+going\s+to\b/gi, '$1 are going to')
      .replace(/\b(he|she)\s+going\s+to\b/gi, '$1 is going to')
      .replace(/\s+,/g, ',')
      .replace(/\s{2,}/g, ' ')
      .trim();
    if (!/[.!?]$/.test(better)) better += '.';
    if (linksUsed.length === 0 && sents.length >= 2) {
      better += ' Overall, practising this topic regularly helps me communicate more clearly.';
    }

    return { crit, band, good, focus, fixes: fixes.slice(0, 5), better, offline: true };
  };

  // 6. Động cơ hội thoại nhập vai Offline (đủ cả 12 tình huống TALKS)
  const TALK_SCRIPTS = {
    t1: {
      turns: [
        { say: 'Sure! What size would you like — medium or large? And hot or iced?', hints: ['A medium iced coffee, please.', 'Large and hot, please.', 'Small iced latte, please.'] },
        { say: 'Got it. Would you like normal sugar or less sugar?', hints: ['Less sugar, please.', 'No sugar for me, thanks.', 'Just a little sugar, please.'] },
        { say: 'Perfect. Will you have it here or take it away?', hints: ['To take away, please.', 'I will drink it here.', 'Takeaway, please. Can I pay by card?'] },
        { say: 'Of course! That is four dollars. Your drink will be ready in two minutes!', hints: ['Thank you so much!', 'Here is my card. Thanks!', 'Great, I will wait over there.'] }
      ]
    },
    t2: {
      turns: [
        { say: 'Oh, the train station is not far! Are you walking or taking a bus?', hints: ['I am going on foot.', 'I want to walk there. Which way is it?', 'Is it far on foot?'] },
        { say: 'Just go straight for two blocks, then turn left at the big bank.', hints: ['Go straight and turn left at the bank?', 'Thank you! How long does it take?', 'Is it opposite the bank?'] },
        { say: 'Yes, exactly! It takes about ten minutes on foot. You will see the clock tower.', hints: ['Ten minutes is great. Thank you so much!', 'Got it, I cannot miss it. Thanks!', 'Thanks a lot for your help!'] },
        { say: 'You are welcome! Have a safe trip.', hints: ['Thanks, have a nice day!', 'Goodbye!', 'See you!'] }
      ]
    },
    t3: {
      turns: [
        { say: 'Of course, we can exchange it. What is wrong with the size — too tight or too big?', hints: ['It is a bit too small for me.', 'The sleeves are too long.', 'It does not fit me well. Do you have a medium?'] },
        { say: 'Let me check. Yes, we have that size in blue and black. Would you like to try it on?', hints: ['Yes, can I try the blue one on?', 'Sure, where is the fitting room?', 'I would like to try the black one, please.'] },
        { say: 'The fitting room is on the right. Do you also have your receipt with you?', hints: ['Yes, here is my receipt.', 'Of course, I kept the receipt in my bag.', 'Yes, I bought it yesterday.'] },
        { say: 'Everything looks good! I have updated the exchange for you. Enjoy your new shirt!', hints: ['It fits much better now. Thank you!', 'Thanks so much for your help!', 'Great, have a good afternoon!'] }
      ]
    },
    t4: {
      turns: [
        { say: 'I am sorry to hear that. How long have you had these symptoms, and do you have a fever?', hints: ['Since yesterday, and I have a mild fever.', 'For two days. My throat hurts too.', 'No fever, just a headache and runny nose.'] },
        { say: 'Okay, it sounds like a mild cold. Are you allergic to any medicine?', hints: ['No, I am not allergic to anything.', 'No, I can take normal cold medicine.', 'I do not have any allergies.'] },
        { say: 'Take one tablet after meals twice a day, and drink plenty of warm water. If it gets worse, you should see a doctor.', hints: ['Thank you. How much is the medicine?', 'Got it. Should I take it after dinner too?', 'Okay, I will rest and drink more water.'] },
        { say: 'It is eight dollars. Get plenty of rest and I hope you feel better soon!', hints: ['Thank you very much!', 'Here you go. Thanks for the advice!', 'Have a nice day!'] }
      ]
    },
    t5: {
      turns: [
        { say: 'Lovely, I see your reservation for two nights! May I see your passport, please?', hints: ['Sure, here is my passport.', 'Of course. Is my room ready now?', 'Here you go. Does the room have a window?'] },
        { say: 'Thank you. Your room is 408 on the fourth floor. Do you have any questions about the hotel?', hints: ['What time is breakfast served?', 'Could you tell me the Wi-Fi password?', 'Is breakfast included in the price?'] },
        { say: 'Breakfast is from seven to ten on the second floor, and the Wi-Fi password is written on your key card.', hints: ['That is very helpful. Thank you!', 'Great! Where is the lift?', 'Awesome, what time is check-out?'] },
        { say: 'The lift is right around the corner, and check-out is at noon. Enjoy your stay!', hints: ['Thank you so much!', 'Sounds great, thanks!', 'Have a lovely evening!'] }
      ]
    },
    t6: {
      turns: [
        { say: 'I like the overall layout, but the blue background feels a little dark. Why did you choose it?', hints: ['I chose dark blue so the white text has strong contrast.', 'It looks more professional and modern for your brand.', 'I wanted the main product to stand out clearly.'] },
        { say: 'That makes sense! What if we make the logo slightly bigger and try a warmer colour too?', hints: ['Sure, I can prepare two options for you to compare.', 'Good idea. I will revise the logo size this afternoon.', 'I can make the logo bigger and test a yellow background.'] },
        { say: 'Two options would be ideal. When can you send the updated draft?', hints: ['I will email you the revised draft tomorrow morning.', 'Can I deliver it by five p.m. tomorrow?', 'I can send both versions by Thursday noon.'] },
        { say: 'Tomorrow morning works perfectly. Thanks for taking the feedback so smoothly!', hints: ['No problem at all! I will keep you updated.', 'Thanks for the clear feedback. Talk soon!', 'Happy to help! Have a great day.'] }
      ]
    },
    t7: {
      turns: [
        { say: 'Nice to meet you! What team are you on? I am still trying to remember everyone’s names.', hints: ['I am a visual designer on the creative team.', 'I work in design, right next to marketing.', 'Nice to meet you too! I make posters and ads.'] },
        { say: 'Oh, cool! Have you had a chance to relax this weekend, or do you have any favourite hobbies?', hints: ['I usually draw and drink coffee with friends.', 'Last weekend I went to a quiet café and read a book.', 'I love photography and watching films in my free time.'] },
        { say: 'That sounds fun! Oh, here is my floor. Would you like to grab coffee together sometime this week?', hints: ['Sure, that sounds great! Let’s go on Wednesday.', 'I would love to! Just message me when you are free.', 'Sounds good! See you later!'] },
        { say: 'Awesome, see you around the office!', hints: ['See you soon!', 'Have a good day!', 'Bye!'] }
      ]
    },
    t8: {
      turns: [
        { say: 'That is a strong background! Could you tell me about one recent project you are proud of?', hints: ['Recently, I designed a product campaign for a coffee brand.', 'I worked on a social media poster series that doubled clicks.', 'Last month, I led the photo compositing for a new launch.'] },
        { say: 'Impressive! How do you usually handle tight deadlines or last-minute client changes?', hints: ['I break the task into small steps and communicate early.', 'I share a rough draft quickly so we agree on direction first.', 'I stay calm, prioritise the key changes and update the client.'] },
        { say: 'Great attitude. Do you have any questions for me about the team or this freelance role?', hints: ['What kind of projects does the team usually work on?', 'How does your team give feedback on drafts?', 'Can I work remotely most of the week?'] },
        { say: 'We mostly do brand campaigns and work hybrid with clear weekly check-ins. We will get back to you by Friday!', hints: ['Thank you for your time. I look forward to hearing from you!', 'That sounds like a great fit. Thanks so much!', 'Thank you! Have a wonderful day.'] }
      ]
    },
    t9: {
      turns: [
        { say: 'Oh really? Where did you go, and who did you go with?', hints: ['I went to a quiet café with my close friend.', 'I stayed home because it rained heavily.', 'I visited my family and cooked dinner together.'] },
        { say: 'Sounds nice! Did anything funny or unexpected happen?', hints: ['Yes, I forgot my umbrella and got completely wet!', 'Actually, the food was much spicier than we expected.', 'Nothing crazy, it was just really relaxing.'] },
        { say: 'Haha, what a story! So are you feeling rested for Monday now?', hints: ['Yes, I feel much better and ready for work.', 'Mostly! Although I still need a big coffee.', 'Yes, it was the best weekend in a long time.'] },
        { say: 'Same here! Have a productive week ahead!', hints: ['Thanks, you too!', 'See you around!', 'Have a great week!'] }
      ]
    },
    t10: {
      turns: [
        { say: 'I am afraid Tuesday and Thursday are completely full. How about Wednesday or Friday?', hints: ['Friday works well for me. What time?', 'Let’s meet on Wednesday afternoon, please.', 'Could we do Friday morning at ten?'] },
        { say: 'Friday at ten a.m. is free! Would you prefer to meet online or at our office?', hints: ['Let’s meet at your office so we can review the prints.', 'Online is easier for me if that is okay.', 'In person at your office works great.'] },
        { say: 'Perfect, I have booked Friday at ten in the small meeting room. Shall I send a calendar invite?', hints: ['Yes, please send it to my work email.', 'That would be great, thank you!', 'Yes please, and I will bring the printed drafts.'] },
        { say: 'Done! Thank you for calling, and we will see you on Friday.', hints: ['Thank you! See you on Friday.', 'Sounds good. Goodbye!', 'Thanks for your help!'] }
      ]
    },
    t11: {
      turns: [
        { say: 'Wow, time flies! How long have you been doing that job? Have you enjoyed it?', hints: ['I have worked as a designer for three years and I really enjoy it.', 'Since 2022! It is busy, although I have learned a lot.', 'For a few years now. What about you?'] },
        { say: 'I have moved back to the city recently after working abroad! Have you travelled anywhere exciting lately?', hints: ['I went to Da Lat last summer, and I have always wanted to visit Japan.', 'Not abroad yet, because I have been focusing on my career.', 'Yes, I took a short beach trip last month.'] },
        { say: 'We definitely have so much to catch up on! Are you free for dinner next week?', hints: ['Yes! I would love to catch up. How about Saturday?', 'Sure, text me when you are free next week.', 'Sounds great! Let’s swap phone numbers.'] },
        { say: 'Deal! I will message you tomorrow. So good to see you again!', hints: ['So good to see you too! Take care!', 'Looking forward to it! Bye!', 'See you next week!'] }
      ]
    },
    t12: {
      turns: [
        { say: 'Interesting! Which week had the highest views, and did orders increase as well?', hints: ['Week two reached a peak, although orders remained stable.', 'Views doubled in week two, while sales rose slightly.', 'Overall, views increased sharply, especially on Fridays.'] },
        { say: 'Good summary. Why do you think views rose so much in that week?', hints: ['Because a popular creator shared our post.', 'I think the brighter colour contrast caught more attention.', 'Because of the short video format and clear headline.'] },
        { say: 'Makes sense. What should we improve for next month’s campaign?', hints: ['We should make the buy button clearer and test two versions.', 'I recommend posting earlier in the week and tracking clicks.', 'However, we should keep the design simple so mobile users notice it.'] },
        { say: 'Clear and practical report. Thanks a lot — let’s apply that next month!', hints: ['Thank you! I will prepare the new draft soon.', 'Sounds like a plan!', 'Glad it was helpful!'] }
      ]
    }
  };

  const offlineTalkReply = (talkId, userText, turnIndex) => {
    const script = TALK_SCRIPTS[talkId] || TALK_SCRIPTS.t1;
    const step = script.turns[Math.min(turnIndex, script.turns.length - 1)];
    const traps = detectTraps(userText);
    const fix = traps[0] ? { right: traps[0].right, why: traps[0].why } : null;
    return { reply: step.say, fix };
  };

  const offlineTalkHints = (talkId, turnIndex) => {
    const script = TALK_SCRIPTS[talkId] || TALK_SCRIPTS.t1;
    const step = script.turns[Math.min(turnIndex, script.turns.length - 1)];
    return step.hints;
  };

  // 7. Phòng thay đồ Offline (nếu không có Claude API)
  const offlineRestyle = input => {
    const t = input.trim();
    const isVi = /[àáạảãâầấậẩẫăằắặẳẵèéẹẻẽêềếệểễìíịỉĩòóọỏõôồốộổỗơờớợởỡùúụủũưừứựửữỳýỵỷỹđ]/i.test(t);
    const base = isVi ? 'I might send the file a little late.' : t.replace(/[.!?]*$/, '.');
    return [
      { en: `Please accept my apologies; ${base.charAt(0).toLowerCase() + base.slice(1)}`, vi: 'Rất trang trọng, dùng trong email/thư chính thức.' },
      { en: `Just a quick update: ${base.charAt(0).toLowerCase() + base.slice(1)} Thanks for understanding.`, vi: 'Lịch sự, rõ ràng ở môi trường công sở.' },
      { en: base, vi: 'Tự nhiên, an toàn cho giao tiếp hằng ngày.' },
      { en: `Hey, heads up — ${base.charAt(0).toLowerCase() + base.slice(1)}`, vi: 'Thân mật với đồng nghiệp hoặc bạn bè.' },
      { en: `Lowkey running behind ngl — ${base.charAt(0).toLowerCase() + base.slice(1)}`, vi: 'Kiểu Gen Z trên mạng, chỉ dùng với bạn thân.' },
      { en: base.toLowerCase().replace(/[.!?]/g, '').replace(/\bplease\b/g, 'pls').replace(/\bthanks\b/g, 'thx'), vi: 'Nhắn tin nhanh, viết gọn không dấu câu.' }
    ];
  };

  // 8. Cố vấn học tập thích ứng (Adaptive Smart Coach cho trang Home)
  const getSmartCoach = ({ skE, S, mDueCount, revCount, cwIdx, WEEKS, PAIRS }) => {
    // Ưu tiên 1: Có lỗi tới hạn cần gỡ theo FSRS
    if (mDueCount >= 3) {
      return {
        badge: 'Cố vấn FSRS',
        icon: 'puzzle-piece',
        title: `Gỡ ${mDueCount} thẻ lỗi sắp quên`,
        desc: 'Ôn đúng thời điểm giúp biến lỗi sai thành phản xạ chuẩn B1.',
        action: 'mgo'
      };
    }
    // Ưu tiên 2: Âm cuối bị rớt nhiều khi thu âm
    const fin = S.pron?.f;
    if (fin && fin.n >= 5 && fin.m / fin.n > 0.3) {
      return {
        badge: 'Luyện phát âm thông minh',
        icon: 'studio-microphone',
        title: `Bạn hay bỏ âm cuối (${Math.round(fin.m / fin.n * 100)}%)`,
        desc: 'Tập 2 phút cặp âm cuối từ (bike/buy, seat/see) để giám khảo nghe rõ hơn hẳn.',
        action: 'drill',
        extra: 'data-i="fin"'
      };
    }
    // Ưu tiên 3: Nhiều từ tới hạn ôn FSRS
    if (revCount >= 6) {
      return {
        badge: 'Nhắc ôn Spaced Repetition',
        icon: 'seedling',
        title: `${revCount} từ tới lịch tưới cây`,
        desc: 'Ôn 3 phút để giữ trí nhớ đạt ngưỡng 90% theo thuật toán FSRS.',
        action: 'duego'
      };
    }
    // Ưu tiên 4: Tìm kỹ năng yếu nhất từ Bayesian IRT
    const skills = [
      { k: 'gram', n: 'Ngữ pháp', e: skE('gram'), act: 'gramo', extra: `data-w="${cwIdx}"`, icon: 'puzzle-piece' },
      { k: 'vocab', n: 'Từ vựng', e: skE('vocab'), act: 'open', extra: 'data-k="cards"', icon: 'card-index-dividers' },
      { k: 'listen', n: 'Nghe', e: skE('listen'), act: 'task', extra: `data-w="${cwIdx}" data-s="1" data-k="listen"`, icon: 'headphone' },
      { k: 'read', n: 'Đọc hiểu', e: skE('read'), act: 'task', extra: `data-w="${cwIdx}" data-s="2" data-k="read"`, icon: 'open-book' }
    ];
    const measured = skills.filter(x => x.e.n >= 3).sort((a, b) => a.e.m - b.e.m);
    if (measured.length >= 2 && measured[measured.length - 1].e.m - measured[0].e.m >= 0.45) {
      const w = measured[0];
      return {
        badge: 'Cân bằng 4 kỹ năng',
        icon: w.icon,
        title: `Đẩy nhanh kỹ năng ${w.n}`,
        desc: `${w.n} đang thấp hơn mặt bằng chung của bạn — luyện ngay một bài ngắn để lên đều B1.`,
        action: w.act,
        extra: w.extra
      };
    }
    // Mặc định: Sổ tay tầng hiện tại
    return {
      badge: 'Sổ tay chuẩn B1',
      icon: 'open-book',
      title: `Mở Sổ tay tầng ${cwIdx + 1}: ${WEEKS[cwIdx].t}`,
      desc: 'Xem trước câu mẫu có loa đọc thường/chậm, công thức ngữ pháp và bẫy người Việt.',
      action: 'guidebook',
      extra: `data-w="${cwIdx}"`
    };
  };

  window.ACADEMIC = {
    GLOSSARY,
    VN_TRAPS,
    detectTraps,
    offlineLookup,
    offlineReview,
    offlineTalkReply,
    offlineTalkHints,
    offlineRestyle,
    getSmartCoach
  };
})();
