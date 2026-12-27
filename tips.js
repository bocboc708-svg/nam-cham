// Từ ghép vui: hình | từ | phiên âm | nghĩa | câu | nghĩa câu | mảnh 1 | mảnh 2 | chuyện để nhớ
const COMBO = `
star-apple|star apple|ˈstɑːr ˌæpl|trái vú sữa|Star apple is sweet and milky.|Vú sữa ngọt và có sữa.|star:star:ngôi sao|red-apple:apple:táo|Bổ ngang trái vú sữa, ruột hiện ra một ngôi sao. Trái “táo” có ngôi sao và đầy sữa, nên còn gọi là milk fruit.
dragon-fruit|dragon fruit|ˈdræɡən fruːt|thanh long|Dragon fruit is pink outside.|Thanh long có vỏ màu hồng.|dragon:dragon:rồng|grapes:fruit:trái cây|Con rồng đẻ ra trái cây, vỏ còn nguyên vảy hồng.
watermelon|watermelon|ˈwɔːtəmelən|dưa hấu|Watermelon is perfect for hot days.|Trời nóng ăn dưa hấu là tuyệt nhất.|droplet:water:nước|melon:melon:dưa|Trái dưa uống quá nhiều nước nên bụng căng tròn.
pineapple|pineapple|ˈpaɪnæpl|trái thơm, dứa|I like pineapple on pizza.|Tôi thích pizza có thơm.|evergreen-tree:pine:cây thông|red-apple:apple:táo|Trái táo đội tóc cây thông, chạm vào là đau tay.
eggplant|eggplant|ˈeɡplɑːnt|cà tím|Grilled eggplant is delicious.|Cà tím nướng ngon lắm.|egg:egg:trứng|potted-plant:plant:cây|Cây đẻ trứng, mà trứng màu tím. Người Anh thì gọi là aubergine.
butterfly|butterfly|ˈbʌtəflaɪ|con bướm|A butterfly landed on my laptop.|Một con bướm đậu lên laptop tôi.|butter:butter:bơ|airplane:fly:bay|Cục bơ mọc cánh bay khỏi bàn ăn sáng.
jellyfish|jellyfish|ˈdʒelifɪʃ|con sứa|Don't touch the jellyfish!|Đừng đụng vào con sứa!|custard:jelly:thạch|fish:fish:cá|Con cá làm bằng thạch, nhìn mềm mà chích đau.
starfish|starfish|ˈstɑːfɪʃ|sao biển|I found a starfish on the beach.|Tôi thấy một con sao biển trên bãi.|star:star:ngôi sao|fish:fish:cá|Ngôi sao rơi xuống biển, đi học bơi làm cá.
ladybird|ladybird|ˈleɪdibɜːd|con bọ rùa|A ladybird has black spots.|Bọ rùa có chấm đen.|woman:lady:quý cô|bird:bird:chim|Quý cô mặc đầm đỏ chấm bi, tưởng mình là chim.
seahorse|seahorse|ˈsiːhɔːs|cá ngựa|The seahorse swims slowly.|Cá ngựa bơi chậm.|water-wave:sea:biển|horse-face:horse:ngựa|Con ngựa đi biển, quên mang chân.
sunflower|sunflower|ˈsʌnflaʊə|hoa hướng dương|She painted a big sunflower.|Cô ấy vẽ một bông hướng dương to.|sun:sun:mặt trời|blossom:flower:hoa|Bông hoa mê mặt trời tới mức mọc ra mặt giống luôn.
rainbow|rainbow|ˈreɪnbəʊ|cầu vồng|Look, there's a rainbow!|Nhìn kìa, có cầu vồng!|cloud-with-rain:rain:mưa|bow-and-arrow:bow:cây cung|Mưa tạnh, trời giương cây cung bảy màu.
snowman|snowman|ˈsnəʊmæn|người tuyết|The kids made a snowman.|Tụi nhỏ làm người tuyết.|snowflake:snow:tuyết|man:man:đàn ông|Người đàn ông bằng tuyết, trời nắng là bốc hơi khỏi cuộc họp.
cupcake|cupcake|ˈkʌpkeɪk|bánh cốc nhỏ|I ate three cupcakes.|Tôi ăn ba cái bánh cupcake.|teacup-without-handle:cup:cái cốc|birthday-cake:cake:bánh kem|Bánh kem lười, chui vào cốc ngủ.
hotdog|hot dog|ˈhɒt dɒɡ|bánh mì xúc xích|Let's get a hot dog.|Đi mua hot dog đi.|fire:hot:nóng|dog-face:dog:chó|Con chó nóng quá nằm dài ra như cây xúc xích. Không có thịt chó đâu!
earring|earring|ˈɪərɪŋ|bông tai|I lost one earring.|Tôi làm mất một chiếc bông tai.|ear:ear:tai|ring:ring:nhẫn|Chiếc nhẫn đi lạc, đeo nhầm lên tai.
keyboard|keyboard|ˈkiːbɔːd|bàn phím|My keyboard is full of crumbs.|Bàn phím tôi đầy vụn bánh.|key:key:phím, chìa khoá|wood:board:tấm ván|Tấm ván gắn cả trăm cái key, gõ đúng là mở được deadline.
bookworm|bookworm|ˈbʊkwɜːm|mọt sách|My brother is a bookworm.|Em trai tôi là mọt sách.|books:book:sách|worm:worm:con sâu|Con sâu ăn sách thay cơm.
couchpotato|couch potato|ˈkaʊtʃ pəˌteɪtəʊ|người lười nằm xem TV|I was a couch potato all weekend.|Cả cuối tuần tôi nằm ườn xem TV.|couch-and-lamp:couch:ghế sofa|potato:potato:khoai tây|Củ khoai tây nằm trên sofa, không nhúc nhích, sắp mọc mầm.
nightowl|night owl|ˈnaɪt aʊl|cú đêm, người thức khuya|Designers are often night owls.|Dân thiết kế hay là cú đêm.|crescent-moon:night:đêm|owl:owl:con cú|Con cú mở file lúc hai giờ sáng.
brainstorm|brainstorm|ˈbreɪnstɔːm|động não tìm ý|Let's brainstorm some ideas.|Mình cùng động não tìm ý đi.|brain:brain:não|cloud-with-lightning-and-rain:storm:bão|Trong đầu có bão, ý tưởng bay tứ tung.
honeymoon|honeymoon|ˈhʌnimuːn|tuần trăng mật|They went to Bali for their honeymoon.|Họ đi Bali hưởng tuần trăng mật.|honey-pot:honey:mật ong|crescent-moon:moon:mặt trăng|Trăng rót đầy mật cho hai người mới cưới.
hedgehog|hedgehog|ˈhedʒhɒɡ|con nhím|The hedgehog is hiding.|Con nhím đang trốn.|herb:hedge:hàng rào cây|pig-face:hog:con heo|Con heo chui qua hàng rào, dính đầy gai.
firework|fireworks|ˈfaɪəwɜːks|pháo hoa|We watched the fireworks at midnight.|Nửa đêm chúng tôi xem pháo hoa.|fire:fire:lửa|briefcase:works:công việc|Lửa đi làm ca đêm, việc là nở hoa trên trời.
football|football boots|ˈfʊtbɔːl buːts|giày đá bóng|I need new football boots.|Tôi cần giày đá bóng mới.|soccer-ball:football:bóng đá|hiking-boot:boots:giày ống|Trái bóng đi giày, tự đá chính mình.
milkshake|milkshake|ˈmɪlkʃeɪk|sữa lắc|Can I have a banana milkshake?|Cho tôi một ly sữa lắc chuối.|glass-of-milk:milk:sữa|woman-dancing:shake:lắc|Ly sữa nghe nhạc, lắc tới khi sủi bọt.
toothpaste|toothpaste|ˈtuːθpeɪst|kem đánh răng|We need some toothpaste.|Nhà mình cần kem đánh răng.|tooth:tooth:răng|lotion-bottle:paste:dạng kem|Cái răng bôi kem dưỡng da trước khi đi ngủ.
moonlight|moonlight|ˈmuːnlaɪt|ánh trăng|We walked in the moonlight.|Chúng tôi đi dạo dưới ánh trăng.|full-moon:moon:mặt trăng|light-bulb:light:ánh sáng|Mặt trăng bật đèn ngủ cho cả thành phố.`;
DAILY.push(...COMBO.trim().split('\n').map(r => { const [icon, en, ipa, vi, ex, exvi, a, b, tip] = r.split('|'); return { id: 'combo/' + en.replace(/[^a-z]+/gi, '-'), set: 'Từ ghép vui', c: ['#ffd33d', '#a3b2ff', '#ffaad6', '#6edcb2'][en.length % 4], icon: { hotdog: 'hot-dog', couchpotato: 'couch-and-lamp', nightowl: 'owl', brainstorm: 'brain', honeymoon: 'honey-pot', keyboard: 'keyboard', bookworm: 'books', ladybird: 'lady-beetle', earring: 'ring', firework: 'fireworks', football: 'soccer-ball', milkshake: 'cup-with-straw', toothpaste: 'toothbrush', moonlight: 'full-moon', butterfly: 'butterfly' }[icon] || icon, en, ipa: '/' + ipa + '/', vi, ex, exvi, tip, parts: [a, b] }; }));
TOPICS.unshift({ n: 'Từ ghép vui', key: 'combo', icon: 'star-apple', c: '#ff9fd0' });

