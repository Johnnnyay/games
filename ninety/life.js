/* You Only Live Once: what can happen in a life. Jobs, majors, events and the odds. Content only, no drawing.
   Event: [icon, title, text, choices or one result, options]
   Choice: [label, effects, extra]   extra: odds + win/lose [text, effects], set (remember it), say (a line for the end)
   Effects: L P A H G F = Love Passion Adventure Health Impact Fame, S Skill at work (it opens promotions, it isn't a point), m money in thousands of today's dollars, biz business level, any pick an area,
            hl a promise of 4 hours a week until the next stage, raise 7% pay, up the next step in your career, kid, newjob pick a new job, school finish a degree
            less gives back hours of work a week
   ask: what an option needs from you, when rules.js should not work it out by itself
   Options: if(p) only when true, need: a remembered choice (these come up more often)
   Effects that depend on you: pw months of your pay, mo months of your tenant's rent, mp percent of what you've saved, rr rent up or down in percent,
            hv / rv what your home / second place is worth, in percent, baby, house look at homes, sellh / sellr sell it, mg someone manages the place for you
   loss: someone dies. At most one in a whole life, and rare. Two hard things never come in a row (luck in game.js)
   HAP is what nobody asks you about: one after every roll, before the choice. REN and RC only happen to landlords */
