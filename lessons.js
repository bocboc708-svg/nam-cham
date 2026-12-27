// Nội dung bài học có sẵn. Mỗi bài có id cố định: đừng đổi id, tiến độ đã lưu theo id.
const I = '#17183a', Y = '#ffd33d', R = '#ff6b4a', B = '#5468ff', G = '#3cc793', P = '#ff9fd0', W = '#ffffff', S = '#cfd6ff';
const pic = (bg, body) => `<svg viewBox="0 0 200 140" role="img" aria-hidden="true"><rect width="200" height="140" fill="${bg}"/>${body}</svg>`;
const line = (d, c = R) => pic('#e3e7ff', `<path d="M28 16V118H180" fill="none" stroke="${I}" stroke-width="4" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${c}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`);
const head = (x, y, s, skin, hair) => `<g transform="translate(${x} ${y}) scale(${s})"><path d="M-34 62q0-34 34-34t34 34z" fill="${hair === I ? B : I}"/><circle r="22" fill="${skin}"/><path d="M-23 0q-2-26 23-26t23 26q-12-12-24-12t-22 12z" fill="${hair}"/></g>`;
const paper = (x, y, r, extra = '') => `<g transform="translate(${x} ${y}) rotate(${r})"><rect width="66" height="86" rx="6" fill="${W}"/><path d="M12 20h42M12 36h42M12 52h28" stroke="${S}" stroke-width="7" stroke-linecap="round"/>${extra}</g>`;

