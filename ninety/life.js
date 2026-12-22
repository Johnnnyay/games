/* Ninety: what can happen in a life. Jobs, majors, events and the odds. Content only, no drawing.
   Event: [icon, title, text, choices or one result, options]
   Choice: [label, effects, extra]   extra: odds + win/lose [text, effects], set (remember it), say (a line for the end)
   Effects: L P A H G = Love Passion Adventure Health Giving, m money, biz business level, any pick an area,
            hl hours lost next chapter, raise, newjob pick a new job, school finish a degree
   Options: if(p) only when true, need: a remembered choice (these come up more often) */
"use strict";
const NL = (function(){
const LAY={full:[null,
 ["Love","card","Passion","card","Adventure","coin","Love","Giving","card","Health","card","coin","Passion","card","Love","Adventure","card","cake"],
 ["card","Love","card","grad","Mentor","coin","Work","Love","card","Passion","Health","coin","Mentor","Love","card","bill","Adventure","cake"],
 ["Work","Love","Health","Mentor","bill","coin","Passion","card","Love","Giving","Mentor","coin","card","Adventure","Love","bill","Work","cake"],
 ["Adventure","Love","Mentor","Work","Health","coin","Passion","card","bill","Giving","Love","coin","Mentor","card","Health","Love","card","cake"],
 ["Love","Health","Passion","card","Giving","coin","Adventure","Love","card","Health","Passion","coin","Giving","Love","card","Adventure","card","cake"]],
short:[null,
 ["Love","Passion","Adventure","coin","Giving","card","Health","coin","cake"],
 ["Love","grad","Mentor","coin","Love","card","Mentor","coin","cake"],
 ["Work","Love","Mentor","coin","bill","Love","Mentor","coin","cake"],
 ["Love","Mentor","Health","coin","card","Love","Mentor","coin","cake"],
 ["Love","Health","Passion","coin","Giving","Adventure","card","coin","cake"]]};
const MAJORS={Business:"Money, markets and people",Science:"Code, data and how things work",Arts:"Design, words, film and music","Health & Teaching":"Looking after people"};
/* title, pay each payday, hours a chapter, people: 0 desk, 1 team, 2 clients */
const J=function(t,pay,h,ppl){ return {t:t,pay:pay,h:h,ppl:ppl}; };
const JOBS={none:[J("Barista",2,3,2),J("Electrician",4,5,1),J("Warehouse clerk",3,4,0),J("Sales rep",4,5,2),J("Office assistant",3,4,0),J("Fitness coach",3,4,2),J("Line cook",3,4,1),J("Delivery driver",3,4,0)],
 Business:[J("Accountant",7,5,0),J("Client manager",7,5,2),J("Financial analyst",9,7,1),J("Marketer",6,4,1),J("Real estate agent",7,5,2),J("Insurance analyst",6,4,0)],
 Science:[J("Software engineer",8,6,0),J("Data analyst",7,5,0),J("Product manager",8,6,1),J("Lab researcher",6,5,1),J("Solutions engineer",8,6,2),J("Game developer",7,5,1)],
 Arts:[J("Graphic designer",6,4,0),J("Music teacher",6,4,2),J("Film editor",6,4,0),J("Event planner",7,5,2),J("Copywriter",5,3,0),J("Architect",8,6,1)],
 "Health & Teaching":[J("Nurse",7,5,2),J("Teacher",6,4,2),J("Physical therapist",7,5,2),J("Lab technician",6,4,0),J("School counselor",6,4,2),J("Pharmacist",8,6,2)]};
const PPL=["Mostly at a desk","Works with a team","Meets people all day"];
const NAMES=["Alex","Sam","Riley","Jamie","Robin","Casey","Morgan","Quinn","Avery","Rowan"];
const job=function(p){ return p.job; }, home=function(p){ return p.love===3; }, kid=function(p){ return p.kids>0; }, solo=function(p){ return p.love<2; };
const EV=[null,
[ // 0 to 18
["Love","Sunday kitchen","Your family cooks together every Sunday. You're in charge of...",[["Tasting everything",{L:1}],["Cooking the whole meal",{L:1,P:1,m:-1}]]],
["Passion","The neighbor's instrument","The neighbor is giving away an old instrument.",[["Practice every day",{P:2,L:-1},{set:"instrument"}],["Play when you feel like it",{P:1}]]],
["Adventure","First big trip","Your family is driving to the ocean. Eleven hours in the car.",[["Window seat, all eyes",{A:1}],["Sing with your cousins the whole way",{L:1}]]],
["Health","Team tryouts","Forty kids, twelve spots.",[["Go for it",{},{odds:.55,win:["You made the team.",{H:2}],lose:["Not this year, but you're faster than you were.",{H:1}]}],["Play for fun after school",{H:1}]]],
["Giving","The new kid","Someone new sits alone at lunch.",[["Sit with them",{G:1,L:1},{set:"newkid"}],["Wave, and stay with your friends",{L:1}]]],
["card","A long summer","Three free months.",[["Work at the corner shop",{m:3}],["Summer camp",{A:1,H:1}],["Do nothing, gloriously",{P:1}]]],
["card","Friday night","Your friends are going out. Your project isn't finished.",[["Go out",{L:1}],["Finish it",{P:1}]]],
["card","The big test","Tomorrow. You haven't opened the book.",[["Study all night",{m:1,H:-1},{odds:.7,win:["You passed, with a prize for it.",{m:3}],lose:["You passed, barely.",{}]}],["Sleep and hope",{H:1}]]],
["Love","A fight with your best friend","You both said things.",[["Say sorry first",{L:2}],["Wait for them",{},{odds:.5,win:["They called.",{L:1}],lose:["You drifted apart.",{L:-1}]}]]],
["Passion","The school show","They need someone on stage, and someone behind it.",[["Take the stage",{},{odds:.6,win:["The whole room stood up.",{P:2}],lose:["You forgot a line. Nobody else noticed.",{P:1}]}],["Build the set",{P:1,L:1}]]],
["Health","The bike","Your first real bike. No more training wheels.",[["Down the big hill",{A:1},{odds:.6,win:["Fastest kid on the street.",{H:1}],lose:["A scar with a good story.",{H:-1,L:1}]}],["Around the block, every day",{H:1}]]],
["Giving","Grandma's garden","Your grandmother could use some help this year.",[["Go every weekend",{G:1,L:1},{set:"garden"}],["Go when you can",{L:1}]]],
["Adventure","The exchange program","Three weeks with a family in another country.",[["Go",{A:2,m:-1},{set:"exchange"}],["Host a student instead",{L:1,G:1}]]],
["card","Lemonade stand","You made $4 and drank most of the stock.",[["Do it again tomorrow",{m:2}],["Give it away on a hot day",{G:1}]]],
["Love","Moving day","Your family moves to a new town.",[["Write to your old friends",{L:1}],["Knock on every new door",{A:1,G:1}]]],
["Passion","A teacher who notices","A teacher says you're really good at this.",[["Join the after-school club",{P:2,H:-1}],["Say thanks, keep it a hobby",{P:1}]]],
["card","First paycheck","Your first real pay, in your hand.",[["Save it",{m:2}],["Treat your parents to dinner",{L:2}]]],
["Health","The growth spurt","Nothing fits and you're always hungry.",[["Learn to cook for yourself",{H:1,P:1}],["Snacks",{L:1}]]],
["Adventure","The treehouse","An old tree, a pile of wood, no plan.",[["Build it yourself",{A:1,P:1,m:-1}],["Build it with the neighbors",{L:1,A:1,m:-1}]]],
["Giving","The lost wallet","Forty dollars and an address.",[["Bring it back",{G:1},{odds:.5,win:["They insist you take a reward.",{m:2}],lose:["They cry and hug you.",{L:1}]}],["Hand it in at a shop",{G:1}]]],
["card","First crush","They're at the next locker.",[["Write a note",{},{odds:.5,win:["They write back.",{L:2}],lose:["They laugh, kindly.",{L:1}]}],["Keep it a secret",{P:1}]]],
["card","The library card","You can take ten books home.",[["Travel books",{A:1}],["How-to books",{P:1}]]]
],
[ // 18 to 36
["Love","Roommates","Four people, one bathroom.",[["Family dinner every Tuesday",{L:2,m:-1}],["Headphones and a door sign",{P:1}]]],
["Work","Layoffs","Your company is letting people go.",[["Take the package and find something new",{m:3,newjob:1}],["Take a pay cut and stay",{raise:-1,L:1}]],{if:job}],
["Work","The better offer","More money, and they'd like you to answer at midnight.",[["Take it",{m:4,L:-1,H:-1}],["Pass",{L:1}]],{if:job}],
["Work","The hard client","They've made two people cry this month.",[["Take them on",{},{odds:.55,win:["You win them over. Your boss notices.",{raise:1}],lose:["A long month.",{H:-1}]}],["Let someone else",{H:1}]],{if:function(p){ return p.job&&p.job.ppl===2; }}],
["Work","The basement office","You haven't talked to anyone since Monday.",[["Join the lunch group",{L:1}],["Enjoy the quiet, learn something",{P:1}]],{if:function(p){ return p.job&&p.job.ppl===0; }}],
["Work","Your project gets picked","They want you to present it on Friday.",[["Present it yourself",{},{odds:.6,win:["You get the raise.",{raise:1}],lose:["Your slides froze. You survived.",{P:1}]}],["Share the stage with your team",{L:1,G:1}]],{if:job}],
["Adventure","One-way ticket","A month somewhere you can't speak the language.",[["Go",{m:-2,A:3}],["Not this year",{m:1}]]],
["Adventure","The exchange family","The family you stayed with at 15 invites you back.",[["Go",{m:-1,A:2,L:1}],["Invite them here",{L:2,m:-1}]],{need:"exchange"}],
["Giving","Moving day, again","A friend asks for help every Saturday this month.",[["Help",{G:1,L:1,H:-1},{set:"helped"}],["Send pizza",{m:-1,L:1}]]],
["Giving","The new kid, grown up","The kid you sat with at lunch runs a small company now. They remember you.",[["Meet for coffee",{L:1,m:3}],["Ask them to speak at your old school",{G:2}]],{need:"newkid"}],
["bill","Phone repair","It fell. Again.",{m:-2}],
["bill","The deposit","A new place. First month, last month, deposit.",[["Get your own place",{m:-3,P:1}],["Find a roommate",{m:-1,L:1}]]],
["bill","Three weddings","Three friends, three weddings, one summer.",[["Go to all three",{m:-3,L:2}],["Pick one",{m:-1,L:1}]]],
["Passion","The open mic","They need one more name on the list.",[["Sign up",{},{odds:.55,win:["They ask you back.",{P:2}],lose:["Four people clap. One means it.",{P:1}]}],["Bring friends and watch",{L:1}]]],
["Passion","Someone wants to buy it","That instrument hobby. Someone offers you a paid gig.",[["Play it",{P:2,m:2}],["Keep it just for you",{P:1,H:1}]],{need:"instrument"}],
["Health","The 6 AM class","Your friend already signed you up.",[["Go for a year",{H:2,m:-1}],["Go once",{H:1}]]],
["Health","Out of breath","You stop halfway up the stairs and laugh. Then you stop laughing.",[["Change how you live",{H:2,hl:1}],["Take the elevator",{m:1,H:-1}]]],
["card","The empty Sunday","A free day, and you don't know what you like to do.",[["Try something new",{P:1}],["Call everyone",{L:1}],["Sleep",{H:1}]]],
["card","The group chat","Everyone your age seems to be doing better.",[["Put the phone down",{H:1}],["Ask one of them how they did it",{},{odds:.5,win:["They're honest. It helps.",{any:1}],lose:["They're not doing better.",{L:1}]}]]],
["card","Same photo","A whole year of pictures and they all look like the same week.",[["Book something",{A:2,m:-2}],["Host something",{L:1,m:-1}],["It was a good week",{m:1}]]],
["card","An idea in the shower","You could run this yourself. It'll cost $8, nobody will show you how, and most people who try alone lose a lot of it.",[["Start it on your own",{m:-8,start:"self"},{say:"Started a business alone"}],["Write it in a notebook",{P:1}]],{if:function(p){ return !p.biz&&p.m>=6; }}],
["card","Night classes","A two-year program, evenings only.",[["Get the degree",{m:-4,school:1,H:-1}],["Learn it online",{P:1}]],{if:function(p){ return p.edu==="work"&&!p.major; }}],
["Love","The long table","You host dinner. Everybody stays too late.",[["Make it monthly",{L:2,m:-2}],["Once is enough",{L:1}]]],
["card","Long days on your feet","You talk to a hundred people a day and know everyone's name.",[["Ask them what they do",{L:1,any:1}],["Save your voice",{H:1}]],{if:function(p){ return p.job&&p.job.ppl===2; }}],
["Giving","A little brother or sister","A youth program needs people for two hours a week.",[["Sign up",{G:2,hl:1},{set:"youth"}],["Donate",{G:1,m:-1}]]]
],
[ // 36 to 54
["Love","The school play","2 PM on a Tuesday. Your kid has one line.",[["Be there",{L:2,m:-1},{free:5}],["Ask for the video",{m:1,L:-1}]],{if:kid}],
["Love","A question at bedtime","\"Why are you always tired?\"",[["Change your week",{L:1,H:1,hl:1}],["Read one more story",{L:1}]],{if:kid}],
["Love","A table for two","You and TA haven't been out alone in a year.",[["Book a weekend away",{L:2,m:-2}],["Cook at home, phones off",{L:1}]],{if:home}],
["Love","Your people","You've got a key to three friends' homes.",[["Start a yearly trip",{L:1,A:1,m:-1}],["Be the one they call",{L:1,G:1}]],{if:solo}],
["Love","The anniversary","Your parents' big party is far away, in your busiest week.",[["Go",{m:-2,L:2}],["Send flowers",{m:-1}]]],
["Love","A hospital visit","A parent needs a small operation. It goes well.",[["Stay the whole month",{L:2,m:-2}],["Visit on weekends",{L:1}]]],
["Work","The promotion","A bigger title in another city.",[["Take it",{raise:1,m:3,L:-1,H:-1}],["Stay",{L:1}]],{if:job}],
["Work","Sunday emails","They come at 9 PM.",[["Answer them",{m:3,H:-1}],["Stop answering",{},{odds:.65,win:["Nothing happens. Nothing at all.",{H:1,L:1}],lose:["You miss the bonus.",{m:-1,H:1}]}]],{if:job}],
["Work","Under new owners","Your company is sold. New owners, new plans.",[["Look for something new",{newjob:1,m:2}],["Wait and see",{},{odds:.5,win:["They like you.",{raise:1}],lose:["Your team is cut in half.",{raise:-1}]}]],{if:job}],
["Work","The young one on your team","They remind you of you.",[["Teach them",{G:2},{set:"taught"}],["Give them the hard work",{m:2}]],{if:job}],
["Health","Annual checkup","The doctor looks at the chart, then at you.",[["Start running",{H:2,L:-1}],["Fix your sleep",{H:1}],["Come back next year",{m:1,H:-1}]]],
["Health","The back","You bent down to tie a shoe.",[["Physical therapy",{H:2,m:-2}],["Rest a week",{H:1,m:-1}],["Ignore it",{H:-1}]]],
["bill","Car trouble","Of course it's the week before the trip.",{m:-2}],
["bill","The kitchen floor","There's water, and it isn't from the sink.",[["Fix it properly",{m:-3}],["Fix it yourself",{},{odds:.5,win:["It holds!",{P:1,m:-1}],lose:["It doesn't hold.",{m:-4}]}]]],
["bill","The bigger house","The bank says yes.",[["Buy it",{m:-4,L:2}],["Stay where you are",{A:1}]]],
["Passion","The back room","There's a room full of boxes.",[["Give it to the thing you love",{P:2,m:-1}],["Make it a guest room",{L:1}]]],
["Passion","The dusty case","In the back of a closet you find the thing you loved at 12.",[["Open it",{P:2}],["Give it to a kid who'll use it",{G:2}]]],
["Giving","The one you helped move","Your old friend calls. They have a spare office, and a favor to return.",[["Use the office",{m:3,L:1}],["Pass the favor on",{G:2}]],{need:"helped"}],
["Giving","Better than payday","You help someone younger get their first yes.",[["Do it again",{G:2,hl:1}],["Smile all the way home",{G:1}]]],
["Giving","Coach wanted","The town team has twelve kids and no coach.",[["Say yes",{G:1,H:1}],["Buy the jerseys",{G:1,m:-1}]]],
["Adventure","Two-week road trip","No plan. One bad motel. The best stories.",[["Go",{m:-2,A:2,L:1}],["Maybe next year",{m:1}]]],
["Adventure","The class reunion","Twenty-five years. The name tags help.",[["Go",{L:1,A:1,m:-1}],["Look at the photos",{P:1}]]],
["card","An idea that won't leave","You've thought about it for ten years. It'll cost $8 to try alone, with no one ahead of you.",[["Start it on your own",{m:-8,start:"self"},{say:"Finally started a business alone"}],["Not with these bills",{m:1}]],{if:function(p){ return !p.biz&&p.m>=7; }}],
["card","Three years","You run into an old friend and realize you haven't called anyone in three years.",[["Call one person a day",{L:2,hl:1}],["Like all their photos",{L:0}]]],
["card","Finally, a hobby","Someone hands you a paddle, a brush or an oven mitt.",[["Get good at it",{P:1,H:1}],["Get everyone to do it with you",{P:1,L:1,m:-1}]]]
],
[ // 54 to 72
["Work","Early retirement","They offer you a deal to leave.",[["Take the money",{m:6,quit:1}],["One more big project",{raise:1,H:-1}]],{if:job}],
["Work","The new system","Everything you know how to do has a new button.",[["Learn it",{raise:1}],["Teach what the button can't do",{G:1,P:1}]],{if:job}],
["Work","The speech","They ask you to say a few words to the new people.",[["Tell the truth",{G:2}],["Keep it short",{L:1}]],{if:job}],
["Love","The big house","Too many rooms now.",[["Move closer to the people you love",{m:-1,L:2}],["Keep it for the holidays",{L:1}]]],
["Love","They visit","The kids come home with laundry and news.",[["Drop everything",{L:2}],["Teach them the recipe",{L:1,G:1}]],{if:kid}],
["Love","Dancing in the kitchen","TA turns the radio up.",[["Dance",{L:1,H:1}],["Sign up for lessons together",{L:1,P:1,m:-1}]],{if:home}],
["Love","The old group","Someone finds everyone's number.",[["Rent a cabin",{L:2,m:-2}],["Weekly call",{L:1}]]],
["Health","Old friends, long walks","Every morning, same corner, 7 AM.",[["Be there every day",{H:2}],["Be there with donuts",{H:1,L:1}]]],
["Health","Dance floor","At a wedding, the band starts your song.",[["Last to sit down",{H:1,L:1}],["Watch the shoes and coats",{G:1}]]],
["Health","The knee","It has opinions about stairs.",[["Get it fixed",{H:2,m:-3}],["Swim instead",{H:1}]]],
["bill","New roof","The old one had a good run.",{m:-3}],
["bill","A loan for a friend","They need help and they hate asking.",[["Give it, no date",{m:-3,G:2,L:1}],["Help them make a plan",{G:1}]]],
["bill","The dentist","Two crowns, neither of them royal.",{m:-2}],
["Passion","Back to class","You're the oldest student in the room, and the happiest.",[["Stay for the whole program",{P:2,m:-2}],["One course",{P:1}]]],
["Passion","The first show","Your work, on a wall, with a little card next to it.",[["Invite everyone",{P:1,L:1}],["Give the pieces away",{P:1,G:1}]]],
["Passion","Finish it","The thing you started at 30 is still in the drawer.",[["Finish it",{P:2,hl:1}],["Let it go, lightly",{H:1}]]],
["Giving","The workshop","Teach young people for a season, or take the long cruise?",[["Teach",{G:2}],["Cruise",{m:-3,A:3}]]],
["Giving","The one you taught","They run the whole department now, and quote you.",[["Go see them speak",{L:1,G:1}],["Ask who they're teaching",{G:2}]],{need:"taught"}],
["Giving","The kid from the program","They're thirty now. They've named a kid after you.",[["Cry",{L:2}],["Start a second group",{G:2}]],{need:"youth"}],
["Giving","The neighbor's groceries","They can't drive anymore.",[["Every Thursday",{G:1,L:1}],["Set up a rota on the street",{G:2,hl:1}]]],
["Adventure","The train across","Four days, one window.",[["Book it",{A:2,m:-2}],["Book it for two",{A:2,L:1,m:-3}]]],
["Adventure","Learning to surf","At this age? At this age.",[["Get in the water",{A:2},{odds:.7,win:["You stood up!",{H:1}],lose:["You did not stand up.",{H:-1}]}],["Hold the towels",{L:1}]]],
["card","A free season","Things can run without you for a while.",[["Take it",{any:2}],["Work through it",{m:4}]],{if:function(p){ return p.biz>=3; }}],
["card","The box of letters","Your whole life, in other people's handwriting.",[["Write back to them",{L:2}],["Read them all, slowly",{P:1}]]],
["card","The garden, again","Your grandmother's roses are still there.",[["Plant them at your place",{H:1,L:1}],["Open the garden to the street",{G:2}]],{need:"garden"}]
],
[ // 72 to 90
["Love","Slow breakfast","No alarm, warm bread, the whole morning.",[["Ask about their day",{L:1}],["Read the paper out loud",{P:1}]]],
["Love","The family recipe","Write it down, or teach it in person?",[["Write it down",{G:1}],["Teach it",{L:1}]]],
["Love","Full house","Every chair is taken and someone's on the floor.",[["Tell the old story again",{L:1,G:1}],["Let the little ones tell theirs",{L:2}]]],
["Love","Holding hands","The same walk with TA, a little slower.",[["The long way home",{L:1,H:1}],["Sit on the bench",{L:1,P:1}]],{if:home}],
["Love","The phone call","Someone you haven't heard from in years.",[["Talk for two hours",{L:2}],["Plan a visit",{L:1,A:1}]]],
["Love","The friend next door","You have a spare key and a signal with the curtains.",[["Tea at four, every day",{L:2}],["Teach them cards",{L:1,P:1}]],{if:solo}],
["Giving","The letter","Someone you once helped writes to say what it meant.",[["Frame it",{G:1,L:1}],["Write one like it to someone else",{G:2}]]],
["Giving","The savings","Keep it safe, or give some away while you can see it used?",[["Give some away",{m:-4,G:3}],["Keep it safe",{m:1}]]],
["Giving","Story hour","The library needs a voice.",[["Every Wednesday",{G:2}],["Record them at home",{G:1,P:1}]]],
["Giving","Advice","A young one asks what they should do with their life.",[["Ask them questions",{G:2}],["Tell them your mistakes",{G:1,L:1}]]],
["Adventure","One more trip","You go back to the place you always talk about.",[["Go",{A:2,m:-2}],["Send the grandkids, get postcards",{G:1,A:1,m:-1}]]],
["Adventure","The hot air balloon","It's on the list.",[["Up",{A:2,m:-2}],["Wave from below",{L:1}]]],
["Adventure","A new language","Forty words, and one of them is cake.",[["Practice at the bakery",{A:1,L:1}],["Practice with an app",{A:1}]]],
["Passion","Still at it","You're better at it now than you were at 30.",[["One last show",{P:2}],["Play for the neighbors",{P:1,G:1}]]],
["Passion","The first student","They're seven, and they don't practice.",[["Be patient",{P:1,G:1}],["Play it for them",{P:1,L:1}]]],
["Passion","The unfinished one","It doesn't need to be perfect.",[["Finish it",{P:2}],["Leave it for someone to continue",{P:1,G:1}]]],
["Health","Garden club","You came for tomatoes and stayed for the people.",[["Dig",{H:1,L:1}],["Bring lemonade",{L:1}]]],
["Health","The stairs","Still faster than the elevator.",[["Every day",{H:2}],["Every other day",{H:1}]]],
["Health","A good night's sleep","Nine hours. A record.",[["Tell everyone",{H:1,L:1}],["Again tonight",{H:2}]]],
["card","What was your favorite day?","Say it out loud to someone in the room.",[["I said it",{any:1}],["I'll keep it to myself",{P:1}]]],
["card","The photo album","You stop at one page for a long time.",[["Call the person in it",{L:2}],["Label them all for the family",{G:2}]]],
["card","The good chair","It fits you exactly.",[["Share it with a cat",{L:1}],["Watch the birds",{A:1}],["Nap",{H:1}]]]
]];
/* what a business throws at you. odds come from how you're doing it: with a mentor or alone */
const BZ=[
["The big customer leaves","A third of your sales, gone in one email.",["Call everyone you know",{}],{},{m:-3,biz:-1},["Cut costs and wait",{m:-2}]],
["Wrong order","You bought four hundred of the wrong thing.",["Sell them anyway",{}],{m:3},{m:-4},["Return what you can",{m:-2}]],
["A bad review","It's half true.",["Fix it in public",{}],{biz:1},{biz:-1},["Say sorry quietly",{m:-1}]],
["Your partner quits","They leave on a Friday, with the passwords.",["Rebuild it yourself",{H:-1}],{biz:1},{biz:-1,m:-2},["Pay someone to help",{m:-3}]],
["Everyone says no","Eleven no's this week.",["Make twenty more calls",{}],{biz:1},{L:-1,m:-1},["Take a week off",{H:1,m:-1}]],
["The rent goes up","Your little shop is suddenly in a cool neighborhood.",["Move the whole thing",{m:-1}],{biz:1},{biz:-1,m:-2},["Pay it",{m:-3}]],
["A chance to grow","A big order, three times your usual size.",["Say yes",{m:-1}],{biz:2,m:2},{biz:-1,m:-3},["Say not yet",{any:1}]],
["Doubt","It's 2 AM. Is this worth it?",["Talk to someone who's done it",{}],{biz:1,H:1},{H:-1},["Sleep on it",{H:1}]]
];
const MEET=["at a dinner you almost skipped","at a workshop you signed up for by mistake","on a delayed flight","through a customer who likes you","in line for coffee","at a neighbor's barbecue"];
/* chance of meeting someone, from the life they're living */
function meetOdds(p){ let b=.35,why="You're out and about"; if(p.college&&!p.grad) why="Campus is full of people"; else if(p.job){ b=[.2,.35,.5][p.job.ppl]; why=["You're at a desk most of the day","You work with a team","Your work puts you in front of people"][p.job.ppl]; } else if(p.biz) why="You run your own days"; if(p.biz){ b+=.15; why+=", and your business opens doors"; } return {p:b,why:why}; }
const bizOdds=function(p){ return p.how==="mentor"?.75:.45; };
return {LAY:LAY,MAJORS:MAJORS,JOBS:JOBS,PPL:PPL,NAMES:NAMES,EV:EV,BZ:BZ,MEET:MEET,meetOdds:meetOdds,bizOdds:bizOdds};
})();
