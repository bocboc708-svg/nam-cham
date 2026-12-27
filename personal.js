/* Năm Chấm — Hệ thống Cá nhân hoá Chuyên sâu & Thích ứng Tiến độ (Personalization Engine)
 * - Hồ sơ học tập sâu (tên, lĩnh vực đa chọn, điểm yếu kèm sát, mục tiêu 90 ngày, quỹ thời gian, giọng đọc & tốc độ)
 * - Bộ từ vựng chuyên biệt: Thiết kế & Marketing (10 thẻ) + Đời sống & Du lịch B1 (10 thẻ)
 * - Kế hoạch học hằng ngày tự động thích ứng theo điểm yếu thực tế + ngân sách thời gian
 * - Dự báo & thước đo sẵn sàng CEFR B1 / 90 ngày
 * - 3 phòng luyện chuyên sâu offline cho đúng 3 điểm yếu:
 *   1) Phản xạ nghĩ bằng tiếng Anh (chống dịch word-by-word)
 *   2) Ghép từ vào câu thực tế (Context Builder gắn FSRS)
 *   3) Nâng cấp câu A2 -> B1 (sửa ngữ pháp lủng củng lên chuẩn B1 / IELTS 5.0)
 */
(() => {
  'use strict';

  const TRACKS = [
    { id: 'design', label: 'Thiết kế / Sáng tạo / Marketing', short: 'Thiết kế & MKT', icon: 'artist-palette', color: '#ffaad6', setName: 'Thiết kế & Marketing' },
    { id: 'life', label: 'Sinh viên / Đời sống & Du lịch', short: 'Đời sống & Du lịch', icon: 'airplane', color: '#6edcb2', setName: 'Đời sống & Du lịch' },
    { id: 'tech', label: 'Công nghệ / Sản phẩm số', short: 'Công nghệ', icon: 'laptop', color: '#a3b2ff', setName: 'Công việc' },
    { id: 'biz', label: 'Kinh doanh / Văn phòng quốc tế', short: 'Văn phòng', icon: 'briefcase', color: '#ffd33d', setName: 'Công việc' }
  ];

  const WEAKS = [
    { id: 'tenses', label: 'Hay chia nhầm thì trong câu & quên động từ bất quy tắc', short: 'Chia thì B1', icon: 'alarm-clock', action: 'tense', mins: 4 },
    { id: 'reflex', label: 'Phản xạ nói chậm, hay dịch từng chữ Việt → Anh', short: 'Phản xạ nói', icon: 'high-voltage', action: 'reflex', mins: 4 },
    { id: 'vocab_use', label: 'Học từ nhanh quên, chưa biết ghép vào câu thực tế', short: 'Ghép từ vào câu', icon: 'puzzle-piece', action: 'ctxdrill', mins: 4 },
    { id: 'grammar_b1', label: 'Ngữ pháp & viết câu lủng củng, khó lên chuẩn B1', short: 'Nâng cấp câu B1', icon: 'wrench', action: 'b1boost', mins: 5 },
    { id: 'listen_pron', label: 'Nghe chưa kịp tốc độ thật & hay bỏ âm cuối', short: 'Nghe & âm cuối', icon: 'studio-microphone', action: 'voice', mins: 4 }
  ];

  const ACCENTS = [
    { id: 'en-GB', label: '🇬🇧 Anh - Anh', desc: 'Chuẩn IELTS UK' },
    { id: 'en-US', label: '🇺🇸 Anh - Mỹ', desc: 'Phổ biến công việc & phim' },
    { id: 'en-AU', label: '🇦🇺 Anh - Úc', desc: 'Hay gặp trong IELTS Listening' }
  ];

  const RATES = [
    { v: 0.78, label: '🐢 0.8x Chậm' },
    { v: 0.95, label: '🎯 0.95x Vừa' },
    { v: 1.05, label: '⚡ 1.05x Tự nhiên' },
    { v: 1.18, label: '🚀 1.2x Nhanh' }
  ];

  const GOALS = [
    { id: 'b1_ielts', label: 'CEFR B1 / IELTS 5.0', desc: 'Cân bằng 4 kỹ năng + dạng bài IELTS' },
    { id: 'b1_comm', label: 'Giao tiếp B1 tự tin', desc: 'Ưu tiên phản xạ nói, từ vựng thực chiến' },
    { id: 'ielts_55', label: 'IELTS 5.5+ Tăng tốc', desc: 'Đẩy mạnh từ nối, viết câu phức & đọc học thuật' }
  ];

  const VOICE_GENDERS = [
    { id: 'female', label: '👩 Giọng nữ hay' },
    { id: 'male', label: '👨 Giọng nam' },
    { id: 'auto', label: '✨ Tự động' }
  ];

  const todayISO = () => {
    const d = new Date();
    return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
  };

  const ensurePers = profile => {
    profile.pers ??= {};
    const p = profile.pers;
    if (typeof p.name !== 'string') p.name = '';
    if (!Array.isArray(p.tracks) || !p.tracks.length) p.tracks = ['design', 'life'];
    if (!Array.isArray(p.focusWeak) || !p.focusWeak.length) p.focusWeak = ['tenses', 'reflex', 'vocab_use', 'grammar_b1'];
    if (!p._tenseAdded) {
      p._tenseAdded = 1;
      if (!p.focusWeak.includes('tenses')) p.focusWeak.unshift('tenses');
    }
    if (!p.dailyMins) p.dailyMins = 20;
    if (!p.targetDays) p.targetDays = 90;
    if (!p.targetGoal) p.targetGoal = 'b1_ielts';
    if (!p.accent) p.accent = 'en-GB';
    if (!p.speechRate) p.speechRate = 0.95;
    if (!p.voiceGender) p.voiceGender = 'female';
    if (typeof p.voiceName !== 'string') p.voiceName = '';
    if (typeof p.studioAudio !== 'boolean') p.studioAudio = true;
    if (!p.startDate) p.startDate = todayISO();
    p.stats ??= { reflexDone: 0, ctxDone: 0, b1Done: 0, tenseDone: 0, trapsFixed: 0 };
    return p;
  };

  // ---- 1. Bộ từ vựng cá nhân hoá: Thiết kế & Marketing (10) + Đời sống & Du lịch B1 (10)
  const PERSONAL_CARDS = [
    // Thiết kế & Marketing
    { id: 'ds/brief', set: 'Thiết kế & Marketing', en: 'brief', ipa: '/briːf/', vi: 'bản yêu cầu dự án', ex: 'Could you send me the creative brief before Monday?', exvi: 'Bạn gửi mình bản yêu cầu dự án trước thứ Hai được không?', icon: 'clipboard', c: '#ffaad6', tip: 'Brief = ngắn gọn; bản tóm tắt yêu cầu khách hàng gửi cho designer.' },
    { id: 'ds/concept', set: 'Thiết kế & Marketing', en: 'concept', ipa: '/ˈkɒnsept/', vi: 'ý tưởng chủ đạo', ex: 'We prepared two visual concepts for the summer campaign.', exvi: 'Chúng tôi chuẩn bị hai ý tưởng chủ đạo cho chiến dịch mùa hè.', icon: 'light-bulb', c: '#ffaad6', tip: 'Trước khi vẽ chi tiết luôn phải chốt concept (ý tưởng lớn).' },
    { id: 'ds/revision', set: 'Thiết kế & Marketing', en: 'revision', ipa: '/rɪˈvɪʒn/', vi: 'vòng chỉnh sửa', ex: 'This package includes two free rounds of revision.', exvi: 'Gói này bao gồm hai vòng chỉnh sửa miễn phí.', icon: 'paintbrush', c: '#ffaad6', tip: 'Re (lại) + vision (nhìn) = nhìn lại và chỉnh sửa file thiết kế.' },
    { id: 'ds/layout', set: 'Thiết kế & Marketing', en: 'layout', ipa: '/ˈleɪaʊt/', vi: 'bố cục (trang/ảnh)', ex: 'The new layout makes the headline much easier to read.', exvi: 'Bố cục mới giúp tiêu đề dễ đọc hơn hẳn.', icon: 'framed-picture', c: '#ffaad6', tip: 'Lay (đặt) + out (ra) = sắp đặt vị trí chữ và hình trên khung.' },
    { id: 'ds/target-audience', set: 'Thiết kế & Marketing', en: 'target audience', ipa: '/ˈtɑːɡɪt ˈɔːdiəns/', vi: 'khách hàng mục tiêu', ex: 'Our target audience is young professionals aged 22 to 35.', exvi: 'Khách hàng mục tiêu của chúng tôi là người đi làm trẻ từ 22 đến 35 tuổi.', icon: 'bullseye', c: '#ffaad6', tip: 'Target (hồng tâm) + audience (khán giả) = đúng tệp người xem quảng cáo.' },
    { id: 'ds/brand-identity', set: 'Thiết kế & Marketing', en: 'brand identity', ipa: '/brænd aɪˈdentəti/', vi: 'nhận diện thương hiệu', ex: 'Consistent colours help build a strong brand identity.', exvi: 'Màu sắc đồng bộ giúp xây dựng nhận diện thương hiệu mạnh.', icon: 'artist-palette', c: '#ffaad6', tip: 'Identity = căn cước; "chứng minh thư" bằng màu sắc và logo của thương hiệu.' },
    { id: 'ds/stand-out', set: 'Thiết kế & Marketing', en: 'stand out', ipa: '/stænd aʊt/', vi: 'nổi bật hẳn lên', ex: 'Bright contrast helps the product stand out on social media.', exvi: 'Độ tương phản sáng giúp sản phẩm nổi bật trên mạng xã hội.', icon: 'sparkles', c: '#ffaad6', tip: 'Đứng (stand) bước hẳn ra ngoài (out) đám đông = cực kỳ nổi bật.' },
    { id: 'ds/eye-catching', set: 'Thiết kế & Marketing', en: 'eye-catching', ipa: '/ˈaɪ kætʃɪŋ/', vi: 'bắt mắt, hút ánh nhìn', ex: 'We need an eye-catching thumbnail for this video.', exvi: 'Chúng ta cần một ảnh bìa thật bắt mắt cho video này.', icon: 'eyes', c: '#ffaad6', tip: 'Bắt (catching) lấy đôi mắt (eye) người xem ngay giây đầu tiên.' },
    { id: 'ds/deliverable', set: 'Thiết kế & Marketing', en: 'deliverable', ipa: '/dɪˈlɪvərəbl/', vi: 'hạng mục bàn giao', ex: 'Let us confirm the final deliverables and file formats.', exvi: 'Hãy chốt lại các hạng mục bàn giao cuối cùng và định dạng file.', icon: 'rocket', c: '#ffaad6', tip: 'Deliver (giao hàng) + able = những file thành phẩm cần giao cho khách.' },
    { id: 'ds/feedback', set: 'Thiết kế & Marketing', en: 'feedback', ipa: '/ˈfiːdbæk/', vi: 'phản hồi, góp ý (không thêm -s)', ex: 'Thank you for your helpful feedback on the first draft.', exvi: 'Cảm ơn phản hồi hữu ích của bạn về bản nháp đầu tiên.', icon: 'megaphone', c: '#ffaad6', tip: 'Bẫy hay sai: feedback là danh từ KHÔNG đếm được — tuyệt đối không nói "feedbacks".' },

    // Đời sống & Du lịch B1
    { id: 'lf/itinerary', set: 'Đời sống & Du lịch', en: 'itinerary', ipa: '/aɪˈtɪnərəri/', vi: 'lịch trình du lịch', ex: 'I planned a flexible itinerary so we can relax too.', exvi: 'Mình lên lịch trình linh hoạt để tụi mình còn nghỉ ngơi nữa.', icon: 'world-map', c: '#6edcb2', tip: 'Nghe giống "ai tin nơ-ri" — tờ lịch trình đi đâu, mấy giờ của chuyến đi.' },
    { id: 'lf/accommodation', set: 'Đời sống & Du lịch', en: 'accommodation', ipa: '/əˌkɒməˈdeɪʃn/', vi: 'chỗ ở (khách sạn, homestay)', ex: 'We booked affordable accommodation near the old town.', exvi: 'Chúng mình đặt chỗ ở giá phải chăng gần khu phố cổ.', icon: 'hotel', c: '#6edcb2', tip: 'Từ IELTS kinh điển thay cho "hotel/room", luôn là danh từ không đếm được.' },
    { id: 'lf/get-around', set: 'Đời sống & Du lịch', en: 'get around', ipa: '/ɡet əˈraʊnd/', vi: 'di chuyển quanh (thành phố)', ex: 'It is easy to get around Tokyo by subway.', exvi: 'Di chuyển quanh Tokyo bằng tàu điện ngầm rất dễ.', icon: 'compass', c: '#6edcb2', tip: 'Đi vòng quanh (around) thành phố để khám phá = get around.' },
    { id: 'lf/worth-visiting', set: 'Đời sống & Du lịch', en: 'worth visiting', ipa: '/wɜːθ ˈvɪzɪtɪŋ/', vi: 'đáng để ghé thăm (+ V-ing)', ex: 'The night market is definitely worth visiting.', exvi: 'Chợ đêm chắc chắn rất đáng để ghé thăm.', icon: 'star', c: '#6edcb2', tip: 'Cấu trúc ăn điểm B1: be worth + V-ing (không dùng "worth to visit"!).' },
    { id: 'lf/local-specialty', set: 'Đời sống & Du lịch', en: 'local specialty', ipa: '/ˈləʊkl ˈspeʃəlti/', vi: 'đặc sản địa phương', ex: 'Could you recommend a local specialty around here?', exvi: 'Bạn gợi ý giúp mình một món đặc sản quanh đây được không?', icon: 'tropical-drink', c: '#6edcb2', tip: 'Câu thần chú khi đi du lịch để hỏi món ngon bản địa.' },
    { id: 'lf/check-in', set: 'Đời sống & Du lịch', en: 'check in', ipa: '/tʃek ɪn/', vi: 'làm thủ tục nhận phòng / bay', ex: 'Can I leave my luggage here before I check in?', exvi: 'Tôi gửi hành lý ở đây trước giờ nhận phòng được không?', icon: 'luggage', c: '#6edcb2', tip: 'Đi với khách sạn/sân bay: check in (nhận phòng) ↔ check out (trả phòng).' },
    { id: 'lf/catch-up', set: 'Đời sống & Du lịch', en: 'catch up with', ipa: '/kætʃ ʌp wɪð/', vi: 'gặp gỡ hàn huyên / bắt kịp', ex: 'Let us grab coffee to catch up with old friends.', exvi: 'Đi cà phê hàn huyên cập nhật chuyện với bạn cũ nhé.', icon: 'hot-beverage', c: '#6edcb2', tip: 'Bắt kịp (catch up) những chuyện đã bỏ lỡ với bạn bè lâu ngày không gặp.' },
    { id: 'lf/run-out-of', set: 'Đời sống & Du lịch', en: 'run out of', ipa: '/rʌn aʊt əv/', vi: 'hết sạch (pin, tiền, thời gian)', ex: 'My phone is about to run out of battery.', exvi: 'Điện thoại mình sắp hết sạch pin rồi.', icon: 'alarm-clock', c: '#6edcb2', tip: 'Chạy (run) ra ngoài (out) hết sạch dự trữ = cạn kiệt.' },
    { id: 'lf/hang-out', set: 'Đời sống & Du lịch', en: 'hang out', ipa: '/hæŋ aʊt/', vi: 'đi chơi, tụ tập thư giãn', ex: 'Students often hang out at that quiet café after class.', exvi: 'Sinh viên hay tụ tập ở quán cà phê yên tĩnh đó sau giờ học.', icon: 'backpack', c: '#6edcb2', tip: 'Cụm tự nhiên hơn nhiều so với "go play with friends" (dịch word-by-word!).' },
    { id: 'lf/on-a-budget', set: 'Đời sống & Du lịch', en: 'on a budget', ipa: '/ɒn ə ˈbʌdʒɪt/', vi: 'với ngân sách tiết kiệm', ex: 'As a student, I always travel on a budget.', exvi: 'Là sinh viên nên mình luôn đi du lịch theo kiểu tiết kiệm.', icon: 'shopping-bags', c: '#6edcb2', tip: 'Cụm cực hay cho cả IELTS Speaking (du lịch, mua sắm) lẫn cuộc sống sinh viên.' }
  ];

  if (typeof DECK !== 'undefined') {
    PERSONAL_CARDS.forEach(c => {
      if (!DECK.some(x => x.id === c.id)) DECK.push(c);
      if (typeof TIPS !== 'undefined' && !TIPS[c.en]) TIPS[c.en] = { s: c.tip };
    });
  }
  if (typeof PRON !== 'undefined') {
    Object.assign(PRON, {
      brief: 'B R IY F',
      concept: 'K AA N S EH P T',
      revision: 'R IH V IH ZH AH N',
      layout: 'L EY AW T',
      audience: 'AO D IY AH N S',
      identity: 'AY D EH N T AH T IY',
      deliverable: 'D IH L IH V ER AH B AH L',
      feedback: 'F IY D B AE K',
      itinerary: 'AY T IH N ER EH R IY',
      accommodation: 'AH K AA M AH D EY SH AH N',
      specialty: 'S P EH SH AH L T IY',
      budget: 'B AH JH AH T'
    });
  }

  // ---- 2. Ngân hàng Phản xạ Nghĩ bằng Tiếng Anh (16 tình huống: Thiết kế/MKT + Đời sống/Du lịch)
  const REFLEX_BANK = [
    // Thiết kế & Marketing (8)
    {
      id: 'rx1', track: 'design', tag: 'Thiết kế · Chốt hạn giao',
      sit: 'Khách hàng muốn nhận bản sửa tối nay, nhưng bạn đang kín lịch và muốn hẹn gửi vào 10 giờ sáng mai.',
      trap: 'Today night I very busy, please wait tomorrow 10 AM.',
      whyTrap: 'Không nói "today night" (dùng "tonight") và không nói "very busy" rời rạc; hãy dùng cụm lịch sự "tied up" / "send it over".',
      ans: 'I am tied up tonight, so could I send it over by ten tomorrow morning?',
      alt: 'My schedule is full tonight, so I will send the updated file tomorrow morning.',
      chunks: ['I am tied up tonight,', 'so could I', 'send it over', 'by ten tomorrow morning?'],
      keyChunk: 'I am tied up tonight, so could I send it over tomorrow morning?'
    },
    {
      id: 'rx2', track: 'design', tag: 'Thiết kế · Giải thích bố cục',
      sit: 'Bạn muốn giải thích rằng màu sáng và bố cục gọn giúp sản phẩm nổi bật hơn trên điện thoại.',
      trap: 'Light colour and clean layout make product very stand out in phone.',
      whyTrap: 'Dùng "on mobile" (không phải "in phone") và cấu trúc mượt "help + O + V": "help the product stand out".',
      ans: 'The clean layout and bright contrast help the product stand out on mobile.',
      alt: 'A simpler layout makes the product much easier to notice on mobile screens.',
      chunks: ['The clean layout', 'and bright contrast', 'help the product', 'stand out on mobile.'],
      keyChunk: 'The clean layout helps the product stand out on mobile.'
    },
    {
      id: 'rx3', track: 'design', tag: 'Marketing · Hỏi tệp khách hàng',
      sit: 'Trước khi bắt đầu thiết kế poster, bạn muốn hỏi khách hàng xem đối tượng mục tiêu là ai.',
      trap: 'Before I do poster, who is customer you want to sell?',
      whyTrap: 'Trong nghề dùng "work on the poster" / "target audience" — ngắn gọn, chuyên nghiệp hơn hẳn.',
      ans: 'Before I start working on the poster, who is our main target audience?',
      alt: 'Could you tell me a bit more about our target audience before I start?',
      chunks: ['Before I start', 'working on the poster,', 'who is our main', 'target audience?'],
      keyChunk: 'Who is our main target audience?'
    },
    {
      id: 'rx4', track: 'design', tag: 'Thiết kế · Xin góp ý',
      sit: 'Bạn vừa gửi bản nháp đầu tiên và muốn mời khách hàng cho nhận xét để chỉnh tiếp.',
      trap: 'I just send draft one, please give me some feedbacks to fix.',
      whyTrap: '"Feedback" KHÔNG thêm -s! Và dùng "let me know your thoughts / feedback" cực kỳ tự nhiên.',
      ans: 'Here is the first draft — please let me know your feedback so I can refine it.',
      alt: 'I have attached the first draft. Let me know what you think!',
      chunks: ['Here is the first draft —', 'please let me know', 'your feedback', 'so I can refine it.'],
      keyChunk: 'Please let me know your feedback so I can refine it.'
    },
    {
      id: 'rx5', track: 'design', tag: 'Thiết kế · Báo giới hạn vòng sửa',
      sit: 'Khách yêu cầu sửa lần thứ 4, bạn muốn nhắc khéo rằng báo giá chỉ gồm 2 vòng chỉnh sửa miễn phí.',
      trap: 'Price only have two times edit free, next time must pay more.',
      whyTrap: 'Tránh nói "must pay more" nghe quá gắt; dùng "includes two rounds of revision" lịch sự và chuẩn công sở.',
      ans: 'Just a quick reminder that our quote includes two free rounds of revision.',
      alt: 'Our package covers two revisions, so extra edits will have a small fee.',
      chunks: ['Just a quick reminder', 'that our quote includes', 'two free rounds', 'of revision.'],
      keyChunk: 'Our quote includes two free rounds of revision.'
    },
    {
      id: 'rx6', track: 'design', tag: 'Marketing · Báo cáo kết quả',
      sit: 'Bạn trình bày rằng bài đăng tuần trước đạt nhiều lượt xem hơn nhờ ảnh bìa bắt mắt.',
      trap: 'Last week post have many view because picture catch eye.',
      whyTrap: 'Dùng thì quá khứ đơn ("got more views") và cụm tính từ chuẩn "eye-catching thumbnail".',
      ans: 'Last week’s post got more views thanks to the eye-catching thumbnail.',
      alt: 'Our post performed much better last week because of the brighter cover image.',
      chunks: ['Last week’s post', 'got more views', 'thanks to the', 'eye-catching thumbnail.'],
      keyChunk: 'The post got more views thanks to the eye-catching thumbnail.'
    },
    {
      id: 'rx7', track: 'design', tag: 'Thiết kế · Xin file gốc / brief',
      sit: 'Bạn cần khách gửi logo chất lượng cao và bảng màu thương hiệu trước khi làm.',
      trap: 'Please send me high quality logo and brand colour before I do.',
      whyTrap: 'Mở câu lịch sự bằng "Could you send over..." và dùng cụm "high-resolution logo".',
      ans: 'Could you send over the high-resolution logo and your brand colours?',
      alt: 'Would you mind sharing the logo files and brand guidelines?',
      chunks: ['Could you send over', 'the high-resolution logo', 'and your', 'brand colours?'],
      keyChunk: 'Could you send over the high-resolution logo?'
    },
    {
      id: 'rx8', track: 'design', tag: 'Thiết kế · Bảo vệ ý tưởng khéo léo',
      sit: 'Khách muốn nhồi thêm nhiều chữ vào banner, bạn muốn khuyên giữ ngắn để người xem dễ đọc.',
      trap: 'Many words make banner ugly, should short.',
      whyTrap: 'Không chê "ugly" hay bỏ chủ ngữ "should short"; dùng "Keeping the text short makes it easier to read".',
      ans: 'Keeping the text short will make the banner much easier to read.',
      alt: 'I recommend using fewer words so the main message stands out clearly.',
      chunks: ['Keeping the text short', 'will make the banner', 'much easier', 'to read.'],
      keyChunk: 'Keeping the text short makes it much easier to read.'
    },

    // Đời sống, Sinh viên & Du lịch (8)
    {
      id: 'rx9', track: 'life', tag: 'Du lịch · Gửi hành lý khách sạn',
      sit: 'Bạn đến khách sạn sớm 2 tiếng trước giờ nhận phòng và muốn hỏi gửi nhờ vali ở quầy lễ tân.',
      trap: 'I come early, can I put my bag here wait check in?',
      whyTrap: 'Dùng "leave my luggage here until check-in" — câu chuẩn người bản xứ dùng ở mọi khách sạn.',
      ans: 'I arrived a bit early — could I leave my luggage here until check-in?',
      alt: 'Is it okay to store my bags here before my room is ready?',
      chunks: ['I arrived a bit early —', 'could I leave', 'my luggage here', 'until check-in?'],
      keyChunk: 'Could I leave my luggage here until check-in?'
    },
    {
      id: 'rx10', track: 'life', tag: 'Du lịch · Hỏi món đặc sản',
      sit: 'Bạn vào một quán ăn địa phương và muốn nhờ nhân viên gợi ý món ngon nhất ở đây.',
      trap: 'What food is delicious most here? Please tell me.',
      whyTrap: 'Tránh dịch "delicious most"; hãy dùng "Could you recommend a local specialty?".',
      ans: 'It is my first time here — could you recommend a local specialty?',
      alt: 'What is your most popular dish on the menu?',
      chunks: ['It is my first time here —', 'could you recommend', 'a local', 'specialty?'],
      keyChunk: 'Could you recommend a local specialty?'
    },
    {
      id: 'rx11', track: 'life', tag: 'Đời sống · Rủ bạn đi cà phê',
      sit: 'Bạn muốn rủ một người bạn lâu chưa gặp cuối tuần này đi cà phê tán gẫu.',
      trap: 'Long time no see, weekend let go drink coffee and talk together.',
      whyTrap: 'Cụm tự nhiên nhất của người bản xứ là "grab coffee and catch up"!',
      ans: 'It has been a while! Want to grab coffee and catch up this weekend?',
      alt: 'Are you free to meet for coffee and catch up on Saturday?',
      chunks: ['It has been a while!', 'Want to grab coffee', 'and catch up', 'this weekend?'],
      keyChunk: 'Want to grab coffee and catch up this weekend?'
    },
    {
      id: 'rx12', track: 'life', tag: 'Sinh viên · Nhờ nói chậm lại',
      sit: 'Người nước ngoài nói hơi nhanh khiến bạn không nghe kịp, bạn muốn nhờ họ nhắc lại chậm hơn.',
      trap: 'You speak very fast, I cannot hear, please speak slow.',
      whyTrap: 'Nói "cannot hear" nghĩa là bị điếc/âm lượng nhỏ; không hiểu kịp phải dùng "didn’t quite catch that" + "slowly".',
      ans: 'Sorry, I did not quite catch that — could you say it a bit more slowly?',
      alt: 'Excuse me, could you repeat that a little slower, please?',
      chunks: ['Sorry, I did not', 'quite catch that —', 'could you say it', 'a bit more slowly?'],
      keyChunk: 'Sorry, I did not quite catch that.'
    },
    {
      id: 'rx13', track: 'life', tag: 'Du lịch · Hỏi đường đi lại',
      sit: 'Bạn muốn hỏi cách đi thuận tiện nhất từ khách sạn ra khu phố cổ.',
      trap: 'How to go to old town most convenient from here?',
      whyTrap: 'Không bắt đầu câu hỏi bằng "How to go..."; dùng "What is the easiest way to get to...?".',
      ans: 'Excuse me, what is the easiest way to get to the old town from here?',
      alt: 'How long does it take to get to the old town by bus?',
      chunks: ['Excuse me,', 'what is the easiest way', 'to get to the old town', 'from here?'],
      keyChunk: 'What is the easiest way to get to the old town?'
    },
    {
      id: 'rx14', track: 'life', tag: 'Đời sống · Từ chối khéo lời mời',
      sit: 'Bạn bè rủ đi ăn tối nay nhưng bạn đang mệt và phải làm bài, bạn muốn hẹn dịp khác.',
      trap: 'Tonight I very tired and have homework, cannot go, next time.',
      whyTrap: 'Đừng quên chủ ngữ "I"; cụm siêu tự nhiên để hẹn lại là "take a rain check" hoặc "make it another time".',
      ans: 'I would love to, but I am exhausted tonight — can we make it another time?',
      alt: 'Thanks for asking, though I have to finish my work tonight. Maybe this weekend?',
      chunks: ['I would love to,', 'but I am exhausted tonight —', 'can we make it', 'another time?'],
      keyChunk: 'I would love to, but can we make it another time?'
    },
    {
      id: 'rx15', track: 'life', tag: 'Du lịch · Gợi ý địa điểm hay',
      sit: 'Bạn muốn khen khu chợ đêm ở Đà Nẵng rất đáng để ghé thăm nếu đi du lịch tiết kiệm.',
      trap: 'Da Nang night market very worth to visit if you travel cheap.',
      whyTrap: 'Sau "worth" luôn là V-ing ("worth visiting") và đi du lịch tiết kiệm dùng "on a budget"!',
      ans: 'The night market is definitely worth visiting if you are travelling on a budget.',
      alt: 'You should check out the night market — the food is great and affordable.',
      chunks: ['The night market is', 'definitely worth visiting', 'if you are travelling', 'on a budget.'],
      keyChunk: 'It is definitely worth visiting on a budget.'
    },
    {
      id: 'rx16', track: 'life', tag: 'Sinh viên · Kể sở thích tự nhiên',
      sit: 'Ai đó hỏi cuối tuần bạn thường làm gì, bạn muốn nói mình hay tụ tập với bạn hoặc đi chụp ảnh.',
      trap: 'Weekend I very like go play with friend or go take photo.',
      whyTrap: 'Không nói "very like" hay "go play with friend" (chỉ dùng cho trẻ con!); hãy dùng "hang out with friends".',
      ans: 'On weekends, I usually hang out with friends or go out to take photos.',
      alt: 'I love hanging out at cafés or taking street photos on the weekend.',
      chunks: ['On weekends,', 'I usually hang out', 'with friends or', 'go out to take photos.'],
      keyChunk: 'On weekends, I usually hang out with friends.'
    }
  ];

  // ---- 3. Ngân hàng Nâng cấp câu A2 -> B1 (14 bài sửa ngữ pháp lủng củng & bẫy Việt-Anh)
  const B1_UPGRADES = [
    {
      id: 'u1', track: 'design', skill: 'Tránh bẫy Although...but',
      a2: 'Although the deadline was very tight, but our team finished the campaign on time.',
      goal: 'Sửa lỗi nối câu đối lập chuẩn B1',
      opts: [
        'Although the deadline was very tight, our team finished the campaign on time.',
        'Although the deadline was very tight, however our team finished on time.',
        'Although of the tight deadline, our team finished on time.'
      ],
      a: 0,
      why: 'Trong tiếng Anh, chỉ dùng MỘT từ nối đối lập trong cùng một câu ghép: đã có "Although" ở đầu thì KHÔNG thêm "but" hay "however".',
      formula: 'Although + S + V, S + V'
    },
    {
      id: 'u2', track: 'design', skill: 'Nối 3 câu cụt thành 1 câu mượt',
      a2: 'I designed a poster. It uses warm colours. It attracts young customers.',
      goal: 'Dùng mệnh đề quan hệ "which" để câu mượt kiểu IELTS 5.5',
      opts: [
        'I designed a poster which it uses warm colours and attracts young customers.',
        'I designed a poster using warm colours, which helps attract young customers.',
        'I designed a poster because warm colours attract young customers.'
      ],
      a: 1,
      why: 'Không lặp lại chủ ngữ "it" sau "which". Cấu trúc "using ..., which helps..." giúp gộp gọn ý và ăn điểm Grammatical Range.',
      formula: 'S + V + O, which + V...'
    },
    {
      id: 'u3', track: 'life', skill: 'Phân biệt Because vs Because of',
      a2: 'Our flight was delayed because heavy rain at the airport.',
      goal: 'Chọn đúng liên từ nguyên nhân theo danh từ phía sau',
      opts: [
        'Our flight was delayed because it heavy rain at the airport.',
        'Our flight was delayed because of the heavy rain at the airport.',
        'Our flight was delayed because the heavy rain, so we waited.'
      ],
      a: 1,
      why: '"Heavy rain" là cụm danh từ (không có động từ), nên phải dùng "because of" thay vì "because".',
      formula: 'Because of + Noun / V-ing'
    },
    {
      id: 'u4', track: 'design', skill: 'Danh từ không đếm được',
      a2: 'The client gave me many useful feedbacks and informations about the brand.',
      goal: 'Sửa lỗi thêm -s vào danh từ không đếm được',
      opts: [
        'The client gave me a lot of useful feedback and information about the brand.',
        'The client gave me many useful feedback and an information about the brand.',
        'The client gave me much useful feedbacks about the brand.'
      ],
      a: 0,
      why: '"Feedback", "information", "advice", "luggage" không đếm được nên KHÔNG thêm -s và KHÔNG đi với "many / a / an". Dùng "a lot of / some / much".',
      formula: 'a lot of / some + feedback / information'
    },
    {
      id: 'u5', track: 'life', skill: 'Quá khứ đơn sau didn’t',
      a2: 'I didn’t went to the beach yesterday because I was very tiring.',
      goal: 'Sửa 2 lỗi kinh điển: sau didn’t và tính từ đuôi -ed/-ing',
      opts: [
        'I didn’t go to the beach yesterday because I was very tiring.',
        'I didn’t went to the beach yesterday because I was very tired.',
        'I didn’t go to the beach yesterday because I was really tired.'
      ],
      a: 2,
      why: 'Sau "didn’t" động từ trở về nguyên mẫu ("go"). Cảm thấy mệt dùng đuôi -ed ("tired"), còn "tiring" nghĩa là thứ gì đó gây mệt mỏi.',
      formula: "didn't + V0 ... felt tired / bored / excited"
    },
    {
      id: 'u6', track: 'design', skill: 'Nối ý bằng However',
      a2: 'AI tools are very fast. But they sometimes miss subtle brand details.',
      goal: 'Nâng cấp câu mở đầu bằng "But" thành phong cách B1/IELTS',
      opts: [
        'AI tools are very fast. However, they sometimes miss subtle brand details.',
        'AI tools are very fast, however they sometimes miss subtle brand details.',
        'AI tools are very fast. However they sometimes miss subtle brand details.'
      ],
      a: 0,
      why: 'Khi dùng "However" để lật ý đầu câu mới, luôn có dấu chấm (hoặc chấm phẩy) phía trước và dấu phẩy ngay sau "However,".',
      formula: 'Sentence 1. However, Sentence 2.'
    },
    {
      id: 'u7', track: 'life', skill: 'Cấu trúc Be worth + V-ing',
      a2: 'This museum is very worth to visit when you go to Hanoi.',
      goal: 'Dùng đúng cấu trúc "worth" và trạng từ nhấn mạnh',
      opts: [
        'This museum is definitely worth visiting when you go to Hanoi.',
        'This museum is very worth visiting when you go to Hanoi.',
        'This museum is worth to visiting when you go to Hanoi.'
      ],
      a: 0,
      why: 'Sau "worth" luôn là V-ing ("worth visiting") và đi với "definitely / really / well worth", không dùng "very worth".',
      formula: 'be definitely / well worth + V-ing'
    },
    {
      id: 'u8', track: 'design', skill: 'Kết thúc email với Look forward to',
      a2: 'I look forward to hear your opinion and meet you on Friday.',
      goal: 'Sửa đúng dạng động từ sau "look forward to"',
      opts: [
        'I look forward to hear your opinion and meeting you on Friday.',
        'I look forward to hearing your opinion and meeting you on Friday.',
        'I am looking forward hear your opinion on Friday.'
      ],
      a: 1,
      why: 'Trong "look forward to", chữ "to" là giới từ nên tất cả động từ phía sau đều phải thêm -ing ("hearing", "meeting").',
      formula: 'look forward to + V-ing / Noun'
    },
    {
      id: 'u9', track: 'life', skill: 'Hiện tại hoàn thành với For / Since',
      a2: 'I live in this city since 2022 and I know many good coffee shops.',
      goal: 'Dùng đúng thì khi nói về việc kéo dài từ quá khứ tới hiện tại',
      opts: [
        'I lived in this city since 2022 and I know many good coffee shops.',
        'I have lived in this city since 2022, so I know many good coffee shops.',
        'I am living in this city since 2022, so I know many good coffee shops.'
      ],
      a: 1,
      why: 'Có "since 2022" (kéo dài tới hiện tại) phải dùng Hiện tại hoàn thành ("have lived"). Nối với "so" tạo câu nhân-quả mượt mà.',
      formula: 'S + have/has + V3 + since / for...'
    },
    {
      id: 'u10', track: 'design', skill: 'Mô tả số liệu IELTS Task 1',
      a2: 'Video views go up very high in March. Then they go down little bit in April.',
      goal: 'Nâng cấp từ vựng mô tả xu hướng sang chuẩn IELTS 5.0–5.5',
      opts: [
        'Video views rose sharply in March; however, they fell slightly in April.',
        'Video views were rose sharply in March, but they fell slightly in April.',
        'Video views rose sharp in March and fell slight in April.'
      ],
      a: 0,
      why: 'Dùng động từ quá khứ "rose / fell" + trạng từ đuôi -ly ("sharply / slightly") và không thêm "were" trước động từ chủ động "rose".',
      formula: 'rose sharply / fell slightly / remained stable'
    },
    {
      id: 'u11', track: 'life', skill: 'Điều kiện loại 1 (If... will)',
      a2: 'If I will have enough money next year, I travel to Japan.',
      goal: 'Sửa vị trí "will" trong câu điều kiện loại 1',
      opts: [
        'If I have enough money next year, I will travel to Japan.',
        'If I will have enough money next year, I will travel to Japan.',
        'If I had enough money next year, I will travel to Japan.'
      ],
      a: 0,
      why: 'Mệnh đề "If" ở điều kiện loại 1 luôn dùng Hiện tại đơn (KHÔNG đặt "will" ngay sau "if"), còn vế kết quả mới dùng "will + V0".',
      formula: 'If + S + V(hiện tại), S + will + V0'
    },
    {
      id: 'u12', track: 'design', skill: 'Chủ ngữ V-ing làm câu tự nhiên',
      a2: 'Use too many fonts makes a design looks messy.',
      goal: 'Dùng danh động từ (V-ing) làm chủ ngữ & cấu trúc make + O + V0',
      opts: [
        'Using too many fonts makes a design look messy.',
        'Using too many fonts make a design looks messy.',
        'To using too many fonts makes a design look messy.'
      ],
      a: 0,
      why: 'Động từ đứng đầu làm chủ ngữ phải thêm -ing ("Using ...") và đi với động từ số ít ("makes"). Sau "make + O" là động từ nguyên mẫu ("look").',
      formula: 'V-ing ... makes + O + V0 / Adj'
    },
    {
      id: 'u13', track: 'life', skill: 'So sánh hơn chuẩn xác',
      a2: 'Travelling by train is more cheaper and more comfortable than flying.',
      goal: 'Tránh lỗi lặp "more" với tính từ ngắn',
      opts: [
        'Travelling by train is cheaper and more comfortable than flying.',
        'Travelling by train is more cheap and comfortable than flying.',
        'Travelling by train is cheaper and comfortabler than flying.'
      ],
      a: 0,
      why: 'Tính từ ngắn ("cheap") thêm -er thành "cheaper" (KHÔNG dùng "more cheaper"). Tính từ dài ("comfortable") dùng "more comfortable".',
      formula: 'adj-er / more + long adj + than'
    },
    {
      id: 'u14', track: 'design', skill: 'Chỉ mục đích bằng "so that"',
      a2: 'We kept the button big. Because users can click it easily on mobile.',
      goal: 'Nối 2 câu bằng cấu trúc chỉ mục đích chuẩn B1',
      opts: [
        'We kept the button big so that users can click it easily on mobile.',
        'We kept the button big for users can click it easily on mobile.',
        'We kept the button big so that to click it easily on mobile.'
      ],
      a: 0,
      why: 'Để nối mục đích có chủ ngữ phía sau ("users can..."), dùng "so that + S + can/could + V0". Không dùng "for + S + can".',
      formula: 'S + V ... so that + S + can/could + V0'
    }
  ];

  // ---- 4. Hàm xây buổi Ghép từ vào câu thực tế (Context Builder gắn FSRS)
  const buildCtxSession = ({ S, deckList, tracks, cwTopic }) => {
    const persSets = tracks.map(id => TRACKS.find(t => t.id === id)?.setName).filter(Boolean);
    const pool = deckList.filter(c => !c.sent && c.ex && c.ex.toLowerCase().includes(c.en.toLowerCase()));
    const scored = pool.map(c => {
      const srs = S.srs[c.id];
      let score = Math.random() * 1.5;
      if (srs?.c?.lapses > 0) score -= 5; // ưu tiên từ từng quên
      if (srs && srs.due <= todayISO()) score -= 4; // ưu tiên từ tới hạn ôn
      if (persSets.includes(c.set)) score -= 3; // ưu tiên đúng ngành nghề/sở thích
      if (c.set === 'Từ nối & B1') score -= 2.5;
      if (c.set === cwTopic) score -= 2;
      if (srs) score -= 1; // ưu tiên từ đã gặp để luyện áp dụng vào câu
      return { c, score };
    }).sort((a, b) => a.score - b.score);

    const picked = scored.slice(0, 5).map(x => x.c);
    return picked.map((c, idx) => {
      const re = new RegExp(c.en.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      const blanked = c.ex.replace(re, '______');
      const distractors = pool
        .filter(x => x.id !== c.id && x.en.toLowerCase() !== c.en.toLowerCase() && (x.set === c.set || Math.abs(x.en.length - c.en.length) <= 6))
        .sort(() => Math.random() - 0.5)
        .slice(0, 3);
      while (distractors.length < 3) {
        const any = pool.find(x => x.id !== c.id && !distractors.includes(x));
        if (!any) break;
        distractors.push(any);
      }
      const opts = [c, ...distractors].sort(() => Math.random() - 0.5);
      // 3 câu đầu chọn từ điền ngữ cảnh, 2 câu cuối vừa điền vừa tự đặt câu ngắn (có thể bấm bỏ qua bước tự đặt)
      return {
        c,
        blanked,
        opts,
        askCompose: idx >= 3,
        picked: null,
        ok: null,
        userSent: '',
        sentCheck: null
      };
    });
  };

  // ---- 5. Tính toán mức độ sẵn sàng B1 & đếm ngược 90 ngày
  const computeReadiness = ({ S, skE, totalRooms, mAllCount, mOkCount, deckList }) => {
    const p = ensurePers(S.profile);
    const start = new Date(p.startDate + 'T00:00:00');
    const now = new Date(todayISO() + 'T00:00:00');
    const elapsed = Math.max(1, Math.floor((now - start) / 864e5) + 1);
    const dayNum = Math.min(p.targetDays, elapsed);
    const daysLeft = Math.max(0, p.targetDays - elapsed);

    const floorPct = Math.min(100, Math.round((totalRooms / 60) * 100));
    const learnedWords = deckList.filter(c => S.srs[c.id]).length;
    const vocabPct = Math.min(100, Math.round((learnedWords / 140) * 65 + Math.min(35, (p.stats.ctxDone || 0) * 7)));
    const gramEst = skE('gram');
    const gramAbilityPct = gramEst.n >= 3 ? Math.max(0, Math.min(100, Math.round(((gramEst.m + 1.5) / 2.2) * 70))) : 15;
    const gramPct = Math.min(100, Math.round(gramAbilityPct + Math.min(30, (p.stats.b1Done || 0) * 6 + mOkCount * 3)));
    const speakLogs = (S.log?.l || []).filter(x => x.k === 'speak' || x.k === 'talk').length;
    const pronAvg = (S.pron?.l || []).length ? (S.pron.l.slice(0, 10).reduce((a, b) => a + b, 0) / Math.min(10, S.pron.l.length)) : 0;
    const reflexPct = Math.min(100, Math.round(Math.min(50, (p.stats.reflexDone || 0) * 8) + Math.min(30, speakLogs * 6) + Math.min(20, pronAvg * 0.2)));

    const overall = Math.round(floorPct * 0.35 + vocabPct * 0.25 + gramPct * 0.2 + reflexPct * 0.2);
    const expectedPct = Math.min(100, Math.round((dayNum / p.targetDays) * 100));
    const delta = overall - expectedPct;
    const status = overall >= 85
      ? 'Sẵn sàng chạm mốc B1 / IELTS 5.0!'
      : delta >= 5
        ? 'Vượt nhịp mục tiêu ' + p.targetDays + ' ngày — giữ phong độ nhé!'
        : delta >= -10
          ? 'Đang đi đúng nhịp ' + p.targetDays + ' ngày.'
          : 'Hơi chậm nhịp một chút — app đã ưu tiên bài ngắn hiệu quả cao cho bạn.';

    return {
      dayNum,
      targetDays: p.targetDays,
      daysLeft,
      overall,
      status,
      pillars: [
        { label: 'Lộ trình 12 tầng', pct: floorPct, color: '#5468ff' },
        { label: 'Từ vựng dùng được', pct: vocabPct, color: '#3cc793' },
        { label: 'Ngữ pháp chuẩn B1', pct: gramPct, color: '#ffb300' },
        { label: 'Phản xạ nói', pct: reflexPct, color: '#ff6b4a' }
      ]
    };
  };

  // ---- 6. Bộ tạo Kế hoạch Hôm nay Tự động Thích ứng (Adaptive Daily Plan)
  const buildDailyPlan = ({ S, skE, mDueCount, revCount, cwIdx, csIdx, nextTaskKey, nextTaskTitle, nextTaskMins, WEEKS }) => {
    const p = ensurePers(S.profile);
    const today = S.days[todayISO()] || {};
    const budget = p.dailyMins || 20;
    const items = [];
    let usedMins = 0;

    const pushIfFit = item => {
      if (items.length >= 4) return;
      if (items.length >= 2 && usedMins + item.mins > budget + 4) return;
      items.push(item);
      usedMins += item.mins;
    };

    // 1. Ưu tiên khẩn cấp: Thẻ lỗi FSRS tới hạn
    if (mDueCount >= 2) {
      pushIfFit({
        icon: 'puzzle-piece',
        title: `Gỡ ${mDueCount} thẻ lỗi tới hạn hôm nay`,
        mins: Math.max(2, Math.min(5, Math.ceil(mDueCount / 2))),
        reason: '🧠 FSRS cảnh báo sắp quên lỗi cũ',
        action: 'mgo',
        done: !!today.mis
      });
    }

    // 2. Xoay vòng & ưu tiên đúng điểm yếu người dùng chọn + điểm yếu thực tế từ IRT
    const weakOrder = [...p.focusWeak];
    const gramM = skE('gram').m, vocabM = skE('vocab').m;
    if (gramM < vocabM - 0.25 && weakOrder.includes('grammar_b1')) {
      weakOrder.splice(weakOrder.indexOf('grammar_b1'), 1);
      weakOrder.unshift('grammar_b1');
    }
    const daySeed = new Date().getDate();

    const weakBuilders = {
      tenses: () => ({
        icon: 'alarm-clock',
        title: 'Luyện chia thì 4 phút: Bắt từ khoá & xoay trục thời gian',
        mins: 4,
        reason: '⏱️ Kèm sát điểm yếu: Chia thì chuẩn không cần tra bảng',
        action: 'tense',
        done: !!today.tense
      }),
      reflex: () => ({
        icon: 'high-voltage',
        title: 'Tập phản xạ 4 phút: Nghĩ bằng tiếng Anh',
        mins: 4,
        reason: '⚡ Kèm sát điểm yếu: Chống dịch từng chữ',
        action: 'reflex',
        done: !!today.reflex
      }),
      vocab_use: () => ({
        icon: 'puzzle-piece',
        title: revCount >= 5 ? `Ôn ${Math.min(12, revCount)} từ FSRS & ghép vào câu` : 'Ghép 5 từ đang học vào câu thực tế',
        mins: 4,
        reason: revCount >= 5 ? `🌱 ${revCount} hạt giống sắp quên cần tưới` : '🧩 Kèm sát điểm yếu: Nhớ từ & biết đặt câu',
        action: revCount >= 5 ? 'duego' : 'ctxdrill',
        done: !!(today.ctxdrill || (revCount >= 5 && today.cards))
      }),
      grammar_b1: () => ({
        icon: 'wrench',
        title: 'Nâng cấp 5 câu A2 → chuẩn B1 / IELTS',
        mins: 5,
        reason: '🔧 Kèm sát điểm yếu: Sửa ngữ pháp lủng củng',
        action: 'b1boost',
        done: !!today.b1boost
      }),
      listen_pron: () => ({
        icon: 'studio-microphone',
        title: 'Phòng thu 4 phút: Chỉnh âm cuối & nhịp nói',
        mins: 4,
        reason: '🎙️ Kèm sát điểm yếu: Nghe & phát âm rõ',
        action: 'voice',
        done: !!today.pron
      })
    };

    // Đưa 1–2 bài luyện điểm yếu chưa làm xong lên đầu (tự xoay nếu đã xong)
    const sortedWeak = weakOrder
      .map((id, i) => ({ id, item: weakBuilders[id]?.(), ord: (i + daySeed) % weakOrder.length }))
      .filter(x => x.item)
      .sort((a, b) => Number(a.item.done) - Number(b.item.done) || a.ord - b.ord);

    if (sortedWeak[0]) pushIfFit(sortedWeak[0].item);

    // 3. Việc cốt lõi của Tầng hiện tại để tiến lên 12 tầng
    if (nextTaskKey) {
      pushIfFit({
        icon: 'rocket',
        title: `Tầng ${cwIdx + 1}: ${nextTaskTitle}`,
        mins: nextTaskMins || 6,
        reason: `🏢 Đúng lộ trình 90 ngày (Tầng ${cwIdx + 1}/12)`,
        action: 'task',
        extra: `data-w="${cwIdx}" data-s="${csIdx}" data-k="${nextTaskKey}"`,
        done: false
      });
    }

    // 4. Thêm bài luyện điểm yếu thứ 2 nếu còn quỹ thời gian (15p/20p/30p)
    if (sortedWeak[1]) pushIfFit(sortedWeak[1].item);
    if (budget >= 25 && sortedWeak[2]) pushIfFit(sortedWeak[2].item);

    const doneCount = items.filter(x => x.done).length;
    return {
      budget,
      usedMins,
      doneCount,
      totalCount: items.length,
      items
    };
  };

  // ---- 7. Dynamic AI Persona Prompt (thay cho prompt cứng cũ)
  const buildPersonaPrompt = (S, abil) => {
    const p = ensurePers(S.profile);
    const trackNames = p.tracks.map(id => TRACKS.find(t => t.id === id)?.label || id).join(', ');
    const weakNames = p.focusWeak.map(id => WEAKS.find(w => w.id === id)?.label || id).join('; ');
    const goalName = GOALS.find(g => g.id === p.targetGoal)?.label || 'CEFR B1 / IELTS 5.0';
    return `The learner${p.name ? ' (' + p.name + ')' : ''} is a Vietnamese adult focusing on: ${trackNames}. Goal: ${goalName} in ${p.targetDays} days (${p.dailyMins} mins/day). Main weaknesses to coach carefully: ${weakNames}. Preferred accent: ${p.accent}. Estimated ability (logit scale, -1 is A2, 0.5 is B1, 1.5 is B2): vocabulary ${abil('vocab').toFixed(1)}, grammar ${abil('gram').toFixed(1)}, listening ${abil('listen').toFixed(1)}, reading ${abil('read').toFixed(1)}. Recent mistakes: ${(S.errs?.l || []).slice(0, 8).map(e => e.wrong + ' -> ' + e.right).join(' | ') || 'none yet'}.`;
  };

  const pickByTracks = (bank, tracks, count = 5) => {
    const pref = bank.filter(x => tracks.includes(x.track));
    const rest = bank.filter(x => !tracks.includes(x.track));
    const sh = a => [...a].sort(() => Math.random() - 0.5);
    return [...sh(pref), ...sh(rest)].slice(0, count);
  };

  // ---- 8. Bộ chọn giọng đọc nữ tự nhiên, phát âm hay nhất trên iOS / Android / Desktop
  const NOVELTY_RE = /\b(bahh|bells|boing|bubbles|cellos|good news|bad news|jester|organ|superstar|trinoids|whisper|wobble|zarvox|albert|fred|junior|ralph|kathy|eddy|flo|grandma|grandpa|reed|rocko|sandy|shelley|espeak)\b/i;
  const TOP_FEMALE_RE = /\b(serena|ava|zoe|samantha|martha|kate|karen|matilda|aria|jenny|sonia|libby|natasha|moira|allison|stephanie|google uk english female|google us english)\b/i;
  const FEMALE_RE = /\b(serena|martha|kate|stephanie|samantha|ava|zoe|allison|nicky|karen|matilda|moira|tessa|fiona|victoria|susan|veena|aria|jenny|sonia|libby|natasha|maisie|clara|emma|amy|joanna|salli|kimberly|kendra|ivy|michelle|ana|zira|hazel|heera|female|woman|siri.*(female|voice 1|voice 4))\b/i;
  const MALE_RE = /\b(daniel|arthur|oliver|malcolm|aaron|alex|bruce|gordon|lee|rishi|george|ryan|guy|thomas|james|david|mark|richard|christopher|eric|roger|steffan|william|brian|matthew|joey|justin|male|man|siri.*(male|voice 2|voice 3))\b/i;
  const HQ_RE = /\b(premium|enhanced|natural|neural|wavenet|siri|online)\b/i;

  const normLang = l => String(l || '').replace(/_/g, '-').toLowerCase();

  const scoreVoice = (v, accent = 'en-GB', gender = 'female') => {
    const name = String(v.name || '');
    const lang = normLang(v.lang);
    const want = normLang(accent);
    if (!lang.startsWith('en')) return -999;
    if (NOVELTY_RE.test(name)) return -200;

    let s = lang.startsWith(want) ? 60 : 20;
    if (/\bpremium\b/i.test(name)) s += 55;
    else if (/\b(neural|natural|wavenet)\b/i.test(name)) s += 52;
    else if (/\benhanced\b/i.test(name)) s += 46;
    else if (/\bsiri\b/i.test(name)) s += 40;
    else if (/google uk english female|google us english/i.test(name)) s += 40;

    if (/\bcompact\b/i.test(name)) s -= 8;
    if (v.localService === false && /google|microsoft/i.test(name)) s += 12;

    const isF = FEMALE_RE.test(name) && !/\bmale\b/i.test(name.replace(/female/gi, ''));
    const isM = !isF && MALE_RE.test(name);

    if (gender === 'female') {
      if (isF) s += 50;
      else if (isM) s -= 95;
      if (TOP_FEMALE_RE.test(name)) s += 32;
    } else if (gender === 'male') {
      if (isM) s += 50;
      else if (isF) s -= 95;
    } else {
      if (TOP_FEMALE_RE.test(name)) s += 16;
    }
    return s;
  };

  const rankVoices = (allVoices, accent = 'en-GB', gender = 'female') => {
    const en = (allVoices || []).filter(v => normLang(v.lang).startsWith('en') && !NOVELTY_RE.test(v.name || ''));
    return en
      .map(v => ({ v, s: scoreVoice(v, accent, gender) }))
      .sort((a, b) => b.s - a.s || a.v.name.localeCompare(b.v.name))
      .map(x => x.v);
  };

  const pickBestVoices = (allVoices, pers) => {
    const p = pers || { accent: 'en-GB', voiceGender: 'female', voiceName: '' };
    const ranked = rankVoices(allVoices, p.accent || 'en-GB', p.voiceGender || 'female');
    let primary = p.voiceName ? ranked.find(v => v.name === p.voiceName) : null;
    if (!primary) primary = ranked[0] || null;
    const secondary = ranked.find(v => v !== primary) || primary;
    const isHQ = primary ? (HQ_RE.test(primary.name) || TOP_FEMALE_RE.test(primary.name)) : false;
    return { primary, secondary, list: ranked.slice(0, 14), isHQ };
  };

  // ---- 9. Phòng luyện Chia Thì B1: Bản đồ 6 thì cốt lõi + 20 bài thực chiến + 24 động từ BQT
  const TENSE_GUIDE = [
    {
      id: 'pres_sim',
      name: '1. Hiện tại đơn (Present Simple)',
      color: '#ffd33d',
      when: 'Thói quen lặp đi lặp lại, lịch trình cố định, sự thật chung.',
      formula: 'I/You/We/They + V0  ·  He/She/It + V-s/es  ·  don’t / doesn’t + V0',
      signals: ['every day', 'usually', 'always', 'often', 'on Mondays'],
      ex: 'She usually checks the layout before she sends it to the client.',
      exvi: 'Cô ấy thường kiểm tra bố cục trước khi gửi cho khách hàng.',
      trap: 'Quên thêm -s/-es với He/She/It (❌ She work here → ✅ She works here) hoặc thêm -s sau doesn’t (❌ doesn’t works → ✅ doesn’t work).'
    },
    {
      id: 'pres_cont',
      name: '2. Hiện tại tiếp diễn (Present Continuous)',
      color: '#a3b2ff',
      when: 'Việc ĐANG diễn ra ngay lúc nói, hoặc tạm thời diễn ra trong tuần/tháng này.',
      formula: 'am / is / are + V-ing',
      signals: ['now', 'right now', 'at the moment', 'currently', 'this week'],
      ex: 'I am working on a new brand concept this week.',
      exvi: 'Tuần này mình đang làm một ý tưởng thương hiệu mới.',
      trap: 'Quên to be (❌ I working now → ✅ I am working now) hoặc dùng V-ing với động từ trạng thái như know, want, like (❌ I am knowing → ✅ I know).'
    },
    {
      id: 'past_sim',
      name: '3. Quá khứ đơn (Past Simple)',
      color: '#ff9478',
      when: 'Việc đã xảy ra và KẾT THÚC HẲN tại một mốc thời gian rõ ràng trong quá khứ.',
      formula: 'S + V2 / V-ed  ·  didn’t + V0  ·  Did + S + V0?',
      signals: ['yesterday', 'last week', 'last night', 'two days ago', 'in 2023'],
      ex: 'We finished the campaign yesterday and sent the final files.',
      exvi: 'Chúng tôi đã hoàn thành chiến dịch hôm qua và gửi file cuối cùng.',
      trap: 'Chia quá khứ 2 lần sau didn’t/Did (❌ didn’t went → ✅ didn’t go) hoặc dùng sai Hiện tại hoàn thành khi đã có mốc quá khứ rõ (❌ have visited last year → ✅ visited last year).'
    },
    {
      id: 'past_cont',
      name: '4. Quá khứ tiếp diễn (Past Continuous)',
      color: '#ffaad6',
      when: 'Việc ĐANG diễn ra tại một thời điểm quá khứ, thường có việc ngắn khác (Quá khứ đơn) xen vào.',
      formula: 'was / were + V-ing  (thường đi với: while ... was/were V-ing, ... V2)',
      signals: ['while', 'at 8 PM yesterday', 'when (xen vào)'],
      ex: 'I was editing the poster when the client called me.',
      exvi: 'Tôi đang chỉnh poster thì khách hàng gọi tới.',
      trap: 'Nhớ cặp đôi vàng: hành động dài đang xảy ra dùng was/were + V-ing, hành động ngắn bất ngờ cắt ngang dùng V2 (called).'
    },
    {
      id: 'pres_perf',
      name: '5. Hiện tại hoàn thành (Present Perfect)',
      color: '#6edcb2',
      when: 'Việc bắt đầu từ quá khứ và KÉO DÀI TỚI HIỆN TẠI, hoặc trải nghiệm / kết quả ảnh hưởng tới bây giờ (không nêu mốc cụ thể).',
      formula: 'have / has + V3 (P2)',
      signals: ['since + mốc', 'for + khoảng', 'already', 'yet', 'recently', 'ever / never'],
      ex: 'I have worked as a designer since 2022, and I have already visited Da Nang twice.',
      exvi: 'Mình đã làm thiết kế từ năm 2022 và đã đi Đà Nẵng hai lần rồi.',
      trap: 'Dùng Hiện tại đơn với since/for (❌ I live here since 2022 → ✅ I have lived here since 2022) hoặc nhầm since (+ mốc: since 2022) với for (+ khoảng: for 3 years).'
    },
    {
      id: 'future',
      name: '6. Tương lai (Will vs Be going to)',
      color: '#88d4ff',
      when: 'Will: quyết định ngay lúc nói, lời hứa, dự đoán. Be going to: kế hoạch ĐÃ ĐỊNH SẴN từ trước.',
      formula: 'will + V0  ·  am / is / are + going to + V0',
      signals: ['tomorrow', 'next week', 'soon', 'in the future', 'I think'],
      ex: 'I am going to visit Tokyo next month, and I will send you some photos.',
      exvi: 'Tháng sau mình dự định đi Tokyo, và mình sẽ gửi bạn vài tấm ảnh nhé.',
      trap: 'Quên to be trước going to (❌ I going to travel → ✅ I am going to travel) hoặc đặt will ngay sau If (❌ If it will rain → ✅ If it rains).'
    }
  ];

  const TENSE_DRILLS = [
    // Nhóm 1: Xoay trục thời gian trên CÙNG 1 động từ ("design" & "send") để tạo phản xạ tức thì
    {
      id: 'td1', mode: 'Xoay trục thời gian · design', signal: 'every week', verb: 'design',
      s: 'Minh ______ social media posters for a coffee brand every week.',
      full: 'Minh designs social media posters for a coffee brand every week.',
      opts: ['design', 'designs', 'designed', 'has designed'], a: 1,
      why: 'Từ khoá "every week" → Hiện tại đơn (thói quen). Chủ ngữ ngôi thứ 3 số ít "Minh" nên động từ phải thêm -s → "designs".'
    },
    {
      id: 'td2', mode: 'Xoay trục thời gian · design', signal: 'right now', verb: 'design',
      s: 'Please call back later — Minh ______ a poster right now.',
      full: 'Please call back later — Minh is designing a poster right now.',
      opts: ['designs', 'designed', 'is designing', 'designing'], a: 2,
      why: 'Từ khoá "right now" → Hiện tại tiếp diễn (đang xảy ra ngay lúc nói) → phải có to be + V-ing: "is designing".'
    },
    {
      id: 'td3', mode: 'Xoay trục thời gian · design', signal: 'yesterday', verb: 'design',
      s: 'Minh ______ two visual concepts for the summer campaign yesterday.',
      full: 'Minh designed two visual concepts for the summer campaign yesterday.',
      opts: ['designs', 'designed', 'has designed', 'was design'], a: 1,
      why: 'Có mốc quá khứ rõ ràng "yesterday" → Quá khứ đơn (đã xong hẳn) → "designed". Không dùng Hiện tại hoàn thành với "yesterday"!'
    },
    {
      id: 'td4', mode: 'Xoay trục thời gian · design', signal: 'since 2022', verb: 'design',
      s: 'Minh ______ advertising banners for local brands since 2022.',
      full: 'Minh has designed advertising banners for local brands since 2022.',
      opts: ['designed', 'designs', 'has designed', 'is designing'], a: 2,
      why: 'Từ khoá "since 2022" (kéo dài từ quá khứ tới hiện tại) → Hiện tại hoàn thành: "has designed".'
    },
    {
      id: 'td5', mode: 'Xoay trục thời gian · send', signal: 'already', verb: 'send',
      s: 'Good news! I ______ the revised files to the client already.',
      full: 'Good news! I have sent the revised files to the client already.',
      opts: ['send', 'have sent', 'was sending', 'am send'], a: 1,
      why: 'Từ khoá "already" nhấn mạnh kết quả tới hiện tại → Hiện tại hoàn thành: have + V3 ("have sent", bất quy tắc: send → sent → sent).'
    },
    {
      id: 'td6', mode: 'Xoay trục thời gian · send', signal: 'tomorrow morning', verb: 'send',
      s: 'I am tied up tonight, so I ______ you the draft tomorrow morning.',
      full: 'I am tied up tonight, so I will send you the draft tomorrow morning.',
      opts: ['send', 'sent', 'will send', 'have sent'], a: 2,
      why: 'Lời hứa / mốc tương lai "tomorrow morning" → Tương lai đơn: "will send" (sau will luôn là động từ nguyên mẫu).'
    },

    // Nhóm 2: Bắt từ khoá thời gian trong Đời sống & Du lịch
    {
      id: 'td7', mode: 'Bắt từ khoá · Du lịch', signal: 'last summer', verb: 'go',
      s: 'My friends and I ______ to Da Lat on a budget last summer.',
      full: 'My friends and I went to Da Lat on a budget last summer.',
      opts: ['go', 'went', 'have gone', 'were go'], a: 1,
      why: 'Mốc quá khứ rõ "last summer" → Quá khứ đơn của "go" là "went" (bất quy tắc: go → went → gone).'
    },
    {
      id: 'td8', mode: 'Bắt từ khoá · Phá bẫy didn’t', signal: 'last night', verb: 'go',
      s: 'I was exhausted last night, so I ______ out with my friends.',
      full: 'I was exhausted last night, so I did not go out with my friends.',
      opts: ['did not went', 'did not go', 'was not go', 'not went'], a: 1,
      why: 'Bẫy kinh điển! Sau "did not / didn’t" động từ PHẢI trở về nguyên mẫu → "did not go" (KHÔNG nói "didn’t went").'
    },
    {
      id: 'td9', mode: 'Bắt từ khoá · Quá khứ xen vào', signal: 'when it started', verb: 'walk',
      s: 'We ______ around the old town when it suddenly started to rain.',
      full: 'We were walking around the old town when it suddenly started to rain.',
      opts: ['walked', 'were walking', 'are walking', 'have walked'], a: 1,
      why: 'Hành động dài đang diễn ra trong quá khứ (đang đi dạo) bị hành động ngắn "started to rain" cắt ngang → Quá khứ tiếp diễn: "were walking".'
    },
    {
      id: 'td10', mode: 'Bắt từ khoá · Hiện tại hoàn thành', signal: 'for three years', verb: 'live',
      s: 'She ______ near the beach for three years, and she still loves it.',
      full: 'She has lived near the beach for three years, and she still loves it.',
      opts: ['lives', 'lived', 'has lived', 'is living'], a: 2,
      why: '"For three years" + "still loves it" (bắt đầu trong quá khứ và vẫn tiếp diễn tới nay) → Hiện tại hoàn thành: "has lived".'
    },
    {
      id: 'td11', mode: 'Bắt từ khoá · Hiện tại hoàn thành', signal: 'yet', verb: 'book',
      s: 'Have you ______ our hotel accommodation for the trip yet?',
      full: 'Have you booked our hotel accommodation for the trip yet?',
      opts: ['book', 'booked', 'booking', 'books'], a: 1,
      why: 'Câu hỏi với "Have you ... yet?" dùng Hiện tại hoàn thành: Have + S + V3 ("booked").'
    },
    {
      id: 'td12', mode: 'Bắt từ khoá · Tương lai kế hoạch', signal: 'next weekend', verb: 'visit',
      s: 'We already bought the tickets — we ______ Hoi An next weekend.',
      full: 'We already bought the tickets — we are going to visit Hoi An next weekend.',
      opts: ['going to visit', 'are going to visit', 'visited', 'have visited'], a: 1,
      why: 'Kế hoạch đã đặt sẵn vé → "be going to + V0". Đừng bao giờ quên động từ to be: "are going to visit"!'
    },

    // Nhóm 3: Phá bẫy chia thì trong IELTS & Công việc
    {
      id: 'td13', mode: 'Phá bẫy · Điều kiện loại 1', signal: 'If ... tomorrow', verb: 'rain',
      s: 'If it ______ tomorrow, we will move the photo shoot indoors.',
      full: 'If it rains tomorrow, we will move the photo shoot indoors.',
      opts: ['will rain', 'rains', 'rained', 'is rain'], a: 1,
      why: 'Bẫy siêu hay gặp! Trong mệnh đề "If" điều kiện loại 1 luôn chia Hiện tại đơn ("rains"), KHÔNG đặt "will" ngay sau "if".'
    },
    {
      id: 'td14', mode: 'Phá bẫy · IELTS Task 1 số liệu', signal: 'in March', verb: 'rise',
      s: 'According to the chart, video views ______ sharply in March.',
      full: 'According to the chart, video views rose sharply in March.',
      opts: ['rise', 'rose', 'were rose', 'have rise'], a: 1,
      why: 'Biểu đồ mốc quá khứ "in March" → Quá khứ đơn của "rise" là "rose" (chủ động, KHÔNG thêm "were" trước "rose").'
    },
    {
      id: 'td15', mode: 'Phá bẫy · Hiện tại đơn phủ định', signal: 'usually', verb: 'have',
      s: 'This small studio ______ usually have meetings on Friday afternoons.',
      full: 'This small studio does not usually have meetings on Friday afternoons.',
      opts: ['don’t', 'does not', 'isn’t', 'didn’t'], a: 1,
      why: 'Chủ ngữ số ít "This small studio" + "usually" (hiện tại đơn) + động từ thường "have" → dùng trợ động từ "does not".'
    },
    {
      id: 'td16', mode: 'Phá bẫy · Trải nghiệm với Ever', signal: 'ever', verb: 'try',
      s: 'Have you ever ______ that local specialty near the night market?',
      full: 'Have you ever tried that local specialty near the night market?',
      opts: ['try', 'tried', 'trying', 'did try'], a: 1,
      why: 'Hỏi về trải nghiệm trong đời ("Have you ever...?") → Hiện tại hoàn thành: Have + S + ever + V3 ("tried").'
    },
    {
      id: 'td17', mode: 'Phá bẫy · Quá khứ song song', signal: 'while', verb: 'prepare',
      s: 'While I ______ the presentation, my laptop suddenly ran out of battery.',
      full: 'While I was preparing the presentation, my laptop suddenly ran out of battery.',
      opts: ['prepared', 'was preparing', 'am preparing', 'have prepared'], a: 1,
      why: 'Sau "While" diễn tả hành động đang diễn ra trong quá khứ (bị hết pin cắt ngang) → Quá khứ tiếp diễn: "was preparing".'
    },
    {
      id: 'td18', mode: 'Phá bẫy · Động từ bất quy tắc', signal: 'two days ago', verb: 'make',
      s: 'Our team ______ a final decision on the colour palette two days ago.',
      full: 'Our team made a final decision on the colour palette two days ago.',
      opts: ['make', 'maked', 'made', 'has made'], a: 2,
      why: 'Có "two days ago" → Quá khứ đơn. "Make" là động từ bất quy tắc: make → made → made (KHÔNG có "maked"!).'
    },
    {
      id: 'td19', mode: 'Phá bẫy · Động từ trạng thái', signal: 'right now', verb: 'need',
      s: 'I ______ a quiet place to focus on this brief right now.',
      full: 'I need a quiet place to focus on this brief right now.',
      opts: ['am needing', 'need', 'needed', 'have need'], a: 1,
      why: 'Dù có "right now", nhưng "need / want / know / like" là động từ trạng thái (stative verbs) → chia Hiện tại đơn "need", không dùng "am needing".'
    },
    {
      id: 'td20', mode: 'Phá bẫy · Hiện tại hoàn thành gần đây', signal: 'recently', verb: 'improve',
      s: 'My English pronunciation ______ a lot recently because I practise every day.',
      full: 'My English pronunciation has improved a lot recently because I practise every day.',
      opts: ['improves', 'improved', 'has improved', 'is improve'], a: 2,
      why: 'Từ khoá "recently" (gần đây, kết quả rõ ở hiện tại) + chủ ngữ số ít "My English pronunciation" → Hiện tại hoàn thành: "has improved".'
    }
  ];

  const IRREGULAR_CORE = [
    ['go', 'went', 'gone', 'đi', 'We went to Da Lat last summer.'],
    ['make', 'made', 'made', 'làm, tạo ra', 'We made a quick decision yesterday.'],
    ['send', 'sent', 'sent', 'gửi đi', 'I have already sent the final file.'],
    ['write', 'wrote', 'written', 'viết', 'She wrote a clear project brief.'],
    ['see', 'saw', 'seen', 'nhìn thấy', 'Have you seen the new poster yet?'],
    ['take', 'took', 'taken', 'lấy, chụp, mất (thời gian)', 'It took two hours to finish the layout.'],
    ['give', 'gave', 'given', 'đưa, cho', 'The client gave us helpful feedback.'],
    ['get', 'got', 'got / gotten', 'nhận được, trở nên', 'Our post got double the views last week.'],
    ['have', 'had', 'had', 'có', 'We had a quick meeting at nine.'],
    ['do', 'did', 'done', 'làm', 'I have done three lessons today.'],
    ['say', 'said', 'said', 'nói', 'He said the colours looked fresh.'],
    ['speak', 'spoke', 'spoken', 'nói (ngôn ngữ)', 'She spoke very clearly in the interview.'],
    ['tell', 'told', 'told', 'kể, bảo', 'They told me about the deadline change.'],
    ['know', 'knew', 'known', 'biết', 'I have known my best friend since college.'],
    ['think', 'thought', 'thought', 'nghĩ', 'I thought the trip was worth visiting.'],
    ['buy', 'bought', 'bought', 'mua', 'We bought train tickets last night.'],
    ['come', 'came', 'come', 'đến', 'He came to the studio early.'],
    ['find', 'found', 'found', 'tìm thấy', 'I found a quiet café near the hotel.'],
    ['meet', 'met', 'met', 'gặp gỡ, kịp (hạn)', 'Our team met the deadline on Friday.'],
    ['leave', 'left', 'left', 'rời đi, để lại', 'I left my luggage at the front desk.'],
    ['choose', 'chose', 'chosen', 'chọn', 'They chose the brighter colour palette.'],
    ['rise', 'rose', 'risen', 'tăng lên (IELTS)', 'Online orders rose sharply in March.'],
    ['fall', 'fell', 'fallen', 'giảm xuống (IELTS)', 'Sales fell slightly in April.'],
    ['run', 'ran', 'run', 'chạy, hết sạch (pin)', 'My phone ran out of battery on the bus.']
  ];

  window.PERSONAL = {
    TRACKS,
    WEAKS,
    ACCENTS,
    RATES,
    GOALS,
    VOICE_GENDERS,
    PERSONAL_CARDS,
    REFLEX_BANK,
    B1_UPGRADES,
    TENSE_GUIDE,
    TENSE_DRILLS,
    IRREGULAR_CORE,
    ensurePers,
    computeReadiness,
    buildDailyPlan,
    buildCtxSession,
    buildPersonaPrompt,
    pickByTracks,
    rankVoices,
    pickBestVoices
  };
})();
