/* Put Your Money to Work: every word on screen. The Chinese is written on its own, not translated line by line.
   T("key", a, b) puts a and b where {0} and {1} are. English unless someone picks Chinese or the link says ?lang=zh. */
"use strict";
const MT = (function(){
const D={
 title:["Put Your Money to Work","让钱去上班"],
 sub:["From 25 to 45, build a street that pays for your life","从 25 岁到 45 岁，盖一条能养活你的小街"],
 play:["Play","开始"], cont:["Continue","接着玩"], contAt:["age {0}","{0} 岁"], how:["How it works","怎么玩"],
 note:["Game numbers, made up to keep the game fair and quick. Real pay and returns will differ.","游戏里的数字是为了好玩而设的，和真实收入、真实回报不是一回事。"],
 ver:["Version","版本"], newest:["the newest","已是最新"], newer:["a newer version is out","有新版本"], upd:["A newer version of this game is out.","这个游戏有新版本了。"], reload:["Reload","刷新"],
 no3d:["This game draws in 3D, and this browser has 3D turned off. Open it in the newest Chrome, Safari or Edge.","这个游戏是 3D 画面，这个浏览器没有打开 3D。请用最新的 Chrome、Safari 或 Edge 打开。"],
 loadfail:["Part of the game didn't load. Check the connection and reload.","游戏没有加载完整，检查一下网络再刷新。"],

 who:["Who are you?","选一个你"], job:["Your first job","你的第一份工作"], name:["Your name","你的名字"], you:["You","你"], go:["Move in","搬进来"], surprise:["Surprise me","随便来一个"],
 pay:["pay","工资"], costs:["costs","开销"], left:["left over","剩下"], free_h:["free hours a week","每周空闲"], good:["Good at","擅长"], pm:["{0} a month","每月 {0}"], fit:["{0} left over every month · {1} free hours a week · Good fit: {2}","每月剩 {0} · 每周空闲 {1} 小时 · 擅长{2}"], perm:["/mo","/月"], hrs:["{0} h","{0} 小时"], hrsw:["{0} h a week","每周 {0} 小时"],

 how1:["Every round is two years. You collect your pay, turn over a luck card, then pick one of three cards: something to own, a business, or life.","一轮是两年。先收钱，再翻一张运气卡，然后从资产、生意、生活三张卡里选一张。"],
 how2:["What you own stands on your street and pays you every month.","你买下的东西会站在街上，每个月给你交钱。"],
 how3:["A business starts as a folding table. Once it has a helper, you can hand it over: it pays half, and your time comes back.","生意从一张折叠桌开始。有了帮手就能交给别人管，收入剩一半，时间全还给你。"],
 how4:["When what you own covers your monthly costs, you're free. Then come the dreams.","资产收入盖过每月开销的那天，你就自由了，接下来轮到梦想。"],
 got:["Got it","明白了"], done2:["Done","好了"],

 /* playing together */
 friends:["Play with friends","和朋友一起玩"], frP:["Open a room and send the link, or type in a room code.","开一个房间，把链接发给大家。或者输入朋友的房间号。"], openR:["Open a room","开房间"], codePh:["Room code","房间号"], joinB:["Join","进入"], backTo:["Back to room {0}","回到房间 {0}"],
 entering:["Going into room {0}","正在进入房间 {0}"], joinH:["{0} is in room {1}","{0}在房间 {1} 等你"], joinN:["{0} and {1} more are in room {2}","{0}等 {1} 人在房间 {2} 等你"], enter:["Go in","进房间"], needName:["Write your name, so your friends know it's you.","写上名字，朋友才认得出你。"],
 wbH:["Welcome back","欢迎回来"], wbGo:["Go on as {0}","继续当{0}"], wbNew:["I'm someone else","我是另一个人"],
 lobH:["Room {0}","房间 {0}"], lobP:["Send the link. Whoever opens it shows up here.","把链接发给大家，打开的人会出现在这里。"], copy:["Copy the link","复制链接"], copied:["Copied","复制好了"],
 mTable:["Same screen","同一个画面"], mTableP:["You take turns. Everyone sees the same screen and watches each move.","大家轮流玩，所有人看着同一个画面，每一步都看得到。"], mFast:["Fast version","加速版"], mFastP:["Everyone plays at once, and you wait for each other at 35.","各玩各的，到 35 岁等齐了再往下走。"],
 turnsN:["{0} people, {1} turns in all","{0} 个人，一共 {1} 回合"], tooMany:["One screen fits up to 8 people. With more, pick the fast version.","同一个画面最多 8 个人，人再多就选加速版。"], aloneT:["Start alone and three computer neighbors move in.","现在开始的话，会有三位电脑邻居陪你。"],
 startB:["Start","开始"], waitHost:["{0} will start the game","等{0}开始"], edit:["Change my character","换个样子"], leaveR:["Leave the room","离开房间"], leaveRP:["Your street stays in the game, and the computer plays your turns.","你的街会留在这一局，轮到你时由电脑来走。"], leaveRF:["Your street stops here.","你的街就停在这里了。"], remove:["Remove {0}","移出{0}"], hostT:["host","房主"], youT:["you","你"],
 yourTurn:["Your turn","轮到你了"], turnOf:["{0}'s turn","轮到{0}"], offl:["{0} lost the connection","{0}掉线了"], autoB:["Play this turn for them","替 TA 走这一轮"], autoDid:["The computer played this turn. {0}","电脑代走了一轮。{0}"], autoNone:["The computer played this turn for {0}","电脑替{0}走了这一轮"],
 watching:["You're watching this game. The next one has a street for you.","这一局先看着，下一局就有你的街。"], waitOn:["{0} moves everyone on","等{0}点继续"], gateW:["Waiting for {0}","在等{0}"], gateYou:["Everyone who is here has arrived.","在场的都到了。"], dontWait:["Go on without them","先走，不等了"],
 againAll:["Play again together","一起再玩一局"], waitAgain:["{0} can start another game","等{0}再开一局"], againQ:["Someone is still playing. Start over for everyone?","还有人没玩完，要让大家一起重新开始吗？"], againP:["This game ends for everyone and you all meet in the lobby.","这一局到此为止，所有人回到等候室。"], backLob:["Start over together","大家重新开始"],
 endAllH:["45. These are the streets you built","45 岁，这是大家盖的街"], mine:["My 20 years","我的这二十年"], askAll:["Everyone in the room can see it","房间里的人都看得到"], recon:["Reconnecting","正在重连"],
 no_gone:["This room has closed","这个房间已经关了"], no_full:["This room is full","这个房间满了"], no_removed:["The host took you off the list","房主把你移出了房间"], no_ended:["The room has closed","房间关了"], no_net:["Can't reach the room. Check the connection and try again.","连不上房间，检查一下网络再试。"], no_code:["A room code is 5 letters or numbers","房间号是 5 位字母和数字"], alone:["The room has closed. You can finish your street here.","房间关了，你可以在这里把这条街玩完。"],

 age:["Age {0}","{0} 岁"], round:["Round {0} of {1}","第 {0} 轮，共 {1} 轮"], carry:["What you own carries <b>{0}%</b> of your life","你的资产撑起了 <b>{0}%</b> 的生活"], carryT:["This street carries <b>{0}%</b> of life","资产撑起了 <b>{0}%</b> 的生活"], carryFreeT:["This street pays for a whole life","这条街养得起一家的生活了"], carryFree:["Your street pays for your whole life","这条街养得起你的生活了"],
 cash:["cash","现金"], fund:["fund","基金"], hours:["h free","小时空闲"], card:["card debt","信用卡"],
 ledger:["Money","账本"], album:["Album","相册"], streets:["Neighbors","邻居"], menu:["Menu","菜单"],

 payH:["{0} to {1}","{0} 到 {1} 岁"], payP:["Two years of pay, bills and everything in between.","两年的工资进来，两年的账单出去。"], payQ:["No boss, no paycheck. The street paid the bills.","没有老板，也没有工资，账单由这条街来付。"],
 fromJob:["From your job","上班赚的"], fromBiz:["From your business","生意赚的"], fromOwn:["From what you own","资产赚的"], living:["Living costs","生活开销"], cardInt:["Card interest","信用卡利息"], kept:["You kept","存下来"], short:["You were short","还差"],
 paidOff:["{0} went to the card.","其中 {0} 还了信用卡。"], soldFund:["{0} came out of the fund.","从基金里拿出了 {0}。"], onCard:["{0} went on the card. Every $1,000 on it costs $20 a month.","刷卡欠下 {0}。每欠 $1,000，每月要付 $20。"],
 next:["Next","下一步"], ok:["OK","好"], collect:["Collect","收钱"],

 luckH:["Turn over a luck card","翻一张运气卡"], flip:["Turn it over","翻开"],
 bizH:["{0}: two years on","{0}，这两年"], bizP:["The needle decides. Better odds come from a mentor, from what you've learned, from good neighbors, and from having more time.","指针停在哪，就走到哪。有前辈带、有经验、有街坊帮衬、有时间，机会都会变大。"],
 up:["Up a level","升一级"], same:["Holds steady","不变"], down:["Back a step","退一级"], spin:["See how it went","看看结果"],
 gUp:["Word got around.","口碑传开了。"], gSame:["Two steady years. Same faces, same orders.","稳稳当当两年，还是那些老面孔。"], gTop:["Already as big as it gets. Two good years.","已经做到最大了，又是好好的两年。"], gDown:["A slow stretch. It happens to everyone who opens a door.","淡了一阵子，开门做生意都会遇到。"], gShut:["It closed. What you learned stays: your next business has 10% better odds.","店关了，学到的留下来：下一个生意升级的机会多 10%。"],
 lv1:["Just opened","刚开张"], lv2:["Regulars","有回头客"], lv3:["A helper","有帮手"], lv4:["A team","有团队"],

 pickH:["Pick one","选一张"], pickP:["Or keep your money and your time.","也可以都不选。"], own:["OWN","资产"], business:["BUSINESS","生意"], life:["LIFE","生活"], dreamT:["DREAM","梦想"],
 take:["Take it","就这张"], none:["None of these","都不选"], none2:["Sure? Pass this round","确定，这轮都不选"],
 after:["After this: {0} in hand, {1} a month to spare, {2} free hours","选了以后：手上 {0}，每月余 {1}，每周空 {2} 小时"], afterNeg:["After this: {0} in hand, and every month runs {1} short","选了以后：手上 {0}，每个月还差 {1}"],
 wMoney:["{0} short","还差 {0}"], wHours:["Needs {0} h more a week","每周还缺 {0} 小时"], fromFund:["uses {0} of your fund","会用掉基金 {0}"],
 onceH:["{0} h a week, this round only","每周 {0} 小时，只忙这一轮"], extra:["{0}% chance it works","{0}% 机会做成"], from_to:["{0} to {1} a month","每月 {0} 到 {1}"], perkY:["You're good at this: +10% odds","你擅长这个：机会多 10%"], giftC:["+{0} from class","同学请你帮忙 +{0}"], photoC:["album photo","相册多一张"], oddsAll:["+{0}% odds in business","做生意机会都多 {0}%"], oddsNext:["+{0}% next business step","下次看生意，机会多 {0}%"],
 fr:["Freedom {0}% → {1}%","自由度 {0}% → {1}%"], frSame:["Freedom stays {0}%","自由度还是 {0}%"], frIf:["Freedom {0}% → {1}% if it works","做成了，自由度 {0}% → {1}%"], frBiz:["Freedom {0}%, later up to {1}%","自由度 {0}%，做大能到 {1}%"], frHand:["Handed over: {0}% → {1}%","交出去，自由度 {0}% → {1}%"],
 helpTrip:["Back from the trip: +{0}% this time","旅行回来精神足：这次多 {0}%"], helpDog:["Friends from dog walks: +{0}%","遛狗认识的街坊：多 {0}%"],
 running:["Running now: {0}","正在做：{0}"], runP:["{0} a month, {1} hours a week. One business at a time.","每月 {0}，每周 {1} 小时。一次只做一个生意。"], handBtn:["Hand it over","交给别人管"], handHint:["At “A helper” you can hand it over.","做到“有帮手”就能交给别人管。"], handLast:["Last round: hand it over now and it counts as yours to keep.","最后一轮了，现在交出去，就算你的资产。"],
 handQ:["{0}: hand it over?","把{0}交给别人管？"], handP:["A manager takes the keys. It pays you {0} a month instead of {1}, and gives you back {2} hours a week.","店长接过钥匙。每月给你 {0}（原来是 {1}），每周还你 {2} 小时。"], handY:["Hand over the keys","交钥匙"], notYet:["Not yet","先不交"],
 won:["It worked","做成了"], lost:["It didn't last","没做起来"], wShop:["The line is out the door. It pays you {0} a month.","门口排起了队，每月分你 {0}。"], lShop:["Two hard years, then the shop closed. Your friend still calls every Sunday.","撑了两年，店还是关了。朋友每个周日照样给你打电话。"], wTempl:["People keep finding it. {0} a month.","一直有人买，每月进账 {0}。"], lTempl:["A few people found it. {0} a month, and you know how to make the next one.","买的人不多，每月 {0}，不过你已经会做了。"],

 leftH:["What's left: {0}","手上还有 {0}"], leftP:["Cash waits for surprises. The fund pays $40 a month for every $10,000.","现金留着应付意外。基金里每 $10,000，每月给你 $40。"], inCash:["Cash","现金"], inFund:["Fund","基金"], cushion:["Keep $5,000, invest the rest","留 $5,000，其余买基金"], allCash:["Keep it all in cash","全留现金"], allFund:["All in the fund","全买基金"], pays:["pays {0} a month","每月给你 {0}"], done:["Let two years go by","过两年"], leaveJob:["Leave my job","辞掉工作"], keepWork:["Keep working for now","先接着上班"],
 quitH:["You could leave your job","你可以辞职了"], quitP:["Your business and your street bring in {0} a month. Life costs {1}. Leaving gives you 40 hours a week, and a business grows faster with you there.","生意加资产每月进账 {0}，生活要花 {1}。辞职以后每周多出 40 小时，生意也会长得更快。"],
 
 freeH:["You're free at {0}","{0} 岁，你自由了"], freeP:["Your street brings in {0} a month. Your life costs {1}. From here on, work is a choice.","这条街每月给你 {0}，生活要花 {1}。从今天起，上班是你的选择。"], freeStay:["Stay, because I like it","留下，因为喜欢"], freeGo:["Say goodbye to the office","和公司说再见"], freeGo2:["What comes first?","先做哪一件？"],
 dreamH:["What comes first?","最想先做哪一件？"], dreamP:["You have the time now. Pick one.","现在有时间了，选一件。"], dreamPick:["Pick a dream","选一个梦想"], dreamCard:["You have time for this now.","现在你有时间做这件事了。"],

 halfH:["Halfway there","走到一半了"], halfP:["You're 35. Stop here for a minute and look at each other's streets.","35 岁，停一停，看看大家的街。"], halfQ:["To talk about: which one thing on your street earns while you're asleep?","聊一聊：你这条街上，哪一样在你睡觉的时候也在赚钱？"], visit:["Visit","去看看"], home:["Back to my street","回我的街"], on:["Keep going","继续"], street_of:["{0}'s street","{0}的街"], nothing:["Only a paycheck so far","目前只有工资"],
 owns:["Carried by what they own","资产撑起的生活"], freeAt:["Free at {0}","{0} 岁自由"], jobless:["Runs their own business","自己做生意"],

 endH:["45. This is the street you built","45 岁，这是你盖的街"], endFree:["Free at {0}. Every month since, your street has paid for your life.","{0} 岁自由。从那以后，每个月都是这条街在养你。"], endPart:["What you own carries {0}% of your life.","你的资产撑起了 {0}% 的生活。"], endWork1:["You built one thing that earns without you.","有一样东西，不用你在也能赚钱。"], endWork:["You built {0} things that earn without you.","有 {0} 样东西，不用你在也能赚钱。"], endIdle:["{0} in cash never went to work. In the fund it would pay {1} a month.","还有 {0} 现金一直没去上班，放进基金每月能给你 {1}。"], endAlbum:["In your album","你的相册"], endNoPhoto:["The album is empty. That's something to talk about, too.","相册还空着，这也值得聊一聊。"],
 askH:["In real life, what will be the first thing you own that pays you?","你现实里的第一份资产会是什么？"], askPh:["Write it here","写在这里"], askSaved:["Kept on this device","已存在这台设备上"], again:["Play again","再玩一次"], newG:["New game","新开一局"], toTitle:["Back to the start","回到首页"],

 ledH:["Your month","你的一个月"], inn:["Money in","进来的"], out:["Money out","出去的"], spare:["Left every month","每月余下"], lack:["Short every month","每月还差"], job_:["Your job","工资"], fundRow:["The fund","基金"], livRow:["Living","生活"], cardRow:["Card interest","信用卡利息"], weekH:["Your week","你的一周"], usedH:["{0} of {1} free hours in use","空闲 {1} 小时，用了 {0} 小时"], toFree:["{0} more a month and your street carries everything.","每月再多 {0}，这条街就能养你了。"],
 back:["Go back to my old job","回去上班"], backNo:["Your week is too full to go back right now.","这一周已经排满，暂时回不去。"], sellCar:["Sell the new car","卖掉新车"], sellCarP:["That gives you back $500 a month.","每月少花 $500。"], shutBiz:["Close the business","关掉生意"], shutP:["Your {1} hours come back. The {0} is gone for good, and the next one has 10% better odds.","{0}就此结束，每周 {1} 小时还给你，下一个生意的机会多 10%。"], sure:["Yes","确定"], cancel:["Cancel","取消"], close:["Close","关闭"],
 albH:["Your album","你的相册"], albNo:["Empty so far. Trips, dogs, old friends and dreams end up here.","还没有照片。旅行、小狗、老朋友和梦想都会留在这里。"],
 lang:["Language","语言"], sound:["Sound","声音"], onn:["On","开"], off:["Off","关"], restart:["Start over","重新开始"], restartP:["This street will be cleared and you start again at 25.","这条街会清空，从 25 岁重新开始。"], quit:["Save and leave","保存并离开"],
 near:["Next door","隔壁"], nBuy:["{0} got {1}","{0}买了{1}"], nRoom:["{0} rented out the spare room","{0}把空房租出去了"], nTempl:["{0} put templates online","{0}把模板放到网上卖了"], nShop:["{0} bought into a friend's shop","{0}入股了朋友的店"], nBiz:["{0} opened: {1}","{0}开张了：{1}"], nUp:["{0}: {1}, now “{2}”","{0}的{1}升到了“{2}”"], nShut:["{0} closed: {1}","{0}关掉了{1}"], nHand:["{0} handed over: {1}","{0}把{1}交给别人管了"], nFree:["{0} is free!","{0}自由了！"], nQuit:["{0} left the job to run a business","{0}辞职专心做生意了"], nDream:["{0}: {1}","{0}：{1}"], nLife:["{0}: {1}","{0}：{1}"], nNo:["{0} saved up","{0}这两年在存钱"]
};
/* name, line */
const N={
 "j-cafe":["Café manager","咖啡店店长"],"j-teacher":["Teacher","老师"],"j-designer":["Designer","设计师"],"j-electrician":["Electrician","电工"],"j-nurse":["Nurse","护士"],"j-engineer":["Software engineer","软件工程师"],
 "a-room":["Rent out the spare room","租出一间空房"],"a-vending":["A vending machine","自动售货机"],"a-parking":["A parking spot","停车位"],"a-flat":["A small apartment building","小公寓"],"a-shop":["A share in a friend's shop","入股朋友的店"],"a-templ":["Templates, sold online","做模板放网上卖"],
 "b-tutor":["Tutoring group","家教小组"],"b-web":["Websites for small shops","帮小店做网站"],"b-photo":["Event photography","活动摄影"],"b-online":["Online store","网店"],"b-brunch":["Brunch stand","早午餐摊"],"b-repair":["Home repair crew","上门维修队"],
 "l-parents":["A trip with Mom and Dad","带爸妈旅行"],"l-learn":["Learn the guitar at last","学一样一直想学的"],"l-dog":["A dog","养一只狗"],"l-car":["A new car","换辆新车"],"l-small":["A smaller home","搬去小一点的家"],"l-cert":["A certificate","考个证"],
 "k-bonus":["A year-end bonus","年终奖"],"k-raise":["A raise","加薪"],"k-mentor":["Someone takes you under their wing","遇到愿意带你的前辈"],"k-client":["A customer brings a friend","老客户介绍"],"k-market":["A good year for owners","行情好"],"k-refund":["A tax refund","退税"],"k-friend":["An old friend turns up","老朋友突然来看你"],"k-tooth":["The dentist","看牙"],"k-carfix":["The car breaks down","车坏了"],
 "k-dinner":["Dinner with the old team","老同事请你吃饭"],"k-back":["The old office calls","老东家找你帮忙"],
 "d-home":["A month with Mom and Dad","陪爸妈住一个月"],"d-away":["A whole year away","出去走一整年"],"d-little":["A little shop, just because","开一家自己喜欢的小店"],"d-book":["Finish that book","写完那本书"],"d-teach":["Teach kids a craft","教孩子们一门手艺"],"d-corner":["A reading corner for the old school","给老家学校建图书角"]};
const L={
 "a-room":["One more at breakfast, and the bathroom gets a schedule.","早餐桌上多一个人，早上洗手间要排队。"],"a-vending":["It works nights and weekends. You refill it on Sundays.","它晚上和周末都在上班，你周日去补一次货。"],"a-parking":["A quiet piece of asphalt that pays on the first.","一小块水泥地，不吵不闹，每月一号交租。"],"a-flat":["Their home, your building. Now and then a pipe leaks.","别人住得安心，你收得踏实，偶尔要修修水管。"],"a-shop":["Your friend has the recipe. You have the money.","朋友有手艺，你有本钱，能做多久要开了才知道。"],"a-templ":["Make it once, sell it for years, if people find it.","做一次，能卖很多年，看有没有人找到它。"],
 "b-tutor":["Four kids around one kitchen table.","四个孩子围着一张餐桌，从这一桌开始。"],"b-web":["The bakery downstairs still has no website.","楼下面包店到现在还没有网站。"],"b-photo":["Weddings, birthdays, one very nervous groom.","婚礼、生日会，还有一个紧张得忘词的新郎。"],"b-online":["Your living room is about to become a warehouse.","你家客厅很快就会变成仓库。"],"b-brunch":["Eggs, coffee, and a line by nine.","鸡蛋、咖啡，九点门口就有人排队。"],"b-repair":["Every home on this block has a door that sticks.","这条街上，家家都有一扇关不严的门。"],
 "l-parents":["Dad takes 900 photos, mostly food. You come home rested.","爸爸拍了九百张照片，大半是菜，你也歇过来了。"],"l-learn":["Someone in class needs just what you do.","终于报了班，班上正好有人要找你做事。"],"l-dog":["Two walks a day, and the whole street knows you.","一天遛两趟，整条街都认识你了。"],"l-car":["It smells new for about a month.","新车味大概能闻一个月。"],"l-small":["Quicker to clean. The big balcony goes.","打扫快多了，只是少了那个大阳台。"],"l-cert":["Evenings with a textbook, then a better paycheck.","晚上啃书，熬过去工资就上一个台阶。"],
 "k-bonus":["The company had a good year and remembered you.","公司今年不错，也没忘了你。"],"k-raise":["The pay goes up. Somehow, so does lunch.","工资涨了，午饭也跟着吃得好了一点。"],"k-mentor":["Twenty years in business, and they like the way you ask questions.","人家做了二十年生意，就喜欢你会问问题。"],"k-client":["“You have to try them. Tell them I sent you.”","“你一定要找他，就说是我介绍的。”"],"k-market":["Rents went up, and so did what you own.","租金涨了，你手上的东西也跟着值钱了。"],"k-refund":["You filled in the form right.","表填对了，钱退回来了。"],"k-friend":["Two hours at the door, still saying goodbye.","在门口说了两个小时的再见。"],"k-tooth":["It waited until you had plans.","它专挑你有安排的那天疼。"],"k-carfix":["Right outside the mechanic, at least.","还好就坏在修车铺门口。"],
 "k-dinner":["They still can't find anything without you.","你走以后，他们到现在什么都找不到。"],"k-back":["Two weeks of help, paid at a proper rate.","去帮了两个星期，这次按顾问的价钱算。"]};
const E={cash:["{0} in hand","手上 {0}"],raise:["+$250 pay a month, +$100 costs a month","工资每月 +$250，开销每月 +$100"],mentor:["Your businesses have 15% better odds from now on","以后做生意，升级机会多 15%"],market:["What you own pays {0} more a month","资产每月多收 {0}"],photo:["A photo for the album","相册多了一张照片"]};
let lang="en"; /* in Chinese, a name in Latin letters gets a little air on both sides */
const CJK=/[\u4e00-\u9fff]/, LAT=/[A-Za-z0-9]/; const fill=function(s,a){ return s.replace(/\{(\d)\}/g,function(_,i,at,all){ let v=a[+i]==null?"":String(a[+i]); if(lang==="zh"&&v){ if(LAT.test(v[0])&&CJK.test(all[at-1]||"")) v=" "+v; if(LAT.test(v[v.length-1])&&CJK.test(all[at+3]||"")) v+=" "; } return v; }); };
const T=function(k){ const v=D[k]; return v?fill(v[lang==="zh"?1:0],[].slice.call(arguments,1)):k; };
return {T:T,name:function(k){ return (N[k]||[k,k])[lang==="zh"?1:0]; },line:function(k){ return (L[k]||["",""])[lang==="zh"?1:0]; },fx:function(k){ return fill(E[k][lang==="zh"?1:0],[].slice.call(arguments,1)); },get lang(){ return lang; },set:function(v){ lang=v==="zh"?"zh":"en"; document.documentElement.lang=lang; },D:D,N:N,L:L};
})();
