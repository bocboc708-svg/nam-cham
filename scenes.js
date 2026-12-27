// Kịch bản hình cho từng câu. "cảnh | cảnh sau khi trả lời" (cảnh đầu phải giấu đáp án). ev: câu chứa đáp án của từng câu hỏi
const SC = { l1: [[2, 4, 6, 7], `
split:office:home:-20:0;ben:phone@70;an:phone@290<;sign:MARKETING@84,48
split:office:home:-20:0;ben:phone@70;an:phone:happy@290<;say:handshake@226,72
office;ben:phone@74;poster:b@196,196,1.2;idea:calendar@296,130|office;ben:phone@70;poster:b@176,196,1.2;cal:THU@262,150,1.2~pop;cal:FRI:x@330,150,.8
home;an:phone:think@70;poster:b:dim@210,196,1.35
office;ben:phone@74;poster:b:shrink@230,204,1.7
split:office:home:-20:0;ben:phone:think@70;an:phone@300<;poster:b@222,204,1
office;ben:phone:think@74;poster:b@230,204,1.6;idea:artist-palette@150,70|office;ben:phone:happy@74;poster:by@230,204,1.7
split:office:home:-20:0;ben:phone:happy@70;an:phone:happy@290<;thumbs-up@180,66,44~pop|home;an:sit:type@74;desk@140,206;lap:framed-picture@140,155;e-mail@210,120,54~flyr;clock:8@320,90,.8`],
l2: [[3, 4, 6, 8], `
photo;light@52;cam3@180;clerk:phone@296<
split:photo:home:0:0;clerk:phone@60;table@236,210,.6;lotion-bottle@236,182,52~bob;an:phone@312<;idea:camera@254,70
photo;clerk:phone@80;spiral-calendar@240,190,130~pop
home;an:phone:happy@84;crossed-fingers@180,170,64~bob;spiral-calendar@274,176,84|home;an:phone:happy@84;cal:14@250,190,2~pop;tag:MARCH@250,210
photo;sun@32,60,40;light@86;cam3@150;ben:point@208;mai:cheer@300<;sign:BUSY:#ff4f2e@240,40|photo;clerk:phone:happy@80;clock:1:30@230,180,2
home;an:phone:think@90;idea:money-bag:red-question-mark@240,110
photo;light@60;light@120;cam3@220;clerk:point@304<|photo;light@60;light@120;cam3@220;clerk:point@304<;tag:$45 / 1h@200,60
street;automobile@190,212,100~drive;idea:p-button@200,96
photo;clerk:phone:happy@90;idea:automobile@240,110|street;office-building@120,190,150;automobile@276,212,90~drivel;p-button@330,120,44;tag:FREE 2h@236,66
split:photo:home:0:0;clerk:phone:happy@70;an:cheer:happy@286<;check-mark-button@176,80,46~pop`],
l3: [[1, 3, 4, 5], `
talk;crowd@180,220;mai:talk@64,196;slide:red-circle:blue-circle:yellow-circle@223,110
talk;crowd@180,220;mai:shrug@64,196;slide:red-circle:locked@223,110|talk;crowd@180,220;mai:shrug@64,196;slide:red-circle:red-heart:stop-sign@223,110
talk;crowd@180,220;mai:point@64,196;slide:globe-showing-asia-australia@223,130|split:park:night2:-60:0;ring@86,150,60~bob;bouquet@86,206,50;tag:VUI@86,60;candle@276,176,72;tag:BUỒN@276,60
talk;crowd@180,220;mai:talk@64,196;slide:bullseye@223,130|seats;an:sit:happy@50,214,.9;ben:sit@126,214,.9;friend:sit:happy@204,214,.9;clerk:sit@282,214,.9
talk;crowd@180,220;mai:point@64,196;slide:btn@223,130
office;mai:point@50;poster:b@140,190,.9;poster:y@222,190,.9;friend:think@310<|home;friend:think:happy@80;idea:framed-picture@180,90;sunrise@300,90,64;clock:8@300,170,.9`],
l4: [[1, 3, 5, 7], `
street;past;delivery-truck@100,212,120~drive;an!:carry:strain+package@250
cafe;friend:stand@90;an:shrug:angry@262<;idea:delivery-truck@196,90|street;past;an!:hip:angry@80;tag:2h late@150,70;delivery-truck@280,212,130~drivel;alarm-clock@150,150,50~shake
cafe;friend:talk:shock@90;an:stand@270<;idea:umbrella-with-rain-drops@170,96
cafe;friend:stand:shock@90;an:shrug:sad@262<;idea:package@180,90|street;past;rain;an!:head:sad@90;wet@230,212,1.2
cafe;friend:think@90;an:stand@270<;idea:package:magnifying-glass-tilted-left@170,90
stairs;past;an!:head:shock@250,110,.75;boom2@110,206,1.2|stairs;past;an!:head:shock@250,110,.75;blamp@96,206,1.3
empty;night;past;boxes@260,206;an!:stand:tired@90
empty;night;past;boxes@300,206;an!:floor:happy@90;steaming-bowl@172,206,46~bob;ben!:floor:happy@256<|empty;night;past;door:open@300;local!:give:happy+pot-of-food*52@254<;an!:cheer:happy@120
cafe;friend:cheer:happy@90;an:happy@266<;party-popper@180,120,64~pop`],
l5: [[1, 4, 6, 8], `
rent;clerk:talk@90;an:think@276<;counter:46@180;camera@180,146,44
photo;table@200;steaming-bowl@200,162,56;an:hold+camera*46@84;light@320
rent;an:think@290<;clerk:up:happy+camera*30@90;feather@188,120,42~float
rent;clerk@70;an:point:shock@300<;counter:56@180;camera@180,148,84~pop
rent;clerk:hold:strain+camera*72@84;an:think@290<|rent;cmp@180,190,1.5
rent;clerk@70;an:talk@290<;counter:46@180;camera@180,148,60;idea:sun:crescent-moon@180,72
rent;clerk:point@60;counter:80@210;camera@170,148,40;camera@250,148,72|rent;clerk:point@60;counter:80@210;camera@170,148,40;camera@250,148,72;tag:$30@170,100;tag:$50@250,72
rent;clerk@70;an:think@290<;counter:46@180;camera@180,148,60;idea:battery@200,76
rent;clerk:hold+battery@80;battery@200,148,40;counter:60@200,208;an:stand@310<|rent;clerk:shrug@70;counter:70@220;battery@180,148,38;battery@210,148,38;handbag@262,148,54~pop;tag:$$@262,92
photo;table@240;pot-of-food@240,162,64;an:hold:happy+camera*64@110;sparkles@276,110,34~pop;face-savoring-food@320,90,44~bob`],
l6: [[1, 4, 4, 6], `
clinic;doctor:phone:happy@100;counter:60@240;scr:hospital@240,146
home;an:phone:sad@100;idea:spiral-calendar:stethoscope@226,110|home;an:back:sad@120;high-voltage@74,160,42~shake;idea:spiral-calendar@240,110
split:clinic:home:0:0;doctor:phone:sad@70;an:phone:sad@290<;idea:calendar:red-question-mark@180,80
split:clinic:home:0:0;doctor:phone@70;an:phone:sad@290<|street;past;an!:carry:strain:walk+shopping-bags@180;backpack@110,208,50
clinic;doctor:hold+clipboard*46@100;spiral-calendar@240,190,90|clinic;doctor:phone@80;cal:WED@190,180,1.6~pop;clock:10:15@290,180,1.3
home;an:phone:think@90;idea:handbag:red-question-mark@230,110
clinic;doctor:phone@100;idea:clipboard@230,110|clinic;an:give:happy+identification-card*46@84;doctor:stand@290<;hamburger@200,90,52~x
home;desk@200;lap@200,154;chair@120;an:sit:type:tired@126;high-voltage@92,160,30~shake
home;chair@70;desk@120,208,.7;an:walk:happy@230~stroll;stopwatch@320,90,56~shake`],
l7: [[1, 3, 4, 5], `
hall;counter:56@120;bellhop-bell@120,146,36~shake;mai:wave:happy@52,208;ben@230,208,.92<;friend:happy@300,208,.92<
hall;mai:talk@80;ben@220,208,.92<;friend:think@290,208,.92<;door@150,200,.8|blank;room:full@80,204,1.3;mai:point@210<;ben@280,208,.9<;friend@330,208,.9<
kitchen;mai:point@70;hot-beverage@180,120,44~bob;red-apple@224,120,34;red-apple@246,120,34;ben:hold:happy+hot-beverage*30@300<
office;desk@230;sandwich@230,156,44~x;mai:up:angry@90|office;desk@240;sandwich@280,156,44;ants@200,160;mai:up:shock@70
stairs;mai:up@64;ben@120,208,.8|stairs;mai:up@64;camera@306,60,44~bob;potted-plant@344,60,40;sunflower@262,86,30
wall;local:up+paintbrush*44@230<;ladder@120,188,110;friend:stand@320<|wall;local:up+paintbrush*44@190<;lift@300,190;an:shrug:sad@110,208,.95
hall;mai:give:happy+envelope*46@110;friend:give@236<;ben@310,208,.92<
office;mai:wave:happy@60;ben:wave:happy@150<;an:wave:happy@232<;friend:cheer:happy@308<`],
l8: [[2, 3, 5, 6], `
split:hotel:office:0:0;friend:phone@76;an:phone@290<;idea:busts-in-silhouette@180,84
office;an:phone:sad@120;say:red-question-mark@210,80
hotel;friend:phone:sad@100;hourglass-not-done@240,190,70~shake|airport;friend:phone:sad@90;luggage@150,208,56;sign:DELAYED:#ff4f2e@240,60;hourglass-not-done@290,190,64~shake
office;an:phone:happy@90;spiral-calendar@190,180,80;arrowr@284,170,1.1|office;an:phone:happy@80;cal:TODAY:x@170,180,1.1;cal:FRI@286,190,1.8~pop
hotel;friend:phone:happy@90;clock:?@240,180,1.8|hotel;friend:phone:happy@90;clock:3@230,180,1.8;arrowr@314,150,.7
split:hotel:office:0:0;friend:sit:type@50;lap@118,160;low@118,192;an:sit:type@320<;lap@242,160;low@242,192|split:hotel:office:0:0;friend:sit:type@50;lap@118,160;low@118,192;an:sit:type@320<;lap@242,160;low@242,192;clock:3:30@180,86,1.1
hotel;friend:phone:think@90;idea:artist-palette:page-facing-up@230,110|meet;friend:point@84;an:think:happy@282<;table@184;swatch@184,162,1.3
office;an:phone:happy@80;room@236,200,1.1
hotel;friend:phone:happy@90;idea:shortcake@220,100|office;door:open@60;friend:give:happy+shortcake*50@120;an:cheer:happy@270<`],
l9: [[1, 3, 5, 9], `
podcast;ben:sit:talk@60;mai:sit@300<;table@180;boom@150,160;boom@210,160,1;crayon@180,90,44~bob
home;desk@210;memo@190,156,40;framed-picture@236,156,50;mai:sit:draw+crayon@126|home;desk@210;memo@190,156,40;framed-picture@236,156,50;mai:sit:draw+crayon@126;tag:8 years@250,60
podcast;ben:sit:talk@60;mai:sit@300<;table@180;boom@150,160;boom@210,160;idea:red-question-mark@180,90
podcast;mai:sit:talk:happy@90;table@200;boom@160,160;idea:rabbit-face:elephant@250,90|clinic;past;bed@250,208;kid!:lie:happy@272,164,.7;nurse!:give:happy+rabbit-face*48@100
podcast;ben:sit:talk:sad@60;mai:sit@300<;table@180;boom@150,160;boom@210,160;say:stop-sign@170,84
podcast;mai:sit:shrug:sad@100;table@220;boom@180,160;disappointed-face@280,120,56~bob|river;past;mai!:head:shock@90;laptop@200,150,64~drop
podcast;ben:sit:think@60;mai:sit@300<;table@180;boom@150,160;boom@210,160;idea:light-bulb@160,84
home;desk@200;lap:framed-picture@200,154;mai:sit:point@100;floppy-disk@280,130,46~pop;cloud@280,72,60~pop.5
podcast;ben:sit:up:happy@70;mai:sit:happy@300<;table@180;boom@150,160;boom@210,160;thumbs-up@196,90,46~pop
home;sofa@120;mai:sit:hold:happy+open-book*48@110,200;idea:open-book@230,96|island;cat@130,200,72~bob;open-book@52,206,46;say:water-wave@190,120`],
l10: [[0, 3, 6, 7], `
harbor;ferry@264,176,150~bob;local:talk@62;an:stand@150,208,.95<;ben:happy@200,208,.95<|harbor;ferry@264,176,150~bob;local:talk@62;an:stand@150,208,.95<;ben:happy@200,208,.95<;tag:20 min@264,50
harbor;ferry@300,170,110~bob;local:give+pill@110;ben:sick@220<
sea;desert-island@300,160,120;ferry@100,176,90~sail
sea;ferry@180,170,120~bob;sun@50,66,50|under;an:swim:dive:happy@120,100,.75~swim;tropical-fish@250,90,48~float;tropical-fish@300,150,40~float;blowfish@210,160,40~float
storm;ferry@180,150,100~rock|split:storm:island:0:0;ferry@86,150,80~rock;lhouse@260,180,1.1
island;low@180,208,1.4;fish@150,166,50;cooked-rice@206,166,44;local:talk@60;an:hold+leafy-green*40@300<
island;local:up:hat@110;an:happy:hat@250<|under;coral@240,206,1.3;an:swim:dive@110,90,.7~swim;prohibited@240,120,56~pop
harbor;ferry@280,170,110;clock:?@60,110,1.2;local:up@150|harbor;ferry@300,150,80~away;an:run:shock:cheer@120~stroll;clock:4:30@216,100,1.1`],
l11: [[1, 3, 5, 7], `
meet;slide:video-camera@180,112;mai:think@66;an:stand@296<
meet;chart:up1@180,108;snail@120,140,34~stroll;an:point@296<;mai@66|meet;chart:up1:58:-38@180,108;an:point@296<;mai@66;tag:10,000@180,60
meet;chart:up1@180,108;mai:talk@66;an@296<;arrowr@180,176,.8
meet;chart:up2@180,108;an:cheer:happy@296<;mai:shock@66|kitchen;chef:hold:happy+cooking*54@110;mobile-phone-with-arrow@230,110,54~pop;video-camera@300,112,48~pop.4;red-heart@270,60,34~float
meet;chart:top@180,108;mai:point:happy@66;an@296<
meet;slide:palm-tree@180,112;an:shrug:sad@296<;mai@66|meet;chart:down@180,108;an:shrug:sad@296<;mai:shock@66;palm-tree@180,200,56
meet;slide:shopping-cart@180,112;mai:talk@66;an@296<
meet;slide:package:package:package@180,104;an:talk@296<;mai@66|meet;chart:flat@180,108;an:talk@296<;mai:think@66;package@150,206,40;package@186,206,40;package@222,206,40
meet;slide:eyes:money-bag@180,104;mai:think@66;an@296<|meet;eyes@138,80,56~pop;money-bag@226,80,44~x;mai:shrug@66;an:sad@296<
meet;slide:shopping-cart@180,112;an:talk@296<;mai@66|meet;slide:btn@180,122;an:point:happy@296<;mai:happy@66`],
l12: [[0, 1, 4, 8], `
home;sofa@110;ben:sit:type:happy@104,202;lap@158,170;teddy-bear@300,186,40|split:street:home:0:0;automobile@70,212,70;alarm-clock@80,96,50~x;ben:sit:type:happy@250;desk@318;lap@318,156
office;mai:talk@90;desk@240;lap@240,156;friend:sit:type@300<|office;desk@250;lap@250,156;friend:sit:type:happy@316<;an:point:happy@150;rocket@100,120,56~float
office;ben:think@90;mai:stand@270<;idea:red-question-mark@180,80
office;friend:talk@80;an:talk:happy@280<;say:red-question-mark@170,80|office;friend:talk@80;an:talk:happy@280<;say:red-question-mark@150,80;e-mail@220,150,50~x
office;ben:shrug:sad@90;mai@280<|office;desk@180;ben:sit:head:angry@110;friend:cheer:happy@230;clerk:phone:happy@320<;loudspeaker@40,110,54~shake;musical-note@190,90,34~float
office;mai:cheer:happy@180;light-bulb@80,110,54~pop;light-bulb@280,110,54~pop.4;light-bulb@180,56,46~pop.8
office;ben:shrug:think@100;mai:stand@270<
kitchen;micro@230,118,1.1;mai:think@130;idea:light-bulb@180,60
split:home:office:0:0;ben:sit:type@50;desk@120;lap@120,156;ben:stand@280<;clipboard@230,150,40|split:home:office:0:0;ben:sit:type@50;desk@120;lap@120,156;mai:talk@320<;ben:stand@240;tag:3 days@90,60;tag:2 days@270,60
office;ben:shake:happy@128;mai:shake:happy@232<;sparkles@180,96,40~pop`] };
// Phim tuần
const FS = [`
office;desk@40;an:stand+briefcase@120;ben:talk:happy@260<
office;an:give:happy+identification-card*44@110;ben@280<
office;an:shake:happy@128;ben:shake:happy@232<
office;an:think@96;ben:sit@300<;desk@236;scr@236,156
split:office:home:0:0;ben:sit:type@50;desk@118;scr:memo@118,156;an:sit:draw+paintbrush@240;desk@312;framed-picture@312,156,48
office;an:talk@96;ben@280<;idea:alarm-clock@180,80
split:office:kitchen:0:0;clock:9@86,170,1.6;ben:hold:happy+hot-beverage@300<;hot-beverage@216,120,34;hot-beverage@246,120,34
kitchen;an:cheer:happy@110;hot-beverage@240,160,110~pop`, `
cafe;barista:talk:happy@290,190;counter:70@280;an:stand@100
cafe;barista@290,190;counter:70@280;an:talk@100;idea:cup-with-straw@170,80
cafe;barista:hold+salt@290,190<;counter:70@280;an:think@100
cafe;barista@300,190<;counter:70@280;an:point:happy@120;shortcake@240,146,44~bob
cafe;barista:happy@310,190<;counter:70@270;teacup-without-handle@224,146,40~pop;sandwich@262,146,44~pop;an:shock@110
cafe;barista:shock@310,190<;counter:70@270;teacup-without-handle@224,146,40;sandwich@262,146,44;an:shrug:sad@100;idea:cup-with-straw:shortcake@130,66
cafe;barista:head:shock@310,190<;counter:70@280;an:stand@150;clerk:angry:hip@60
cafe;table@200;sandwich@200,162,60~bob;an:hip:happy@100;face-savoring-food@290,120,54~bob`, `
street;an:hold:sad+world-map*48@100;local@290<
street;an:hold+world-map*48@100;local:talk@280<;say:red-question-mark@190,80
street;an:talk@90;local:think@300<;idea:camera@180,80
street;bank@110,186,1;an:walk@210<;arrowb@290,120,1
street;bank@110,186,1;an:point:think@230<;local@310<
street;an:walk:happy@120~stroll;stopwatch@250,110,60~shake;tag:5 min@250,140
street;an:talk@90;local@300<;idea:bus-stop@180,80
street;bus@210,206,1.1;cam3@330,200,.9;office-building@320,130,90;local:point:happy@100`, `
home;local:talk:shock@280<;an:tired@100
home;night;tap@230,150,1.5;an:head:tired@110;water@180,206
home;local:shock:shrug@280<;an:sad@100
split:kitchen:home:0:0;an:phone:sad@80;sofa@276;local:sit:sleep@268,202
kitchen;an:hold:think+wrench*48@110;mobile-phone@200,124,46;tap@266,124,1
home;local:think:talk@280<;an:happy@100
kitchen;an:head:shock@110;water@180,200,1;water@180,216,1.2;teddy-bear@260,190,44~bob
home;local:hold:happy+toolbox*50@270<;an:happy@100`, `
shop;clerk:talk:happy@280<;an:stand@90
shop;an:talk@90;clerk@290<;idea:briefcase:handshake@180,80
shop;jacket:#17183a@200,200,1.3;clerk:point@80;an:think@310<
shop;jacket:#17183a@150,196,1.1;jacket:#5468ff@250,196,1.1;tag:$$$@150,64;tag:$@250,64;an:think@50
shop;clerk:up:happy+feather@80;jacket:#5468ff@220,190,1.2~float;an@320<
shop;an:hold:think@80;jacket:#5468ff@200,196,1.2~shrinks;clerk@310<
shop;anc2:hip:happy@180;sparkles@120,110,40~pop;sparkles@244,110,40~pop.4;clerk:cheer:happy@310<
shop;anc2:hold:happy+shopping-bags*50@120;clerk:wave:happy@290<`, `
clinic;doctor:talk:happy@280<;chair@90;an:sit:sad@96
clinic;doctor:stand@290<;an:head:sad@110;high-voltage@64,110,40~shake;high-voltage@160,100,40~shake
clinic;doctor:hold+clipboard*44@270<;an:sad@90;idea:calendar@170,80
office;night;desk@210;lap@210,156;an:sit:type:tired@130;clock:?@300,110,1.1
clinic;doctor:up@280<;an@90;hourglass-done@180,150,64~shake
clinic;doctor@290<;an:shrug:sad@90;idea:laptop:prohibited@180,80
clinic;doctor:up@290<;an@80;crescent-moon@160,120,46;laptop@200,130,52~x
clinic;doctor:happy@280<;an:cheer:happy@110;face-with-tears-of-joy@190,110,54~pop`, `
meet;slide:framed-picture@180,112;mai:talk@290<;an@70
home;desk@210;lap:framed-picture@210,154;an:sit:draw+paintbrush@126;paintbrush@280,130,44~bob
split:meet:office:-30:0;mai:think@70;ben:sit:type@240;desk@314;scr:memo@314,156
office;desk@180;ben:sit:type:happy@100;memo@220,110,50~pop;memo@270,110,50~pop.4;memo@320,110,50~pop.8
meet;slide:framed-picture:framed-picture@180,104;mai:point@290<;clerk:think@66
meet;slide:framed-picture:framed-picture@180,104;an:point:happy@70;mai:happy@296<;check-mark-button@180,140,40~pop
meet;mai:talk:sad@290<;an@70;idea:warning@180,120
kitchen;mach@230,118,1.1~shake;hot-beverage@306,116,40~x;an:head:sad@90`, `
park;friend:talk:happy@280<;an@90
park;an:talk:happy@90;friend@300<;idea:house-with-garden@180,80
park;friend:talk@280<;an@90;idea:automobile@190,80
train;an:sit:happy@120,206;chair@112;luggage@230,206,54
park;rain;friend:up:shock@280<;an:stand@90;cloud-with-rain@170,80,80~shake
park;rain;an:shrug:sad@110;friend@290<;idea:umbrella-with-rain-drops@190,90
park;rain;friend:hold:happy@200<;an:happy@130;umbrella-with-rain-drops@164,124,130
cafe;an:give:happy+hot-beverage@120;friend:cheer:happy@280<`, `
cafe;friend:cheer:shock@270<;an:cheer:happy@100
cafe;an:hold:happy+hot-beverage@100;friend@280<
street;friend:happy:stand@150;luggage@210,208,60~bob
cafe;an:think:talk@100;friend@280<;idea:world-map@180,80
japan;friend:wave:happy@150
cafe;an:talk:happy@100;friend@280<;idea:airplane@180,80
cafe;friend:give:happy+memo*48@260<;an:happy@100
cafe;an:hip:happy@128;friend:cheer:happy@232<;sparkles@180,80,40~pop`, `
hotel;clerk:happy@290,186<;counter:70@280;an:talk@100;luggage@50,208,52
hotel;clerk:shrug:sad@290,186<;counter:70@280;an:shock@100;luggage@50,208,52
hotel;clerk@290,186<;counter:70@280;an:hip@100;hourglass-not-done@186,130,56~shake
hotel;sofa@130;an:sit:happy@120,202;clerk:give:happy+tropical-drink*44@270<
hotel;clerk@290,186<;counter:70@280;an:happy:up@100;clock:2@186,130,1
hotel;clerk:up:happy@90;bed@240,206,1.4~pop
hotel;an:talk:happy@100;clerk@290<;idea:beach-with-umbrella@180,90
hotel;clerk:point:happy@290<;clock:1:50@180,140,1.6;an:happy@80`, `
meet;chart:mix@180,108;mai:talk@66;an@296<
meet;chart:mix@180,108;an:point@296<;mai@66;shopping-cart@180,200,56~bob
meet;chart:mix@180,108;mai:shrug@66;an@296<
meet;chart:mix:58:-78@180,108;an:up:happy@296<;mai@66
meet;chart:mix:8:-16@180,108;mai:point:shock@66;an@296<
meet;chart:mix:8:-16@180,108;an:point:sad@296<;mai:think@66;chart-decreasing@180,204,54
meet;chart:mix@180,108;mai:think@66;an@296<;trophy@180,200,52
meet;chart:mix:58:-78@180,108;an:cheer:happy@296<;mai:cheer:happy@66;party-popper@180,204,56~pop`, `
studio;ben:think@280<;an@80;robot@180,206,90~bob
studio;an:shrug@80;framed-picture@170,150,54;framed-picture@230,150,54;clerk:think@310<
studio;ben:talk@300<;robot@110,206,90~shake;framed-picture@180,150,44~pop;framed-picture@216,120,44~pop.4;framed-picture@250,90,44~pop.8
studio;an:talk@90;ben@290<;balance-scale@184,190,80~bob
studio;ben:talk@280<;an:think@90;say:red-question-mark@180,90
studio;an:point:shock@80;robot@310,206,80;hand6@200,190
studio;ben:happy@90;robot@280,206,84;idea:light-bulb@180,100
studio;an:up:happy+paintbrush@120;robot@240,206,80;artist-palette@180,206,46`];
CAST.anc2 = { ...CAST.an, top: '#5468ff' }; BG.night2 = BG.blank.replace('#ffe38a', '#565a86').replace('#f0bd2c', '#3a3f6b');
LISTEN.forEach(l => { const x = SC[l.id]; if (!x) return; l.ev = x[0]; x[1].trim().split('\n').forEach((r, i) => { const [a, b] = r.split('|'); const L = l.lines[i]; L.pic = L.shot; L.shot = a; L.after = b || ''; }); });
WEEKS.forEach((w, i) => { const r = FS[i].trim().split('\n'); w.film.lines.forEach((l, j) => l.shot = r[j]); });
const LEV = [[4, 6, 7], [1, 3, 5], [2, 3, 7], [1, 4, 7], [1, 4, 5], [1, 4, 6], [1, 4, 7], [1, 3, 5], [4, 4, 6], [1, 3, 7], [1, 5, 7], [1, 5, 6]];