const DECK = [
  // Biểu đồ
  { id: 'increase', set: 'Biểu đồ', en: 'increase', ipa: '/ɪnˈkriːs/', vi: 'tăng lên', ex: 'Sales increased by 20% in May.', svg: line('M42 104L84 84L122 58L166 26', G) },
  { id: 'decrease', set: 'Biểu đồ', en: 'decrease', ipa: '/dɪˈkriːs/', vi: 'giảm xuống', ex: 'The number of visitors decreased last year.', svg: line('M42 28L84 52L122 72L166 102') },
  { id: 'peak', set: 'Biểu đồ', en: 'reach a peak', ipa: '/riːtʃ ə piːk/', vi: 'đạt đỉnh', ex: 'Online sales reached a peak in December.', svg: line('M42 102L82 74L108 28L136 72L168 96', B) + '' },
  { id: 'stable', set: 'Biểu đồ', en: 'remain stable', ipa: '/rɪˈmeɪn ˈsteɪbl/', vi: 'giữ ổn định', ex: 'The price remained stable for three months.', svg: line('M42 66H168', B) },
  { id: 'fluctuate', set: 'Biểu đồ', en: 'fluctuate', ipa: '/ˈflʌktʃueɪt/', vi: 'dao động lên xuống', ex: 'Website traffic fluctuated during the week.', svg: line('M42 82L62 40L84 90L106 38L128 88L150 44L168 74', R) },
  { id: 'proportion', set: 'Biểu đồ', en: 'proportion', ipa: '/prəˈpɔːʃn/', vi: 'tỉ lệ, phần', ex: 'A large proportion of users are under 25.', svg: pic(S, `<circle cx="100" cy="70" r="50" fill="${B}"/><path d="M100 70V20A50 50 0 0 1 143 95Z" fill="${Y}"/>`) },
  { id: 'double', set: 'Biểu đồ', en: 'double', ipa: '/ˈdʌbl/', vi: 'tăng gấp đôi', ex: 'The budget doubled in two years.', svg: pic(W, `<rect x="46" y="76" width="40" height="44" rx="5" fill="${S}"/><rect x="112" y="32" width="40" height="88" rx="5" fill="${G}"/><path d="M30 120H170" stroke="${I}" stroke-width="4" stroke-linecap="round"/><path d="M114 76h36" stroke="${W}" stroke-width="4" stroke-dasharray="6 6"/>`) },
  { id: 'plunge', set: 'Biểu đồ', en: 'plunge', ipa: '/plʌndʒ/', vi: 'lao dốc, giảm mạnh', ex: 'Ticket sales plunged after the news.', svg: line('M42 30L96 34L112 106L168 108') },
  // Công việc
  { id: 'deadline', set: 'Công việc', en: 'deadline', ipa: '/ˈdedlaɪn/', vi: 'hạn chót', ex: 'Can we move the deadline to Friday?', svg: pic(P, `<circle cx="100" cy="72" r="46" fill="${W}" stroke="${I}" stroke-width="6"/><path d="M100 72V26A46 46 0 0 0 66 42Z" fill="${R}"/><path d="M100 72V40M100 72L82 52" stroke="${I}" stroke-width="6" stroke-linecap="round"/>`) },
  { id: 'feedback', set: 'Công việc', en: 'feedback', ipa: '/ˈfiːdbæk/', vi: 'góp ý, phản hồi', ex: 'Thanks for your feedback on the layout.', svg: pic(S, paper(34, 28, -5) + `<path d="M98 34h70q8 0 8 8v34q0 8-8 8h-40l-16 16v-16h-14q-8 0-8-8V42q0-8 8-8z" fill="${R}"/><path d="M106 52h54M106 66h32" stroke="${W}" stroke-width="6" stroke-linecap="round"/>`) },
  { id: 'client', set: 'Công việc', en: 'client', ipa: '/ˈklaɪənt/', vi: 'khách hàng (của dịch vụ)', ex: 'The client loves the second option.', svg: pic(Y, head(62, 62, 1.1, '#f2b48c', I) + head(142, 62, 1.1, '#d98f63', '#7a3b1e') + `<path d="M88 122h28" stroke="${W}" stroke-width="12" stroke-linecap="round"/>`) },
  { id: 'budget', set: 'Công việc', en: 'budget', ipa: '/ˈbʌdʒɪt/', vi: 'ngân sách', ex: 'We have a small budget for this shoot.', svg: pic(G, `<rect x="44" y="50" width="112" height="66" rx="10" fill="${I}"/><rect x="58" y="34" width="84" height="40" rx="4" fill="#d6f5e6"/><circle cx="100" cy="52" r="10" fill="${G}"/><path d="M44 62h112v44q0 10-10 10H54q-10 0-10-10z" fill="${B}"/><circle cx="136" cy="88" r="8" fill="${Y}"/>`) },
  { id: 'draft', set: 'Công việc', en: 'draft', ipa: '/drɑːft/', vi: 'bản nháp', ex: 'This is only the first draft.', svg: pic(Y, `<g transform="translate(56 20) rotate(-4)"><rect width="84" height="104" rx="6" fill="${W}"/><path d="M14 24q12-10 24 0t30-2M14 44h50" fill="none" stroke="${I}" stroke-width="4" stroke-linecap="round"/><path d="M14 62h56v28H14z" fill="none" stroke="${I}" stroke-width="4" stroke-dasharray="7 6"/></g><path d="M122 96l36-52 14 10-36 52-17 7z" fill="${R}"/>`) },
  { id: 'revise', set: 'Công việc', en: 'revise', ipa: '/rɪˈvaɪz/', vi: 'chỉnh sửa lại', ex: 'Please revise the headline.', svg: pic(P, paper(66, 26, 0, `<path d="M8 36h50" stroke="${R}" stroke-width="5" stroke-linecap="round"/>`) + `<path d="M42 92a66 60 0 0 1 4-50M158 46a66 60 0 0 1-4 52" fill="none" stroke="${I}" stroke-width="7" stroke-linecap="round"/><path d="M36 52l12-14 10 15zM166 88l-13 14-9-16z" fill="${I}"/>`) },
  { id: 'deliver', set: 'Công việc', en: 'deliver', ipa: '/dɪˈlɪvə/', vi: 'bàn giao', ex: 'We will deliver the final files on Monday.', svg: pic(B, `<path d="M58 56l44-18 44 18v46l-44 20-44-20z" fill="${Y}"/><path d="M58 56l44 18 44-18M102 74v48" fill="none" stroke="${I}" stroke-width="4"/><path d="M80 47l44 18v14" fill="none" stroke="${R}" stroke-width="8"/><path d="M20 66h24M12 84h32M22 102h22" stroke="${W}" stroke-width="6" stroke-linecap="round"/>`) },
  { id: 'approve', set: 'Công việc', en: 'approve', ipa: '/əˈpruːv/', vi: 'duyệt, chấp thuận', ex: 'The manager approved the design.', svg: pic(S, paper(48, 26, -4) + `<circle cx="126" cy="82" r="30" fill="${G}"/><path d="M112 82l10 11 18-22" fill="none" stroke="${W}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`) },
  // Hình ảnh
  { id: 'shadow', set: 'Hình ảnh', en: 'shadow', ipa: '/ˈʃædəʊ/', vi: 'bóng đổ', ex: 'The shadow makes the bottle look real.', svg: pic(Y, `<path d="M86 118l70-34 26 10-78 32z" fill="#c79a10"/><path d="M78 44h22v14q12 6 12 20v44H66V78q0-14 12-20z" fill="${B}"/><rect x="76" y="32" width="26" height="14" rx="3" fill="${I}"/><rect x="66" y="82" width="46" height="24" fill="${W}"/><circle cx="26" cy="26" r="14" fill="${W}"/>`) },
  { id: 'background', set: 'Hình ảnh', en: 'background', ipa: '/ˈbækɡraʊnd/', vi: 'hậu cảnh, nền', ex: 'Let’s change the background to yellow.', svg: pic(S, `<circle cx="152" cy="36" r="16" fill="${Y}"/><path d="M0 104l50-58 34 36 34-48 82 80v26H0z" fill="${R}"/><g opacity=".28">${head(74, 86, 1, I, I)}</g>`) },
  { id: 'foreground', set: 'Hình ảnh', en: 'foreground', ipa: '/ˈfɔːɡraʊnd/', vi: 'tiền cảnh', ex: 'There is a cup of coffee in the foreground.', svg: pic(S, `<path d="M0 90l50-36 34 22 34-30 82 50v44H0z" fill="#b9c2f5"/><path d="M62 66h66v36q0 24-24 24H86q-24 0-24-24z" fill="${R}"/><path d="M128 78h10q12 0 12 12t-12 12h-10" fill="none" stroke="${R}" stroke-width="9"/><path d="M82 54q-6-8 0-16M106 54q-6-8 0-16" stroke="${I}" stroke-width="4" fill="none" stroke-linecap="round"/>`) },
  { id: 'blurry', set: 'Hình ảnh', en: 'blurry', ipa: '/ˈblɜːri/', vi: 'bị mờ, nhoè', ex: 'This photo is too blurry to print.', svg: pic(P, [[-14, .18], [-7, .28], [0, .4], [7, .28], [14, .18]].map(([d, o]) => `<path transform="translate(${d} 0)" opacity="${o}" d="M100 26l12 28 30 3-23 20 7 30-26-16-26 16 7-30-23-20 30-3z" fill="${I}"/>`).join('')) },
  { id: 'contrast', set: 'Hình ảnh', en: 'contrast', ipa: '/ˈkɒntrɑːst/', vi: 'độ tương phản', ex: 'The text needs more contrast.', svg: pic(W, `<rect width="100" height="140" fill="${I}"/><path d="M100 28a42 42 0 0 0 0 84z" fill="${W}"/><path d="M100 28a42 42 0 0 1 0 84z" fill="${I}"/>`) },
  { id: 'reflection', set: 'Hình ảnh', en: 'reflection', ipa: '/rɪˈflekʃn/', vi: 'hình phản chiếu', ex: 'You can see her reflection in the window.', svg: pic(S, `<rect y="72" width="200" height="68" fill="${B}"/><circle cx="100" cy="46" r="26" fill="${R}"/><g opacity=".6"><circle cx="100" cy="98" r="26" fill="${R}"/></g><path d="M64 92h26M108 104h34M72 116h30" stroke="${B}" stroke-width="5"/>`) },
  { id: 'crop', set: 'Hình ảnh', en: 'crop', ipa: '/krɒp/', vi: 'cắt khung ảnh', ex: 'Crop the photo to make it square.', svg: pic(I, `<path d="M58 30h84v80H58z" fill="${Y}"/><path d="M58 110l30-36 20 18 14-12 20 24v6z" fill="${R}"/><path d="M58 14v96h100M142 126V30H42" fill="none" stroke="${W}" stroke-width="7"/>`) },
  { id: 'layer', set: 'Hình ảnh', en: 'layer', ipa: '/ˈleɪə/', vi: 'lớp', ex: 'Put the logo on a new layer.', svg: pic(G, `<path d="M100 70l64 26-64 26-64-26z" fill="${I}"/><path d="M100 46l64 26-64 26-64-26z" fill="${B}"/><path d="M100 20l64 26-64 26-64-26z" fill="${Y}"/>`) }
];

