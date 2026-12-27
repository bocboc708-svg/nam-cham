// Từ vựng hằng ngày. Mỗi dòng: hình | từ | phiên âm | nghĩa | câu ví dụ | nghĩa câu. Tiến độ lưu theo "chủ đề/từ", đừng đổi hai phần này.
const TOPICS = [
{ n: 'Buổi sáng', key: 'morning', icon: 'alarm-clock', c: '#ffd33d', w: `
alarm-clock|wake up|weɪk ʌp|thức giấc|I wake up at seven every day.|Ngày nào tôi cũng thức giấc lúc bảy giờ.
person-in-bed|get up|ɡet ʌp|ra khỏi giường|It is hard to get up on Monday.|Thứ Hai khó ra khỏi giường ghê.
toothbrush|brush my teeth|brʌʃ maɪ tiːθ|đánh răng|I brush my teeth before breakfast.|Tôi đánh răng trước bữa sáng.
shower|take a shower|teɪk ə ˈʃaʊə|tắm vòi sen|I take a shower after work.|Tôi tắm sau giờ làm.
soap|wash my face|wɒʃ maɪ feɪs|rửa mặt|I wash my face with cold water.|Tôi rửa mặt bằng nước lạnh.
t-shirt|get dressed|ɡet drest|mặc quần áo|Give me five minutes to get dressed.|Cho tôi năm phút để mặc đồ.
hot-beverage|make coffee|meɪk ˈkɒfi|pha cà phê|I make coffee for my sister.|Tôi pha cà phê cho chị tôi.
croissant|have breakfast|hæv ˈbrekfəst|ăn sáng|We have breakfast at home.|Chúng tôi ăn sáng ở nhà.
bed|make the bed|meɪk ðə bed|dọn giường|I always make the bed first.|Tôi luôn dọn giường trước tiên.
mirror|look in the mirror|lʊk ɪn ðə ˈmɪrə|soi gương|She looks in the mirror again.|Cô ấy lại soi gương.
backpack|pack my bag|pæk maɪ bæɡ|soạn đồ vào túi|I pack my bag the night before.|Tôi soạn túi từ tối hôm trước.
door|leave home|liːv həʊm|ra khỏi nhà|I leave home at eight thirty.|Tôi ra khỏi nhà lúc tám rưỡi.
yawning-face|sleepy|ˈsliːpi|buồn ngủ|I am still sleepy.|Tôi vẫn còn buồn ngủ.` },
{ n: 'Ăn uống', key: 'food', icon: 'steaming-bowl', c: '#ff9478', w: `
fork-and-knife-with-plate|eat out|iːt aʊt|đi ăn ngoài|Let's eat out tonight.|Tối nay đi ăn ngoài đi.
scroll|menu|ˈmenjuː|thực đơn|Can I see the menu, please?|Cho tôi xem thực đơn được không?
speech-balloon|order|ˈɔːdə|gọi món|Are you ready to order?|Bạn gọi món được chưa?
takeout-box|takeaway|ˈteɪkəweɪ|đồ mang về|I would like a takeaway coffee.|Cho tôi một ly cà phê mang về.
hot-pepper|spicy|ˈspaɪsi|cay|This soup is too spicy for me.|Món canh này cay quá với tôi.
salt|salty|ˈsɔːlti|mặn|The noodles are a bit salty.|Mì hơi mặn.
lollipop|sweet|swiːt|ngọt|I don't like sweet drinks.|Tôi không thích đồ uống ngọt.
lemon|sour|ˈsaʊə|chua|This mango is really sour.|Trái xoài này chua thật.
leafy-green|vegetables|ˈvedʒtəblz|rau củ|I try to eat more vegetables.|Tôi cố ăn nhiều rau hơn.
bubble-tea|less sugar|les ˈʃʊɡə|ít đường|Milk tea with less sugar, please.|Cho tôi trà sữa ít đường.
tumbler-glass|thirsty|ˈθɜːsti|khát|I am so thirsty after the gym.|Tập gym xong khát quá.
drooling-face|hungry|ˈhʌŋɡri|đói|Are you hungry yet?|Bạn đói chưa?
receipt|bill|bɪl|hoá đơn (ở quán)|Could we have the bill, please?|Cho chúng tôi xin hoá đơn.
face-savoring-food|delicious|dɪˈlɪʃəs|ngon|The fish was delicious.|Món cá ngon lắm.` },
{ n: 'Vào bếp', key: 'kitchen', icon: 'cooking', c: '#6edcb2', w: `
cooking|fry|fraɪ|chiên, rán|Fry the egg for two minutes.|Chiên trứng trong hai phút.
pot-of-food|boil|bɔɪl|luộc, đun sôi|Boil the water first.|Đun sôi nước trước đã.
kitchen-knife|cut|kʌt|cắt|Cut the meat into small pieces.|Cắt thịt thành miếng nhỏ.
onion|peel|piːl|gọt, bóc vỏ|Can you peel the onions?|Bạn bóc hành giúp nhé?
cooked-rice|cook rice|kʊk raɪs|nấu cơm|I cook rice every evening.|Tối nào tôi cũng nấu cơm.
garlic|garlic|ˈɡɑːlɪk|tỏi|Add a little garlic.|Cho thêm chút tỏi.
bowl-with-spoon|stir|stɜː|khuấy|Stir the soup slowly.|Khuấy canh từ từ thôi.
sponge|wash the dishes|wɒʃ ðə ˈdɪʃɪz|rửa chén|It is your turn to wash the dishes.|Tới lượt bạn rửa chén.
shallow-pan-of-food|recipe|ˈresəpi|công thức nấu ăn|This recipe is easy to follow.|Công thức này dễ làm theo.
butter|fridge|frɪdʒ|tủ lạnh|Put the butter in the fridge.|Cất bơ vào tủ lạnh.
canned-food|run out of|rʌn aʊt əv|hết (thứ gì)|We have run out of fish sauce.|Nhà mình hết nước mắm rồi.
tomato|fresh|freʃ|tươi|These tomatoes are very fresh.|Mấy trái cà chua này tươi lắm.` },
{ n: 'Nhà cửa', key: 'home', icon: 'house-with-garden', c: '#a3b2ff', w: `
broom|sweep the floor|swiːp ðə flɔː|quét nhà|I sweep the floor on Sundays.|Chủ nhật tôi quét nhà.
basket|do the laundry|duː ðə ˈlɔːndri|giặt đồ|I need to do the laundry.|Tôi phải giặt đồ.
wastebasket|take out the rubbish|teɪk aʊt ðə ˈrʌbɪʃ|đi đổ rác|Please take out the rubbish.|Bạn đi đổ rác giúp nhé.
light-bulb|turn on the light|tɜːn ɒn ðə laɪt|bật đèn|Can you turn on the light?|Bạn bật đèn giúp được không?
key|key|kiː|chìa khoá|I can't find my keys.|Tôi không tìm thấy chìa khoá.
locked|lock the door|lɒk ðə dɔː|khoá cửa|Did you lock the door?|Bạn khoá cửa chưa?
couch-and-lamp|living room|ˈlɪvɪŋ ruːm|phòng khách|The living room is quite small.|Phòng khách khá nhỏ.
window|open the window|ˈəʊpən ðə ˈwɪndəʊ|mở cửa sổ|Do you mind if I open the window?|Tôi mở cửa sổ được không?
houses|neighbour|ˈneɪbə|hàng xóm|My neighbour is very friendly.|Hàng xóm của tôi rất thân thiện.
wrench|fix|fɪks|sửa chữa|Someone has to fix the tap.|Phải có người sửa cái vòi nước.
potted-plant|water the plants|ˈwɔːtə ðə plɑːnts|tưới cây|I water the plants twice a week.|Tôi tưới cây hai lần một tuần.
electric-plug|plug in|plʌɡ ɪn|cắm điện|Where can I plug in my laptop?|Tôi cắm laptop ở đâu được?
spider-web|messy|ˈmesi|bừa bộn|Sorry, my room is messy.|Xin lỗi, phòng tôi bừa quá.` },
{ n: 'Đi lại', key: 'transport', icon: 'motor-scooter', c: '#ffd33d', w: `
motor-scooter|ride a motorbike|raɪd ə ˈməʊtəbaɪk|đi xe máy|I ride a motorbike to work.|Tôi đi xe máy đi làm.
oncoming-automobile|traffic jam|ˈtræfɪk dʒæm|kẹt xe|I got stuck in a traffic jam.|Tôi bị kẹt xe.
bus-stop|bus stop|bʌs stɒp|trạm xe buýt|The bus stop is near my office.|Trạm xe buýt gần công ty tôi.
oncoming-taxi|book a car|bʊk ə kɑː|đặt xe|Let me book a car.|Để tôi đặt xe.
up-right-arrow|turn right|tɜːn raɪt|rẽ phải|Turn right at the bank.|Tới ngân hàng thì rẽ phải.
up-arrow|go straight|ɡəʊ streɪt|đi thẳng|Go straight for 200 metres.|Đi thẳng 200 mét.
world-map|get lost|ɡet lɒst|đi lạc|I always get lost in this area.|Tới khu này là tôi hay lạc.
stopwatch|be late|bi leɪt|bị trễ|Sorry, I will be ten minutes late.|Xin lỗi, tôi sẽ trễ mười phút.
p-button|parking space|ˈpɑːkɪŋ speɪs|chỗ đậu xe|It is hard to find a parking space.|Khó tìm chỗ đậu xe lắm.
fuel-pump|petrol station|ˈpetrəl ˌsteɪʃn|trạm xăng|Is there a petrol station near here?|Gần đây có trạm xăng không?
rescue-workers-helmet|helmet|ˈhelmɪt|nón bảo hiểm|Don't forget your helmet.|Đừng quên nón bảo hiểm.
vertical-traffic-light|traffic lights|ˈtræfɪk laɪts|đèn giao thông|Stop at the traffic lights.|Dừng lại ở đèn giao thông.
person-walking|on foot|ɒn fʊt|đi bộ|It takes ten minutes on foot.|Đi bộ mất mười phút.` },
{ n: 'Thời tiết', key: 'weather', icon: 'sun-behind-rain-cloud', c: '#a3b2ff', w: `
sun|sunny|ˈsʌni|có nắng|It is sunny this morning.|Sáng nay trời nắng.
hot-face|boiling hot|ˈbɔɪlɪŋ hɒt|nóng như đổ lửa|It is boiling hot outside.|Ngoài trời nóng như đổ lửa.
cloud-with-rain|pour with rain|pɔː wɪð reɪn|mưa như trút|It is pouring with rain.|Trời đang mưa như trút.
umbrella-with-rain-drops|bring an umbrella|brɪŋ ən ʌmˈbrelə|mang theo dù|You should bring an umbrella.|Bạn nên mang theo dù.
cloud|cloudy|ˈklaʊdi|nhiều mây|It was cloudy all day.|Trời nhiều mây cả ngày.
wind-face|windy|ˈwɪndi|có gió|It gets windy in the evening.|Buổi tối trời nổi gió.
cloud-with-lightning-and-rain|storm|stɔːm|cơn bão|The storm is coming tonight.|Tối nay bão vào.
thermometer|temperature|ˈtemprətʃə|nhiệt độ|The temperature is 35 degrees.|Nhiệt độ là 35 độ.
sweat-droplets|humid|ˈhjuːmɪd|ẩm, oi bức|Saigon is hot and humid.|Sài Gòn nóng và ẩm.
cold-face|freezing|ˈfriːzɪŋ|lạnh cóng|The office is freezing today.|Hôm nay văn phòng lạnh cóng.
television|weather forecast|ˈweðə ˌfɔːkɑːst|dự báo thời tiết|I checked the weather forecast.|Tôi xem dự báo thời tiết rồi.
water-wave|flood|flʌd|ngập lụt|My street often floods.|Đường nhà tôi hay ngập.` },
{ n: 'Mua sắm', key: 'shopping', icon: 'shopping-bags', c: '#ffaad6', w: `
shopping-bags|go shopping|ɡəʊ ˈʃɒpɪŋ|đi mua sắm|We went shopping last weekend.|Cuối tuần rồi tụi tôi đi mua sắm.
label|price|praɪs|giá|What is the price of this bag?|Cái túi này giá bao nhiêu?
money-with-wings|expensive|ɪkˈspensɪv|mắc, đắt|It is too expensive for me.|Mắc quá với tôi.
party-popper|on sale|ɒn seɪl|đang giảm giá|These shoes are on sale.|Đôi giày này đang giảm giá.
dress|try on|traɪ ɒn|mặc thử|Can I try on this dress?|Tôi mặc thử cái đầm này được không?
straight-ruler|size|saɪz|cỡ|Do you have a bigger size?|Có cỡ lớn hơn không?
jeans|fit|fɪt|vừa vặn|These jeans don't fit me.|Quần jean này không vừa tôi.
delivery-truck|delivery|dɪˈlɪvəri|giao hàng|Is delivery free?|Giao hàng miễn phí không?
package|parcel|ˈpɑːsl|bưu kiện|My parcel arrived this morning.|Bưu kiện của tôi tới sáng nay.
right-arrow-curving-left|return|rɪˈtɜːn|trả lại hàng|I would like to return this shirt.|Tôi muốn trả lại cái áo này.
receipt|receipt|rɪˈsiːt|biên lai|Do you have the receipt?|Bạn có biên lai không?
convenience-store|convenience store|kənˈviːniəns stɔː|cửa hàng tiện lợi|The convenience store is open all night.|Cửa hàng tiện lợi mở suốt đêm.
shopping-cart|groceries|ˈɡrəʊsəriz|đồ ăn, đồ dùng đi chợ|I buy groceries on Saturdays.|Thứ Bảy tôi đi mua đồ ăn.` },
{ n: 'Cảm xúc', key: 'feelings', icon: 'smiling-face-with-hearts', c: '#ff9478', w: `
star-struck|excited|ɪkˈsaɪtɪd|háo hức|I am excited about the trip.|Tôi háo hức về chuyến đi.
anxious-face-with-sweat|nervous|ˈnɜːvəs|hồi hộp, lo|I feel nervous before meetings.|Trước khi họp tôi hay hồi hộp.
exploding-head|stressed|strest|căng thẳng|She is stressed about work.|Cô ấy căng thẳng vì công việc.
tired-face|exhausted|ɪɡˈzɔːstɪd|kiệt sức|I was exhausted after the shoot.|Chụp xong tôi kiệt sức.
relieved-face|relaxed|rɪˈlækst|thư giãn|I feel relaxed by the sea.|Ở gần biển tôi thấy thư giãn.
confused-face|confused|kənˈfjuːzd|bối rối, khó hiểu|I am confused by this email.|Tôi đọc email này không hiểu.
disappointed-face|disappointed|ˌdɪsəˈpɔɪntɪd|thất vọng|He was disappointed with the result.|Anh ấy thất vọng với kết quả.
pouting-face|angry|ˈæŋɡri|tức giận|Please don't be angry with me.|Đừng giận tôi mà.
astonished-face|surprised|səˈpraɪzd|ngạc nhiên|I was surprised by the price.|Tôi ngạc nhiên vì cái giá đó.
neutral-face|bored|bɔːd|chán|The kids are bored at home.|Tụi nhỏ ở nhà chán.
trophy|proud|praʊd|tự hào|I am proud of my team.|Tôi tự hào về nhóm của mình.
flushed-face|embarrassed|ɪmˈbærəst|ngượng|I was so embarrassed yesterday.|Hôm qua tôi ngượng quá trời.
folded-hands|grateful|ˈɡreɪtfl|biết ơn|I am grateful for your help.|Tôi biết ơn vì bạn đã giúp.` },
{ n: 'Sức khoẻ', key: 'health', icon: 'stethoscope', c: '#6edcb2', w: `
face-with-head-bandage|headache|ˈhedeɪk|đau đầu|I have a bad headache.|Tôi đau đầu quá.
face-with-thermometer|have a fever|hæv ə ˈfiːvə|bị sốt|My son has a fever.|Con trai tôi bị sốt.
sneezing-face|catch a cold|kætʃ ə kəʊld|bị cảm|I caught a cold last week.|Tuần rồi tôi bị cảm.
pill|medicine|ˈmedsn|thuốc|Take this medicine after meals.|Uống thuốc này sau bữa ăn.
stethoscope|see a doctor|siː ə ˈdɒktə|đi khám bác sĩ|You should see a doctor.|Bạn nên đi khám.
tooth|toothache|ˈtuːθeɪk|đau răng|I have had a toothache since Monday.|Tôi đau răng từ thứ Hai.
nauseated-face|feel sick|fiːl sɪk|buồn nôn, khó chịu|I feel sick after that meal.|Ăn bữa đó xong tôi thấy buồn nôn.
flexed-biceps|work out|wɜːk aʊt|tập thể dục|I work out three times a week.|Tôi tập ba lần một tuần.
person-running|go for a run|ɡəʊ fə r ə rʌn|chạy bộ|Let's go for a run tomorrow.|Mai chạy bộ đi.
adhesive-bandage|hurt|hɜːt|đau, bị đau|My back hurts after work.|Đi làm về là tôi đau lưng.
person-in-lotus-position|take a break|teɪk ə breɪk|nghỉ một lát|You need to take a break.|Bạn cần nghỉ một lát.
sleeping-face|get enough sleep|ɡet ɪˈnʌf sliːp|ngủ đủ giấc|I never get enough sleep.|Tôi chẳng bao giờ ngủ đủ.
hourglass-done|get better|ɡet ˈbetə|khoẻ lên, đỡ hơn|I hope you get better soon.|Mong bạn mau khoẻ.` },
{ n: 'Điện thoại và mạng', key: 'phone', icon: 'mobile-phone', c: '#a3b2ff', w: `
low-battery|run out of battery|rʌn aʊt əv ˈbætəri|hết pin|My phone has run out of battery.|Điện thoại tôi hết pin rồi.
electric-plug|charge|tʃɑːdʒ|sạc|I need to charge my phone.|Tôi cần sạc điện thoại.
mobile-phone-with-arrow|text|tekst|nhắn tin|Text me when you get home.|Về tới nhà nhắn tôi nhé.
telephone-receiver|call back|kɔːl bæk|gọi lại|Can I call you back later?|Lát tôi gọi lại được không?
locked-with-key|password|ˈpɑːswɜːd|mật khẩu|What is the Wi-Fi password?|Mật khẩu Wi-Fi là gì?
selfie|take a selfie|teɪk ə ˈselfi|chụp selfie|Let's take a selfie together.|Chụp chung tấm selfie đi.
down-arrow|download|ˌdaʊnˈləʊd|tải xuống|Download the file from this link.|Tải file từ link này.
right-arrow|share|ʃeə|chia sẻ|She shared the photo with me.|Cô ấy chia sẻ tấm ảnh với tôi.
eyes|scroll|skrəʊl|lướt (màn hình)|I scroll on my phone before bed.|Tôi lướt điện thoại trước khi ngủ.
bell-with-slash|turn off notifications|tɜːn ɒf ˌnəʊtɪfɪˈkeɪʃnz|tắt thông báo|Turn off notifications and focus.|Tắt thông báo rồi tập trung đi.
snail|slow connection|sləʊ kəˈnekʃn|mạng chậm|I have a slow connection today.|Hôm nay mạng tôi chậm.
clockwise-vertical-arrows|update|ˌʌpˈdeɪt|cập nhật|Update the app first.|Cập nhật app trước đã.` },
{ n: 'Ở công ty', key: 'office', icon: 'laptop', c: '#ffd33d', w: `
busts-in-silhouette|colleague|ˈkɒliːɡ|đồng nghiệp|My colleague sits next to me.|Đồng nghiệp ngồi cạnh tôi.
calendar|have a meeting|hæv ə ˈmiːtɪŋ|có cuộc họp|We have a meeting at two.|Hai giờ mình có cuộc họp.
crescent-moon|work overtime|wɜːk ˈəʊvətaɪm|làm thêm giờ|I worked overtime last night.|Tối qua tôi làm thêm giờ.
palm-tree|take a day off|teɪk ə deɪ ɒf|xin nghỉ một ngày|Can I take a day off on Friday?|Thứ Sáu tôi xin nghỉ được không?
e-mail|reply|rɪˈplaɪ|trả lời|I will reply this afternoon.|Chiều nay tôi trả lời.
linked-paperclips|attach|əˈtætʃ|đính kèm|I have attached the file.|Tôi đã đính kèm file.
handshake|agree|əˈɡriː|đồng ý|I agree with your idea.|Tôi đồng ý với ý của bạn.
light-bulb|come up with|kʌm ʌp wɪð|nghĩ ra|We need to come up with an idea.|Mình cần nghĩ ra một ý tưởng.
check-mark-button|finish|ˈfɪnɪʃ|làm xong|I will finish it by noon.|Trưa là tôi làm xong.
fire|urgent|ˈɜːdʒənt|gấp|Is this task urgent?|Việc này gấp không?
printer|print|prɪnt|in|Can you print two copies?|Bạn in hai bản được không?
teacher|present|prɪˈzent|thuyết trình|She will present the concept.|Cô ấy sẽ thuyết trình concept.
hundred-points|do a good job|duː ə ɡʊd dʒɒb|làm tốt|You did a good job today.|Hôm nay bạn làm tốt lắm.` },
{ n: 'Bạn bè, gia đình', key: 'people', icon: 'people-hugging', c: '#ffaad6', w: `
clinking-beer-mugs|hang out|hæŋ aʊt|đi chơi cùng nhau|Do you want to hang out tonight?|Tối nay đi chơi không?
people-hugging|close friend|kləʊs frend|bạn thân|He is a close friend of mine.|Anh ấy là bạn thân của tôi.
old-woman|grandmother|ˈɡrænmʌðə|bà|My grandmother lives in Hue.|Bà tôi sống ở Huế.
ring|get married|ɡet ˈmærid|kết hôn|They got married in May.|Họ cưới hồi tháng Năm.
birthday-cake|birthday|ˈbɜːθdeɪ|sinh nhật|When is your birthday?|Sinh nhật bạn khi nào?
wrapped-gift|gift|ɡɪft|món quà|I bought a gift for my mum.|Tôi mua một món quà cho mẹ.
waving-hand|say goodbye|seɪ ɡʊdˈbaɪ|chào tạm biệt|I forgot to say goodbye.|Tôi quên chào tạm biệt.
love-letter|miss|mɪs|nhớ (ai đó)|I miss my family.|Tôi nhớ gia đình.
rolling-on-the-floor-laughing|joke|dʒəʊk|câu nói đùa|It was just a joke.|Chỉ là nói đùa thôi.
incoming-envelope|invite|ɪnˈvaɪt|mời|She invited me to her party.|Cô ấy mời tôi đi tiệc.
teddy-bear|look after|lʊk ˈɑːftə|chăm sóc|I look after my little brother.|Tôi trông em trai.
dog|pet|pet|thú cưng|Do you have any pets?|Bạn có nuôi thú cưng không?
broken-heart|break up|breɪk ʌp|chia tay|They broke up last month.|Tháng trước họ chia tay.` },
{ n: 'Tiền bạc', key: 'money', icon: 'money-bag', c: '#6edcb2', w: `
money-bag|save money|seɪv ˈmʌni|tiết kiệm tiền|I am trying to save money.|Tôi đang cố tiết kiệm.
money-with-wings|spend|spend|tiêu xài|I spend too much on coffee.|Tôi tiêu quá nhiều cho cà phê.
credit-card|pay by card|peɪ baɪ kɑːd|trả bằng thẻ|Can I pay by card?|Tôi trả bằng thẻ được không?
yen-banknote|cash|kæʃ|tiền mặt|Sorry, I don't have any cash.|Xin lỗi, tôi không có tiền mặt.
atm-sign|withdraw money|wɪðˈdrɔː ˈmʌni|rút tiền|I need to withdraw some money.|Tôi cần rút ít tiền.
coin|change|tʃeɪndʒ|tiền thối, tiền lẻ|Keep the change.|Khỏi thối lại.
house|rent|rent|tiền thuê nhà|The rent is due on the first.|Mùng một là tới hạn tiền nhà.
calendar|salary|ˈsæləri|lương|We get our salary on the fifth.|Mùng năm chúng tôi có lương.
open-hands|lend|lend|cho mượn|Can you lend me some money?|Cho tôi mượn ít tiền được không?
right-arrow-curving-left|pay back|peɪ bæk|trả lại tiền|I will pay you back tomorrow.|Mai tôi trả lại bạn.
chart-decreasing|cheap|tʃiːp|rẻ|The food here is cheap and good.|Đồ ăn ở đây rẻ và ngon.
balance-scale|afford|əˈfɔːd|đủ tiền mua|I can't afford a new camera.|Tôi không đủ tiền mua máy ảnh mới.` },
{ n: 'Giải trí', key: 'fun', icon: 'popcorn', c: '#ff9478', w: `
popcorn|watch a film|wɒtʃ ə fɪlm|xem phim|We watched a film last night.|Tối qua chúng tôi xem phim.
headphone|listen to music|ˈlɪsn tə ˈmjuːzɪk|nghe nhạc|I listen to music when I draw.|Tôi nghe nhạc khi vẽ.
video-game|play games|pleɪ ɡeɪmz|chơi game|He plays games every evening.|Tối nào anh ấy cũng chơi game.
open-book|read a book|riːd ə bʊk|đọc sách|I read a book before bed.|Tôi đọc sách trước khi ngủ.
camera|take photos|teɪk ˈfəʊtəʊz|chụp ảnh|She loves to take photos of food.|Cô ấy thích chụp ảnh đồ ăn.
guitar|play the guitar|pleɪ ðə ɡɪˈtɑː|chơi đàn guitar|He can play the guitar.|Anh ấy biết chơi guitar.
ticket|ticket|ˈtɪkɪt|vé|I bought two tickets online.|Tôi mua hai vé trên mạng.
microphone|sing karaoke|sɪŋ ˌkæriˈəʊki|hát karaoke|We sing karaoke on Fridays.|Thứ Sáu tụi tôi đi karaoke.
soccer-ball|play football|pleɪ ˈfʊtbɔːl|đá bóng|They play football after school.|Tan học tụi nó đá bóng.
artist-palette|hobby|ˈhɒbi|sở thích|Drawing is my favourite hobby.|Vẽ là sở thích tôi thích nhất.
couch-and-lamp|stay in|steɪ ɪn|ở nhà (không đi chơi)|I just want to stay in tonight.|Tối nay tôi chỉ muốn ở nhà.
hourglass-not-done|free time|friː taɪm|thời gian rảnh|What do you do in your free time?|Lúc rảnh bạn làm gì?` },
{ n: 'Du lịch', key: 'travel', icon: 'luggage', c: '#a3b2ff', w: `
airplane|flight|flaɪt|chuyến bay|My flight leaves at six.|Chuyến bay của tôi cất cánh lúc sáu giờ.
passport-control|passport|ˈpɑːspɔːt|hộ chiếu|Can I see your passport?|Cho tôi xem hộ chiếu.
luggage|suitcase|ˈsuːtkeɪs|va li|My suitcase is too heavy.|Va li của tôi nặng quá.
hotel|check in|tʃek ɪn|nhận phòng|We can check in after two.|Sau hai giờ mới nhận phòng được.
baggage-claim|pick up my luggage|pɪk ʌp maɪ ˈlʌɡɪdʒ|lấy hành lý|Where do I pick up my luggage?|Tôi lấy hành lý ở đâu?
beach-with-umbrella|go to the beach|ɡəʊ tə ðə biːtʃ|đi biển|Let's go to the beach this summer.|Hè này đi biển đi.
compass|direction|dəˈrekʃn|hướng|Is this the right direction?|Đi hướng này đúng không?
currency-exchange|exchange money|ɪksˈtʃeɪndʒ ˈmʌni|đổi tiền|Where can I exchange money?|Tôi đổi tiền ở đâu được?
sunglasses|sunglasses|ˈsʌnɡlɑːsɪz|kính mát|I left my sunglasses in the car.|Tôi để quên kính mát trong xe.
spiral-calendar|book in advance|bʊk ɪn ədˈvɑːns|đặt trước|You should book in advance.|Bạn nên đặt trước.
airplane-arrival|arrive|əˈraɪv|tới nơi|What time do we arrive?|Mấy giờ mình tới?
tent|go camping|ɡəʊ ˈkæmpɪŋ|đi cắm trại|We went camping near the lake.|Chúng tôi cắm trại gần hồ.
globe-showing-asia-australia|abroad|əˈbrɔːd|ở nước ngoài|I have never travelled abroad.|Tôi chưa từng đi nước ngoài.` }
];
const DAILY = TOPICS.flatMap(t => t.w.trim().split('\n').map(r => { const [icon, en, ipa, vi, ex, exvi] = r.split('|'); return { id: t.key + '/' + en.replace(/[^a-z]+/gi, '-').toLowerCase(), set: t.n, c: t.c, icon, en, ipa: '/' + ipa + '/', vi, ex, exvi }; }));

