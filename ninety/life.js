/* You Only Live Once: what can happen in a life. Jobs, majors, events and the odds. Content only, no drawing.
   Event: [icon, title, text, choices or one result, options]
   Choice: [label, effects, extra]   extra: odds + win/lose [text, effects], set (remember it), say (a line for the end)
   Effects: L P A H G = Love Passion Adventure Health Giving, m money in thousands of today's dollars, biz business level, any pick an area,
            hl a promise of 4 hours a week until the next stage, raise 7% pay, kid, newjob pick a new job, school finish a degree
   Options: if(p) only when true, need: a remembered choice (these come up more often) */
"use strict";
const NL = (function(){
const LAY={full:[null,
 ["Love","card","Passion","card","Adventure","coin","Love","Giving","card","Health","card","coin","Passion","card","Love","Adventure","card","cake"],
 ["card","Love","card","grad","Mentor","coin","Work","Love","card","Passion","Health","coin","Mentor","Love","card","bill","Adventure","cake"],
 ["Work","Love","Health","Mentor","bill","coin","Passion","card","Love","Giving","Mentor","coin","card","Adventure","Love","bill","Work","cake"],
 ["Adventure","Love","Mentor","Work","Health","coin","Passion","card","bill","Giving","Love","coin","Work","card","Health","Love","card","cake"],
 ["Love","Health","Passion","card","Giving","coin","Adventure","Love","card","Health","Passion","coin","Giving","Love","card","Adventure","card","cake"]]};
const MAJORS={Business:"Money, markets and people",Science:"Code, data and how things work",Arts:"Design, words, film and music","Health & Teaching":"Looking after people"};
/* Careers. c: pay by years of experience, in thousands of today's dollars. h: hours a week by years of experience.
   v: how much a year can swing, up or down. ppl: 0 desk, 1 team, 2 clients.
   Pay runs from the lowest 10% to the highest 10% of US earners in that job: BLS Occupational Outlook Handbook, May 2025
   (software, accountant, nurse, teacher, chef, lawyer, doctor, police, truck, physical therapist, engineer, shop, hair) and
   BLS wage tables, May 2023 (insurance, designer, trainer, analyst, film editor, barista; electrician's top is May 2025).
   Real estate starts from the National Association of Realtors 2026 profile: $8,000 in the first two years, $88,500 after 16.
   Hours, training costs and how fast pay climbs are our own estimates, for the game. */
const C=function(id,t,c,h,v,ppl,n){ return {id:id,t:t,c:c,h:h,v:v,ppl:ppl,n:n}; };
const CAR={
 barista:C("barista","Barista",[[0,24],[8,32],[20,37]],[[0,32],[5,38]],.03,2,"Easy to start. The pay doesn't move much."),
 shop:C("shop","Shop assistant",[[0,27],[10,36],[20,48]],[[0,36],[8,42]],.04,2,"Easy to start, slow to grow."),
 hair:C("hair","Hairdresser",[[0,27],[8,42],[20,71]],[[0,38],[10,42]],.15,2,"Your regulars are your raise."),
 trainer:C("trainer","Fitness trainer",[[0,27],[8,50],[20,81]],[[0,30],[6,42]],.2,2,"You get paid by the client."),
 truck:C("truck","Truck driver",[[0,42],[8,59],[20,79]],[[0,60]],.05,0,"Good pay early, long weeks, far from home."),
 electric:C("electric","Electrician",[[0,38],[4,55],[10,72],[22,108]],[[0,42],[8,45]],.06,1,"You're paid while you learn, and it keeps climbing."),
 chef:C("chef","Chef",[[0,34],[8,58],[20,98]],[[0,55],[12,58]],.08,1,"Nights, weekends and holidays."),
 police:C("police","Police officer",[[0,50],[10,80],[20,118]],[[0,44]],.05,2,"Steady, with raises you can count on."),
 estate:C("estate","Real estate agent",[[0,8],[2,20],[6,48],[16,92],[26,124]],[[0,22],[2,38],[6,58],[20,48]],.5,2,"Almost nothing at first. Big years and empty ones."),
 insure:C("insure","Insurance agent",[[0,30],[4,45],[10,72],[22,134]],[[0,26],[2,45],[6,56],[18,42]],.32,2,"Slow start. Old clients keep paying you later."),
 account:C("account","Accountant",[[0,58],[10,92],[22,144]],[[0,48],[15,46]],.05,0,"Steady. Spring is brutal."),
 analyst:C("analyst","Financial analyst",[[0,64],[8,108],[20,174]],[[0,60],[12,52]],.12,1,"Well paid, and they know where you are at 9 PM."),
 software:C("software","Software engineer",[[0,100],[5,145],[11,182],[30,196]],[[0,50]],.05,0,"A fast start. After ten years it levels off."),
 engineer:C("engineer","Mechanical engineer",[[0,74],[10,108],[24,162]],[[0,44]],.05,1,"Steady climb, normal weeks."),
 design:C("design","Graphic designer",[[0,38],[8,60],[20,100]],[[0,42]],.1,0,"You make things all day. The pay takes time."),
 film:C("film","Film editor",[[0,39],[8,70],[20,150]],[[0,50],[10,54]],.3,0,"Project to project. A few make it big."),
 teacher:C("teacher","Teacher",[[0,48],[12,68],[25,102]],[[0,46],[5,42]],.02,2,"Modest pay, summers off."),
 nurse:C("nurse","Nurse",[[0,70],[8,98],[20,136]],[[0,40],[10,38]],.05,2,"Good pay from the first day. Night shifts too."),
 physio:C("physio","Physical therapist",[[0,77],[10,104],[20,134]],[[0,42]],.05,2,"Good pay early, normal weeks."),
 doctor:C("doctor","Doctor",[[0,-50],[3.9,-50],[4,66],[7.9,66],[8,230],[16,290],[28,420]],[[0,62],[4,74],[8,55],[20,50]],.04,2,"Four years of med school, four of training. Then the big pay."),
 lawyer:C("lawyer","Lawyer",[[0,-45],[2.9,-45],[3,84],[10,165],[24,340]],[[0,52],[3,62],[14,56]],.12,2,"Three more years of school, then long weeks and a high ceiling.")};
const JOBS={none:["barista","shop","hair","trainer","truck","electric","chef","police","estate","insure"],Business:["account","analyst","insure","estate","lawyer"],Science:["software","engineer","analyst","software"],Arts:["design","film","teacher","lawyer"],"Health & Teaching":["nurse","teacher","physio","doctor"]};
const at=function(l,y){ if(y<=l[0][0]) return l[0][1]; for(let i=1;i<l.length;i++) if(y<=l[i][0]){ const a=l[i-1],b=l[i]; return a[1]+(b[1]-a[1])*(y-a[0])/(b[0]-a[0]); } return l[l.length-1][1]; };
const PPL=["Mostly at a desk","Works with a team","Meets people all day"];
const NAMES=["Alex","Sam","Riley","Jamie","Robin","Casey","Morgan","Quinn","Avery","Rowan"];
const job=function(p){ return p.job; }, home=function(p){ return p.love===3; }, kid=function(p){ return p.kids>0; }, solo=function(p){ return p.love<2; }, swings=function(p){ return p.job&&p.job.v>=.3; }, is=function(){ const l=[].slice.call(arguments); return function(p){ return p.job&&l.indexOf(p.job.id)>=0; }; };
const EV=[null,
[ // 0 to 18
["Love","Sunday kitchen","Your family cooks together every Sunday. You're in charge of...",[["Tasting everything",{L:1}],["Cooking the whole meal",{L:1,P:1,m:-0.02}]]],
["Passion","The neighbor's instrument","The neighbor is giving away an old instrument.",[["Practice every day",{P:2,L:-1},{set:"instrument"}],["Play when you feel like it",{P:1}]]],
["Adventure","First big trip","Your family is driving to the ocean. Eleven hours in the car.",[["Window seat, all eyes",{A:1}],["Sing with your cousins the whole way",{L:1}]]],
["Health","Team tryouts","Forty kids, twelve spots.",[["Go for it",{},{odds:.55,win:["You made the team.",{H:2}],lose:["Not this year, but you're faster than you were.",{H:1}]}],["Play for fun after school",{H:1}]]],
["Giving","The new kid","Someone new sits alone at lunch.",[["Sit with them",{G:1,L:1},{set:"newkid"}],["Wave, and stay with your friends",{L:1}]]],
["card","A long summer","Three free months.",[["Work at the corner shop",{m:1.2}],["Summer camp",{A:1,H:1}],["Do nothing, gloriously",{P:1}]]],
["card","Friday night","Your friends are going out. Your project isn't finished.",[["Go out",{L:1}],["Finish it",{P:1}]]],
["card","The big test","Tomorrow. You haven't opened the book.",[["Study all night",{m:0,H:-1},{odds:.7,win:["You passed, with a prize for it.",{m:0.2}],lose:["You passed, barely.",{}]}],["Sleep and hope",{H:1}]]],
["Love","A fight with your best friend","You both said things.",[["Say sorry first",{L:2}],["Wait for them",{},{odds:.5,win:["They called.",{L:1}],lose:["You drifted apart.",{L:-1}]}]]],
["Passion","The school show","They need someone on stage, and someone behind it.",[["Take the stage",{},{odds:.6,win:["The whole room stood up.",{P:2}],lose:["You forgot a line. Nobody else noticed.",{P:1}]}],["Build the set",{P:1,L:1}]]],
["Health","The bike","Your first real bike. No more training wheels.",[["Down the big hill",{A:1},{odds:.6,win:["Fastest kid on the street.",{H:1}],lose:["A scar with a good story.",{H:-1,L:1}]}],["Around the block, every day",{H:1}]]],
["Giving","Grandma's garden","Your grandmother could use some help this year.",[["Go every weekend",{G:1,L:1},{set:"garden"}],["Go when you can",{L:1}]]],
["Adventure","The exchange program","Three weeks with a family in another country.",[["Go",{A:2,m:-0.1},{set:"exchange"}],["Host a student instead",{L:1,G:1}]]],
["card","Lemonade stand","You made $4 and drank most of the stock.",[["Do it again tomorrow",{m:0.03}],["Give it away on a hot day",{G:1}]]],
["Love","Moving day","Your family moves to a new town.",[["Write to your old friends",{L:1}],["Knock on every new door",{A:1,G:1}]]],
["Passion","A teacher who notices","A teacher says you're really good at this.",[["Join the after-school club",{P:2,H:-1}],["Say thanks, keep it a hobby",{P:1}]]],
["card","First paycheck","Your first real pay, in your hand.",[["Save it",{m:0.4}],["Treat your parents to dinner",{L:2}]]],
["Health","The growth spurt","Nothing fits and you're always hungry.",[["Learn to cook for yourself",{H:1,P:1}],["Snacks",{L:1}]]],
["Adventure","The treehouse","An old tree, a pile of wood, no plan.",[["Build it yourself",{A:1,P:1,m:-0.05}],["Build it with the neighbors",{L:1,A:1,m:-0.05}]]],
["Giving","The lost wallet","Forty dollars and an address.",[["Bring it back",{G:1},{odds:.5,win:["They insist you take a reward.",{m:0.04}],lose:["They cry and hug you.",{L:1}]}],["Hand it in at a shop",{G:1}]]],
["card","First crush","They're at the next locker.",[["Write a note",{},{odds:.5,win:["They write back.",{L:2}],lose:["They laugh, kindly.",{L:1}]}],["Keep it a secret",{P:1}]]],
["card","The library card","You can take ten books home.",[["Travel books",{A:1}],["How-to books",{P:1}]]],
["coin","Birthday money","Fifty dollars in a card from your aunt.",[["Into the jar",{m:.05}],["Presents for your cousins",{G:1,L:1}],["Art supplies",{P:1}]]],
["coin","The paper round","Every morning, before school, rain too.",[["Take it for a year",{m:.9,H:1,L:-1}],["Sleep in",{H:1}]]],
["coin","The neighbor's dog","They'll pay you to walk him. He's bigger than you.",[["Walk him every day",{m:.3,H:1}],["Do it for nothing",{G:1,H:1}]]],
["coin","The dinner table","Your parents talk about money, quietly, and stop when you come in.",[["Ask them about it",{L:1,m:.1}],["Offer to help",{G:1,L:1}]]]
],
[ // 18 to 36
["Love","Roommates","Four people, one bathroom.",[["Family dinner every Tuesday",{L:2,m:-0.5}],["Headphones and a door sign",{P:1}]]],
["Work","Layoffs","Your company is letting people go.",[["Take the package and find something new",{m:12,newjob:1}],["Take a pay cut and stay",{raise:-1,L:1}]],{if:job}],
["Work","The better offer","More money, and they'd like you to answer at midnight.",[["Take it",{m:6,L:-1,H:-1}],["Pass",{L:1}]],{if:job}],
["Work","The hard client","They've made two people cry this month.",[["Take them on",{},{odds:.55,win:["You win them over. Your boss notices.",{raise:1}],lose:["A long month.",{H:-1}]}],["Let someone else",{H:1}]],{if:function(p){ return p.job&&p.job.ppl===2; }}],
["Work","The basement office","You haven't talked to anyone since Monday.",[["Join the lunch group",{L:1}],["Enjoy the quiet, learn something",{P:1}]],{if:function(p){ return p.job&&p.job.ppl===0; }}],
["Work","Your project gets picked","They want you to present it on Friday.",[["Present it yourself",{},{odds:.6,win:["You get the raise.",{raise:1}],lose:["Your slides froze. You survived.",{P:1}]}],["Share the stage with your team",{L:1,G:1}]],{if:job}],
["Adventure","One-way ticket","A month somewhere you can't speak the language.",[["Go",{m:-4,A:3}],["Not this year",{H:1}]]],
["Adventure","The exchange family","The family you stayed with at 15 invites you back.",[["Go",{m:-2,A:2,L:1}],["Invite them here",{L:2,m:-1.5}]],{need:"exchange"}],
["Giving","Moving day, again","A friend asks for help every Saturday this month.",[["Help",{G:1,L:1,H:-1},{set:"helped"}],["Send pizza",{m:-0.1,L:1}]]],
["Giving","The new kid, grown up","The kid you sat with at lunch runs a small company now. They remember you.",[["Meet for coffee",{L:1,m:5}],["Ask them to speak at your old school",{G:2}]],{need:"newkid"}],
["bill","Phone repair","It fell. Again.",{m:-0.8}],
["bill","The deposit","A new place. First month, last month, deposit.",[["Get your own place",{m:-6,P:1}],["Find a roommate",{m:-2,L:1}]]],
["bill","Three weddings","Three friends, three weddings, one summer.",[["Go to all three",{m:-5,L:2}],["Pick one",{m:-1.5,L:1}]]],
["Passion","The open mic","They need one more name on the list.",[["Sign up",{},{odds:.55,win:["They ask you back.",{P:2}],lose:["Four people clap. One means it.",{P:1}]}],["Bring friends and watch",{L:1}]]],
["Passion","Someone wants to buy it","That instrument hobby. Someone offers you a paid gig.",[["Play it",{P:2,m:1}],["Keep it just for you",{P:1,H:1}]],{need:"instrument"}],
["Health","The 6 AM class","Your friend already signed you up.",[["Go for a year",{H:2,m:-1}],["Go once",{H:1}]]],
["Health","Out of breath","You stop halfway up the stairs and laugh. Then you stop laughing.",[["Change how you live",{H:2,hl:1}],["Take the elevator",{P:1,H:-1}]]],
["card","The empty Sunday","A free day, and you don't know what you like to do.",[["Try something new",{P:1}],["Call everyone",{L:1}],["Sleep",{H:1}]]],
["card","The group chat","Everyone your age seems to be doing better.",[["Put the phone down",{H:1}],["Ask one of them how they did it",{},{odds:.5,win:["They're honest. It helps.",{any:1}],lose:["They're not doing better.",{L:1}]}]]],
["card","Same photo","A whole year of pictures and they all look like the same week.",[["Book something",{A:2,m:-3}],["Host something",{L:1,m:-0.3}],["It was a good week",{L:1}]]],
["card","An idea in the shower","You could run this yourself. It'll cost $15,000, nobody will show you how, and most people who try alone lose a lot of it.",[["Start it on your own",{m:-15,start:"self"},{say:"Started a business alone"}],["Write it in a notebook",{P:1}]],{if:function(p){ return !p.biz&&p.m>=5; }}],
["card","Night classes","A two-year program, evenings only.",[["Get the degree",{m:-20,school:1,H:-1}],["Learn it online",{P:1}]],{if:function(p){ return p.edu==="work"&&!p.major; }}],
["Love","The long table","You host dinner. Everybody stays too late.",[["Make it monthly",{L:2,m:-1}],["Once is enough",{L:1}]]],
["card","Long days on your feet","You talk to a hundred people a day and know everyone's name.",[["Ask them what they do",{L:1,any:1}],["Save your voice",{H:1}]],{if:function(p){ return p.job&&p.job.ppl===2; }}],
["Giving","A little brother or sister","A youth program needs people for two hours a week.",[["Sign up",{G:2,hl:1},{set:"youth"}],["Donate",{G:1,m:-0.5}]]],
["coin","The raise talk","You've practiced it in the shower.",[["Ask for it",{},{odds:.6,win:["They say yes.",{raise:1}],lose:["Not this year. Ask again.",{P:1}]}],["Wait until they notice",{L:1}]],{if:job}],
["coin","A weekend job","Saturdays, cash, for a year.",[["Take it",{m:8,hl:1,H:-1}],["Keep your weekends",{L:1,H:1}]]],
["coin","The hot tip","A friend made a lot of money in a month. You could put in $5,000.",[["Put it in",{},{odds:.35,win:["It triples. You get out in time.",{m:10}],lose:["It's gone, and so is the friend's advice.",{m:-5}]}],["Put it in an index fund instead",{m:3}]]],
["coin","Tax refund","A letter from the government, and it's good news.",[["Save it",{m:2}],["Fly somewhere",{A:1}],["Pay for everyone's dinner",{L:1}]]],
["Work","The big deal","The best client you've ever had wants an answer this month. It'll take every night.",[["Go all in",{hl:1},{odds:.5,win:["They sign!",{m:18}],lose:["They go with someone else.",{H:-1}]}],["Keep it a normal month",{L:1}]],{if:swings}],
["Work","The dry spell","Four months without a sale.",[["Keep calling",{},{odds:.55,win:["Three deals in one week.",{m:12,raise:1}],lose:["Five months.",{m:-4,H:-1}]}],["Find something steadier",{newjob:1}]],{if:swings}],
["Work","2 AM","Something broke, and you're the one who gets the call.",[["Fix it",{raise:1,H:-1}],["Teach the others so it isn't always you",{G:1,L:1}]],{if:is("software","analyst","nurse","doctor","electric")}],
["Work","Saturday night, again","Your friends are at a party. You're at work.",[["It's a good crew here",{L:1,m:1}],["Swap shifts and go",{L:2,m:-.3}]],{if:is("chef","barista","nurse","hair","police","truck")}]
],
[ // 36 to 54
["Love","The school play","2 PM on a Tuesday. Your kid has one line.",[["Be there",{L:2,m:-0.3},{free:50}],["Ask for the video",{m:3,L:-1}]],{if:kid}],
["Love","A question at bedtime","\"Why are you always tired?\"",[["Change your week",{L:1,H:1,hl:1}],["Read one more story",{L:1}]],{if:kid}],
["Love","A table for two","You and TA haven't been out alone in a year.",[["Book a weekend away",{L:2,m:-1.5}],["Cook at home, phones off",{L:1}]],{if:home}],
["Love","Your people","You've got a key to three friends' homes.",[["Start a yearly trip",{L:1,A:1,m:-1.5}],["Be the one they call",{L:1,G:1}]],{if:solo}],
["Love","The anniversary","Your parents' big party is far away, in your busiest week.",[["Go",{m:-3,L:2}],["Send flowers",{m:-0.1}]]],
["Love","A hospital visit","A parent needs a small operation. It goes well.",[["Stay the whole month",{L:2,m:-6}],["Visit on weekends",{L:1}]]],
["Work","The promotion","A bigger title in another city.",[["Take it",{raise:2,m:10,L:-1,H:-1}],["Stay",{L:1}]],{if:job}],
["Work","Sunday emails","They come at 9 PM.",[["Answer them",{m:5,H:-1}],["Stop answering",{},{odds:.65,win:["Nothing happens. Nothing at all.",{H:1,L:1}],lose:["You miss the bonus.",{m:-5,H:1}]}]],{if:job}],
["Work","Under new owners","Your company is sold. New owners, new plans.",[["Look for something new",{newjob:1,m:8}],["Wait and see",{},{odds:.5,win:["They like you.",{raise:1}],lose:["Your team is cut in half.",{raise:-1}]}]],{if:job}],
["Work","The young one on your team","They remind you of you.",[["Teach them",{G:2},{set:"taught"}],["Give them the hard work",{m:5}]],{if:job}],
["Health","Annual checkup","The doctor looks at the chart, then at you.",[["Start running",{H:2,L:-1}],["Fix your sleep",{H:1}],["Come back next year",{P:1,H:-1}]]],
["Health","The back","You bent down to tie a shoe.",[["Physical therapy",{H:2,m:-3}],["Rest a week",{H:1,m:-0.5}],["Ignore it",{H:-1}]]],
["bill","Car trouble","Of course it's the week before the trip.",{m:-2.5}],
["bill","The kitchen floor","There's water, and it isn't from the sink.",[["Fix it properly",{m:-7}],["Fix it yourself",{},{odds:.5,win:["It holds!",{P:1,m:-0.5}],lose:["It doesn't hold.",{m:-11}]}]]],
["bill","The bigger house","The bank says yes.",[["Buy it",{m:-60,L:2}],["Stay where you are",{A:1}]]],
["Passion","The back room","There's a room full of boxes.",[["Give it to the thing you love",{P:2,m:-1}],["Make it a guest room",{L:1}]]],
["Passion","The dusty case","In the back of a closet you find the thing you loved at 12.",[["Open it",{P:2}],["Give it to a kid who'll use it",{G:2}]]],
["Giving","The one you helped move","Your old friend calls. They have a spare office, and a favor to return.",[["Use the office",{m:10,L:1}],["Pass the favor on",{G:2}]],{need:"helped"}],
["Giving","Better than payday","You help someone younger get their first yes.",[["Do it again",{G:2,hl:1}],["Smile all the way home",{G:1}]]],
["Giving","Coach wanted","The town team has twelve kids and no coach.",[["Say yes",{G:1,H:1}],["Buy the jerseys",{G:1,m:-1.5}]]],
["Adventure","Two-week road trip","No plan. One bad motel. The best stories.",[["Go",{m:-4,A:2,L:1}],["Maybe next year",{H:1}]]],
["Adventure","The class reunion","Twenty-five years. The name tags help.",[["Go",{L:1,A:1,m:-1}],["Look at the photos",{P:1}]]],
["card","An idea that won't leave","You've thought about it for ten years. It'll cost $15,000 to try alone, with no one ahead of you.",[["Start it on your own",{m:-15,start:"self"},{say:"Finally started a business alone"}],["Not with these bills",{L:1}]],{if:function(p){ return !p.biz&&p.m>=15; }}],
["card","Three years","You run into an old friend and realize you haven't called anyone in three years.",[["Call one person a day",{L:2,hl:1}],["Like all their photos",{L:0}]]],
["card","Finally, a hobby","Someone hands you a paddle, a brush or an oven mitt.",[["Get good at it",{P:1,H:1}],["Get everyone to do it with you",{P:1,L:1,m:-0.5}]]],
["coin","The yearly review","They like you. They'd like you even more on two more projects.",[["Say yes to both",{raise:2,hl:1,H:-1}],["Say yes to one",{raise:1}],["Say you're full",{L:1,H:1}]],{if:job}],
["coin","The savings plan","You finally sit down and look at the numbers.",[["Put it where you can't touch it",{m:12}],["Spend some of it on the people you love",{m:-5,L:2}]]],
["coin","Someone offers to buy your car","It's old, it's ugly, and they really want it.",[["Sell it",{m:6}],["Give it to your cousin",{G:1,L:1}]]],
["coin","Work less?","You could go down to four days a week, for less money.",[["Do it",{raise:-2,H:1,L:2}],["Keep the pay",{m:4}]],{if:job}],
["Work","The big deal","A client worth a whole year of work. It'll take every weekend this summer.",[["Go all in",{hl:1,L:-1},{odds:.55,win:["They sign!",{m:45}],lose:["They go with someone else.",{H:-1}]}],["Let it go",{L:1}]],{if:swings}],
["Work","Old clients","People you helped ten years ago send you their kids.",[["Take care of them",{m:15,G:1}],["Pass them to someone new",{G:2}]],{if:function(p){ return swings(p)&&p.exp>8; }}],
["Work","The kid in the back row","One of them writes to you, years later.",[["Write back",{L:1,G:1}],["Read it to the new teachers",{G:2}]],{if:is("teacher","trainer","police","nurse")}],
["Work","The same salary","Third year in a row. You've reached the top of the ladder.",[["Change companies",{newjob:1}],["Enjoy being good at it",{P:1,H:1}],["Learn to lead",{raise:2,hl:1,H:-1}]],{if:is("software","barista","shop","truck")}]
],
[ // 54 to 72
["Work","Early retirement","They offer you a deal to leave.",[["Take the money",{m:60,quit:1}],["One more big project",{raise:1,H:-1}]],{if:job}],
["Work","The new system","Everything you know how to do has a new button.",[["Learn it",{raise:1}],["Teach what the button can't do",{G:1,P:1}]],{if:job}],
["Work","The speech","They ask you to say a few words to the new people.",[["Tell the truth",{G:2}],["Keep it short",{L:1}]],{if:job}],
["Love","The big house","Too many rooms now.",[["Move closer to the people you love",{m:-8,L:2}],["Keep it for the holidays",{L:1}]]],
["Love","They visit","The kids come home with laundry and news.",[["Drop everything",{L:2}],["Teach them the recipe",{L:1,G:1}]],{if:kid}],
["Love","Dancing in the kitchen","TA turns the radio up.",[["Dance",{L:1,H:1}],["Sign up for lessons together",{L:1,P:1,m:-1}]],{if:home}],
["Love","The old group","Someone finds everyone's number.",[["Rent a cabin",{L:2,m:-3}],["Weekly call",{L:1}]]],
["Health","Old friends, long walks","Every morning, same corner, 7 AM.",[["Be there every day",{H:2}],["Be there with donuts",{H:1,L:1}]]],
["Health","Dance floor","At a wedding, the band starts your song.",[["Last to sit down",{H:1,L:1}],["Watch the shoes and coats",{G:1}]]],
["Health","The knee","It has opinions about stairs.",[["Get it fixed",{H:2,m:-6}],["Swim instead",{H:1}]]],
["bill","New roof","The old one had a good run.",{m:-14}],
["bill","A loan for a friend","They need help and they hate asking.",[["Give it, no date",{m:-10,G:2,L:1}],["Help them make a plan",{G:1}]]],
["bill","The dentist","Two crowns, neither of them royal.",{m:-3}],
["Passion","Back to class","You're the oldest student in the room, and the happiest.",[["Stay for the whole program",{P:2,m:-6}],["One course",{P:1}]]],
["Passion","The first show","Your work, on a wall, with a little card next to it.",[["Invite everyone",{P:1,L:1}],["Give the pieces away",{P:1,G:1}]]],
["Passion","Finish it","The thing you started at 30 is still in the drawer.",[["Finish it",{P:2,hl:1}],["Let it go, lightly",{H:1}]]],
["Giving","The workshop","Teach young people for a season, or take the long cruise?",[["Teach",{G:2}],["Cruise",{m:-8,A:3}]]],
["Giving","The one you taught","They run the whole department now, and quote you.",[["Go see them speak",{L:1,G:1}],["Ask who they're teaching",{G:2}]],{need:"taught"}],
["Giving","The kid from the program","They're thirty now. They've named a kid after you.",[["Cry",{L:2}],["Start a second group",{G:2}]],{need:"youth"}],
["Giving","The neighbor's groceries","They can't drive anymore.",[["Every Thursday",{G:1,L:1}],["Set up a rota on the street",{G:2,hl:1}]]],
["Adventure","The train across","Four days, one window.",[["Book it",{A:2,m:-3}],["Book it for two",{A:2,L:1,m:-6}]]],
["Adventure","Learning to surf","At this age? At this age.",[["Get in the water",{A:2},{odds:.7,win:["You stood up!",{H:1}],lose:["You did not stand up.",{H:-1}]}],["Hold the towels",{L:1}]]],
["card","A free season","Things can run without you for a while.",[["Take it",{any:2}],["Work through it",{m:15}]],{if:function(p){ return p.biz>=3; }}],
["card","The box of letters","Your whole life, in other people's handwriting.",[["Write back to them",{L:2}],["Read them all, slowly",{P:1}]]],
["card","The garden, again","Your grandmother's roses are still there.",[["Plant them at your place",{H:1,L:1}],["Open the garden to the street",{G:2}]],{need:"garden"}],
["coin","The number","You add it all up. Is it enough?",[["Work on it for one more year",{m:15,H:-1}],["It's enough",{H:1,L:1}]]],
["coin","The forgotten account","From a job you had at 24.",[["Keep it for later",{m:9}],["Take everyone on a trip",{A:1,L:2,m:-2}]]],
["coin","The kids ask","They'd like to buy a home. Banks are slow.",[["Help them",{m:-30,L:2,G:1}],["Teach them how you did it",{G:1,L:1}]],{if:kid}],
["coin","Someone wants your advice","They'd pay for it.",[["Charge for it",{m:10}],["Coffee will do",{G:2}]]]
],
[ // 72 to 90
["Love","Slow breakfast","No alarm, warm bread, the whole morning.",[["Ask about their day",{L:1}],["Read the paper out loud",{P:1}]]],
["Love","The family recipe","Write it down, or teach it in person?",[["Write it down",{G:1}],["Teach it",{L:1}]]],
["Love","Full house","Every chair is taken and someone's on the floor.",[["Tell the old story again",{L:1,G:1}],["Let the little ones tell theirs",{L:2}]]],
["Love","Holding hands","The same walk with TA, a little slower.",[["The long way home",{L:1,H:1}],["Sit on the bench",{L:1,P:1}]],{if:home}],
["Love","The phone call","Someone you haven't heard from in years.",[["Talk for two hours",{L:2}],["Plan a visit",{L:1,A:1}]]],
["Love","The friend next door","You have a spare key and a signal with the curtains.",[["Tea at four, every day",{L:2}],["Teach them cards",{L:1,P:1}]],{if:solo}],
["Giving","The letter","Someone you once helped writes to say what it meant.",[["Frame it",{G:1,L:1}],["Write one like it to someone else",{G:2}]]],
["Giving","The savings","Keep it safe, or give some away while you can see it used?",[["Give some away",{m:-40,G:3}],["Keep it safe",{H:1}]]],
["Giving","Story hour","The library needs a voice.",[["Every Wednesday",{G:2}],["Record them at home",{G:1,P:1}]]],
["Giving","Advice","A young one asks what they should do with their life.",[["Ask them questions",{G:2}],["Tell them your mistakes",{G:1,L:1}]]],
["Adventure","One more trip","You go back to the place you always talk about.",[["Go",{A:2,m:-6}],["Send the grandkids, get postcards",{G:1,A:1,m:-4}]]],
["Adventure","The hot air balloon","It's on the list.",[["Up",{A:2,m:-0.6}],["Wave from below",{L:1}]]],
["Adventure","A new language","Forty words, and one of them is cake.",[["Practice at the bakery",{A:1,L:1}],["Practice with an app",{A:1}]]],
["Passion","Still at it","You're better at it now than you were at 30.",[["One last show",{P:2}],["Play for the neighbors",{P:1,G:1}]]],
["Passion","The first student","They're seven, and they don't practice.",[["Be patient",{P:1,G:1}],["Play it for them",{P:1,L:1}]]],
["Passion","The unfinished one","It doesn't need to be perfect.",[["Finish it",{P:2}],["Leave it for someone to continue",{P:1,G:1}]]],
["Health","Garden club","You came for tomatoes and stayed for the people.",[["Dig",{H:1,L:1}],["Bring lemonade",{L:1}]]],
["Health","The stairs","Still faster than the elevator.",[["Every day",{H:2}],["Every other day",{H:1}]]],
["Health","A good night's sleep","Nine hours. A record.",[["Tell everyone",{H:1,L:1}],["Again tonight",{H:2}]]],
["card","What was your favorite day?","Say it out loud to someone in the room.",[["I said it",{any:1}],["I'll keep it to myself",{P:1}]]],
["card","The photo album","You stop at one page for a long time.",[["Call the person in it",{L:2}],["Label them all for the family",{G:2}]]],
["card","The good chair","It fits you exactly.",[["Share it with a cat",{L:1}],["Watch the birds",{A:1}],["Nap",{H:1}]]],
["coin","The will","You sit down with a pen and a cup of tea.",[["Give some now, and watch",{m:-20,G:2}],["Write it all down",{L:1}]]],
["coin","The coin jar","Seventy years of coins, on the kitchen table.",[["Count them with the little ones",{L:1,m:.4}],["Give the jar away",{G:1}]]],
["coin","A big sale in the garage","Everything you don't need, on the lawn.",[["Sell it all",{m:1.5,H:1}],["Take one thing, half price",{L:1,G:1}]]]
]];
/* what a business throws at you. odds come from how you're doing it: with a mentor or alone */
const BZ=[
["The big customer leaves","A third of your sales, gone in one email.",["Call everyone you know",{}],{},{m:-12,biz:-1},["Cut costs and wait",{m:-8}]],
["Wrong order","You bought four hundred of the wrong thing.",["Sell them anyway",{}],{m:12},{m:-16},["Return what you can",{m:-8}]],
["A bad review","It's half true.",["Fix it in public",{}],{biz:1},{biz:-1},["Say sorry quietly",{m:-4}]],
["Your partner quits","They leave on a Friday, with the passwords.",["Rebuild it yourself",{H:-1}],{biz:1},{biz:-1,m:-8},["Pay someone to help",{m:-12}]],
["Everyone says no","Eleven no's this week.",["Make twenty more calls",{}],{biz:1},{L:-1,m:-4},["Take a week off",{H:1,m:-4}]],
["The rent goes up","Your little shop is suddenly in a cool neighborhood.",["Move the whole thing",{m:-4}],{biz:1},{biz:-1,m:-8},["Pay it",{m:-12}]],
["A chance to grow","A big order, three times your usual size.",["Say yes",{m:-4}],{biz:2,m:8},{biz:-1,m:-12},["Say not yet",{any:1}]],
["Doubt","It's 2 AM. Is this worth it?",["Talk to someone who's done it",{}],{biz:1,H:1},{H:-1},["Sleep on it",{H:1}]]
];
const MEET=["at a dinner you almost skipped","at a workshop you signed up for by mistake","on a delayed flight","through a customer who likes you","in line for coffee","at a neighbor's barbecue"];
/* chance of meeting someone, from the life they're living */
function meetOdds(p){ let b=.35,why="You're out and about"; if(p.college&&!p.grad) why="Campus is full of people"; else if(p.job){ b=[.2,.35,.5][p.job.ppl]; why=["You're at a desk most of the day","You work with a team","Your work puts you in front of people"][p.job.ppl]; } else if(p.biz) why="You run your own days"; if(p.biz){ b+=.15; why+=", and your business opens doors"; } return {p:b,why:why}; }
const bizOdds=function(p){ return p.how==="mentor"?.75:.45; };
return {LAY:LAY,MAJORS:MAJORS,JOBS:JOBS,CAR:CAR,at:at,PPL:PPL,NAMES:NAMES,EV:EV,BZ:BZ,MEET:MEET,meetOdds:meetOdds,bizOdds:bizOdds};
})();