const SCENES = {
  desk: `<svg viewBox="0 0 360 220" role="img" aria-label="Một nhà thiết kế ngồi bên cửa sổ, đang làm việc với máy tính; trên bàn có ly cà phê và chậu cây"><rect width="360" height="220" fill="#ffe38a"/><rect x="24" y="22" width="112" height="110" rx="6" fill="#bfe3ff"/><circle cx="104" cy="50" r="13" fill="${W}"/><path d="M24 132V96h20V76h22v28h18V66h24v38h28v28z" fill="${B}"/><path d="M80 22v110M24 78h112" stroke="${W}" stroke-width="6"/><path d="M176 76q0-32 34-32t34 32v44q0 10-10 10h-48q-10 0-10-10z" fill="${I}"/><path d="M166 170q0-58 44-58t44 58z" fill="${R}"/><rect x="200" y="96" width="20" height="24" fill="#d98f63"/><circle cx="210" cy="78" r="28" fill="#f2b48c"/><path d="M181 88q-10-48 30-48t29 48q-2-24-16-28-20 10-36 4-6 8-7 24z" fill="${I}"/><circle cx="201" cy="82" r="3" fill="${I}"/><circle cx="221" cy="82" r="3" fill="${I}"/><path d="M204 93q7 6 14 0" stroke="${I}" stroke-width="3" fill="none" stroke-linecap="round"/><rect y="168" width="360" height="52" fill="#a85b32"/><rect x="238" y="112" width="86" height="56" rx="5" fill="${I}"/><rect x="245" y="119" width="72" height="42" fill="${P}"/><path d="M245 161l24-26 16 14 12-10 20 22z" fill="${R}"/><rect x="230" y="166" width="102" height="8" rx="4" fill="${S}"/><path d="M140 146h26v18q0 8-8 8h-10q-8 0-8-8z" fill="${W}"/><path d="M166 151q12 0 10 8t-12 6" fill="none" stroke="${W}" stroke-width="5"/><path d="M150 138q-5-7 0-13" stroke="${W}" stroke-width="4" fill="none" stroke-linecap="round"/><path d="M66 144h34l-5 30H71z" fill="${R}"/><path d="M83 146q-30-14-24-40 22 6 24 40zm0 0q28-10 28-36-24 4-28 36z" fill="#1f9a6c"/></svg>`
};

