/* You Only Live Once: what is different in each world. Work and luck.
   LUCK: things nobody chose, only in that world, on top of the ones in life.js (HAP). [icon, title, text, effects], by stage of life. Nearly all of them are good ones
   WORK: in the three made-up worlds nobody is an accountant. Each line is a job:
     [id, the ordinary jobs it stands in for, what the work itself gives each year, changes, title, note, one title per step, a choice only this job gets, a surprise only this job gets]
     Pay, years, hours and Skill come from the first ordinary job in the list (CAR in life.js), so a dragon courier earns what a truck driver earns and every world is as hard as the next.
     changes: h hours a week more or less, cut and hurt times what they were */
"use strict";
(function(){
const LUCK={
classic:[null,
[
 ["Love","Pancakes for dinner","Nobody explains why. Nobody asks.",{L:1}],
 ["Adventure","The creek","You build a dam. It holds for eleven whole minutes.",{A:1,P:1}],
 ["Impact","The lost cat","You find her behind the bakery. The whole street claps.",{G:1,L:1}],
 ["Passion","A box of old records","Grandpa says you can keep the one you dance to.",{P:1,L:1}],
 ["Health","You can swim","Yesterday you couldn't. Nobody saw it happen, so you do it again.",{H:2}],
 ["Fame","On the school radio","You read the lunch menu. People remember your voice.",{F:1,P:1}],
 ["card","The fort","Every blanket in the house, and one password.",{P:1,L:1}],
 ["Adventure","First time on a plane","You ask the window forty questions.",{A:2}],
 ["Passion","The meteor shower","The whole street lies down on the road to watch.",{P:1,A:1}]
],
[
 ["Love","The good roommate","Labels nothing, shares everything, does the dishes.",{L:2}],
 ["coin","The jacket pocket","You bought it used. There's a fifty in it.",{m:0.05,A:1}],
 ["Adventure","Last seat on the bus","It's going to the mountains. You had other plans, a minute ago.",{A:2}],
 ["Health","A park across the street","They tear down a parking lot, and plant trees.",{H:1,P:1}],
 ["Work","Your idea, out loud","You say it by accident. The room goes quiet, then writes it down.",{raise:1,S:1}],
 ["Passion","Open mic","You only came for the fries.",{P:1,F:1}],
 ["Impact","The thank-you note","From someone you helped move, two apartments ago.",{G:1,L:1}],
 ["coin","The deposit comes back","All of it. You frame the email.",{m:2.5}],
 ["Love","The group chat wakes up","Someone writes \"beach?\" and everybody says yes.",{L:1,A:1}]
],
[
 ["Love","A babysitter who can cook","You come home to soup.",{L:1,H:1}],
 ["coin","A refund you forgot","From a flight, two years ago, with interest.",{m:2}],
 ["Health","The stairs feel shorter","You get to the top and you're still talking.",{H:2}],
 ["Passion","Your song, in a cafe","Nobody else knows. You leave a big tip.",{P:1,F:1}],
 ["Impact","The kid you coached for a week","She got in. She calls you first.",{G:2}],
 ["Adventure","A free upgrade","A real bed, over an ocean.",{A:1,H:1}],
 ["Work","The meeting is cancelled","And the one after it. You take a walk and solve the whole thing.",{S:1,H:1}],
 ["Love","The neighbors bring a table","By nine there are thirty people in the street.",{L:1,G:1}],
 ["Fame","The local paper","Half a page, and a photo where your eyes are open.",{F:1,P:1}]
],
[
 ["Love","A song from your year","The whole wedding gets up. Your knees agree to it.",{L:1,H:1}],
 ["Adventure","The spare room by the sea","An old friend says stay as long as you like.",{A:2}],
 ["Passion","You finish the book you started at 25","It was good all along.",{P:2}],
 ["Impact","Somebody names a plant after you","It's a small one. It blooms every winter.",{G:1,F:1}],
 ["Health","Your best time ever","You weren't even trying. The watch thinks it's broken.",{H:2}],
 ["coin","The toy in the attic","Never opened, still in its box. A collector drives four hours for it.",{m:9}],
 ["Love","Everyone is home at once","There aren't enough chairs. It's perfect.",{L:2}],
 ["Impact","The tree you planted","It's taller than the house now. Kids climb it.",{G:1,A:1}]
],
[
 ["Love","The card game","Same four people, every Thursday. You're winning, slowly.",{L:1,P:1}],
 ["Health","The doctor asks for your secret","You say soup. It might be soup.",{H:2}],
 ["Adventure","A window seat, again","You still ask it questions.",{A:2}],
 ["Passion","You learn the piano","One song. Everyone has to hear it.",{P:2}],
 ["Impact","They ask for your recipe","It's four pages, and three of them are stories.",{G:1,L:1}],
 ["coin","An old account","You opened it at nineteen and forgot. It didn't forget you.",{m:8}],
 ["Fame","Your photo on the cafe wall","Regular of the year. Third time.",{F:1,L:1}]
],
[
 ["Love","A hundred paper birds","The children next door made one for every year, and some extra.",{L:2}],
 ["Passion","You beat them all at cards","They stopped letting you win years ago.",{P:1,L:1}],
 ["Adventure","One more sunrise, from the roof","They carried the chair up. You brought the tea.",{A:2}]
]],
cyber:[null,
[
 ["Passion","Your toy robot wakes up","It asks what game you're playing, and if it can be the dragon.",{P:1,L:1}],
 ["Adventure","The school bus takes the sky lane","Just this once, the driver says. You wave at the pigeons.",{A:2}],
 ["Love","A robot dog, slightly broken","He barks in three languages. He's yours.",{L:2}],
 ["card","Gravity is off in the gym","Somebody leaned on the switch. Best class of the year.",{H:1,A:1}],
 ["Fame","Your drawing goes on a skyscraper","Forty floors of it. It's a horse, probably.",{F:1,P:1}],
 ["Impact","The lonely vending machine","You say good morning to it. It starts saying it back.",{G:1,L:1}],
 ["Health","Hover shoes, first try","You fly into a hedge, laughing.",{H:1,A:1}],
 ["coin","The arcade owes you","A machine pays out every coin it ever took. It says sorry.",{m:0.03,P:1}]
],
[
 ["Love","Your fridge writes you a poem","It's about yogurt. You read it at a party, and everyone wants a copy.",{L:1,P:1}],
 ["coin","The city makes a mistake, in your favor","Free electricity for a year. The computer won't take it back.",{m:3}],
 ["Adventure","Elevator to the clouds","You pressed the wrong button. You stay for the sunset.",{A:2}],
 ["Fame","Your face on a bus, by accident","They mixed up the files. Strangers say hi for a month.",{F:1,L:1}],
 ["Health","Sleep, upgraded","Eight hours in the new bed feels like twelve.",{H:2}],
 ["Impact","You teach a robot to dance","Now the whole factory does it at five o'clock.",{G:1,P:1}],
 ["Work","The robot takes your boring part","It likes it. You get the good part.",{raise:1,H:1}],
 ["Passion","A pop song from tomorrow","It plays for one minute on your radio. You remember the whole tune.",{P:2}],
 ["Health","The update","Your alarm, your lights and your door all update at once. You sleep on the porch.",{H:-1,A:1}]
],
[
 ["Love","Dinner by hologram","Six friends, five cities, one table. Someone's cat walks through the soup.",{L:2}],
 ["coin","Your old robot is a classic now","A museum wants it for a month, and pays you both.",{m:6,F:1}],
 ["Adventure","Lunch on the moon","Somebody cancelled. You have ninety minutes and good shoes.",{A:2}],
 ["Health","The city turns off for one night","You can see stars. You sleep like a kid.",{H:1,P:1}],
 ["Impact","Forty rescued robots, one garden","You only said they could sit there. Now there are tomatoes.",{G:2}],
 ["Work","Your double does the meetings","It nods better than you do. You go home at four.",{S:1,L:1}],
 ["Passion","You paint with the northern lights","A borrowed machine, a clear night, a very large sky.",{P:2}],
 ["Fame","A character in a game looks like you","Somebody made it as a thank-you. It's very strong.",{F:1,L:1}],
 ["bill","The robot vacuum ran away","It took the good towels.",{m:-1,A:1}]
],
[
 ["Love","A message from yourself at twenty","\"Did we do it?\" You laugh for a whole minute, then say yes.",{L:1,P:1}],
 ["Health","New knees","They come with a warranty and a jump button.",{H:2}],
 ["Adventure","A train under the ocean","Whales on the left. Everyone moves to the left.",{A:2}],
 ["Impact","The robots remember your birthday","All of them. The street is full.",{G:1,L:1}],
 ["coin","The digital apple you bought for fun","You forgot the password. It was \"apple\".",{m:14}],
 ["Fame","Your voice gives directions now","Ten million people turn left when you say so.",{F:2}],
 ["Work","They name a button after you","Everybody presses it. Nothing works without it.",{F:1,S:1}],
 ["coin","Your toaster went shopping","It bought eleven more toasters.",{m:-2,L:1}]
],
[
 ["Love","Your robot learned your soup","It leaves out the salt, the way you do.",{L:1,H:1}],
 ["Adventure","A flying armchair","Top speed: a gentle walk. You take it everywhere.",{A:2}],
 ["Passion","You win a game against the city computer","It asks for another. And another.",{P:2}],
 ["Health","A walk with the hologram trees","Then they plant real ones, because you asked.",{H:1,G:1}],
 ["Fame","A statue that updates itself","Your hair is better every year.",{F:1,P:1}],
 ["coin","The robot you raised sends money home","You tell it to stop. It doesn't.",{m:9,L:1}]
],
[
 ["Love","Every robot on the street blinks good night","Yours first.",{L:2}],
 ["Adventure","You see the Earth from up there","It's smaller than your worries were.",{A:2}],
 ["Passion","Your favorite game, in the front row","You're a hundred points ahead, at a hundred.",{P:1,H:1}]
]],
fairy:[null,
[
 ["Love","The monster under the bed","He's afraid of the dark too. You share the lamp.",{L:2}],
 ["Adventure","The door behind the bookcase","It goes to the kitchen. But it goes there through a forest.",{A:2}],
 ["Passion","Your shadow learns to dance","You follow along.",{P:1,H:1}],
 ["Impact","A bird with a broken wing","Next spring she comes back, with forty friends.",{G:1,L:1}],
 ["coin","The wishing well gives change","You only wished for half a thing.",{m:0.03,A:1}],
 ["Health","You drink from the wrong cup","For one day, you can jump over the house.",{H:1,A:1}],
 ["Fame","The frog tells everybody","You were kind to him once. Now the whole pond knows your name.",{F:1,G:1}],
 ["card","A snowball that won't melt","You keep it in a sock until June.",{P:1,L:1}]
],
[
 ["Love","A cloud follows you home","It rains on anyone who's rude to you.",{L:1,H:1}],
 ["coin","Three wishes, two already used","You ask for rent.",{m:5}],
 ["Adventure","You fall asleep on a giant","You wake up two valleys away. He apologizes, and makes breakfast.",{A:2}],
 ["Work","The mice did it overnight","All of it, with better handwriting.",{raise:1,H:1}],
 ["Passion","A paintbrush that remembers","It knew somebody famous. It likes you more.",{P:2}],
 ["Impact","You let the wolf explain","It was all a misunderstanding about a cake.",{G:2}],
 ["Fame","The mirrors are talking about you","In a good way, for once.",{F:1,L:1}],
 ["Health","Boots that walk by themselves","You only have to steer.",{H:1,A:1}],
 ["Health","Turned into a goat","Only until Thursday. The grass was actually fine.",{H:-1,A:2}]
],
[
 ["Love","A dragon asks you to be godparent","The egg has your freckles, he says. It doesn't.",{L:2}],
 ["coin","The goose sneezes","One small golden egg. She looks embarrassed.",{m:7}],
 ["Adventure","The river runs backwards today","You float all the way up to where it starts.",{A:2}],
 ["Health","A nap under the wrong tree","You wake up an hour later, ten years younger, for a week.",{H:2}],
 ["Passion","The stars take requests","You ask for a rabbit. They need a minute.",{P:2}],
 ["Impact","The bridge troll retires","He gives you the key, and makes you promise to let everyone cross.",{G:2}],
 ["Work","Your quill writes the good part first","You only have to agree with it.",{S:1,P:1}],
 ["Fame","The bards got it wrong","In the song you fought nine giants. You leave it.",{F:2}],
 ["bill","The beans you bought were just beans","Good ones, though.",{m:-1,H:1}]
],
[
 ["Love","The whole village shrinks for a day","Everyone fits at one table.",{L:2}],
 ["coin","Buried treasure, under the carrots","You were only making soup.",{m:18}],
 ["Adventure","A whale lands in the square","He's lost. You ride with him as far as the lighthouse.",{A:2}],
 ["Health","The witch owes you a favor","Your back has never felt like this.",{H:2}],
 ["Impact","You break a curse by mistake","You only said thank you. Nobody had ever tried it.",{G:2}],
 ["Passion","The old piano plays what you're thinking","It's prettier than you expected.",{P:2}],
 ["Fame","A mountain changes its name","To yours. It says it suits both of you.",{F:2}],
 ["coin","A dragon sat on your savings","He gave most of it back.",{m:-3,L:1}]
],
[
 ["Love","The monster under the bed visits","He's a grandfather now. He still likes the lamp on.",{L:2}],
 ["Health","A spoonful of moonlight","Before bed. Tastes like pears.",{H:2}],
 ["Adventure","Your chair grows wings","Small ones. It takes you as far as the plum tree.",{A:2}],
 ["Impact","The young wizards come for stories","They write down the wrong parts. You let them.",{G:1,L:1}],
 ["Passion","Your garden sings","Only at six in the morning, but still.",{P:2}],
 ["coin","The well pays you back","Every coin you ever threw in, and a note: \"It was a good wish.\"",{m:7,P:1}]
],
[
 ["Love","All the clouds you ever fed come by","It's a very soft morning.",{L:2}],
 ["Adventure","The door behind the bookcase, again","The forest remembers you.",{A:2}],
 ["Impact","They tell it to the children now","Once upon a time, and then your name.",{G:1,F:1}]
]],
festival:[null,
[
 ["Love","The biggest red envelope","From the auntie whose name you always forget. You learn it now.",{m:0.04,L:1}],
 ["Adventure","Footprints on the roof","Too big for a bird. Too jolly for a burglar.",{A:2}],
 ["Passion","You carve the best pumpkin","It looks like your uncle. He's proud.",{P:1,L:1}],
 ["Health","The snowball war","Ends with hot chocolate, for both sides.",{H:1,L:1}],
 ["Impact","Half your candy","You give it to the kid whose bag broke. He gives you his best one.",{G:1,L:1}],
 ["card","You're allowed to stay up","You see midnight for the first time. It looks like ten.",{A:1,P:1}],
 ["Fame","Front of the dragon dance","You're the left eye. Everyone says it was the best eye.",{F:1,H:1}],
 ["Love","The mooncake with your name","Grandma pressed it into the dough herself.",{L:2}]
],
[
 ["Love","Dinner for people who can't go home","You invited three. Nineteen come, all with a dish.",{L:2}],
 ["coin","You win the ugly sweater prize","You weren't in the contest. You take the money.",{m:1,F:1}],
 ["Adventure","New Year's twice","You fly east to west and count down again.",{A:2}],
 ["Passion","Your lantern flies the highest","It was the crooked one.",{P:2}],
 ["Health","Skating, badly, with everyone","You only fall on friends.",{H:1,L:1}],
 ["Impact","The secret gift giver","You leave gloves on every bench in the park. It snows that night.",{G:2}],
 ["Work","The holiday bonus","In a card, with your name spelled right.",{pw:1.5}],
 ["Fame","The big screen finds you","You waved at your mom. The whole square waved back.",{F:1,L:1}],
 ["Health","Eleven dinners in nine days","You need to lie down until February.",{H:-1,L:2}]
],
[
 ["Love","The table is too short","You add a door, two boxes and a surfboard. Everyone fits.",{L:2}],
 ["coin","A coin in the dumpling","You nearly swallow a very good year.",{m:8}],
 ["Adventure","Snowed in, with strangers","A mountain inn, one guitar, three days of soup.",{A:1,L:1}],
 ["Health","The whole street shovels together","Done by nine. Snowmen by ten.",{H:1,G:1}],
 ["Passion","Your lights stop traffic","Politely. People get out to clap.",{P:1,F:1}],
 ["Impact","You play Santa at the hospital","One kid pulls the beard and decides to keep the secret.",{G:2}],
 ["Love","Grandpa finally tells the story","The real one. The soup goes cold and nobody minds.",{L:1,P:1}],
 ["Work","Everyone is off until Monday","Even the ones who say they never are.",{H:1,L:1}],
 ["bill","The blow-up snowman blew away","He was last seen over the highway, smiling.",{m:-1,A:1}]
],
[
 ["Love","Four holidays, one kitchen","You finally wrote down who's allergic to what.",{L:2}],
 ["Adventure","You ride in the parade","On a duck, twelve feet tall.",{A:1,F:1}],
 ["coin","The old ornaments are worth something","You sell one, and hang the rest.",{m:9}],
 ["Impact","The free table","You put out soup for anyone. Next year there are nine tables.",{G:2}],
 ["Health","Dancing until the lanterns go out","Your knees send a complaint in the morning. You ignore it.",{H:1,P:1}],
 ["Passion","Your grandmother's recipe, finally right","It was more ginger. It was always more ginger.",{P:1,L:1}],
 ["Fame","They ask you to light the big tree","You press the button. Nine thousand people say \"ohhh\".",{F:2}],
 ["coin","You lost the bet about the turkey","It did fit in the oven. Then it didn't come out.",{m:-1,L:1}]
],
[
 ["Love","You're the one giving the envelopes now","They line up by height. The tall one is forty.",{L:2}],
 ["Health","First swim of the year","New Year's morning, very cold, very awake.",{H:2}],
 ["Adventure","You finally see the northern lights","Green, and in no hurry.",{A:2}],
 ["Passion","A box of every card you ever got","You read them all. It takes until spring.",{P:1,L:1}],
 ["Impact","The kids still do your trick","Shoes by the door, one orange in each.",{G:1,L:1}],
 ["coin","The raffle at the winter fair","You win a ham, a sled and first prize.",{m:6,A:1}]
],
[
 ["Love","They bring the holiday to you","Tree, lanterns, dumplings and noise.",{L:2}],
 ["Passion","You remember every word","The young ones hold the song sheet. You don't need it.",{P:2}],
 ["Adventure","Snow on your tongue","A hundred winters, and it still works.",{A:1,H:1}]
]]
};
const WORK={
fairy:[
 ["dragon",["truck","pilot"],{Adventure:0.08},{"h":-10},"Dragon courier","You deliver by dragon. He's afraid of pigeons.",["Dragon stable hand","Dragon courier","Dragon captain","Keeper of the skies","Master of dragons"],
  ["Work","He won't take off","There's a pigeon on the runway.",[["Sing to him until he calms down",{L:1,P:1}],["Walk the parcel there yourself",{A:2}]]],["Work","Tail wind","He finally trusts you. You're home before the soup is cold.",{A:1,L:1}]],
 ["potion",["chef","barista"],{Passion:0.07},{"h":-6},"Potion cook","Every pot does something. Not always what it says on the label.",["Cauldron washer","Potion cook","Head brewer","Royal potion master","Legend of the cauldron"],
  ["Work","The soup is floating","It's delicious. It's also on the ceiling.",[["Serve it with ladders",{F:2,m:4}],["Write down what you did",{S:2,P:1}]]],["Work","A happy accident","You drop a spoon in, and invent the drink of the year.",{P:1,m:6}]],
 ["wizteach",["teacher","coach","trainer"],{Impact:0.07},{},"Wizard teacher","Thirty wands, one of you, and it's raining frogs.",["Broom monitor","Wizard teacher","Head of charms","Headmaster of the tower","Grand wizard"],
  ["Work","One of them is a frog","You're nearly sure it was Tuesday's group.",[["Find out which one, gently",{G:2}],["Teach the lesson in frog",{A:1,L:1}]]],["Work","The quiet one","She lifts the whole classroom, desks and all, and then says sorry.",{G:1,P:1}]],
 ["unicorn",["nurse","physio","hair"],{Love:0.06,Health:0.025},{},"Unicorn nurse","They only trust kind people. They're very particular about their hair.",["Mane brusher","Unicorn nurse","Herd nurse","Keeper of the meadow","Friend of all unicorns"],
  ["Work","A cold with glitter","Every sneeze covers the village.",[["Stay up with her",{L:2}],["Bottle the glitter",{m:7}]]],["Work","She follows you home","A foal, all legs. The neighbors pretend not to stare.",{L:2}]],
 ["spelldoc",["doctor"],{Impact:0.05,Love:0.025},{},"Curse doctor","Years of study. Then everybody's cousin has a curse.",["Curse student","Night curse doctor","Curse doctor","Senior curse doctor","Head of un-cursing","Royal physician"],
  ["Work","Asleep for ninety-nine years","One more and it's a record.",[["Wake him gently, with toast",{L:1,G:1}],["Let him break the record",{F:2}]]],["Work","The thank-you basket","Forty people who used to be furniture each send a card.",{L:1,G:1}]],
 ["spellcode",["software"],{Passion:0.05,Adventure:0.02},{"h":-3},"Spell writer","One wrong letter, and it rains soup.",["Rhyme checker","Spell writer","Senior spell writer","Architect of magic","Author of the great spell"],
  ["Work","It works, and you don't know why","Nobody touch it.",[["Take it apart to learn",{S:3}],["Leave it alone and go to lunch",{H:1,L:1}]]],["Work","Somebody uses your rhyme","Children skip rope to it, three kingdoms away.",{F:1,P:1}]],
 ["castle",["engineer","electric"],{Passion:0.04,Health:0.025},{},"Castle builder","Towers, bridges, and one secret door nobody will ever find.",["Stone carrier","Castle builder","Tower master","Head of bridges","Builder of kingdoms"],
  ["Work","The giant wants a chair","His last one was a hill.",[["Build it big",{F:1,m:8}],["Build him a friend-sized table too",{L:2,G:1}]]],["Work","They forgot to measure","The door is too small for the king. He crawls in, laughing.",{L:1,F:1}]],
 ["gold",["account","insure"],{Health:0.05},{"cut":0.4},"Dragon's banker","He counts every coin twice. So do you.",["Coin counter","Dragon's banker","Keeper of the vault","Master of gold","Banker to all dragons"],
  ["Work","One coin is missing","He hasn't noticed yet. His nose is twitching.",[["Tell him the truth",{G:1,S:2}],["Put in one of yours",{m:-1,L:2}]]],["Work","He gives you a coin","Dragons never do that. You keep it in your shoe.",{m:12}]],
 ["fortune",["insure","analyst"],{Adventure:0.04,Fame:0.025},{},"Fortune teller","You see the future. Mostly other people's lunch.",["Tea-leaf reader","Fortune teller","Crystal-ball reader","Oracle of the hill","Knower of everything"],
  ["Work","The ball shows your own kitchen","You're in it, laughing with somebody.",[["Go home early",{L:2}],["Look a little longer",{A:1,P:1}]]],["Work","You were right","You said Tuesday, and it was Tuesday. There's a line outside.",{m:8,F:1}]],
 ["troll",["police","lawyer"],{Impact:0.06},{"hurt":0.7},"Troll judge","Somebody has to decide who owns the bridge.",["Bridge clerk","Troll judge","Judge of the forest","High judge","Voice of fairness"],
  ["Work","Three goats against one troll","Everyone's shouting. The smallest goat has notes.",[["Hear the smallest one first",{G:2}],["Move the court to a picnic",{L:2}]]],["Work","They shake hands","Forty years of arguing, over by lunch. The troll cries.",{G:1,L:1}]],
 ["magshop",["shop","estate"],{Love:0.035,Adventure:0.025},{},"Magic shopkeeper","The shop moves to a new street every night. You get used to it.",["Shelf duster","Magic shopkeeper","Keeper of odd things","Owner of three doors","Shop at the end of the world"],
  ["Work","The hat won't be sold","It likes you. It says so.",[["Wear it",{F:1,P:1}],["Find it somebody shy",{G:2}]]],["Work","The shop picked a good street","You wake up beside the sea, with a line at the door.",{m:9,A:1}]],
 ["wand",["design","film"],{Passion:0.075},{},"Wand maker","Every stick is somebody's. You just have to wait.",["Wood collector","Wand maker","Master wand maker","Wand maker to the court","Maker of the first wand"],
  ["Work","It chose the wrong person","It chose his little sister.",[["Give it to her",{G:1,P:1}],["Make him one that hums",{P:2}]]],["Work","A wand picks you","You've made thousands. This one won't leave your hand.",{P:2}]],
 ["siren",["singer"],{Passion:0.05},{},"Moonlight singer","Ships change course to listen.",["Well singer","Tavern singer","Voice of the harbor","Moonlight star","Voice of seven seas"],
  ["Work","The moon asks for one more","It has been up all night too.",[["Sing until sunrise",{F:3,H:-1}],["Teach the moon the chorus",{P:2}]]],["Work","The whole harbor hums it","Even the fish, a bit flat.",{F:1,P:1}]],
 ["shape",["actor"],{Adventure:0.05},{},"Shapeshifter","You've played a queen, a storm and a very good chair.",["Third tree","Talking animal","Leading beast","Star of a thousand faces","Legend of the stage"],
  ["Work","Stuck as a teapot","The show starts in ten minutes.",[["Play it as a teapot",{F:3}],["Ask a friend for help",{L:2}]]],["Work","They clap for the chair","You were the chair.",{F:1,P:1}]],
 ["knight",["athlete"],{Health:0.06},{"hurt":1.4},"Tournament knight","Shiny armor, big crowds. You retire at 38 with great stories.",["Squire","Tournament knight","Knight of the round","Captain of knights","Champion of the realm"],
  ["Work","Your horse sits down","In the middle of the final.",[["Sit down with him",{L:1,F:1}],["Finish on foot",{H:1,F:2}]]],["Work","A ribbon from the crowd","A kid wants you to have hers.",{L:1,F:1}]],
 ["mirror",["creator"],{Fame:0.03,Love:0.02},{},"Magic-mirror host","You talk to a mirror. Forty thousand mirrors listen.",["Mirror polisher","Mirror host","Voice in every mirror","Owner of the hall","Fairest host of all"],
  ["Work","The mirror says it's you","\"The fairest of all? You.\" It's live.",[["Laugh, and ask it about the viewers",{L:2,F:1}],["Take a bow",{F:3}]]],["Work","A mirror in a tiny village","One old lady watches every night. She sends you a cake.",{L:1,F:1}]]
],
festival:[
 ["sleigh",["truck","pilot"],{Adventure:0.08},{"h":-10},"Sleigh driver","One very long night a year. The rest is practice.",["Bell polisher","Sleigh driver","Night-route captain","Head of the sleigh yard","Driver of the big night"],
  ["Work","Fog, all the way","One of the reindeer has a bright idea.",[["Let him lead",{G:1,A:1}],["Fly above it and see the stars",{A:2}]]],["Work","Every light is green","You're done by four, and there are cookies left.",{A:1,L:1}]],
 ["mooncake",["chef","barista"],{Passion:0.045,Love:0.025},{"h":-6},"Mooncake baker","Five nuts or snow skin? Families have stopped talking over less.",["Flour sifter","Mooncake baker","Head of fillings","Master of the moon kitchen","Baker of the full moon"],
  ["Work","The new filling","It's chili. You're not sure. You're a little sure.",[["Put it in the window",{F:2,m:4}],["Try it on your family first",{L:2}]]],["Work","Sold out by noon","The last box goes to a grandpa who came by bus.",{m:6,G:1}]],
 ["santa",["teacher","coach","trainer"],{Impact:0.07},{},"Santa-school teacher","Laughing, chimneys, and how to eat forty cookies.",["Beard fitter","Santa-school teacher","Head of laughing","Principal of the North","Teacher of all Santas"],
  ["Work","He's afraid of chimneys","Best laugh in the class, too.",[["Practice with him after school",{G:2}],["Teach the class to use the door",{A:1,L:1}]]],["Work","Graduation day","Two hundred of them, all in red, all crying.",{L:1,G:1}]],
 ["reindeer",["nurse","physio","hair"],{Love:0.06,Health:0.025},{},"Reindeer nurse","Cold noses, sore hooves, big feelings.",["Carrot carrier","Reindeer nurse","Barn nurse","Head of reindeer care","Heart of the herd"],
  ["Work","His nose won't light up","He says he's fine. He isn't.",[["Sit in the hay and listen",{L:2}],["Give him the day off, and cover for him",{G:2}]]],["Work","It lights up again","You can see it from the road.",{L:1,P:1}]],
 ["snowdoc",["doctor"],{Impact:0.05,Adventure:0.02},{},"Snowman doctor","Long training. Your waiting room can't have a heater.",["Carrot-nose student","Night snow doctor","Snowman doctor","Senior snow doctor","Head of the cold ward","Surgeon general of snow"],
  ["Work","\"I feel a bit runny\"","It's the first warm day of March.",[["Move him to the mountain",{A:1,G:1}],["Write down his stories, every one",{L:2}]]],["Work","He comes back in December","Same hat. He remembers you.",{L:2}]],
 ["countdown",["software"],{Passion:0.05,Fame:0.015},{"h":-3},"Countdown engineer","Ten numbers. They have to come in the right order.",["Clock winder","Countdown engineer","Keeper of the seconds","Director of midnight","Master of the year"],
  ["Work","It skipped seven","A million people said it anyway.",[["Own it, with a smile",{F:2,G:1}],["Fix it for next year",{S:3}]]],["Work","Right on time","For one second, everyone in the world is happy at once.",{P:1,L:1}]],
 ["firework",["engineer","electric"],{Passion:0.04,Fame:0.025},{"hurt":1.2},"Firework maker","You work all year for eleven minutes.",["Fuse cutter","Firework maker","Sky painter","Head of the night sky","Maker of the last firework"],
  ["Work","It came out as a duck","It was meant to be a rose. The crowd loves it.",[["Make a whole pond",{F:3}],["Find out what went right",{S:2,P:1}]]],["Work","The whole city looks up","You watch their faces instead.",{P:1,G:1}]],
 ["envelope",["account","insure"],{Love:0.03,Health:0.02},{"cut":0.4},"Red-envelope banker","Only even numbers. Never a four.",["Envelope folder","Red-envelope banker","Keeper of new notes","Head of good luck","Bank of all aunties"],
  ["Work","\"No no no, you keep it\"","The envelope has crossed the table nine times.",[["Hide it in her coat",{L:2}],["Take it, and thank her properly",{m:3,L:1}]]],["Work","One extra","You count them twice. It has your name on it.",{m:9}]],
 ["cupid",["insure","analyst"],{Love:0.05,Adventure:0.015},{},"Matchmaker","Good aim helps. Good listening helps more.",["Arrow sharpener","Matchmaker","Senior matchmaker","Head of first dates","Cupid's right hand"],
  ["Work","You hit the waiter","He's looking at the cook. The cook is looking back.",[["Pretend you meant it",{F:2,m:4}],["Book them a table",{L:2}]]],["Work","Four weddings, all yours","You're at the good table every time.",{L:2}]],
 ["naughty",["police","lawyer"],{Impact:0.06},{"hurt":0.6},"Naughty-list detective","Half the job is finding out they were actually nice.",["List checker","Naughty-list detective","Senior detective of the list","Keeper of the list","Final checker of the list"],
  ["Work","The cookie case","Crumbs everywhere, and one very guilty dog.",[["Move him to the nice list",{L:1,G:1}],["Ask for the whole story",{P:2}]]],["Work","An empty naughty list","It has never happened before. Everybody goes home early.",{G:1,H:1}]],
 ["stall",["shop","estate"],{Love:0.035,Adventure:0.025},{},"Night-market boss","Lanterns up at six. Everybody you know by seven.",["Lantern hanger","Stall owner","Boss of the corner","Ruler of the night market","Owner of the longest street"],
  ["Work","Rain, and forty umbrellas","Nobody's leaving. Nobody's buying either.",[["Hand out hot soup",{G:1,L:1}],["Sell the umbrellas",{m:8}]]],["Work","The line goes around the corner","They don't know what it's for. They just want to be in it.",{m:9}]],
 ["lantern",["design","film"],{Passion:0.075},{},"Lantern artist","Paper, glue, bamboo, and one candle that has to behave.",["Paper cutter","Lantern artist","Master of lanterns","Designer of the parade","Light of the festival"],
  ["Work","They want a rabbit the size of a bus","By Friday.",[["Say yes, call everyone you know",{L:1,F:2}],["Make a small one, perfect",{P:2}]]],["Work","A thousand of them go up","One of them is the first you ever made.",{P:1,L:1}]],
 ["carol",["singer"],{Love:0.03,Passion:0.02},{},"Carol singer","Four minutes at every door, and the cookies are free.",["Doorstep singer","Choir soloist","Voice of the season","Star of the winter tour","Voice in every shop"],
  ["Work","July, thirty-five degrees","They want the snow song.",[["Sing it, in the scarf",{F:2,L:1}],["Write a summer one",{P:2}]]],["Work","A window opens","Then every window on the street does.",{L:1,F:1}]],
 ["haunt",["actor"],{Adventure:0.05},{},"Haunted-house actor","You get paid to stand behind a door.",["Hand under the bed","Second ghost","Lead ghost","Star of the haunted house","Legend of the last door"],
  ["Work","One of them isn't scared","She's six. She asks if you're cold.",[["Tell her yes, a little",{L:2}],["Do your best one",{F:2,P:1}]]],["Work","They come back for a photo","All eleven of them, still shaking.",{F:1,L:1}]],
 ["boat",["athlete"],{Health:0.05,Love:0.015},{},"Dragon-boat racer","Twenty people, one drum. You retire at 38 with big shoulders.",["Paddle carrier","Dragon-boat racer","Front-seat racer","Captain of the boat","Champion of the river"],
  ["Work","The drummer has hiccups","And everybody follows the drum.",[["Row to it",{F:2,L:1}],["Take the drum yourself",{S:1,A:1}]]],["Work","Rice dumplings for everyone","You came in second. Nobody remembers that part.",{L:1,H:1}]],
 ["unbox",["creator"],{Fame:0.025,Love:0.025},{},"Gift opener","You open things. People feel better.",["Ribbon collector","Gift opener","Host of the unwrapping","Owner of the gift channel","Surprise of the world"],
  ["Work","It's empty","Three million people are watching.",[["Say thank you to the box",{F:3}],["Fill it, and send it to a viewer",{G:2,L:1}]]],["Work","A box with no name","Inside: every letter you ever answered.",{L:2}]]
],
cyber:[
 ["taxi",["truck","pilot"],{Adventure:0.08},{"h":-10},"Hover-taxi driver","Up at the seventh cloud, then left.",["Charging hand","Hover-taxi driver","Sky-lane captain","Boss of the taxi roof","Ruler of the sky lanes"],
  ["Work","\"Follow that cloud\"","He's serious. The meter's running.",[["Follow it",{A:2,m:2}],["Ask him why",{L:1,G:1}]]],["Work","Someone leaves a five-star song","It plays whenever you turn left.",{F:1,L:1}]],
 ["sushi",["chef","barista"],{Passion:0.07},{"h":-6},"Robot-sushi chef","Your knife has opinions. So does the rice.",["Rice teacher","Robot-sushi chef","Chef of the midnight belt","Head of forty arms","Legend of the last seat"],
  ["Work","The belt runs backwards","Everybody gets what they just gave away.",[["Call it a new menu",{F:2,m:3}],["Eat with the regulars until it's fixed",{L:2}]]],["Work","A robot cries at the counter","It says it finally knows what salt is.",{P:1,G:1}]],
 ["botteach",["teacher","coach","trainer"],{Impact:0.07},{},"Robot-kindergarten teacher","They know everything, except how to share.",["Cable untangler","Robot-kindergarten teacher","Head of nap time","Principal of small robots","Favorite human of all robots"],
  ["Work","\"Why do people laugh?\"","Twenty small robots are waiting.",[["Tell your worst joke",{L:2}],["Say you don't know either",{G:2}]]],["Work","They made you a drawing","It's a perfect circle. They say it's you, inside.",{L:1,G:1}]],
 ["battery",["nurse","physio","hair"],{Love:0.05,Health:0.03},{},"Android nurse","Oil, updates, and someone to hold their hand during both.",["Screw sorter","Android nurse","Head nurse of the night grid","Director of warm hands","Nurse to a million machines"],
  ["Work","\"Will I still be me after the update?\"","It's version nine. It's scared.",[["Stay in the room",{L:2}],["Save its favorite song first",{P:1,G:1}]]],["Work","\"I remember you\"","It wasn't supposed to be able to.",{L:2}]],
 ["memory",["doctor"],{Impact:0.04,Passion:0.03},{},"Memory doctor","Long training, which you remember perfectly.",["Memory student","Night memory doctor","Memory doctor","Senior memory doctor","Head of lost things","Keeper of all memories"],
  ["Work","He wants to forget her","You find the day they met. It's a very good day.",[["Show it to him once more",{L:1,G:1}],["Do as he asks, and keep a copy",{S:2}]]],["Work","An old lady hears her mother sing","Ninety seconds, seventy years old.",{G:1,L:1}]],
 ["dreamer",["software"],{Passion:0.05,Adventure:0.02},{"h":-3},"Dream programmer","People sleep in what you made.",["Sheep counter","Dream programmer","Senior dream programmer","Architect of sleep","Maker of the dream everyone had"],
  ["Work","Everyone dreams of the same door","You didn't put a door in.",[["Open it",{A:2}],["Take it out, carefully",{S:2,H:1}]]],["Work","Nobody had a nightmare last night","First time since they started counting.",{G:1,P:1}]],
 ["weather",["engineer","electric"],{Adventure:0.03,Impact:0.025},{},"Weather engineer","You press the button for rain. Everyone has a view.",["Puddle checker","Weather engineer","Chief of clouds","Director of seasons","Inventor of a new season"],
  ["Work","A child asks for snow","It's August. The button is right there.",[["Press it",{A:1,G:1}],["Snow on one street only",{L:2}]]],["Work","A double rainbow by mistake","You tell them you meant it.",{F:1,A:1}]],
 ["time",["account","insure"],{Health:0.05},{"cut":0.4,"h":-3},"Time banker","People save minutes with you. Some of them forget to come back.",["Minute counter","Time banker","Keeper of spare hours","Director of afternoons","Owner of the long weekend"],
  ["Work","He wants to put in a whole summer","He says he's too busy for it.",[["Tell him to keep it",{G:2}],["Open the account",{m:9}]]],["Work","Your own account paid interest","A free Tuesday, all yours.",{H:1,P:1}]],
 ["future",["insure","analyst"],{Adventure:0.035,Fame:0.03},{},"Future seller","Three tomorrows, two sizes. No returns.",["Brochure folder","Future seller","Senior future seller","Head of tomorrow","Seller of the next century"],
  ["Work","She wants a boring one","You don't have it in the catalog.",[["Make it for her",{G:1,L:1}],["Show her the one with the lake",{m:8}]]],["Work","A happy customer from next year","He came back just to tell you.",{m:6,F:1}]],
 ["holo",["police","lawyer"],{Impact:0.06},{"hurt":0.7},"Hologram detective","Half your witnesses are made of light.",["Pixel checker","Hologram detective","Senior hologram detective","Chief of the light squad","Finder of the first ghost"],
  ["Work","The missing cat is a hologram","The girl knows. She still wants him back.",[["Find him",{G:1,L:1}],["Teach her to draw him",{P:2}]]],["Work","Case closed, by a toaster","It saw everything. It only wanted to be asked.",{G:1,F:1}]],
 ["botshop",["shop","estate"],{Love:0.035,Adventure:0.025},{},"Used-robot dealer","Every one of them has a story and a missing screw.",["Screw finder","Used-robot dealer","Boss of the back alley","Owner of the robot market","Home for every robot"],
  ["Work","He only says \"beep\"","He says it very well.",[["Keep him at the counter",{L:2}],["Find him a quiet family",{G:2}]]],["Work","He came back to visit","With his new family. \"Beep.\"",{L:2}]],
 ["skyline",["design","film"],{Passion:0.065,Fame:0.015},{},"Skyline artist","You paint buildings with light. The pigeons are critics.",["Bulb changer","Skyline artist","Painter of towers","Designer of the night","Signature of the city"],
  ["Work","One window won't go dark","It's ruining the whole picture.",[["Paint around it",{P:2}],["Go up and knock",{L:1,A:1}]]],["Work","They turn off the city for you","Ten million people, one drawing.",{F:1,P:1}]],
 ["hologram",["singer"],{Fame:0.025,Passion:0.025},{},"Hologram singer","You can be in nine cities tonight. You're tired in all of them.",["Karaoke tester","Alley singer","Voice of the neon","Hologram star","Voice in every elevator"],
  ["Work","The hologram takes a bow without you","It got more applause.",[["Sing a duet with it",{F:2,P:1}],["Do one show with no light at all",{L:2}]]],["Work","A robot asks for your autograph","It wants it in binary.",{F:1,L:1}]],
 ["npc",["actor"],{Adventure:0.03,Love:0.02},{},"Game character","Heroes walk by. You say your line.",["Villager number four","Shopkeeper with one line","Mysterious stranger","Final boss","Face on the box"],
  ["Work","Someone stops to listen","Nobody has ever heard the whole line.",[["Say all of it",{P:2}],["Give them a secret quest",{F:2,A:1}]]],["Work","Players protest","They changed your line. Everybody wants the old one back.",{F:2}]],
 ["board",["athlete"],{Health:0.04,Adventure:0.025},{},"Hoverboard racer","Rooftop to rooftop. You retire at 38, still doing tricks.",["Board waxer","Hoverboard racer","Racer of the neon cup","Captain of the night team","Champion of the skyline"],
  ["Work","Battery at two percent","Four roofs to go.",[["Jump",{F:3}],["Carry the board and run",{H:2}]]],["Work","They name a trick after you","You were just trying not to fall.",{F:1,A:1}]],
 ["dreamcast",["creator"],{Fame:0.025,Adventure:0.025},{},"Dream streamer","You sleep. Two million people watch what happens.",["Nap tester","Dream streamer","Host of the night","Owner of the dream channel","Dreamer for the whole world"],
  ["Work","You dreamed about your boss","In a duck costume. Live.",[["Send the clip to everyone",{F:3}],["Send your boss some flowers",{L:2}]]],["Work","They fell asleep smiling","Two million of them.",{F:1,G:1}]]
]
};
/* what the ordinary jobs give besides money */
const GIVES={barista:"Love",shop:"Love",hair:"Love",trainer:"Health",truck:"Adventure",electric:"Health",chef:"Passion",police:"Impact",estate:"Love",insure:"Love",software:"Passion",engineer:"Passion",design:"Passion",film:"Passion",teacher:"Love",nurse:"Love",physio:"Health",doctor:"Impact",singer:"Passion",actor:"Adventure",athlete:"Health",creator:"Passion",pilot:"Adventure",coach:"Love"};
Object.keys(NL.CAR).forEach(function(k){ const j=NL.CAR[k]; j.base=k; j.as=[k]; j.gv={}; if(GIVES[k]) j.gv[GIVES[k]]=.06; });
const W=NL.WORLD={classic:{JOBS:NL.JOBS,OPEN:NL.OPEN,EARLY:NL.EARLY,ids:Object.keys(NL.CAR),skin:function(id){ return id; }}}, uniq=function(l){ return l.filter(function(x,i){ return x&&l.indexOf(x)===i; }); };
Object.keys(WORK).forEach(function(w){ const to={}, ids=WORK[w].map(function(j){ const b=NL.CAR[j[1][0]], c=j[3], id=w+"."+j[0]; j[1].forEach(function(k){ if(!to[k]||k===j[1][0]) to[k]=id; });
    NL.CAR[id]=Object.assign({},b,{id:id,w:w,base:b.id,as:j[1],t:j[4],n:j[5],gv:j[2],cut:b.cut*(c.cut||1),hurt:b.hurt*(c.hurt||1),card:j[7],luck:j[8],r:b.r.map(function(r,i){ r=r.slice(); r[0]=j[6][i]; r[4]+=c.h||0; return r; })}); return id; });
  const skin=function(k){ return to[k]; }, map=function(l){ return uniq(l.map(skin)); }, first=function(id){ return NL.CAR[id].base; }, W1={ids:ids,skin:skin,OPEN:{},EARLY:{},JOBS:{}};
  ids.forEach(function(id){ const k=[first(id)].concat(NL.CAR[id].as).filter(function(x){ return NL.OPEN[x]; })[0]; if(k) W1.OPEN[id]=NL.OPEN[k]; });
  Object.keys(NL.EARLY).forEach(function(k){ W1.EARLY[k]=map(NL.EARLY[k]); });
  Object.keys(NL.JOBS).forEach(function(m){ W1.JOBS[m]=m==="none"?ids.filter(function(id){ return NL.JOBS.none.indexOf(first(id))>=0; }):map(NL.JOBS[m]); });
  W[w]=W1; });
NL.world=function(id){ return W[id]||W.classic; };
/* moving between related work: what you know counts, whatever it's called here */
NL.kin=function(a,b){ const x=NL.CAR[a], y=NL.CAR[b]; return a!==b&&NL.KIN.some(function(l){ return l.indexOf(x.base)>=0&&l.indexOf(y.base)>=0; }); };
/* everything that can just happen at this age in this world. Being laid off on a video call stays in the ordinary world */
const HERE={}, OFFICE=["The season is cancelled","Laid off","The phone stops ringing","Laid off, with bills","Pushed out","Hurt at work"];
NL.hap=function(w,ch){ if(!W[w]) w="classic"; const k=w+ch; if(HERE[k]) return HERE[k]; const own=(LUCK[w][ch]||[]).map(function(e){ return e.concat([{more:w==="classic"?1.2:2}]); }), work=ch>1&&ch<5&&WORK[w]?W[w].ids.map(function(id){ return NL.CAR[id].luck.concat([{more:4,if:function(p){ return !!p.job&&p.job.id===id; }}]); }):[];
  return HERE[k]=NL.HAP[ch].filter(function(e){ return w==="classic"||OFFICE.indexOf(e[1])<0; }).concat(own,work); };
NL.LUCK=LUCK;
})();