// Mỗi ngày một câu nói được ngay
const PHRASES = [
['Could you say that again, please?', 'Bạn nói lại được không?', 'Khi nghe không kịp, lịch sự hơn “What?”'],
['Let me think about it.', 'Để tôi nghĩ đã.', 'Khi chưa muốn trả lời ngay'],
['That works for me.', 'Vậy được đó.', 'Khi đồng ý một giờ hẹn hay phương án'],
['I’m on my way.', 'Tôi đang tới.', 'Khi nhắn cho người đang chờ'],
['Sorry to bother you.', 'Xin lỗi làm phiền bạn.', 'Mở đầu trước khi nhờ việc'],
['It depends.', 'Còn tuỳ.', 'Rồi giải thích thêm: “It depends on the budget.”'],
['I’ll get back to you.', 'Tôi sẽ trả lời bạn sau.', 'Khi cần thời gian kiểm tra'],
['No worries.', 'Không sao đâu.', 'Khi ai đó xin lỗi hoặc cảm ơn'],
['What do you mean?', 'Ý bạn là sao?', 'Khi cần làm rõ, nói giọng nhẹ nhàng'],
['I’m not sure yet.', 'Tôi chưa chắc.', 'Thay cho “I don’t know” cụt ngủn'],
['Can you give me a hand?', 'Giúp tôi một tay được không?', 'Nhờ bạn bè, đồng nghiệp'],
['Take your time.', 'Cứ từ từ.', 'Khi người khác đang vội vì bạn'],
['I’d rather stay home.', 'Tôi thích ở nhà hơn.', '“I’d rather” + động từ nguyên mẫu'],
['How was your weekend?', 'Cuối tuần của bạn thế nào?', 'Mở chuyện sáng thứ Hai'],
['It’s up to you.', 'Tuỳ bạn đó.', 'Khi để người khác quyết định'],
['I’m running late.', 'Tôi đang bị trễ.', 'Nhắn trước khi trễ hẹn'],
['Sounds good.', 'Nghe được đó.', 'Đồng ý nhanh, hợp cả khi chat công việc'],
['I’m looking forward to it.', 'Tôi mong tới lúc đó.', 'Cuối email hoặc khi hẹn gặp'],
['Never mind.', 'Thôi bỏ qua đi.', 'Khi việc không còn quan trọng'],
['Do you have a minute?', 'Bạn rảnh một phút không?', 'Trước khi hỏi chuyện đồng nghiệp'],
['Long time no see!', 'Lâu quá không gặp!', 'Gặp lại bạn cũ, thân mật']
];