const LISTEN = [
  { id: 'l1', title: 'Đổi deadline phút chót', vi: 'Khách gọi cho designer về một tấm poster', lines: [
    { s: 'A', t: 'Hi, it’s Mark from the marketing team.' }, { s: 'B', t: 'Hi Mark. How can I help?' },
    { s: 'A', t: 'We need the new poster by Thursday, not Friday.' }, { s: 'B', t: 'OK. What size do you need?' },
    { s: 'A', t: 'A2, please. And can you make the logo a little smaller?' }, { s: 'B', t: 'Sure. Do you want to keep the blue background?' },
    { s: 'A', t: 'No, let’s change it to yellow. It feels fresher.' }, { s: 'B', t: 'Great. I’ll email you the first draft tomorrow morning.' }],
    qs: [{ q: 'The poster is needed by ______.', a: ['thursday'] }, { q: 'Poster size: ______', a: ['a2'] },
      { q: 'What colour will the background be?', opts: ['Blue', 'Yellow', 'White'], a: 1 },
      { q: 'What will the designer do tomorrow morning?', opts: ['Call Mark', 'Print the poster', 'Send the first draft'], a: 2 }],
    dict: 'Can you make the logo a little smaller?' },
  { id: 'l2', title: 'Đặt studio chụp sản phẩm', vi: 'Điền thông tin khi nghe điện thoại, kiểu Part 1', lines: [
    { s: 'A', t: 'Good morning, Bright Room Studio.' }, { s: 'B', t: 'Hello, I’d like to book a studio for a product shoot.' },
    { s: 'A', t: 'Certainly. Which day would you like?' }, { s: 'B', t: 'The fourteenth of March, if possible.' },
    { s: 'A', t: 'The morning is full, but we are free from one thirty.' }, { s: 'B', t: 'That’s fine. How much does it cost?' },
    { s: 'A', t: 'It’s forty-five dollars an hour, and the lights are included.' }, { s: 'B', t: 'Good. Is there anywhere to park?' },
    { s: 'A', t: 'Yes, behind the building. It’s free for the first two hours.' }, { s: 'B', t: 'Perfect. I’ll take it.' }],
    qs: [{ q: 'Date: ______ March', a: ['14', '14th', 'fourteen', 'fourteenth', 'the fourteenth'] }, { q: 'Start time: ______ p.m.', a: ['1:30', '1.30', '130', '1 30', 'one thirty', '13:30', '1330'] },
      { q: 'Price: $______ an hour', a: ['45', 'forty five', 'fortyfive', 'forty-five'] }, { q: 'Where is the car park?', opts: ['Behind the building', 'Next to the entrance', 'Under the studio'], a: 0 }],
    dict: 'The first two hours are free.' },
  { id: 'l3', title: 'Màu sắc trong quảng cáo', vi: 'Một bài nói ngắn, kiểu Part 4', lines: [
    { s: 'A', t: 'Today I’m going to talk about how brands choose colour.' }, { s: 'A', t: 'Many people believe that each colour has one fixed meaning, but this is not true.' },
    { s: 'A', t: 'White, for example, suggests weddings in some countries, while in others it is linked to funerals.' }, { s: 'A', t: 'So designers should begin with the audience, not with the colour.' },
    { s: 'A', t: 'My second point is contrast. A button that stands out from its background is easier to notice, whatever colour it is.' }, { s: 'A', t: 'Finally, test your ideas. Show two versions to a small group, and ask which one they remember the next day.' }],
    qs: [{ q: 'What does the speaker say about colour meanings?', opts: ['They are the same everywhere', 'They change between cultures', 'They are not important'], a: 1 },
      { q: 'Designers should begin with the ______.', a: ['audience'] }, { q: 'A button is easier to notice when it has good ______ with the background.', a: ['contrast'] },
      { q: 'When should you ask people what they remember?', opts: ['Immediately', 'The next day', 'After a week'], a: 1 }],
    dict: 'Designers should begin with the audience.' }
];

