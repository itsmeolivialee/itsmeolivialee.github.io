/* Too Nice to Notice · practice phone (made-up texts, instant tips). Free, no tracking, no network calls. */
(function(){
/* =====================================================================
   EDIT HERE: every scene's words live in SCENES.
   lv: 1 Notice it · 2 Say it · 3 Stay safe
   set: friend | date | partner | family | work | roommate | group
   you: what you already sent (optional) · intro: one line of setup
   turns: 2-4. Each turn = their message(s) + what you do:
     ask "spot"   → name the move (o = answers, a = right one, why)
     ask "choice" → Stay-safe question, no typing (o, a, why)
     ask "reply"  → you type or pick 1 of 3 options
       opts: [{t:text, s:stars 1-3, n:note}]  (the 3-star one is the "try this instead")
       topic: words that count as "naming the topic"
       biff:true → 3-sentence rule · sorryOk:true → a real sorry is right here
       okShort:true → a very short reply is the move · push:true → the pushback turn
   them: "text" or {f:"Sender", t:"text", time:"2:14 PM"}
   end: their last message(s) · deb: debrief lines · lesson: course lesson
   ===================================================================== */
var SCENES=[
 /* ---------------- LEVEL 1 · NOTICE IT ---------------- */
 {id:"forty",lv:1,set:"date",who:"Jordan",title:"Saturday, 40 minutes",tool:"Spot the move: deny, attack, reverse",lesson:"1.1",
  intro:"You finally bring up Saturday: 40 minutes outside the restaurant, no text.",
  you:["I waited forty minutes on Saturday and I'd like to talk about it."],
  turns:[
   {them:["That's not how it went. I texted you."],ask:"spot",q:"Your hand reaches for your phone to check. Which move is that?",o:["Deny","Attack","Reverse"],a:0,
    why:"Deny. It goes after your memory. In your head: “that's the deny.” You don't have to prove anything right now."},
   {them:["Honestly you're being so intense right now."],ask:"reply",hint:"That's the attack (in your head). Now one calm line, under 20 words.",
    topic:["saturday","forty","40","wait","restaurant"],
    opts:[{t:"I hear that, and I still want to talk about Saturday.",s:3,n:"Calm-line shape: you heard them, and you kept the topic."},
          {t:"I'm not being intense. I just want to talk about it.",s:2,n:"Good that you stayed. “I'm not intense” starts a debate about your tone. You can skip the defense."},
          {t:"Sorry, you're right, I'm probably overreacting. Never mind.",s:1,n:"The old habit: the topic just disappeared. Bringing it up wasn't wrong."}]},
   {them:["Wow. So now I'm the bad guy. Great."],ask:"reply",push:true,hint:"That's the reverse. Same calm voice: say your line again.",
    topic:["saturday","forty","40","wait","restaurant"],
    opts:[{t:"You're not the bad guy. I still want to talk about Saturday.",s:3,n:"Broken record. Boring on purpose, and that's why it works."},
          {t:"I'm not trying to make you the bad guy, I just felt hurt because I waited so long and you said you'd text and…",s:2,n:"Kind and honest, but long. Every extra reason is something new to argue about."},
          {t:"I didn't say that! Why do you always twist things??",s:1,n:"“You always” opens a fight about the past. Stay on Saturday."}]}],
  end:["…okay. I didn't text. That's on me."],
  deb:["You named three moves: deny, attack, reverse.","You said one line, then said it again. You didn't move.","He won't always soften. If he goes around again, that's information, not your failure."]},

 {id:"awful",lv:1,set:"partner",who:"Sam",title:"“Now I feel awful”",tool:"Spot the move: reverse",lesson:"1.1",
  intro:"Last night at dinner, Sam joked about your job in front of friends.",
  you:["Hey, the joke about my job at dinner stung. Can we talk about it?"],
  turns:[
   {them:["Wow. I can't believe you'd say that.","Now I feel terrible. I guess I'm just the worst."],ask:"spot",q:"You suddenly want to rush in and comfort Sam. Which move is that?",o:["Deny","Attack","Reverse"],a:2,
    why:"Reverse. Now you're the one comforting them. Notice the pull, name it, and don't follow it yet."},
   {them:[],ask:"reply",hint:"You can be kind AND keep your topic. One line.",topic:["joke","job","dinner","stung","work"],
    opts:[{t:"I don't think you're the worst. The joke stung, and I'd like the job jokes to stop.",s:3,n:"Warm, and the topic stays on the table."},
          {t:"I'm not trying to make you feel bad. It just stung.",s:2,n:"Kind and true. Add what you'd like next time, so it has an ending."},
          {t:"Oh no, please don't feel bad! I'm sorry I brought it up.",s:1,n:"The reverse worked: now you're apologizing for being hurt."}]},
   {them:["So you're not even going to say it's okay?"],ask:"reply",push:true,hint:"Broken record. Warm voice, same point.",topic:["joke","job","dinner","stung","work"],
    opts:[{t:"I love you, and I'd still like the job jokes to stop.",s:3,n:"Love and a limit in one sentence. That's the whole skill."},
          {t:"It's not that it's not okay, it's that it was in front of everyone and I was already stressed about work and…",s:2,n:"Honest, but it's turning into a case file. Short lines are harder to argue with."},
          {t:"Fine. It's okay. Forget it.",s:1,n:"“Forget it” drops your point. You're allowed to keep it."}]}],
  end:["Okay. Yeah. No more job jokes. Sorry."],
  deb:["The reverse pulls you into comforting them. You noticed the pull.","Kind and firm can live in the same sentence.","If “I feel awful” shows up every time you bring something up, that's worth noticing."]},

 {id:"after",lv:1,set:"family",who:"Mom",title:"“After everything I've done”",tool:"Real vs borrowed guilt",lesson:"1.2",
  intro:"You told Mom you can't make Sunday dinner this week.",
  you:["Hi Mom! I can't make it this Sunday, I'm wiped out."],
  turns:[
   {them:["You can't come Sunday?","After everything I've done for you."],ask:"spot",q:"Before you say sorry: did you do something wrong, or did you just say no?",o:["Real guilt: I did something wrong","Borrowed guilt: I just said no"],a:1,
    why:"Borrowed. Saying no to a request is not a wrong. It's a no. That guilt was handed to you."},
   {them:[],ask:"reply",hint:"No sorry needed. Warm, clear, maybe offer what you CAN do.",topic:["sunday","call","wednesday","visit","dinner","next week"],
    opts:[{t:"I know you're disappointed. I love you, and I can't come this Sunday. Can I call you Wednesday?",s:3,n:"Warm, clear, and a plan you can actually keep."},
          {t:"I can't, I've had such a long week because work has been crazy and I haven't slept and…",s:2,n:"True and kind, but a long reason gives her something to solve. “I can't” is enough."},
          {t:"I'm so sorry Mom, I feel terrible. I'll try to move things around.",s:1,n:"Borrowed guilt turned into a yes you didn't mean. You didn't do anything wrong."}]},
   {them:["Your cousin always makes time for her mother."],ask:"reply",push:true,hint:"That's a comparison. Don't defend. Say your line again.",topic:["sunday","call","wednesday","visit","dinner","next week"],
    opts:[{t:"I hear you. I still can't come Sunday. I'll call you Wednesday night.",s:3,n:"Same line, same warmth. The sigh can be loud. It's still a no."},
          {t:"That's not fair, I make time for you all the time, like last month when I drove you to…",s:2,n:"You're defending your record. You don't have to prove you're a good kid."},
          {t:"Well maybe you should call HER then.",s:1,n:"A jab back. It feels good for a second, then you're in a fight."}]}],
  end:["Fine. Call me Wednesday then. 💐"],
  deb:["Two questions sort guilt: Did I do something? What exactly would I be sorry for?","Borrowed guilt doesn't mean she doesn't love you. Both can be true.","Guilt works best in close relationships (Baumeister and colleagues, 1994). That's why it's Mom, not the gas station guy."]},

 {id:"bday",lv:1,set:"friend",who:"Maya",title:"The birthday dinner you forgot",tool:"Real vs borrowed guilt",lesson:"1.2",
  intro:"This one's different. Read it carefully.",
  turns:[
   {them:["Hey. You forgot my birthday dinner last night.","I sat there for an hour."],ask:"spot",q:"Real guilt or borrowed guilt?",o:["Real guilt: I did something","Borrowed guilt: I just said no"],a:0,
    why:"Real. You did do something. Real guilt is how we repair things: one honest sorry, plus a fix."},
   {them:[],ask:"reply",sorryOk:true,hint:"Here a sorry is right. Say it once, own it, offer a repair.",topic:["birthday","dinner","thursday","make it up","take you","forgot"],
    opts:[{t:"I did forget, and I'm so sorry. That's on me. Can I take you out Thursday?",s:3,n:"Own it, sorry once, repair. That's a real apology."},
          {t:"Oh no, I'm so sorry! Work has been insane and my calendar didn't remind me and…",s:2,n:"The sorry is real. The excuses make it smaller. Own it plainly."},
          {t:"I'm sorry, but you didn't remind me either.",s:1,n:"“But you” cancels the sorry. This one is yours to own."}]},
   {them:["It's fine. Whatever. It's not like it's the first time."],ask:"reply",push:true,sorryOk:true,hint:"Still real. Don't grovel, don't defend. Own it and keep the repair.",topic:["birthday","dinner","thursday","calendar","forgot","first time"],
    opts:[{t:"You're right, it's not the first time. I'm putting your dates in my calendar today. Thursday?",s:3,n:"No groveling, no excuses, one concrete fix."},
          {t:"I'm sorry. I'll do better.",s:2,n:"Kind. Add one concrete thing you'll do, so it's more than words."},
          {t:"I know, I'm the WORST friend, I always mess everything up 😭",s:1,n:"Now she has to comfort you. One sorry plus a fix is kinder."}]}],
  end:["Thursday works. Thanks for owning it. 🎂"],
  deb:["Not all guilt is borrowed. This one was real, and you owned it.","Real guilt: one sorry, one repair. No groveling, no excuses.","Knowing the difference is the whole skill."]},

 {id:"neversaid",lv:1,set:"work",who:"Dana (coworker)",title:"“I never said that”",tool:"Trust your own memory",lesson:"1.3",
  intro:"Tuesday's email from Dana says the deck is due Friday. It's on your screen.",
  you:["Hi Dana! The deck isn't in the folder yet. Still on for Friday?"],
  turns:[
   {them:["I never said I'd have it by Friday.","You're reading into things again."],ask:"spot",q:"The email is right there. Which move is that?",o:["Deny","Attack","Reverse"],a:0,
    why:"Deny. It goes after your memory. You don't need to win. You need one calm, task-focused line."},
   {them:[],ask:"reply",hint:"Point to the facts, ask about the task. Under 20 words.",topic:["email","tuesday","friday","deck"],
    opts:[{t:"I'm looking at Tuesday's email. It says Friday. Does Friday still work?",s:3,n:"Facts, task, one clear question. Nothing to fight about."},
          {t:"I'm pretty sure you said Friday, but I could be wrong, I've been so busy lately.",s:2,n:"You're second-guessing yourself. The email is right there. Trust it."},
          {t:"Oh, maybe I misread it, sorry! No rush at all.",s:1,n:"You just handed over your own memory. The email says Friday."}]},
   {them:["Okay. You're always so literal about everything."],ask:"reply",push:true,hint:"That's an attack on you. Don't defend. Back to the task.",topic:["email","tuesday","friday","deck"],
    opts:[{t:"Maybe! I'd still like to confirm Friday for the deck.",s:3,n:"Light, steady, back on task. Broken record, work edition."},
          {t:"I'm not trying to be difficult, I just need it because my boss asked and the meeting is Monday and…",s:2,n:"You don't need to justify needing what was promised."},
          {t:"I'm not literal, I'm ORGANIZED. Unlike some people.",s:1,n:"A jab back. Now it's about personalities, not the deck."}]}],
  end:["Fine. Friday."],
  deb:["“That never happened” goes after your memory. A tiny “What I Know” note keeps it steady.","At work, stay on the task. You don't have to win the past.","If there's a power gap, keep your notes and bring them to HR when it's needed."]},

 {id:"crew",lv:1,set:"group",who:"Saturday crew 🎉",title:"“Fine, we'll go without you”",tool:"Real vs borrowed guilt",lesson:"1.2",
  intro:"You told the group you're skipping Saturday. You need a quiet weekend.",
  you:["I'm going to sit out Saturday, I need a quiet weekend 🙏"],
  turns:[
   {them:[{f:"Priya",t:"wait you're not coming??"},{f:"Leah",t:"fine I guess we'll go without you 🙃"}],ask:"spot",q:"That little 🙃 lands in your stomach. Real guilt or borrowed?",o:["Real guilt: I did something","Borrowed guilt: I just said no"],a:1,
    why:"Borrowed. You said no to a plan. The 🙃 is there to make you move."},
   {them:[],ask:"reply",hint:"Warm, short, still a no. No essay to the group.",topic:["saturday","weekend","next","sit","quiet","rain check"],
    opts:[{t:"Have the best time! I'm sitting this one out. Brunch next weekend? 💛",s:3,n:"Warm, short, and the no stays a no."},
          {t:"I just really need a break because this month has been a lot and my sleep is off and…",s:2,n:"Kind, but the group doesn't need your whole month. “Sitting this one out” is enough."},
          {t:"Omg sorry sorry, ok fine I'll come for a bit 😅",s:1,n:"The 🙃 worked: a no became a yes you'll regret at 9pm."}]},
   {them:[{f:"Priya",t:"you've bailed like twice this year lol"}],ask:"reply",push:true,hint:"A little dig. Don't defend your record. Same warm no.",topic:["saturday","weekend","next","sit","quiet","pics"],
    opts:[{t:"Ha, fair! Still sitting this one out. Send me pics 📸",s:3,n:"Light and steady. Nothing to push against."},
          {t:"That's not true, I came to the last three things, I can literally send you the dates",s:2,n:"You don't need a court case for a weekend off."},
          {t:"Wow ok. Guess I'm a terrible friend.",s:1,n:"That invites a pile-on. Keep it light and keep your no."}]}],
  end:[{f:"Leah",t:"ok ok, next time then 💛"},{f:"Priya",t:"pics incoming"}],
  deb:["A group chat makes a no feel louder. It's still one no.","You don't owe the group your reasons.","People tend to overestimate how upset others get when we say no (Givi and Kirk, 2024)."]},

 {id:"sensitive",lv:1,set:"roommate",who:"Alex",title:"“You're so sensitive”",tool:"Spot the move: attack",lesson:"1.1",
  intro:"You have 6am shifts. The music next door goes until 1am.",
  you:["Hey, could the music stop by midnight on weeknights? I've got early shifts."],
  turns:[
   {them:["Oh my god. You're so sensitive.","Nobody else would even care."],ask:"spot",q:"Your face gets hot. Which move is that?",o:["Deny","Attack","Reverse"],a:1,
    why:"Attack. It goes after you, not the topic. In your head: “that's the attack.” Then back to the music."},
   {them:[],ask:"reply",hint:"Don't defend your sensitivity. Back to the request.",topic:["music","midnight","weeknight","shift","noise","headphones"],
    opts:[{t:"Maybe! I'd still like the music off by midnight on weeknights.",s:3,n:"You didn't take the bait. The request is still there."},
          {t:"I'm not sensitive, the walls are just really thin and I start at 6 and…",s:2,n:"Now you're on trial for being sensitive. You don't have to defend it."},
          {t:"You're right, sorry, it's not a big deal.",s:1,n:"Your sleep is a big deal. The request was fair."}]},
   {them:["You always make everything a thing."],ask:"reply",push:true,hint:"Broken record. Same request, same calm.",topic:["music","midnight","weeknight","shift","noise","headphones"],
    opts:[{t:"I hear you. Midnight on weeknights still works best for me.",s:3,n:"Same request, same voice. That's the broken record."},
          {t:"I'm not trying to be annoying, I just really need sleep.",s:2,n:"True, and a good “I” statement. Add the ask again so it has an end."},
          {t:"And YOU never think about anyone but yourself.",s:1,n:"Caps and “you never” turn a request into a war."}]}],
  end:["ugh. fine. headphones after midnight."],
  deb:["The attack aims at you so the topic disappears. You kept the topic.","You never have to prove you're “not too sensitive”.","Name it in your head, then go back to your one request."]},

 /* ---------------- LEVEL 2 · SAY IT ---------------- */
 {id:"late",lv:2,set:"partner",who:"Chris",title:"Forty minutes late, again",tool:"The one calm line + broken record",lesson:"2.1",
  intro:"Third time this month. You decide to say something.",
  you:["You were forty minutes late again tonight. Can we talk about it?"],
  turns:[
   {them:["It wasn't forty minutes.","You're always counting."],ask:"reply",hint:"Describe, express, assert. One line under 20 words.",topic:["late","minutes","forty","40","wait","tonight"],
    opts:[{t:"I'm not arguing about minutes. It landed badly, and I'd like it to stop.",s:3,n:"Describe, express, assert. Under 20 words."},
          {t:"I'm not counting, I just notice because it happens a lot and I always end up waiting and…",s:2,n:"Now you're defending “counting”. Skip it and say what you'd like."},
          {t:"It WAS forty minutes, I checked!!",s:1,n:"Now it's a fight about minutes. You're not arguing about minutes."}]},
   {them:["Wow, so I'm not allowed to have a bad day?"],ask:"reply",push:true,hint:"Here's the broken record. Same voice, same point.",topic:["late","minutes","forty","40","wait","tonight","stop"],
    opts:[{t:"I hear you had a hard day, and I'd like the late thing to stop.",s:3,n:"That's the broken record. Boring on purpose."},
          {t:"You can have a bad day. This has happened a lot though, and it hurts.",s:2,n:"Honest and calm. End with what you'd like."},
          {t:"Of course you are, sorry. Forget it, it's fine.",s:1,n:"The topic disappeared. So did your point."}]}],
  end:["…okay. I'll text if I'm running late."],
  deb:["Describe, Express, Assert: what happened, how it landed, what you'd like (DEAR MAN, Linehan 2015).","When they change the subject, say it again. Boring on purpose.","If nothing changes over weeks, that's information, not a failure on your end."]},

 {id:"elevenpm",lv:2,set:"family",who:"Jess (sister)",title:"The 11pm text",tool:"BIFF: 3 sentences max",lesson:"2.2",
  intro:"It's 11pm. You're in bed. Your sister just sent this.",
  turns:[
   {them:[{t:"honestly I can't believe I'm hosting Thanksgiving AGAIN. every year it's me. mom acts like it's normal and I'm cleaning until 2am.",time:"11:04 PM"},"and don't say you're busy. everyone's busy."],ask:"reply",biff:true,
    hint:"BIFF: Brief, Informative, Friendly, Firm. 3 sentences max. (You're allowed to answer in the morning, too.)",topic:["thanksgiving","host","rolls","pie","bring","thursday"],
    opts:[{t:"I hear you, and it's been a lot on you. I can bring the rolls and the pie, but I can't host this year. Love you, see you Thursday.",s:3,n:"Brief, informative, friendly, firm. Three sentences. Done."},
          {t:"I'm sorry it feels like that. I can't host but I can help.",s:2,n:"Friendly and firm. Add one fact: exactly what you'll bring."},
          {t:"That's not fair, I offered in 2022 and you said no. And I always bring stuff. And my apartment is tiny. And I work late Wednesdays. And mom never asks me anyway.",s:1,n:"Every extra sentence is a new handle to grab. BIFF keeps it to 3."}]},
   {them:["so that's it? rolls and a pie? wow. must be nice."],ask:"reply",push:true,biff:true,hint:"You don't answer every point. One short line, then stop.",topic:["saturday","talk","said","rolls","pie","thursday"],
    opts:[{t:"I've said what I can. Talk Saturday. 💛",s:3,n:"Short, warm, closed. Then you put the phone down."},
          {t:"It's not just rolls, I'm also bringing drinks and I'll stay late to clean, because I do care…",s:2,n:"Generous, but now you're negotiating by text at midnight."},
          {t:"What do you even want from me?? I can't do everything!!",s:1,n:"Panic punctuation keeps the fight going. One calm line ends it."}]}],
  end:["fine. bring the good pie."],
  deb:["BIFF: Brief, Informative, Friendly, Firm (Bill Eddy, High Conflict Institute). It's a method, not a magic spell.","Shorter replies give fewer handles to grab.","You're allowed not to reply tonight. In the morning the bomb looks like a text again."]},

 {id:"fiveoh2",lv:2,set:"work",who:"Rob (manager)",title:"The 5:02pm “quick thing”",tool:"A boundary with a consequence you control",lesson:"2.3",
  intro:"It's 5:02pm. Your bag is already on your shoulder.",
  turns:[
   {them:[{t:"Hey! Quick thing 🙏",time:"5:02 PM"},"Can you turn these slides around tonight? Client call is at 10am."],ask:"reply",hint:"A boundary is what YOU will do. Offer the time you can, plainly.",topic:["tomorrow","morning","9","nine","slides","first thing"],
    opts:[{t:"I can have the slides done tomorrow by 9, before the 10am call.",s:3,n:"A clear offer you control. No apology needed."},
          {t:"I really can't tonight because I have plans and I've stayed late twice this week and I'm exhausted…",s:2,n:"All true, and now he can argue with each reason."},
          {t:"Sure, no problem!! 😊",s:1,n:"There goes your evening. A yes you don't mean is still a yes."}]},
   {them:["It'll only take you an hour. It's really important."],ask:"reply",push:true,hint:"Broken record. Same offer, same calm. You control your laptop.",topic:["tomorrow","morning","9","nine","slides","first thing"],
    opts:[{t:"I hear it's important. I'll have them ready by 9 tomorrow.",s:3,n:"Same offer, same calm. Then close the laptop at 5:30."},
          {t:"Sorry, I know it's important, I just can't tonight, sorry.",s:2,n:"The no is there. Two sorries make it wobbly."},
          {t:"Okay, I'll try to squeeze it in tonight.",s:1,n:"The pressure moved you. Your offer was fair."}]}],
  end:["Okay. 9am works. Thanks."],
  deb:["A boundary is what you will do: reply tomorrow, close the laptop at 5:30.","“Stop sending me late work” is a request. “I'll look at it at 9” is a boundary.","Then do the thing you said. That's the whole trick."]},

 {id:"dessert",lv:2,set:"group",who:"Family 🏡",title:"“Lay off the desserts, sweetheart”",tool:"A boundary with a consequence you control",lesson:"2.3",
  intro:"You posted beach photos in the family chat. Then this.",
  turns:[
   {them:[{f:"Uncle Ray",t:"Great beach pics! 😄 Might want to lay off the desserts though, sweetheart"},{f:"Aunt Mel",t:"Ray!"}],ask:"reply",hint:"Say what you will do, not what he must do. One clear boundary.",topic:["body","weight","comment","topic","desserts","chat"],
    opts:[{t:"I'm not going to talk about my body. If it comes up again, I'll leave the chat for a while.",s:3,n:"A boundary: what YOU will do. You control your own phone."},
          {t:"Please stop commenting on my weight.",s:2,n:"Clear! It's a request, though. Add what you'll do if it happens again."},
          {t:"Haha 😅",s:1,n:"The usual: nothing. You're allowed to say something."}]},
   {them:[{f:"Uncle Ray",t:"I'm just worried about you!"}],ask:"reply",push:true,okShort:true,hint:"No arguing, no explaining. A short “okay”, then you do the thing.",topic:["body","weight","comment","topic","chat","mute"],
    opts:[{t:"Okay. (Then you mute the chat for the evening.)",s:3,n:"That's it. You said what you'd do, and you did it."},
          {t:"If you were worried you'd ask how I am, not comment on my body, because that's not what worry looks like…",s:2,n:"True, but now you're debating him in front of the whole family."},
          {t:"I know, sorry, I didn't mean to be rude.",s:1,n:"You weren't rude. You set a boundary."}]}],
  end:[{f:"Aunt Mel",t:"Anyway! Who's bringing the potato salad? 🥔"}],
  deb:["“Stop talking about my weight” is a request. “If it comes up, I'll leave the chat” is a boundary.","He may not apologize. You still kept your word to yourself.","If nothing changes, that's information: how long you stay, where you sit, whether you drive yourself."]},

 {id:"spotme",lv:2,set:"friend",who:"Tasha",title:"“Can you spot me again?”",tool:"Boundary + broken record",lesson:"2.3",
  intro:"Tasha still owes you from last time.",
  turns:[
   {them:["hey can you spot me $200 again? 🙏 I'll pay you back this time, promise"],ask:"reply",hint:"A kind, clear no. You don't owe a reason.",topic:["money","$","200","lend","loan","spot"],
    opts:[{t:"I love you, and I'm not able to lend money right now.",s:3,n:"Warm and clear. “Not able to” is the whole reason."},
          {t:"Ugh I'd love to but rent is due and my car needs work and…",s:2,n:"Now she can solve your reasons one by one."},
          {t:"ok sure, I'll send it tonight",s:1,n:"The old habit. Was that a yes you meant?"}]},
   {them:["wow. I thought we were close. I'd do it for you."],ask:"reply",push:true,hint:"That's borrowed guilt. Same warm no.",topic:["money","$","200","lend","loan","close"],
    opts:[{t:"We are close. I'm still not able to lend money.",s:3,n:"Close AND a no. Both can be true."},
          {t:"It's not about being close, it's just that last time it took months to get back and…",s:2,n:"Fair point, but now you're arguing the past. Just repeat the no."},
          {t:"Fine, I'll send $100 but that's it.",s:1,n:"The guilt moved you halfway. That's still moving."}]}],
  end:["ok. fair. sorry for pushing."],
  deb:["You can love someone and still say no to lending money.","Reasons are optional. Each one is something to negotiate.","Say it once, then again. Same words, same warmth."]},

 {id:"dishes",lv:2,set:"roommate",who:"Morgan",title:"The sink has been full since Tuesday",tool:"BIFF: 3 sentences max",lesson:"2.2",
  intro:"A text from your roommate. Some of those dishes are yours.",
  turns:[
   {them:["not to be passive aggressive but the sink has been full since Tuesday.","some of us actually clean around here. just saying."],ask:"reply",biff:true,hint:"BIFF it. Brief, facts, a warm word, a clear close.",topic:["dishes","sink","tonight","clean","schedule"],
    opts:[{t:"Fair, some of those are mine. I'll do them tonight. Want to make a dish schedule this weekend?",s:3,n:"Owns the fact, gives the plan, closes the loop."},
          {t:"Omg so sorry!! I've been so slammed, I'll do them right now, sorry sorry",s:2,n:"Friendly, but three sorries for a sink. One fact and one plan is enough."},
          {t:"Some of us actually work 12 hour shifts, but sure, I'm the problem. Also half of those are yours.",s:1,n:"Matching the jab starts round two."}]},
   {them:["it's not just the dishes tbh. it's like every week."],ask:"reply",push:true,biff:true,hint:"Don't answer the whole history. One line, a plan, done.",topic:["dishes","sink","tonight","saturday","schedule","weekend"],
    opts:[{t:"Let's sort it out Saturday with a schedule. Dishes done tonight.",s:3,n:"A plan, a time, nothing to debate by text."},
          {t:"I know, I'm sorry, I've just had so much going on with work and my family and…",s:2,n:"Kind, but this is turning into a life story. Keep it to the plan."},
          {t:"Every week?? Name ONE other time.",s:1,n:"Now you're litigating the past. BIFF skips that."}]}],
  end:["ok. saturday. thanks"],
  deb:["BIFF works for small stuff too, not just big fights.","Owning your part isn't losing. It's one fact.","Move the history talk to a calm time, out loud, not by text."]},

 {id:"replyall",lv:2,set:"work",who:"#launch-team",title:"Blamed in the team chat",tool:"BIFF: 3 sentences max",lesson:"2.2",
  intro:"You're on design. You sent the files Monday at 4:12pm.",
  turns:[
   {them:[{f:"Kim",t:"Just flagging for everyone: the launch delay is on the design side."},{f:"Kim",t:"Design was supposed to send files Monday."}],ask:"reply",biff:true,hint:"Facts, no blame, a clear next step. Three sentences max.",topic:["files","monday","4:12","sent","link","standup"],
    opts:[{t:"Thanks for flagging! The files went out Monday at 4:12pm, link below. Happy to walk through them at standup.",s:3,n:"Facts and a link beat a defense. Friendly, and done."},
          {t:"Sorry for the confusion! I think I sent them Monday? Maybe they didn't go through.",s:2,n:"Friendly, but you're doubting your own record. You did send them."},
          {t:"That's not true and you know it. Check your email before you blame people.",s:1,n:"Right facts, wrong temperature. The whole team is reading."}]},
   {them:[{f:"Kim",t:"Not trying to start anything, just being transparent 🙂"}],ask:"reply",push:true,biff:true,hint:"No need to win. One friendly close.",topic:["standup","files","link","all good","see"],
    opts:[{t:"All good! See everyone at standup. 👍",s:3,n:"You let it end. In a group, the calm one looks like the grown-up."},
          {t:"Totally, I just want everyone to know it wasn't me, because I really did send them…",s:2,n:"The facts already did that job. You can stop."},
          {t:"Transparent would be checking first 🙂",s:1,n:"A jab with a smiley is still a jab, and now the team is watching."}]}],
  end:[{f:"Kim",t:"Found them. Thanks!"}],
  deb:["In a group, the calm one looks like the grown-up.","Facts and a link beat a defense.","Keep your own notes: date, time, what was sent."]},

 /* ---------------- LEVEL 3 · STAY SAFE ---------------- */
 {id:"twenty",lv:3,set:"roommate",who:"Riley",title:"Forty minutes about dishes",tool:"The 20-minute door",lesson:"3.1",
  intro:"The argument started about dishes. That was forty minutes ago. Your face is hot.",
  turns:[
   {them:["You never do anything around here.","Like, ever."],ask:"reply",hint:"Your door line: say it out loud, say how long, say when you're back.",topic:["20","twenty","minutes","back","8:30","break"],
    opts:[{t:"I'm flooded. I'm going to take 20 minutes, and I'll be back at 8:30.",s:3,n:"Say it, say how long, come back. That's a door, not a slam."},
          {t:"That's not true, I did the trash Monday and the bathroom Sunday and…",s:2,n:"Defending your chore list at minute forty won't land. Your body needs a break first."},
          {t:"Whatever. I'm done.",s:1,n:"Vanishing leaves them guessing. A real door has a return time."}]},
   {them:["So you're just leaving?"],ask:"reply",push:true,hint:"It's a pause, not a punishment. Say when you're back.",topic:["20","twenty","minutes","back","8:30","break"],
    opts:[{t:"I'm not leaving the talk. I'll be back at 8:30.",s:3,n:"A pause with a time on it. Then you walk around the block."},
          {t:"I just need a minute because I can't think and you keep talking over me and…",s:2,n:"True, but you're explaining while flooded. Short is enough."},
          {t:"Yep.",s:1,n:"A one-word exit feels like a slammed door. Add your return time."}]}],
  end:["…fine. 8:30."],
  deb:["A real door has 3 parts: say it, say how long, come back. At 8:30: “Okay, I'm back.”","Gottman and Silver (1999) suggest a break of at least 20 minutes when you're flooded.","If someone follows you, blocks the door or takes your phone when you pause, that's not about your line. That's information."]},

 {id:"notdone",lv:3,set:"partner",who:"Jamie",title:"“We're not done talking”",tool:"Leaving a talk (short exit)",lesson:"3.3",
  intro:"It's almost midnight. The same argument, round four.",
  turns:[
   {them:[{t:"We're not done talking about this.",time:"11:48 PM"},"You can't just go to sleep."],ask:"reply",hint:"Leaving a talk: short, kind, with a time to pick it up.",topic:["tomorrow","tonight","morning","7","talk","sleep"],
    opts:[{t:"I'm done for tonight. Let's talk tomorrow at 7, after dinner.",s:3,n:"Short exit plus a time. A pause, not a punishment."},
          {t:"I'm not trying to avoid you, I'm just so tired because work was long and…",s:2,n:"Kind, but explaining keeps the talk going. Say the exit and the time."},
          {t:"OMG fine, let's keep going then.",s:1,n:"Round five at midnight rarely helps anyone."}]},
   {them:["If you stop now it means you don't care."],ask:"reply",push:true,hint:"Borrowed guilt. Same exit line, then actually stop.",topic:["tomorrow","tonight","morning","7","talk","goodnight"],
    opts:[{t:"I care, and I'm done for tonight. Tomorrow at 7. Goodnight.",s:3,n:"Caring and stopping can be true together. Then you really stop."},
          {t:"I do care. That's why I'd rather talk when I'm not exhausted.",s:2,n:"True and kind. Add the time, then stop."},
          {t:"Of course I care!! How can you even say that??",s:1,n:"Panic punctuation means the hook landed. Breathe, then the exit line."}]}],
  end:["fine. 7."],
  deb:["Leaving a talk: “I'm done for tonight.” Then actually stop.","Give a time to pick it up. That makes it a pause.","If stopping always gets punished, that's a pattern worth checking (lesson 3.2)."]},

 {id:"whereareyou",lv:3,set:"partner",who:"Drew",title:"“Where are you?”",tool:"Rough patch or pattern? (no line this time)",lesson:"3.2 + 3.3",safe:true,
  intro:"You're at dinner with your friend Sam. This isn't the first week like this.",
  turns:[
   {them:[{t:"where are you",time:"2:14 PM"},{t:"why haven't you answered",time:"2:22 PM"},"send me a pic of who you're with","even your mom thinks you're being unfair lately"],ask:"choice",
    q:"It's like this most weeks: check-ins, rules about who you see, other people brought in to say you're wrong. What is this?",
    o:["A rough patch. Everyone has bad days.","A pattern: the same thing, mostly one way, again and again."],a:1,
    why:"A pattern. One grumpy text is ordinary. Weeks of check-ins and rules about who you see add up to something else (Evan Stark, 2007). Behaviours only, no labels."},
   {them:[],ask:"choice",q:"So what's your next step?",
    o:["Find the perfect calm line to send back","Write a BIFF reply explaining where you are","No line. Don't argue or confront. Check the pattern list privately, save the hotline under a plain name, tell one safe person."],a:2,
    why:"A line fixes a moment. It doesn't fix a pattern. When the list is long, stop working on lines and start working on exits. The hotline can help you make a plan: 1-800-799-7233, or text START to 88788."}],
  end:[],
  deb:["The right answer here wasn't a line. It was a plan.","Pattern signs: monitoring, rules about who you see, others brought in to say you're wrong.","Never show the checklist to them. Keep it private."]},

 {id:"date",lv:3,set:"date",who:"Ben",title:"The date that turned weird",tool:"Leave, no speech needed",lesson:"3.3",safe:true,
  intro:"First date. It started fine. Now he keeps pushing, and your gut says go.",
  turns:[
   {them:["come on, one more drink, don't be boring","you don't need to text your friend, she can wait 😉","you're kind of uptight lol"],ask:"choice",q:"Your gut says: I want to leave. What do you do?",
    o:["Explain why you're uncomfortable so he understands","Stay a bit longer so it's not awkward","Leave now. No speech: “I'm heading home.” Text your friend, take your own ride."],a:2,
    why:"When you want out, the job isn't the perfect final line. The job is going. You don't owe an explanation on the way out."},
   {them:["wait, you're leaving? it's not even late. I'll get you another drink"],ask:"choice",q:"He pushes back. Now what?",
    o:["Say it again and keep walking: “I'm heading home. Night!” Your own ride, your friend on the phone.","Stay, so he doesn't get upset","Plan a long text for later explaining why"],a:0,
    why:"Broken record, with your feet. If you ever feel unsafe, go somewhere public and call 911."}],
  end:[],
  deb:["Leaving is a complete answer.","Set up your three safe things before you need them: a number, a person, a place.","Your gut is information. You don't need proof to go home."]},

 {id:"hangup",lv:3,set:"family",who:"Dad",title:"An hour of going in circles",tool:"Leaving a call (short exit)",lesson:"3.3",
  intro:"You've been texting with Dad for an hour about your job change. It keeps looping.",
  turns:[
   {them:["I just don't understand how you could throw away a stable job.","Your mother and I sacrificed so much."],ask:"reply",hint:"Leaving a conversation: short and kind, plus when you'll talk next.",topic:["sunday","tomorrow","later","talk","call","done","tonight"],
    opts:[{t:"I know you worry. I'm done talking about my job tonight. I'll call you Sunday.",s:3,n:"Warm, short, and a time to pick it up."},
          {t:"I didn't throw it away, I planned it for a year and saved and…",s:2,n:"Hour two of defending won't land. Use your exit."},
          {t:"Because I was MISERABLE, Dad. Do you even care about that??",s:1,n:"Totally human. It also starts hour two."}]},
   {them:["We're not finished. You always run away from hard conversations."],ask:"reply",push:true,hint:"Same exit, then actually put the phone down.",topic:["sunday","tomorrow","later","talk","call","done","tonight"],
    opts:[{t:"I hear you. I'm done for tonight. Talk Sunday. Love you.",s:3,n:"Broken record. Then the phone goes face down."},
          {t:"I'm not running away, I just think we keep going in circles.",s:2,n:"True. Add when you'll talk next, then stop."},
          {t:"I don't ALWAYS run away! Name one time!",s:1,n:"Now you're debating “always”. Just use your exit."}]}],
  end:["Fine. Sunday."],
  deb:["Leaving a call: “I'm going to hang up now.” Then really hang up, even mid-sentence.","Same for texts: say it once, put the phone face down.","If you think someone might react badly, skip the line and just go."]},

 {id:"pileon",lv:3,set:"group",who:"College crew",title:"The group chat pile-on",tool:"A door for group chats",lesson:"3.1",
  intro:"An old story about you. Everyone's piling on.",
  turns:[
   {them:[{f:"Nina",t:"lol remember when you cried at the bowling alley 😂"},{f:"Omar",t:"classic. so sensitive"},{f:"Nina",t:"we're just joking!! don't be weird about it"}],ask:"reply",hint:"You can step out of a chat too. Say it, say when you're back.",topic:["tonight","tomorrow","later","chat","stepping","joke"],
    opts:[{t:"Not my favorite joke. I'm stepping away from the chat tonight, catch you tomorrow.",s:3,n:"Name it lightly, take a door, say when you're back."},
          {t:"It wasn't even about bowling, I was going through a lot that month because…",s:2,n:"You don't owe the group the backstory."},
          {t:"WOW. Thanks guys. Really nice.",s:1,n:"Sarcasm in caps invites round two."}]},
   {them:[{f:"Omar",t:"omg don't be dramatic 🙄"}],ask:"reply",push:true,hint:"Broken record, then mute. No need to win.",topic:["tonight","tomorrow","later","chat","logging","off"],
    opts:[{t:"All good. Logging off for tonight. 👋",s:3,n:"Then you actually log off. That's the door."},
          {t:"I'm not being dramatic, I just didn't like it.",s:2,n:"Honest! Then step out, so it doesn't become a debate."},
          {t:"Sorry, I didn't mean to make it weird.",s:1,n:"You didn't make it weird. You just didn't laugh."}]}],
  end:[{f:"Nina",t:"ok ok sorry 💛 talk tmrw"}],
  deb:["You can use a door in a group chat: mute, log off, come back tomorrow.","“Just joking” doesn't make it land softer. You decide what's funny about you.","Coming back is part of the door. Pausing isn't punishing."]}
];

var COPY={
 title:"Practice phone",
 head:"Practice the hard texts before they're real.",
 sub:"Made-up texts from friends, dates, family and work. Type your reply or tap “Show me 3 options”, and get a kind tip right away. Nothing you type leaves this page.",
 lvTip:["Spot the move before you answer.","Say one calm line, then say it again.","Know when the answer is a door, not a line."],
 exitBtn:"🚪 Too close to home?",
 exitHead:"It's okay to stop here.",
 exitBody:"If anyone might hurt you, don't practice a confrontation: get somewhere safe first.",
 exitMore:"You can close this page anytime. Nothing you typed is saved or sent.",
 foot:"Education, not therapy. Made-up scenes for practice only, never for winning. Nothing you type is sent anywhere."
};
/* ===================== engine (no need to edit below) ===================== */
var LV=[{n:1,name:"Notice it",emoji:"🔍"},{n:2,name:"Say it",emoji:"💬"},{n:3,name:"Stay safe",emoji:"🚪"}];
var SET={friend:["Friend","🧋"],date:["Date","🌹"],partner:["Partner","💞"],family:["Family","🏡"],work:["Work","💼"],roommate:["Roommate","🛋️"],group:["Group chat","👥"]};
var KEY="tn-practice-v1",MEM=false;
function load(){try{return JSON.parse(localStorage.getItem(KEY)||"{}")||{}}catch(e){MEM=true;return window.__tnpmem||{}}}
function save(o){window.__tnpmem=o;try{localStorage.setItem(KEY,JSON.stringify(o))}catch(e){MEM=true}}
function rm(){try{return window.matchMedia("(prefers-reduced-motion: reduce)").matches}catch(e){return false}}
function fine(){try{return window.matchMedia("(pointer: fine)").matches}catch(e){return false}}
function esc(s){return String(s).replace(/[&<>"']/g,function(c){return{"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]})}
function stars(n){var h="";for(var i=1;i<=3;i++)h+=i<=n?"★":"☆";return h}
function best(t){for(var i=0;i<t.opts.length;i++)if(t.opts[i].s===3)return t.opts[i].t;return t.opts[0].t}
function shuffle(a){a=a.slice();for(var i=a.length-1;i>0;i--){var j=Math.floor(Math.random()*(i+1));var x=a[i];a[i]=a[j];a[j]=x}return a}

/* ---------- the reply checker: all rules, all on this device ---------- */
function check(txt,t){
 var s=txt.trim(),low=s.toLowerCase().replace(/[’‘]/g,"'"),flags=[],good=[],lenOk=false,lenFlag=null,meta;
 var words=(s.match(/[A-Za-z0-9$][A-Za-z0-9'’$:]*/g)||[]).length;
 var sents=s.split(/[.!?…]+(?=\s|$)/).filter(function(x){return /[a-z0-9]/i.test(x)}).length||1;
 function n(re){return(low.match(re)||[]).length}
 // length (shown as its own line, and it counts toward the stars)
 if(t.biff){
  meta="📏 "+sents+(sents===1?" sentence":" sentences")+", "+words+" words · BIFF aim: 3 sentences or fewer";
  if(sents>3)lenFlag=sents+" sentences. BIFF is 3 or fewer: every extra sentence is one more thing to argue with.";
  else if(words>60)lenFlag=words+" words. Even in 3 sentences, shorter gives them less to grab.";
  else if(words>=3||t.okShort)lenOk=true;
 }else{
  meta="📏 "+words+(words===1?" word":" words")+" · aim: 20 or fewer";
  if(words>20)lenFlag=words+" words. Short is easier to say with a pounding heart.";
  else if(words>=3||t.okShort)lenOk=true;
 }
 // sorry ("sorry it's felt like a lot" is care, not an apology, so it isn't counted)
 var sorry=n(/\b(sorry|apologi[sz]e|apologies)\b(?! (it|it's|that|you|you're|to hear|for your))/g);
 if(t.sorryOk){if(sorry===1)good.push("A real sorry for a real thing. One is enough.");else if(sorry>1)flags.push("One sorry is enough. More than that, and they end up comforting you.")}
 else if(sorry)flags.push("You said “sorry”, but you didn't do anything wrong here. Try it without.");
 // JADE: justify, argue, defend, explain
 var bc=n(/\b(because|cause|cuz|since)\b/g),jade=n(/\b(the reason|it's just that|i was just|i didn't mean|in my defen[cs]e|let me explain|that's not true|i'm not trying to|to be fair|i only|actually|literally|that's not fair)\b/g),trail=/(and|because|so)\s*(…|\.\.\.)\s*$/.test(low);
 if(bc>=2||jade>=2||(bc>=1&&(words>20||jade>=1||/(…|\.\.\.)\s*$/.test(low)))||trail)flags.push("Lots of explaining. You don't owe a case file. Justify, argue, defend, explain (JADE) just gives them more to push on.");
 // giving in, doubting yourself
 if(!t.sorryOk&&/\b(ok(ay)?,? sure|sure,? no problem|i'll (try to )?(squeeze|send|come|make it work|move things)|fine,? i'll|i guess i (can|could)|i'll try)\b/.test(low))flags.push("That sounds like a yes you might not mean. If it's a no, you're allowed to keep it a no.");
 if(/\b(i could be wrong|i might be wrong|maybe i misread|maybe i'm wrong|i'm pretty sure|maybe it's just me|probably overreacting)\b/.test(low))flags.push("“I could be wrong” hands over your memory. You can trust what you saw.");
 // fight-starters
 if(/\bbut you\b/.test(low))flags.push("“But you…” turns it into a fight about them. Try “and I…” instead.");
 if(/\byou('re| are)?( \w+)? (always|never)\b|\bevery time you\b/.test(low))flags.push("“You always / never” starts a debate about the past. Stick to this one time.");
 if(/\b(never ?mind|forget it|it's fine|whatever|no worries|no big deal|my bad)\b|^\s*fine\b/.test(low)&&!t.okShort)flags.push("“Never mind / it's fine” drops your point. You're allowed to keep it.");
 var caps=(s.match(/\b[A-Z]{3,}\b/g)||[]).filter(function(w){return["BIFF","JADE","ASAP","HR"].indexOf(w)<0});
 if(caps.length)flags.push("ALL CAPS reads like shouting in a text. Your calm voice is lowercase.");
 if(n(/\?/g)>=2||/[?!]{2,}/.test(s))flags.push("Lots of ?? or !! can read as panic or a fight. One calm sentence does more.");
 if(lenFlag)flags.push(lenFlag);
 if(words<3&&!t.okShort)flags.push("Short is good, but say what you need. Name the topic in a few words.");
 // credit
 if(/\bi (hear|know|get|understand|see)\b[^.?!]{0,60}\band\b/.test(low)||/\b(i|i'm|i am|i'd|i would|i will|i'll|and)\s+(\w+\s+)?still\b/.test(low)||/\bstill (want|like|can't|not|need|sitting|works|going)\b/.test(low))good.push("Calm-line shape: you heard them, and you still kept your point.");
 if(t.topic&&t.topic.some(function(k){return low.indexOf(k)>-1}))good.push("You named the topic, plainly.");
 if(/\bi('m| am| feel| felt| need| want| would| will|'d|'ll| can| can't| won't| don't| prefer| love| hear| know)\b/.test(low))good.push("An “I” statement: about you, not about them.");
 if(/\b(tomorrow|tonight|sunday|monday|tuesday|wednesday|thursday|friday|saturday|weekend|later|goodnight|good night|bye|talk soon|see you|see everyone|catch you|logging off|i'm done|i'm going to|i'll be back|i'll call|i'll have|i'll do|i'll leave|i'll step|i'll mute|that's my answer|mute|at \d|by \d|\d ?(am|pm))\b/.test(low)||/^okay\.?$/.test(low))good.push("A clear end. Nothing left hanging.");
 if(t.biff&&/\b(thanks|thank you|love|appreciate|hear you|glad|happy to|hope|fair)\b|💛|❤️|🙏/.test(low))good.push("A warm word: that's the F for Friendly.");
 var kept=good.some(function(g){return /^(Calm-line|You named)/.test(g)});
 if(lenOk)good.push(t.biff?"BIFF-sized. Nothing extra to grab.":"Short and sayable.");
 var f=flags.length,c=good.length,st=(f===0&&c>=3)?3:(f<=1&&c>=2)?2:1;
 if(st>1&&!kept&&!t.okShort)st--; // no topic, no calm line: the point went missing
 if(t.okShort&&words<=5&&f===0){st=3;good=good.filter(function(g){return g!=="Short and sayable."});good.unshift("Short on purpose. Now you do the thing you said.")}
 return{st:st,flags:flags,good:good.slice(0,3),meta:meta,words:words,sents:sents};
}
var HEAD={3:"Steady. That's the one.",2:"Good bones. One small tweak.",1:"Brave first try. Let's make it lighter."};

/* ---------- styles ---------- */
var css=".tnp{font-family:'TikTok Sans',system-ui,-apple-system,'Segoe UI',sans-serif;color:#141414;line-height:1.45;max-width:520px;margin:0 auto;font-size:16px;text-align:left}"+
".tnp *{box-sizing:border-box}.tnp button{font-family:inherit;cursor:pointer}"+
".tnp :focus-visible{outline:3px solid #141414;outline-offset:2px}"+
".tnp .bar{display:flex;align-items:center;justify-content:space-between;gap:8px;margin:0 0 10px;flex-wrap:wrap}"+
".tnp .kick{font-family:'Reenie Beanie',cursive;font-size:28px;line-height:1;color:#951415}"+
".tnp .exit{min-height:44px;border-radius:999px;border:2px solid #141414;background:#fff;color:#141414;font-weight:700;font-size:15px;padding:8px 14px}"+
".tnp .card{background:#FAF2E9;border:1px solid #e3d3c2;border-radius:18px;padding:18px}"+
".tnp h3{font-family:Adv,Advercase,Georgia,serif;font-weight:400;font-size:26px;line-height:1.1;margin:0 0 8px}"+
".tnp .sub{margin:0 0 14px;color:#3d3430}"+
".tnp .tabs{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:0 0 8px}"+
".tnp .tab{min-height:52px;border-radius:14px;border:2px solid #e3d3c2;background:#fff;color:#141414;font-weight:700;font-size:14px;padding:6px 4px;line-height:1.15}"+
".tnp .tab[aria-pressed=true]{background:#141414;border-color:#141414;color:#FAF2E9}"+
".tnp .lvtip{font-size:14px;color:#6a5d54;margin:4px 0 10px}"+
".tnp .sc{display:flex;align-items:center;gap:12px;width:100%;min-height:64px;text-align:left;background:#fff;border:1px solid #e3d3c2;border-radius:14px;padding:10px 12px;margin:0 0 8px;color:#141414}"+
".tnp .sc:hover{border-color:#951415}.tnp .sc .e{font-size:24px;width:40px;height:40px;flex:0 0 40px;border-radius:50%;background:#F3E2D6;display:flex;align-items:center;justify-content:center}"+
".tnp .sc b{display:block;font-size:16px}.tnp .sc small{display:block;color:#6a5d54;font-size:13px}.tnp .sc .st{margin-left:auto;color:#951415;font-size:15px;letter-spacing:1px;white-space:nowrap}"+
".tnp .prog{font-size:14px;color:#6a5d54;margin:10px 0 0;text-align:center}"+
".tnp .phone{background:#141414;border-radius:34px;padding:10px;box-shadow:0 14px 34px rgba(34,5,5,.18)}"+
".tnp .scr{background:#fff;border-radius:26px;overflow:hidden;display:flex;flex-direction:column;height:640px}"+
".tnp .top{display:flex;align-items:center;gap:10px;padding:10px 12px;border-bottom:1px solid #eee;background:#fbf8f5}"+
".tnp .back{min-width:44px;min-height:44px;border:0;background:transparent;font-size:30px;line-height:1;color:#141414;border-radius:12px}"+
".tnp .av{width:38px;height:38px;flex:0 0 38px;border-radius:50%;background:#d9d4cf;color:#141414;display:flex;align-items:center;justify-content:center;font-weight:700}"+
".tnp .top .who{flex:1;min-width:0}.tnp .top .x{min-height:40px;border-radius:999px;border:1.5px solid #141414;background:#fff;color:#141414;font-weight:700;font-size:13px;padding:6px 10px;white-space:nowrap}.tnp .top b{display:block;font-size:16px;line-height:1.2}.tnp .top small{display:block;font-size:12px;color:#6a5d54;line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}.tnp .top b{white-space:nowrap;overflow:hidden;text-overflow:ellipsis}"+
".tnp .chat{flex:1;min-height:0;overflow-y:auto;padding:14px 12px;display:flex;flex-direction:column;gap:6px;background:#fff;scroll-behavior:smooth}"+
".tnp .m{max-width:80%;padding:9px 13px;border-radius:20px;font-size:16px;line-height:1.35;word-wrap:break-word;white-space:pre-wrap}"+
".tnp .m.th{align-self:flex-start;background:#E9E6E2;color:#141414;border-bottom-left-radius:6px}"+
".tnp .m.me{align-self:flex-end;background:#951415;color:#fff;border-bottom-right-radius:6px}"+
".tnp .from{align-self:flex-start;font-size:12px;color:#6a5d54;margin:6px 0 -3px 12px}"+
".tnp .time{align-self:center;font-size:12px;color:#85837B;margin:6px 0 2px}"+
".tnp .ty{display:flex;gap:4px;align-items:center;padding:13px 14px}.tnp .ty i{width:8px;height:8px;border-radius:50%;background:#8f8a85;display:block;animation:tnpb 1.1s infinite ease-in-out}"+
".tnp .ty i:nth-child(2){animation-delay:.15s}.tnp .ty i:nth-child(3){animation-delay:.3s}"+
"@keyframes tnpb{0%,60%,100%{transform:translateY(0);opacity:.45}30%{transform:translateY(-4px);opacity:1}}"+
".tnp .co{align-self:stretch;background:#FAF2E9;border:1px solid #e3d3c2;border-radius:16px;padding:12px 14px;margin:8px 0;font-size:15px;animation:tnpin .25s ease}"+
".tnp .co .lab{display:block;font-size:11px;letter-spacing:.12em;text-transform:uppercase;color:#951415;font-weight:700;margin:0 0 4px}"+
".tnp .co p{margin:4px 0}.tnp .co ul{margin:6px 0;padding:0;list-style:none}.tnp .co li{margin:4px 0;padding-left:22px;position:relative}.tnp .co li span{position:absolute;left:0}"+
".tnp .co .stars{font-size:22px;color:#951415;letter-spacing:2px;line-height:1}"+
".tnp .co .try{background:#fff;border-left:3px solid #141414;border-radius:8px;padding:8px 10px;margin:8px 0}"+
".tnp .ob{display:block;width:100%;min-height:48px;text-align:left;background:#fff;border:2px solid #e3d3c2;border-radius:12px;padding:10px 12px;margin:6px 0;font-size:15px;color:#141414}"+
".tnp .ob.ok{border-color:#2e7d32;background:#e8f5e9}.tnp .ob.no{border-color:#951415}.tnp .ob:disabled{cursor:default}"+
".tnp .btns{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}"+
".tnp .b{min-height:48px;border-radius:12px;padding:10px 14px;font-weight:700;font-size:15px;border:2px solid #141414;background:#fff;color:#141414;flex:1 1 auto}"+
".tnp .b.p{background:#951415;border-color:#951415;color:#fff}.tnp .b:disabled{opacity:.45;cursor:default}"+
".tnp .comp{border-top:1px solid #eee;padding:10px 10px 12px;background:#fbf8f5}"+
".tnp .hint{font-size:14px;color:#3d3430;margin:0 2px 8px}"+
".tnp .row{display:flex;gap:8px;align-items:flex-end}"+
".tnp textarea{flex:1;min-height:48px;max-height:140px;resize:none;font:inherit;font-size:16px;padding:12px 14px;border:1px solid #cfc3b8;border-radius:22px;background:#fff;color:#141414}"+
".tnp .send{width:48px;height:48px;flex:0 0 48px;border-radius:50%;border:0;background:#951415;color:#fff;font-size:22px;font-weight:700}"+
".tnp .send:disabled,.tnp textarea:disabled{opacity:.5;cursor:default}"+
".tnp .row2{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:8px}"+
".tnp .show{min-height:44px;border-radius:999px;border:2px solid #e3d3c2;background:#fff;color:#141414;font-weight:700;font-size:14px;padding:8px 14px}"+
".tnp .wc{font-size:13px;color:#6a5d54}.tnp .wc.over{color:#951415;font-weight:700}"+
".tnp .opts .ob{margin:0 0 6px}"+
".tnp .safe{background:#fff;border:2px solid #141414;border-radius:18px;padding:18px}"+
".tnp .safe h3{font-size:24px}.tnp .safe .big{font-size:18px;font-weight:700;margin:6px 0 12px}"+
".tnp .safe ul{list-style:none;padding:0;margin:0 0 12px}.tnp .safe li{margin:0 0 8px}"+
".tnp .safe a{color:#141414;font-weight:700;white-space:nowrap}"+
".tnp .foot{font-size:13px;color:#6a5d54;text-align:center;margin:12px 0 0}"+
".tnp .sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}"+
".tnp [hidden]{display:none!important}"+
"@keyframes tnpin{from{opacity:0;transform:translateY(6px)}to{opacity:1;transform:none}}"+
".tnpc{position:fixed;top:-10px;width:8px;height:10px;z-index:99999;pointer-events:none;animation:tnpf 1.5s ease-in forwards}@keyframes tnpf{to{transform:translateY(70vh) rotate(540deg);opacity:0}}"+
"@media (max-width:420px){.tnp .scr{height:580px}.tnp .phone{border-radius:28px;padding:7px}.tnp .scr{border-radius:22px}.tnp .card{padding:14px}.tnp .tab{font-size:13px}}"+
"@media (prefers-reduced-motion: reduce){.tnp *,.tnp *:before{animation:none!important;transition:none!important;scroll-behavior:auto!important}.tnp .ty i{opacity:.7}}";
if(!document.getElementById("tnp-css")){var stl=document.createElement("style");stl.id="tnp-css";stl.textContent=css;document.head.appendChild(stl)}
function confetti(){if(rm())return;var cols=["#951415","#DC898B","#141414","#f2c14e","#DD202F"];for(var i=0;i<18;i++){var p=document.createElement("i");p.className="tnpc";p.style.left=(15+Math.random()*70)+"vw";p.style.background=cols[i%cols.length];p.style.animationDelay=(Math.random()*.35)+"s";p.style.borderRadius=i%2?"50%":"2px";document.body.appendChild(p);setTimeout(function(x){return function(){x.remove()}}(p),2200)}}

/* ---------- the app ---------- */
var uid=0;
function App(root){
 var self=this,P=load(),tok=0,S=null,lv=parseInt(root.getAttribute("data-level")||"1",10)||1,id="tnp"+(++uid);
 root.innerHTML='<div class="tnp"><div class="bar"><span class="kick">'+(root.hasAttribute("data-nokick")?'':esc(COPY.title))+'</span><button type="button" class="exit" data-exit>'+esc(COPY.exitBtn)+'</button></div>'+
  '<div data-main></div><div data-safe hidden></div><p class="foot">'+esc(COPY.foot)+'<span data-mem></span></p></div>';
 var main=root.querySelector("[data-main]"),safe=root.querySelector("[data-safe]");
 root.querySelector("[data-exit]").onclick=function(){showSafe()};
 function memNote(){root.querySelector("[data-mem]").textContent=MEM?" Your stars stay until you close this page.":""}
 function played(){var k=0,s=0;SCENES.forEach(function(x){if(P[x.id]){k++;s+=P[x.id]}});return[k,s]}

 function showSafe(){
  safe.innerHTML='<div class="safe" role="region" aria-label="Safety" tabindex="-1"><h3>'+esc(COPY.exitHead)+'</h3><p class="big">'+esc(COPY.exitBody)+'</p>'+
   '<ul><li>🚨 <a href="tel:911">911</a> in an emergency</li><li>💜 National DV Hotline <a href="tel:18007997233">1-800-799-7233</a> · text START to <a href="sms:88788">88788</a> · thehotline.org</li><li>🤍 <a href="tel:988">988</a> call or text, in a crisis</li></ul>'+
   '<p>'+esc(COPY.exitMore)+'</p><div class="btns"><button type="button" class="b" data-sm>All scenes</button>'+(S?'<button type="button" class="b" data-sb>Back to my scene</button>':'')+'</div></div>';
  main.hidden=true;safe.hidden=false;var box=safe.querySelector(".safe");box.focus()
  safe.querySelector("[data-sm]").onclick=function(){safe.hidden=true;main.hidden=false;menu()};
  var sb=safe.querySelector("[data-sb]");if(sb)sb.onclick=function(){safe.hidden=true;main.hidden=false};
 }

 function menu(){
  tok++;S=null;var ps=played();
  var h='<div class="card"><h3>'+esc(COPY.head)+'</h3><p class="sub">'+esc(COPY.sub)+'</p><div class="tabs">';
  LV.forEach(function(L){h+='<button type="button" class="tab" data-lv="'+L.n+'" aria-pressed="'+(L.n===lv)+'">'+L.emoji+' Level '+L.n+'<br>'+L.name+'</button>'});
  h+='</div><p class="lvtip">'+esc(COPY.lvTip[lv-1])+'</p><div>';
  SCENES.forEach(function(sc){if(sc.lv!==lv)return;var se=SET[sc.set]||["",""],got=P[sc.id]||0;
   h+='<button type="button" class="sc" data-sc="'+sc.id+'"><span class="e" aria-hidden="true">'+se[1]+'</span><span><b>'+esc(sc.title)+'</b><small>'+esc(se[0])+' · '+esc(sc.tool)+'</small></span><span class="st" aria-label="'+(got?got+' of 3 stars':'not played yet')+'">'+(got?stars(got):"▶")+'</span></button>'});
  h+='</div><p class="prog">'+ps[0]+' of '+SCENES.length+' scenes played · ★ '+ps[1]+'</p></div>';
  main.innerHTML=h;memNote();
  main.querySelectorAll("[data-lv]").forEach(function(b){b.onclick=function(){lv=+b.getAttribute("data-lv");menu();var t=main.querySelector('[data-lv="'+lv+'"]');if(t)t.focus()}});
  main.querySelectorAll("[data-sc]").forEach(function(b){b.onclick=function(){play(b.getAttribute("data-sc"))}});
 }

 /* phone */
 var chat,comp,inp,send,show,opts,hint,wc,r1,r2;
 function play(sid){
  var sc=null;SCENES.forEach(function(x){if(x.id===sid)sc=x});if(!sc)return menu();
  tok++;var my=tok;S={sc:sc,ti:0,best:{},miss:0,my:my};lv=sc.lv;var se=SET[sc.set]||["",""];
  main.innerHTML='<div class="phone"><div class="scr"><div class="top"><button type="button" class="back" data-back aria-label="Back to all scenes">‹</button><span class="av" aria-hidden="true">'+esc(Array.from(sc.who)[0])+'</span><div class="who"><b>'+esc(sc.who)+'</b><small>'+se[1]+' '+esc(se[0])+'</small></div><button type="button" class="x" data-x aria-label="Too close to home? Safety and exit">🚪 Too close?</button></div>'+
   '<div class="chat" data-chat role="log" aria-live="polite" aria-label="Practice chat" tabindex="0"></div>'+
   '<div class="comp"><p class="hint" data-hint>…</p><div class="opts" data-opts hidden></div>'+
   '<div class="row" data-r1><label class="sr" for="'+id+'in">Your reply</label><textarea id="'+id+'in" data-in rows="1" maxlength="400" placeholder="Type your reply…" disabled></textarea><button type="button" class="send" data-send aria-label="Send reply" disabled>↑</button></div>'+
   '<div class="row2" data-r2><button type="button" class="show" data-show disabled>💡 Show me 3 options</button><span class="wc" data-wc aria-live="polite"></span></div></div></div></div>';
  chat=main.querySelector("[data-chat]");inp=main.querySelector("[data-in]");send=main.querySelector("[data-send]");show=main.querySelector("[data-show]");opts=main.querySelector("[data-opts]");hint=main.querySelector("[data-hint]");wc=main.querySelector("[data-wc]");
  main.querySelector("[data-back]").onclick=function(){menu()};main.querySelector("[data-x]").onclick=function(){showSafe()};r1=main.querySelector("[data-r1]");r2=main.querySelector("[data-r2]");
  inp.oninput=function(){grow();count()};
  inp.onkeydown=function(e){if(e.key==="Enter"&&!e.shiftKey&&!e.isComposing){e.preventDefault();submit()}};
  send.onclick=submit;
  show.onclick=function(){if(opts.hidden)showOpts();else{opts.hidden=true;show.textContent="💡 Show me 3 options";show.setAttribute("aria-expanded","false")}};
  lock("Watch the chat…");
  co('<span class="lab">'+LV[sc.lv-1].emoji+' Level '+sc.lv+' · '+esc(LV[sc.lv-1].name)+'</span><p><b>'+esc(sc.title)+'</b> · <i>'+esc(sc.tool)+'</i></p><p>'+esc(sc.intro)+'</p>');
  (sc.you||[]).forEach(function(t){bubble("me",t)});
  wait(rm()?150:700,function(){turn()});
 }
 function alive(){return S&&S.my===tok}
 function wait(ms,fn){var my=tok;setTimeout(function(){if(my===tok)fn()},ms)}
 function down(){if(chat)chat.scrollTop=chat.scrollHeight}
 function bubble(who,t,from){if(from&&who==="th"){var f=document.createElement("div");f.className="from";f.textContent=from;chat.appendChild(f)}var d=document.createElement("div");d.className="m "+who;d.textContent=t;chat.appendChild(d);down();return d}
 function co(html){var d=document.createElement("div");d.className="co";d.innerHTML=html;chat.appendChild(d);down();return d}
 function norm(m){return typeof m==="string"?{t:m}:m}
 function say(list,done){var i=0;(function next(){if(!alive())return;if(i>=list.length)return done();var m=norm(list[i++]);
  if(m.time){var tm=document.createElement("div");tm.className="time";tm.textContent=m.time;chat.appendChild(tm)}
  var ty=document.createElement("div");ty.className="m th ty";ty.setAttribute("aria-label",(m.f||S.sc.who)+" is typing");ty.innerHTML="<i></i><i></i><i></i>";
  if(m.f){var fl=document.createElement("div");fl.className="from";fl.textContent=m.f;chat.appendChild(fl);ty._f=fl}
  chat.appendChild(ty);down();
  wait(rm()?300:Math.min(2300,700+m.t.length*20),function(){if(ty._f)ty._f.remove();ty.remove();bubble("th",m.t,m.f);wait(rm()?120:380,next)})})()}
 function lock(msg){r1.hidden=true;r2.hidden=true;inp.disabled=true;send.disabled=true;show.disabled=true;opts.hidden=true;show.textContent="💡 Show me 3 options";hint.textContent=msg||"";wc.textContent=""}
 function grow(){inp.style.height="auto";inp.style.height=Math.min(140,inp.scrollHeight)+"px"}
 function count(){var t=S&&S.sc.turns[S.ti];if(!t||t.ask!=="reply"){wc.textContent="";return}var v=inp.value.trim(),w=(v.match(/[A-Za-z0-9$][A-Za-z0-9'’$:]*/g)||[]).length;
  if(!v){wc.textContent="";wc.className="wc";return}
  if(t.biff){var s=v.split(/[.!?…]+(?=\s|$)/).filter(function(x){return /[a-z0-9]/i.test(x)}).length||1;wc.textContent=s+"/3 sentences";wc.className="wc"+(s>3?" over":"")}
  else{wc.textContent=w+"/20 words";wc.className="wc"+(w>20?" over":"")}}
 function turn(){if(!alive())return;var t=S.sc.turns[S.ti];if(!t)return end();lock("Watch the chat…");
  say(t.them||[],function(){if(t.ask==="reply")open(t);else ask(t)})}
 function open(t){r1.hidden=false;r2.hidden=false;inp.disabled=false;send.disabled=false;show.disabled=false;inp.value="";grow();count();show.setAttribute("aria-expanded","false");
  hint.textContent=(t.push?"🔁 Pushback. ":"")+(t.hint||"Your turn.");if(fine())try{inp.focus({preventScroll:true})}catch(e){}}
 function showOpts(){var t=S.sc.turns[S.ti],h="";shuffle(t.opts).forEach(function(o){h+='<button type="button" class="ob" data-o="'+t.opts.indexOf(o)+'">'+esc(o.t)+'</button>'});
  opts.innerHTML=h;opts.hidden=false;show.textContent="✕ Hide options";show.setAttribute("aria-expanded","true");
  opts.querySelectorAll("[data-o]").forEach(function(b){b.onclick=function(){pick(t.opts[+b.getAttribute("data-o")])}});var f=opts.querySelector(".ob");if(f&&fine())f.focus()}
 function submit(){if(inp.disabled)return;var v=inp.value.trim();if(!v){hint.textContent="Type a few words first, or tap “Show me 3 options”.";inp.focus();return}
  var t=S.sc.turns[S.ti],r=check(v,t);reply(v,r.st,r.good,r.flags,t,r.meta)}
 function pick(o){var t=S.sc.turns[S.ti];reply(o.t,o.s,o.s===3?[o.n]:[],o.s===3?[]:[o.n],t,"",true)}
 function reply(text,st,good,flags,t,meta,picked){lock("");inp.value="";grow();var me=bubble("me",text);S.best[S.ti]=Math.max(S.best[S.ti]||0,st);
  var h='<span class="lab">Coach</span><div class="stars" role="img" aria-label="'+st+' of 3 stars">'+stars(st)+'</div><p><b>'+HEAD[st]+'</b></p>'+(meta?'<p style="font-size:14px;color:#6a5d54">'+esc(meta)+'</p>':'')+'<ul>';
  flags.slice(0,2).forEach(function(x){h+='<li><span aria-hidden="true">💛</span>'+esc(x)+'</li>'});if(flags.length>2)h+='<li><span aria-hidden="true">💛</span>+'+(flags.length-2)+' more small thing'+(flags.length>3?'s':'')+'. One fix at a time is plenty.</li>';good.slice(0,flags.length?2:3).forEach(function(x){h+='<li><span aria-hidden="true">✓</span>'+esc(x)+'</li>'});
  h+='</ul><p class="try">'+(st===3?'✨ Keep this one. Say it out loud once, then once slower.':'<b>Try this instead:</b> “'+esc(best(t))+'”')+'</p>'+
   '<div class="btns"><button type="button" class="b" data-ag>↻ Say it again</button><button type="button" class="b p" data-go>Keep going →</button></div>';
  var c=co(h);if(st===3)confetti();hint.textContent="Read the tip, then keep going (or try again).";
  var go=c.querySelector("[data-go]"),ag=c.querySelector("[data-ag]");try{go.focus({preventScroll:true})}catch(e){}down();
  ag.onclick=function(){me.remove();c.remove();open(t);if(!picked){inp.value=text;grow();count();try{inp.focus({preventScroll:true})}catch(e){}}};
  go.onclick=function(){go.disabled=true;ag.disabled=true;S.ti++;turn()}}
 function ask(t){var h='<span class="lab">'+(t.ask==="spot"?"🔍 Name it (in your head)":"🚪 Your move")+'</span><p><b>'+esc(t.q)+'</b></p>';
  t.o.forEach(function(o,i){h+='<button type="button" class="ob" data-i="'+i+'">'+esc(o)+'</button>'});
  var c=co(h+'<p data-why></p>');lock(t.ask==="spot"?"Tap your answer in the chat.":"Tap your answer in the chat. No typing on this one.");
  var first=c.querySelector("[data-i]");try{first.focus({preventScroll:true})}catch(e){}down();
  c.querySelectorAll("[data-i]").forEach(function(b){b.onclick=function(){var i=+b.getAttribute("data-i"),ok=i===t.a;if(!ok)S.miss++;
   c.querySelectorAll("[data-i]").forEach(function(x){var j=+x.getAttribute("data-i");x.disabled=true;if(j===t.a)x.className="ob ok";else if(j===i)x.className="ob no"})
   ;c.querySelector("[data-why]").innerHTML=(ok?"✅ <b>Yes.</b> ":(t.ask==="choice"?"💛 <b>Gently:</b> ":"💛 <b>Close.</b> "))+esc(t.why)+'<span class="btns" style="display:flex"><button type="button" class="b p" data-go>Keep going →</button></span>';
   var go=c.querySelector("[data-go]");hint.textContent="Keep going when you're ready.";try{go.focus({preventScroll:true})}catch(e){}down();
   go.onclick=function(){go.disabled=true;S.ti++;turn()}}})}
 function end(){lock("Scene done.");say(S.sc.end||[],function(){var sc=S.sc,ks=Object.keys(S.best),st;
  if(ks.length){var sum=0;ks.forEach(function(k){sum+=S.best[k]});st=Math.max(1,Math.floor(sum/ks.length+0.34))}else st=Math.max(1,3-S.miss);
  P=load();P[sc.id]=Math.max(P[sc.id]||0,st);save(P);memNote();
  var cheer=sc.safe?(st===3?"You chose safety, not a script.":"Safety first, always. You've got it now."):(st===3?"You stayed steady the whole way.":st===2?"Solid. You kept your point.":"You showed up and practiced. That counts.");
  var idx=SCENES.indexOf(sc),nx=SCENES[idx+1];
  var h='<span class="lab">Debrief · lesson '+esc(sc.lesson)+'</span><div class="stars" role="img" aria-label="'+st+' of 3 stars">'+stars(st)+'</div><p><b>'+cheer+'</b></p><ul>';
  sc.deb.forEach(function(x){h+='<li><span aria-hidden="true">•</span>'+esc(x)+'</li>'});h+='</ul>';
  if(sc.safe)h+='<p class="try">If anyone might hurt you: 911 · National DV Hotline 1-800-799-7233 (text START to 88788) · 988.</p>';
  h+='<div class="btns">'+(nx?'<button type="button" class="b p" data-nx>Next scene →</button>':'')+'<button type="button" class="b" data-re>↻ Play again</button><button type="button" class="b" data-mn>All scenes</button></div>';
  var c=co(h);if(st>=2)confetti();
  var f=c.querySelector("button");try{f.focus({preventScroll:true})}catch(e){}down();
  if(nx)c.querySelector("[data-nx]").onclick=function(){play(nx.id)};
  c.querySelector("[data-re]").onclick=function(){play(sc.id)};c.querySelector("[data-mn]").onclick=function(){menu()}})}
 var start=root.getAttribute("data-scene");if(start)play(start);else menu();
}
function run(){
 var els=document.querySelectorAll("[data-tn-practice]:not([data-tnp-ok])");
 if(!els.length&&!document.querySelector("[data-tnp-ok]")){var me=document.currentScript||run._s;if(me&&me.parentNode){var d=document.createElement("div");d.setAttribute("data-tn-practice","");me.parentNode.insertBefore(d,me);els=[d]}}
 Array.prototype.forEach.call(els,function(el){el.setAttribute("data-tnp-ok","1");new App(el)});
}
run._s=document.currentScript;
window.TNPractice={scenes:SCENES,check:check};
if(document.readyState!=="loading")run();else document.addEventListener("DOMContentLoaded",run);setTimeout(run,800);
})();