const TALKS = [
{ id: 't1', icon: 'hot-beverage', title: 'Gọi cà phê', role: 'a friendly barista in a small café', goal: 'Gọi một ly nước, nói rõ cỡ, độ ngọt, uống tại chỗ hay mang về.', say: 'Hi there! What can I get for you today?' },
{ id: 't2', icon: 'world-map', title: 'Hỏi đường', role: 'a helpful local person on the street', goal: 'Hỏi đường tới ga tàu và hỏi đi mất bao lâu.', say: 'Hello! You look a bit lost. Can I help you?' },
{ id: 't3', icon: 't-shirt', title: 'Đổi áo sai cỡ', role: 'a shop assistant in a clothes shop', goal: 'Giải thích áo không vừa và xin đổi cỡ khác.', say: 'Good afternoon. How can I help you?' },
{ id: 't4', icon: 'pill', title: 'Ở nhà thuốc', role: 'a pharmacist who asks simple questions and, for anything serious, suggests seeing a doctor', goal: 'Tả một cơn cảm nhẹ và trả lời câu hỏi của dược sĩ.', say: 'Hello. What seems to be the problem?' },
{ id: 't5', icon: 'hotel', title: 'Nhận phòng khách sạn', role: 'a hotel receptionist', goal: 'Nhận phòng, hỏi giờ ăn sáng và mật khẩu Wi-Fi.', say: 'Good evening, welcome! Do you have a booking with us?' },
{ id: 't6', icon: 'framed-picture', title: 'Trình layout cho khách', role: 'a polite client who has seen a poster draft and has a few doubts about colour and logo size', goal: 'Giải thích lựa chọn thiết kế và chốt bước tiếp theo.', say: 'Thanks for the draft. I like it, but I have a few questions about the colours.' },
{ id: 't7', icon: 'office-building', title: 'Tán gẫu trong thang máy', role: 'a new colleague from another country', goal: 'Hỏi thăm cuối tuần, sở thích, rồi chào tạm biệt.', say: 'Hey, I think we work on the same floor. I just started on Monday!' },
{ id: 't8', icon: 'briefcase', title: 'Phỏng vấn freelance', role: 'a friendly studio manager interviewing a freelance visual designer', goal: 'Giới thiệu bản thân, kể một dự án và hỏi một câu.', say: 'Nice to meet you. Could you tell me a little about yourself and your work?' }
];