const TF = ['True', 'False', 'Not given'];
const READ = [
  { id: 'r1', title: 'A studio without an office', vi: 'Một studio nhỏ chuyển sang làm việc từ xa', text: [
    'Three years ago, Paper Boat was a design studio with twelve people and one busy office. Today, it still has twelve people, but the office is gone. Everyone works from home or from a café near their house.',
    'The change was not easy at first. Designers missed talking to each other, and feedback took much longer. To solve this, the team started a short video call every morning. Each person shows one piece of work, even if it is not finished.',
    'The studio now saves money on rent. It uses part of that money to bring the whole team together twice a year. “We see each other less,” says the manager, “but we listen more.”'],
    qs: [{ q: 'The studio has fewer people than before.', opts: TF, a: 1 }, { q: 'Feedback was slower at first.', opts: TF, a: 0 }, { q: 'The morning call lasts fifteen minutes.', opts: TF, a: 2 }, { q: 'The whole team meets ______ a year. (1 word)', a: ['twice'] }] },
  { id: 'r2', title: 'Why pictures stay in our heads', vi: 'Vì sao ta nhớ hình lâu hơn chữ', text: [
    'Most people find it easier to remember a picture than a word. Psychologists call this the picture superiority effect, and it has been studied for many years. One popular explanation is that the brain stores a picture in two ways: as an image and as a name.',
    'This does not mean that looking at pictures is enough. When we see something again, it feels familiar, and we may think that we know it. However, recognising an answer is much easier than producing it ourselves.',
    'For this reason, teachers often suggest a simple method. Look at a picture, cover the word, and try to say it before you check. The small effort of remembering makes the memory stronger. Waiting a day or two before the next attempt helps even more.'],
    qs: [{ q: 'The brain may store a picture both as an image and as a ______.', a: ['name'] }, { q: 'Recognising an answer is harder than producing it.', opts: TF, a: 1 }, { q: 'The method works better for children than for adults.', opts: TF, a: 2 }, { q: 'What is the main idea of the passage?', opts: ['Words are more useful than pictures', 'Pictures help, but you must also try to remember', 'Teachers should stop using books'], a: 1 }] },
  { id: 'r3', title: 'A new assistant in the studio', vi: 'AI thay đổi công việc của người làm hình ảnh', text: [
    'Image tools that use artificial intelligence have changed the early stage of many design projects. In the past, a designer might spend two days preparing sketches for a client. Now, a team can produce dozens of rough ideas in a single afternoon.',
    'Speed, however, brings its own problems. When there are too many options, clients often find it difficult to choose. Generated images may also contain small mistakes, such as strange hands or light that comes from two directions at once. Someone with a trained eye still has to notice and correct them.',
    'As a result, the role of the designer is shifting rather than disappearing. Less time is spent on making the first version, and more on selecting, combining and improving. Some studios now consider the ability to give clear reasons for a choice as valuable as drawing itself.'],
    qs: [{ q: 'Clients always choose faster when they have more options.', opts: TF, a: 1 }, { q: 'Generated images can include mistakes in lighting.', opts: TF, a: 0 }, { q: 'Most studios have hired fewer designers because of AI.', opts: TF, a: 2 }, { q: 'The writer believes the designer’s role is…', opts: ['disappearing', 'staying the same', 'changing'], a: 2 }, { q: 'Some studios value the ability to give clear ______ for a choice.', a: ['reasons'] }] }
];

