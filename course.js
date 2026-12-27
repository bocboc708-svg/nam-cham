// Lộ trình 12 tuần. Mỗi tuần: 1 phim, 1 điểm ngữ pháp, 1 chủ đề từ, 1 bài nói, 1 bài viết. Tiến độ lưu theo số thứ tự tuần, đừng đổi thứ tự.
const STAGES = [
  { n: 'Chặng 1: Nói chuyện hằng ngày', d: 'Câu ngắn, từ quen, nghe chậm.', c: '#ffd33d', w: [0, 1, 2, 3] },
  { n: 'Chặng 2: Kể, so sánh, lên kế hoạch', d: 'Nói dài hơn, nối các ý với nhau.', c: '#ff9478', w: [4, 5, 6, 7] },
  { n: 'Chặng 3: Vào dạng bài IELTS', d: 'Tả biểu đồ, nêu ý kiến, nói 1–2 phút.', c: '#a3b2ff', w: [8, 9, 10, 11] }
];
// Lời thoại: người nói (a là An, b là người kia) | tiếng Anh | nghĩa | hình | từ khoá
const WEEKS = [
{ t: 'Chào hỏi và giới thiệu', icon: 'waving-hand', can: 'giới thiệu bản thân và công việc trong 5 câu', topic: 'Buổi sáng', talk: 't7',
  film: { t: 'Ngày đầu đi làm', bg: 'office', b: 'ben', lines: `
b|Hi! Are you the new designer?|Chào! Bạn là designer mới hả?|artist-palette|designer
a|Yes, I am. My name is An.|Đúng rồi. Tôi tên An.|identification-card|name
b|Nice to meet you, An. I'm Ben. I work next to you.|Rất vui được gặp An. Tôi là Ben, ngồi cạnh bạn.|handshake|meet
a|What do you do here?|Bạn làm gì ở đây?|thinking-face|do
b|I write the words, and you make the pictures.|Tôi viết chữ, còn bạn làm hình.|memo|words
a|Great! What time does the team start work?|Hay quá! Nhóm mình bắt đầu làm lúc mấy giờ?|alarm-clock|start
b|We start at nine, but everyone makes coffee first.|Chín giờ, nhưng ai cũng pha cà phê trước đã.|hot-beverage|coffee
a|Perfect. I need a big one!|Tuyệt. Tôi cần một ly lớn!|smiling-face-with-hearts|big`,
    qs: [{ q: 'What is Ben’s job?', opts: ['He makes pictures', 'He writes words', 'He makes coffee'], a: 1 }, { q: 'What time do they start work?', opts: ['At eight', 'At nine', 'At ten'], a: 1 }, { q: 'What does An need?', opts: ['A big coffee', 'A new desk', 'A meeting'], a: 0 }] },
  gram: { t: 'Hiện tại đơn', why: 'Dùng cho thói quen và sự thật: việc bạn làm mỗi ngày, công việc của bạn.', viz: 'habit', pat: [['She', 0], ['works', 1], ['in an agency', 2]], tip: 'He, she, it thì động từ thêm -s. Câu hỏi và câu phủ định mượn do, does.',
    ex: [['I start work at nine.', 'Tôi bắt đầu làm lúc chín giờ.'], ['She works next to me.', 'Cô ấy ngồi làm cạnh tôi.'], ['Do you live near here?', 'Bạn sống gần đây không?']], trap: ['She work in a studio.', 'She works in a studio.'],
    q: [{ q: 'My sister ______ in a bank.', opts: ['work', 'works', 'working'], a: 1, why: 'My sister là she, nên works.' }, { q: '______ you drink coffee?', opts: ['Do', 'Does', 'Are'], a: 0, why: 'Có động từ drink, chủ ngữ you: mượn do.' }, { q: 'He ______ like meetings.', opts: ['don’t', 'isn’t', 'doesn’t'], a: 2, why: 'He đi với doesn’t.' }, { q: 'We ______ at nine every day.', opts: ['starts', 'start', 'are start'], a: 1, why: 'We giữ nguyên động từ.' }, { q: 'What time ______ she get up?', opts: ['do', 'does', 'is'], a: 1, why: 'She đi với does, get giữ nguyên.' }] },
  say: 'Introduce yourself. What is your name? What do you do? What do you usually do in the morning?', write: 'Write about your normal working day. Use at least three times (for example: at seven, after lunch, in the evening).' },
{ t: 'Gọi món, ăn uống', icon: 'steaming-bowl', can: 'gọi món và hỏi thêm mà không cần chỉ tay', topic: 'Ăn uống', talk: 't1',
  film: { t: 'Ly cà phê sai', bg: 'cafe', b: 'barista', lines: `
b|Hello! What would you like?|Xin chào! Bạn dùng gì?|speech-balloon|would
a|I'd like an iced coffee, please.|Cho tôi một ly cà phê đá.|cup-with-straw|iced
b|Sure. Would you like any sugar?|Được ạ. Bạn có dùng đường không?|salt|sugar
a|Just a little. And some cake, please.|Một chút thôi. Và cho tôi ít bánh.|shortcake|cake
b|Here you are. One hot tea and a sandwich.|Của bạn đây. Một trà nóng và một bánh mì kẹp.|teacup-without-handle|tea
a|Sorry, I ordered an iced coffee and some cake.|Xin lỗi, tôi gọi cà phê đá và bánh ngọt mà.|confused-face|ordered
b|Oh no, I'm so sorry! That was for him.|Ôi, xin lỗi bạn! Phần đó của anh kia.|flushed-face|sorry
a|No worries. Actually, the sandwich looks delicious!|Không sao. Mà bánh mì trông ngon thật!|face-savoring-food|delicious`,
    qs: [{ q: 'What did An order?', opts: ['Hot tea', 'Iced coffee', 'Orange juice'], a: 1 }, { q: 'How much sugar does she want?', opts: ['None', 'A little', 'A lot'], a: 1 }, { q: 'What was the problem?', opts: ['The price was wrong', 'The café was closed', 'She got the wrong order'], a: 2 }] },
  gram: { t: 'Some, any và I’d like', why: 'Gọi món lịch sự, nói về số lượng không cần đếm chính xác.', viz: 'none', pat: [['I’d like', 1], ['some', 2], ['water', 0]], tip: 'Some dùng trong câu khẳng định và khi mời. Any dùng trong câu phủ định và đa số câu hỏi.',
    ex: [['I’d like some noodles, please.', 'Cho tôi một ít mì.'], ['We don’t have any milk.', 'Chúng tôi không còn sữa.'], ['Would you like some tea?', 'Bạn dùng trà không?']], trap: ['I like a coffee, please.', 'I’d like a coffee, please.'],
    q: [{ q: 'I’d like ______ rice, please.', opts: ['a', 'any', 'some'], a: 2, why: 'Rice không đếm được, câu khẳng định: some.' }, { q: 'There isn’t ______ sugar left.', opts: ['any', 'some', 'a'], a: 0, why: 'Câu phủ định dùng any.' }, { q: '______ like the menu, please.', opts: ['I', 'I’d', 'I’m'], a: 1, why: 'Muốn xin lịch sự: I’d like.' }, { q: 'Would you like ______ water?', opts: ['some', 'many', 'a'], a: 0, why: 'Lời mời thì dùng some.' }, { q: 'How ______ sugar do you want?', opts: ['many', 'much', 'some'], a: 1, why: 'Sugar không đếm được: how much.' }] },
  say: 'Talk about food you like. What do you usually eat for lunch? Do you prefer cooking or eating out? Why?', write: 'Write about your favourite place to eat. Where is it? What do you order? Why do you like it?' },
{ t: 'Đi lại, hỏi đường', icon: 'motor-scooter', can: 'hỏi đường và chỉ đường bằng câu hoàn chỉnh', topic: 'Đi lại', talk: 't2',
  film: { t: 'Lạc đường tới buổi chụp', bg: 'street', b: 'local', lines: `
a|Excuse me, I think I'm lost.|Xin lỗi, hình như tôi bị lạc.|world-map|lost
b|Where are you going?|Bạn đang đi đâu?|compass|going
a|To Bright Room Studio. It's on Green Street.|Tới studio Bright Room, ở đường Green.|camera|Studio
b|Go straight and turn left at the bank.|Đi thẳng rồi rẽ trái ở ngân hàng.|bank|left
a|Turn left at the bank. Is it far?|Rẽ trái ở ngân hàng. Có xa không?|thinking-face|far
b|No, it's about five minutes on foot.|Không, đi bộ chừng năm phút.|person-walking|foot
a|Is there a bus stop near the studio?|Gần studio có trạm xe buýt không?|bus-stop|near
b|Yes, it's opposite the studio. You can't miss it.|Có, đối diện studio. Dễ thấy lắm.|eyes|opposite`,
    qs: [{ q: 'Where does An want to go?', opts: ['A bank', 'A studio', 'A bus station'], a: 1 }, { q: 'Where should she turn left?', opts: ['At the bank', 'At the café', 'At the bus stop'], a: 0 }, { q: 'The bus stop is ______ the studio.', opts: ['behind', 'far from', 'opposite'], a: 2 }] },
  gram: { t: 'Giới từ chỉ nơi chốn', why: 'Nói vật ở đâu, đi hướng nào. Cũng cần khi tả tranh.', viz: 'place', pat: [['The studio', 0], ['is', 1], ['next to the bank', 2]], tip: 'At cho một điểm, on cho mặt phẳng hoặc tên đường, in cho không gian bao quanh.',
    ex: [['Turn left at the bank.', 'Rẽ trái ở ngân hàng.'], ['The café is on Green Street.', 'Quán ở đường Green.'], ['My phone is in my bag.', 'Điện thoại ở trong túi.']], trap: ['I live in Green Street number 5.', 'I live at 5 Green Street.'],
    q: [{ q: 'Meet me ______ the bus stop.', opts: ['at', 'in', 'on'], a: 0, why: 'Trạm xe là một điểm hẹn: at.' }, { q: 'The keys are ______ the table.', opts: ['in', 'on', 'at'], a: 1, why: 'Nằm trên mặt bàn: on.' }, { q: 'She is ______ the car.', opts: ['on', 'at', 'in'], a: 2, why: 'Bên trong xe hơi: in.' }, { q: 'The bank is ______ the café and the shop.', opts: ['between', 'opposite', 'next'], a: 0, why: 'Ở giữa hai nơi: between.' }, { q: 'The hotel is ______ to the station.', opts: ['near', 'next', 'behind'], a: 1, why: 'Cụm cố định: next to.' }] },
  say: 'How do you travel to work? Describe the way from your home to your office. What do you see on the way?', write: 'Your friend wants to visit your home. Write directions from the nearest big street.' },
{ t: 'Kể chuyện đã qua', icon: 'house-with-garden', can: 'kể một chuyện hôm qua có mở đầu và kết thúc', topic: 'Nhà cửa', talk: 't9',
  film: { t: 'Chuyện cái vòi nước', bg: 'home', b: 'local', lines: `
b|You look tired. What happened?|Trông cô mệt vậy. Có chuyện gì?|yawning-face|happened
a|I didn't sleep last night. The tap broke!|Tối qua tôi không ngủ được. Vòi nước bị hư!|droplet|broke
b|Oh no! What did you do?|Trời! Rồi cô làm sao?|astonished-face|did
a|First, I called my brother, but he was asleep.|Đầu tiên tôi gọi em trai, nhưng nó ngủ rồi.|telephone-receiver|called
a|Then I watched a video and fixed it myself.|Rồi tôi xem video và tự sửa.|wrench|fixed
b|Really? Did it work?|Thật hả? Có được không?|thinking-face|work
a|Yes, but the kitchen was full of water.|Được, nhưng nhà bếp ngập nước.|water-wave|water
b|Next time, call me. I was a plumber for ten years!|Lần sau gọi tôi. Tôi từng làm thợ nước mười năm đó!|toolbox|plumber`,
    qs: [{ q: 'Why didn’t An sleep?', opts: ['She worked late', 'The tap broke', 'Her brother called'], a: 1 }, { q: 'How did she learn to fix it?', opts: ['From a video', 'From her brother', 'From a book'], a: 0 }, { q: 'What was the neighbour’s job?', opts: ['A teacher', 'A cook', 'A plumber'], a: 2 }] },
  gram: { t: 'Quá khứ đơn', why: 'Kể việc đã xong ở một lúc rõ ràng: yesterday, last week, in 2020.', viz: 'past', pat: [['I', 0], ['called', 1], ['my brother last night', 2]], tip: 'Thêm -ed, trừ động từ bất quy tắc: go/went, break/broke, buy/bought. Có did thì động từ về nguyên mẫu.',
    ex: [['I fixed the tap yesterday.', 'Hôm qua tôi sửa vòi nước.'], ['We went to the beach last month.', 'Tháng trước chúng tôi đi biển.'], ['Did you see the email?', 'Bạn thấy email chưa?']], trap: ['I didn’t went there.', 'I didn’t go there.'],
    q: [{ q: 'She ______ the window yesterday.', opts: ['opens', 'opened', 'open'], a: 1, why: 'Yesterday: quá khứ, thêm -ed.' }, { q: 'Did you ______ the file?', opts: ['sent', 'sends', 'send'], a: 2, why: 'Sau did là nguyên mẫu.' }, { q: 'We ______ to Da Lat last summer.', opts: ['went', 'go', 'goed'], a: 0, why: 'Go là bất quy tắc: went.' }, { q: 'It ______ very hot last night.', opts: ['is', 'was', 'were'], a: 1, why: 'It đi với was.' }, { q: 'I ______ finish the work.', opts: ['didn’t', 'wasn’t', 'don’t did'], a: 0, why: 'Phủ định quá khứ: didn’t + nguyên mẫu.' }] },
  say: 'Tell a short story about a bad day at home or at work. What happened first? What did you do? How did it end?', write: 'Write about last weekend. Say where you went, who you were with and what you enjoyed.' },
{ t: 'Mua sắm, so sánh', icon: 'shopping-bags', can: 'so sánh hai lựa chọn và nói vì sao chọn', topic: 'Mua sắm', talk: 't3',
  film: { t: 'Áo nào hợp hơn?', bg: 'shop', b: 'clerk', lines: `
b|Hi, do you need any help?|Chào bạn, bạn cần giúp gì không?|speech-balloon|help
a|Yes. I'm looking for a jacket for a client meeting.|Vâng. Tôi tìm áo khoác để đi gặp khách.|briefcase|jacket
b|This black one is more formal.|Cái đen này trang trọng hơn.|necktie|formal
a|It's nice, but it's more expensive than the blue one.|Đẹp, nhưng mắc hơn cái xanh.|money-with-wings|expensive
b|The blue one is cheaper, and it's lighter too.|Cái xanh rẻ hơn, mà cũng nhẹ hơn.|feather|lighter
a|Can I try it on? Do you have a smaller size?|Tôi thử được không? Có cỡ nhỏ hơn không?|straight-ruler|smaller
b|Of course. It looks better than the black one on you!|Có chứ. Bạn mặc đẹp hơn cái đen đó!|sparkles|better
a|Then I'll take it. It's the best jacket here!|Vậy tôi lấy. Áo này đẹp nhất ở đây!|shopping-bags|best`,
    qs: [{ q: 'Why does An need a jacket?', opts: ['For a party', 'For a trip', 'For a client meeting'], a: 2 }, { q: 'The blue jacket is ______.', opts: ['cheaper', 'heavier', 'more formal'], a: 0 }, { q: 'What size does she ask for?', opts: ['Bigger', 'Smaller', 'The same'], a: 1 }] },
  gram: { t: 'So sánh hơn và nhất', why: 'Dùng khi mua đồ, và rất hay gặp trong Writing Task 1.', viz: 'compare', pat: [['The blue one', 0], ['is cheaper', 1], ['than the black one', 2]], tip: 'Từ ngắn thêm -er, -est. Từ dài dùng more, the most. Bất quy tắc: good/better/best, bad/worse/worst.',
    ex: [['This logo is simpler than the old one.', 'Logo này đơn giản hơn cái cũ.'], ['It is more expensive than I thought.', 'Nó mắc hơn tôi nghĩ.'], ['This is the best option.', 'Đây là lựa chọn tốt nhất.']], trap: ['It is more cheaper.', 'It is cheaper.'],
    q: [{ q: 'My bag is ______ than yours.', opts: ['heavy', 'heavier', 'more heavy'], a: 1, why: 'Heavy đổi y thành i, thêm -er.' }, { q: 'This is the ______ idea of all.', opts: ['better', 'good', 'best'], a: 2, why: 'So sánh nhất của good: best.' }, { q: 'The red dress is ______ expensive.', opts: ['more', 'most', 'much more than'], a: 0, why: 'Expensive là từ dài: more expensive.' }, { q: 'May was hotter ______ April.', opts: ['that', 'than', 'then'], a: 1, why: 'So sánh hơn đi với than.' }, { q: 'Traffic is ______ today than yesterday.', opts: ['bad', 'badder', 'worse'], a: 2, why: 'Bad bất quy tắc: worse.' }] },
  say: 'Do you prefer shopping online or in shops? Compare the two. Which one is cheaper, faster or more fun?', write: 'Compare two phones, cameras or bags that you know. Which one is better for your work? Why?' },
{ t: 'Sức khoẻ, lời khuyên', icon: 'stethoscope', can: 'tả triệu chứng nhẹ và cho lời khuyên', topic: 'Sức khoẻ', talk: 't4',
  film: { t: 'Đau cổ vì deadline', bg: 'clinic', b: 'doctor', lines: `
b|Good morning. How can I help you?|Chào cô. Tôi giúp gì được?|stethoscope|help
a|My neck hurts, and I have a headache.|Cổ tôi đau, đầu cũng đau.|face-with-head-bandage|hurts
b|How long have you had it?|Cô bị bao lâu rồi?|calendar|long
a|Since Monday. I sit at my desk for ten hours a day.|Từ thứ Hai. Ngày nào tôi cũng ngồi bàn mười tiếng.|laptop|desk
b|You should take a break every hour.|Mỗi tiếng cô nên nghỉ một lát.|hourglass-done|break
a|Do I have to stop working?|Tôi có phải nghỉ làm không?|anxious-face-with-sweat|stop
b|No, but you shouldn't work late every night.|Không, nhưng cô không nên tối nào cũng làm trễ.|crescent-moon|late
a|You should tell my clients that!|Bác sĩ nên nói câu đó với khách của tôi!|rolling-on-the-floor-laughing|clients`,
    qs: [{ q: 'What is An’s problem?', opts: ['Her neck hurts', 'Her back hurts', 'She has a fever'], a: 0 }, { q: 'How often should she take a break?', opts: ['Every day', 'Every hour', 'Every week'], a: 1 }, { q: 'What shouldn’t she do?', opts: ['Work late every night', 'Drink coffee', 'See clients'], a: 0 }] },
  gram: { t: 'Should, have to, must', why: 'Cho lời khuyên và nói điều bắt buộc.', viz: 'none', pat: [['You', 0], ['should', 1], ['take a break', 2]], tip: 'Should là nên. Have to là phải, do hoàn cảnh. Mustn’t là cấm, còn don’t have to là không cần.',
    ex: [['You should drink more water.', 'Bạn nên uống nhiều nước hơn.'], ['I have to finish it today.', 'Hôm nay tôi phải làm xong.'], ['You don’t have to come.', 'Bạn không cần tới.']], trap: ['You should to rest.', 'You should rest.'],
    q: [{ q: 'You look tired. You ______ go home.', opts: ['should', 'have', 'should to'], a: 0, why: 'Lời khuyên: should + nguyên mẫu, không có to.' }, { q: 'She ______ to work on Saturday.', opts: ['must', 'has', 'should'], a: 1, why: 'Có to phía sau: has to.' }, { q: 'It’s free. You ______ pay.', opts: ['mustn’t', 'shouldn’t', 'don’t have to'], a: 2, why: 'Không cần trả: don’t have to.' }, { q: 'You ______ use your phone while driving.', opts: ['mustn’t', 'don’t have to', 'have to'], a: 0, why: 'Bị cấm: mustn’t.' }, { q: 'What ______ I do?', opts: ['have', 'should', 'must to'], a: 1, why: 'Hỏi xin lời khuyên: What should I do?' }] },
  say: 'What do you do to stay healthy? What should office workers do to feel better? Give two or three pieces of advice.', write: 'Your friend works too much and sleeps badly. Write a short message with advice.' },
{ t: 'Đang làm gì ở công ty', icon: 'laptop', can: 'báo tiến độ công việc rõ ràng bằng tiếng Anh', topic: 'Ở công ty', talk: 't6',
  film: { t: 'Cuộc họp tiến độ', bg: 'meeting', b: 'mai', lines: `
b|Morning, An. How is the poster going?|Chào An. Poster tới đâu rồi?|framed-picture|going
a|I'm working on the background right now.|Tôi đang làm phần nền.|paintbrush|working
b|Is Ben writing the headline?|Ben đang viết tiêu đề phải không?|memo|writing
a|Yes, he's trying three different versions.|Vâng, anh ấy đang thử ba bản khác nhau.|light-bulb|trying
b|Good. We usually show the client two options.|Tốt. Mình thường đưa khách hai phương án.|busts-in-silhouette|usually
a|OK. We're choosing the best two this afternoon.|Vâng. Chiều nay tụi tôi chọn hai bản tốt nhất.|check-mark-button|choosing
b|Great. Are you having any problems?|Tuyệt. Có gặp vấn đề gì không?|warning|problems
a|Only one. The coffee machine isn't working!|Một thôi. Máy pha cà phê đang hư!|hot-beverage|machine`,
    qs: [{ q: 'What is An doing now?', opts: ['Writing a headline', 'Working on the background', 'Calling the client'], a: 1 }, { q: 'How many options do they usually show?', opts: ['Two', 'Three', 'One'], a: 0 }, { q: 'What is the only problem?', opts: ['The headline', 'The client', 'The coffee machine'], a: 2 }] },
  gram: { t: 'Đang làm hay thường làm', why: 'Phân biệt việc đang diễn ra với thói quen. Cũng dùng để tả tranh.', viz: 'now', pat: [['I', 0], ['am working', 1], ['on it right now', 2]], tip: 'Now, right now, at the moment: be + V-ing. Usually, every day: hiện tại đơn. Know, like, want không dùng -ing.',
    ex: [['I’m editing the photo now.', 'Tôi đang chỉnh ảnh.'], ['I usually edit photos at night.', 'Tôi thường chỉnh ảnh buổi tối.'], ['She isn’t answering.', 'Cô ấy không bắt máy.']], trap: ['I am know the answer.', 'I know the answer.'],
    q: [{ q: 'Be quiet. The baby ______.', opts: ['sleeps', 'is sleeping', 'sleep'], a: 1, why: 'Đang diễn ra lúc này.' }, { q: 'He usually ______ lunch at noon.', opts: ['has', 'is having', 'have'], a: 0, why: 'Usually là thói quen.' }, { q: 'What ______ you doing?', opts: ['do', 'does', 'are'], a: 2, why: 'Doing đi với are.' }, { q: 'I ______ a new phone.', opts: ['am wanting', 'want', 'wanting'], a: 1, why: 'Want không dùng -ing.' }, { q: 'They ______ TV at the moment.', opts: ['are watching', 'watch', 'watches'], a: 0, why: 'At the moment: đang xem.' }] },
  say: 'What are you working on these days? Describe one project. What do you usually do first? What are you doing now?', write: 'Write a short progress update to your manager. Say what is finished, what you are doing now and what you need.' },
{ t: 'Kế hoạch và lời hẹn', icon: 'spiral-calendar', can: 'hẹn lịch, đổi lịch và nói về dự định', topic: 'Điện thoại và mạng', talk: 't10',
  film: { t: 'Kế hoạch cuối tuần', bg: 'park', b: 'friend', lines: `
b|What are you going to do this weekend?|Cuối tuần này bạn định làm gì?|spiral-calendar|weekend
a|I'm going to visit my parents.|Tôi định về thăm ba mẹ.|house-with-garden|visit
b|Nice! Are you going to drive?|Hay ghê! Bạn lái xe về hả?|automobile|drive
a|No, I'm going to take the train. It's faster.|Không, tôi đi tàu. Nhanh hơn.|train|train
b|Look at those clouds. It's going to rain!|Nhìn mây kìa. Sắp mưa rồi!|cloud-with-rain|rain
a|Oh no, I didn't bring an umbrella.|Thôi rồi, tôi không mang dù.|umbrella-with-rain-drops|umbrella
b|Don't worry. I'll share mine with you.|Đừng lo. Tôi che chung cho.|people-hugging|share
a|Thanks! I'll buy you a coffee.|Cảm ơn nha! Tôi mời bạn cà phê.|hot-beverage|buy`,
    qs: [{ q: 'Who is An going to visit?', opts: ['Her parents', 'Her brother', 'A client'], a: 0 }, { q: 'How is she going to travel?', opts: ['By car', 'By train', 'By bus'], a: 1 }, { q: 'What didn’t An bring?', opts: ['Her phone', 'Her ticket', 'An umbrella'], a: 2 }] },
  gram: { t: 'Going to và will', why: 'Nói về tương lai: dự định có sẵn hay quyết định ngay lúc nói.', viz: 'future', pat: [['I', 0], ['am going to', 1], ['visit my parents', 2]], tip: 'Going to: đã tính trước, hoặc thấy dấu hiệu rõ. Will: quyết ngay lúc nói, hứa, đề nghị giúp.',
    ex: [['I’m going to learn 3D next year.', 'Sang năm tôi định học 3D.'], ['I’ll help you with that.', 'Để tôi giúp bạn.'], ['It’s going to rain.', 'Trời sắp mưa.']], trap: ['I going to call him.', 'I’m going to call him.'],
    q: [{ q: 'The phone is ringing. I ______ get it!', opts: ['’ll', 'am going', 'going to'], a: 0, why: 'Quyết ngay lúc nói: will.' }, { q: 'We ______ move house in June. It’s all planned.', opts: ['will to', 'are going to', 'going to'], a: 1, why: 'Đã lên kế hoạch: are going to.' }, { q: 'I promise I ______ be late.', opts: ['’m not', 'don’t', 'won’t'], a: 2, why: 'Lời hứa: won’t.' }, { q: 'She ______ going to present today.', opts: ['is', 'will', 'does'], a: 0, why: 'She is going to.' }, { q: 'What are you ______ to do?', opts: ['go', 'going', 'will'], a: 1, why: 'Are going to.' }] },
  say: 'What are your plans for next month? Talk about one thing you are going to do and why it is important to you.', write: 'You need to change a meeting time. Write an email: say sorry, give a reason and suggest a new time.' },
{ t: 'Trải nghiệm của bạn', icon: 'people-hugging', can: 'nói về trải nghiệm và kể thêm chi tiết', topic: 'Bạn bè, gia đình', talk: 't11',
  film: { t: 'Lâu rồi không gặp', bg: 'cafe', b: 'friend', lines: `
b|An! I haven't seen you for years!|An! Mấy năm rồi mới gặp!|star-struck|years
a|I know! Have you ever been to this café before?|Ừ ha! Bạn từng tới quán này chưa?|hot-beverage|ever
b|No, never. I've just moved back to the city.|Chưa bao giờ. Tôi vừa dọn về lại thành phố.|luggage|moved
a|Really? Where have you been?|Thật hả? Bạn ở đâu lâu nay?|thinking-face|been
b|In Japan. I lived there for three years.|Ở Nhật. Tôi sống bên đó ba năm.|globe-showing-asia-australia|lived
a|Wow! I've always wanted to go there.|Ghê vậy! Tôi luôn muốn tới đó.|airplane|always
b|You should. I've already made a list of places for you.|Nên đi. Tôi làm sẵn danh sách chỗ cho bạn rồi nè.|memo|list
a|You haven't changed at all!|Bạn chẳng thay đổi gì hết!|smiling-face-with-hearts|changed`,
    qs: [{ q: 'Where did the friend live?', opts: ['In Korea', 'In Japan', 'In China'], a: 1 }, { q: 'How long did he live there?', opts: ['Three years', 'Three months', 'Ten years'], a: 0 }, { q: 'What has he already made?', opts: ['A cake', 'A film', 'A list of places'], a: 2 }] },
  gram: { t: 'Hiện tại hoàn thành', why: 'Nói về trải nghiệm, hoặc việc bắt đầu trước đây và còn tới bây giờ.', viz: 'perfect', pat: [['I', 0], ['have worked', 1], ['here since 2020', 2]], tip: 'For + khoảng thời gian, since + mốc. Có yesterday, last year, in 2019 thì dùng quá khứ đơn.',
    ex: [['I have worked here for six years.', 'Tôi làm ở đây sáu năm rồi.'], ['Have you ever tried it?', 'Bạn thử bao giờ chưa?'], ['She has just left.', 'Cô ấy vừa đi.']], trap: ['I have seen him yesterday.', 'I saw him yesterday.'],
    q: [{ q: 'I have lived here ______ 2018.', opts: ['for', 'since', 'in'], a: 1, why: '2018 là một mốc: since.' }, { q: 'She has worked here ______ five years.', opts: ['for', 'since', 'from'], a: 0, why: 'Khoảng thời gian: for.' }, { q: 'I ______ him last week.', opts: ['have met', 'meet', 'met'], a: 2, why: 'Last week: quá khứ đơn.' }, { q: 'Have you ever ______ sushi?', opts: ['eat', 'eaten', 'ate'], a: 1, why: 'Have + V3: eaten.' }, { q: 'He ______ finished yet.', opts: ['hasn’t', 'didn’t', 'isn’t'], a: 0, why: 'Yet đi với hasn’t finished.' }] },
  say: 'Describe a person you have known for a long time. How did you meet? What have you done together? Why is this person important to you?', write: 'Write about something you have done many times and something you have never done but want to try.' },
{ t: 'Du lịch, giải quyết sự cố', icon: 'luggage', can: 'nhận phòng và xử lý một sự cố khi đi xa', topic: 'Du lịch', talk: 't5',
  film: { t: 'Phòng khách sạn trong mơ', bg: 'hotel', b: 'clerk', lines: `
a|Hello, I have a booking under the name An.|Chào anh, tôi có đặt phòng tên An.|spiral-calendar|booking
b|Welcome! I'm afraid your room isn't ready yet.|Chào cô! Tiếc là phòng chưa sẵn sàng.|hourglass-not-done|ready
a|How long will it take?|Mất bao lâu vậy?|stopwatch|long
b|If you wait here, we will bring you a free drink.|Nếu cô đợi ở đây, chúng tôi mời cô một ly nước.|tropical-drink|free
a|If the room is ready by two, I'll be happy.|Nếu hai giờ có phòng thì tôi vui rồi.|alarm-clock|two
b|If it isn't, we'll give you a bigger room.|Nếu chưa, chúng tôi đổi cho cô phòng lớn hơn.|bed|bigger
a|With a sea view?|Phòng nhìn ra biển luôn hả?|beach-with-umbrella|view
b|Of course! It's ten to two now.|Dĩ nhiên! Bây giờ là hai giờ kém mười.|crossed-fingers|now`,
    qs: [{ q: 'What is the problem?', opts: ['There is no booking', 'The room isn’t ready', 'The lift is broken'], a: 1 }, { q: 'What will An get if she waits?', opts: ['A free drink', 'A free breakfast', 'A map'], a: 0 }, { q: 'What time is it now?', opts: ['Two o’clock', 'Ten past two', 'Ten to two'], a: 2 }] },
  gram: { t: 'Câu điều kiện loại 1', why: 'Nói điều có thể xảy ra và kết quả. Dùng để thương lượng, nêu lý do.', viz: 'if', pat: [['If you wait', 0], ['we will', 1], ['bring you a drink', 2]], tip: 'Vế if dùng hiện tại đơn, vế kia dùng will. Không đặt will ngay sau if.',
    ex: [['If it rains, we will stay in.', 'Nếu mưa, chúng ta ở nhà.'], ['I’ll call you if I’m late.', 'Nếu trễ tôi sẽ gọi.'], ['If you need help, just ask.', 'Cần giúp thì cứ hỏi.']], trap: ['If it will rain, I stay home.', 'If it rains, I will stay home.'],
    q: [{ q: 'If you ______ now, you will catch the bus.', opts: ['will leave', 'leave', 'left'], a: 1, why: 'Vế if dùng hiện tại đơn.' }, { q: 'If she calls, I ______ tell her.', opts: ['will', 'am', 'did'], a: 0, why: 'Vế kết quả dùng will.' }, { q: 'We’ll be late if we ______ hurry.', opts: ['won’t', 'didn’t', 'don’t'], a: 2, why: 'Vế if ở hiện tại: don’t.' }, { q: 'What will you do if it ______?', opts: ['rains', 'will rain', 'rain'], a: 0, why: 'It rains.' }, { q: 'If the price ______ too high, they won’t buy it.', opts: ['be', 'is', 'will be'], a: 1, why: 'The price is.' }] },
  say: 'Describe a trip you remember well. Where did you go? What problem did you have? What will you do differently next time?', write: 'You stayed in a hotel and something was wrong. Write a polite email about the problem and what you want.' },
{ t: 'Đọc và tả biểu đồ', icon: 'chart-increasing', can: 'viết phần mở đầu và nhận xét chung cho Task 1', topic: 'Biểu đồ', talk: 't12',
  film: { t: 'Con số biết nói', bg: 'meeting', b: 'mai', chart: 1, lines: `
b|So, what does the chart show?|Vậy biểu đồ này cho thấy gì?|bar-chart|show
a|It shows our online sales from January to June.|Doanh số online từ tháng Một tới tháng Sáu.|shopping-cart|sales
b|And overall?|Còn nhìn chung?|eyes|overall
a|Overall, sales increased, but not every month.|Nhìn chung là tăng, nhưng không phải tháng nào cũng vậy.|chart-increasing|increased
b|What happened in March?|Tháng Ba thì sao?|calendar|March
a|Sales fell sharply, then they rose again in April.|Doanh số giảm mạnh, rồi tháng Tư tăng lại.|chart-decreasing|sharply
b|Which month was the highest?|Tháng nào cao nhất?|trophy|highest
a|June. It was twice as high as January!|Tháng Sáu. Cao gấp đôi tháng Một!|party-popper|twice`,
    qs: [{ q: 'What does the chart show?', opts: ['Office costs', 'Online sales', 'Website design'], a: 1 }, { q: 'What happened in March?', opts: ['Sales rose', 'Sales stayed the same', 'Sales fell'], a: 2 }, { q: 'June was ______ as high as January.', opts: ['twice', 'half', 'three times'], a: 0 }] },
  gram: { t: 'Tả xu hướng', why: 'Khung câu cho Writing Task 1: động từ chỉ hướng, trạng từ chỉ mức độ.', viz: 'trend', pat: [['Sales', 0], ['increased', 1], ['sharply in June', 2]], tip: 'Động từ + trạng từ: rose slightly. Tính từ + danh từ: a slight rise. By 10% là tăng thêm, to 10% là tới mức.',
    ex: [['Prices rose slightly.', 'Giá tăng nhẹ.'], ['There was a sharp fall in March.', 'Tháng Ba giảm mạnh.'], ['The number remained stable.', 'Con số giữ ổn định.']], trap: ['The number of users was increase.', 'The number of users increased.'],
    q: [{ q: 'Sales ______ from 100 to 200.', opts: ['doubled', 'fell', 'remained'], a: 0, why: '100 lên 200 là gấp đôi.' }, { q: 'There was a ______ rise in April.', opts: ['slightly', 'slight', 'slighter'], a: 1, why: 'Trước danh từ rise cần tính từ.' }, { q: 'The price dropped ______.', opts: ['sharp', 'sharpen', 'sharply'], a: 2, why: 'Sau động từ cần trạng từ.' }, { q: 'It increased ______ 20%, from 50 to 60.', opts: ['by', 'to', 'at'], a: 0, why: 'Mức tăng thêm: by.' }, { q: 'The figure ______ stable.', opts: ['was remain', 'remained', 'remaining'], a: 1, why: 'Remained stable.' }] },
  say: 'Talk about something that has changed in your city. What increased or decreased? Why do you think it happened?', write: 'Summarise the information in the chart. Report the main features and make comparisons where relevant.', chart: { title: 'Cups of coffee sold per day in one café', labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'], values: [80, 85, 60, 90, 120, 160], unit: '' } },
{ t: 'Nêu và bảo vệ ý kiến', icon: 'speech-balloon', can: 'nêu ý kiến với lý do và ví dụ trong 1–2 phút', topic: 'Công việc', talk: 't8',
  film: { t: 'AI có thay được mình không?', bg: 'studio', b: 'ben', lines: `
b|Do you think AI will replace designers?|Bạn nghĩ AI có thay designer không?|robot|replace
a|I don't think so, because clients need someone to choose.|Tôi không nghĩ vậy, vì khách cần người biết chọn.|bullseye|because
b|But it's fast and cheap.|Nhưng nó nhanh và rẻ mà.|high-voltage|fast
a|That's true. However, fast doesn't always mean good.|Đúng. Tuy nhiên nhanh đâu phải lúc nào cũng tốt.|balance-scale|However
b|Can you give me an example?|Cho tôi ví dụ được không?|thinking-face|example
a|For example, yesterday it gave a man six fingers.|Ví dụ hôm qua nó vẽ ông kia sáu ngón tay.|hand-with-fingers-splayed|fingers
b|Although it makes mistakes, I use it for ideas.|Dù nó hay sai, tôi vẫn dùng để tìm ý.|light-bulb|Although
a|Me too. It's a good assistant, but I'm still the designer.|Tôi cũng vậy. Nó là trợ lý tốt, nhưng tôi mới là designer.|artist-palette|assistant`,
    qs: [{ q: 'What does An think?', opts: ['AI will replace designers', 'AI won’t replace designers', 'AI is useless'], a: 1 }, { q: 'What mistake did AI make?', opts: ['Six fingers', 'Wrong colour', 'Bad spelling'], a: 0 }, { q: 'Why does Ben use AI?', opts: ['To write emails', 'To save money', 'For ideas'], a: 2 }] },
  gram: { t: 'Từ nối cho ý kiến', why: 'Nối lý do, ví dụ, ý trái ngược. Đây là một phần cách chấm Nói và Viết.', viz: 'none', pat: [['Although it is fast', 0], ['it still', 1], ['makes mistakes', 2]], tip: 'Because + câu, because of + danh từ. Đã có although thì không dùng but. However đứng đầu câu mới, có dấu phẩy.',
    ex: [['I agree because it saves time.', 'Tôi đồng ý vì nó tiết kiệm thời gian.'], ['However, it can be risky.', 'Tuy nhiên, nó có thể rủi ro.'], ['For example, clients often ask for changes.', 'Ví dụ, khách hay đòi sửa.']], trap: ['Although it is cheap, but it is good.', 'Although it is cheap, it is good.'],
    q: [{ q: 'I like it ______ it is simple.', opts: ['because', 'because of', 'although of'], a: 0, why: 'Sau đó là một câu: because.' }, { q: '______ it was late, we continued.', opts: ['However', 'Because of', 'Although'], a: 2, why: 'Hai vế trái ngược: although.' }, { q: 'It is fast. ______, it is not accurate.', opts: ['Although', 'However', 'Because'], a: 1, why: 'Mở câu mới, ý trái ngược.' }, { q: 'We stayed in ______ the rain.', opts: ['because of', 'because', 'so'], a: 0, why: 'The rain là danh từ: because of.' }, { q: 'Tools help us. ______, this app checks my English.', opts: ['However', 'For example', 'Although'], a: 1, why: 'Đưa ví dụ minh hoạ.' }] },
  say: 'Is technology making our lives better or worse? Give your opinion, two reasons and one example.', write: 'Some people think working from home is better than working in an office. Do you agree? Write 100–150 words with an opinion, reasons and an example.' }
];
WEEKS.forEach((w, i) => { w.i = i; w.film.lines = w.film.lines.trim().split('\n').map(r => { const [s, t, vi, icon, key] = r.split('|'); return { s, t, vi, icon, key }; }); });
TALKS.push(
{ id: 't9', icon: 'house-with-garden', title: 'Kể cuối tuần với hàng xóm', role: 'a friendly neighbour who likes stories and asks what happened next', goal: 'Kể chuyện bạn đã làm cuối tuần rồi, có đầu có đuôi.', say: 'Morning! I didn’t see you at the weekend. What did you do?' },
{ id: 't10', icon: 'telephone-receiver', title: 'Hẹn lịch qua điện thoại', role: 'a client’s assistant on the phone who is busy on Tuesday and Thursday', goal: 'Hẹn một buổi họp, thống nhất ngày, giờ và nơi gặp.', say: 'Hello, thanks for calling. When would you like to meet?' },
{ id: 't11', icon: 'people-hugging', title: 'Gặp lại bạn cũ', role: 'an old school friend the learner hasn’t seen for five years', goal: 'Kể những gì bạn đã làm mấy năm qua và hỏi lại bạn mình.', say: 'Is that really you? What have you been doing all these years?' },
{ id: 't12', icon: 'chart-increasing', title: 'Báo cáo số liệu', role: 'a marketing manager who wants a simple explanation of last month’s results', goal: 'Nói số nào tăng, số nào giảm và đoán lý do.', say: 'Thanks for joining. So, how did our social media posts perform last month?' });

// ---- Bối cảnh và nhân vật cho phim
const CAST = {
  an: { sk: '#f2b48c', h: '#17183a', top: '#ff6b4a', st: 'long' }, ben: { sk: '#f7cba4', h: '#a85b32', top: '#5468ff', st: 'short', gl: 1 },
  barista: { sk: '#d98f63', h: '#3b2417', top: '#1f9a6c', st: 'bun', ap: '#fff3bf' }, local: { sk: '#e0a37a', h: '#8d8fa8', top: '#5468ff', st: 'short', cap: '#ff6b4a' },
  clerk: { sk: '#c98256', h: '#17183a', top: '#17183a', st: 'short', tie: '#ffd33d' }, doctor: { sk: '#f2b48c', h: '#5a3218', top: '#ffffff', st: 'bun', gl: 1, st2: 1 },
  mai: { sk: '#edb088', h: '#3b2417', top: '#ffd33d', st: 'bob' }, friend: { sk: '#b9713f', h: '#17183a', top: '#3cc793', st: 'curly' }
};
const person = (k, x, flip) => { const o = CAST[k];
  const back = o.st === 'long' ? `<path d="M-36 26q0-36 36-36t36 36v44q0 12-12 12h-48q-12 0-12-12z" fill="${o.h}"/>` : o.st === 'bob' ? `<path d="M-37 28q0-40 37-40t37 40v18q0 8-9 8h-56q-9 0-9-8z" fill="${o.h}"/>` : o.st === 'bun' ? `<circle cx="0" cy="-12" r="15" fill="${o.h}"/>` : o.st === 'curly' ? [[-26, 8], [-14, -8], [4, -13], [20, -5], [29, 10]].map(([a, b]) => `<circle cx="${a}" cy="${b}" r="14" fill="${o.h}"/>`).join('') : '';
  return `<g transform="translate(${x} 84)"><g class="who${flip ? ' fl' : ''}"><g class="arm" style="transform-origin:${flip ? -38 : 38}px 92px"><path d="M${flip ? -36 : 36} 94q${flip ? -22 : 22} 6 ${flip ? -26 : 26} -22" fill="none" stroke="${o.top}" stroke-width="17" stroke-linecap="round"/><circle cx="${flip ? -62 : 62}" cy="66" r="9" fill="${o.sk}"/></g><path d="M-50 150V118q0-50 50-50t50 50v32z" fill="${o.top}"/>${o.ap ? `<path d="M-24 88h48v62h-48z" fill="${o.ap}"/>` : ''}${o.tie ? `<path d="M-12 68L0 82l12-14z" fill="#fff"/><path d="M-5 80h10l4 32-9 9-9-9z" fill="${o.tie}"/>` : ''}<g class="hd">${back}<path d="M-9 48h18v18q-9 10-18 0z" fill="${o.sk}" style="filter:brightness(.88)"/><circle cy="28" r="30" fill="${o.sk}"/><path d="M-31 26q-4-36 31-37t31 37q-8-16-22-19-20 10-32 6-6 4-8 13z" fill="${o.h}"/>${o.cap ? `<path d="M-31 12q2-28 31-28t31 28z" fill="${o.cap}"/><path d="M${flip ? -48 : 8} 12h40q0 8-8 8h-24q-8 0-8-8z" fill="${o.cap}" style="filter:brightness(.8)"/>` : ''}<g class="eye"><circle cx="-11" cy="30" r="3.600" fill="#17183a"/><circle cx="11" cy="30" r="3.600" fill="#17183a"/></g>${o.gl ? '<g fill="none" stroke="#17183a" stroke-width="2.500"><circle cx="-11" cy="30" r="9"/><circle cx="11" cy="30" r="9"/><path d="M-2 30h4"/></g>' : ''}<path class="smile" d="M-8 43q8 8 16 0" fill="none" stroke="#17183a" stroke-width="3" stroke-linecap="round"/><ellipse class="mth" cy="45" rx="7" ry="6" fill="#7a1f1f"/></g>${o.st2 ? '<path d="M-16 74q-4 34 14 34M16 74q2 22-8 30" fill="none" stroke="#17183a" stroke-width="4"/><circle cx="6" cy="108" r="6" fill="#5468ff"/>' : ''}</g></g>`; };
const win = (x, y, w, h) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="6" fill="#bfe3ff"/><g class="cloud"><ellipse cx="${x + w * .35}" cy="${y + h * .35}" rx="14" ry="6" fill="#fff"/></g><path d="M${x + w / 2} ${y}v${h}M${x} ${y + h / 2}h${w}" stroke="#fff" stroke-width="5"/>`;
const plant = (x, y) => `<g class="sway" style="transform-origin:${x}px ${y}px"><path d="M${x} ${y}q-28-12-22-40 20 8 22 40zm0 0q28-10 26-36-22 4-26 36zm0 0q-6-30 2-50 12 22-2 50z" fill="#1f9a6c"/></g><path d="M${x - 15} ${y - 2}h30l-5 26h-20z" fill="#ff6b4a"/>`;
const BG = {
  office: `<rect width="360" height="220" fill="#ffe38a"/>${win(30, 22, 100, 74)}<rect x="222" y="26" width="104" height="60" rx="5" fill="#fff"/><path d="M232 40h40M232 52h60M232 64h30" stroke="#a3b2ff" stroke-width="6" stroke-linecap="round"/><circle cx="306" cy="66" r="11" fill="#ff9fd0"/>${plant(180, 118)}<rect y="188" width="360" height="32" fill="#f0bd2c"/>`,
  cafe: `<rect width="360" height="220" fill="#ff9478"/><rect x="118" y="20" width="124" height="62" rx="6" fill="#17183a"/><path d="M130 36h46M130 50h62M130 64h38" stroke="#ffd33d" stroke-width="5" stroke-linecap="round"/><path d="M212 40h18v12q0 8-9 8t-9-8z" fill="#fff"/><path class="stm" d="M218 34q-4-6 0-12M225 34q-4-6 0-12" stroke="#fff" stroke-width="3" fill="none" stroke-linecap="round"/><g fill="#ffd33d"><path d="M60 0v26M300 0v26" stroke="#17183a" stroke-width="3"/><path d="M42 42q0-18 18-18t18 18zM282 42q0-18 18-18t18 18z"/></g><rect y="184" width="360" height="36" fill="#a85b32"/>`,
  street: `<rect width="360" height="220" fill="#bfe3ff"/><circle class="spin" cx="318" cy="36" r="17" fill="#ffd33d"/><g class="cloud"><path d="M70 40q4-16 20-12 14-12 26 2 16 0 14 12z" fill="#fff"/></g><path d="M0 160V70h60v24h40V52h66v44h44V66h58v40h42V80h50v80z" fill="#a3b2ff"/><path d="M14 84h10M36 84h10M14 104h10M36 104h10M114 68h12M140 68h12M114 90h12M140 90h12M222 82h12M246 82h12M222 106h12M322 96h12" stroke="#fff3bf" stroke-width="9"/><rect y="156" width="360" height="64" fill="#565a86"/><path d="M0 192h360" stroke="#fff" stroke-width="4" stroke-dasharray="24 18"/><g class="car"><rect x="0" y="134" width="70" height="24" rx="8" fill="#ff6b4a"/><path d="M14 136q4-18 18-18h10q12 0 16 18z" fill="#fff3bf"/><circle cx="17" cy="159" r="8" fill="#17183a"/><circle cx="54" cy="159" r="8" fill="#17183a"/></g>`,
  home: `<rect width="360" height="220" fill="#6edcb2"/>${win(128, 20, 104, 74)}<rect x="22" y="40" width="70" height="10" fill="#a85b32"/><rect x="28" y="14" width="9" height="26" fill="#ff6b4a"/><rect x="40" y="18" width="9" height="22" fill="#ffd33d"/><rect x="52" y="12" width="9" height="28" fill="#5468ff"/><path d="M306 0v30" stroke="#17183a" stroke-width="3"/><path d="M284 52q0-24 22-24t22 24z" fill="#ff9fd0"/>${plant(268, 124)}<rect y="186" width="360" height="34" fill="#c98256"/>`,
  shop: `<rect width="360" height="220" fill="#ffaad6"/><path d="M110 40h140" stroke="#17183a" stroke-width="5" stroke-linecap="round"/><g class="sway" style="transform-origin:180px 40px"><path d="M122 46l14-6 14 6 6 12-9 5v32h-22V63l-9-5z" fill="#17183a"/><path d="M166 46l14-6 14 6 6 12-9 5v32h-22V63l-9-5z" fill="#5468ff"/><path d="M210 46l14-6 14 6 6 12-9 5v32h-22V63l-9-5z" fill="#ffd33d"/></g><rect x="20" y="22" width="56" height="34" rx="6" fill="#ff6b4a"/><text x="48" y="45" text-anchor="middle" font-size="17" font-weight="800" fill="#fff">SALE</text><rect x="290" y="20" width="50" height="96" rx="24" fill="#e8f3ff" stroke="#fff" stroke-width="6"/><rect y="188" width="360" height="32" fill="#e077ac"/>`,
  clinic: `<rect width="360" height="220" fill="#d6f5e6"/><rect x="136" y="18" width="88" height="70" rx="6" fill="#fff"/><path d="M180 34v38M161 53h38" stroke="#ff6b4a" stroke-width="13"/><rect x="24" y="26" width="58" height="76" rx="5" fill="#fff"/><path d="M53 36v42M40 50h26M44 78l9-10 9 10" stroke="#5468ff" stroke-width="5" fill="none" stroke-linecap="round"/><g><circle cx="306" cy="52" r="25" fill="#fff" stroke="#17183a" stroke-width="4"/><path class="tick" d="M306 52V36" stroke="#17183a" stroke-width="4" stroke-linecap="round" style="transform-origin:306px 52px"/><path d="M306 52l11 6" stroke="#ff6b4a" stroke-width="4" stroke-linecap="round"/></g><rect y="188" width="360" height="32" fill="#8fd9ba"/>`,
  meeting: `<rect width="360" height="220" fill="#a3b2ff"/><rect x="112" y="16" width="136" height="84" rx="6" fill="#fff"/><g>${[[128, 26], [148, 34], [168, 18], [188, 36], [208, 44], [228, 56]].map(([x, h], i) => `<rect class="bar" x="${x - 6}" y="${90 - h}" width="13" height="${h}" fill="${i === 5 ? '#ff6b4a' : '#5468ff'}" style="transform-origin:${x}px 90px;animation-delay:${i * .15}s"/>`).join('')}</g>${plant(40, 124)}${win(284, 20, 60, 70)}<rect y="186" width="360" height="34" fill="#17183a"/>`,
  park: `<rect width="360" height="220" fill="#bfe3ff"/><g class="cloud"><path d="M50 44q6-22 28-16 18-16 36 2 22 0 18 18z" fill="#fff"/><path d="M220 34q6-18 24-12 14-12 28 2 18 0 14 14z" fill="#e4e8fb"/></g><path d="M0 134q80-44 180-14t180-12v112H0z" fill="#6edcb2"/><g class="sway" style="transform-origin:180px 140px"><path d="M174 90h12v52h-12z" fill="#a85b32"/><circle cx="180" cy="72" r="34" fill="#1f9a6c"/><circle cx="156" cy="86" r="21" fill="#1f9a6c"/><circle cx="205" cy="86" r="22" fill="#25ad7a"/></g><path d="M0 190q180-24 360 0v30H0z" fill="#3cc793"/>`,
  hotel: `<rect width="360" height="220" fill="#5468ff"/><rect x="118" y="18" width="124" height="46" rx="8" fill="#17183a"/><text x="180" y="49" text-anchor="middle" font-size="22" font-weight="800" fill="#ffd33d">HOTEL</text><g fill="#ffd33d"><path d="M126 84h16v18h-16zM154 84h16v18h-16zM182 84h16v18h-16zM210 84h16v18h-16z"/></g>${plant(48, 132)}<path d="M308 0v34" stroke="#17183a" stroke-width="3"/><path d="M286 34h44l-8 22h-28z" fill="#ffd33d"/><rect y="180" width="360" height="40" fill="#a85b32"/><rect y="176" width="360" height="9" fill="#c98256"/>`,
  studio: `<rect width="360" height="220" fill="#ffd33d"/><path d="M96 0h168v118q0 22 22 40H74q22-18 22-40z" fill="#fff"/><g><path d="M34 60l34 14-14 30-34-14z" fill="#17183a"/><path d="M44 96v90" stroke="#17183a" stroke-width="5"/><path class="beam" d="M66 76l84 46-40 40-56-58z" fill="#fff3bf"/></g><g class="sway" style="transform-origin:318px 60px"><rect x="292" y="34" width="50" height="42" rx="10" fill="#a3b2ff"/><circle cx="307" cy="54" r="5" fill="#17183a"/><circle cx="327" cy="54" r="5" fill="#17183a"/><path d="M317 34V22" stroke="#17183a" stroke-width="4"/><circle cx="317" cy="19" r="5" fill="#ff6b4a"/></g><rect y="188" width="360" height="32" fill="#f0bd2c"/>`
};
const scene = f => `<svg class="film" viewBox="0 0 360 220" role="img" aria-label="Phim: ${f.t}"><g class="cam">${BG[f.bg]}<g class="pa">${person('an', 92)}</g><g class="pb">${person(f.b, 268, 1)}</g></g></svg>`;
