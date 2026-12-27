// 12 bài nghe có hoạt cảnh. Mỗi dòng: người | câu | nghĩa | từ khoá | nghĩa từ | cảnh | cảnh sau khi làm bài (nếu cảnh đầu phải giấu đáp án)
// Cảnh: one A · to A B (A chạy tới B) · swap A B (A đổi thành B) · two A B · not A · shrink A · grow A · many A
const mk = (id, title, vi, cast, lines, qs, dict) => ({ id, title, vi, cast, qs, dict, lines: lines.trim().split('\n').map(r => { const [s, t, v, key, kvi, shot, after] = r.split('|'); return { s, t, vi: v, key, kvi, shot, after }; }) });
const Q = (q, a, opts) => opts ? { q, opts, a } : { q, a };
LISTEN.length = 0;
LISTEN.push(
mk('l1', 'Đổi deadline phút chót', 'Khách gọi cho designer về một tấm poster', ['ben', 'an'], `
A|Hi, it’s Mark from the marketing team.|Chào, tôi là Mark bên marketing.|marketing|tiếp thị|one megaphone
B|Hi Mark. How can I help?|Chào Mark. Tôi giúp gì được?|help|giúp đỡ|one telephone-receiver
A|We need the new poster by Thursday, not Friday.|Chúng tôi cần poster mới vào thứ Năm, không phải thứ Sáu.|poster|áp phích|to framed-picture calendar
B|OK. What size do you need?|Được. Anh cần cỡ nào?|size|kích cỡ|one straight-ruler
A|A2, please. And can you make the logo a little smaller?|A2 nhé. Và cho logo nhỏ lại một chút được không?|smaller|nhỏ hơn|shrink star
B|Sure. Do you want to keep the blue background?|Được chứ. Anh muốn giữ nền xanh không?|keep|giữ lại|one blue-square
A|No, let’s change it to yellow. It feels fresher.|Không, đổi sang vàng đi. Nhìn tươi hơn.|change|thay đổi|one artist-palette|swap blue-square yellow-square
B|Great. I’ll email you the first draft tomorrow morning.|Tuyệt. Sáng mai tôi gửi email bản nháp đầu tiên.|draft|bản nháp|one sunrise|to memo e-mail`,
  [Q('The poster is needed by ______.', ['thursday']), Q('Poster size: ______', ['a2']), Q('What colour will the background be?', 1, ['Blue', 'Yellow', 'White']), Q('What will the designer do tomorrow morning?', 2, ['Call Mark', 'Print the poster', 'Send the first draft'])], 'Can you make the logo a little smaller?'),
mk('l2', 'Đặt studio chụp sản phẩm', 'Điền thông tin khi nghe điện thoại, kiểu Part 1', ['clerk', 'an'], `
A|Good morning, Bright Room Studio.|Chào buổi sáng, studio Bright Room nghe.|Studio|phòng chụp|one camera-with-flash
B|Hello, I’d like to book a studio for a product shoot.|Chào anh, tôi muốn đặt studio chụp sản phẩm.|book|đặt chỗ|to lotion-bottle camera
A|Certainly. Which day would you like?|Vâng. Cô muốn ngày nào?|day|ngày|one calendar
B|The fourteenth of March, if possible.|Mười bốn tháng Ba, nếu được.|possible|có thể|one crossed-fingers
A|The morning is full, but we are free from one thirty.|Buổi sáng kín rồi, nhưng từ một giờ rưỡi thì trống.|full|kín chỗ|not sunrise
B|That’s fine. How much does it cost?|Vậy cũng được. Giá bao nhiêu?|cost|tốn, có giá|one money-bag
A|It’s forty-five dollars an hour, and the lights are included.|Bốn mươi lăm đô một giờ, đã gồm đèn.|included|đã bao gồm|two light-bulb camera
B|Good. Is there anywhere to park?|Tốt. Có chỗ đậu xe không?|park|đậu xe|one p-button
A|Yes, behind the building. It’s free for the first two hours.|Có, phía sau toà nhà. Hai giờ đầu miễn phí.|free|miễn phí|one stopwatch|to automobile office-building
B|Perfect. I’ll take it.|Tuyệt. Tôi đặt nhé.|Perfect|hoàn hảo|one check-mark-button`,
  [Q('Date: ______ March', ['14', '14th', 'fourteen', 'fourteenth', 'the fourteenth']), Q('Start time: ______ p.m.', ['1:30', '1.30', '130', '1 30', 'one thirty', '13:30', '1330']), Q('Price: $______ an hour', ['45', 'forty five', 'fortyfive', 'forty-five']), Q('Where is the car park?', 0, ['Behind the building', 'Next to the entrance', 'Under the studio'])], 'The first two hours are free.'),
mk('l3', 'Màu sắc trong quảng cáo', 'Một bài nói ngắn, kiểu Part 4', ['mai', 'mai'], `
A|Today I’m going to talk about how brands choose colour.|Hôm nay tôi nói về cách các nhãn hàng chọn màu.|brands|nhãn hàng|one artist-palette
A|Many people believe that each colour has one fixed meaning, but this is not true.|Nhiều người tin mỗi màu có một nghĩa cố định, nhưng không đúng.|fixed|cố định|one locked|not locked
A|White, for example, suggests weddings in some countries, while in others it is linked to funerals.|Màu trắng chẳng hạn, nơi này gợi đám cưới, nơi khác gắn với tang lễ.|weddings|đám cưới|one globe-showing-asia-australia|swap ring candle
A|So designers should begin with the audience, not with the colour.|Vậy nên bắt đầu từ người xem, đừng bắt đầu từ màu.|audience|người xem, khán giả|one bullseye|many bust-in-silhouette
A|My second point is contrast. A button that stands out from its background is easier to notice, whatever colour it is.|Ý thứ hai là độ tương phản. Nút nổi bật khỏi nền thì dễ thấy hơn, dù màu gì.|stands out|nổi bật|one eyes|grow radio-button
A|Finally, test your ideas. Show two versions to a small group, and ask which one they remember the next day.|Cuối cùng, hãy thử ý tưởng. Cho một nhóm nhỏ xem hai bản, hôm sau hỏi họ nhớ bản nào.|remember|nhớ|two framed-picture framed-picture|to framed-picture brain`,
  [Q('What does the speaker say about colour meanings?', 1, ['They are the same everywhere', 'They change between cultures', 'They are not important']), Q('Designers should begin with the ______.', ['audience']), Q('A button is easier to notice when it has good ______ with the background.', ['contrast']), Q('When should you ask people what they remember?', 1, ['Immediately', 'The next day', 'After a week'])], 'Designers should begin with the audience.'),
mk('l4', 'Ngày dọn nhà', 'Bạn hỏi thăm An sau khi dọn nhà', ['friend', 'an'], `
A|So, how was the move on Saturday?|Sao, thứ Bảy dọn nhà thế nào?|move|chuyển nhà|to delivery-truck house
B|Terrible! The truck came two hours late.|Kinh khủng! Xe tải tới trễ hai tiếng.|late|trễ|one delivery-truck|two delivery-truck alarm-clock
A|Oh no. Did it rain as well?|Trời. Có mưa luôn không?|rain|mưa|one cloud-with-rain
B|Yes, and all my boxes got wet.|Có, và mấy cái thùng của tôi ướt hết.|wet|ướt|two package droplet
A|Did you lose anything?|Bạn có mất gì không?|lose|làm mất|one magnifying-glass-tilted-left
B|No, but I broke my favourite lamp on the stairs.|Không, nhưng tôi làm vỡ cây đèn thích nhất trên cầu thang.|broke|làm vỡ|one ladder|not light-bulb
A|What did you do in the evening?|Tối đó bạn làm gì?|evening|buổi tối|one crescent-moon
B|My neighbour brought us some soup, and we ate on the floor.|Hàng xóm mang canh qua, tụi tôi ngồi ăn dưới sàn.|neighbour|hàng xóm|one door|to pot-of-food house
A|That sounds like a good start!|Nghe như khởi đầu đẹp đó!|start|khởi đầu|one party-popper`,
  [Q('The truck was ______ hours late.', ['two', '2']), Q('What was the weather like?', 2, ['Sunny', 'Windy', 'Rainy']), Q('What did she break?', 1, ['A box', 'A lamp', 'A cup']), Q('Who brought soup?', 0, ['Her neighbour', 'Her friend', 'Her brother'])], 'The truck came two hours late.'),
mk('l5', 'Thuê máy ảnh nào?', 'So sánh hai máy ảnh ở tiệm cho thuê', ['clerk', 'an'], `
A|Hello! Are you looking for a camera to rent?|Chào cô! Cô tìm máy ảnh để thuê hả?|rent|thuê|one camera
B|Yes, for a food shoot on Sunday.|Vâng, để chụp đồ ăn hôm Chủ nhật.|shoot|buổi chụp|to steaming-bowl camera
A|This small one is lighter and cheaper.|Cái nhỏ này nhẹ hơn và rẻ hơn.|lighter|nhẹ hơn|two camera feather
B|And the big one?|Còn cái lớn?|big|lớn|grow camera
A|It’s heavier, but the pictures are much sharper.|Nặng hơn, nhưng ảnh nét hơn nhiều.|sharper|sắc nét hơn|two camera sparkles
B|How much is it for one day?|Một ngày bao nhiêu?|one day|một ngày|one sun
A|Thirty dollars for the small one, and fifty for the big one.|Ba mươi đô cái nhỏ, năm mươi đô cái lớn.|dollars|đô la|two camera money-with-wings
B|Is the battery included?|Có kèm pin không?|battery|pin|one battery
A|Yes, you get two batteries, but the bag is extra.|Có, cô được hai pin, nhưng túi thì tính thêm.|extra|tính thêm|two battery handbag
B|I’ll take the big one, please. The photos must look delicious.|Cho tôi cái lớn. Ảnh phải trông thật ngon.|delicious|ngon|one framed-picture|to camera pot-of-food`,
  [Q('The shoot is on ______.', ['sunday']), Q('What is better about the big camera?', 0, ['The pictures are sharper', 'It is lighter', 'It is cheaper']), Q('The big camera costs $______ a day.', ['50', 'fifty']), Q('What costs extra?', 2, ['The battery', 'The lens', 'The bag'])], 'It is heavier, but the pictures are sharper.'),
mk('l6', 'Gọi điện đặt lịch khám', 'Điền phiếu hẹn khám, kiểu Part 1', ['doctor', 'an'], `
A|Good morning, City Clinic. How can I help?|Chào buổi sáng, phòng khám City. Tôi giúp gì được?|Clinic|phòng khám|one hospital
B|I’d like to make an appointment, please. My back hurts.|Tôi muốn đặt lịch hẹn. Tôi bị đau lưng.|appointment|lịch hẹn|two calendar high-voltage
A|I’m sorry to hear that. When did it start?|Rất tiếc. Cô bị từ khi nào?|start|bắt đầu|one hourglass-not-done
B|About a week ago, after I carried some heavy bags.|Khoảng một tuần trước, sau khi tôi xách đồ nặng.|heavy|nặng|one backpack|many backpack
A|The doctor can see you on Wednesday at ten fifteen.|Bác sĩ khám được cho cô thứ Tư lúc mười giờ mười lăm.|doctor|bác sĩ|two stethoscope alarm-clock
B|Do I have to bring anything?|Tôi có phải mang gì theo không?|bring|mang theo|one handbag
A|Yes, please bring your ID card. And you shouldn’t eat before the visit.|Có, cô mang thẻ căn cước. Và không nên ăn trước khi khám.|ID card|thẻ căn cước|one identification-card|two identification-card fork-and-knife
B|OK. Should I keep working until then?|Vâng. Từ giờ tới đó tôi có nên làm việc tiếp không?|working|làm việc|one laptop
A|You can, but stand up and walk every thirty minutes.|Được, nhưng cứ ba mươi phút thì đứng dậy đi lại.|walk|đi bộ|one stopwatch|to person-walking stopwatch`,
  [Q('What is the problem?', 1, ['Headache', 'Back pain', 'A cold']), Q('Appointment day: ______', ['wednesday']), Q('Time: ______', ['10:15', '10.15', '1015', '10 15', 'ten fifteen']), Q('She must bring her ______ card.', ['id', 'i.d', 'i.d.'])], 'You should not eat before the visit.'),
mk('l7', 'Tham quan văn phòng mới', 'Quản lý dẫn nhân viên mới đi một vòng, kiểu Part 2', ['mai', 'mai'], `
A|Welcome, everyone! We are standing at the reception desk.|Chào mọi người! Chúng ta đang đứng ở quầy lễ tân.|reception|quầy lễ tân|one bellhop-bell
A|On your left, you can see the meeting rooms. The team is using the big one now.|Bên trái là các phòng họp. Nhóm đang dùng phòng lớn.|meeting rooms|phòng họp|one door|many busts-in-silhouette
A|The kitchen is at the end of the hall. Coffee and fruit are free every day.|Bếp ở cuối hành lang. Cà phê và trái cây miễn phí mỗi ngày.|kitchen|nhà bếp|two hot-beverage red-apple
A|Please don’t eat at your desks, because we have a problem with ants.|Xin đừng ăn tại bàn làm việc, vì chỗ mình bị kiến.|ants|con kiến|one warning|many ant
A|The photo studio is upstairs, next to the garden.|Phòng chụp ở trên lầu, cạnh khu vườn.|upstairs|trên lầu|to camera up-arrow
A|This week, some workers are painting the walls, so the lift isn’t working.|Tuần này thợ đang sơn tường, nên thang máy không chạy.|painting|đang sơn|one paintbrush|not elevator
A|Your passwords are in the envelope that I’m giving you now.|Mật khẩu của các bạn ở trong phong bì tôi đang phát.|envelope|phong bì|to locked-with-key envelope
A|Any questions? Then let’s go and meet your teams!|Có câu hỏi nào không? Vậy đi gặp nhóm của các bạn nào!|teams|các nhóm|one waving-hand`,
  [Q('Where are the meeting rooms?', 0, ['On the left', 'On the right', 'Upstairs']), Q('Why can’t people eat at their desks?', 2, ['It smells', 'It is too small', 'There are ants']), Q('The studio is next to the ______.', ['garden']), Q('What isn’t working this week?', 1, ['The coffee machine', 'The lift', 'The lights'])], 'The kitchen is at the end of the hall.'),
mk('l8', 'Dời lịch họp', 'Gọi điện đổi giờ họp với khách', ['friend', 'an'], `
A|Hi An, I’m calling about our meeting tomorrow.|Chào An, tôi gọi về buổi họp ngày mai.|meeting|cuộc họp|two telephone-receiver calendar
B|Is everything all right?|Mọi thứ ổn chứ?|all right|ổn|one thinking-face
A|My flight is delayed, so I won’t be there in time.|Chuyến bay của tôi bị hoãn nên tôi không tới kịp.|delayed|bị hoãn|two airplane hourglass-not-done
B|No problem. Shall we move it to Friday?|Không sao. Mình dời sang thứ Sáu nhé?|move|dời|to calendar right-arrow
A|Friday is good. I’m going to be free after three.|Thứ Sáu được. Sau ba giờ tôi rảnh.|after|sau|one alarm-clock
B|Then let’s say half past three, online.|Vậy ba giờ rưỡi, họp online nhé.|online|trực tuyến|one laptop
A|Could we meet in person? I want to see the colours on paper.|Gặp trực tiếp được không? Tôi muốn xem màu trên giấy.|in person|trực tiếp|one handshake|to artist-palette page-facing-up
B|Of course. I’ll book the small meeting room.|Dĩ nhiên. Tôi sẽ đặt phòng họp nhỏ.|small|nhỏ|shrink door
A|Thank you! I’ll bring some cake to say sorry.|Cảm ơn! Tôi sẽ mang bánh tới để xin lỗi.|cake|bánh kem|one wrapped-gift|to shortcake door`,
  [Q('Why must they change the meeting?', 1, ['He is ill', 'His flight is delayed', 'The room is full']), Q('New day: ______', ['friday']), Q('New time: ______', ['3:30', '3.30', '330', '3 30', 'half past three', '15:30', 'three thirty']), Q('How will they meet?', 0, ['In person', 'Online', 'By phone'])], 'My flight is delayed.'),
mk('l9', 'Khách mời podcast', 'Phỏng vấn một hoạ sĩ minh hoạ', ['ben', 'mai'], `
A|Welcome to the show! How long have you been an illustrator?|Chào mừng tới chương trình! Chị làm hoạ sĩ minh hoạ bao lâu rồi?|illustrator|hoạ sĩ minh hoạ|two studio-microphone crayon
B|I’ve drawn for eight years, but I’ve only done it full time since 2023.|Tôi vẽ tám năm rồi, nhưng chỉ làm toàn thời gian từ 2023.|full time|toàn thời gian|one crayon
A|What did you do before that?|Trước đó chị làm gì?|before|trước đó|one left-arrow
B|I was a nurse. I drew small animals for the children.|Tôi là y tá. Tôi vẽ thú nhỏ cho mấy em bé.|nurse|y tá|one rabbit-face|two stethoscope rabbit-face
A|That’s lovely. Have you ever wanted to stop?|Dễ thương quá. Chị có bao giờ muốn bỏ không?|stop|dừng lại|one stop-sign
B|Yes, once. I lost all my files when my laptop fell into a river!|Có, một lần. Tôi mất hết file khi laptop rơi xuống sông!|fell|rơi, ngã|one disappointed-face|to laptop water-wave
A|Oh no! What have you learned from that?|Trời ơi! Chị học được gì từ chuyện đó?|learned|đã học được|one light-bulb
B|Always save your work in two places.|Luôn lưu bài ở hai nơi.|save|lưu|one floppy-disk|two floppy-disk cloud
A|Good advice. What are you working on now?|Lời khuyên hay. Giờ chị đang làm gì?|advice|lời khuyên|one speech-balloon
B|A picture book about a cat who has never seen the sea.|Một cuốn sách tranh về con mèo chưa từng thấy biển.|picture book|sách tranh|one open-book|to cat-face beach-with-umbrella`,
  [Q('She has drawn for ______ years.', ['8', 'eight']), Q('What was her job before?', 0, ['A nurse', 'A teacher', 'A vet']), Q('What happened to her laptop?', 1, ['It was stolen', 'It fell into a river', 'It got a virus']), Q('Her new book is about a ______.', ['cat'])], 'Always save your work in two places.'),
mk('l10', 'Hướng dẫn trước chuyến đảo', 'Hướng dẫn viên dặn dò cả đoàn, kiểu Part 2', ['local', 'local'], `
A|Good morning, everybody. Our boat leaves in twenty minutes.|Chào cả đoàn. Tàu mình rời bến sau hai mươi phút.|boat|tàu, thuyền|one ferry
A|If you feel sick on boats, take a tablet now, not later.|Ai say sóng thì uống thuốc ngay bây giờ, đừng để lát nữa.|tablet|viên thuốc|one nauseated-face|two nauseated-face pill
A|We will arrive at the island at about eleven.|Khoảng mười một giờ mình tới đảo.|island|hòn đảo|to ferry desert-island
A|If the sea is calm, we will swim with the fish before lunch.|Nếu biển lặng, mình bơi với cá trước bữa trưa.|calm|êm, lặng|one water-wave|two diving-mask tropical-fish
A|If it isn’t, we will visit the old lighthouse instead.|Nếu không, mình đi thăm ngọn hải đăng cũ.|instead|thay vào đó|one world-map|swap diving-mask flashlight
A|Lunch is grilled fish and rice. Please tell me if you are vegetarian.|Bữa trưa là cá nướng với cơm. Ai ăn chay thì nói tôi nhé.|vegetarian|người ăn chay|two cooked-rice leafy-green
A|You must wear a hat, and please don’t touch the coral.|Phải đội nón, và xin đừng chạm vào san hô.|coral|san hô|one raised-hand|not coral
A|The last boat back is at half past four. If you miss it, you’ll sleep on the beach!|Chuyến về cuối là bốn giờ rưỡi. Lỡ là ngủ ngoài bãi biển đó!|miss|lỡ, trễ|two ferry alarm-clock|to person-running ferry`,
  [Q('The boat leaves in ______ minutes.', ['20', 'twenty']), Q('What will they do if the sea is calm?', 2, ['Go fishing', 'Visit a lighthouse', 'Swim with the fish']), Q('What mustn’t they touch?', 0, ['The coral', 'The fish', 'The boat']), Q('Last boat back: ______', ['4:30', '4.30', '430', '4 30', 'half past four', '16:30', 'four thirty'])], 'If you miss it, you will sleep on the beach.'),
mk('l11', 'Báo cáo lượt xem', 'Trình bày kết quả một chiến dịch', ['mai', 'an'], `
A|Let’s look at the video campaign. How did it do?|Xem chiến dịch video nào. Kết quả ra sao?|campaign|chiến dịch|one video-camera
B|In the first week, views rose slowly to ten thousand.|Tuần đầu lượt xem tăng chậm lên mười nghìn.|slowly|chậm rãi|two snail chart-increasing
A|And after that?|Rồi sau đó?|after that|sau đó|one right-arrow
B|In week two they doubled, because a famous cook shared the video.|Tuần hai tăng gấp đôi, vì một đầu bếp nổi tiếng chia sẻ video.|shared|đã chia sẻ|one mobile-phone-with-arrow|to video-camera cooking
A|Nice! Did it stay that high?|Hay! Có giữ được mức đó không?|high|cao|one mountain
B|No. There was a sharp fall in week three, during the holiday.|Không. Tuần ba giảm mạnh, đúng dịp nghỉ lễ.|sharp fall|sự giảm mạnh|one chart-decreasing|two chart-decreasing palm-tree
A|What about the number of orders?|Còn số đơn hàng?|orders|đơn hàng|one shopping-cart
B|Orders remained stable, at around three hundred a week.|Đơn hàng giữ ổn định, khoảng ba trăm một tuần.|stable|ổn định|many package
A|So more views didn’t mean more sales.|Vậy nhiều lượt xem hơn không có nghĩa là bán được nhiều hơn.|sales|doanh số|one eyes|two eyes money-bag
B|Exactly. Next time, we need a clearer button to buy.|Đúng vậy. Lần sau cần nút mua rõ hơn.|clearer|rõ hơn|one magnifying-glass-tilted-left|grow shopping-cart`,
  [Q('Views in week one: ______', ['10,000', '10000', '10.000', '10 000', 'ten thousand']), Q('Why did views double in week two?', 1, ['It was a holiday', 'A cook shared the video', 'They paid for ads']), Q('In week three, views ______.', 2, ['doubled', 'stayed the same', 'fell sharply']), Q('Orders remained ______.', ['stable'])], 'There was a sharp fall in week three.'),
mk('l12', 'Ở nhà hay tới văn phòng?', 'Hai người tranh luận, kiểu Part 3', ['ben', 'mai'], `
A|I think we should all work from home. It saves so much time.|Tôi nghĩ mọi người nên làm ở nhà. Đỡ mất bao nhiêu thời gian.|saves|tiết kiệm|two house stopwatch
B|I see your point, but new people learn faster in the office.|Tôi hiểu ý anh, nhưng người mới học nhanh hơn ở văn phòng.|faster|nhanh hơn|one office-building|two office-building rocket
A|Why do you think so?|Sao chị nghĩ vậy?|think|nghĩ|one thinking-face
B|Because they can ask small questions without sending an email.|Vì họ hỏi được mấy câu nhỏ mà không cần gửi email.|questions|câu hỏi|one red-question-mark|not e-mail
A|That’s true. However, the office is noisy, and I can’t focus.|Đúng. Nhưng văn phòng ồn, tôi không tập trung được.|noisy|ồn ào|one loudspeaker
B|Although it’s noisy, I get my best ideas there.|Dù ồn, tôi có ý tưởng hay nhất ở đó.|ideas|ý tưởng|one light-bulb|many light-bulb
A|For example?|Ví dụ?|example|ví dụ|one backhand-index-pointing-right
B|Last month, I found a slogan while I was waiting for the microwave!|Tháng trước tôi nghĩ ra câu slogan lúc đang đợi lò vi sóng!|waiting|chờ đợi|one hourglass-not-done|to light-bulb steaming-bowl
A|Fine. How about three days at home and two in the office?|Thôi được. Ba ngày ở nhà, hai ngày ở văn phòng nhé?|How about|hay là|two house office-building
B|Deal. But not on Mondays, please!|Chốt. Nhưng đừng là thứ Hai nha!|Deal|chốt, thoả thuận|one handshake`,
  [Q('Why does the man like working from home?', 0, ['It saves time', 'It is cheaper', 'He has a big desk']), Q('Who learns faster in the office?', 2, ['Managers', 'Designers', 'New people']), Q('The man says the office is ______.', ['noisy']), Q('They agree on ______ days in the office.', ['2', 'two'])], 'Although it is noisy, I get my best ideas there.')
);
// ---- Vẽ cảnh chuyển động
const SHC = ['#ffd33d', '#a3b2ff', '#ff9478', '#6edcb2', '#ff9fd0', '#cfd6ff'];
const SHL = ['one', 'to', 'swap', 'two', 'not', 'shrink', 'grow', 'many'];
const okShot = s => { const p = String(s || '').trim().split(/\s+/); return SHL.includes(p[0]) && p.length >= (/^(to|swap|two)$/.test(p[0]) ? 3 : 2) && p.slice(1, 3).every(n => ICONS[n]); };