const SPEAK = [
  { id: 's1', title: 'Nhìn hình, tả thành tiếng', scene: 'desk', task: 'Describe this picture. Who is there? What is she doing? What can you see around her?', vi: 'Nói 4–6 câu. Đi từ người, đến hành động, rồi đến đồ vật xung quanh.', hints: ['In the picture, I can see…', 'She is …-ing…', 'On the desk, there is…', 'Through the window, …'], secs: 60 },
  { id: 's2', title: 'Nói về công việc của bạn', task: 'What do you do? What do you like most about your job? Is there anything you want to change?', vi: 'Kiểu Part 1. Trả lời mỗi câu hỏi 2–3 câu, luôn thêm “because”.', hints: ['I work as a…', 'What I like most is … because…', 'If I could change one thing, …'], secs: 90 },
  { id: 's3', title: 'Một quảng cáo bạn nhớ mãi', task: 'Describe an advertisement you remember well. You should say: what it was for, where you saw it, what happened in it, and explain why you still remember it.', vi: 'Kiểu Part 2. Nghĩ 1 phút, nói 1–2 phút.', hints: ['I’d like to talk about…', 'I first saw it…', 'It shows…', 'I still remember it because…'], secs: 120 }
];

const WRITE = [
  { id: 'w1', title: 'Ba câu cho một bức ảnh', scene: 'desk', task: 'Look at the picture. Write three to five sentences about it.', vi: 'Dùng ít nhất một câu với “There is / There are” và một câu với “-ing”.', hints: ['There is…', 'A woman is…', 'It looks like…'], min: 25 },
  { id: 'w2', title: 'Đọc biểu đồ, kiểu Task 1', chart: { title: 'Hours spent on social media per day, by age group', labels: ['13–17', '18–24', '25–34', '35–44', '45+'], values: [3.1, 3.6, 2.7, 2.1, 1.4], unit: 'h' }, task: 'Summarise the information in the chart. Report the main features and make comparisons where relevant.', vi: 'Viết 4 phần nhỏ: chart nói về gì, nhìn chung thế nào, nhóm cao nhất, nhóm thấp nhất.', hints: ['The bar chart shows…', 'Overall, …', 'The highest figure is…', 'By contrast, …'], min: 60, sample: true },
  { id: 'w3', title: 'Một đoạn nêu ý kiến, kiểu Task 2', task: 'Some people think AI will replace designers. Do you agree or disagree? Write one paragraph with a clear opinion, one reason and one example.', vi: 'Một đoạn 80–100 từ. Mở bằng ý kiến, đừng vòng vo.', hints: ['I do not agree that…', 'The main reason is…', 'For example, …', 'Therefore, …'], min: 80 }
];