/* A real choice: an option may only be worth more points if it also costs something, money, hours, pay or luck. No option may contain another one. */
"use strict";
const NL = (function(){
const LAY={full:[null,
 ["Love","card","Passion","card","Adventure","coin","Fame","Impact","card","Health","card","coin","Passion","card","Love","Adventure","Impact","cake"],
 ["card","Love","card","grad","Mentor","coin","Work","Love","card","Passion","Health","coin","Mentor","Adventure","Fame","bill","Impact","cake"],
 ["Work","Love","Health","Mentor","bill","coin","Passion","card","Love","Impact","Mentor","coin","Fame","Adventure","Health","bill","Work","cake"],
 ["Adventure","Love","Mentor","Work","Health","coin","Passion","card","bill","Impact","Love","coin","Work","card","Health","Adventure","Fame","cake"],
 ["Love","Health","Passion","card","Impact","coin","Adventure","Fame","card","Health","Passion","coin","Impact","Love","card","Adventure","Fame","cake"],
 ["Love","Adventure","card","Passion","Impact","Health","Fame","Love","coin","cake"]]}; /* the last one is the bonus stage, 90 to 100, for people who kept their Health up */
const MAJORS={Business:"Money, markets and people",Science:"Code, data and how things work",Arts:"Design, words, film and music","Health & Teaching":"Looking after people"};
/* Careers are ladders. Each step: [title, years of work before anyone asks you, pay when you get there, pay 8 years later, hours a week, Skill you need]
   Pay is in thousands of today's dollars. A step with "auto" is school or training: it comes by itself. The last step is for people who are all in:
   it needs you to push all in at work, and some luck. How promotions work is in rules.js (career)
   v: how much a year can swing. ppl: 0 desk, 1 team, 2 clients. good: how much of the work helps people directly, 1 is normal.
   cut: how exposed you are to layoffs, hurt: how likely the work is to injure you, 1 is normal for both.
   Pay comes from the US Bureau of Labor Statistics, Occupational Outlook Handbook, May 2025. The first steps run from the lowest 10% to about the middle of the job itself.
   The later steps use the page for that kind of manager, median to highest 10%: computer and information systems managers 175 (298), financial managers 167 (323),
   engineering managers 171 (263), health services managers 124 (224), principals 106 (168), food service managers 69 (108), construction managers 115 (189),
   sales managers 148 (291), art directors 115 (213), chief executives 214 (508).
   Real estate starts from the National Association of Realtors 2026 profile. Hours: full-time workers average 42 a week, managers a bit more (BLS, 2025), chief executives 62.5 (Harvard, 2018).
   The years at each step, the hours of each job, good, cut and hurt are our own estimates, for the game. Injuries follow the order BLS gives by industry: transport, health care, construction, then offices */
const C=function(id,t,v,ppl,good,cut,hurt,n,r){ return {id:id,t:t,v:v,ppl:ppl,good:good,cut:cut,hurt:hurt,n:n,r:r}; };
const CAR={
 barista:C("barista","Barista",.03,2,1,1,1.2,"Easy to start. Running the store is where the pay is.",[["Barista",0,24,32,34,0],["Shift lead",3,34,40,40,1],["Store manager",8,54,66,48,4],["District manager",15,84,102,52,11],["Regional director",22,125,150,57,16]]),
 shop:C("shop","Shop assistant",.04,2,1,1.2,1.1,"Easy to start. The ladder is longer than it looks.",[["Shop assistant",0,27,33,37,0],["Shift lead",3,36,43,40,1],["Store manager",8,58,72,49,4],["District manager",15,92,115,53,11],["Head of retail",23,165,205,59,16]]),
 hair:C("hair","Hairdresser",.15,2,1.1,.5,.9,"Your regulars are your raise.",[["Hairdresser",0,27,38,38,0],["Senior stylist",5,46,56,42,1],["Color specialist",11,64,74,43,4],["Salon director",18,84,98,48,11],["Salon owner",24,120,145,55,16]]),
 trainer:C("trainer","Fitness trainer",.2,2,1.2,.7,1.1,"You get paid by the client.",[["Fitness trainer",0,27,42,32,0],["Senior trainer",5,48,58,40,1],["Head trainer",11,66,76,45,4],["Fitness director",18,90,106,49,11],["Gym owner",24,130,160,57,16]]),
 truck:C("truck","Truck driver",.05,0,1,.8,2,"Good pay early, long weeks, far from home.",[["Truck driver",0,42,54,58,0],["Lead driver",6,60,72,56,1],["Dispatcher",13,74,86,50,4],["Fleet manager",19,98,118,52,11],["Head of logistics",25,165,200,58,16]]),
 electric:C("electric","Electrician",.06,1,1.1,.7,1.4,"You're paid while you learn, and it keeps climbing.",[["Apprentice electrician",0,38,48,42,0,"auto"],["Electrician",4,56,72,43,0],["Foreman",11,84,98,47,1],["Construction manager",18,116,138,51,9],["Contractor",24,180,220,58,16]]),
 chef:C("chef","Chef",.08,1,1,1.1,1.5,"Nights, weekends and holidays. A few put their name on the door.",[["Line cook",0,34,42,50,0],["Sous chef",5,50,60,55,1],["Head chef",11,74,86,60,4],["Executive chef",17,105,130,60,9],["Celebrity chef",22,260,400,65,14]]),
 police:C("police","Police officer",.05,2,1.4,.3,1.8,"Steady, with raises you can count on.",[["Police officer",0,50,68,44,0],["Detective",7,82,96,47,1],["Sergeant",13,104,118,48,4],["Captain",20,134,150,51,11],["Chief of police",26,175,205,57,16]]),
 estate:C("estate","Real estate agent",.4,2,1,.6,.7,"Almost nothing at first. Big years and empty ones.",[["Real estate agent",0,8,50,46,0],["Senior agent",7,62,84,52,1],["Team lead",14,100,122,52,4],["Broker",20,140,165,53,11],["Agency owner",26,220,270,60,16]]),
 insure:C("insure","Insurance agent",.28,2,1,.7,.7,"Slow start. Old clients keep paying you later.",[["Insurance agent",0,30,58,48,0],["Senior agent",7,68,86,50,1],["Sales manager",13,112,135,51,4],["Agency director",20,155,185,53,11],["Agency owner",26,240,290,60,16]]),
 account:C("account","Accountant",.05,0,1,.8,.5,"Steady. Spring is brutal.",[["Accountant",0,58,74,46,0],["Senior accountant",5,84,98,48,1],["Accounting manager",11,116,132,50,4],["Controller",18,155,185,53,11],["Partner",24,270,340,61,16]]),
 analyst:C("analyst","Financial analyst",.1,1,1,1.2,.5,"Long days early. The finance floor goes a long way up.",[["Financial analyst",0,64,82,52,0],["Senior analyst",4,95,112,52,1],["Finance manager",9,138,160,53,4],["Director of finance",15,185,212,55,11],["VP of treasury",21,235,270,57,13],["CFO",27,370,460,63,16]]),
 software:C("software","Software engineer",.05,0,1,1.5,.5,"A fast start. Later it's more meetings, more pay and more nights.",[["Software engineer",0,90,130,43,0],["Senior engineer",8,152,170,47,1],["Tech lead",15,190,208,52,4],["Director of engineering",21,240,275,56,11],["CTO",27,360,440,63,16]]),
 engineer:C("engineer","Mechanical engineer",.05,1,1,.9,.8,"Steady climb, normal weeks, until you run the team.",[["Mechanical engineer",0,72,92,43,0],["Senior engineer",7,106,122,45,1],["Engineering manager",14,152,172,50,4],["Director of engineering",20,200,228,54,11],["VP of engineering",26,280,330,60,16]]),
 design:C("design","Graphic designer",.1,0,1,1.3,.5,"You make things all day. The pay takes time.",[["Graphic designer",0,38,54,42,0],["Senior designer",6,64,78,44,1],["Art director",12,104,122,49,4],["Creative director",19,155,180,54,11],["Agency founder",25,240,300,61,16]]),
 film:C("film","Film editor",.25,0,1,1.3,.6,"Project to project. A few make it big.",[["Assistant editor",0,39,52,50,0],["Film editor",5,66,80,51,1],["Lead editor",12,98,120,54,4],["Post-production director",19,145,170,56,11],["Film director",25,260,340,63,16]]),
 teacher:C("teacher","Teacher",.02,2,1.7,.4,.7,"Modest pay, summers off, and someone remembers you for life.",[["Teacher",0,48,60,46,0],["Senior teacher",8,66,76,45,1],["Head of department",14,86,96,49,4],["Principal",20,118,134,56,11],["Superintendent",26,175,210,61,16]]),
 nurse:C("nurse","Nurse",.05,2,1.7,.3,1.5,"Good pay from the first day. Night shifts too.",[["Nurse",0,70,86,41,0],["Charge nurse",6,94,106,44,1],["Nurse manager",12,122,138,49,4],["Director of nursing",19,162,185,54,11],["Chief nursing officer",25,225,265,60,16]]),
 physio:C("physio","Physical therapist",.05,2,1.5,.4,1,"Good pay early, normal weeks.",[["Physical therapist",0,77,94,42,0],["Senior therapist",7,102,114,43,1],["Clinic manager",13,124,138,48,4],["Clinic director",20,155,175,51,11],["Clinic owner",26,215,260,58,16]]),
 doctor:C("doctor","Doctor",.04,2,1.8,.3,.8,"Four years of med school, four of training. Then the big pay, and still long weeks.",[["Medical student",0,-50,-50,62,0,"auto"],["Resident doctor",4,64,72,72,0,"auto"],["Doctor",8,235,270,54,0],["Senior doctor",16,295,325,55,1],["Head of department",23,375,420,60,4],["Chief medical officer",29,460,520,64,16]]),
 lawyer:C("lawyer","Lawyer",.1,2,1.1,1,.5,"Three more years of school, then long weeks and a high ceiling.",[["Law student",0,-45,-45,52,0,"auto"],["Associate",3,92,140,60,0],["Senior associate",9,168,195,61,1],["Counsel",15,215,245,56,4],["Partner",20,320,390,61,11],["Managing partner",27,460,540,65,16]]),
 /* open to everyone, no degree needed. star: nearly everyone stays on the first two steps, and every step after that is an audition (rules.js). end: the age the body says stop.
    First steps, BLS May 2025: actors 29 an hour in the middle and 144 for the highest 10%, musicians and singers 48 and 133, athletes 67 a year and 742, coaches 47 and 99, airline pilots 232 and 464, commercial pilots 123, chefs 62 and 99.
    Above the second step the pay of a star is our own guess, and far below what the real ones make */
 singer:C("singer","Singer",.45,1,1,.8,.6,"Anyone can start. Hardly anyone gets to the big stage.",[["Café singer",0,16,30,40,0],["Opening act",3,38,54,50,2],["Recording artist",6,85,125,54,3],["Headliner",9,210,280,58,4],["Pop star",13,650,850,60,6]]),
 actor:C("actor","Actor",.45,1,1,.8,.6,"A hundred auditions for every yes.",[["Movie extra",0,18,34,38,0],["Supporting actor",3,44,66,46,2],["Series regular",6,110,150,54,3],["Lead actor",10,230,300,57,5],["Movie star",14,650,850,60,7]]),
 athlete:C("athlete","Athlete",.35,1,1,.8,2.4,"Big years, and not many of them. Your body retires at 38.",[["Minor league player",0,28,42,46,0],["Bench player",3,66,92,50,1],["Starter",5,180,260,52,2],["Team captain",8,420,520,54,3],["Champion",11,740,850,56,4]]),
 creator:C("creator","Video creator",.45,0,1,.8,.4,"You need a phone and an idea. Then another idea, every week.",[["Weekend creator",0,8,34,44,0],["Full-time creator",3,46,70,48,2],["Show host",6,100,140,52,3],["Studio founder",10,200,260,56,5],["Household name",14,480,640,60,7]]),
 pilot:C("pilot","Pilot",.05,0,1,.9,.6,"Two years of flight school instead of college. Then it climbs.",[["Flight student",0,-35,-35,45,0,"auto"],["Flight instructor",2,59,80,44,0],["First officer",6,115,160,45,1],["Captain",13,232,290,46,4],["Senior captain",21,330,390,48,11],["Chief pilot",27,430,464,56,16]]),
 coach:C("coach","Coach",.1,2,1.5,.9,.9,"You win when they do.",[["Assistant coach",0,29,42,42,0],["Coach",4,47,62,46,1],["Head coach",9,80,99,52,4],["Director of coaching",16,120,150,54,8],["National team coach",22,260,340,60,13]])};
["singer","actor","athlete","creator"].forEach(function(k){ CAR[k].star=true; }); CAR.athlete.end=38;
/* moving between these, what you know counts: you start one step up */
const KIN=[["singer","actor","creator","film"],["athlete","coach","trainer","teacher"],["nurse","physio","doctor","trainer"],["account","analyst","insure","estate","lawyer"],["software","engineer","electric","design"],["barista","shop","hair","chef"],["truck","electric","police"],["film","design","creator"],["engineer","pilot"]];
const kin=function(a,b){ return a!==b&&KIN.some(function(l){ return l.indexOf(a)>=0&&l.indexOf(b)>=0; }); };
/* open to anyone, whatever they studied. at: from and to what age */
const OPEN={singer:[18,60],actor:[18,60],creator:[18,60],athlete:[18,24],chef:[18,60],pilot:[18,45],coach:[26,64]};
/* what you did as a kid opens a door later, and you walk in with 2 Skill */
const EARLY={team:["athlete","coach"],stage:["actor","singer"],instrument:["singer"],cook:["chef"],camera:["creator"]};
/* how far a job carries your name, 1 is a little. How much of it you get depends on how high you are: rules.js, career.gives */
const KNOWN={barista:.4,shop:.4,hair:.8,trainer:1,truck:.2,electric:.3,chef:1.9,police:.7,estate:.8,insure:.4,account:.3,analyst:.6,software:.8,engineer:.5,design:1.3,film:2,teacher:.8,nurse:.5,physio:.5,doctor:1,lawyer:1.1,singer:2.6,actor:2.6,athlete:2.2,creator:2.5,pilot:.5,coach:.9}; Object.keys(KNOWN).forEach(function(k){ CAR[k].fame=KNOWN[k]; });
const JOBS={none:["barista","shop","hair","trainer","truck","electric","chef","police","estate","insure","pilot"],Business:["account","analyst","insure","estate","lawyer"],Science:["software","engineer","analyst","account"],Arts:["design","film","teacher","actor","singer"],"Health & Teaching":["nurse","teacher","physio","doctor"]};
const at=function(l,y){ if(y<=l[0][0]) return l[0][1]; for(let i=1;i<l.length;i++) if(y<=l[i][0]){ const a=l[i-1],b=l[i]; return a[1]+(b[1]-a[1])*(y-a[0])/(b[0]-a[0]); } return l[l.length-1][1]; };
const PPL=["Mostly at a desk","Works with a team","Meets people all day"];
/* who you might meet: names everyone knows from cartoons and games, and no real player has. Just the names. Nobody who is a kid in their own story, except Nemo, whom Johnny asked for */
const NAMES=["Nemo","Dory","Simba","Nala","Shrek","Mulan","Baymax","Totoro","Snoopy","Garfield","Tigger","Goofy","Popeye","Scooby","SpongeBob","Squidward","Goku","Sonic","Pac-Man","Megamind","Gru","Pumbaa","WALL-E","Aladdin","Rapunzel","Daffy","Tweety","Johnny Bravo","Doraemon","Zorro"];
const job=function(p){ return p.job; }, staff=function(p){ return p.job&&!p.job.star; }, star=function(p){ return p.job&&p.job.star; }, risky=function(p){ return p.job&&p.job.hurt>=1.2; }, up=function(n){ return function(p){ return p.job&&p.rung>=n; }; }, topped=function(p){ return p.job&&p.rung>=p.job.r.length-2; }, home=function(p){ return p.love===3; }, kid=function(p){ return p.kids>0; }, solo=function(p){ return p.love<2; }, swings=function(p){ return p.job&&p.job.v>=.3; }, is=function(){ const l=[].slice.call(arguments); return function(p){ return p.job&&l.indexOf(p.job.id)>=0; }; };
const owns=function(p){ return !!p.home; }, rents0=function(p){ return !p.home; };
/* what really takes hours a week, by what the option says. Anything not here takes none, unless it's a trip or a promise */
const HOURS={"Family dinner every Tuesday":6,"Go to all three":10,"Host something":6,"Make it monthly":6,"Go for a year":8,"Help":8,"Go":10,"Start running":8,"Get everyone to do it with you":10,"Rent a cabin":12,"Answer every single one":8,"Let them in":6,"Read them all, slowly":6,"Finish it":8,"Open the garden to the street":8,"Start a second group":8,"Learn it properly, from books":8,"Every day":6,"Plan a visit":8,"Give it to the thing you love":8,"Open it":8,"Invite everyone":6,"Record all the stories":6,"Play it":8,"Sign up":6,"Make the one nobody asked for":10,"One last show":8};
const EV=[null,
[ // 0 to 18
["Love","Sunday kitchen","Your family cooks together every Sunday. You're in charge of...",[["Tasting everything",{L:1}],["Cooking the whole meal",{L:1,P:1,m:-0.02},{set:"cook"}]]],
["Passion","The neighbor's instrument","The neighbor is giving away an old instrument.",[["Practice every day",{P:2,L:-1},{set:"instrument"}],["Play when you feel like it",{P:1}]]],
["Adventure","First big trip","Your family is driving to the ocean. Eleven hours in the car.",[["Window seat, all eyes",{A:1}],["Sing with your cousins the whole way",{L:1}]]],
["Health","Team tryouts","Forty kids, twelve spots.",[["Go for it",{},{set:"team",odds:.55,win:["You made the team.",{H:2,L:1}],lose:["Not this year, but you're faster than you were.",{H:1}]}],["Play for fun after school",{H:1,L:1}]]],
["Impact","The new kid","Someone new sits alone at lunch.",[["Sit with them",{G:1},{set:"newkid"}],["Wave, and stay with your friends",{L:1}]]],
["card","A long summer","Three free months.",[["Work at the corner shop",{m:1.2,L:1}],["Summer camp",{A:1,H:1}],["Do nothing, gloriously",{P:1,H:1}]]],
["card","Friday night","Your friends are going out. Your project isn't finished.",[["Go out",{L:1}],["Finish it",{P:1}]]],
["card","The big test","Tomorrow. You haven't opened the book.",[["Study all night",{H:-1},{odds:.7,win:["The best grade in the class.",{P:3}],lose:["You passed, barely.",{P:1}]}],["Sleep and hope",{H:1}]]],
["Love","A fight with your best friend","You both said things.",[["Say sorry first",{L:1}],["Wait for them",{},{odds:.5,win:["They called. You're closer than before.",{L:3}],lose:["You drifted apart.",{L:-1}]}]]],
["Passion","The school show","They need someone on stage, and someone behind it.",[["Take the stage",{},{set:"stage",odds:.6,win:["The whole room stood up.",{P:2,F:1}],lose:["You forgot a line. Nobody else noticed.",{P:1}]}],["Build the set",{P:1,L:1}]]],
["Health","The bike","Your first real bike. No more training wheels.",[["Down the big hill",{A:1},{odds:.6,win:["Fastest kid on the street.",{H:2}],lose:["A scar with a good story.",{H:-1,L:1}]}],["Around the block with your friends",{H:1,L:1}]]],
["Impact","Grandma's garden","Your grandmother could use some help this year.",[["Go every weekend, miss some parties",{G:2,L:-1},{set:"garden"}],["Go when you can",{L:1}]]],
["Adventure","The exchange program","Three weeks with a family in another country.",[["Go",{A:2},{set:"exchange"}],["Host a student instead",{L:1,G:1}]]],
["card","Lemonade stand","You made $4 and drank most of the stock.",[["Do it again, with a better sign",{P:1}],["Give it away on a hot day",{G:1}]]],
["Love","Moving day","Your family moves to a new town.",[["Write to your old friends",{L:2}],["Knock on every new door",{A:1,G:1}]]],
["Passion","A teacher who notices","A teacher says you're really good at this.",[["Join the after-school club",{P:2,H:-1}],["Say thanks, keep it a hobby",{P:1}]]],
["card","First paycheck","Your first real pay, in your hand.",[["Save it for something you've always wanted",{m:0.4,P:1}],["Treat your parents to dinner",{L:2}]]],
["Health","The growth spurt","Nothing fits and you're always hungry.",[["Learn to cook for yourself",{H:1,P:1}],["Snacks, with everyone",{L:2}]]],
["Adventure","The treehouse","An old tree, a pile of wood, no plan.",[["Build it yourself",{A:1,P:1,m:-0.05}],["Build it with the neighbors",{L:1,A:1,m:-0.05}]]],
["Impact","The lost wallet","Forty dollars and an address.",[["Bring it back",{G:1},{odds:.5,win:["They insist you take a reward.",{m:0.04}],lose:["They cry and hug you.",{L:2}]}],["Hand it in at a shop, and still make practice",{G:1,P:1}]]],
["card","First crush","They're at the next locker.",[["Write a note",{},{odds:.5,win:["They write back.",{L:2}],lose:["They laugh, kindly.",{}]}],["Keep it a secret",{P:1}]]],
["card","The library card","You can take ten books home.",[["Travel books",{A:1}],["How-to books",{P:1}]]],
["coin","Birthday money","Fifty dollars in a card from your aunt.",[["Save it for the school trip",{A:2}],["Presents for your cousins",{G:1,L:1}],["Art supplies",{P:2}]]],
["card","The school project","Five people, one poster, and it's due tomorrow.",[["Take charge",{F:2,L:-1}],["Make sure everyone gets a part",{G:1,L:1}]]],
["Fame","The school paper","They want to print something of yours, with your name on it.",[["Say yes",{F:2}],["Share the page with a friend",{F:1,L:1}]]],
["Fame","Three minutes and a microphone","The talent show. The whole school is there.",[["Go on",{},{set:"stage",odds:.5,win:["They chant your name in the hallway.",{F:3}],lose:["They remember that, too.",{F:1,H:-1}]}],["Run the lights",{P:1,L:1}]]],
["coin","The paper round","Every morning, before school, rain too.",[["Take it for a year",{m:.9,H:1}],["Stay up reading, and sleep in",{H:1,P:1}]]],
["coin","The neighbor's dog","They'll pay you to walk him. He's bigger than you.",[["Walk him every day",{m:.3,H:1}],["Do it for nothing",{G:1,H:1}]]],
["coin","The dinner table","Your parents talk about money, quietly, and stop when you come in.",[["Ask them about it",{L:1,P:1}],["Offer to help",{G:1,L:1}]]]
],
[ // 18 to 36
["Love","Roommates","Four people, one bathroom.",[["Family dinner every Tuesday",{L:2,m:-0.5}],["Headphones and a door sign",{P:1}]]],
["Work","Layoffs","Your company is letting people go.",[["Take the package and find something new",{m:12,newjob:1}],["Take a pay cut and stay",{raise:-1,L:1}]],{if:staff}],
["Work","The better offer","More money, and they'd like you to answer at midnight.",[["Take it",{m:6,L:-1,H:-1}],["Pass",{L:1}]],{if:job}],
["Work","The hard client","They've made two people cry this month.",[["Take them on",{},{odds:.55,win:["You win them over. Your boss notices.",{raise:1,S:2}],lose:["A long month.",{H:-1}]}],["Let someone else",{H:1}]],{if:function(p){ return p.job&&p.job.ppl===2; }}],
["Work","Your first big mistake","It has your name on it, and it's Friday.",[["Stay until it's right",{S:2,H:-1}],["Say so on Monday, and learn",{S:1}]],{if:job}],
["Work","A course nobody pays for","Every Thursday night, for a year.",[["Sign up",{S:3,m:-2,hl:1}],["Read the book instead",{S:1}]],{if:job}],
["Fame","A million views","Something you posted on Tuesday is everywhere by Friday.",[["Post every single day from now on",{F:3,hl:1,H:-1}],["Enjoy the week, then log off",{F:1,L:1}]]],
["Fame","Forty chairs","A small room, and your name on the poster.",[["Do it every month",{F:2,P:1,hl:1}],["Do it once, for the story",{F:1,A:1}]]],
["Work","The basement office","You haven't talked to anyone since Monday.",[["Join the lunch group",{L:1}],["Enjoy the quiet, learn something",{P:1}]],{if:function(p){ return p.job&&p.job.ppl===0; }}],
["Work","Your project gets picked","They want you to present it on Friday.",[["Present it yourself",{},{odds:.6,win:["You get the raise.",{raise:1,S:1,F:1}],lose:["Your slides froze. You survived.",{S:1}]}],["Share the stage with your team",{L:1,G:1}]],{if:job}],
["Adventure","One-way ticket","A month somewhere you can't speak the language.",[["Go",{m:-4,A:3}],["Not this year",{H:1}]]],
["Adventure","The exchange family","The family you stayed with at 15 invites you back.",[["Go",{m:-2,A:2,L:1}],["Invite them here",{L:2,m:-1.5}]],{need:"exchange"}],
["Impact","Moving day, again","A friend asks for help every Saturday this month.",[["Help",{G:1,L:1,H:-1},{set:"helped"}],["Send pizza",{m:-0.1,L:1}]]],
["Impact","The new kid, grown up","The kid you sat with at lunch runs a small company now. They remember you.",[["Meet for coffee",{L:1,m:5}],["Ask them to speak at your old school",{G:2}]],{need:"newkid"}],
["bill","The deposit","A new place. First month, last month, deposit.",[["Get your own place",{m:-6,P:1,H:1}],["Find a roommate",{m:-2,L:1}]],{if:rents0}],
["bill","Three weddings","Three friends, three weddings, one summer.",[["Go to all three",{m:-5,L:2}],["Pick one",{m:-1.5,L:1}]]],
["Passion","The open mic","They need one more name on the list.",[["Sign up",{},{ask:{Passion:4},odds:.55,win:["They ask you back.",{P:2,F:1}],lose:["Four people clap. One means it.",{P:1}]}],["Bring friends and watch",{L:2}]]],
["Passion","Someone wants to buy it","That instrument hobby. Someone offers you a paid gig.",[["Play it",{P:2,m:1,H:-1},{ask:{Passion:6}}],["Keep it just for you",{P:1,H:1}]],{need:"instrument"}],
["Health","The 6 AM class","Your friend already signed you up.",[["Go for a year",{H:2,m:-1}],["Go once",{H:1}]]],
["Health","Out of breath","You stop halfway up the stairs and laugh. Then you stop laughing.",[["Change how you live",{H:2,hl:1}],["Take the elevator",{P:1,H:-1}]]],
["card","The empty Sunday","A free day, and you don't know what you like to do.",[["Try something new",{P:1}],["Call everyone",{L:1}],["Sleep",{H:1}]]],
["card","The group chat","Everyone your age seems to be doing better.",[["Put the phone down",{H:1}],["Ask one of them how they did it",{},{odds:.5,win:["They're honest. It helps.",{any:1}],lose:["They're not doing better.",{L:1}]}]]],
["card","Same photo","A whole year of pictures and they all look like the same week.",[["Book something",{A:3,m:-3}],["Host something",{L:2,m:-0.5}],["It was a good week",{L:1}]]],
["card","An idea in the shower","You could run this yourself. Nobody will show you how, it costs about twice as much alone, and most people who try lose a lot of it.",[["See what it would take",{start:"self"}],["Write it in a notebook",{P:1}]],{if:function(p){ return !p.biz&&p.m>=5; }}],
["card","Night classes","A two-year program, evenings only.",[["Get the degree",{m:-20,school:1,H:-1},{ask:{t:24,ess:1}}],["Learn it online",{P:1}]],{if:function(p){ return p.edu==="work"&&!p.major; }}],
["Love","The long table","You host dinner. Everybody stays too late.",[["Make it monthly",{L:2,m:-1},{ask:{Love:4}}],["Once is enough",{L:1}]]],
["card","Long days on your feet","You talk to a hundred people a day and know everyone's name.",[["Ask them what they do",{L:1,any:1}],["Save your voice",{H:2}]],{if:function(p){ return p.job&&p.job.ppl===2; }}],
["Impact","A little brother or sister","A youth program needs people for two hours a week.",[["Sign up",{G:2,hl:1},{set:"youth"}],["Donate",{G:1,m:-0.5}]]],
["coin","The raise talk","You've practiced it in the shower.",[["Ask for it",{},{odds:.6,win:["They say yes.",{raise:1,S:1}],lose:["Not this year. Ask again.",{P:1}]}],["Wait until they notice",{L:1}]],{if:job}],
["coin","A weekend job","Saturdays, cash, for a year.",[["Take it",{m:8,hl:1,H:-1}],["Keep your weekends",{L:1,H:1}]]],
["coin","The hot tip","A friend made a lot of money in a month. You could put in $5,000.",[["Put it in",{},{odds:.35,win:["It goes up five times. You get out in time.",{m:20}],lose:["It's gone, and so is the friend's advice.",{m:-5}]}],["Put it in an index fund instead",{m:3}]]],
["coin","Tax refund","A letter from the government, and it's good news.",[["Save it",{m:2}],["Fly somewhere",{A:1}],["Pay for everyone's dinner",{L:1}]]],
["Work","The big deal","The best client you've ever had wants an answer this month. It'll take every night.",[["Go all in",{hl:1},{odds:.5,win:["They sign!",{m:18,S:2}],lose:["They go with someone else.",{H:-1}]}],["Keep it a normal month",{L:1}]],{if:swings}],
["Work","The dry spell","Four months without a sale.",[["Keep calling",{},{odds:.55,win:["Three deals in one week.",{m:12,raise:1,S:2}],lose:["Five months.",{m:-4,H:-1}]}],["Find something steadier",{newjob:1}]],{if:swings}],
["Work","2 AM","Something broke, and you're the one who gets the call.",[["Fix it",{raise:1,S:1,H:-1}],["Teach the others so it isn't always you",{G:1,L:1}]],{if:is("software","analyst","nurse","doctor","electric")}],
["Work","Saturday night, again","Your friends are at a party. You're at work.",[["It's a good crew here",{L:1,m:1}],["Swap shifts and go",{L:2,m:-.3}]],{if:is("chef","barista","nurse","hair","police","truck")}],
["Work","The audition line","Two hundred people, four minutes each.",[["Do it your own way",{},{odds:.5,win:["They stop writing and look up.",{S:2,F:2}],lose:["\"Thank you. Next.\"",{S:1}]}],["Calm down the nervous one behind you",{G:1,L:1}]],{if:is("actor","singer")}],
["Work","The comments","Nine hundred kind ones. You've read the other one forty times.",[["Stop reading them",{H:1,P:1}],["Answer every single one",{F:3,H:-1}]],{if:star}],
["Work","Nine cities, eleven days","Your bag hasn't been unpacked since March.",[["Give every city everything",{F:2,S:1,H:-1}],["Skip one, and go home for a night",{L:2,m:-2}]],{if:is("singer","athlete")}],
["Work","The critic in the corner","She hasn't smiled since the soup.",[["Send out a dish nobody ordered",{},{odds:.5,win:["She gives it half a page.",{F:3,raise:1}],lose:["She writes about the salt.",{S:1}]}],["Cook the menu, perfectly",{S:2}]],{if:is("chef")}],
["Work","Two sunrises","You chase the morning west, and the sun comes up twice.",[["Tell the whole plane to look",{G:1,L:1}],["Keep this one for yourself",{P:2}]],{if:is("pilot")}]
],
[ // 36 to 54
["Love","The school play","2 PM on a Tuesday. Your kid has one line.",[["Be there",{L:2,m:-0.3},{ask:{t:16}}],["Ask for the video",{m:3,L:-1}]],{if:kid}],
["Love","A question at bedtime","\"Why are you always tired?\"",[["Change your week",{L:1,H:1,hl:1}],["Read one more story",{L:1}]],{if:kid}],
["Love","A table for two","You and TA haven't been out alone in a year.",[["Book a weekend away",{L:2,m:-1.5},{ask:{t:18}}],["Cook at home, phones off",{L:1}]],{if:home}],
["Love","Your people","You've got a key to three friends' homes.",[["Start a yearly trip",{L:2,A:1,m:-1.5},{ask:{t:26,Love:6}}],["Be the one they call",{L:1,G:1}]],{if:solo}],
["Love","The anniversary","Your parents' big party is far away, in your busiest week.",[["Go",{m:-3,L:2},{ask:{t:24}}],["Send flowers, finish the project",{m:3,P:1}]]],
["Love","A hospital visit","A parent needs a small operation. It goes well.",[["Stay the whole month",{L:2,m:-6},{ask:{t:32,ess:1}}],["Visit on weekends",{L:1}]]],
["Work","The other office","They need someone to open it, in another city.",[["Go and build it",{S:3,m:10,L:-1,H:-1}],["Stay",{L:1}]],{if:staff}],
["Work","Sunday emails","They come at 9 PM.",[["Answer them",{m:5,H:-1}],["Stop answering",{},{odds:.65,win:["Nothing happens. Nothing at all.",{H:1,L:1}],lose:["You miss the bonus.",{m:-5,H:1}]}]],{if:staff}],
["Work","Under new owners","Your company is sold. New owners, new plans.",[["Look for something new",{newjob:1,m:8}],["Wait and see",{},{odds:.5,win:["They like you.",{raise:1,S:1}],lose:["Your team is cut in half.",{raise:-1}]}]],{if:staff}],
["Work","The young one on your team","They remind you of you.",[["Teach them",{G:1,S:1},{set:"taught"}],["Give them the hard work",{m:5}]],{if:job}],
["Health","Annual checkup","The doctor looks at the chart, then at you.",[["Start running",{H:2,L:-1}],["Fix your sleep",{H:1}],["Come back next year",{P:1}]]],
["Health","The back","You bent down to tie a shoe.",[["Physical therapy",{H:3,m:-3},{ask:{t:8}}],["Rest a week with a pile of books",{H:1,P:1,m:-0.5}],["Ignore it, the trip is on Friday",{A:2,H:-1}]]],
["bill","The kitchen floor","There's water, and it isn't from the sink.",[["Fix it properly",{m:-7}],["Fix it yourself",{},{odds:.5,win:["It holds!",{P:1,m:-0.5}],lose:["It doesn't hold.",{m:-14}]}]],{if:owns}],
["bill","The bigger house","The bank says yes.",[["Go and look",{house:1}],["Stay where you are",{A:1}]],{if:function(p){ return p.home&&p.home.id!=="big"; }}],
["Passion","The back room","There's a room full of boxes.",[["Give it to the thing you love",{P:2,m:-1}],["Make it a guest room",{L:1}]]],
["Passion","The dusty case","In the back of a closet you find the thing you loved at 12.",[["Open it",{P:2}],["Give it to a kid who'll use it",{G:2},{ask:{t:0}}]]],
["Impact","The one you helped move","Your old friend calls. They have a spare office, and a favor to return.",[["Use the office",{m:10,L:1}],["Pass the favor on",{G:2}]],{need:"helped"}],
["Impact","Better than payday","You help someone younger get their first yes.",[["Do it again",{G:2,hl:1}],["Smile all the way home",{G:1}]]],
["Impact","Coach wanted","The town team has twelve kids and no coach.",[["Say yes",{G:2,hl:1}],["Buy the jerseys",{G:1,m:-1.5}]]],
["Adventure","Two-week road trip","No plan. One bad motel. The best stories.",[["Go",{m:-4,A:2,L:1},{ask:{t:32}}],["Maybe next year",{H:1}]]],
["Adventure","The class reunion","Twenty-five years. The name tags help.",[["Go",{L:1,A:1,m:-1}],["Look at the photos",{P:1}]]],
["card","An idea that won't leave","You've thought about it for ten years. Alone it costs about twice as much, with no one ahead of you.",[["See what it would take",{start:"self"}],["Not with these bills",{L:1}]],{if:function(p){ return !p.biz&&p.m>=15; }}],
["card","Three years","You run into an old friend and realize you haven't called anyone in three years.",[["Call one person a day",{L:2,hl:1}],["Like all their photos",{L:1}]]],
["card","Finally, a hobby","Someone hands you a paddle, a brush or an oven mitt.",[["Get good at it",{P:1,H:1}],["Get everyone to do it with you",{P:1,H:1,L:1,m:-1.5}]]],
["coin","The yearly review","They like you. They'd like you even more on two more projects.",[["Say yes to both",{raise:1,S:3,hl:1,H:-1}],["Say yes to one",{raise:1,S:1}],["Say you're full",{L:1,H:1}]],{if:job}],
["coin","The savings plan","You finally sit down and look at the numbers.",[["Put it where you can't touch it",{m:12}],["Spend some of it on the people you love",{m:-5,L:2}]]],
["coin","Someone offers to buy your car","It's old, it's ugly, and they really want it.",[["Sell it",{m:6}],["Give it to your cousin",{G:1,L:1}]]],
["coin","Work less?","You could go down to four days a week, for less money.",[["Do it",{raise:-2,less:8,H:1}],["Keep the pay",{m:4}]],{if:job}],
["Work","The big deal","A client worth a whole year of work. It'll take every weekend this summer.",[["Go all in",{hl:1,L:-1},{odds:.55,win:["They sign!",{m:45,S:2}],lose:["They go with someone else.",{H:-1}]}],["Let it go",{L:1}]],{if:swings}],
["Work","Old clients","People you helped ten years ago send you their kids.",[["Take care of them",{m:15,G:1}],["Pass them to someone new",{G:2}]],{if:function(p){ return swings(p)&&p.exp>8; }}],
["Work","The kid in the back row","One of them writes to you, years later.",[["Write back",{L:1,G:1}],["Read it to the new people",{G:2}]],{if:is("teacher","trainer","police","nurse")}],
["Work","The same desk","Third year in a row. The next step isn't open to everyone.",[["Change companies",{newjob:1}],["Enjoy being good at it",{P:1,H:1}],["Become the one they can't replace",{S:3,hl:1,H:-1}]],{if:topped}],
["Work","The letter from a stranger","Something you did at work helped them more than you'll ever know.",[["Pin it above your desk",{G:2}],["Read it out to the whole team",{L:1,G:1}]],{if:job}],
["Work","The follow-up","They loved the last one. Now they want the same thing, only new.",[["Give them what they expect",{m:40,F:1,P:-1}],["Make the one nobody asked for",{P:2},{odds:.45,win:["It's the one they'll remember.",{F:4}],lose:["It's the one you'll remember.",{L:1}]}]],{if:is("singer","actor","creator","chef")}],
["Work","The last kid on the bench","He never asks to play. He never misses practice.",[["Put him in",{G:2},{odds:.6,win:["He scores. His whole family is standing.",{L:2}],lose:["You lose. He thanks you anyway.",{F:-1,L:1}]}],["Win first, then teach him",{S:2,F:1}]],{if:is("coach","athlete")}],
["Fame","The profile","A magazine wants a photo of you at home, with everyone in it.",[["Let them in",{F:3,L:-1}],["Talk about the work instead",{F:1,G:1}]]],
["Fame","Strangers know your name","They stop you at dinner. The food gets cold.",[["Talk to every one of them",{F:2,L:-1}],["Take the table in the back",{L:1,H:1}]],{if:function(p){ return p.pts.Fame>=5; }}],
["Fame","The interview","Twenty minutes, live. They ask who did it with you.",[["Talk about yourself",{F:2}],["Name every one of them",{F:1,L:1}]]],
["Work","Whose name goes on it","The whole team made it. The room is looking at you.",[["\"Thank you, it was a lot of work\"",{F:3,L:-2}],["Read out every name",{L:1,G:1}]],{if:job}],
["Work","The easy way","It would save a month, and nobody would notice. The people who use it would, later.",[["Do it right, and be late",{G:2,raise:-1}],["Ship it",{raise:1,G:-1}]],{if:job}]
],
[ // 54 to 72
["Work","Early retirement","They offer you a deal to leave.",[["Take the money",{m:60,quit:1}],["One more big project",{S:2,F:1,H:-1}]],{if:staff}],
["Work","The new system","Everything you know how to do has a new button.",[["Learn it",{raise:1,S:1}],["Teach what the button can't do",{G:1,S:1}]],{if:job}],
["Work","The name on the door","It's yours for a few more years. Someone younger is ready now.",[["Teach them everything",{G:2}],["Finish what you started",{F:2,L:-1}]],{if:up(2)}],
["Fame","The award","A long dinner, a heavy glass thing and a speech.",[["Give the speech",{F:2}],["Bring up the people who got you here",{F:1,L:1}]],{if:function(p){ return p.pts.Fame>=4; }}],
["Fame","How you did it","Someone thinks people would read a book about you.",[["Write the book",{F:2,P:1,hl:1}],["Tell it to your family instead",{L:2}]]],
["Work","The speech","They ask you to say a few words to the new people.",[["Tell the truth",{G:2}],["Keep it short and make them laugh",{L:2}]],{if:job}],
["Love","The big house","Too many rooms now.",[["Sell it and move closer to the people you love",{sellh:1,L:2}],["Keep it for the holidays",{L:1}]],{if:owns}],
["Love","They visit","The kids come home with laundry and news.",[["Drop everything",{L:2}],["Teach them the recipe",{L:1,G:1}]],{if:kid}],
["Love","Dancing in the kitchen","TA turns the radio up.",[["Dance",{L:1,H:1}],["Sign up for lessons together",{L:2,P:1,m:-1},{ask:{t:14,Health:4}}]],{if:home}],
["Love","The old group","Someone finds everyone's number.",[["Rent a cabin",{L:2,m:-3}],["Weekly call",{L:1}]]],
["Health","Old friends, long walks","Every morning, same corner, 7 AM.",[["Be there every day",{H:2},{ask:{t:14,Health:3}}],["Be there with donuts",{H:1,L:1}]]],
["Health","Dance floor","At a wedding, the band starts your song.",[["Last to sit down",{H:1,L:1},{ask:{Health:4}}],["Get the shy ones to dance",{G:1,L:1}]]],
["Health","The knee","It has opinions about stairs.",[["Get it fixed",{H:2,m:-6},{ask:{t:0}}],["Swim instead",{H:1}]]],
["bill","New roof","The old one had a good run.",[["Do it right",{m:-14}],["Patch it again",{m:-3},{odds:.5,win:["It holds. For now.",{}],lose:["It rains in the bedroom.",{m:-16,H:-1}]}]],{if:owns}],
["bill","A loan for a friend","They need help and they hate asking.",[["Give it, no date",{m:-10,G:2,L:1},{ask:{t:0}}],["Help them make a plan",{G:1}]]],
["Passion","Back to class","You're the oldest student in the room, and the happiest.",[["Stay for the whole program",{P:2,m:-6},{ask:{t:22}}],["One course",{P:1}]]],
["Passion","The first show","Your work, on a wall, with a little card next to it.",[["Invite everyone",{P:1,L:1},{ask:{Passion:9}}],["Give the pieces away",{P:1,G:1}]]],
["Passion","Finish it","The thing you started at 30 is still in the drawer.",[["Finish it",{P:2,hl:1}],["Let it go, lightly",{H:1}]]],
["Impact","The workshop","Teach young people for a season, or take the long cruise?",[["Teach",{G:2}],["Cruise",{m:-8,A:3},{ask:{t:32}}]]],
["Impact","The one you taught","They run the whole department now, and quote you.",[["Go see them speak",{L:1,G:1}],["Ask who they're teaching",{G:2}]],{need:"taught"}],
["Impact","The kid from the program","They're thirty now. They've named a kid after you.",[["Cry",{L:2}],["Start a second group",{G:2}]],{need:"youth"}],
["Impact","The neighbor's groceries","They can't drive anymore.",[["Every Thursday",{G:1,L:1}],["Set up a rota on the street",{G:2,hl:1}]]],
["Adventure","The train across","Four days, one window.",[["Book it",{A:2,m:-3}],["Book it for two",{A:2,L:1,m:-6}]]],
["Adventure","Learning to surf","At this age? At this age.",[["Get in the water",{A:2},{ask:{t:24,Health:5},odds:.7,win:["You stood up!",{H:1}],lose:["You did not stand up.",{H:-1}]}],["Hold the towels, meet the whole beach",{L:2}]]],
["card","A free season","Things can run without you for a while.",[["Take it",{any:2}],["Work through it",{m:15}]],{if:function(p){ return p.biz>=3; }}],
["card","The box of letters","Your whole life, in other people's handwriting.",[["Write back to them",{L:2}],["Read them all, slowly",{P:1,H:1}]]],
["card","The garden, again","Your grandmother's roses are still there.",[["Plant them at your place",{H:1,L:1}],["Open the garden to the street",{G:2}]],{need:"garden"}],
["coin","The number","You add it all up. Is it enough?",[["Work on it for one more year",{m:15,H:-1}],["It's enough",{H:1,L:1}]]],
["coin","The forgotten account","From a job you had at 24.",[["Keep it for later",{m:9}],["Take everyone on a trip",{A:1,L:2,m:-2}]]],
["coin","The kids ask","They'd like to buy a home. Banks are slow.",[["Help them",{m:-30,L:2,G:1},{ask:{t:0}}],["Teach them how you did it",{G:1,L:1}]],{if:kid}],
["coin","Someone wants your advice","They'd pay for it.",[["Charge for it",{m:10}],["Coffee will do",{G:2}]]]
],
[ // 72 to 90
["Love","Slow breakfast","No alarm, warm bread, the whole morning.",[["Ask about their day",{L:1}],["Read the paper out loud",{P:1}]]],
["Love","The family recipe","Write it down, or teach it in person?",[["Write it down",{G:1}],["Teach it",{L:1}]]],
["Love","Full house","Every chair is taken and someone's on the floor.",[["Tell the old story again",{L:1,G:1}],["Let the little ones tell theirs",{L:2}]]],
["Love","Holding hands","The same walk with TA, a little slower.",[["The long way home",{L:1,H:1},{ask:{Health:4}}],["Sit on the bench",{L:1,P:1}]],{if:home}],
["Love","The phone call","Someone you haven't heard from in years.",[["Talk for two hours",{L:2}],["Plan a visit",{L:1,A:1}]]],
["Love","The friend next door","You have a spare key and a signal with the curtains.",[["Tea at four, every day",{L:2}],["Teach them cards",{L:1,P:1}]],{if:solo}],
["Impact","The letter","Someone you once helped writes to say what it meant.",[["Frame it",{G:1,L:1}],["Write one like it to someone else",{G:2}]]],
["Impact","The savings","Keep it safe, or give some away while you can see it used?",[["Give some away",{m:-40,G:3},{ask:{t:0}}],["Keep it safe",{H:1}]]],
["Impact","Story hour","The library needs a voice.",[["Every Wednesday",{G:2}],["Record them at home",{G:1,P:1}]]],
["Impact","Advice","A young one asks what they should do with their life.",[["Ask them questions",{G:2}],["Tell them your mistakes",{G:1,L:1}]]],
["Adventure","One more trip","You go back to the place you always talk about.",[["Go",{A:3,m:-6},{ask:{Health:5}}],["Send the grandkids, get postcards",{G:1,A:1,m:-4}]]],
["Adventure","The hot air balloon","It's on the list.",[["Up",{A:2,m:-0.6},{ask:{Health:4}}],["Wave from below",{L:1}]]],
["Adventure","A new language","Forty words, and one of them is cake.",[["Practice at the bakery",{A:1,L:1}],["Learn it properly, from books",{P:2}]]],
["Passion","Still at it","You're better at it now than you were at 30.",[["One last show",{P:2},{ask:{Passion:12}}],["Play for the neighbors",{P:1,G:1}]]],
["Passion","The first student","They're seven, and they don't practice.",[["Be patient",{P:1,G:1}],["Play it for them",{P:1,L:1}]]],
["Passion","The unfinished one","It doesn't need to be perfect.",[["Finish it",{P:2},{ask:{Passion:8}}],["Leave it for someone to continue",{P:1,G:1}]]],
["Health","Garden club","You came for tomatoes and stayed for the people.",[["Dig",{H:1,L:1},{ask:{Health:4}}],["Bring lemonade for everyone",{G:1,L:1}]]],
["Fame","A bench by the river","The town wants to put a name on it.",[["Let them use yours",{F:2}],["Give them someone else's",{G:2}]]],
["Fame","The clip","They're playing it again, and this time they ask who it was.",[["Do the interview",{F:2}],["Let them wonder",{P:1,H:1}]]],
["Health","The stairs","Still faster than the elevator.",[["Every day",{H:2},{ask:{Health:5}}],["Every other day, with a friend",{H:1,L:1}]]],
["Health","A good night's sleep","Nine hours. A record.",[["Tell everyone",{H:1,L:1}],["Again tonight",{H:2}]]],
["card","What was your favorite day?","Say it out loud to someone in the room.",[["I said it",{any:1}],["I'll keep it to myself",{P:1}]]],
["card","The photo album","You stop at one page for a long time.",[["Call the person in it",{L:2}],["Label them all for the family",{G:2}]]],
["card","The good chair","It fits you exactly.",[["Share it with a cat",{L:1}],["Watch the birds",{A:1}],["Nap",{H:1}]]],
["coin","The will","You sit down with a pen and a cup of tea.",[["Give some now, and watch",{m:-20,G:2}],["Write it all down",{L:1}]]],
["coin","The coin jar","Seventy years of coins, on the kitchen table.",[["Count them with the little ones",{L:1,m:.4}],["Give the jar away",{G:1}]]],
["coin","A big sale in the garage","Everything you don't need, on the lawn.",[["Sell it all",{m:1.5,H:1}],["Take one thing, half price",{L:1,G:1}]]]
],
[ // 90 to 100, only if you kept your health
["Love","The youngest one","A great-grandchild asks if you were ever small.",[["Show them the photo",{L:2}],["Show them on the swing",{A:1,L:1},{ask:{Health:9}}]]],
["Love","The last of the old group","Two of you left, and a lot to laugh about.",[["Call every evening",{L:2}],["Record all the stories",{L:1,G:1}]]],
["Love","Sunday table","They built it longer, so everyone fits.",[["Sit in the middle",{L:2}],["Sit next to the newest person",{L:1,G:1}]]],
["Love","Dancing in the kitchen","TA still leads. TA still gets it wrong.",[["One more song",{L:2}],["Teach the little ones the steps",{L:1,P:1}]],{if:home}],
["Adventure","The sea at 6 AM","You haven't been in for eleven years.",[["All the way in",{},{ask:{Health:9},odds:.6,win:["Cold, perfect, and you scream like a kid.",{A:3}],lose:["A wave wins. You laugh, and then you cough for a week.",{A:1,H:-1}]}],["Up to the knees",{A:1,L:1}]]],
["Adventure","First time on a plane up front","They let you see the cockpit.",[["Pay for the whole family to come",{m:-12,A:1,L:2}],["Go with one old friend",{A:1,L:1}]]],
["Adventure","A road you never took","It's been there the whole time, behind the bakery.",[["See where it ends",{A:2},{ask:{Health:8}}],["Bring the neighbor's dog",{A:1,H:1}]]],
["Passion","A room of your own work","The library hangs up seventy years of it.",[["Make one new thing for it",{P:2},{ask:{Passion:12}}],["Give a piece to everyone who comes",{G:2}]]],
["Passion","Learning at ninety-something","Your teacher is twenty-two.",[["Do all the homework",{P:2}],["Trade lessons",{P:1,G:1}]]],
["Impact","Your name on a door","A small school would like to use it.",[["Pay for the books too",{m:-30,G:3}],["Come and read to them",{G:1,L:1}]]],
["Impact","The whole street asks you","How do you get to this age?",[["Tell them the truth",{G:2}],["Say it's the cake",{L:1,A:1}]]],
["Health","The walking group","You're the oldest by nineteen years.",[["Set the pace",{H:2},{ask:{Health:10}}],["Walk at the back and talk",{H:1,L:1}]]],
["Health","The doctor is surprised","\"Whatever you're doing, keep doing it.\"",[["Keep doing it",{H:2}],["Celebrate with fries",{P:1,A:1}]]],
["card","A reporter calls","They want one sentence about your life.",[["\"I'd do it again.\"",{P:1,L:1}],["Give them two hours",{G:2}]]],
["Fame","The last question","A student is writing about you, and has one question left.",[["Answer it honestly",{F:1,G:1}],["Ask about them instead",{L:2}]]],
["card","The box in the attic","Letters you wrote and never sent.",[["Send them now",{L:2}],["Read them once, and smile",{P:1,H:1}]]],
["card","A free afternoon","Sun on the porch, nothing to do.",[["Invite whoever walks by",{L:1,G:1}],["Not one thing",{H:1,P:1}]]],
["coin","The money that's left","You won't need most of it.",[["Pay for someone's first year of college",{m:-25,G:3}],["Give everyone a little, in envelopes",{m:-10,L:2}],["Leave it in the will",{G:1}]]],
["coin","Your first paycheck","Someone found it framed in the hall. They want to buy it.",[["Sell it",{m:2}],["Hang it back up",{P:1}]]]
]];
/* what a business throws at you. odds come from how you're doing it: with a mentor or alone */
const BZ=[
["The big customer leaves","A third of your sales, gone in one email.",["Call everyone you know",{}],{},{m:-12,biz:-1},["Cut costs and wait",{m:-8}]],
["Wrong order","You bought four hundred of the wrong thing.",["Sell them anyway",{}],{m:12},{m:-16},["Return what you can",{m:-8}]],
["A bad review","It's half true.",["Fix it in public",{}],{biz:1},{biz:-1},["Say sorry quietly",{m:-4}]],
["Your partner quits","They leave on a Friday, with the passwords.",["Rebuild it yourself",{H:-1}],{biz:1},{biz:-1,m:-8},["Pay someone to help",{m:-12}]],
["Everyone says no","Eleven no's this week.",["Make twenty more calls",{}],{biz:1},{L:-1,m:-4},["Take a week off",{H:1,m:-4}]],
["The rent goes up","Your little place is suddenly in a cool neighborhood.",["Move the whole thing",{m:-4}],{biz:1},{biz:-1,m:-8},["Pay it",{m:-12}],"place"],
["A chance to grow","A big order, three times your usual size.",["Say yes",{m:-4}],{biz:2,m:8},{biz:-1,m:-12},["Say not yet",{any:1}]],
["Doubt","It's 2 AM. Is this worth it?",["Talk to someone who's done it",{}],{biz:1,H:1},{H:-1},["Sleep on it",{H:1}]]
];
/* The businesses you can start. The rules for them are in rules.js.
   m: what it takes to start, in thousands (with a mentor; alone it's double). h: hours a week [next to a job, the same once it runs well, full time, full time once it runs well]
   y: how well it pays, g: how fast it grows, top: how big it can get (2 to 10), v: how much a year can swing. young: for before 18
   ask: life points it needs. exp: years in one job. tech: you studied it or do it for a living. place: it pays rent */
const BIZ=[
 {id:"lawns",t:"Lawn mowing round",s:"Lawns",m:.15,h:[4,4,30,24],y:.7,g:1.1,top:4,v:.1,young:1,n:"Six neighbors, one borrowed mower."},
 {id:"market",t:"Weekend market table",s:"Market",m:.45,h:[6,6,34,28],y:.85,g:1,top:5,v:.2,young:1,n:"You make it all week and sell it on Saturday."},
 {id:"resale",t:"Online resale shop",s:"Resale",m:1,h:[5,5,38,28],y:1,g:1,top:6,v:.3,young:1,n:"Buy it cheap, clean it up, take a good photo."},
 {id:"service",t:"Local service",s:"Service",m:3,h:[8,6,40,30],y:.7,g:1.25,top:6,v:.1,n:"Cleaning, moving, tutoring. Quick to start, and it stays small."},
 {id:"team",t:"Team business",s:"Team",m:5,h:[10,6,44,22],y:1,g:1,top:10,v:.15,ask:{Love:5},n:"You bring in people and teach them. Slow for years, then it needs you less."},
 {id:"studio",t:"Creative studio",s:"Studio",m:6,h:[12,10,42,32],y:.8,g:1,top:7,v:.25,ask:{Passion:8},n:"The thing you love, with invoices."},
 {id:"advice",t:"Consulting",s:"Consulting",m:4,h:[10,8,38,24],y:1.25,g:1,top:8,v:.25,exp:8,n:"People pay for what you learned at work."},
 {id:"online",t:"Online shop",s:"Shop",m:9,h:[10,7,44,28],y:1,g:.95,top:9,v:.35,n:"Most of it happens after dinner."},
 {id:"app",t:"Software company",s:"Software",m:14,h:[18,12,60,36],y:1.7,g:.8,top:10,v:.6,tech:1,n:"Nothing for a long time. Then maybe a lot."},
 {id:"cafe",t:"Cafe",s:"Cafe",m:40,h:[26,16,60,38],y:1.5,g:1.1,top:8,v:.2,ask:{Health:3},place:1,n:"Rent, coffee and 5 AM. Hard to do next to a job."}];
/* small things that happen to people with no time left */
/* Real marriage: the spouse's own events, for ties.js. us: their heart. ut: more time for them from now on. No TA in a title or a choice, so stories read well later */
const working=function(p){ return p.ch<5&&(p.job||p.biz); }, older=function(p){ return p.ch>3; };
const TIES={spouse:{ev:[
["Us","Not your kind of Saturday","It's the thing TA loves, all day long, and you're invited.",[["Go, and ask questions",{us:3},{ask:{t:14}}],["Keep your Saturday",{us:-2,P:1}]]],
["Us","Your anniversary","You remember at four in the afternoon.",[["A real dinner, and a letter",{us:3,m:-.4},{ask:{t:10}}],["Say you'll celebrate next week",{us:-2,H:1}]]],
["Us","The dishes","Somebody always does them. TA has started counting.",[["Take over the kitchen",{us:3},{ask:{t:14}}],["Pay someone to clean",{us:2,m:-4}],["Say you'll do it later",{us:-2,P:1}]]],
["Us","An offer in another city","TA got the job of a lifetime. It's a plane ride away.",[["Move, and start over there",{us:6,L:-1,raise:-1}],["Ask them to turn it down",{us:-4,L:1}]],{if:working}],
["Us","The mother-in-law","TA's mother is sick, three hours from here.",[["Go together",{us:4,m:-2},{ask:{t:14,ess:1}}],["Stay and hold down the house",{us:-1,H:1}]]],
["Us","The credit card bill","TA found it first.",[["Cancel the fun things",{us:3,P:-1}],["Say it's nothing",{P:1},{odds:.5,win:["It passes, this time.",{}],lose:["It wasn't nothing. Now there are two problems.",{us:-5}]}]]],
["Us","One more email","TA stopped talking ten minutes ago. You just noticed.",[["Phone in the drawer, every night",{us:3,raise:-1}],["Finish the email",{us:-2,raise:1}]],{if:working}],
["Us","The big idea","TA wants to try something of their own. It needs your savings.",[["Back it",{us:5,m:-12}],["Maybe next year",{us:-2}]]],
["Us","An ordinary Tuesday","Nothing is wrong. You and TA just haven't really talked since spring.",[["Talk until midnight",{us:3,H:-1}],["Go to sleep",{us:-1,H:1}]]],
["Us","Two tickets","TA left the tab open on your screen.",[["Go, just the two of you",{us:4,A:1,m:-5},{ask:{t:20}}],["A picnic in the park",{us:1}]]],
["Us","The birthday","TA said \"nothing special\". You've heard that before.",[["Plan the whole day",{us:3,m:-1},{ask:{t:12}}],["A cake from the corner store",{us:-1}]]],
["Us","Same kitchen, all day","You and TA are both home now. It's a small kitchen.",[["Find something to do together",{us:3},{ask:{t:20}}],["Each get a hobby",{us:-1,P:1}]],{if:function(p){ return p.ch>4; }}],
["Us","The waiting room","TA is scared, and says it's nothing.",[["Go to every appointment",{us:4},{ask:{t:14}}],["Call after each one",{us:-1}]],{if:older}]
],
/* a fight says what it's about: the thing that hurt most lately */
fight:{time:"\"We live in the same house and I never see you.\"",hours:"\"You married your job.\"",money:"\"Every letter is a bill, and I open them alone.\"",things:"\"When did you last do something because I love it?\""}}};
const FULL=[
["Love","The friend who stopped asking","They used to call every Friday.",[["Call them now, from the car",{L:1}],["Next month, for sure",{L:-1,m:2}]]],
["card","Dinner at the desk","Third time this week.",[["Go home and cook",{H:1}],["Finish the work",{m:2,H:-1}]]],
["Passion","Dust","The thing you love is under a pile of laundry.",[["Ten minutes before bed",{P:1}],["Sell it",{m:1.5,P:-1}]]],
["Adventure","Eleven days","That's how much vacation you didn't take.",[["Take one long weekend",{A:1,m:-.8}],["Get paid for them",{m:3}]]],
["Love","Nine minutes into the film","You're asleep on the sofa.",[["Go to bed",{H:1}],["Watch it to the end, together",{L:1}]]],
["Impact","A ride at five","Your neighbor needs one. You have a call at five.",[["Move the call",{G:1,m:-.8}],["Keep the call",{m:1}]]],
["Health","Four hours","That's what your watch says you slept. It made a sad little face.",[["Phone in the kitchen tonight",{H:1}],["One more email",{m:2}]]]];
const MEET=["at a dinner you almost skipped","at a workshop you signed up for by mistake","on a delayed flight","through a customer who likes you","in line for coffee","at a neighbor's barbecue"];
/* chance of meeting someone, from the life they're living */
function meetOdds(p){ let b=.35,why="You're out and about"; if(p.college&&!p.grad) why="Campus is full of people"; else if(p.job){ b=[.2,.35,.5][p.job.ppl]; why=["You're at a desk most of the day","You work with a team","Your work puts you in front of people"][p.job.ppl]; } else if(p.biz) why="You run your own days"; if(p.biz){ b+=.15; why+=", and your business opens doors"; } return {p:b,why:why}; }
const bizOdds=function(p){ return p.how==="mentor"?.75:.45; };
/* What just happens. [icon, title, text, effects, options] */
const own=function(p){ return !!p.home; }, rents=function(p){ return !p.home; }, aged=function(p){ return (p.ch-1)*18+p.pos; }, grown=function(n){ return function(p){ return p.born.some(function(b){ return aged(p)-b>=n; }); }; };
const HAP=[null,
[
["Health","The broken arm","You fell off the wall you were told not to climb. The whole class signs the cast.",{H:-1,L:1}],
["Love","A new baby at home","You're not the youngest anymore.",{L:1}],
["card","Snow day","No school. The hill behind the houses is perfect.",{H:1,L:1}],
["Adventure","The raffle","You never win anything. Today you win a bike.",{A:1,H:1}],
["Health","Chicken pox","Two weeks at home with a stack of comics.",{H:-1,P:1}],
["Love","A dog follows you home","He stays eleven years.",{L:2}],
["Passion","The substitute teacher","For one month, someone makes you love a subject you hated.",{P:1}],
["Passion","Glasses","The board had words on it all along.",{P:1,H:1}],
["Adventure","The bus breaks down","Four hours by the road with your whole class. Best day of the year.",{A:1,L:1}],
["coin","Found money","Twenty dollars on the sidewalk, and nobody around.",{m:.02,A:1}],
["Love","Cousins for the summer","Six of you, one room, no bedtime.",{L:1,A:1}],
["Passion","The good seat","You sit next to the kid who draws. By June you both do.",{P:1,L:1}],
["Impact","Picked first","Someone picks you first. Next time you pick the kid who never is.",{G:1,L:1}],
["Adventure","The night outside","A tent in the yard, a flashlight, and something that was probably a cat.",{A:2}]
],
[
["Work","The season is cancelled","Every date on the poster gets a line through it.",{pw:-4,H:-1},{if:star,by:"cut"}],
 ["Work","Your voice in an elevator","Something you made is playing, and a stranger is humming along.",{pw:4,F:1},{if:star}],
 ["Work","Laid off","It's a video call and it lasts six minutes. The next job takes four months to find.",{pw:-4,H:-1},{if:staff,by:"cut"}],
["Work","Your boss quits","Someone has to run the team on Monday. They all look at you.",{raise:1,S:1},{if:staff}],
["Fame","Right place, right camera","You're in the back of a photo that the whole country shares.",{F:1}],
["Health","Hurt at work","It takes one second, and then six weeks at home.",{H:-1,pw:-1},{if:risky,by:"hurt"}],
["coin","A bonus","The company had a good year, and for once they share it.",{pw:1.5},{if:job}],
["coin","Your aunt's envelope","She sold her apartment and moved to the beach. You get a little money and a very bad painting.",{m:12}],
["bill","The rent goes up","Three hundred more a month, starting on the first.",{m:-3.6},{if:rents}],
["Adventure","Overbooked","They need one volunteer. You get a hotel, a voucher and a strange city.",{A:2,m:.6}],
["Passion","Ten thousand views","You posted it for four friends.",{P:2}],
["Love","Table nine","They seat you next to a stranger at a wedding. Years later you'll be at theirs.",{L:2}],
["Health","The long flu","Three weeks. You finish every show there is.",{H:-1}],
["Impact","The umbrella","A stranger hands you theirs and runs. You've done the same ever since.",{G:1}],
["Health","The bike lane","They paint one from your door to your work. You sell the bus pass.",{H:1,m:.5}],
["Love","The neighbor who cooks","She always makes too much, and she always knocks.",{L:1,H:1}],
["Passion","Someone remembers","A stranger stops you. They still think about the thing you made.",{P:2}]
],
[
["Work","The phone stops ringing","Last year everyone wanted you. This year they want someone new.",{pw:-6,H:-1},{if:star,by:"cut"}],
 ["Work","Laid off, with bills","Eleven years, one meeting. It takes half a year to find the next one.",{pw:-6,H:-1},{if:staff,by:"cut"}],
["Work","A very good year","The bonus is bigger than your first salary felt.",{pw:3},{if:job}],
["Work","Your name comes up","Two companies call in the same week. Yours finds out, and says thank you properly.",{raise:1,F:1},{if:up(1)}],
["Fame","A question on a quiz show","The answer is you. Somebody gets it right.",{F:1},{if:function(p){ return p.pts.Fame>=4; }}],
["bill","The storm","A tree lands on the roof. Everyone's fine. The roof isn't.",{m:-7},{if:own}],
["coin","The new train station","It opens at the end of your street. Everyone's home is worth more, yours too.",{hv:12},{if:own}],
["coin","A bad year for houses","Homes on your street sell for less. You still live there, so you make dinner.",{hv:-12},{if:own}],
["Health","Two weeks of waiting","The doctor wants one more test. It's nothing. You walk home the long way.",{H:1,L:1}],
["Love","The trampoline","One kid, one ankle, one long night in the emergency room.",{m:-2,L:1},{if:kid}],
["coin","The painting from your aunt","It was never bad. Someone at a fair knows exactly who made it.",{m:35}],
["Love","Three days without power","You play cards with neighbors you'd never met.",{L:1,G:1}],
["Love","Same table, ten years later","Your old friends all make it, for once. Nobody looks at a phone.",{L:2}],
["Love","A drawing on the fridge","Everyone in it is holding hands, and you're the tallest.",{L:1},{if:kid}],
["Health","The back goes out","You were picking up a sock.",{H:-1,m:-1}],
["Adventure","The wrong train","You wake up at the sea. You stay for lunch.",{A:2}]
],
[
["Love","They hand you someone very small","You're a grandparent.",{L:2},{if:grown(24)}],
["Work","Pushed out","They call it a new direction. You're 50-something, and it takes a while.",{pw:-7,H:-1},{if:staff,by:"cut"}],
["coin","The market falls","You read the number once and close the laptop.",{mp:-14},{if:function(p){ return p.m>40; }}],
["coin","The market has a great year","You did nothing. It worked.",{mp:11},{if:function(p){ return p.m>40; }}],
["coin","The old family house","You and your cousins sell it, and take one doorknob each.",{m:55}],
["coin","Your street is suddenly cool","There's a bakery with a line. Your home is worth more.",{hv:14},{if:own}],
["Impact","Someone says your name on stage","\"The person who first believed in me.\" You're in row twelve.",{G:1,F:1}],
["Love","A number you don't know","It's your best friend from school. You talk until the battery dies.",{L:2}],
["Health","The scan is clear","The doctor smiles before saying anything.",{H:1,L:1}],
["Adventure","The radio quiz","You knew the answer. You win a week in the sun.",{A:2}],
["Passion","The old recording","Someone finds a tape of you at nineteen. You were good.",{P:2}],
["Work","It still works","Something you made at work twenty years ago is still helping people. Someone tells you at a bus stop.",{G:1,F:1},{if:function(p){ return p.exp>15; }}],
["Work","The skill nobody else has","The system crashes, and only you remember how it works.",{raise:1,S:1},{if:job}]
],
[
["Health","New lenses","They fix your eyes on a Monday. Blue is so blue.",{P:1,A:1}],
["Love","Four generations","The baby falls asleep on your arm, and your arm falls asleep too.",{L:2},{if:grown(46)}],
["coin","The market falls","You've seen this before. You put the kettle on.",{mp:-12},{if:function(p){ return p.m>40; }}],
["Love","Visitors from far away","They were only passing through. They stay a week.",{L:2}],
["bill","The storm","The old tree finally comes down, on the garage.",{m:-6},{if:own}],
["card","Snow day","Nobody can get out. The whole street brings soup.",{H:1,L:1}],
["Passion","Your song","It comes on in the supermarket. You dance by the oranges.",{P:1,L:1}],
["coin","A check in the mail","An old insurance policy you'd forgotten.",{m:6}],
["Impact","The bench","The street gets together and puts your name on one.",{G:2}],
["Adventure","A window seat","Someone gives you theirs. You see the whole coast.",{A:1}],
["Health","First to finish","The walking group makes you captain.",{H:1}]
],
[
["Love","A new baby has your name","The first one in ninety years.",{L:2}],
["Health","A slow winter","You mostly look at the snow. It's good snow.",{H:-1,P:1}],
["Love","The whole family in one photo","The photographer has to stand in the road.",{L:2}],
["Adventure","A comet","You saw it once before, as a kid. Almost nobody can say that.",{A:2}],
["Passion","Someone hums it","A stranger on the bus, and it's yours.",{P:2}],
["Impact","A card from a grown-up","You taught them to read.",{G:2}],
["bill","The hearing aids","Now you can hear what they say about you.",{m:-4,L:1}],
["card","A birthday parade","The fire truck comes too.",{L:1,A:1}]
]];
/* Homes. v: price in thousands of today's dollars. A typical US home sold for $409,400 in November 2026 (National Association of Realtors).
   First-time buyers usually put 10% down (NAR 2025). A 30-year loan was 7.15% in December 2026 (Freddie Mac), which we count as 4.6% after inflation,
   because all money here is today's money. Rents, upkeep and the other prices are our own estimates, for the game. */
/* Other players. TA is their name. What you do reaches the other person as a card, on their screen, before their next roll. The rules are in game.js (other people) */
const SOC={
letters:["\"I found a photo of us today. Your hair! I laughed for an hour.\"","\"You said something years ago and I still use it. I never told you.\"","\"Nothing special. The coffee was good, and I thought of you.\"","\"I'm having a strange year. You're the one I wanted to tell.\"","\"I heard what you did. I'm telling everyone I know you.\"","\"Do you still do that thing you loved? Please say yes.\""],
trips:["TA has two tickets for the night train, and your name is on one.","TA knows a lake with no signal, and has already packed for two.","TA is standing outside with the engine running. \"Get in. I'll explain later.\""],
/* [what you do, what they see, the words, what it costs them] */
pranks:[["Sign someone up for karaoke","Your name is on the list","Karaoke, song four. Somebody signed you up, and TA is filming.",{P:-1}],["Set someone's alarm to 4 AM","4:00 AM","Your alarm plays a trumpet. There's a note from TA: \"Good morning!\"",{H:-1}],["Send forty pizzas to someone's door","Forty pizzas","To be paid at the door. TA says hi.",{m:-.6}],["Bring back someone's school nickname","The nickname is back","It took you ten years to make people forget it. It took TA one dinner.",{F:-1}]],
loan:[0,.1,3,15,25,20,10], trip:[0,0,1,3,4,3,2]};
/* The big ones, from 54 on: more points than anything before, and they ask for whole weeks, or a lot of money, or both.
   Someone who still works rarely has the hours; someone who only ever worked rarely has the money. [title, effects, cost in thousands, free hours a week] */
const BUYS={4:[["Walk across a whole country",{A:5,H:1},15,42],["A year around the world, now, not later",{A:6,L:1},120,44],["Build a boat in the garage, then sail it",{P:5,A:2},45,38],["The studio you drew on napkins",{P:6},140,32],["Coach the kids nobody else coaches",{G:5,L:1},3,36],["Be there every day for the people you love",{L:5},0,42],["A house where the whole family fits",{L:6},380,14],["Pay for ten kids to go to college",{G:7},500,8],["A wing of the hospital, with your name on it",{G:9,F:5},1300,12]],
5:[["See every place on the old list",{A:6,P:1},140,42],["The night train, one suitcase, no ticket back",{A:4,L:1},14,38],["Lessons in the thing you never dared",{P:4},12,32],["Write it all down, for whoever comes next",{P:3,F:2},2,36],["Open your kitchen to the whole street on Sundays",{L:3,G:2},8,30],["A big table by the sea, every summer",{L:6,H:1},360,20],["The best doctors, and a garden",{H:5},240,16],["Give your town a library",{G:8,F:3},900,16],["A foundation that goes on without you",{G:9,F:6},1900,16]]};
const HOMES=[
 {id:"condo",t:"Small condo",v:300,n:"Two rooms, thin walls, ten minutes from everything.",fx:{A:1}},
 {id:"fixer",t:"Old house that needs work",v:260,n:"Cheap for a reason. There go your weekends.",fx:{P:1},fix:1},
 {id:"house",t:"Family house",v:410,n:"Three bedrooms and a yard. About what a typical US home costs.",fx:{L:1}},
 {id:"two",t:"Two-family house",v:560,n:"Live downstairs, rent out upstairs.",fx:{},up:21},
 {id:"big",t:"Big house",v:850,n:"A room for everything, and a lot of windows to clean.",fx:{L:1,P:1}}];
const LETS=[
 {id:"studio",t:"Studio near the college",v:220,r:18,n:"Small, easy to rent, new tenants every year."},
 {id:"flat",t:"Two-bedroom apartment",v:310,r:25,n:"Families stay longer."},
 {id:"cabin",t:"Cabin by the lake",v:270,r:20,n:"Guests in summer, you in winter.",fx:{A:1}}];
const REN=[
["bill","The tenant moves out","Two months pass before anyone new calls. The loan doesn't wait.",{mo:-2}],
["coin","The dream tenant","Pays on the first, waters the plants, fixes the tap.",{mo:.5,H:1}],
["bill","No hot water","The heater dies on the coldest day of the year, and it's yours to replace.",{m:-2.4}],
["coin","The neighborhood takes off","A park, a cafe, a line for the cafe. You can ask for more.",{rr:10,rv:10}],
["Love","A card from your tenant","They had a baby there. They'd like to stay.",{L:1,mo:1}],
["bill","The roof up there","It's your roof too.",{m:-8}]
];
const RC=[
["bill","The rent is late","Your tenant lost their job. They ask for two months.",[["Give them time",{mo:-2,G:2},{odds:.65,win:["They pay back every dollar.",{mo:2,L:1}],lose:["They move out, very sorry.",{mo:-1}]}],["Ask them to leave",{mo:-1,L:-1}]]],
["coin","Time to renew","The lease is up. Places nearby go for more now.",[["Raise the rent",{},{odds:.55,win:["They sign.",{rr:10}],lose:["They leave. Two months empty.",{mo:-2,rr:5}]}],["Keep it the same for a good tenant",{G:1,L:1}]]],
["bill","2 AM, a burst pipe","\"Hi, sorry to call so late.\"",[["Go and fix it yourself",{H:-1,m:-.3}],["Call a plumber",{m:-1.4}],["Pay someone to look after the place from now on",{m:-.8,mg:1},{if:function(p){ return p.rental&&!p.rental.mg; }}]]],
["coin","Someone wants to buy it","They stand in the kitchen and name a number.",[["Sell it",{sellr:1}],["Keep it",{P:1}]]],
["coin","Short stays?","Travelers pay more than a tenant. They also lose the keys.",[["Try it for a year",{hl:1},{odds:.55,win:["Full all summer.",{mo:5}],lose:["Two good months and one party.",{mo:-2}]}],["One tenant, one lease",{H:1}]]]
];
return {SOC:SOC,BUYS:BUYS,TIES:TIES,BIZ:BIZ,FULL:FULL,HAP:HAP,REN:REN,RC:RC,HOMES:HOMES,LETS:LETS,LAY:LAY,MAJORS:MAJORS,JOBS:JOBS,CAR:CAR,HOURS:HOURS,OPEN:OPEN,EARLY:EARLY,KIN:KIN,kin:kin,at:at,PPL:PPL,NAMES:NAMES,EV:EV,BZ:BZ,MEET:MEET,meetOdds:meetOdds,bizOdds:bizOdds};
})();
