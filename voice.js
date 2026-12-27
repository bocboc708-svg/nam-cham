// ---- Luyện giọng. Âm lõi (ảnh hưởng nghe hiểu) và âm thuộc giọng riêng, theo Lingua Franca Core của Jennifer Jenkins
const OWN = { TH: 1, DH: 1, AA: 1, AO: 1, AH: 1, UH: 1, OW: 1, AW: 1, OY: 1, ZH: 1 };
const ALT = { TH: ['T', 'S'], DH: ['D'], SH: ['S'], S: ['SH'], V: ['W', 'Y'], W: ['V'], CH: ['T', 'SH'], R: ['L'], L: ['N'], N: ['L', 'NG'], NG: ['N'], P: ['B'], B: ['P'], JH: ['Y', 'CH'], F: ['P'] };
// Câu nghe giọng: đủ các âm người Việt hay vấp
const DIAG = [['She sells cheap shoes at the beach', 'Cô ấy bán giày rẻ ở bãi biển.'], ['I think three things are very different', 'Tôi nghĩ ba thứ rất khác nhau.'], ['Please leave the big black bag in the car', 'Làm ơn để cái túi đen lớn trong xe.'], ['My friend asked me to fix the first page', 'Bạn tôi nhờ tôi sửa trang đầu.'], ['We watched a good film last night', 'Tối qua chúng tôi xem một phim hay.'], ['Who would like some fried rice and fish', 'Ai muốn ăn cơm chiên và cá?']];
// Cặp từ dễ nhầm: [nhóm, vì sao, cách làm, các cặp]. Chỉ giữ cặp mà máy phân biệt đủ tin
const PAIRS = [
  { id: 'fin', t: 'Âm cuối từ', why: 'Bỏ âm cuối là ra từ khác hẳn.', how: 'Đọc xong nguyên âm, đừng dừng lại. Đưa lưỡi hoặc môi tới âm cuối rồi thả một hơi nhẹ.', p: [['bike', 'buy'], ['nose', 'no'], ['wife', 'why'], ['plate', 'play'], ['place', 'play'], ['seat', 'see'], ['road', 'row'], ['time', 'tie']] },
  { id: 'ssh', t: '/s/ và /ʃ/', why: 'See là nhìn, she là cô ấy.', how: '/s/: môi cười, hơi xì mỏng. /ʃ/: chu môi như “suỵt”, hơi dày hơn.', p: [['see', 'she'], ['sip', 'ship'], ['sell', 'shell'], ['sort', 'short'], ['sign', 'shine'], ['save', 'shave']] },
  { id: 'vw', t: '/v/ và /w/', why: 'Người Việt hay đọc v thành “d” hoặc “gu”.', how: '/v/: răng trên chạm môi dưới, rung. /w/: chu tròn môi, răng không chạm.', p: [['vest', 'west'], ['vine', 'wine'], ['vet', 'wet'], ['veil', 'whale'], ['verse', 'worse']] },
  { id: 'ln', t: '/l/ và /n/', why: 'Light là ánh sáng, night là đêm.', how: '/l/: hơi thoát hai bên lưỡi, bịt mũi vẫn đọc được. /n/: hơi ra mũi, bịt mũi là tắc.', p: [['light', 'night'], ['low', 'no'], ['lock', 'knock'], ['line', 'nine'], ['slow', 'snow'], ['lap', 'nap']] },
  { id: 'rl', t: '/r/ và /l/', why: 'Fried rice mà thành “flied lice” là chấy chiên đó.', how: '/r/: lưỡi cong về sau, không chạm đâu cả. /l/: đầu lưỡi chạm nướu trên.', p: [['rice', 'lice'], ['right', 'light'], ['road', 'load'], ['wrong', 'long'], ['grass', 'glass'], ['pray', 'play']] },
  { id: 'pb', t: '/p/ và /b/ đầu từ', why: 'Tiếng Việt gần như không có /p/ đầu từ.', how: '/p/: bật hơi mạnh, tờ giấy trước miệng phải bay. /b/: không bật hơi, rung cổ.', p: [['pie', 'buy'], ['pack', 'back'], ['pig', 'big'], ['pear', 'bear'], ['pay', 'bay'], ['cap', 'cab']] },
  { id: 'cht', t: '/tʃ/ và /t/', why: 'Chip là khoai tây chiên lát, tip là tiền boa.', how: '/tʃ/: chu môi, bật mạnh có tiếng xì. /t/: lưỡi bật gọn, không xì.', p: [['chip', 'tip'], ['chose', 'toes'], ['cheese', 'teas'], ['catch', 'cat'], ['beach', 'beat'], ['coach', 'coat']] }
];
// ---- Phong cách nói
const STY = [
  { id: 'f', n: 'Trang trọng', d: 'Diễn văn, thư gửi cơ quan, IELTS Writing', icon: 'top-hat', c: '#a3b2ff', who: 'anf', tip: 'Câu đủ, không viết tắt (I am, không phải I’m), từ dài hơn một chút.' },
  { id: 'w', n: 'Công sở', d: 'Họp, email, khách hàng', icon: 'briefcase', c: '#6edcb2', who: 'anw', tip: 'Lịch sự, rõ việc. Dùng could, would, just checking.' },
  { id: 'n', n: 'Hằng ngày', d: 'Người lạ, hàng xóm, IELTS Speaking', icon: 't-shirt', c: '#ffd33d', who: 'an', tip: 'An toàn nhất. Không chắc nên nói kiểu nào thì chọn kiểu này.' },
  { id: 'c', n: 'Thân mật', d: 'Bạn bè, đồng nghiệp thân', icon: 'billed-cap', c: '#ff9478', who: 'anc', tip: 'Nói tắt, bỏ bớt chữ: gonna, wanna, yeah.' },
  { id: 's', n: 'Slang, Gen Z', d: 'Bạn cùng tuổi, TikTok, bình luận', icon: 'sunglasses', c: '#ff9fd0', who: 'ans', tip: 'Vui nhưng mau cũ. Nói sai chỗ nghe rất gượng.' },
  { id: 't', n: 'Nhắn tin', d: 'Chat với bạn', icon: 'mobile-phone', c: '#cfd6ff', who: 'ant', tip: 'Viết tắt, ít dấu câu. Chỉ để gõ, đừng đọc thành tiếng.' }
];
// Mỗi ý: [việc, nghĩa, câu theo thứ tự f,w,n,c,s,t]
const SAYS = [
  ['Khen ai đó làm tốt', 'clapping-hands', ['I was most impressed by your presentation.', 'Great work on the presentation.', 'Your presentation was really good.', 'That was awesome!', 'You ate that. Total slay!', 'omg that was so good']],
  ['Chào hỏi', 'waving-hand', ['Good morning. It is a pleasure to meet you.', 'Good morning. Nice to meet you.', 'Hi, how are you?', 'Hey, what’s up?', 'Heyyy bestie!', 'hey wyd']],
  ['Nhờ giúp', 'open-hands', ['I would be grateful if you could assist me.', 'Could you help me with this, please?', 'Can you help me, please?', 'Can you give me a hand?', 'Help me out, pretty please!', 'can u help me rq']],
  ['Xin lỗi vì trễ', 'alarm-clock', ['Please accept my apologies for the delay.', 'Sorry for the delay. I’ll send it by noon.', 'I’m sorry I’m late.', 'Sorry, my bad!', 'My bad, I’m literally the worst.', 'sry omw']],
  ['Đồng ý', 'thumbs-up', ['I entirely agree with your proposal.', 'I agree. Let’s go with that.', 'Yes, I think so too.', 'Yeah, totally!', 'Facts. No cap.', 'yep fr']],
  ['Không đồng ý', 'thumbs-down', ['I am afraid I must respectfully disagree.', 'I see your point, but I have a concern.', 'I don’t really agree.', 'Hmm, I don’t think so.', 'Nah, that ain’t it.', 'nah lol']],
  ['Từ chối lời mời', 'palm-down-hand', ['I regret that I am unable to attend.', 'Thank you, but I can’t make it this time.', 'Sorry, I can’t come tonight.', 'I’m gonna pass this time.', 'Can’t, I’m in my hermit era.', 'cant tn sorry']],
  ['Chưa nghe kịp', 'ear', ['I beg your pardon. Could you repeat that?', 'Sorry, could you go over that again?', 'Sorry, can you say that again?', 'Wait, what?', 'I’m sorry, WHAT?', 'wdym']],
  ['Chê nhẹ một thiết kế', 'framed-picture', ['The design does not yet meet our expectations.', 'I think we could push the design further.', 'I don’t really like this design.', 'It’s not quite there yet.', 'It’s kinda mid, not gonna lie.', 'its mid ngl']],
  ['Cảm ơn', 'folded-hands', ['I sincerely appreciate your support.', 'Thanks for your help on this.', 'Thank you so much.', 'Thanks a lot!', 'You’re a real one.', 'tysm']],
  ['Tạm biệt', 'door', ['It was a pleasure speaking with you. Goodbye.', 'Thanks for your time. Talk to you soon.', 'See you tomorrow.', 'Catch you later!', 'I’m out. Peace!', 'ttyl']]
];
// slang: [từ, nghĩa, ví dụ, nghĩa ví dụ, độ dùng, ghi chú]
const SLANG = [
  ['slay', 'làm quá xuất sắc, đẹp đỉnh', 'You slayed that outfit.', 'Bộ đồ đó bạn mặc đỉnh thật.', 'Đang cũ dần', 'Bắt nguồn từ cộng đồng ballroom LGBTQ+ da đen và Latinh ở New York, rồi mới lên TikTok. Nghĩa gốc là giết, nên đừng dùng khi viết trang trọng.'],
  ['ate', 'làm quá đỉnh (ăn trọn)', 'She ate that performance.', 'Cô ấy diễn quá đỉnh.', 'Bạn bè, mạng', 'Hay thêm “and left no crumbs”: ăn sạch không chừa vụn nào.'],
  ['no cap', 'nói thật, không xạo', 'Best noodles ever, no cap.', 'Mì ngon nhất đời, nói thật.', 'Bạn bè, mạng', 'Cap là nói xạo. No cap là không xạo.'],
  ['lowkey', 'hơi hơi, thầm thầm', 'I lowkey miss the office.', 'Tôi hơi nhớ văn phòng.', 'Ai cũng hiểu', 'Ngược lại là highkey: công khai, rất rõ.'],
  ['vibe', 'không khí, cảm giác', 'This café has a good vibe.', 'Quán này có không khí dễ chịu.', 'Ai cũng hiểu', 'Dùng được cả khi nói về moodboard với đồng nghiệp.'],
  ['it’s giving', 'trông ra chất…', 'It’s giving retro.', 'Trông rất chất retro.', 'Bạn bè, mạng', 'Rất hợp để tả cảm giác của một layout, nhưng chỉ nói trong nhóm thân.'],
  ['mid', 'xoàng, tầm thường', 'The movie was mid.', 'Phim xoàng.', 'Bạn bè, mạng', 'Chê khá nặng. Đừng nói với khách về bản của người khác.'],
  ['sus', 'đáng nghi', 'That email looks sus.', 'Email đó trông đáng nghi.', 'Ai cũng hiểu', 'Rút gọn của suspicious.'],
  ['ghost', 'im lặng biến mất, không trả lời', 'The client ghosted us.', 'Khách lặn mất tăm.', 'Ai cũng hiểu', 'Freelancer cần từ này lắm.'],
  ['rizz', 'sức hút, tài tán tỉnh', 'He has serious rizz.', 'Anh ta có duyên thật.', 'Bạn bè, mạng', 'Rút từ charisma.'],
  ['spill the tea', 'kể chuyện hậu trường đi', 'Come on, spill the tea!', 'Kể nghe coi!', 'Bạn bè, mạng', 'Tea ở đây là chuyện hóng được.'],
  ['bet', 'được, chốt', 'Lunch at one? Bet.', 'Một giờ ăn trưa? Chốt.', 'Bạn bè, mạng', 'Một chữ là đủ để đồng ý.'],
  ['salty', 'cay cú', 'Don’t be salty about it.', 'Đừng cay cú nữa.', 'Ai cũng hiểu', 'Mặn chát vì thua.'],
  ['cringe', 'sượng, muốn độn thổ', 'My old designs are so cringe.', 'Mấy thiết kế cũ của tôi sượng ghê.', 'Ai cũng hiểu', 'Vừa là động từ co rúm, vừa là tính từ.'],
  ['flex', 'khoe', 'Weird flex, but okay.', 'Khoe gì lạ vậy, mà thôi cũng được.', 'Ai cũng hiểu', 'Gốc là gồng cơ bắp.'],
  ['GOAT', 'giỏi nhất mọi thời', 'She’s the GOAT.', 'Cô ấy là số một.', 'Ai cũng hiểu', 'Greatest Of All Time, không liên quan con dê.']
];
// Đố: [tình huống, kiểu đúng, vì sao]
const STQ = [['Nhắn sếp mới: file sẽ trễ hai tiếng', 'w', 3, 'Với sếp: lịch sự, nói rõ việc và giờ.'], ['Bạn thân vừa đăng ảnh tốt nghiệp', 's', 0, 'Bạn thân, trên mạng: slang là hợp.'], ['Giám khảo IELTS hỏi, bạn chưa nghe kịp', 'n', 7, 'Nói tự nhiên, lịch sự vừa đủ.'], ['Thư từ chối dự lễ của lãnh sự quán', 'f', 6, 'Cơ quan nhà nước: trang trọng.'], ['Họp với khách, bạn không đồng ý', 'w', 5, 'Công nhận ý họ trước, rồi nêu lo ngại.'], ['Đồng nghiệp thân rủ đi ăn, bạn bận', 'c', 6, 'Thân nhau thì nói gọn.'], ['Gặp hàng xóm mới trong thang máy', 'n', 1, 'Người mới quen: kiểu hằng ngày là an toàn.'], ['Khen đồng nghiệp trước cả phòng', 'w', 0, 'Nơi làm việc: khen rõ việc họ làm.']];
CAST.anf = { ...CAST.an, top: '#17183a', tie: '#ff6b4a' }; CAST.anw = { ...CAST.an, top: '#5468ff' }; CAST.anc = { ...CAST.an, top: '#ffd33d', cap: '#ff6b4a' }; CAST.ans = { ...CAST.an, top: '#5468ff', sg: 1 }; CAST.ant = { ...CAST.an, top: '#3cc793', gl: 1 };
const dressed = s => `<svg viewBox="0 0 360 170" aria-hidden="true"><rect width="360" height="170" fill="${s.c}"/><path d="M70 34h220" stroke="#17183a" stroke-width="5" stroke-linecap="round"/><g opacity=".5">${[[84, 'top-hat'], [250, 't-shirt']].map(([x, i]) => `<svg x="${x}" y="36" width="42" height="42" viewBox="0 0 32 32">${ICONS[i]}</svg>`).join('')}</g><g transform="translate(0 -44)">${person(s.who, 180)}${s.id === 's' ? '<path d="M150 108h26q2 14-12 14t-14-14zM184 108h26q0 14-14 14t-12-14zM174 110h12" fill="#17183a" stroke="#17183a" stroke-width="3" stroke-linejoin="round"/>' : ''}</g><svg x="286" y="84" width="60" height="60" viewBox="0 0 32 32">${ICONS[s.icon]}</svg></svg>`;