const VIDEOS = [
  { id: 'v1', title: 'Học một mẹo Photoshop bằng tiếng Anh', q: 'photoshop tips beginner short english subtitles' },
  { id: 'v2', title: 'Nghe chuyện hậu trường một quảng cáo', q: 'behind the scenes commercial shoot making of' },
  { id: 'v3', title: 'Hiểu AI qua hoạt hình', q: 'how AI image generation works animated explanation' },
  { id: 'v4', title: 'Tiếng Anh công sở trong 6 phút', q: 'BBC Learning English 6 minute english work' }
];

const PLACE = [
  { p: 'Từ vựng', q: 'The ______ is Friday, so we must finish by then.', opts: ['deadline', 'budget', 'client'], a: 0 },
  { p: 'Ngữ pháp', q: 'She ______ in an agency.', opts: ['work', 'works', 'working'], a: 1 },
  { p: 'Ngữ pháp', q: 'We ______ the poster yesterday.', opts: ['finish', 'have finished', 'finished'], a: 2 },
  { p: 'Từ vựng', q: 'The number of users went up. It ______.', opts: ['increased', 'plunged', 'remained stable'], a: 0 },
  { p: 'Nghe', say: 'The meeting starts at a quarter past nine.', q: 'Cuộc họp bắt đầu lúc mấy giờ?', opts: ['8:45', '9:15', '9:45'], a: 1 },
  { p: 'Đọc', q: '“Please send the files no later than Monday.” Khi nào gửi được?', opts: ['Chỉ đúng thứ Hai', 'Sau thứ Hai', 'Trước hoặc đúng thứ Hai'], a: 2 },
  { p: 'Ngữ pháp', q: 'This layout is ______ than the last one.', opts: ['more good', 'better', 'best'], a: 1 },
  { p: 'Nghe', say: 'I liked the first design, but the client preferred the second one.', q: 'Khách hàng thích bản nào hơn?', opts: ['Bản đầu', 'Bản thứ hai', 'Cả hai'], a: 1 },
  { p: 'Ngữ pháp', q: 'I have worked here ______ 2020.', opts: ['since', 'for', 'from'], a: 0 },
  { p: 'Từ vựng', q: 'Prices ______ during the year: up, down, then up again.', opts: ['doubled', 'fluctuated', 'approved'], a: 1 },
  { p: 'Đọc', q: '“Although the campaign was cheap, it reached millions.” Ý nào đúng?', opts: ['Chiến dịch đắt nhưng hiệu quả', 'Chiến dịch rẻ mà vẫn hiệu quả', 'Chiến dịch rẻ nên thất bại'], a: 1 },
  { p: 'Ngữ pháp', q: 'If we had more time, we ______ another version.', opts: ['will make', 'made', 'would make'], a: 2 },
  { p: 'Nghe', say: 'We were going to use a photo, but in the end we decided on an illustration.', q: 'Cuối cùng họ dùng gì?', opts: ['Ảnh chụp', 'Hình minh hoạ', 'Video'], a: 1 },
  { p: 'Đọc', q: '“The results were far from convincing.” Nghĩa là kết quả…', opts: ['rất thuyết phục', 'không thuyết phục', 'chưa được công bố'], a: 1 }
];