// Mẹo nhớ: từ | chuyện vui | hai mảnh ghép (nếu có)
const TIPS = {}; `
wake up|Đồng hồ quát “UP!”, mắt bật lên trước, người còn nằm.
get up|Wake up là mở mắt. Get up là lưng chịu rời giường. Hai việc cách nhau ba lần báo lại.
brush my teeth|Cây brush là cái chổi quét. Sáng nào răng cũng được quét nhà.
take a shower|Shower nghe hơi giống “sao ơ”: nước lạnh dội xuống, bạn kêu “Sao… ơ!”.
wash my face|Face là mặt. Facebook là “cuốn sách mặt”. Rửa face trước khi mở Facebook.
get dressed|Trong dressed có dress là cái đầm. Mặc xong mới được ra đường.
make coffee|Người Anh “làm” cà phê: make coffee, chứ không “cook coffee”.
have breakfast|Break là phá, fast là nhịn đói. Bữa sáng là lúc phá cơn nhịn đói cả đêm.|broken-chain:break:phá vỡ+hourglass-done:fast:nhịn ăn
make the bed|Không phải đóng cái giường. Chỉ là làm cho nó trông giống giường trở lại.
look in the mirror|Mirror nghe hơi giống “mia rờ”: Mia rờ tóc trước gương.
pack my bag|Back là lưng, pack là gói đồ. Gói đồ lên lưng thành backpack.
leave home|Leave là chiếc lá thiếu chữ f: lá rời cành, bạn rời nhà.
sleepy|Sleep thêm y là mặt người đang họp lúc hai giờ chiều.
eat out|Eat ở out: cái bụng đi ra ngoài, bếp được nghỉ.
menu|Menu đọc là “men-niu”: nhìn thực đơn mà níu ví lại.
order|Order vừa là gọi món vừa là ra lệnh. Khách đói thì gọi món nghe y như ra lệnh.
takeaway|Take là cầm, away là đi xa. Cầm ly cà phê đi xa.|palm-up-hand:take:cầm lấy+person-running:away:đi xa
spicy|Spicy có “sì” ở đầu: ăn cay là hít “sì… sì…”.
salty|Salt là muối. Thêm y là món canh lỡ tay hai lần.
sweet|Sweet nghe như tiếng huýt “suýt”: suýt nữa uống hết ly trà sữa.
sour|Sour nghe hơi giống “sao ơ”: cắn chanh, nhăn mặt “Sao… ơ, chua!”.
vegetables|Table là cái bàn. Rau xếp đầy bàn, thịt đi đâu mất.
less sugar|Less là ít. Ly trà sữa đi tập gym: less sugar, less ngọt.
thirsty|Thirsty giống Thursday. Thứ Năm chạy deadline, quên uống nước.
hungry|Hungry và angry chỉ khác vài chữ. Đói quá hoá giận, có hẳn từ hangry.
bill|Anh Bill luôn xuất hiện cuối bữa ăn và không ai muốn gặp.
delicious|“Đi-lít-sợt”: ngon tới mức đi mua thêm một lít sốt.
fry|French fries là khoai tây chiên. Fry là cho nhảy vào chảo dầu.
boil|Boil nghe như nước sôi kêu “boi… boi… boi”.
cut|Cut nghe như “cắt” nói nhanh. Từ này gần như có sẵn trong tiếng Việt.
peel|Bóc hành thì mắt cay, vừa peel vừa khóc “pi… pi… hu hu”.
cook rice|Rice là cơm, lice là chấy. Nhớ cong lưỡi, kẻo mời khách ăn chấy.
garlic|Garlic đọc “ga-lích”: con gà lích chích trong chảo tỏi phi.
stir|Stir gần giống star: khuấy canh vẽ thành ngôi sao.
wash the dishes|Dish là cái dĩa. Nghe cũng na ná: dish, dĩa.
recipe|Chữ p không câm, đọc “re-si-pi”: công thức có ba bước, re, si, pi.
fridge|Fridge nghe như tiếng tủ lạnh chạy “phờ-rít”.
run out of|Lọ nước mắm mọc chân chạy ra khỏi bếp. Vậy là hết nước mắm.
fresh|Fresh nghe như tiếng bẻ rau “phựt, rét”: rau tươi thì giòn.
sweep the floor|Sweep nghe như tiếng chổi quẹt “suýp, suýp”.
do the laundry|Laundry đọc “lon-đri”: đồ dơ chất đầy lon, phơi cho dry là khô.
take out the rubbish|Rubbish có rub là chà. Không chà nổi nữa thì đem đổ.
turn on the light|Turn là xoay. Ngày xưa đèn phải xoay nút, giờ vẫn gọi là turn on.
key|Key là chìa khoá, đọc “ki”: kì lạ, vừa để đây mà!
lock the door|Lock nghe như tiếng khoá “lóc” một cái.
living room|Living là đang sống. Phòng khách là nơi cả nhà còn sống, trừ người đã ngủ gật.|person-standing:living:đang sống+couch-and-lamp:room:căn phòng
open the window|Window có wind là gió. Mở window cho wind vào.|wind-face:wind:gió+eye:ow (mắt cổ xưa):con mắt
neighbour|Chữ gh im lặng, đúng kiểu hàng xóm lý tưởng.
fix|Fix nghe như xịt keo “phịt”: xịt một cái là hết hư.
water the plants|Water là nước, mà cũng là tưới. Rót water, cây uống water.
plug in|Plug nghe như “pặc” một cái: cắm điện vào ổ.
messy|Phòng của Messi mà messy: áo đấu vứt khắp nơi.
ride a motorbike|Ride cho thứ mình cưỡi lên, drive cho thứ mình ngồi vào trong.
traffic jam|Jam là mứt. Xe dính nhau trên đường như dính mứt.|vertical-traffic-light:traffic:xe cộ+honey-pot:jam:mứt
bus stop|Bus tới thì stop. Bạn chạy tới thì bus đi mất.|bus:bus:xe buýt+stop-sign:stop:dừng
book a car|Book là cuốn sách. Ngày xưa đặt chỗ là ghi tên vào sổ.
turn right|Right là bên phải và cũng là đúng. Rẽ phải là rẽ đúng.
go straight|Straight dài và nhiều chữ như con đường thẳng tít tắp.
get lost|Lost là mất. Mất đường về thì là đi lạc.
be late|Late và latte: ghé mua latte nên bị late.
parking space|Space là không gian, cũng là vũ trụ. Tìm chỗ đậu xe khó như tìm hành tinh mới.|p-button:parking:đậu xe+ringed-planet:space:khoảng trống
petrol station|Station là trạm. Xe máy vào trạm uống nước ngọt mùi xăng.|fuel-pump:petrol:xăng+station:station:trạm
helmet|Helmet có “hel” như help: cái nón cứu cái đầu.
traffic lights|Ba con mắt xanh, vàng, đỏ thay nhau nháy với bạn.
on foot|Đi trên đôi chân của mình: on foot, không tốn xăng.
sunny|Sun thêm y là trời nắng. Sunny cũng là tên gọi dễ thương cho người hay cười.
boiling hot|Boil là sôi. Nóng tới mức người bạn sắp sôi như ấm nước.
pour with rain|Pour là rót. Ông trời cầm ấm rót thẳng xuống đầu.
bring an umbrella|Umbrella dài như cây dù. Mang thì trời nắng, quên thì trời mưa.
cloudy|Cloud là mây, cũng là nơi bạn lưu file. Trời cloudy là nhiều file quá.
windy|Wind thêm y. Windows mở ra là windy.
storm|Storm có “tơm”: mái tôn kêu “tơm tơm” khi bão tới.
temperature|Đọc nhanh “tem-prờ-chờ”: dán tem lên trán rồi chờ xem mấy độ.
humid|Humid đọc “hiu-mịt”: trời hiu hiu mà mịt mù hơi nước.
freezing|Freezer là ngăn đá. Freezing là máy lạnh công ty chỉnh 18 độ.
weather forecast|Fore là phía trước, cast là quăng. Quăng lời đoán ra phía trước.|sun-behind-rain-cloud:weather:thời tiết+crystal-ball:forecast:dự báo
flood|Flood vần với blood là máu. Nước dâng tới gối, tim đập thình thịch.
go shopping|Shop đóng cửa thì bạn đi về. Ví đóng cửa thì bạn cũng về.
price|Price khác prize một chữ. Prize là giải thưởng, price là cái giá phải trả.
expensive|Ex là người cũ. Nuôi ex thì rất expensive.
on sale|Sale tới, lý trí đi. On sale là đang giảm giá.
try on|Try là thử, on là khoác lên người. Thử khoác lên là try on.
size|Size bạn nói mỗi ngày rồi: size S, size M, size “thôi khỏi mặc”.
fit|Fit là vừa khít. Nghe cũng na ná: fit, khít.
delivery|Shipper gọi đúng lúc bạn đang họp. Delivery là luôn đúng lúc sai.
parcel|Parcel đọc “pa-xồ”: ba xổ thùng hàng ra xem trước bạn.
return|Re là lại, turn là quay. Áo quay lại cửa hàng.|clockwise-vertical-arrows:re:lại lần nữa+right-arrow-curving-left:turn:quay
receipt|Chữ p im lặng vì xấu hổ khi thấy tổng tiền trên biên lai.
convenience store|Hai giờ sáng thèm mì, nơi duy nhất hiểu bạn là convenience store.
groceries|Grocery có “grow” ở đầu: rau quả grow lên rồi vào giỏ của bạn.
excited|Có chữ x như hai tay giơ cao ăn mừng.
nervous|Nerve là dây thần kinh. Nervous là dây nào cũng rung.
stressed|Đọc ngược stressed ra desserts: món tráng miệng. Căng thẳng thì ăn bánh.
exhausted|Exhaust là khói xả xe. Exhausted là người đã xả hết hơi.
relaxed|Lax nghe như “lắc”: nằm võng lắc lắc là relaxed.
confused|Con mèo “con” bị fused là chập mạch: con-fused, đầu bốc khói.
disappointed|Dis là không, appointed là đã hẹn. Hẹn rồi mà không tới, thất vọng ghê.
angry|Angry Birds là đàn chim giận. Nhìn lông mày là nhớ.
surprised|Sur-prise: đang ngủ bị bật đèn, cả phòng hét “Surprise!”.
bored|Bored nghe y như board là tấm bảng. Nhìn bảng trắng suốt buổi họp là chán.
proud|Proud có chữ o tròn như lồng ngực ưỡn ra.
embarrassed|Hai chữ r, hai chữ s: ngượng quá nói lắp “rr… ss…”.
grateful|Great và grateful là hàng xóm. Ai làm điều great thì mình grateful.
headache|Head là đầu, ache là đau. Khách nhắn “sửa nhẹ thôi” là có headache.|bust-in-silhouette:head:đầu+high-voltage:ache:cơn đau
have a fever|Fever đọc “phi-vờ”: nóng phi lên 39 độ, chứ không vờ.
catch a cold|Catch là chụp bắt. Bạn không muốn, nhưng cơn cảm ném tới và bạn bắt dính.
medicine|Medicine có “med” như medic là y tá trong game.
see a doctor|Người Anh chỉ cần “nhìn” bác sĩ là đi khám: see a doctor.
toothache|Tooth là răng, ache là đau. Kẹo ngọt hôm qua, toothache hôm nay.|tooth:tooth:răng+high-voltage:ache:cơn đau
feel sick|Sick là bệnh. Feel sick là bụng đang đòi trả lại bữa trưa.
work out|Work cho mồ hôi chảy out. Tập xong mới được khoe.
go for a run|Đi tìm một cuộc chạy. Thường tìm thấy quán chè trước.
hurt|Hurt nghe như tiếng “hớt!” khi đá ngón chân vào cạnh bàn.
take a break|KitKat bẻ cái “rắc” là break. Bẻ công việc ra, nghỉ một lát.
get enough sleep|Enough đọc “i-nắp”: ngủ đủ thì mí mắt mới mở nắp.
get better|Good, better, best. Đang bệnh thì lên một bậc là better.
run out of battery|Pin mọc chân chạy khỏi điện thoại, đúng lúc cần gọi xe.
charge|Charge là sạc, cũng là tính tiền. Cái nào cũng rút từ bạn.
text|Text là chữ. Gửi chữ cho ai đó là text người ta.
call back|Call rồi bật back lại như quả bóng.
password|Pass là qua cửa, word là từ. Từ để qua cửa.|passport-control:pass:cho qua+speech-balloon:word:từ
take a selfie|Self là bản thân. Selfie là tấm ảnh bản thân chụp bản thân 30 lần.
download|Down là xuống, load là tải. File rơi từ trên mây xuống máy.|down-arrow:down:xuống+package:load:kiện hàng
share|Share là chia. Chia sẻ meme thì dễ, chia trà sữa thì khó.
scroll|Scroll là cuộn giấy cổ. Ngày xưa vua cuộn giấy, giờ bạn cuộn TikTok.
turn off notifications|Off là tắt. Điện thoại im, não được sống.
slow connection|Video quay vòng vòng, con ốc sên đang mang dữ liệu tới.
update|Up là lên, date là ngày tháng. Đưa app lên ngày mới nhất.|up-arrow:up:lên+calendar:date:ngày
colleague|Colleague đọc “co-lích”, có “league” là liên minh. Đồng nghiệp là liên minh chống deadline.
have a meeting|Meet là gặp. Meeting là gặp nhau để hẹn buổi gặp sau.
work overtime|Over là vượt quá, time là giờ. Làm quá giờ, trăng lên đầu.|up-arrow:over:vượt quá+alarm-clock:time:thời gian
take a day off|Lấy một ngày và bấm nút off.
reply|Re là lại, giống “Re:” ở đầu email trả lời.
attach|Attach có “tách” như bấm kim: tách, file dính vào email.
agree|Agree có “gree” gần như green: đèn xanh, đồng ý.
come up with|Ý tưởng come lên, đội nước chui up như cá heo.
finish|Finish có fin như Finding Nemo: cá chạm vạch đích.
urgent|Khách nào cũng ghi URGENT, nên cả ngày là “ơ… gấp”.
print|Print nghe như máy in “prin, prin”, rồi kẹt giấy.
present|Present là món quà, là hiện tại, và là thuyết trình. Trình hay là tặng quà cho khách.
do a good job|Người Anh khen “Good job!” kèm ngón cái. Bạn vừa do a good job đó.
hang out|Hang là treo. Cả nhóm treo mình ngoài quán tới khuya.
close friend|Close là gần. Bạn thân là người ở gần tủ lạnh nhà bạn.
grandmother|Grand là to lớn, mother là mẹ. Mẹ cấp cao nhất trong nhà.|crown:grand:to lớn+woman:mother:mẹ
get married|Merry là vui, marry là cưới. Merry vì được marry.
birthday|Birth là sinh ra, day là ngày. Ngày bạn ra mắt thế giới.|baby:birth:ra đời+calendar:day:ngày
gift|File GIF nhảy múa, thêm t là quà tặng.
say goodbye|Ngày xưa là “God be with ye”, nói nhanh mãi thành goodbye.
miss|Miss là nhớ và cũng là lỡ. Lỡ chuyến xe về nên nhớ nhà.
joke|Joker là chú hề. Joke là câu đùa chú hề kể.
invite|Thiệp mời ghi “in”: mời bạn đi vào in.
look after|Look theo sau: em bé chạy trước, bạn nhìn theo phía sau.
pet|Pet là con vật bạn được vuốt. Vuốt cũng là pet.
break up|Break là vỡ. Trái tim vỡ, đồ trong nhà chia đôi.
save money|Save file thì bấm Ctrl+S. Save money thì đừng mở app mua hàng.
spend|Spend có “pen”: ký bút một cái, tiền bay.
pay by card|Cà thẻ kêu “bíp”, ví nhẹ mà lòng nặng.
cash|Cash và catch nghe gần giống: thấy tiền mặt là chụp ngay.
withdraw money|Draw là kéo ra, như kéo ngăn drawer. Rút tiền là kéo tiền ra.
change|Change là thay đổi. Tờ to đổi thành một nắm tiền lẻ.
rent|Rent nghe như “rên”: đầu tháng rên vì tiền nhà.
salary|Salt là muối. Chuyện kể lính La Mã được trả tiền để mua muối.
lend|Lend là đưa tay ra cho mượn. Thêm “er” là người hay bị quên trả.
pay back|Tiền đi rồi back lại như boomerang. Hiếm, nhưng có.
cheap|Cheap nghe như gà con kêu “chíp”: gà con thì rẻ.
afford|Muốn mua xe Ford mà không afford nổi.
watch a film|Watch là đồng hồ, cũng là xem. Xem phim mà cứ liếc đồng hồ.
listen to music|Listen có chữ t im lặng, vì nó đang bận nghe.
play games|Play thêm một ván cuối. Ván cuối thứ mười hai.
read a book|Read hiện tại đọc “rít”, quá khứ viết y vậy mà đọc “rét”.
take photos|Người Anh “lấy” ảnh: take photos. Lấy xong rồi mới chỉnh ba tiếng.
play the guitar|Hàng xóm biết bạn đang play the guitar. Hàng xóm không vui.
ticket|Ticket nghe như tiếng xé vé “tíc-kịt”.
sing karaoke|Karaoke là tiếng Nhật: dàn nhạc trống không, chờ bạn hét vào.
play football|Foot là chân, ball là bóng.|foot:foot:bàn chân+soccer-ball:ball:quả bóng
hobby|Hobby có “hốp bi”: hốp một cái, quên cả giờ ăn.
stay in|Stay ở in: ở trong nhà, trong mền, trong tủ lạnh.
free time|Free là miễn phí. Thời gian free là thứ quý nhất mà không mua được.
flight|Fly là bay, flight là chuyến bay. Trễ flight thì chỉ còn ví bay.
passport|Pass là đi qua, port là cảng. Giấy để đi qua cảng.|check-mark:pass:đi qua+anchor:port:cảng
suitcase|Suit là bộ vest, case là cái hộp. Hộp đựng vest, bên trong toàn mì gói.|man-in-tuxedo:suit:bộ vest+briefcase:case:cái hộp
check in|Check một cái rồi đi in: nhận phòng.
pick up my luggage|Lug là lôi kéo nặng nhọc. Luggage là thứ bạn phải lôi.
go to the beach|Kéo dài âm “iii” như bãi biển dài: beach. Đọc ngắn là thành từ chửi đó!
direction|Director là đạo diễn, chỉ hướng cho cả đoàn. Direction là hướng.
exchange money|Ex là người cũ, change là đổi. Đổi người cũ lấy tiền mới.
sunglasses|Sun là mặt trời, glasses là kính. Kính cho người sợ nắng và sợ quen.|sun:sun:mặt trời+glasses:glasses:mắt kính
book in advance|Advance là tiến lên trước. Đặt trước khi giá tiến lên trước bạn.
arrive|Arrive có “rive” như river: thuyền cập bờ sông là tới nơi.
go camping|Camp là cái trại. Đi ngủ lều để thấy giường nhà mình tuyệt cỡ nào.
abroad|Broad là rộng. A-broad là bước ra thế giới rộng.
increase|In là vào: tiền đổ in, đường đi lên. Increase là tăng.
decrease|De là đi xuống, như depress là buồn. Decrease là giảm.
reach a peak|Peak nghe như “pích”: leo tới đỉnh cắm cờ cái pích.
remain stable|Stable cũng là chuồng ngựa. Ngựa ở yên trong chuồng thì ổn định.
fluctuate|Sóng “lúc tuột, lúc lên”: fluctuate nghe hơi giống “lúc tuột”.
proportion|Trong proportion có portion là khẩu phần. Miếng pizza của bạn trong cả cái bánh.
double|Double cheese là hai lớp phô mai. Gấp đôi vui.
plunge|Plunge nghe như tiếng rơi xuống hồ: “pờ-lăng!”.
deadline|Dead là chết, line là vạch. Bước qua vạch là chết với khách.|skull:dead:chết+straight-ruler:line:đường vạch
feedback|Feed là cho ăn, back là trả lại. Bạn cho khách ăn layout, khách trả lại góp ý.|fork-and-knife:feed:cho ăn+right-arrow-curving-left:back:trở lại
client|Client đọc “cờ-lai-ần”: khách lai rai sửa thêm một lần, rồi một lần.
budget|Budget có “bớt” ở đầu: khách luôn nói “bớt giùm”.
draft|Draft beer là bia tươi chưa đóng chai. Draft là bản chưa đóng gói.
revise|Re là lại, vise như vision là nhìn. Nhìn lại rồi sửa.|clockwise-vertical-arrows:re:lại lần nữa+eyes:vise:nhìn
deliver|Deliver có “liver” là lá gan. Giao file lúc phút chót cần gan to.
approve|Khách “à… prúp”: đóng dấu cái prúp. Được duyệt!
shadow|Shadow đi theo bạn mọi nơi, trừ lúc tắt đèn.
background|Back là phía sau, ground là mặt đất. Phần đất phía sau.|back-arrow:back:phía sau+national-park:ground:mặt đất
foreground|Fore là phía trước. Đứng trước mặt, che hết background.|left-arrow:fore:phía trước+national-park:ground:mặt đất
blurry|Chưa đeo kính, thấy chữ blurry cũng blurry luôn.
contrast|Contra là chống lại. Đen chống trắng, chữ mới nổi.
reflection|Re là lại, flect là bẻ cong. Ánh sáng bị bẻ quay lại mắt bạn.
crop|Crop nghe như kéo cắt “crốp” một cái. Áo crop top cũng bị cắt ngắn.
layer|Con gà mái đẻ trứng cũng là layer. Mỗi trứng một lớp, nhớ đặt tên layer!`.trim().split('\n').forEach(r => { const [en, s, p] = r.split('|'); TIPS[en] = { s, p: p?.split('+') }; });
