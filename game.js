{
/* ---------- languages: English, Hindi, Bengali ----------
   Every text the game puts on screen is written in English; this layer rewrites it
   into the chosen language as it appears, so nothing in the game logic changes. */
const I18N=(()=>{
const E={
'Police car wrecked!':['पुलिस की गाड़ी टूट गई!','পুলিশের গাড়ি ভেঙে গেছে!'],'Another unit is coming':['दूसरी पुलिस गाड़ी आ रही है','আরেকটা পুলিশের গাড়ি আসছে'],'You got away, +150 coins':['आप बच निकले, +150 सिक्के','আপনি পালিয়ে গেছেন, +150 কয়েন'],
/*D2*/'Stickers':['स्टिकर','স্টিকার'],'None':['कोई नहीं','কিছু না'],'Twin':['दो पट्टी','জোড়া দাগ'],'Offset':['एक तरफ़','একপাশে'],'Wave':['लहर','ঢেউ'],'Number':['नंबर','নম্বর'],'Shards':['टुकड़े','টুকরো'],'Sport sedan':['स्पोर्ट सेडान','স্পোর্ট সেডান'],'Drag truck':['ड्रैग ट्रक','ড্র্যাগ ট্রাক'],'Four doors and a hard-edged six. Quick, planted and practical.':['चार दरवाज़े और दमदार छह-सिलेंडर इंजन। तेज़, स्थिर और काम की।','চার দরজা আর জোরালো ছয় সিলিন্ডার ইঞ্জিন। দ্রুত, স্থির আর কাজের।'],'A V8 pickup built to lift its nose. The wheelie king.':['आगे के पहिए उठाने के लिए बनी V8 पिकअप। व्हीली का राजा।','সামনের চাকা তোলার জন্য বানানো V8 পিকআপ। হুইলির রাজা।'],
// Team D3
'Wrong way!':['ग़लत दिशा!','উল্টো দিক!'],'Turned round':['गाड़ी घूम गई','গাড়ি ঘুরে গেছে'],'Best drift':['सबसे अच्छा ड्रिफ़्ट','সেরা ড্রিফট'],'Wrong way: score ×2':['ग़लत दिशा: स्कोर ×2','উল্টো দিক: স্কোর ×২'],'No damage':['कोई नुक़सान नहीं','কোনো ক্ষতি নেই'],
'Customize HUD':['HUD बदलें','HUD সাজান'],'Drag a control to move it. Tap one to change its size.':['किसी बटन को खींचकर जगह बदलें। साइज़ बदलने के लिए उस पर टैप करें।','বোতাম টেনে জায়গা বদলান। সাইজ বদলাতে বোতামে চাপ দিন।'],
'Pick a control':['कोई बटन चुनें','একটা বোতাম বাছুন'],'Size':['साइज़','সাইজ'],'Opacity':['पारदर्शिता','স্বচ্ছতা'],'Reset':['रीसेट','রিসেট'],'Reset all':['सब रीसेट','সব রিসেট'],'Cancel':['रद्द करें','বাতিল'],'Save':['सेव करें','সেভ করুন'],
'Layout saved':['लेआउट सेव हो गया','লেআউট সেভ হয়েছে'],'Layout reset':['लेआउट रीसेट हो गया','লেআউট রিসেট হয়েছে'],'HUD layout':['HUD लेआउट','HUD লেআউট'],'Edit':['बदलें','সাজান'],
'Steering wheel':['स्टीयरिंग','স্টিয়ারিং'],'Left':['बाएँ','বাঁয়ে'],'Right':['दाएँ','ডানে'],'Gas':['गैस','গ্যাস'],'Brake':['ब्रेक','ব্রেক'],'Nitro':['नाइट्रो','নাইট্রো'],'Handbrake':['हैंडब्रेक','হ্যান্ডব্রেক'],'Horn':['हॉर्न','হর্ন'],
'Speedometer':['स्पीडोमीटर','স্পিডোমিটার'],'Map':['नक्शा','ম্যাপ'],'Top buttons':['ऊपर के बटन','ওপরের বোতাম'],'Tilt bar':['टिल्ट बार','টিল্ট বার'],'Score':['स्कोर','স্কোর'],'Stats':['आँकड़े','তথ্য'],
'For full screen: tap Share, then Add to Home Screen':['फ़ुल स्क्रीन के लिए: Share दबाएँ, फिर Add to Home Screen','ফুল স্ক্রিনের জন্য: Share চাপুন, তারপর Add to Home Screen'],
// menus
'Car':['कार','গাড়ি'],'Race':['रेस','রেস'],'Controls':['कंट्रोल','কন্ট্রোল'],'Display':['डिस्प्ले','ডিসপ্লে'],
'Loading':['लोड हो रहा है','লোড হচ্ছে'],'Loading…':['लोड हो रहा है…','লোড হচ্ছে…'],'Downloading…':['डाउनलोड हो रहा है…','ডাউনলোড হচ্ছে…'],
'Building the road…':['सड़क बन रही है…','রাস্তা তৈরি হচ্ছে…'],'Rendering':['बन रहा है','তৈরি হচ্ছে'],
'Start race':['रेस शुरू करें','রেস শুরু করুন'],'Drive':['चलाएँ','চালান'],
'Mode':['मोड','মোড'],'Highway':['हाईवे','হাইওয়ে'],'Police':['पुलिस','পুলিশ'],'Arena':['एरीना','অ্যারেনা'],'Circuit':['सर्किट','সার্কিট'],'Free':['फ़्री ड्राइव','ফ্রি ড্রাইভ'],
'Location':['जगह','জায়গা'],'Coast':['समुद्र तट','সমুদ্রতীর'],'Village':['गाँव','গ্রাম'],'City':['शहर','শহর'],'Desert':['रेगिस्तान','মরুভূমি'],'Snow':['बर्फ़','বরফ'],
'Time':['समय','সময়'],'Day':['दिन','দিন'],'Night':['रात','রাত'],
'Traffic':['ट्रैफ़िक','ট্রাফিক'],'One way':['वन वे','একমুখী'],'Two way':['टू वे','দুইমুখী'],
'Weather':['मौसम','আবহাওয়া'],'Dry':['सूखा','শুকনো'],'Rain':['बारिश','বৃষ্টি'],
'Rivals':['प्रतिद्वंद्वी','প্রতিদ্বন্দ্বী'],'Easy':['आसान','সহজ'],'Medium':['मध्यम','মাঝারি'],'Hard':['कठिन','কঠিন'],'Laps':['लैप','ল্যাপ'],
'Paused':['रुका हुआ','থেমে আছে'],'Resume':['जारी रखें','চালিয়ে যান'],'Restart race':['रेस फिर से शुरू','আবার শুরু করুন'],
'Back to garage':['गैराज पर वापस','গ্যারেজে ফিরুন'],'Race again':['फिर से रेस','আবার রেস'],'Garage':['गैराज','গ্যারেজ'],'Skip':['छोड़ें','বাদ দিন'],
'Steering':['स्टीयरिंग','স্টিয়ারিং'],'Tilt':['झुकाव','হেলানো'],'Wheel':['व्हील','হুইল'],'Slide':['स्लाइड','স্লাইড'],'Buttons':['बटन','বোতাম'],
'Sensitivity':['संवेदनशीलता','সংবেদনশীলতা'],'Steering sensitivity':['स्टीयरिंग संवेदनशीलता','স্টিয়ারিং সংবেদনশীলতা'],
'Gas':['गैस','গ্যাস'],'Automatic':['ऑटोमैटिक','স্বয়ংক্রিয়'],'Manual':['मैनुअल','ম্যানুয়াল'],
'Police arrest on crash':['टक्कर पर पुलिस गिरफ़्तारी','ধাক্কায় পুলিশি গ্রেফতার'],'On':['चालू','চালু'],'Off':['बंद','বন্ধ'],
'Police country':['पुलिस का देश','পুলিশের দেশ'],'India':['भारत','ভারত'],'Bangladesh':['बांग्लादेश','বাংলাদেশ'],'USA':['अमेरिका','যুক্তরাষ্ট্র'],'UK':['ब्रिटेन','যুক্তরাজ্য'],'UAE':['यूएई','আমিরাত'],
'Police officer':['पुलिस अधिकारी','পুলিশ অফিসার'],'Mix':['मिला-जुला','মিশ্র'],'Male':['पुरुष','পুরুষ'],'Female':['महिला','নারী'],'Driver':['ड्राइवर','চালক'],
'Race line':['रेसिंग लाइन','রেসিং লাইন'],'Horn':['हॉर्न','হর্ন'],'Own':['अपना','নিজস্ব'],'Sport':['स्पोर्ट','স্পোর্ট'],'Air':['एयर','এয়ার'],'Tune':['धुन','সুর'],'Sound':['आवाज़','শব্দ'],
'Graphics':['ग्राफ़िक्स','গ্রাফিক্স'],'Fast':['तेज़','দ্রুত'],'High':['हाई','হাই'],'Ultra':['अल्ट्रा','আল্ট্রা'],'Resolution':['रिज़ॉल्यूशन','রেজোলিউশন'],'Auto':['ऑटो','অটো'],
'Colours':['रंग','রং'],'Natural':['प्राकृतिक','প্রাকৃতিক'],'Frame rate':['फ़्रेम रेट','ফ্রেম রেট'],'Button size':['बटन का आकार','বোতামের আকার'],
'Small':['छोटा','ছোট'],'Large':['बड़ा','বড়'],'3D map':['3D नक्शा','3D ম্যাপ'],'Frame meter':['फ़्रेम मीटर','ফ্রেম মিটার'],
'Auto matches your screen and stays smooth. 4K and 8K need a strong graphics card.':['ऑटो आपकी स्क्रीन के हिसाब से चलता है और गेम स्मूद रखता है। 4K और 8K के लिए दमदार ग्राफ़िक्स कार्ड चाहिए।','অটো আপনার স্ক্রিনের সাথে মিলিয়ে নেয় আর গেম মসৃণ রাখে। 4K আর 8K-র জন্য শক্তিশালী গ্রাফিক্স কার্ড লাগে।'],
'Lean the phone left and right like a wheel. The angle you hold at the start is straight ahead.':['फ़ोन को स्टीयरिंग की तरह बाएँ-दाएँ झुकाएँ। शुरुआत में जिस कोण पर पकड़ते हैं, वही सीधा माना जाएगा।','ফোনটা স্টিয়ারিংয়ের মতো বাঁয়ে-ডানে হেলান। শুরুতে যে কোণে ধরবেন, সেটাই সোজা ধরা হবে।'],
'Put your thumb on the wheel and turn it. Let go and it centres itself.':['अंगूठा व्हील पर रखकर घुमाएँ। छोड़ने पर यह अपने आप सीधा हो जाता है।','বুড়ো আঙুল হুইলের ওপর রেখে ঘোরান। ছেড়ে দিলে নিজেই সোজা হয়ে যায়।'],
'Put your thumb on the left of the screen and slide it.':['अंगूठा स्क्रीन के बाएँ हिस्से पर रखकर सरकाएँ।','বুড়ো আঙুল স্ক্রিনের বাঁ দিকে রেখে সরান।'],
'Hold the arrows. Keyboard: arrows or WASD, Space drift, Shift nitro, X wheelie, H horn, L lights, C camera, R reset.':['तीर वाले बटन दबाए रखें। कीबोर्ड: तीर या WASD, Space ड्रिफ़्ट, Shift नाइट्रो, X व्हीली, H हॉर्न, L लाइट, C कैमरा, R रीसेट।','তীর চিহ্নের বোতাম চেপে রাখুন। কিবোর্ড: তীর বা WASD, Space ড্রিফট, Shift নাইট্রো, X হুইলি, H হর্ন, L লাইট, C ক্যামেরা, R রিসেট।'],
'Tilt steering is blocked in this app, so the wheel is on. Open in Chrome or Safari to tilt.':['इस ऐप में झुकाकर चलाना बंद है, इसलिए व्हील चालू है। झुकाकर चलाने के लिए Chrome या Safari में खोलें।','এই অ্যাপে হেলিয়ে চালানো বন্ধ, তাই হুইল চালু আছে। হেলিয়ে চালাতে Chrome বা Safari-তে খুলুন।'],
'Turn your phone sideways for the full view':['पूरा नज़ारा देखने के लिए फ़ोन को आड़ा करें','পুরো দৃশ্য দেখতে ফোনটা আড়াআড়ি করুন'],
'Graphics set to Fast to keep the game smooth':['गेम स्मूद रखने के लिए ग्राफ़िक्स "तेज़" पर कर दिए गए','গেম মসৃণ রাখতে গ্রাফিক্স "দ্রুত" করা হয়েছে'],
'Graphics set to High to keep the game smooth':['गेम स्मूद रखने के लिए ग्राफ़िक्स "हाई" पर कर दिए गए','গেম মসৃণ রাখতে গ্রাফিক্স "হাই" করা হয়েছে'],
'The photo was not saved':['फ़ोटो सेव नहीं हुई','ছবি সেভ হয়নি'],'The phone ran out of graphics memory.':['फ़ोन की ग्राफ़िक्स मेमोरी भर गई।','ফোনের গ্রাফিক্স মেমরি শেষ হয়ে গেছে।'],
'Tap to retry':['फिर कोशिश के लिए टैप करें','আবার চেষ্টা করতে ট্যাপ করুন'],
// car card
'Top speed':['टॉप स्पीड','সর্বোচ্চ গতি'],'Acceleration':['पिकअप','ত্বরণ'],'Handling':['हैंडलिंग','হ্যান্ডলিং'],'Grip':['पकड़','গ্রিপ'],'Brakes':['ब्रेक','ব্রেক'],
'Nitro':['नाइट्रो','নাইট্রো'],'Engine':['इंजन','ইঞ্জিন'],'Wheelies':['व्हीली','হুইলি'],
'Concept hypercar':['कॉन्सेप्ट हाइपरकार','কনসেপ্ট হাইপারকার'],'Drag special':['ड्रैग स्पेशल','ড্র্যাগ স্পেশাল'],'Electric':['इलेक्ट्रिक','ইলেকট্রিক'],'Hypercar':['हाइपरकार','হাইপারকার'],
'Muscle car':['मसल कार','মাসল কার'],'Off-road SUV':['ऑफ़-रोड SUV','অফ-রোড SUV'],'Rally hatch':['रैली हैच','র‍্যালি হ্যাচ'],'Sports sedan':['स्पोर्ट्स सेडान','স্পোর্টস সেডান'],'Track coupe':['ट्रैक कूपे','ট্র্যাক কুপে'],
'Balanced and easy to place. A good first car.':['संतुलित और चलाने में आसान। पहली कार के लिए बढ़िया।','ভারসাম্যপূর্ণ আর সহজে চালানো যায়। প্রথম গাড়ি হিসেবে দারুণ।'],
'Big and heavy. Cuts across grass as if it were road.':['बड़ी और भारी। घास पर भी सड़क की तरह दौड़ती है।','বড় আর ভারী। ঘাসের ওপরও রাস্তার মতো ছুটে চলে।'],
'Built to lift its nose. The wheelie king.':['आगे से उठने के लिए बनी। व्हीली की बादशाह।','সামনের চাকা তোলার জন্যই তৈরি। হুইলির রাজা।'],
'Fastest on the straights, with a small nitro tank.':['सीधी सड़क पर सबसे तेज़, नाइट्रो टैंक छोटा।','সোজা রাস্তায় সবচেয়ে দ্রুত, নাইট্রো ট্যাংক ছোট।'],
'Four doors, long legs and calm steering at high speed.':['चार दरवाज़े, लंबे सफ़र का दम और तेज़ रफ़्तार पर भी शांत स्टीयरिंग।','চার দরজা, লম্বা পথের দম, আর জোরেও শান্ত স্টিয়ারিং।'],
'Grips hard in bends and keeps going on grass.':['मोड़ों पर मज़बूत पकड़, घास पर भी चलती रहती है।','বাঁকে শক্ত গ্রিপ, ঘাসেও থামে না।'],
'Huge power and a big nitro tank. Slides if you push it.':['ज़बरदस्त ताक़त और बड़ा नाइट्रो टैंक। ज़्यादा ज़ोर दें तो फिसलती है।','বিশাল শক্তি আর বড় নাইট্রো ট্যাংক। বেশি চাপ দিলে পিছলে যায়।'],
'Instant launch and no gear changes. Quiet, too.':['तुरंत रफ़्तार, गियर बदलने की ज़रूरत नहीं। आवाज़ भी कम।','মুহূর্তে ছোটে, গিয়ার বদলাতে হয় না। শব্দও কম।'],
'The flagship. Fast, planted and calm at any speed.':['सबसे ख़ास कार। तेज़, मज़बूत पकड़ वाली और हर रफ़्तार पर शांत।','সেরা মডেল। দ্রুত, রাস্তা আঁকড়ে থাকে, যেকোনো গতিতে শান্ত।'],
'Red':['लाल','লাল'],'White':['सफ़ेद','সাদা'],'Blue':['नीला','নীল'],'Yellow':['पीला','হলুদ'],'Black':['काला','কালো'],'Green':['हरा','সবুজ'],'Orange':['नारंगी','কমলা'],'Silver':['सिल्वर','রুপালি'],
// buttons and labels
'Headlights':['हेडलाइट','হেডলাইট'],'Change camera':['कैमरा बदलें','ক্যামেরা বদলান'],'Put car back on track':['कार को ट्रैक पर वापस लाएँ','গাড়ি ট্র্যাকে ফেরান'],'Pause':['रोकें','থামান'],
'Full screen':['पूरी स्क्रीन','পুরো স্ক্রিন'],'Previous car':['पिछली कार','আগের গাড়ি'],'Next car':['अगली कार','পরের গাড়ি'],'Steer left':['बाएँ मोड़ें','বাঁয়ে ঘোরান'],'Steer right':['दाएँ मोड़ें','ডানে ঘোরান'],
'Nitro boost':['नाइट्रो बूस्ट','নাইট্রো বুস্ট'],'Steering wheel':['स्टीयरिंग व्हील','স্টিয়ারিং হুইল'],'Race view':['रेस का नज़ारा','রেসের দৃশ্য'],'Car damage':['कार का नुकसान','গাড়ির ক্ষতি'],
'Brake':['ब्रेक','ব্রেক'],'Wheelie':['व्हीली','হুইলি'],'Drift':['ड्रिफ़्ट','ড্রিফট'],'Racing':['रेसिंग','রেসিং'],'Stunt arena':['स्टंट एरीना','স্টান্ট অ্যারেনা'],
// in the race
'Final lap':['आख़िरी लैप','শেষ ল্যাপ'],'Finish':['फ़िनिश','ফিনিশ'],'GO!':['चलो!','চলো!'],'Go!':['चलो!','চলো!'],'Wrong way':['ग़लत दिशा','উল্টো দিকে'],'360 spin!':['360 घुमाव!','360 পাক!'],
'Drift: nitro charging':['ड्रिफ़्ट: नाइट्रो भर रहा है','ড্রিফট: নাইট্রো ভরছে'],'Slipstream: nitro charging':['स्लिपस्ट्रीम: नाइट्रो भर रहा है','স্লিপস্ট্রিম: নাইট্রো ভরছে'],
'Blocked: hold Brake to reverse':['रास्ता बंद: पीछे जाने के लिए ब्रेक दबाए रखें','পথ বন্ধ: পিছোতে ব্রেক চেপে রাখুন'],
'Heavy crash':['ज़ोरदार टक्कर','জোরালো ধাক্কা'],'Wrecked':['गाड़ी बर्बाद','গাড়ি শেষ'],'Badly damaged':['बुरी तरह टूटी','খুব খারাপভাবে ভেঙেছে'],'Busted':['पकड़े गए','ধরা পড়লেন'],
'Outrun the police':['पुलिस से आगे निकलें','পুলিশকে পেছনে ফেলুন'],'Police are after you':['पुलिस आपके पीछे है','পুলিশ আপনার পিছু নিয়েছে'],'Oncoming pass':['सामने की गाड़ी से बचे','সামনের গাড়ি এড়ালেন'],
'Close pass':['क़रीब से निकले','কাছ ঘেঁষে'],
// damage
'Damage report':['नुकसान की रिपोर्ट','ক্ষতির রিপোর্ট'],'Dents and scratches':['डेंट और खरोंच','টোল আর আঁচড়'],'Destroyed':['पूरी तरह टूटा','পুরো ভাঙা'],
'Front bumper':['आगे का बंपर','সামনের বাম্পার'],'Bonnet':['बोनट','বনেট'],'Radiator':['रेडिएटर','রেডিয়েটর'],'Rear bumper':['पीछे का बंपर','পেছনের বাম্পার'],
'Tail lights':['टेल लाइट','টেইল লাইট'],'Boot lid':['डिक्की का ढक्कन','বুটের ঢাকনা'],'Exhaust':['साइलेंसर','এক্সহস্ট'],
'Left mirror':['बायाँ शीशा','বাঁ আয়না'],'Right mirror':['दायाँ शीशा','ডান আয়না'],'Left door':['बायाँ दरवाज़ा','বাঁ দরজা'],'Right door':['दायाँ दरवाज़ा','ডান দরজা'],
'Left windows':['बाईं खिड़कियाँ','বাঁ জানালা'],'Right windows':['दाईं खिड़कियाँ','ডান জানালা'],'Left wheel':['बायाँ पहिया','বাঁ চাকা'],'Right wheel':['दायाँ पहिया','ডান চাকা'],
// results
'You win!':['आप जीत गए!','আপনি জিতেছেন!'],'You won the race':['आपने रेस जीत ली','আপনি রেস জিতেছেন'],'Coins earned':['कमाए सिक्के','অর্জিত কয়েন'],'New high score':['नया हाई स्कोर','নতুন হাই স্কোর'],
'New arena record':['नया एरीना रिकॉर्ड','অ্যারেনায় নতুন রেকর্ড'],'Taken to the police station':['थाने ले जाया गया','থানায় নিয়ে যাওয়া হলো'],'Arrested for':['गिरफ़्तारी का कारण','গ্রেফতারের কারণ'],
'Things smashed':['तोड़ी गई चीज़ें','যা ভেঙেছেন'],'Longest jump':['सबसे लंबी छलाँग','সবচেয়ে লম্বা লাফ'],'Drift points':['ड्रिफ़्ट अंक','ড্রিফট পয়েন্ট'],'You':['आप','আপনি'],
'Your car':['आपकी कार','আপনার গাড়ি'],'Distance':['दूरी','দূরত্ব'],'Overtakes':['ओवरटेक','ওভারটেক'],'Close passes':['क़रीब से निकले','কাছ ঘেঁষে পার'],'Vehicles hit':['टकराई गाड़ियाँ','যত গাড়িতে ধাক্কা'],'Police escaped':['पुलिस से बचे','পুলিশকে এড়ালেন'],'Police cars stopped':['रोकी गई पुलिस गाड़ियाँ','থামানো পুলিশের গাড়ি'],
'Sedan':['सेडान कार','সেডান গাড়ি'],'Hatchback':['हैचबैक कार','হ্যাচব্যাক গাড়ি'],'Electric car':['इलेक्ट्रिक कार','ইলেকট্রিক গাড়ি'],'Truck':['ट्रक','ট্রাক'],'Bus':['बस','বাস'],'Auto rickshaw':['ऑटो रिक्शा','অটোরিকশা'],'Police car':['पुलिस की गाड़ी','পুলিশের গাড়ি'],
'High score: none yet':['हाई स्कोर: अभी कोई नहीं','হাই স্কোর: এখনো নেই'],'Officer':['पुलिस','পুলিশ'],
// police chase and arrest
'Police (loudspeaker): Pull over!':['पुलिस (लाउडस्पीकर): गाड़ी किनारे लगाइए!','পুলিশ (মাইকে): গাড়ি পাশে থামান!'],
'Stop to give up, or outrun them':['रुककर हार मानें, या उनसे आगे निकल जाएँ','থেমে ধরা দিন, নয়তো ওদের পেছনে ফেলুন'],
'Police: Stop your car now, or we will shoot your tyres!':['पुलिस: गाड़ी अभी रोकिए, वरना हम टायर पर गोली चलाएँगे!','পুলিশ: এখনই গাড়ি থামান, নইলে টায়ারে গুলি করব!'],
'Rear tyre shot out. You can still drive, slowly':['पिछला टायर फट गया। धीरे-धीरे अब भी चला सकते हैं','পেছনের টায়ার ফেটে গেছে। আস্তে আস্তে এখনো চালাতে পারবেন'],
'Police (radio): All units, stop that car!':['पुलिस (रेडियो): सभी यूनिट, उस गाड़ी को रोको!','পুলিশ (রেডিও): সব ইউনিট, ওই গাড়িটা থামাও!'],
'Another police car is coming':['एक और पुलिस गाड़ी आ रही है','আরেকটা পুলিশের গাড়ি আসছে'],'Police roadblock ahead!':['आगे पुलिस नाकाबंदी!','সামনে পুলিশের ব্যারিকেড!'],
'Go around it, or stop':['बगल से निकलें, या रुक जाएँ','পাশ কাটিয়ে যান, নয়তো থামুন'],'The roadblock is after you':['नाकाबंदी वाली गाड़ी आपके पीछे है','ব্যারিকেডের গাড়ি আপনার পিছু নিয়েছে'],
'Police boxed you in':['पुलिस ने आपको घेर लिया','পুলিশ আপনাকে ঘিরে ফেলেছে'],'You got away from the police!':['आप पुलिस से बच निकले!','আপনি পুলিশের হাত থেকে পালিয়ে গেলেন!'],
'You lost the police car':['पुलिस की गाड़ी पीछे छूट गई','পুলিশের গাড়ি পেছনে পড়ে গেছে'],'More police are coming':['और पुलिस आ रही है','আরও পুলিশ আসছে'],
'Police! Stop the engine.':['पुलिस! इंजन बंद कीजिए।','পুলিশ! ইঞ্জিন বন্ধ করুন।'],'Step out of the car.':['गाड़ी से बाहर आइए।','গাড়ি থেকে নেমে আসুন।'],
'Keep your hands where I can see them.':['अपने हाथ सामने रखिए।','হাত দুটো সামনে রাখুন।'],'Turn around. You are under arrest.':['पीछे घूमिए। आप गिरफ़्तार हैं।','পেছনে ঘুরুন। আপনাকে গ্রেফতার করা হলো।'],
'Walk to the police car.':['पुलिस की गाड़ी की तरफ़ चलिए।','পুলিশের গাড়ির দিকে চলুন।'],'Watch your head. Get in.':['सिर का ध्यान रखिए। अंदर बैठिए।','মাথা সাবধানে। ভেতরে বসুন।'],
'We are going to the station.':['अब हम थाने चल रहे हैं।','এখন আমরা থানায় যাচ্ছি।'],'Police! Pull over!':['पुलिस! गाड़ी किनारे लगाइए!','পুলিশ! গাড়ি পাশে থামান!'],
'Stop your car now, or we will shoot your tyres!':['गाड़ी अभी रोकिए, वरना हम टायर पर गोली चलाएँगे!','এখনই গাড়ি থামান, নইলে টায়ারে গুলি করব!'],
'You were running from the police.':['आप पुलिस से भाग रहे थे।','আপনি পুলিশের কাছ থেকে পালাচ্ছিলেন।'],'That is why you are under arrest.':['इसीलिए आपको गिरफ़्तार किया जा रहा है।','এ কারণেই আপনাকে গ্রেফতার করা হচ্ছে।'],
'You attacked a police vehicle. That is a serious offence.':['पुलिस की गाड़ी पर हमला गंभीर अपराध है।','পুলিশের গাড়িতে ধাক্কা দেওয়া গুরুতর অপরাধ।'],
'That is over speeding and dangerous driving.':['यह तेज़ रफ़्तार और ख़तरनाक ड्राइविंग है।','এটা অতিরিক্ত গতি আর বিপজ্জনক ড্রাইভিং।'],
'That is careless and dangerous driving.':['यह लापरवाही और ख़तरनाक ड्राइविंग है।','এটা বেপরোয়া আর বিপজ্জনক ড্রাইভিং।'],
// player profile
'Player profile':['खिलाड़ी प्रोफ़ाइल','খেলোয়াড় প্রোফাইল'],'Your name':['आपका नाम','আপনার নাম'],'Country':['देश','দেশ'],'Language':['भाषा','ভাষা'],'Police voice':['पुलिस की आवाज़','পুলিশের কণ্ঠ'],
'You play as the driver. The police come from your country.':['आप ड्राइवर हैं। पुलिस आपके देश की होगी।','আপনিই চালক। পুলিশ হবে আপনার দেশের।'],
'Auto speaks your language, or your country\'s language when English is chosen.':['ऑटो: पुलिस आपकी भाषा बोलेगी, और अंग्रेज़ी चुनने पर आपके देश की भाषा।','অটো: পুলিশ আপনার ভাষায় কথা বলবে, আর ইংরেজি বাছলে আপনার দেশের ভাষায়।'],
"Let's drive":['चलो चलें','চলুন শুরু করি'],'Save':['सेव करें','সেভ করুন'],'Edit profile':['प्रोफ़ाइल बदलें','প্রোফাইল বদলান'],'Player':['खिलाड़ी','খেলোয়াড়'],'Close':['बंद करें','বন্ধ করুন'],
'Choose male or female to continue':['आगे बढ़ने के लिए पुरुष या महिला चुनें','এগোতে পুরুষ বা নারী বাছুন'],
};
// people, cars hit and units
const NM={Rakib:['राकिब','রাকিব'],Sayem:['सायेम','সায়েম'],Tithi:['तिथि','তিথি'],Arnab:['अर्णब','অর্ণব'],Deba:['देबा','দেবা']};
const VEHN={sedan:['सेडान कार','সেডান গাড়ি'],hatchback:['हैचबैक कार','হ্যাচব্যাক গাড়ি'],suv:['SUV','SUV'],'electric car':['इलेक्ट्रिक कार','ইলেকট্রিক গাড়ি'],truck:['ट्रक','ট্রাক'],bus:['बस','বাস'],'auto rickshaw':['ऑटो रिक्शा','অটোরিকশা'],'police car':['पुलिस की गाड़ी','পুলিশের গাড়ি']};
const BNLOC={'সেডান গাড়ি':'সেডান গাড়িতে','হ্যাচব্যাক গাড়ি':'হ্যাচব্যাক গাড়িতে','SUV':'SUV-তে','ইলেকট্রিক গাড়ি':'ইলেকট্রিক গাড়িতে','ট্রাক':'ট্রাকে','বাস':'বাসে','অটোরিকশা':'অটোরিকশায়','পুলিশের গাড়ি':'পুলিশের গাড়িতে'};
let lang='en',L=0;const cache=new Map();
const word=x=>E[x]?.[L]??NM[x]?.[L]??x;
const veh=x=>VEHN[x.toLowerCase()]?.[L]??word(x);
const P=[
 [/^Drift(\s+)\+?([\d,]+)$/,m=>word('Drift')+m[1]+(m[0].includes('+')?'+':'')+m[2]],[/^Full spin\s+\+(\d+)$/,m=>(L?'পুরো পাক  +':'पूरा चक्कर  +')+m[1]],
 [/^Distance ([\d.,]+) km$/,m=>(L?'দূরত্ব ':'दूरी ')+m[1]+(L?' কিমি':' किमी')],
 [/^([\d.,]+) km\/h$/,m=>m[1]+(L?' কিমি/ঘ':' किमी/घं')],
 [/^km\/h(\s*)(\S*)$/,m=>(L?'কিমি/ঘ':'किमी/घं')+m[1]+m[2]],
 [/^Coins ([\d,]+)$/,m=>(L?'কয়েন ':'सिक्के ')+m[1]],
 [/^Coins ([\d,]+)(\s+)Combo ×(\d+)$/,m=>(L?'কয়েন ':'सिक्के ')+m[1]+m[2]+(L?'কম্বো ×':'कॉम्बो ×')+m[3]],
 [/^Smashed (\d+)(\s+)Jumps (\d+)$/,m=>(L?'ভেঙেছেন ':'तोड़े ')+m[1]+m[2]+(L?'লাফ ':'छलाँग ')+m[3]],
 [/^Close pass(\s+)×(\d+)$/,m=>word('Close pass')+m[1]+'×'+m[2]],
 [/^Lap (\d+)$/,m=>(L?'ল্যাপ ':'लैप ')+m[1]],[/^Lap (\d+) \/ (\d+)$/,m=>(L?'ল্যাপ ':'लैप ')+m[1]+' / '+m[2]],
 [/^You finished (\d+)(st|nd|rd|th)$/,m=>L?`আপনি ${m[1]} নম্বরে শেষ করেছেন`:`आप ${m[1]} नंबर पर रहे`],
 [/^Best lap (.+?), a new record\. Coins earned: ([\d,]+)$/,m=>L?`সেরা ল্যাপ ${m[1]}, নতুন রেকর্ড। অর্জিত কয়েন: ${m[2]}`:`सबसे अच्छा लैप ${m[1]}, नया रिकॉर्ड। कमाए सिक्के: ${m[2]}`],
 [/^Best lap (.+)$/,m=>(L?'সেরা ল্যাপ ':'सबसे अच्छा लैप ')+m[1]],[/^Best (.+)$/,m=>(L?'সেরা ':'सबसे अच्छा ')+m[1]],
 [/^(\d+)K photo$/,m=>m[1]+(L?'K ছবি':'K फ़ोटो')],[/^Up to (\d+)$/,m=>m[1]+(L?' পর্যন্ত':' तक')],
 [/^(\d+)% damaged$/,m=>m[1]+(L?'% ক্ষতি':'% टूटा')],[/^(\d+) left$/,m=>m[1]+(L?' বাকি':' बाकी')],
 [/^(.+?)(\s{2,})(\d+\/\d+)$/,m=>word(m[1])+m[2]+m[3]],
 [/^Wheelie (.+)$/,m=>word('Wheelie')+' '+m[1]],[/^Huge air (.+)$/,m=>(L?'উঁচু লাফ ':'ऊँची छलाँग ')+m[1]],
 [/^Escaped\s+\+(\d+)$/,m=>(L?'পালিয়ে গেলেন  +':'बच निकले  +')+m[1]],[/^Police car out\s+\+(\d+)$/,m=>(L?'পুলিশের গাড়ি ছিটকে গেল  +':'पुलिस की गाड़ी बाहर  +')+m[1]],
 [/^\+(\d+) coins$/,m=>'+'+m[1]+(L?' কয়েন':' सिक्के')],
 [/^Busted: ([\d,]+) points$/,m=>(L?'ধরা পড়লেন: ':'पकड़े गए: ')+m[1]+(L?' পয়েন্ট':' अंक')],
 [/^Chase time (.+)$/,m=>(L?'ধাওয়ার সময় ':'पीछा करने का समय ')+m[1]],
 [/^High score:? (.+)$/,m=>(L?'হাই স্কোর: ':'हाई स्कोर: ')+m[1]],[/^Arena record:? (.+)$/,m=>(L?'অ্যারেনা রেকর্ড: ':'एरीना रिकॉर्ड: ')+m[1]],
 [/^Longest chase: (.+)$/,m=>(L?'সবচেয়ে লম্বা ধাওয়া: ':'सबसे लंबा पीछा: ')+m[1]],
 [/^Your car, (.+)$/,m=>(L?'আপনার গাড়ি, ':'आपकी कार, ')+m[1]],[/^Your car$/,m=>L?'আপনার গাড়ি':'आपकी कार'],
 [/^(\S+) \+(\d+) m$/,m=>word(m[1])+' +'+m[2]+(L?' মি':' मी')],
 [/^Hitting an? (.+)$/,m=>{const v=veh(m[1]);return L?(BNLOC[v]??v)+' ধাক্কা':v+' को टक्कर'}],
 [/^You hit an? (.+) at (\d+) kilometres an hour\.$/,m=>L?`আপনি ঘণ্টায় ${m[2]} কিলোমিটার গতিতে একটা ${BNLOC[veh(m[1])]??veh(m[1])} ধাক্কা দিয়েছেন।`:`आपने ${m[2]} किमी/घंटा की रफ़्तार से ${veh(m[1])} को टक्कर मारी।`],
 [/^I am (really )?sorry, officer\.$/,m=>{const f=window.__cast?.o==='f';return L?`আমাকে মাফ করে দিন, ${f?'ম্যাডাম':'স্যার'}।`:`मुझे माफ़ कर दीजिए, ${f?'मैडम':'सर'}।`}],
 [/^Photo ready: (.+)$/,m=>(L?'ছবি তৈরি: ':'फ़ोटो तैयार: ')+m[1]],[/^Could not start: (.+)$/,m=>(L?'চালু করা যায়নি: ':'शुरू नहीं हो सका: ')+T(m[1])],
 [/^(.+) Tap to retry$/,m=>T(m[1])+' '+word('Tap to retry')],
 [/^Live (\d)D map, tap to enlarge$/,m=>L?`লাইভ ${m[1]}D ম্যাপ, বড় করতে ট্যাপ করুন`:`लाइव ${m[1]}D नक्शा, बड़ा करने के लिए टैप करें`],
 [/^([^:]{1,30}): (.+)$/,m=>word(m[1])+': '+T(m[2])],
 [/^(.+) broken$/,m=>list(m[1])+(L?' ভেঙে গেছে':m[1].includes(', ')?' टूट गए':' टूट गया')],
 [/^[A-Z][A-Za-z0-9 -]*(, [A-Z][A-Za-z0-9 -]*)+$/,m=>list(m[0])],
];
const list=s=>s.split(', ').map(x=>word(x)).join(', ');
function T(core){const d=E[core]?.[L]??NM[core]?.[L];if(d!=null)return d;for(const [re,f] of P){const m=core.match(re);if(m){const r=f(m);if(r!=null&&!/undefined/.test(r))return r}}return core}
const tr=s=>{if(lang==='en'||!/[A-Za-z]{2}/.test(s))return s;const k=L+'|'+s;let r=cache.get(k);if(r===undefined){const core=s.trim();r=core?s.replace(core,()=>T(core)):s;if(cache.size>4000)cache.clear();cache.set(k,r)}return r};
// ---- the page: text nodes and a few attributes, kept in step as the game writes them
const SKIP=/^(STYLE|SCRIPT|TEXTAREA|INPUT|CANVAS|svg)$/i,ATTR=['aria-label','placeholder','title'];
const off=n=>{for(let e=n.nodeType===1?n:n.parentNode;e&&e!==document;e=e.parentNode)if(e.nodeType===1&&(SKIP.test(e.nodeName)||e.dataset?.i18n==='off'))return true;return false};
const text=n=>{if(n.__t!==undefined&&n.data===n.__t)return;if(off(n))return;n.__o=n.data;const t=tr(n.__o);n.__t=t;if(t!==n.data)n.data=t};
const attrs=e=>{if(!e.getAttribute||e.closest?.('[data-i18n=off]'))return;for(const a of ATTR){const v=e.getAttribute(a);if(v==null)continue;const o=(e.__oa||={});if(o[a]&&v===o[a][1])continue;o[a]=[v,tr(v)];if(o[a][1]!==v)e.setAttribute(a,o[a][1])}};
const walk=n=>{if(n.nodeType===3)return text(n);if(n.nodeType!==1)return;attrs(n);if(off(n))return;for(const c of n.childNodes)walk(c)};
const redo=n=>{if(n.nodeType===3){if(n.__o!==undefined&&n.data===n.__t){const t=tr(n.__o);n.__t=t;n.data=t}else text(n);return}if(n.nodeType!==1)return;if(n.__oa)for(const a in n.__oa){const [v0,cur]=n.__oa[a];if(n.getAttribute(a)===cur){const t=tr(v0);n.__oa[a]=[v0,t];n.setAttribute(a,t)}}attrs(n);if(off(n))return;for(const c of n.childNodes)redo(c)};
let mo=null;
const set=l=>{l=['hi','bn'].includes(l)?l:'en';const ch=l!==lang;lang=l;L=l==='bn'?1:0;document.documentElement.lang=l;
 if(!mo&&document.body){mo=new MutationObserver(ms=>{if(lang==='en'&&!mo.dirty)return;for(const m of ms){if(m.type==='characterData')text(m.target);else if(m.type==='attributes')attrs(m.target);else for(const n of m.addedNodes)walk(n)}});mo.observe(document.body,{subtree:true,childList:true,characterData:true,attributes:true,attributeFilter:ATTR})}
 if((ch||l!=="en")&&document.body){if(mo)mo.dirty=l!=="en"||mo.dirty;redo(document.body)}};
return {set,tr,get lang(){return lang}}})();

/* ---------- custom HUD layout: move, resize and fade every control, saved per orientation ---------- */
const HUDL=(()=>{
 const IDS=['wheel','bL','bR','bG','bB','bN','bH','bW','bHn','dial','v3','top','tiltbar','pos','laps'];
 const NAME={wheel:'Steering wheel',bL:'Left',bR:'Right',bG:'Gas',bB:'Brake',bN:'Nitro',bH:'Handbrake',bW:'Horn',bHn:'Horn',dial:'Speedometer',v3:'Map',top:'Top buttons',tiltbar:'Tilt bar',pos:'Score',laps:'Stats'};
 const KEY='mc-hud';let all={};try{all=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){all={}}
 const ori=()=>innerWidth>=innerHeight?'L':'P';
 const store=()=>{try{localStorage.setItem(KEY,JSON.stringify(all))}catch(e){}};
 const tr=t=>window.I18N?I18N.tr(t):t;
 // put one element at a saved centre (fractions of the screen), size and opacity
 const put=(el,v)=>{const st=el.style;if(!v){for(const k of ['left','top','right','bottom','margin','transform','scale','opacity','transformOrigin'])st[k]='';return}
  const p=el.offsetParent||document.body,r=p.getBoundingClientRect();
  st.right='auto';st.bottom='auto';st.margin='0';st.left=(v.x*innerWidth-r.left).toFixed(1)+'px';st.top=(v.y*innerHeight-r.top).toFixed(1)+'px';
  st.transform='translate(-50%,-50%)';st.transformOrigin='50% 50%';st.scale=String(v.s??1);st.opacity=String(v.o??1);
  // whatever the screen, a control never ends up outside it
  const c=getComputedStyle(document.documentElement),i=k=>parseFloat(c.getPropertyValue(k))||0,q=el.getBoundingClientRect();if(q.width){const L=i('--sl')+2,T=i('--st')+2,R=innerWidth-i('--sr')-2,B=innerHeight-i('--sb')-2,dx=q.left<L?L-q.left:q.right>R?Math.max(L-q.left,R-q.right):0,dy=q.top<T?T-q.top:q.bottom>B?Math.max(T-q.top,B-q.bottom):0;if(dx)st.left=(parseFloat(st.left)+dx).toFixed(1)+'px';if(dy)st.top=(parseFloat(st.top)+dy).toFixed(1)+'px'}};
 const apply=()=>{const L=all[ori()]||{};for(const id of IDS){const el=document.getElementById(id);if(el)put(el,L[id])}};
 let raf=0;const later=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>requestAnimationFrame(apply))};
 addEventListener('resize',later);addEventListener('orientationchange',later);document.addEventListener('fullscreenchange',later);
 // ---- the editor
 let ov=null,sel=null,draft=null;
 const css=`#hedit{position:fixed;inset:0;z-index:60;background:radial-gradient(ellipse at 50% 40%,#1c2a33f0,#05080afa);touch-action:none;user-select:none}
#hedit #hud{pointer-events:none;inset:0!important}#hedit #hud *{pointer-events:none!important;transition:none!important}
#hedit .ed{outline:2px dashed #ffffff55;outline-offset:3px;border-radius:12px}#hedit .ed.sel{outline:2px solid #ff6a2b;outline-offset:3px}
#hePanel{position:absolute;left:50%;top:calc(var(--st,0px) + 8px);translate:-50% 0;width:min(var(--w,1px)*430,92vw);max-height:92vh;overflow:auto;background:#0b0e10f2;border:1px solid #ffffff26;border-radius:16px;padding:calc(var(--w,1px)*10) calc(var(--w,1px)*12);color:#fff;font-size:calc(var(--w,1px)*13);z-index:2;box-shadow:0 8px 30px #000a}
#hePanel h3{margin:0 0 2px;font-size:15px;font-stretch:90%}#hePanel p{margin:0 0 8px;opacity:.7;font-size:12px}
#hePanel label{display:grid;grid-template-columns:minmax(calc(var(--w,1px)*70),auto) 1fr calc(var(--w,1px)*46);align-items:center;gap:8px;margin:4px 0}#hePanel input{width:100%;accent-color:#ff6a2b}
#hePanel .bt{display:flex;gap:6px;flex-wrap:wrap;margin-top:8px}#hePanel button{flex:1 0 auto;min-width:0;min-height:calc(var(--w,1px)*36);padding:4px calc(var(--w,1px)*8);border-radius:10px;background:#ffffff18;font-weight:600}
#hePanel button.go2{background:#ff6a2b;color:#111}#hePanel .nm{font-weight:700;color:#ffb08a}
@media (orientation:portrait){#hePanel{top:auto;bottom:calc(var(--sb,0px) + var(--u,1px)*290)}}`;
 const open=()=>{if(ov)return;const s=document.createElement('style');s.textContent=css;
  ov=document.createElement('div');ov.id='hedit';ov.append(s);
  const src=document.getElementById('hud'),h=src.cloneNode(true);h.hidden=false;h.removeAttribute('hidden');
  h.querySelectorAll('[hidden]').forEach(e=>{if(IDS.includes(e.id))e.hidden=false});ov.append(h);
  const P=document.createElement('div');P.id='hePanel';P.innerHTML=`<h3>${tr('Customize HUD')}<button id="heMv" type="button" style="float:right;flex:none;min-width:0;padding:2px 10px;margin:-2px 0 0" aria-label="Move panel">⇅</button></h3><p>${tr('Drag a control to move it. Tap one to change its size.')}</p>
<div class="nm" id="heName">${tr('Pick a control')}</div>
<label>${tr('Size')}<input id="heS" type="range" min="50" max="170" value="100"><b id="heSv">100%</b></label>
<label>${tr('Opacity')}<input id="heO" type="range" min="20" max="100" value="100"><b id="heOv">100%</b></label>
<div class="bt"><button id="heR">${tr('Reset')}</button><button id="heRA">${tr('Reset all')}</button><button id="heC">${tr('Cancel')}</button><button class="go2" id="heOk">${tr('Save')}</button></div>`;
  ov.append(P);document.body.append(ov);
  draft=JSON.parse(JSON.stringify(all[ori()]||{}));
  const q=id=>h.querySelector('#'+id);
  // start every control from where it is now
  for(const id of IDS){const e=q(id);if(!e)continue;if(draft[id])put(e,draft[id]);const r=e.getBoundingClientRect();if(r.width<4||getComputedStyle(e).display==='none')continue;e.classList.add('ed');e.dataset.ed=id}
  const S=P.querySelector('#heS'),O=P.querySelector('#heO');
  const cur=id=>{if(!draft[id]){const e=q(id),r=e.getBoundingClientRect(),sc=parseFloat(getComputedStyle(e).scale)||1;draft[id]={x:(r.left+r.width/2)/innerWidth,y:(r.top+r.height/2)/innerHeight,s:sc>0?sc:1,o:1}}return draft[id]};
  const pick=id=>{sel=id;h.querySelectorAll('.ed').forEach(e=>e.classList.toggle('sel',e.dataset.ed===id));const v=draft[id]||{s:1,o:1};
   P.querySelector('#heName').textContent=tr(NAME[id]||id);S.value=Math.round((v.s??1)*100);O.value=Math.round((v.o??1)*100);P.querySelector('#heSv').textContent=S.value+'%';P.querySelector('#heOv').textContent=O.value+'%'};
  S.oninput=()=>{if(!sel)return;const v=cur(sel);v.s=S.value/100;P.querySelector('#heSv').textContent=S.value+'%';put(q(sel),v)};
  O.oninput=()=>{if(!sel)return;const v=cur(sel);v.o=O.value/100;P.querySelector('#heOv').textContent=O.value+'%';put(q(sel),v)};
  P.querySelector('#heR').onclick=()=>{if(!sel)return;delete draft[sel];close(false);open()};
  P.querySelector('#heRA').onclick=()=>{draft={};all[ori()]={};store();close(false);open()};
  P.querySelector('#heC').onclick=()=>close(false);
  P.querySelector('#heMv').onclick=()=>{const b=P.style.bottom;if(b){P.style.bottom='';P.style.top=''}else{P.style.top='auto';P.style.bottom='calc(var(--sb,0px) + 8px)'}};
  P.querySelector('#heOk').onclick=()=>close(true);
  let drag=null;
  ov.addEventListener('pointerdown',e=>{if(P.contains(e.target))return;let hit=null,best=1e12;h.querySelectorAll('.ed').forEach(x=>{const q=x.getBoundingClientRect(),pad=10;if(e.clientX>=q.left-pad&&e.clientX<=q.right+pad&&e.clientY>=q.top-pad&&e.clientY<=q.bottom+pad&&q.width*q.height<best){best=q.width*q.height;hit=x}});if(!hit)return;
   const id=hit.dataset.ed;pick(id);const v=cur(id);drag={id,dx:e.clientX-v.x*innerWidth,dy:e.clientY-v.y*innerHeight,pid:e.pointerId};ov.setPointerCapture(e.pointerId);e.preventDefault()});
  ov.addEventListener('pointermove',e=>{if(!drag||e.pointerId!==drag.pid)return;const v=draft[drag.id];v.x=Math.min(.98,Math.max(.02,(e.clientX-drag.dx)/innerWidth));v.y=Math.min(.98,Math.max(.02,(e.clientY-drag.dy)/innerHeight));put(q(drag.id),v)});
  const up=e=>{if(drag&&e.pointerId===drag.pid)drag=null};ov.addEventListener('pointerup',up);ov.addEventListener('pointercancel',up);
  const first=IDS.find(id=>q(id)?.dataset.ed);if(first)pick(first)};
 const close=save=>{if(!ov)return;if(save){all[ori()]=draft;store();apply();try{toast(tr('Layout saved'))}catch(e){}}ov.remove();ov=null;sel=null;draft=null};
 document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-hudedit]');if(!b)return;if(b.dataset.hudedit==='reset'){all[ori()]={};store();apply();try{toast(tr('Layout reset'))}catch(x){}}else open()});
 new MutationObserver(later).observe(document.getElementById('hud')||document.body,{attributes:true});document.addEventListener('DOMContentLoaded',later);
 return {apply,open,close,get layout(){return all}}})();window.HUDL=HUDL;
/* ---------- full screen, edge to edge ---------- */
(()=>{const touch=matchMedia('(pointer:coarse)').matches;let tried=0;
 const go=()=>{try{if(!opt.fsc||document.fullscreenElement)return;const d=document.documentElement;if(d.requestFullscreen&&document.fullscreenEnabled){d.requestFullscreen({navigationUI:'hide'}).then(()=>screen.orientation?.lock?.('landscape').catch(()=>{})).catch(()=>{})}else if(d.webkitRequestFullscreen){d.webkitRequestFullscreen()}else if(!tried&&/iP(hone|od)/.test(navigator.userAgent)&&!navigator.standalone){tried=1;setTimeout(()=>{try{toast(I18N?I18N.tr('For full screen: tap Share, then Add to Home Screen'):'For full screen: tap Share, then Add to Home Screen')}catch(e){}},1200)}}catch(e){}};
 if(touch){addEventListener('pointerup',go,{passive:true});document.addEventListener('visibilitychange',()=>{if(!document.hidden)setTimeout(()=>addEventListener('pointerup',go,{once:true,passive:true}),0)})}
 const fit=()=>{document.documentElement.style.setProperty('--vh',(window.visualViewport?visualViewport.height:innerHeight)+'px');dispatchEvent(new Event('resize'))};
 document.addEventListener('fullscreenchange',()=>setTimeout(fit,60));visualViewport?.addEventListener('resize',()=>document.documentElement.style.setProperty('--vh',visualViewport.height+'px'))})();

/* ---------- helpers ---------- */
const $=i=>document.getElementById(i);let T;
if(window.CanvasRenderingContext2D&&!CanvasRenderingContext2D.prototype.roundRect)CanvasRenderingContext2D.prototype.roundRect=function(x,y,w,h){this.rect(x,y,w,h)};
const bn=String;
const clamp=(x,a,b)=>x<a?a:x>b?b:x, mix=(a,b,t)=>a+(b-a)*t, sm=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
const wrapA=a=>{a=(a+Math.PI)%(2*Math.PI);return (a<0?a+2*Math.PI:a)-Math.PI};
let seed=7;const rnd=()=>{seed=(seed*16807)%2147483647;return seed/2147483647};
const hash=(x,y)=>{const s=Math.sin(x*127.1+y*311.7)*43758.5453;return s-Math.floor(s)};
const noise=(x,y)=>{const i=Math.floor(x),j=Math.floor(y),u=sm(0,1,x-i),v=sm(0,1,y-j);return mix(mix(hash(i,j),hash(i+1,j),u),mix(hash(i,j+1),hash(i+1,j+1),u),v)};
const fbm=(x,y)=>noise(x,y)*.55+noise(x*2.1+5,y*2.1)*.28+noise(x*4.3,y*4.3+9)*.17;
const fmt=t=>{if(t==null||!isFinite(t))return '–';const m=Math.floor(t/60),s=t-m*60;return bn(m+':'+(s<10?'0':'')+s.toFixed(2))};
const still=matchMedia('(prefers-reduced-motion:reduce)').matches;

/* ---------- settings ---------- */
const COLS=['#d3201a','#f4f5f2','#0f5fc4','#f2a900','#15181a','#0c7a5b','#ff6a13','#8b929a'],CNAME=['Red','White','Blue','Yellow','Black','Green','Orange','Silver'];
const touch=matchMedia('(pointer:coarse)').matches,opt={};
const readOpt=()=>{Object.assign(opt,{ver:5,map3:1,amo:1,res:0,fps:0,pad:1,meter:0,fsc:1,horn:0,night:0,mode:2,loc:'coast',way:0,hcam:0,coins:0,up:{},car:window.CARM?8:0,wet:0,diff:0,col:0,laps:3,snd:1,line:1,auto:1,arrest:1,country:'in',officer:0,driver:0,stk:0,lang:'en',voice:'auto',pname:'',pdone:0,steer:touch?'tilt':'btn',sens:5,q:touch&&((navigator.deviceMemory||4)<=3||(navigator.hardwareConcurrency||8)<=4)?0:1,cam:0,best:{}});
try{Object.assign(opt,(o=>o.ver>4?o:o.ver===4?{...o,ver:5,car:window.CARM?8:o.car||0,q:o.q?1:0}:{car:window.CARM?8:0,...o,mode:2,auto:1,ver:5,...(o.ver>2?{}:{steer:touch?'tilt':'btn'})})(JSON.parse(localStorage.getItem('marine-circuit')||'{}')))}catch(e){}};
const save=()=>{try{localStorage.setItem('marine-circuit',JSON.stringify(opt))}catch(e){}};

const boot=()=>{readOpt();
if(!T){fail('No connection.');return}
let R;
try{R=new T.WebGLRenderer({canvas:$('view'),antialias:!opt.q,powerPreference:'high-performance'})}
catch(e){fail('3D is not available in this browser.');return}
const A2={t:{value:0},wet:{value:0},q:{value:1},focus:0,focusT:-9,dof:0,night:0,now:0};
/* ---------- picture: HDR frame, bloom, colour grade, steady frame rate ---------- */
const hdr={value:0};
const FX=(()=>{
const tri=new T.BufferGeometry();tri.setAttribute('position',new T.Float32BufferAttribute([-1,-1,0,3,-1,0,-1,3,0],3));const oc=new T.OrthographicCamera(-1,1,1,-1,0,1),qs=new T.Scene(),qm=new T.Mesh(tri);qm.frustumCulled=false;qs.add(qm);
const VS='varying vec2 uv0;void main(){uv0=position.xy*.5+.5;gl_Position=vec4(position.xy,0.,1.);}',pass=(fs,u,o={})=>new T.ShaderMaterial({vertexShader:VS,fragmentShader:fs,uniforms:u,depthTest:false,depthWrite:false,...o});
const uD={t:{value:null},px:{value:new T.Vector2()},s:{value:1},k:{value:0}},uU={t:{value:null},px:{value:new T.Vector2()},g:{value:1}};
const mD=pass('varying vec2 uv0;uniform sampler2D t;uniform vec2 px;uniform float s,k;vec3 f(vec2 o){vec3 c=min(texture2D(t,min(uv0*s+o*px,vec2(s)-px*.5)).rgb,vec3(40.));if(k>0.){float b=max(c.r,max(c.g,c.b));c*=max(b-k,0.)/max(b,1e-4);c/=1.+max(c.r,max(c.g,c.b))*.12;}return c;}void main(){vec3 c=f(vec2(0.))*.5+(f(vec2(-1.))+f(vec2(1.))+f(vec2(1.,-1.))+f(vec2(-1.,1.)))*.125;gl_FragColor=vec4(c,1.);}',uD,{toneMapped:false});
const mU=pass('varying vec2 uv0;uniform sampler2D t;uniform vec2 px;uniform float g;void main(){vec3 c=vec3(0.);for(int x=-1;x<2;x++)for(int y=-1;y<2;y++){float w=(x==0?2.:1.)*(y==0?2.:1.);c+=texture2D(t,uv0+vec2(x,y)*px).rgb*w;}gl_FragColor=vec4(c/16.*g,1.);}',uU,{toneMapped:false,blending:T.AdditiveBlending,transparent:true});
const uB={t:{value:null},dir:{value:new T.Vector2()}};
const mB=pass('varying vec2 uv0;uniform sampler2D t;uniform vec2 dir;void main(){vec3 c=texture2D(t,uv0).rgb*.2270;c+=(texture2D(t,uv0+dir*1.3846).rgb+texture2D(t,uv0-dir*1.3846).rgb)*.3162;c+=(texture2D(t,uv0+dir*3.2308).rgb+texture2D(t,uv0-dir*3.2308).rgb)*.0703;gl_FragColor=vec4(c,1.);}',uB,{toneMapped:false});
const uC={dt:{value:null},db:{value:null},dof:{value:0},fz:{value:-1},cn:{value:.1},cf:{value:1000},split:{value:0},grain:{value:0},t:{value:null},b:{value:null},px:{value:new T.Vector2()},s:{value:1},bl:{value:.5},sat:{value:1.06},con:{value:0},blk:{value:0},vig:{value:.22},sp:{value:0},shp:{value:0},tile:{value:new T.Vector4(0,0,1,1)},tm:{value:0}};
const mC=pass(`varying vec2 uv0;uniform sampler2D t,b;uniform vec2 px;uniform vec4 tile;uniform float s,bl,sat,con,blk,vig,sp,shp,tm;uniform sampler2D dt,db;uniform float dof,fz,cn,cf,split,grain;
vec3 g(vec2 u){return texture2D(t,clamp(u*s,px*.5,vec2(s)-px*.5)).rgb;}
float lz(vec2 u){float d=texture2D(dt,clamp(u*s,px*.5,vec2(s)-px*.5)).x*2.-1.;return 2.*cn*cf/(cf+cn-d*(cf-cn));}
void main(){vec2 u=uv0,w=uv0*tile.zw+tile.xy,d=w-vec2(.5,.46);vec3 c=g(u);
if(shp>0.){vec2 e=px/s;vec3 n=g(u+vec2(e.x,0.))+g(u-vec2(e.x,0.))+g(u+vec2(0.,e.y))+g(u-vec2(0.,e.y));vec3 q=c/(1.+c),m=n*.25;m/=1.+m;q=clamp(q+(q-m)*shp,0.,.985);c=q/(1.-q);}
if(sp>0.){float r=smoothstep(.34,.8,length(d))*sp;if(r>.001){float j=fract(sin(dot(gl_FragCoord.xy+tm,vec2(12.9898,78.233)))*43758.5453);vec3 a=vec3(0.);for(int i=0;i<8;i++)a+=g(u-d*r*(float(i)+j)*.0065);c=a/8.;}}
if(dof>0.){float z=lz(u),f=fz>0.?fz:min(min(lz(vec2(.5)),lz(vec2(.47,.5))),min(lz(vec2(.53,.5)),min(lz(vec2(.5,.45)),lz(vec2(.5,.55)))));float k=smoothstep(.08,1.,max(z-f,(f-z)*.35)/(f*.4+.6))*dof;c=mix(c,texture2D(db,u).rgb,k);}
c+=texture2D(b,w).rgb*bl;c*=1.-vig*smoothstep(.25,.95,length(d*vec2(1.,.9)));
gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
vec3 k=gl_FragColor.rgb;k=mix(vec3(dot(k,vec3(.2126,.7152,.0722))),k,sat);k=max(k-blk,0.)/(1.-blk);k=mix(k,k*k*(3.-2.*k),con);if(split>0.){float l=dot(k,vec3(.2126,.7152,.0722));k*=mix(vec3(1.),mix(vec3(.955,1.,1.06),vec3(1.03,1.,.96),smoothstep(.12,.7,l)),split);k+=(fract(sin(dot(gl_FragCoord.xy+tm*3.1,vec2(41.3,289.1)))*91573.17)-.5)*grain*(1.-l*.6);}gl_FragColor.rgb=clamp(k,0.,1.);
#include <colorspace_fragment>
gl_FragColor.rgb+=(fract(sin(dot(gl_FragCoord.xy+tm,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;}`,uC);
let rt=null,ch=[],w=0,h=0,sm=-1,s=1,cap=1,vivid=false,dq=-1,dA=null,dB=null;
const HF={type:T.HalfFloatType,format:T.RGBAFormat,generateMipmaps:false};
const quad=(m,t)=>{qm.material=m;R.setRenderTarget(t);R.render(qs,oc)};
const fit=()=>{const v=new T.Vector2();R.getDrawingBufferSize(v);const n=Math.min(R.capabilities.maxSamples||4,v.x*v.y>2.2e7?0:v.x*v.y>1e7?2:4);if(!FX.on){drop();w=v.x;h=v.y;return}if(rt&&w===v.x&&h===v.y&&sm===n&&dq===opt.q)return;drop();w=v.x;h=v.y;sm=n;dq=opt.q;rt=new T.WebGLRenderTarget(w,h,{...HF,samples:n});if(opt.q>=1){rt.depthTexture=new T.DepthTexture(w,h);rt.depthTexture.type=T.UnsignedIntType;const dw=Math.max(8,w/3|0),dh=Math.max(8,h/3|0);dA=new T.WebGLRenderTarget(dw,dh,{...HF,depthBuffer:false});dB=new T.WebGLRenderTarget(dw,dh,{...HF,depthBuffer:false})}rt.scissorTest=true;let a=Math.min(w/2,1280),b2=a*h/w;for(let i=0;i<6;i++){ch.push(new T.WebGLRenderTarget(Math.max(4,a|0),Math.max(4,b2|0),{...HF,depthBuffer:false}));a/=2;b2/=2}};
const drop=()=>{rt?.depthTexture?.dispose();rt?.dispose();rt=null;dA?.dispose();dB?.dispose();dA=dB=null;ch.forEach(c=>c.dispose());ch=[];sm=-1};
const world=(sc,cm,t)=>{hdr.value=1;R.setRenderTarget(t);R.render(sc,cm);hdr.value=0};
const bloom=()=>{let src=rt,sw=w,sh=h;ch.forEach((c,i)=>{uD.t.value=src.texture;uD.px.value.set(1/sw,1/sh);uD.s.value=i?1:s;uD.k.value=i?0:1;quad(mD,c);src=c;sw=c.width;sh=c.height});for(let i=ch.length-1;i>0;i--){uU.t.value=ch[i].texture;uU.px.value.set(1/ch[i].width,1/ch[i].height);uU.g.value=.82;R.autoClear=false;quad(mU,ch[i-1]);R.autoClear=true}};
const grade=()=>{const a=opt.amo;uC.sat.value=a?(vivid?1.04:1.13):1.02;uC.con.value=a?.17:.04;uC.blk.value=a?.005:.0;uC.vig.value=state==='menu'?.12:opt.q>=1?.28:.24;uC.bl.value=opt.q>=1?(A2.night?.3:.15)+(opt.q>=2?.03:0):.17;uC.split.value=opt.q>=1?(A2.night?0:.6):0;uC.grain.value=opt.q>=2?.007:0;uC.sp.value=still||state==='menu'||opt.q<2&&opt.q<1?0:mix(uC.sp.value,me.boost?1:0,.08);uC.shp.value=s<.98?.32*(1-s)+.12:.06;uC.tm.value=(uC.tm.value+1.37)%61};
return {on:true,get s(){return s},set s(v){s=v},get w(){return w},get h(){return h},get px(){return h*(FX.on?s:1)},hdr,fit,
 space(){const gl=R.getContext();vivid=!!opt.amo&&matchMedia('(color-gamut: p3)').matches&&'drawingBufferColorSpace' in gl;try{gl.drawingBufferColorSpace=vivid?'display-p3':'srgb'}catch(e){vivid=false}},
 render(sc,cm){if(!FX.on||!rt){R.setRenderTarget(null);R.render(sc,cm);return}const a=Math.max(8,w*s|0),b=Math.max(8,h*s|0);rt.viewport.set(0,0,a,b);rt.scissor.set(0,0,a,b);const q=s;s=b/h;world(sc,cm,rt);
 // depth of field: in the showroom and in the arrest scene; never while driving
 const cut=A2.now-A2.focusT<.25,want=opt.q>=1&&dA&&(cut||state==='menu'&&GAR.on)?(opt.q>=2?1:.8):0;A2.dof=mix(A2.dof,want,want>A2.dof?.12:.25);
 if(A2.dof>.01&&dA){uD.t.value=rt.texture;uD.px.value.set(1/w,1/h);uD.s.value=s;uD.k.value=0;quad(mD,dA);for(let i=0;i<(opt.q>=2?2:1);i++){uB.t.value=dA.texture;uB.dir.value.set((1+i)/dA.width,0);quad(mB,dB);uB.t.value=dB.texture;uB.dir.value.set(0,(1+i)/dA.height);quad(mB,dA)}
  uC.dt.value=rt.depthTexture;uC.db.value=dA.texture;uC.cn.value=cm.near;uC.cf.value=cm.far;uC.fz.value=cut&&A2.focus>0?A2.focus:state==='menu'&&GAR.on?cm.position.length()*.97:-1;uC.dof.value=A2.dof}else uC.dof.value=0;
 bloom();grade();uC.t.value=rt.texture;uC.b.value=ch[0].texture;uC.px.value.set(1/w,1/h);uC.s.value=s;uC.tile.value.set(0,0,1,1);quad(mC,null);s=q},
 // a still of the current view, drawn in tiles so that 8K fits in memory
 async photo(long){const as=cam.aspect,PW=as>=1?long:Math.round(long*as),PH=as>=1?Math.round(long/as):long,n=long>5000?4:2,tw=Math.ceil(PW/n),th=Math.ceil(PH/n),c=document.createElement('canvas');c.width=PW;c.height=PH;const g=c.getContext('2d');if(!g)throw Error('size');
  const was=FX.on;FX.on=true;fit();FX.render(act,cam);const t=new T.WebGLRenderTarget(tw,th,{...HF,samples:4}),o=new T.WebGLRenderTarget(tw,th,{depthBuffer:false}),px=new Uint8Array(tw*th*4),im=g.createImageData(tw,th);const old=R.toneMapping;
  const uT={...uC,dof:{value:0},s:{value:1},sp:{value:0},shp:{value:.05},t:{value:t.texture},px:{value:new T.Vector2(1/tw,1/th)},tile:{value:new T.Vector4()}},m=pass(mC.fragmentShader.replace('#include <tonemapping_fragment>',T.ShaderChunk.tonemapping_pars_fragment.includes('ACESFilmicToneMapping')?'gl_FragColor.rgb=ACESFilmicToneMapping(gl_FragColor.rgb);':'').replace('#include <colorspace_fragment>','gl_FragColor.rgb=mix(1.055*pow(gl_FragColor.rgb,vec3(1./2.4))-.055,gl_FragColor.rgb*12.92,step(gl_FragColor.rgb,vec3(.0031308)));').replace('void main','uniform float tme;\n'+T.ShaderChunk.tonemapping_pars_fragment.replace('uniform float toneMappingExposure;','').replace(/toneMappingExposure/g,'tme').replace(/#ifndef saturate[\s\S]*?#endif/,'#define saturate(a) clamp(a,0.,1.)')+'\nvoid main'),{...uT,tme:{value:R.toneMappingExposure}},{toneMapped:false});
  for(let y=0;y<n;y++)for(let x=0;x<n;x++){cam.setViewOffset(tw*n,th*n,x*tw,y*th,tw,th);world(act,cam,t);uT.tile.value.set(x/n,1-(y+1)/n,1/n,1/n);quad(m,o);R.readRenderTargetPixels(o,0,0,tw,th,px);for(let r=0;r<th;r++)im.data.set(px.subarray((th-1-r)*tw*4,(th-r)*tw*4),r*tw*4);g.putImageData(im,x*tw,y*th);await new Promise(r=>setTimeout(r,0))}
  cam.clearViewOffset();t.dispose();o.dispose();m.dispose();FX.on=was;fit();R.setRenderTarget(null);const bl=await new Promise(r=>c.toBlob(r,'image/jpeg',.93));c.width=c.height=1;if(!bl)throw Error('memory');return {blob:bl,w:PW,h:PH}}}})();

R.toneMapping=T.ACESFilmicToneMapping;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;
$('view').addEventListener('webglcontextlost',e=>{e.preventDefault();run=false;show('menu');fail('The phone ran out of graphics memory.')});
const scene=new T.Scene(),cam=new T.PerspectiveCamera(60,1,.15,5000);

/* ---------- track: 1 unit = 1 metre. d is the offset to the driver's right ---------- */
const CP=[[0,8,-150],[0,8,0],[0,8,170],[28,9,290],[125,13,345],[225,18,300],[262,22,200],[335,25,125],[440,24,130],[505,20,50],[475,15,-70],[375,12,-120],[285,12,-75],[200,11,-110],[168,9,-205],[228,7,-295],[172,6,-385],[62,6,-368],[6,7,-270]];
const curve=new T.CatmullRomCurve3(CP.map(p=>new T.Vector3(...p)),true,'centripetal');curve.arcLengthDivisions=2000;
const LEN=curve.getLength(),N=Math.round(LEN/2),DS=LEN/N,HALF=6.5,WALL=11.6;
const P=curve.getSpacedPoints(N).slice(0,N),I=i=>((i%N)+N)%N;
{// begin the lap at (0,0): rotate the samples
 let b=0;P.forEach((p,i)=>{if(p.x*p.x+p.z*p.z<P[b].x**2+P[b].z**2)b=i});P.push(...P.splice(0,b));}
const TH=P.map((p,i)=>{const a=P[I(i-1)],b=P[I(i+1)];return Math.atan2(b.x-a.x,b.z-a.z)});
const SL=P.map((p,i)=>(P[I(i+2)].y-P[I(i-2)].y)/(4*DS));
const K=TH.map((_,i)=>wrapA(TH[I(i+3)]-TH[I(i-3)])/(6*DS));
const at=(s,d,o={})=>{const f=((s/DS)%N+N)%N,i=Math.floor(f),t=f-i,j=I(i+1),a=P[i],b=P[j];o.h=TH[i]+wrapA(TH[j]-TH[i])*t;o.x=mix(a.x,b.x,t)-Math.cos(o.h)*d;o.z=mix(a.z,b.z,t)+Math.sin(o.h)*d;o.y=mix(a.y,b.y,t);o.i=i;o.sl=mix(SL[i],SL[j],t);return o};
// racing line: least curvature inside the road
const LD=new Float64Array(N);
{const px=i=>P[i].x-Math.cos(TH[i])*LD[i],pz=i=>P[i].z+Math.sin(TH[i])*LD[i];
 for(const [k,n] of [[24,250],[12,250],[6,250],[3,200]])for(let q=0;q<n;q++)for(let i=0;i<N;i++){
  const a=I(i-2*k),b=I(i-k),c=I(i+k),e=I(i+2*k);
  const gx=px(a)-4*px(b)+6*px(i)-4*px(c)+px(e),gz=pz(a)-4*pz(b)+6*pz(i)-4*pz(c)+pz(e);
  LD[i]=clamp(LD[i]-(gx*-Math.cos(TH[i])+gz*Math.sin(TH[i]))*.09,-4.6,4.6)}
 for(let q=0;q<30;q++)for(let i=0;i<N;i++)LD[i]=(LD[I(i-1)]+2*LD[i]+LD[I(i+1)])/4;}
const G=9.81;let MU=1.35,VP=new Float64Array(N);
const profile=()=>{MU=opt.wet?.98:1.35;
 const X=i=>P[I(i)].x-Math.cos(TH[I(i)])*LD[I(i)],Z=i=>P[I(i)].z+Math.sin(TH[I(i)])*LD[I(i)];
 for(let i=0;i<N;i++){const a=Math.atan2(X(i)-X(i-6),Z(i)-Z(i-6)),b=Math.atan2(X(i+6)-X(i),Z(i+6)-Z(i));VP[i]=Math.min(75,Math.sqrt(MU*G*.93/Math.max(1e-4,Math.abs(wrapA(b-a))/(6*DS))))}
 for(let q=0;q<2;q++)for(let i=N-1;i>=0;i--)VP[i]=Math.min(VP[i],Math.sqrt(VP[I(i+1)]**2+2*MU*G*.72*DS))};
profile();

/* ---------- textures ---------- */
const cv=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);return c};
const tex=(c,rx=1,ry=1,srgb=true)=>{const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=Math.min(16,R.capabilities.getMaxAnisotropy());if(srgb)t.colorSpace=T.SRGBColorSpace;return t};
const grain=(g,w,h,lo,hi)=>{const d=g.createImageData(w,h);for(let i=0;i<d.data.length;i+=4){const v=lo+rnd()*(hi-lo);d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=255}g.putImageData(d,0,0)};
const pic=(k,srgb=true)=>window.TEXI?.[k]?tex(window.TEXI[k],1,1,srgb):null;
const tRoadN=pic('roadn',false),tRoad=pic('road')||tex(cv(512,512,(g,w,h)=>{grain(g,w,h,150,215);
 for(let i=0;i<9;i++){g.strokeStyle='rgba(60,60,60,.25)';g.lineWidth=1;g.beginPath();let x=rnd()*w,y=rnd()*h;g.moveTo(x,y);for(let k=0;k<6;k++)g.lineTo(x+=rnd()*30-15,y+=rnd()*26);g.stroke()}}));
const tGrass=tex(cv(256,256,(g,w,h)=>{grain(g,w,h,185,235);for(let i=0;i<2600;i++){g.strokeStyle=rnd()<.5?'rgba(255,255,255,.28)':'rgba(70,70,50,.3)';const x=rnd()*w,y=rnd()*h;g.beginPath();g.moveTo(x,y);g.lineTo(x+rnd()*4-2,y-3-rnd()*5);g.stroke()}}));
const tGr=pic('grass')||tGrass,GK=tGr===tGrass?[1,1,1]:[1.62,1.55,2.05],RK=tRoadN?2.050:1;
const tKerb=tex(cv(32,64,(g)=>{g.fillStyle='#c4251b';g.fillRect(0,0,32,32);g.fillStyle='#e9e6df';g.fillRect(0,32,32,32);for(let i=0;i<120;i++){g.fillStyle='rgba(40,35,30,.16)';g.fillRect(rnd()*32,rnd()*64,3,6)}}));
const tRail=tex(cv(8,64,(g)=>{const l=g.createLinearGradient(0,0,0,64);[[0,'#8d959a'],[.12,'#dfe4e6'],[.3,'#7b8489'],[.48,'#a5adb1'],[.55,'#5e666b'],[.68,'#dfe4e6'],[.86,'#7b8489'],[1,'#959da2']].forEach(a=>l.addColorStop(...a));g.fillStyle=l;g.fillRect(0,0,8,64)}));

/* ---------- geometry tools ---------- */
const bend={value:new T.Vector2()},geo={value:new T.Vector2(1,0)};
const bendV=q=>{q.uniforms.bend=bend;q.uniforms.geo=geo;q.vertexShader='uniform vec2 bend,geo;\n'+q.vertexShader.replace('#include <project_vertex>','#include <project_vertex>\n{float bz=max(0.,-mvPosition.z-4.);mvPosition.xy+=bend*bz*bz;gl_Position=projectionMatrix*mvPosition;}')};
const bendy=m=>{m.onBeforeCompile=q=>bendV(q);return m};
const NZ='float a2h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float a2n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(a2h(i),a2h(i+vec2(1,0)),f.x),mix(a2h(i+vec2(0,1)),a2h(i+vec2(1,1)),f.x),f.y);}float a2f(vec2 p){float v=0.,a=.5;for(int i=0;i<4;i++){v+=a*a2n(p);p=p*2.03+vec2(17.1,9.7);a*=.5;}return v;}\n';
const wpos=q=>{q.vertexShader='varying vec3 vA2;\n'+q.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvA2=(modelMatrix*vec4(position,1.)).xyz;vA2.xz=geo.x*vA2.xz+vec2(0.,geo.y);');q.fragmentShader='varying vec3 vA2;uniform float a2q,a2t,a2w;\n'+NZ+q.fragmentShader;q.uniforms.a2q=A2.q;q.uniforms.a2t=A2.t;q.uniforms.a2w=A2.wet};
// 06 water: two scrolling wave layers, a glassy fresnel surface that mirrors the sky, deeper colour away from the beach, moving foam on the shoreline
const waterize=(m,shore)=>{const old=m.onBeforeCompile;m.roughness=.11;m.metalness=0;m.envMapIntensity=.85;m.onBeforeCompile=q=>{old(q);wpos(q);
 q.fragmentShader=q.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
float a2d=${shore?'max(0.,-vA2.x-58.)':'40.'},a2fo=0.;
{diffuseColor.rgb=mix(vec3(.05,.27,.29),diffuseColor.rgb*.75,smoothstep(2.,30.,a2d));
 a2fo=(1.-smoothstep(.0,2.6,a2d))*smoothstep(.45,.7,a2f(vA2.xz*.3+vec2(a2t*.35,a2t*.12))+.12*sin(a2d*3.1-a2t*1.6));diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.86,.9,.9),a2fo*.85);}`)
 .replace('#include <normal_fragment_maps>',`#include <normal_fragment_maps>
{float a2far=1./(1.+length(vViewPosition)*.022);vec2 a2a=texture2D(normalMap,vA2.xz*.021+vec2(a2t*.011,a2t*.006)).xy*2.-1.,a2b=texture2D(normalMap,vA2.xz*.067-vec2(a2t*.019,-a2t*.013)).xy*2.-1.;
 vec3 a2n3=normalize(vec3((a2a.x+a2b.x*.6)*.2*a2far,1.,(a2a.y+a2b.y*.6)*.2*a2far));normal=normalize((viewMatrix*vec4(a2n3,0.)).xyz);}`)
 .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.85,a2fo);')};m.needsUpdate=true};
// 01 ground: large soft patches of dry and lush grass and darker earth, so the repeat of the texture never shows
const groundNoise=m=>{const old=m.onBeforeCompile;m.onBeforeCompile=q=>{old(q);wpos(q);q.fragmentShader=q.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
if(a2q>.5){float a2a=a2f(vA2.xz*.018),a2b=a2f(vA2.xz*.11+3.7);diffuseColor.rgb*=.8+.42*a2a;diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(1.16,1.04,.72),smoothstep(.55,.82,a2f(vA2.xz*.007+9.1))*.6);diffuseColor.rgb*=.9+.2*a2b;}\nfloat gfar=smoothstep(40.,260.,length(vViewPosition));
#ifdef USE_COLOR
vec3 gba=diffuse*vColor.rgb*vec3(.33,.34,.25);
#else
vec3 gba=diffuse*vec3(.20,.21,.14);
#endif
diffuseColor.rgb=mix(diffuseColor.rgb,gba*(.75+.5*a2f(vA2.xz*.02)),gfar*.8);`)
 .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nif(a2q>.5)roughnessFactor=mix(roughnessFactor,.35,a2w*.45);')};m.needsUpdate=true};
// 05 roads: worn and patched tarmac by day; in the rain, puddles that are dark and mirror-smooth
const roadNoise=m=>{const old=m.onBeforeCompile;m.onBeforeCompile=q=>{old(q);wpos(q);q.fragmentShader=q.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
float a2p=0.,a2v=0.;if(a2q>.5){a2v=a2f(vA2.xz*vec2(.09,.03));diffuseColor.rgb*=.9+.2*a2v;a2p=smoothstep(.5,.64,a2f(vA2.xz*vec2(.16,.06)+5.3))*a2w;diffuseColor.rgb*=1.-.5*a2p;}`)
 .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nif(a2q>.5){roughnessFactor=clamp(roughnessFactor+(.5-a2v)*.18,.05,1.);roughnessFactor=mix(roughnessFactor,.035,a2p);roughnessFactor*=1.-.38*a2w;}')
 .replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\nif(a2q>.5)normal=normalize(mix(normal,normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz),a2p*.9));')};m.needsUpdate=true};
const mat=(o)=>bendy(new T.MeshStandardMaterial(o));
const add=(g,m,cast=0,recv=1)=>{const o=new T.Mesh(g,m);o.castShadow=!!cast;o.receiveShadow=!!recv;scene.add(o);return o};
// strip that follows the road; prof = [[d,h],...] from left to right
const ribbon=(prof,vm,{keep,col}={})=>{const M=prof.length,p=[],u=[],c=[],ix=[];
 for(let i=0;i<=N;i++){const q=I(i),a=P[q],cx=-Math.cos(TH[q]),cz=Math.sin(TH[q]);
  for(let j=0;j<M;j++){const [d,h]=prof[j];p.push(a.x+cx*d,a.y+h,a.z+cz*d);u.push(j/(M-1),i*DS/vm);if(col)c.push(...col(q,d))}
  if(i<N&&(!keep||keep(q)))for(let j=0;j<M-1;j++){const A=i*M+j;ix.push(A,A+1,A+M,A+1,A+M+1,A+M)}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));if(col)g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setIndex(ix);g.computeVertexNormals();return g};
// join parts into one coloured geometry: [geometry,colour,x,y,z,rx,ry,rz,sx,sy,sz]
const join=parts=>{const p=[],n=[],c=[],m=new T.Matrix4(),e=new T.Euler(),q=new T.Quaternion(),C=new T.Color();
 for(const [g0,col,x=0,y=0,z=0,rx=0,ry=0,rz=0,sx=1,sy=1,sz=1] of parts){const g=(g0.index?g0.toNonIndexed():g0.clone());m.compose(new T.Vector3(x,y,z),q.setFromEuler(e.set(rx,ry,rz)),new T.Vector3(sx,sy,sz));g.applyMatrix4(m);
  const a=g.attributes;C.set(col);for(let i=0;i<a.position.count;i++){p.push(a.position.getX(i),a.position.getY(i),a.position.getZ(i));n.push(a.normal.getX(i),a.normal.getY(i),a.normal.getZ(i));c.push(C.r,C.g,C.b)}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));return g};
const box=(x,y,z)=>new T.BoxGeometry(x,y,z),cyl=(a,b,h,s=10)=>new T.CylinderGeometry(a,b,h,s);
const many=(g,m,list,cast=1)=>{if(!list.length)return;
 // split by area so that what is out of view costs nothing
 if(list.length>40&&!list.cell){const c={};list.forEach(a=>{const k=Math.floor(a.x/220)+','+Math.floor(a.z/220);(c[k]=c[k]||Object.assign([],{cell:1})).push(a)});Object.values(c).forEach(l=>many(g,m,l,cast));return}
 const o=new T.InstancedMesh(g,m,list.length),M=new T.Matrix4(),q=new T.Quaternion(),e=new T.Euler();list.forEach((a,i)=>{M.compose(new T.Vector3(a.x,a.y,a.z),q.setFromEuler(e.set(0,a.r||0,0)),new T.Vector3(a.sx||a.s||1,a.s||1,a.sx||a.s||1));o.setMatrixAt(i,M);if(a.c)o.setColorAt(i,a.c)});o.castShadow=!!cast;o.receiveShadow=true;o.computeBoundingSphere();scene.add(o);return o};

/* ---------- road, kerbs, verge, barriers ---------- */
for(const s of [-1,1])add(ribbon([[s*6.25-.09,.032],[s*6.25+.09,.032]],2),mat({color:0xd9d8d0,roughness:.65,polygonOffset:true,polygonOffsetFactor:-1}));
const roadG=()=>{const g=ribbon(across,3.2,{col:(i,d)=>{const rub=Math.exp(-((d-LD[i])**2)/2.6),k=.27+.09*(noise(i*.04,d*.25)-.5)-.085*rub;return [k,k,k*1.02]}}),u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setX(i,u.getX(i)*4);return g};
const mRoad=mat({map:tRoad,normalMap:tRoadN,normalScale:new T.Vector2(.55,.55),vertexColors:true,roughness:.92}),across=[];for(let d=-HALF;d<=HALF+.01;d+=1)across.push([d,.02]);
roadNoise(mRoad);add(roadG(),mRoad);
const gc=(x,z,out)=>{const n=fbm(x*.02,z*.02),m=noise(x*.13,z*.13);return [mix(.17,.36,n)*(.85+.3*m)+out*.1,mix(.24,.33,n)*(.85+.3*m)+out*.06,mix(.075,.12,n)]};
const mGr=mat({map:tGr,vertexColors:true,roughness:1});groundNoise(mGr);
const verge=s=>{const pr=s<0?[[-26,-2],[-17,-.35],[-12,-.08],[-8.5,-.02],[-6.4,0]]:[[6.4,0],[8.5,-.02],[12,-.08],[17,-.35],[26,-2]];
 const g=ribbon(pr,3,{col:(i,d)=>gc(P[i].x-Math.cos(TH[i])*d,P[i].z+Math.sin(TH[i])*d,Math.abs(d)<9?.9:0)});const u=g.attributes.uv;for(let k=0;k<u.count;k++)u.setX(k,pr[k%5][0]/3);add(g,mGr)};verge(-1);verge(1);
const isBend=i=>{for(let k=-9;k<=9;k+=3)if(Math.abs(K[I(i+k)])>.0085)return true;return false};
const mKerb=mat({map:tKerb,roughness:.7});
add(ribbon([[-7.7,.03],[-7,.075],[-6.45,.03]],3,{keep:isBend}),mKerb);add(ribbon([[6.45,.03],[7,.075],[7.7,.03]],3,{keep:isBend}),mKerb);
const mRail=mat({map:tRail,metalness:.35,roughness:.45,side:T.DoubleSide});
for(const s of [-1,1]){const g=ribbon([[s*(WALL+.9),.42],[s*(WALL+.9),.86]],1);const u=g.attributes.uv;for(let k=0;k<u.count;k++){u.setXY(k,0,k%2)}add(g,mRail,1)}
{const l=[];for(let i=0;i<N;i+=2)for(const s of [-1,1]){const a=P[i];l.push({x:a.x-Math.cos(TH[i])*s*(WALL+1),y:a.y+.38,z:a.z+Math.sin(TH[i])*s*(WALL+1),r:TH[i]})}many(box(.12,.95,.12),mat({color:0x6a7074,roughness:.6}),l,0)}
// painted driving line: white = power, red = brake
const lineG=ribbon([[-.13,.045],[.13,.045]],2,{keep:i=>i%6<3,col:i=>{const br=VP[I(i+4)]<VP[i]-.25;return br?[.9,.08,.04]:[.85,.9,.9]}});
{const p=lineG.attributes.position;for(let i=0;i<=N;i++){const q=I(i);for(let j=0;j<2;j++){p.setX(i*2+j,p.getX(i*2+j)-Math.cos(TH[q])*LD[q]);p.setZ(i*2+j,p.getZ(i*2+j)+Math.sin(TH[q])*LD[q])}}}
const driveLine=add(lineG,new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.5,depthWrite:false}),0,0);
const lineColors=()=>{const c=lineG.attributes.color;for(let i=0;i<=N;i++){const q=I(i),b=VP[I(q+4)]<VP[q]-.25;for(let j=0;j<2;j++)c.setXYZ(i*2+j,...(b?[.9,.08,.04]:[.85,.9,.9]))}c.needsUpdate=true};

/* ---------- land and sea ---------- */
const near=(x,z)=>{let b=1e9,k=0;for(let i=0;i<N;i+=4){const a=P[i],q=(a.x-x)**2+(a.z-z)**2;if(q<b){b=q;k=i}}return [Math.sqrt(b),k]};
const ground=(x,z)=>{const [d,k]=near(x,z),n=fbm(x*.006+3,z*.006),far=Math.hypot(x-240,z+20);
 let h=6+n*34*sm(20,140,d)+sm(380,950,far)*(60+150*fbm(x*.0035,z*.0035+4));
 const coast=x+25*Math.sin(z*.008)+20*noise(z*.02,3);h=mix(-9,h,sm(-105,-32,coast));
 return [mix(P[k].y-1.15,h,sm(21,75,d)),d]};
{const S=2100,M=210,g=new T.PlaneGeometry(S,S,M,M);g.rotateX(-Math.PI/2);g.translate(260,0,-20);const p=g.attributes.position,c=[];
 for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i);p.setY(i,ground(x,z)[0])}g.computeVertexNormals();
 for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),ny=g.attributes.normal.getY(i),a=gc(x,z,0),s=1-sm(1.5,4.5,y),r=1-sm(.72,.88,ny);c.push(mix(mix(a[0],.34,r),.62,s),mix(mix(a[1],.3,r),.52,s),mix(mix(a[2],.24,r),.36,s))}
 g.setAttribute('color',new T.Float32BufferAttribute(c,3));const u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,p.getX(i)/3,p.getZ(i)/3);add(g,mGr)}
const tWave=tex(cv(256,256,(g,w,h)=>{const d=g.createImageData(w,h);const H=(x,y)=>{x*=2*Math.PI/w;y*=2*Math.PI/h;return Math.sin(3*x+2*y)+.7*Math.sin(-5*x+4*y+1)+.5*Math.sin(9*x+7*y+2)+.35*Math.sin(-13*x+11*y)+.2*Math.sin(21*x-17*y)};
 for(let y=0;y<h;y++)for(let x=0;x<w;x++){const i=(y*w+x)*4;d.data[i]=128+(H(x-1,y)-H(x+1,y))*90;d.data[i+1]=128+(H(x,y-1)-H(x,y+1))*90;d.data[i+2]=240;d.data[i+3]=255}g.putImageData(d,0,0)}),160,160,false);
const mSea=mat({color:0x0c5560,roughness:.16,metalness:.1,normalMap:tWave,normalScale:new T.Vector2(.55,.55)});waterize(mSea,0);
{const s=add(new T.PlaneGeometry(9000,9000),mSea,0,0);s.rotation.x=-Math.PI/2;s.position.y=.4}

/* ---------- scenery ---------- */
const mV=mat({vertexColors:true,roughness:.9});
/* ---------- Team B2: houses, conifers, mountains, scattered verge detail ----------
   Every building is merged into one mesh per design and drawn instanced. Walls and roofs
   sample a small atlas of real-world surfaces (stone, planks, logs, plaster, clay tiles,
   slate, shingles, corrugated metal, snow) mapped by position in metres, so a texture keeps
   its size on every wall. Glass is a separate mesh; half the windows glow at night. */
const HB2=(()=>{
 const N=4,S=256,R0=(()=>{let x=99;return ()=>((x=(x*16807)%2147483647)/2147483647)})();
 const ID={stone:0,plank:1,plaster:2,tile:3,slate:4,snow:5,brick:6,log:7,board:8,metal:9,wood:10,shingle:11,thatch:12,render:13,paint:14,rock:15};
 const rr=(a,b)=>a+(b-a)*R0(),jit=(c,k)=>{const v=(R0()-.5)*k;return c.map(x=>Math.max(0,Math.min(255,x+v)))};
 const atlas=cv(N*S,N*S,(g)=>{
  const cell=(i,f)=>{const x=(i%N)*S,y=Math.floor(i/N)*S;g.save();g.beginPath();g.rect(x,y,S,S);g.clip();g.translate(x,y);f(g);g.restore()};
  const noise=(lo,hi,a=1)=>{const d=g.getImageData(0,0,1,1);for(let k=0;k<2600*a;k++){const v=rr(lo,hi);g.fillStyle=`rgba(${v},${v},${v},.12)`;g.fillRect(rr(0,S),rr(0,S),rr(1,3),rr(1,3))}};
  const fill=c=>{g.fillStyle=c;g.fillRect(0,0,S,S)};
  // 0 dry-laid stone
  cell(0,g=>{fill('#57524b');for(let r=0;r<9;r++){let x=-rr(0,30);const h=S/9;while(x<S){const w=rr(30,62),c=jit([150,142,130],70);g.fillStyle=`rgb(${c})`;const y=r*h+rr(1,4);g.beginPath();g.roundRect?g.roundRect(x+2,y,w-4,h-4,7):g.rect(x+2,y,w-4,h-4);g.fill();g.fillStyle='rgba(255,255,255,.12)';g.fillRect(x+5,y+2,w-12,3);g.fillStyle='rgba(0,0,0,.18)';g.fillRect(x+4,y+h-9,w-8,4);x+=w}}noise(60,200)});
  // 1 horizontal lap siding / planks
  cell(1,g=>{for(let r=0;r<8;r++){const c=jit([196,190,180],26);g.fillStyle=`rgb(${c})`;g.fillRect(0,r*32,S,32);g.fillStyle='rgba(0,0,0,.42)';g.fillRect(0,r*32+29,S,3);g.fillStyle='rgba(255,255,255,.12)';g.fillRect(0,r*32,S,3);for(let k=0;k<14;k++){g.fillStyle=`rgba(80,60,40,${rr(.03,.1)})`;g.fillRect(rr(0,S),r*32+rr(4,26),rr(30,140),1)}g.fillStyle='rgba(0,0,0,.3)';g.fillRect(rr(0,S),r*32,2,29)}});
  // 2 lime plaster (tinted by colour)
  cell(2,g=>{fill('#e9e6e0');noise(150,255,2);for(let k=0;k<30;k++){g.fillStyle=`rgba(120,110,95,${rr(.02,.06)})`;g.beginPath();g.arc(rr(0,S),rr(0,S),rr(8,40),0,7);g.fill()}});
  // 3 clay barrel tiles
  cell(3,g=>{fill('#5a2a18');for(let r=0;r<7;r++)for(let c=0;c<8;c++){const x=c*32+(r%2)*16,y=r*36.6,col=jit([178,84,48],46),gr=g.createLinearGradient(x,0,x+32,0);gr.addColorStop(0,`rgb(${col.map(v=>v*.62)})`);gr.addColorStop(.45,`rgb(${col})`);gr.addColorStop(1,`rgb(${col.map(v=>v*.55)})`);g.fillStyle=gr;g.fillRect(x+1,y,30,40);g.fillStyle='rgba(0,0,0,.35)';g.fillRect(x+1,y+33,30,4);g.fillStyle='rgba(30,30,20,.12)';g.fillRect(x+rr(2,20),y+rr(4,30),rr(3,9),rr(3,9))}});
  // 4 slate
  cell(4,g=>{fill('#26292c');for(let r=0;r<10;r++)for(let c=-1;c<6;c++){const x=c*48+(r%2)*24,y=r*25.6,col=jit([84,88,94],30);g.fillStyle=`rgb(${col})`;g.fillRect(x+1,y+1,46,24);g.fillStyle='rgba(255,255,255,.07)';g.fillRect(x+2,y+2,44,3)}});
  // 5 snow
  cell(5,g=>{fill('#eef3f7');for(let k=0;k<60;k++){g.fillStyle=`rgba(150,175,200,${rr(.03,.09)})`;g.beginPath();g.ellipse(rr(0,S),rr(0,S),rr(10,50),rr(5,20),rr(0,3),0,7);g.fill()}for(let k=0;k<500;k++){g.fillStyle='rgba(255,255,255,.9)';g.fillRect(rr(0,S),rr(0,S),1,1)}});
  // 6 brick
  cell(6,g=>{fill('#b9afa1');for(let r=0;r<12;r++)for(let c=-1;c<5;c++){const x=c*64+(r%2)*32,y=r*21.33,col=jit([150,66,44],46);g.fillStyle=`rgb(${col})`;g.fillRect(x+2,y+2,60,18)}noise(80,200)});
  // 7 round logs
  cell(7,g=>{fill('#2c1e14');for(let r=0;r<6;r++){const y=r*42.6,col=jit([150,104,66],30),gr=g.createLinearGradient(0,y,0,y+42);gr.addColorStop(0,`rgb(${col.map(v=>v*.5)})`);gr.addColorStop(.4,`rgb(${col})`);gr.addColorStop(1,`rgb(${col.map(v=>v*.45)})`);g.fillStyle=gr;g.fillRect(0,y+1,S,40);for(let k=0;k<10;k++){g.fillStyle=`rgba(60,40,25,${rr(.08,.2)})`;g.fillRect(rr(0,S),y+rr(8,34),rr(20,90),1.5)}}});
  // 8 vertical board and batten
  cell(8,g=>{for(let c=0;c<8;c++){const col=jit([170,150,128],30);g.fillStyle=`rgb(${col})`;g.fillRect(c*32,0,32,S);for(let k=0;k<10;k++){g.fillStyle=`rgba(70,50,30,${rr(.05,.12)})`;g.fillRect(c*32+rr(3,28),rr(0,S),1,rr(30,120))}g.fillStyle='rgba(0,0,0,.35)';g.fillRect(c*32+28,0,4,S);g.fillStyle='rgba(255,255,255,.1)';g.fillRect(c*32+24,0,3,S)}});
  // 9 corrugated metal
  cell(9,g=>{for(let x=0;x<S;x++){const v=150+60*Math.sin(x/S*Math.PI*2*16);g.fillStyle=`rgb(${v},${v+3},${v+6})`;g.fillRect(x,0,1,S)}for(let k=0;k<40;k++){g.fillStyle=`rgba(120,70,40,${rr(.04,.12)})`;g.fillRect(rr(0,S),rr(0,S),rr(2,10),rr(20,90))}});
  // 10 dark timber
  cell(10,g=>{fill('#6c4a32');for(let k=0;k<120;k++){g.fillStyle=`rgba(${rr(30,90)},${rr(20,60)},${rr(10,40)},.25)`;g.fillRect(0,rr(0,S),S,rr(1,3))}});
  // 11 wooden shingles
  cell(11,g=>{fill('#2a2119');for(let r=0;r<11;r++){let x=-rr(0,20);while(x<S){const w=rr(14,26),col=jit([118,96,78],40);g.fillStyle=`rgb(${col})`;g.fillRect(x+1,r*23.3,w-2,22);g.fillStyle='rgba(0,0,0,.3)';g.fillRect(x+1,r*23.3+18,w-2,4);x+=w}}});
  // 12 thatch
  cell(12,g=>{fill('#6e5a35');for(let k=0;k<1600;k++){const x=rr(0,S),y=rr(0,S),c=jit([176,148,92],60);g.strokeStyle=`rgba(${c},.6)`;g.lineWidth=1;g.beginPath();g.moveTo(x,y);g.lineTo(x+rr(-3,3),y+rr(8,22));g.stroke()}});
  // 13 cement render
  cell(13,g=>{fill('#c9c6c0');noise(120,230,2.5);for(let k=0;k<12;k++){g.fillStyle=`rgba(90,85,80,${rr(.03,.08)})`;g.fillRect(rr(0,S),rr(0,S),rr(2,5),rr(30,140))}});
  // 14 painted wood (frames, rails): near white so colour sets it
  cell(14,g=>{fill('#f1f0ec');noise(200,255,.6)});
  // 15 rock
  cell(15,g=>{fill('#77736d');for(let k=0;k<90;k++){const c=jit([120,116,110],60);g.fillStyle=`rgba(${c},.5)`;g.beginPath();g.ellipse(rr(0,S),rr(0,S),rr(6,40),rr(4,18),rr(0,3),0,7);g.fill()}noise(50,200,2)});
 });
 const tA=tex(atlas);tA.wrapS=tA.wrapT=T.ClampToEdgeWrapping;
 const ROOF=[3,4,9,11,12].map(String);
 const wrap=m=>{const prev=m.onBeforeCompile;m.onBeforeCompile=(q,r)=>{prev&&prev(q,r);
  q.vertexShader='attribute float mt;varying vec3 vP;varying vec3 vNo;varying float vM;\n'+q.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvP=position;vNo=normal;vM=mt;');
  q.fragmentShader='varying vec3 vP;varying vec3 vNo;varying float vM;\n'+q.fragmentShader.replace('#include <map_fragment>',`{
   float SC[16]=float[16](1.8,1.25,2.6,1.5,1.3,3.2,1.3,1.5,1.4,1.6,1.,1.2,2.,2.4,1.,3.);
   int k=int(vM+.5);vec3 an=abs(vNo);bool roof=(k==3||k==4||k==9||k==11||k==12);
   vec2 tp=an.y>max(an.x,an.z)?(roof&&an.x<an.z?vP.xz:vP.zx):(an.x>an.z?vP.zy:vP.xy);tp/=SC[k];
   vec2 cell=vec2(float(k-4*(k/4)),float(k/4));vec2 uA=vec2((cell.x+.03+fract(tp.x)*.94)/4.,1.-(cell.y+.03+(1.-fract(tp.y))*.94)/4.);
   vec4 tx=textureGrad(map,uA,dFdx(tp)*.235,dFdy(tp)*.235);diffuseColor*=tx;}`)};
  return m};
 const wall=wrap(mat({map:tA,vertexColors:true,roughness:.9,envMapIntensity:.35}));
 wall.name='hb2-wall';
 const glass=mat({color:0x2b3a44,roughness:.08,metalness:.35,envMapIntensity:1.4,emissive:0xffb565,emissiveIntensity:0});glass.name='hb2-glass';
 {const prev=glass.onBeforeCompile;glass.onBeforeCompile=(q,r)=>{prev&&prev(q,r);q.vertexShader='attribute float mt;varying float vLt;\n'+q.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvLt=mt;');q.fragmentShader='varying float vLt;\n'+q.fragmentShader.replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\ntotalEmissiveRadiance*=vLt;')}}
 const lit=glass;
 // ---- merge parts: [geometry, colour, surface, x,y,z, rx,ry,rz, sx,sy,sz]
 const bake=parts=>{const p=[],n=[],c=[],t=[],M4=new T.Matrix4(),e=new T.Euler(),q=new T.Quaternion(),C=new T.Color();
  for(const [g0,col,mt,x=0,y=0,z=0,rx=0,ry=0,rz=0,sx=1,sy=1,sz=1] of parts){const g=g0.index?g0.toNonIndexed():g0.clone();M4.compose(new T.Vector3(x,y,z),q.setFromEuler(e.set(rx,ry,rz)),new T.Vector3(sx,sy,sz));g.applyMatrix4(M4);if(!g.attributes.normal)g.computeVertexNormals();
   const a=g.attributes;C.set(col);for(let i=0;i<a.position.count;i++){p.push(a.position.getX(i),a.position.getY(i),a.position.getZ(i));n.push(a.normal.getX(i),a.normal.getY(i),a.normal.getZ(i));c.push(C.r,C.g,C.b);t.push(typeof mt==='number'?mt:ID[mt]??14)}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setAttribute('mt',new T.Float32BufferAttribute(t,1));g.computeBoundingSphere();return g};
 const B=(x,y,z)=>new T.BoxGeometry(x,y,z),C=(a,b,h,s=10)=>new T.CylinderGeometry(a,b,h,s);
 const tri=(w,h,d)=>{const s=new T.Shape();s.moveTo(-w/2,0);s.lineTo(w/2,0);s.lineTo(0,h);s.closePath();return new T.ExtrudeGeometry(s,{depth:d,bevelEnabled:false})};
 const FACE={'+z':0,'+x':Math.PI/2,'-z':Math.PI,'-x':-Math.PI/2};
 // one house under construction
 const house=()=>{const P=[],G=[],L=[],chim=[];let nw=0;
  const at=(face,u,y,off=0)=>{const a=FACE[face];return [Math.sin(a)*off+Math.cos(a)*u,y,Math.cos(a)*off-Math.sin(a)*u,a]};
  const o={P,G,L,chim,
   add(...a){P.push(a);return o},
   // a window centred at u along the wall, sill height y, in the wall plane that is `off` from the centre
   win(face,off,u,y,w,h,{frame='#f2efe8',shut=null,snow=false,grill=false,sill=true,lit=null}={}){const [x0,,z0,a]=at(face,u,0,off),put=(g,col,mt,lx,ly,lz)=>{const cx=Math.cos(a),sx=Math.sin(a);P.push([g,col,mt,x0+cx*lx+sx*lz,y+ly,z0-sx*lx+cx*lz,0,a,0])};
    const f=.08,dp=.14;put(B(w+f*2,f,dp),frame,'paint',0,h+f/2,.02);put(B(w+f*2,f,dp),frame,'paint',0,-f/2,.02);put(B(f,h,dp),frame,'paint',-w/2-f/2,h/2,.02);put(B(f,h,dp),frame,'paint',w/2+f/2,h/2,.02);put(B(.045,h,.06),frame,'paint',0,h/2,.03);put(B(w,.045,.06),frame,'paint',0,h*.62,.03);
    if(sill){put(B(w+.3,.07,.24),'#d8d4cc','render',0,-.1,.09);if(snow)put(B(w+.24,.09,.2),'#ffffff','snow',0,-.02,.09)}
    if(shut){put(B(w*.5,h,.05),shut,'board',-w*.75-f,h/2,.04);put(B(w*.5,h,.05),shut,'board',w*.75+f,h/2,.04)}
    if(grill)for(let i=1;i<5;i++)put(C(.012,.012,h,5),'#2a2a2a','paint',-w/2+i*w/5,h/2,.06);
    G.push([B(w,h,.03),'#fff',(lit??(nw++%5<3))?1:0,x0+Math.sin(a)*-.02,y+h/2,z0+Math.cos(a)*-.02,0,a,0]);return o},
   door(face,off,u,w=1,h=2.1,col='#5b3a26',canopy=null,y0=0){const [x0,,z0,a]=at(face,u,0,off),cx=Math.cos(a),sx=Math.sin(a),put=(g,c,mt,lx,ly,lz)=>P.push([g,c,mt,x0+cx*lx+sx*lz,y0+ly,z0-sx*lx+cx*lz,0,a,0]);
    put(B(w,h,.08),col,'board',0,h/2,.02);put(B(w+.24,.1,.16),'#efece6','paint',0,h+.05,.04);put(B(.1,h,.16),'#efece6','paint',-w/2-.05,h/2,.04);put(B(.1,h,.16),'#efece6','paint',w/2+.05,h/2,.04);put(C(.035,.035,.05,8),'#c9a95a','paint',w*.36,h*.48,.09);
    if(!y0)put(B(w+.4,.16,.5),'#8c8780','render',0,.08,.3);
    if(canopy){put(B(w+.9,.08,.9),canopy,'render',0,h+.42,.45);if(canopy==='snow')put(B(w+.8,.12,.8),'#fff','snow',0,h+.52,.45)}return o},
   // gable roof, ridge along z
   gable(w,d,wh,pitch,{over=.6,oz=.6,mt='tile',col='#ffffff',snow=0,gm='plaster',gc='#ffffff',fascia='#5a3a26'}={}){const a=pitch*Math.PI/180,rise=w/2*Math.tan(a),hw=w/2+over,L=hw/Math.cos(a),th=.16,D=d+oz*2;
    for(const s of [1,-1]){const cx=s*hw/2,cy=wh+rise-hw*Math.tan(a)/2;P.push([B(L,th,D),col,mt,cx-s*Math.sin(a)*th/2,cy+Math.cos(a)*th/2,0,0,0,-s*a]);
     P.push([B(L,.06,.18),fascia,'wood',cx,cy-.05,D/2-.05,0,0,-s*a],[B(L,.06,.18),fascia,'wood',cx,cy-.05,-D/2+.05,0,0,-s*a]);
     P.push([B(.12,.22,D),fascia,'wood',s*(hw-.04),wh-over*Math.tan(a)-.08,0]);
     if(snow){const t2=.14+.12*snow;P.push([B(L*.985,t2,D-.06),'#ffffff','snow',cx-s*Math.sin(a)*(th+t2/2),cy+Math.cos(a)*(th+t2/2),0,0,0,-s*a]);P.push([C(t2*.62,t2*.62,D-.1,8),'#ffffff','snow',s*(hw-.02),wh-over*Math.tan(a)+.02,0,Math.PI/2,0,0])}}
    P.push([B(.24,.22,D+.02),snow?'#ffffff':'#7a3a24',snow?'snow':mt,0,wh+rise+.1,0]);
    for(const s of [1,-1])P.push([tri(w,rise,.2),gc,gm,0,wh,s>0?d/2-.2:-d/2]);return o},
   // hip roof
   hip(w,d,wh,pitch,{over=.6,mt='tile',col='#ffffff',fascia='#efece6'}={}){const a=pitch*Math.PI/180,rise=Math.min(w,d)/2*Math.tan(a),e=w/2+over,f=d/2+over,yE=wh-over*Math.tan(a),yR=wh+rise,r=Math.max(0,(d-w)/2),r2=Math.max(0,(w-d)/2);
    const v=[],face=(...pts)=>{const n=new T.Vector3().crossVectors(new T.Vector3().subVectors(pts[1],pts[0]),new T.Vector3().subVectors(pts[2],pts[0]));if(n.y<0)pts.reverse();for(let i=1;i<pts.length-1;i++)v.push(pts[0],pts[i],pts[i+1])};
    const V3=(x,y,z)=>new T.Vector3(x,y,z),A=V3(-e,yE,-f),Bq=V3(e,yE,-f),Cq=V3(e,yE,f),Dq=V3(-e,yE,f),R1=V3(-r2,yR,-r),R2=V3(r2,yR,r),R3=V3(r2,yR,-r),R4=V3(-r2,yR,r);
    if(d>=w){face(Bq,Cq,R2,R1);face(Dq,A,R1,R2);face(Cq,Dq,R2);face(A,Bq,R1)}else{face(Cq,Dq,R4,R2);face(A,Bq,R3,R1);face(Bq,Cq,R2,R3);face(Dq,A,R1,R4)}
    const g=new T.BufferGeometry();g.setFromPoints(v);g.computeVertexNormals();P.push([g,col,mt]);const g2=g.clone();g2.translate(0,-.14,0);{const ix=g2.attributes.position;for(let i=0;i<ix.count;i+=3){const t=[ix.getX(i),ix.getY(i),ix.getZ(i)];ix.setXYZ(i,ix.getX(i+2),ix.getY(i+2),ix.getZ(i+2));ix.setXYZ(i+2,...t)}g2.computeVertexNormals()}P.push([g2,'#d9d4ca','render']);
    for(const [lx,lz,sx,sz] of [[0,f,e*2,.08],[0,-f,e*2,.08],[e,0,.08,f*2],[-e,0,.08,f*2]])P.push([B(sx||.08,.2,sz||.08),fascia,'paint',lx,yE-.1,lz]);return o},
   chimney(x,z,top,{mt='stone',col='#ffffff',snow=false}={}){P.push([B(.7,top,.7),col,mt,x,top/2,z],[B(.86,.12,.86),'#8c8882','render',x,top+.06,z],[C(.12,.14,.4,8),'#8a5a40','brick',x+.14,top+.3,z]);if(snow)P.push([B(.8,.1,.8),'#fff','snow',x,top+.17,z]);chim.push([x+.14,top+.55,z]);return o},
   rail(x0,z0,x1,z1,y,{col='#5a3a26',post=.9,snow=false}={}){const len=Math.hypot(x1-x0,z1-z0),a=Math.atan2(x1-x0,z1-z0),n=Math.max(2,Math.round(len/post));for(let i=0;i<=n;i++){const t=i/n;P.push([B(.08,.95,.08),col,'wood',x0+(x1-x0)*t,y+.47,z0+(z1-z0)*t])}P.push([B(.07,.08,len),col,'wood',(x0+x1)/2,y+.95,(z0+z1)/2,0,a,0],[B(.05,.05,len),col,'wood',(x0+x1)/2,y+.5,(z0+z1)/2,0,a,0]);if(snow)P.push([B(.12,.07,len),'#fff','snow',(x0+x1)/2,y+1.02,(z0+z1)/2,0,a,0]);return o},
   done(){return {g:bake(P),g1:G.length?bake(G):null,chim}}};return o};

 // ================= designs =================
 const D={};
 // alpine chalet: stone ground floor, timber upper floor, wide snowy roof, balcony on the gable
 D.chalet=(v=0)=>{const h=house(),w=8.4,d=10,b=1.5,wh=5,tc=['#b27a4e','#9a6540','#c08a5a'][v%3],sh=['#2f5a3a','#7a2a22','#2d3f5a'][v%3];
  h.add(B(w,b,d),'#ffffff','stone',0,b/2,0).add(B(w-.04,wh-b,d-.04),tc,'plank',0,b+(wh-b)/2,0);
  for(const s of [1,-1])h.add(B(.2,wh-b,.2),'#5a3a26','wood',s*(w/2-.02),b+(wh-b)/2,d/2-.02).add(B(.2,wh-b,.2),'#5a3a26','wood',s*(w/2-.02),b+(wh-b)/2,-d/2+.02);
  h.add(B(w+.1,.18,d+.1),'#5a3a26','wood',0,b+.05,0);
  h.gable(w,d,wh,26,{over:1.3,oz:1.5,mt:'shingle',snow:1,gm:'board',gc:tc,fascia:'#4a2e1e'});
  // balcony on the front gable
  h.add(B(w-1,.16,1.5),'#5a3a26','wood',0,b+1.5,d/2+.75).add(B(w-1,.12,1.4),'#fff','snow',0,b+1.64,d/2+.72);
  for(const s of [1,-1])h.add(B(.18,b+1.5,.18),'#4a2e1e','wood',s*(w/2-.6),(b+1.5)/2,d/2+1.4);
  h.rail(-w/2+.5,d/2+1.45,w/2-.5,d/2+1.45,b+1.58,{col:'#4a2e1e',post:.3,snow:true}).rail(-w/2+.5,d/2,-w/2+.5,d/2+1.45,b+1.58,{col:'#4a2e1e',post:.3}).rail(w/2-.5,d/2,w/2-.5,d/2+1.45,b+1.58,{col:'#4a2e1e',post:.3});
  h.win('+z',d/2,-2.2,b+1.75,1.1,1.5,{shut:sh,frame:'#ece6da'}).win('+z',d/2,2.2,b+1.75,1.1,1.5,{shut:sh,frame:'#ece6da'}).win('+z',d/2,0,wh+.6,.9,1.2,{frame:'#ece6da',lit:true});
  h.door('+z',d/2,0,1.1,2.2,'#4a2e1e').win('+z',d/2,-2.6,.6,.8,.8,{shut:sh,snow:true}).win('+z',d/2,2.6,.6,.8,.8,{shut:sh,snow:true});
  for(const f of ['+x','-x']){for(const u of [-3,0,3])h.win(f,w/2,u,b+1.0,1,1.3,{shut:sh,snow:true,frame:'#ece6da'});h.win(f,w/2,-2,.55,.7,.6,{snow:true})}
  h.win('-z',d/2,-1.5,b+1,1,1.3,{shut:sh,snow:true});h.chimney(2.2,-2.6,wh+2.9,{snow:true});
  // woodpile under the eaves
  for(let i=0;i<4;i++)h.add(C(.12,.12,2.6,7),'#8a6444','log',w/2+.45,.25+i*.22,-1-i%2*.1,Math.PI/2,0,0);
  return h.done()};
 // stone cottage with a steep slate roof and two chimneys
 D.cottage=(v=0)=>{const h=house(),w=7,d=9.5,wh=3.3,sc=['#ffffff','#e8ddcf','#d6d9dc'][v%3];
  h.add(B(w,wh,d),sc,'stone',0,wh/2,0);h.gable(w,d,wh,40,{over:.45,oz:.35,mt:'slate',snow:1,gm:'stone',gc:sc,fascia:'#3a3a3a'});
  h.chimney(0,d/2-.55,wh+4.4,{snow:true}).chimney(0,-d/2+.55,wh+4.4,{snow:true});
  for(const f of ['+x','-x']){h.win(f,w/2,-2.5,1,1,1.25,{snow:true,frame:'#f2efe8'}).win(f,w/2,2.5,1,1,1.25,{snow:true,frame:'#f2efe8'});}
  h.door('+x',w/2,0,1,2.1,'#2d4a3a','snow');h.win('+z',d/2,0,1.2,.8,1,{snow:true});
  // porch posts and a lean-to roof
  h.add(B(1.6,.1,2.6),'#3a3a3a','slate',w/2+.8,2.6,0,0,0,-.25).add(B(1.6,.18,2.6),'#fff','snow',w/2+.82,2.72,0,0,0,-.25);for(const z of [-1.2,1.2])h.add(B(.14,2.4,.14),'#5a3a26','wood',w/2+1.5,1.2,z);
  return h.done()};
 // log cabin, two floors, red shutters
 D.logs=(v=0)=>{const h=house(),w=7.5,d=8.5,wh=4.6;h.add(B(w+.4,.6,d+.4),'#ffffff','stone',0,.3,0).add(B(w,wh-.6,d),'#ffffff','log',0,.6+(wh-.6)/2,0);
  for(const [sx,sz] of [[1,1],[1,-1],[-1,1],[-1,-1]])for(let i=0;i<7;i++)h.add(C(.17,.17,.6,8),'#8a6040','log',sx*(w/2+.15),.8+i*.55,sz*(d/2-.1),0,0,Math.PI/2);
  h.gable(w,d,wh,32,{over:.9,oz:1.1,mt:'metal',col:['#6a2622','#2f3e48','#3b4a34'][v%3],snow:1,gm:'log',gc:'#ffffff',fascia:'#3a2618'});
  const sh='#8d241c';for(const f of ['+z','-z']){h.win(f,d/2,-1.8,1.1,1.1,1.2,{shut:sh,snow:true}).win(f,d/2,1.8,1.1,1.1,1.2,{shut:sh,snow:true}).win(f,d/2,0,wh+.4,1,1.1,{snow:true})}
  h.door('+x',w/2,-1,1,2.1,'#3a2618','snow');h.win('+x',w/2,2,1.1,1.1,1.2,{shut:sh,snow:true});h.win('-x',w/2,0,1.1,1.1,1.2,{shut:sh,snow:true});h.chimney(-1.4,2.2,wh+3.3,{snow:true,mt:'stone'});
  return h.done()};
 // A-frame with a glass gable
 D.aframe=()=>{const h=house(),w=7,d=8,a=58,rise=w/2*Math.tan(a*Math.PI/180);h.add(B(w-.6,.5,d),'#fff','stone',0,.25,0);
  h.gable(w,d,.4,a,{over:.5,oz:.7,mt:'shingle',snow:.6,gm:'board',gc:'#a56e44',fascia:'#3a2618'});
  // big glazed front: a frame grid over glass
  h.G.push([tri(w-1.2,rise-1,.03),'#fff',0,0,.6,d/2-.1],[B(1.4,1.6,.03),'#fff',1,0,1.3,d/2-.05]);for(const x of [-1.5,0,1.5])h.add(B(.08,rise-1,.1),'#3a2618','wood',x,.6+(rise-1)/2-.6*Math.abs(x),d/2-.05);for(const y of [1.6,3.2])h.add(B(w-1.2-(y-.6)*2/Math.tan(a*Math.PI/180),.08,.1),'#3a2618','wood',0,y,d/2-.05);
  h.add(B(w+1,.2,2.2),'#6e4a30','plank',0,.55,d/2+1.1).add(B(w+.9,.1,2.1),'#fff','snow',0,.7,d/2+1.1);h.rail(-w/2-.4,d/2+2.15,w/2+.4,d/2+2.15,.6,{col:'#3a2618',post:.4,snow:true});h.chimney(1.2,-1.5,rise+.6,{snow:true});
  return h.done()};

 // tropical village / lakeside: plastered walls, clay-tiled roofs, sunshades over the windows
 const pastel=['#f2e3c4','#e9c7a3','#d9e6df','#f0d8d0','#e6e0f0','#f6efe0','#cfe0e8'];
 D.twostorey=(v=0)=>{const h=house(),w=8,d=9,wh=6.4,pc=pastel[v%7],sh=['#2f5a4a','#3a4f78','#7a3a2a'][v%3];
  h.add(B(w,wh,d),pc,'plaster',0,wh/2,0).add(B(w+.2,.4,d+.2),'#b6b0a6','render',0,.2,0).add(B(w+.1,.16,d+.1),'#e9e6e0','render',0,3.2,0);
  h.hip(w,d,wh,24,{over:.8,mt:'tile'});
  for(const f of ['+z','-z']){for(const u of [-2.2,2.2]){h.win(f,d/2,u,1,1.2,1.4,{shut:sh,grill:true}).add(B(1.8,.08,.6),'#dcd8d0','render',...(()=>{const a=FACE[f];return [Math.sin(a)*(d/2+.3)+Math.cos(a)*u,2.65,Math.cos(a)*(d/2+.3)-Math.sin(a)*u,0,a,0]})())}h.win(f,d/2,-2.2,4.2,1.1,1.3,{shut:sh}).win(f,d/2,2.2,4.2,1.1,1.3,{shut:sh})}
  // front balcony with a parapet and pillars below
  h.add(B(4.4,.2,1.6),'#e9e6e0','render',0,3.2,d/2+.8);for(const x of [-2,2])h.add(C(.16,.18,3.1,12),'#efece6','render',x,1.55,d/2+1.45);h.add(B(4.4,.8,.12),pc,'plaster',0,3.7,d/2+1.55).add(B(4.5,.08,.2),'#ffffff','render',0,4.12,d/2+1.55);
  h.door('+z',d/2,0,1.1,2.2,'#6a3b22');h.door('+z',d/2,0,1,2.1,'#6a3b22',null,3.3);
  for(const f of ['+x','-x'])h.win(f,w/2,0,1,1.2,1.4,{shut:sh,grill:true}).win(f,w/2,0,4.2,1.1,1.3,{shut:sh});
  return h.done()};
 D.flat=(v=0)=>{const h=house(),w=7.5,d=8,wh=3.4,pc=pastel[(v+3)%7],sh=['#3a4f78','#2f5a4a','#8a5a2a'][v%3];
  h.add(B(w,wh,d),pc,'plaster',0,wh/2,0).add(B(w+.2,.4,d+.2),'#a9a39a','render',0,.2,0).add(B(w+.3,.2,d+.3),'#dcd8d0','render',0,wh+.1,0);
  for(const [x,z,sx,sz] of [[0,d/2+.05,w+.3,.14],[0,-d/2-.05,w+.3,.14],[w/2+.05,0,.14,d+.3],[-w/2-.05,0,.14,d+.3]])h.add(B(sx,.9,sz),pc,'plaster',x,wh+.65,z);
  h.add(C(.65,.65,1.2,16),'#1d1f20','paint',-2,wh+.85,-2).add(B(2.4,2.4,2.4),pc,'plaster',2,wh+1.4,-2).add(B(2.7,.15,2.7),'#dcd8d0','render',2,wh+2.66,-2);h.door('+x',3.2,2,.9,2,'#6a3b22',null,wh+.2);
  for(const u of [-2.3,2.3])h.win('+z',d/2,u,1,1.2,1.3,{shut:sh,grill:true}).add(B(1.8,.08,.6),'#dcd8d0','render',u,2.6,d/2+.3);
  h.door('+z',d/2,0,1.1,2.2,'#6b2f22','#dcd8d0');for(const f of ['+x','-x','-z'])h.win(f,f==='-z'?d/2:w/2,0,1,1.2,1.3,{shut:sh,grill:true});
  // a small iron gate and boundary wall in front
  for(const s of [1,-1])h.add(B(3,1.1,.22),'#d0c9bc','render',s*2.4,.55,d/2+3.2);h.add(B(1.6,1.2,.05),'#2a2a2a','paint',0,.6,d/2+3.2);
  return h.done()};
 D.verandah=(v=0)=>{const h=house(),w=8,d=7,wh=3,pc=pastel[(v+5)%7];
  h.add(B(w,wh,d),pc,'plaster',0,wh/2,0).add(B(w+2.6,.45,d+.3),'#9e9890','render',0,.22,1.2);
  h.gable(w+.2,d+3,wh,30,{over:.7,oz:.4,mt:'tile',gm:'plaster',gc:pc,fascia:'#6a3b22'});
  for(const x of [-3.4,-1.2,1.2,3.4])h.add(C(.13,.15,wh-.45,10),'#efece6','render',x,.45+(wh-.45)/2,d/2+1.3);
  h.add(B(w,.5,.25),'#efece6','render',0,.7,d/2+1.4);h.door('+z',d/2,0,1.1,2.2,'#5b2f1d');h.win('+z',d/2,-2.5,1,1.1,1.3,{shut:'#2f5a4a',grill:true}).win('+z',d/2,2.5,1,1.1,1.3,{shut:'#2f5a4a',grill:true});
  for(const f of ['+x','-x'])h.win(f,w/2,0,1,1,1.2,{grill:true});return h.done()};
 // boathouse on stilts with a tin roof, open towards the water (+z)
 D.boathouse=()=>{const h=house(),w=6,d=8,y0=.6,wh=3;for(const x of [-2.6,0,2.6])for(const z of [-3.6,0,3.6])h.add(C(.12,.12,2.4,7),'#4a3626','wood',x,y0-1.2,z);
  h.add(B(w+.4,.2,d+.4),'#7a5a3e','plank',0,y0,0).add(B(.12,wh,d),'#ffffff','board',w/2,y0+wh/2,0).add(B(.12,wh,d),'#ffffff','board',-w/2,y0+wh/2,0).add(B(w,wh,.12),'#ffffff','board',0,y0+wh/2,-d/2);
  h.gable(w,d,y0+wh,22,{over:.5,oz:.8,mt:'metal',col:'#9fa6a8',gm:'board',gc:'#ffffff',fascia:'#4a3626'});h.win('+x',w/2,0,y0+1.2,.9,.8,{});h.win('-x',w/2,0,y0+1.2,.9,.8,{});
  return h.done()};

 // Mediterranean-style hillside house for the coast: whitewash, blue shutters, terracotta hip roof
 D.villa=(v=0)=>{const h=house(),w=8,d=9,wh=v%2?6.2:3.4,pc=['#f4efe6','#efe3cf','#e8c9a4','#d9a585','#cfdad6'][v%5],sh=['#2c5d8a','#2f6a5a','#7a4a2a'][v%3];
  h.add(B(w,wh+2,d),pc,'plaster',0,wh/2-1,0);h.hip(w,d,wh,22,{over:.6,mt:'tile'});
  for(const f of ['+z','-z'])for(const u of [-2.2,2.2]){h.win(f,d/2,u,.9,1.1,1.4,{shut:sh});if(wh>4)h.win(f,d/2,u,4,1.1,1.3,{shut:sh})}
  for(const f of ['+x','-x'])h.win(f,w/2,0,.9,1.1,1.4,{shut:sh});h.door('+z',d/2,0,1.1,2.2,'#6a3b22','#dcd8d0');return h.done()};

 // jetty: an 18 m plank walk on posts, along x
 D.jetty=()=>{const h=house();h.add(B(18,.14,2.2),'#9c7652','plank',0,.32,0,0,Math.PI/2,0);for(let x=-9;x<=9;x+=2.25)for(const z of [-1,1])h.add(C(.1,.1,1.6,7),'#4a3626','wood',x,-.4,z);h.add(B(.12,.1,2.3),'#4a3626','wood',-9,.45,0).add(B(.12,.1,2.3),'#4a3626','wood',9,.45,0);
  for(const x of [-8.6,8.6])for(const z of [-1.05,1.05])h.add(C(.09,.09,1.1,7),'#4a3626','wood',x,.8,z);return h.done()};
 // small wooden boat
 D.boat=()=>{const h=house(),hull=new T.SphereGeometry(1,14,6,0,Math.PI*2,Math.PI/2,Math.PI/2);h.add(hull,'#7a4a2c','plank',0,.35,0,0,0,0,.75,.42,2.3).add(B(1.36,.06,.2),'#5a3a26','wood',0,.38,.6).add(B(1.36,.06,.2),'#5a3a26','wood',0,.38,-.6);
  const rim=new T.TorusGeometry(1,.035,6,24);h.add(rim,'#2f5a7a','paint',0,.35,0,Math.PI/2,0,0,.75,2.3,1);return h.done()};
 // fence panel 2.5 m long along z (variant 1 carries snow)
 D.fence=(v=0)=>{const h=house();h.rail(0,-1.25,0,1.25,0,{col:'#6b4a30',post:1.25,snow:!!v});return h.done()};
 const cache={};const get=(k,v=0)=>cache[k+v]??=D[k](v);
 // place a list of {x,z,r,s} instances of design k; returns meshes and chimney tops in chunk space
 const place=(g,k,v,list,yb=0)=>{if(!list.length)return [];const d=get(k,v),M4=new T.Matrix4(),q=new T.Quaternion(),e=new T.Euler(),out=[];
  for(const [geo,m] of [[d.g,wall],[d.g1,glass]]){if(!geo)continue;const o=new T.InstancedMesh(geo,m,list.length);list.forEach((a,i)=>{M4.compose(new T.Vector3(a.x,(a.y??yb),a.z),q.setFromEuler(e.set(0,a.r||0,0)),new T.Vector3(a.s||1,a.s||1,a.s||1));o.setMatrixAt(i,M4);if(a.c&&m===wall)o.setColorAt(i,a.c)});o.castShadow=m===wall;o.receiveShadow=true;o.frustumCulled=false;g.add(o)}
  for(const a of list)for(const [x,y,z] of d.chim){const c=Math.cos(a.r||0),s=Math.sin(a.r||0),S2=a.s||1;out.push([a.x+(c*x+s*z)*S2,(a.y??yb)+y*S2,a.z+(-s*x+c*z)*S2])}return out};

 // ---- conifers: drooping, uneven branch tiers, snow sitting on their upper faces
 const conifer=(snowy,v)=>{const parts=[],tiers=8+v%2,H=9+v*1.3;let y=1.1;const nz=(a,b)=>Math.sin(a*12.9898+b*78.233)*43758.5453%1;
  for(let k=0;k<tiers;k++){const t=k/tiers,r=(2.6-2.3*t)*(.85+.3*Math.abs(nz(k,v))),h=1.25+.45*(1-t),g=new T.ConeGeometry(r,h,8,2,true),p=g.attributes.position;
   for(let i=0;i<p.count;i++){const yy=(p.getY(i)+h/2)/h,ring=1-yy,a=Math.atan2(p.getZ(i),p.getX(i)),f=1+(.2*Math.sin(a*6+k*2.1+v)+.12*Math.sin(a*13+k*1.7))*ring;p.setX(i,p.getX(i)*f);p.setZ(i,p.getZ(i)*f);p.setY(i,p.getY(i)-.42*ring*ring*f)}
   g.computeVertexNormals();const col=new Float32Array(p.count*3);
   for(let i=0;i<p.count;i++){const yy=(p.getY(i)+h/2)/h,a=Math.atan2(p.getZ(i),p.getX(i)),nzv=.5+.5*Math.sin(a*9.7+k*3.1+i*.37),sn=snowy&&yy>.18+.42*Math.abs(Math.sin(a*3.3+k*1.3+v))&&nzv>.25?1:0,d=(.5+.5*yy)*(.85+.3*nzv);const c=sn?[.9+.06*nzv,.93+.05*nzv,.97]:[.085*d,.17*d,.12*d];col.set(c,i*3)}
   g.setAttribute('color',new T.BufferAttribute(col,3));parts.push([g,'#ffffff',0,(nz(k,v+3)-.5)*.15,y+h/2,(nz(k+5,v)-.5)*.15,(nz(k,1)-.5)*.12,k*.9,(nz(k,2)-.5)*.12]);y+=(H-1.4)/tiers*(.9+.2*Math.abs(nz(k+9,v)))}
  parts.push([C(.14,.3,y+.6,7),'#4a3a2c',0,0,(y+.6)/2,0]);
  const p=[],n=[],c=[],M4=new T.Matrix4(),e=new T.Euler(),q=new T.Quaternion(),Cc=new T.Color();
  for(const [g0,col,,x,yy,z,rx,ry,rz] of parts){const g=g0.index?g0.toNonIndexed():g0.clone();M4.compose(new T.Vector3(x,yy,z),q.setFromEuler(e.set(rx||0,ry||0,rz||0)),new T.Vector3(1,1,1));g.applyMatrix4(M4);const a=g.attributes;Cc.set(col);for(let i=0;i<a.position.count;i++){p.push(a.position.getX(i),a.position.getY(i),a.position.getZ(i));n.push(a.normal.getX(i),a.normal.getY(i),a.normal.getZ(i));if(a.color)c.push(a.color.getX(i),a.color.getY(i),a.color.getZ(i));else c.push(.3,.22,.16)}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));return g};
 const treeM=mat({vertexColors:true,roughness:.95,side:T.DoubleSide});treeM.name='hb2-tree';
 const trees=(snowy)=>[0,1,2].map(v=>cache['tree'+snowy+v]??=conifer(snowy,v));

 // ---- scattered verge detail
 const rockG=(()=>{const g=new T.IcosahedronGeometry(1,1),p=g.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i),f=.75+.35*Math.abs(Math.sin(x*3.1+y*5.3)*Math.cos(z*4.7-y*2.2));p.setXYZ(i,x*f,Math.max(y*f*.62,-.2),z*f)}g.computeVertexNormals();return g})();
 const rockCol=(g,snowy)=>{const p=g.attributes.position,nn=g.attributes.normal,c=new Float32Array(p.count*3);for(let i=0;i<p.count;i++){const up=nn.getY(i),k=.42+.12*Math.sin(p.getX(i)*9+p.getZ(i)*7);c.set(snowy&&up>.55?[.92,.94,.97]:[k,k*.97,k*.92],i*3)}const o=g.clone();o.setAttribute('color',new T.BufferAttribute(c,3));return o};
 const rockM=mat({vertexColors:true,roughness:.92});
 const flowerG=(()=>{const parts=[];const cols=['#f2d24a','#f4f1ea','#d65a8a','#e9873a','#9a7ad8'];for(let i=0;i<9;i++){const a=i*2.4,r=.15+.12*(i%3);parts.push([new T.CylinderGeometry(.012,.012,.32,3,1,true),'#4d6b2a',0,Math.cos(a)*r,.16,Math.sin(a)*r],[new T.OctahedronGeometry(.055,0),cols[i%5],0,Math.cos(a)*r,.34,Math.sin(a)*r])}
  const p=[],n=[],c=[],Cc=new T.Color();for(const [g0,col,,x,y,z] of parts){const g=g0.index?g0.toNonIndexed():g0.clone();g.translate(x,y,z);const a=g.attributes;Cc.set(col);for(let i=0;i<a.position.count;i++){p.push(a.position.getX(i),a.position.getY(i),a.position.getZ(i));n.push(a.normal.getX(i),a.normal.getY(i),a.normal.getZ(i));c.push(Cc.r,Cc.g,Cc.b)}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));return g})();
 const reedG=(()=>{const parts=[];for(let i=0;i<14;i++){const a=i*2.4,r=.1+.35*Math.sqrt(i/14),h=1.1+.9*((i*7)%5)/5;const g=new T.ConeGeometry(.03,h,3,1,true);g.rotateZ((i%2?.12:-.1));g.translate(Math.cos(a)*r,h/2,Math.sin(a)*r);parts.push(g);if(i%4===0){const t=new T.CylinderGeometry(.04,.04,.25,4,1,true);t.translate(Math.cos(a)*r,h*.9,Math.sin(a)*r);parts.push(t)}}
  const p=[],n=[],c=[];parts.forEach((g0,j)=>{const g=g0.index?g0.toNonIndexed():g0;const a=g.attributes;for(let i=0;i<a.position.count;i++){p.push(a.position.getX(i),a.position.getY(i),a.position.getZ(i));n.push(a.normal.getX(i),a.normal.getY(i),a.normal.getZ(i));const top=a.position.getY(i)>.9;c.push(...(g.attributes.position.count<30&&top?[.36,.25,.16]:[.42-.1*top,.5-.05*top,.22]))}});
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(n,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));return g})();
 const plantM=mat({vertexColors:true,roughness:.85,side:T.DoubleSide});
 // clustered by noise so the verge has patches, not an even sprinkle
 const scatter=(n,x0,x1,len,keep=()=>true)=>{const l=[];let t=0;while(l.length<n&&t++<n*12){const s=rnd()<.5?1:-1,x=s*(x0+(x1-x0)*rnd()**1.4),z=rnd()*len;if(noise(x*.06+3,z*.06)<.5)continue;if(!keep(x,z))continue;l.push({x,z})}return l};

 // ---- distant mountains for the snow road: rock faces, snow above a ragged snow line, hazed by distance
 const ridge=(R,M,rows,hMin,hMax,seedK,col)=>{const p=[],c=[],ix=[];const prof=[];
  for(let i=0;i<=M;i++){const q=i%M,a=q/M*6.283;let h=0,amp=1,fr=1;for(let o=0;o<5;o++){h+=amp*(1-Math.abs(Math.sin(a*3*fr+seedK*1.7+o)*Math.cos(a*5.3*fr-seedK+o*2.1)));amp*=.5;fr*=2.1}prof.push(hMin+(hMax-hMin)*Math.pow(h/1.9,2.2))}
  for(let i=0;i<=M;i++){const a=i/M*6.283,h=prof[i],dh=(prof[Math.min(M,i+1)]-prof[Math.max(0,i-1)]);
   for(let j=0;j<rows;j++){const f=j/(rows-1),y=-60+(h+60)*f,rr2=R-f*f*R*.012;p.push(Math.sin(a)*rr2,y,Math.cos(a)*rr2);const sn=y>col.snow*hMax*(1+.18*Math.sin(i*.7+seedK))&&f>.45,lit=1+clamp(dh*.02,-.25,.25);
    const base=sn?col.snowC:col.rock;const k=sn?lit:lit*(.8+.2*f);c.push(...base.map((v,u)=>v*k*(1-col.haze)+col.hz[u]*col.haze))}
   if(i<M)for(let j=0;j<rows-1;j++){const A=i*rows+j;ix.push(A,A+rows,A+1,A+1,A+rows,A+rows+1)}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('color',new T.Float32BufferAttribute(c,3));g.setIndex(ix);return g};
 const alps=()=>{const hz=new T.Color('#d3dde5'),hzA=[hz.r,hz.g,hz.b],m=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,fog:false}),g=new T.Group();
  const far=new T.Mesh(ridge(2300,420,7,140,620,1.3,{snow:.42,snowC:[.95,.97,1],rock:[.42,.47,.56],haze:.42,hz:hzA}),m),near=new T.Mesh(ridge(2150,300,5,40,170,4.1,{snow:.75,snowC:[.9,.93,.97],rock:[.2,.28,.27],haze:.3,hz:hzA}),m);
  far.frustumCulled=near.frustumCulled=false;g.add(far,near);g.userData.m=m;g.visible=false;return g};
 const night=v=>{glass.emissiveIntensity=v?1.7:0;glass.envMapIntensity=v?.5:1.4};
 return {ID,wall,glass,lit,get,place,trees,treeM,rockG,rockCol,rockM,flowerG,reedG,plantM,scatter,alps,night}})();

const wind={value:0};let veg;
// leaf cards: lit as one round crown, swaying a little
const leafM=(map,o={})=>{const m=mat({map,vertexColors:true,alphaTest:.42,side:T.DoubleSide,roughness:.85,envMapIntensity:.45,...o});m.onBeforeCompile=q=>{bendV(q);q.uniforms.wind=wind;q.vertexShader='uniform float wind;\n'+q.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfloat wk=instanceMatrix[3].x*.7+instanceMatrix[3].z;transformed.x+=(sin(wind*1.3+wk)+.5*sin(wind*3.1+wk+position.y))*.011*max(0.,position.y-1.);');
 q.fragmentShader=q.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n{vec2 lx=dFdx(vMapUv)*512.,ly=dFdy(vMapUv)*512.;float lm=max(0.,.5*log2(max(dot(lx,lx),dot(ly,ly))));diffuseColor.a*=1.+min(lm*.1,.45);}').replace('#include <normal_fragment_begin>','float faceDirection=1.;vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;')};return m};
const leafT=(n,len,wid,round,seedTone)=>{const t=tex(cv(256,256,(g,w)=>{g.clearRect(0,0,w,w);
  g.strokeStyle='#5a4a34';g.lineWidth=3;for(let i=0;i<7;i++){const a=rnd()*6.3;g.beginPath();g.moveTo(128,128);g.lineTo(128+Math.cos(a)*95,128+Math.sin(a)*95);g.stroke()}
  for(let i=0;i<n;i++){const f=i/n,a=rnd()*6.283,q=Math.sqrt(rnd())*(118-len*.5),x=128+Math.cos(a)*q,y=128+Math.sin(a)*q,v=seedTone+f*70+rnd()*45;g.save();g.translate(x,y);g.rotate(rnd()*6.3);g.fillStyle=`rgb(${v*.93|0},${v|0},${v*.72|0})`;g.beginPath();g.ellipse(0,0,len*(.7+rnd()*.5),wid*(.7+rnd()*.5),0,0,6.3);g.fill();if(round){g.strokeStyle='rgba(255,255,220,.22)';g.lineWidth=1;g.beginPath();g.moveTo(-len*.7,0);g.lineTo(len*.7,0);g.stroke()}g.restore()}}));t.wrapS=t.wrapT=T.ClampToEdgeWrapping;return t};
const phT=(k,f)=>{const i=window.TREEI?.[k];if(!i)return f();const t=tex(i);t.wrapS=t.wrapT=T.ClampToEdgeWrapping;return t};
const tLeaf=phT('leaf',()=>leafT(520,11,5.5,1,120)),tAsh=phT('ash',()=>tLeaf),tNeed=phT('need',()=>leafT(900,10,2,0,105));
const mK=window.TREEI?.bark?mat({map:tex(TREEI.bark,2,3),normalMap:tex(TREEI.barkn,2,3,false),roughness:.95,color:0xd8cfc4}):mV;
const tFrond=phT('frond',()=>tex(cv(256,64,(g)=>{for(let i=0;i<62;i++)for(const s of [-1,1]){const x=6+i*3.9,l=30*Math.sin(Math.PI*Math.min(1,.18+i/62*.9))+2,v=130+rnd()*70;g.strokeStyle=`rgb(${v*.95|0},${v|0},${v*.6|0})`;g.lineWidth=2.6;g.beginPath();g.moveTo(x,32);g.lineTo(x+10,32+s*l);g.stroke()}g.fillStyle='#c9b98a';g.fillRect(0,30,250,4)})));
const tBan=tex(cv(256,64,(g)=>{g.fillStyle='#cfe0a0';g.beginPath();g.moveTo(0,32);g.bezierCurveTo(50,-6,190,-4,254,32);g.bezierCurveTo(190,68,50,70,0,32);g.fill();for(let i=0;i<46;i++){g.strokeStyle=i%2?'rgba(90,120,50,.35)':'rgba(255,255,210,.3)';g.lineWidth=1.500;const x=12+i*5;g.beginPath();g.moveTo(x,32);g.lineTo(x+9,2);g.moveTo(x,32);g.lineTo(x+9,62);g.stroke()}g.globalCompositeOperation='destination-out';for(let i=0;i<9;i++){const x=40+rnd()*180,u=rnd()<.5;g.beginPath();g.moveTo(x,u?0:64);g.lineTo(x+3,u?20:44);g.lineTo(x+7,u?0:64);g.fill()}g.globalCompositeOperation='source-over';g.fillStyle='#f0f0c0';g.fillRect(0,30,250,4)}));
const tTuft=tex(cv(128,64,(g)=>{for(let i=0;i<90;i++){const x=8+rnd()*112,h=18+rnd()*44,v=120+rnd()*110;g.strokeStyle=`rgb(${v|0},${v|0},${v*.62|0})`;g.lineWidth=1.8;g.beginPath();g.moveTo(x,64);g.quadraticCurveTo(x,64-h*.6,x+(rnd()-.5)*26,64-h);g.stroke()}}));tTuft.wrapT=T.ClampToEdgeWrapping;
// card list -> geometry; each card: centre, size, normal, colour, angles
const cards=l=>{const p=[],n=[],u=[],c=[],m=new T.Matrix4(),e=new T.Euler(),v=new T.Vector3();for(const k of l){m.makeRotationFromEuler(e.set(k.a,k.b,k.g||0,'YXZ'));for(const [x,y] of [[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){v.set(x*k.w/2,y*k.h/2,0).applyMatrix4(m);p.push(k.x+v.x,k.y+v.y,k.z+v.z);const q=new T.Vector3(k.nx,k.ny,k.nz).addScaledVector(v,.5/k.w).normalize();n.push(q.x,q.y,q.z);u.push((x+1)/2,(y+1)/2);c.push(...k.c)}}
 const g=new T.BufferGeometry();for(const [k,a,z] of [['position',p,3],['normal',n,3],['uv',u,2],['color',c,3]])g.setAttribute(k,new T.Float32BufferAttribute(a,z));return g};
const crown=(n,cy,rx,ry,size,col,shape)=>{const l=[];for(let i=0;i<n;i++){const t=(i+.5)/n,yy=1-2*t,a=i*2.39996,rr=Math.sqrt(1-yy*yy),d=.62+rnd()*.38,f=shape?shape(yy):1,x=Math.cos(a)*rr*d*rx*f,z=Math.sin(a)*rr*d*rx*f,y=yy*ry*(shape?1:d),sh=mix(.42,1.12,sm(-1,.75,yy))*(.6+.4*d)*(.88+rnd()*.24);l.push({x,y:cy+y,z,w:size*(.8+rnd()*.45),h:size*(.8+rnd()*.45),nx:x/rx*1.1,ny:yy*.8+.35,nz:z/rx*1.1,a:(rnd()-.5)*1.3,b:rnd()*6.3,g:rnd()*6.3,c:[col[0]*sh,col[1]*sh,col[2]*sh]})}return cards(l)};
const limb=(l)=>join(l.map(([x,y,z,rx,rz,h,a,b])=>[cyl(a,b,h,7),'#6b5640',x,y,z,rx,0,rz]));
const leafy=(cs,map,o)=>{const g=new T.BufferGeometry(),M=cs[0].length;let P0=[],N0=[],U=[],C0=[];for(const [f,len,wd,y,col] of cs)for(let i=0;i<6;i++){const q=j=>{const t=j/6,rad=f.r0+len*Math.sin(t*1.45)*.86,h=y+len*(f.up*t-f.dr*t*t);return [rad,h,t]},A=q(i),B=q(i+1),ca=Math.cos(f.a),sa=Math.sin(f.a);for(const [Q,s] of [[A,-1],[B,-1],[B,1],[A,-1],[B,1],[A,1]]){const hw=wd/2*s,k=mix(.62,1.08,Q[2]);P0.push(ca*Q[0]-sa*hw,Q[1]-Math.abs(s)*wd*.12,sa*Q[0]+ca*hw);N0.push(ca*.35-sa*s*.3,.88,sa*.35+ca*s*.3);U.push(Q[2],(s+1)/2);C0.push(col[0]*k,col[1]*k,col[2]*k)}}
 for(const [k,a,z] of [['position',P0,3],['normal',N0,3],['uv',U,2],['color',C0,3]])g.setAttribute(k,new T.Float32BufferAttribute(a,z));return g};
{const mA=leafM(tAsh),mL=leafM(tLeaf),mN=leafM(tNeed),mF=leafM(tFrond),mB=leafM(tBan),mT=leafM(tTuft,{alphaTest:.35});
 const lobes=(list,size,col)=>{const G=list.map(([n,x,y,z,rx,ry])=>{const g=crown(n,y,rx,ry,size,col.map(c=>c*(.86+rnd()*.24)));g.translate(x,0,z);const p=g.attributes.position,q=g.attributes.normal,v=new T.Vector3();for(let i=0;i<p.count;i++){v.set(p.getX(i)/2.4,(p.getY(i)-4)/2.2,p.getZ(i)/2.4).multiplyScalar(.9).add(new T.Vector3(q.getX(i),q.getY(i),q.getZ(i)).multiplyScalar(.55)).normalize();q.setXYZ(i,v.x,v.y,v.z)}return g});
  const o=new T.BufferGeometry();for(const k of ['position','normal','uv','color']){const a=G.flatMap(g=>Array.from(g.attributes[k].array));o.setAttribute(k,new T.Float32BufferAttribute(a,k==='uv'?2:3))}return o};
 const oak=[limb([[0,1.5,0,0,0,3.200,.15,.27],[.45,3.35,.1,.1,-.6,1.7,.07,.13],[-.45,3.3,.2,.2,.65,1.7,.07,.13],[0,3.4,-.45,-.6,0,1.7,.07,.13]]),lobes([[34,0,5.0,0,1.5,1.15],[22,1.45,4.25,.35,1.05,.85],[22,-1.4,4.1,-.45,1.05,.85],[20,.25,4.05,1.35,1.0,.8],[20,-.2,4.3,-1.4,1.0,.8]],1.6,[.34,.45,.17])];
 const ash=[limb([[0,2,0,0,0,4.4,.11,.2],[.3,4,.1,.1,-.4,1.6,.05,.1],[-.3,4.2,0,0,.45,1.6,.05,.1]]),lobes([[26,0,6.7,0,.95,1.1],[24,.75,5.3,.3,.95,1.0],[24,-.7,5.0,-.35,.95,1.0],[20,.1,4.4,.8,.85,.8],[18,-.1,5.7,-.75,.85,.9]],1.45,[.42,.5,.19])];
 const cyp=[limb([[0,.7,0,0,0,1.700,.12,.17]]),crown(70,4.6,.95,4.1,1.25,[.15,.27,.12],y=>y>0?1-.8*y:1+.25*y)];
 const bush=[null,crown(30,.55,.95,.62,.95,[.27,.35,.13])];
 const tr=[];for(let k=0;k<8;k++)tr.push([cyl(.14-.006*k,.17-.006*k,.95,8),k%2?'#8a7657':'#77664b',.028*k*k,.45+.9*k,0,0,0,-.055*k]);tr.push([new T.SphereGeometry(.3,8,6),'#6d6a3a',1.5,7.15,0]);
 const fr=(n,len,w,y,col,x=0,dr=[.55,1.35],up=.8)=>{const l=[];for(let i=0;i<n;i++)l.push([{a:i*2.4,r0:.05,up:up+rnd()*.2,dr:mix(dr[0],dr[1],i/n)+rnd()*.12},len*(.85+rnd()*.25),w,y,col.map(c=>c*mix(1.1,.7,i/n))]);const g=leafy(l);g.translate(x,0,0);return g};
 const palmT=(()=>{const g=new T.CylinderGeometry(1,1,1,9,26,true),p=g.attributes.position;for(let i=0;i<p.count;i++){const f=p.getY(i)+.5,y=f*7.35,ring=1+.07*(Math.round(f*26)%2),rad=(.115+.075*Math.pow(1-f,2.2)+.05*Math.exp(-f*22))*ring;p.setXYZ(i,p.getX(i)*rad+1.5*f*f,y-.05,p.getZ(i)*rad)}g.computeVertexNormals();return g})();
 const palm=[palmT,fr(30,3.500,1.050,7.2,[.33,.42,.14],1.500)];
 const banana=[join([[cyl(.12,.2,2.200,9),'#7f8a4a',0,1.1,0],[cyl(.1,.16,1.500,8),'#8d8a4c',.7,.75,.3]]),(()=>{const a=fr(9,2.300,.78,2.1,[.42,.62,.17],0,[.35,1.150],1.0);return a})()];
 const S={oak:[],ash:[],cyp:[],bush:[],palm:[],ban:[],tuft:[]},tone=()=>new T.Color().setHSL(.17+rnd()*.09,.18,.74+rnd()*.24);let tries=0;
 while(S.oak.length+S.ash.length+S.cyp.length<640&&tries++<7000){const i=Math.floor(rnd()*N),s=rnd()<.5?-1:1,off=17+rnd()**1.7*130,x=P[i].x-Math.cos(TH[i])*s*off,z=P[i].z+Math.sin(TH[i])*s*off,[h,d]=ground(x,z);
  if(d<16||h<4||noise(x*.025,z*.025)<.4)continue;const f=noise(x*.012+40,z*.012),k=.8+rnd()*.75;S[f>.6?'cyp':rnd()<.55?'oak':'ash'].push({x,y:h-.25,z,r:rnd()*6,s:k,sx:k*(.85+rnd()*.35),c:tone()})}
 tries=0;while(S.bush.length+S.ban.length<430&&tries++<6000){const i=Math.floor(rnd()*N),s=rnd()<.5?-1:1,off=14+rnd()**2*40,x=P[i].x-Math.cos(TH[i])*s*off,z=P[i].z+Math.sin(TH[i])*s*off,[h,d]=ground(x,z);if(d<13.500||h<3)continue;const vy=d<21?P[near(x,z)[1]].y-mix(.1,1,sm(12,21,d)):h,k=.7+rnd()*.9;(noise(x*.03+9,z*.03)>.66&&d>17?S.ban:S.bush).push({x,y:vy-.1,z,r:rnd()*6,s:k,c:tone()})}
 for(let i=0;i<N;i++)for(const s of [-1,1])for(let q=0;q<2;q++)if(rnd()<.62){const d=s*(8.300+rnd()*(rnd()<.6?3:7)),k=.35+rnd()*.5,x=P[i].x-Math.cos(TH[i])*d,z=P[i].z+Math.sin(TH[i])*d;if(near(x,z)[0]<8)continue;S.tuft.push({x,y:P[i].y-.07-.3*sm(12,16,Math.abs(d)),z,r:rnd()*6,s:k,sx:k*1.500,c:tone()})}
 for(let i=0;i<N;i+=6)if(P[i].x<14&&rnd()<.8){const px=P[i].x-Math.cos(TH[i])*(15+rnd()*2),pz=P[i].z+Math.sin(TH[i])*15,d=near(px,pz)[0];if(d>13)S.palm.push({x:px,y:P[i].y-.75,z:pz,r:rnd()*6,s:.85+rnd()*.4,c:tone()})}
 // keep the grandstand clear
 for(const k in S)S[k]=S[k].filter(a=>!(a.x>11&&a.x<34&&a.z>-80&&a.z<8));
 const tuft=cards([0,1.05,2.1].map(b=>({x:0,y:.5,z:0,w:1,h:1,a:0,b,nx:0,ny:1,nz:0,c:[.40,.44,.17]})));
 veg={oak,palm,banana,bush,tuft,mL,mF,mB,mT};
 for(const [k,g,m] of [['oak',oak,mL],['ash',ash,mA],['cyp',cyp,mN],['bush',bush,mL],['palm',palm,mF],['ban',banana,mB]]){if(g[0])many(g[0],mK,S[k].map(({c,...a})=>a));many(g[1],m,S[k])}many(tuft,mT,S.tuft,0);
 // hillside houses
 const tWin=tex(cv(128,128,(g)=>{g.fillStyle='#fff';g.fillRect(0,0,128,128);for(const x of [18,76])for(const y of [22,80]){g.fillStyle='#d8d2c6';g.fillRect(x-4,y-4,42,36);g.fillStyle='#2f4048';g.fillRect(x,y,34,28);g.fillStyle='#fff';g.fillRect(x+16,y,2,28)}}));
 const Hs=[],Rf=[],pal=['#efe3cf','#e8c9a4','#f4efe6','#d9a585','#cfdad6'];tries=0;while(Hs.length<60&&tries++<3000){const x=-20+rnd()*620,z=-470+rnd()*900,[h,d]=ground(x,z);if(d<30||d>130||h<6||noise(x*.012,z*.012+8)<.5||Hs.some(a=>Math.hypot(a.x-x,a.z-z)<15))continue;const r=TH[near(x,z)[1]]+(rnd()<.5?0:Math.PI/2);Hs.push({x,y:h+2,z,r,c:new T.Color(pal[Math.floor(rnd()*5)])});Rf.push({x,y:h+6.2,z,r,c:new T.Color().setHSL(.035,.5,.33+rnd()*.1)})}
 {const g=new T.Group(),by=[[],[],[],[],[]];Hs.forEach((a,i)=>by[i%5].push({x:a.x,y:a.y-2.2,z:a.z,r:a.r}));by.forEach((l,v)=>HB2.place(g,'villa',v,l));scene.add(g)}}
// bend arrows on the outside of tight corners
{const tA=tex(cv(128,128,(g)=>{g.fillStyle='#f3f1ea';g.fillRect(0,0,128,128);g.fillStyle='#c4251b';g.beginPath();g.moveTo(30,14);g.lineTo(66,14);g.lineTo(104,64);g.lineTo(66,114);g.lineTo(30,114);g.lineTo(68,64);g.fill()}));
 const mk=f=>{const g=new T.PlaneGeometry(1.7,1.7);if(f){const u=g.attributes.uv;for(let i=0;i<4;i++)u.setX(i,1-u.getX(i))}return g},m=mat({map:tA,roughness:.6,side:T.DoubleSide}),L=[[],[]];
 for(let i=0;i<N;i+=7)if(Math.abs(K[i])>.013){const left=K[i]>0,s=left?1:-1;L[+left].push({x:P[i].x-Math.cos(TH[i])*s*(WALL+1.6),y:P[i].y+1.75,z:P[i].z+Math.sin(TH[i])*s*(WALL+1.6),r:TH[i]+Math.PI})}
 many(mk(0),m,L[0]);many(mk(1),m,L[1])}
// boards behind the rail
{const W=['MARINE CIRCUIT','KESTREL GT','ZEPHYR X','BISON V8'],bg=['#ff4a2e','#f1f3f1','#0b4a55','#f2b400'],fg=['#fff','#0b3038','#fff','#1b1300'];W.forEach((t,k)=>{const m=mat({roughness:.6,side:T.DoubleSide,map:tex(cv(1024,128,(g,w,h)=>{g.fillStyle=bg[k];g.fillRect(0,0,w,h);g.fillStyle=fg[k];g.font='italic 800 92px Saira,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(t,w/2,h/2+6)}))}),L=[];
 for(let i=k*5;i<N;i+=20)if(Math.abs(K[i])<.007&&noise(i*.02,5)>.42)for(const s of [-1,1])L.push({x:P[i].x-Math.cos(TH[i])*s*(WALL+1.500),y:P[i].y+1.42,z:P[i].z+Math.sin(TH[i])*s*(WALL+1.500),r:TH[i]+s*Math.PI/2});many(new T.PlaneGeometry(8.500,1.060),m,L)})}
// start gantry, line and stand
const bulbs=[];
{const y=P[0].y,D='#1b2224';add(join([[box(.5,7.5,.5),D,-13.2,y+3.2,0],[box(.5,7.5,.5),D,13.2,y+3.2,0],[box(27,1.7,.7),D,0,y+6.6,0]]),mV,1);
 const face=tex(cv(1024,90,(g,w,h)=>{g.fillStyle='#ff4a2e';g.fillRect(0,0,w,h);g.fillStyle='#fff';g.font='800 62px Saira,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('MARINE CIRCUIT',w/2,h/2+4)}));
 const f=add(new T.PlaneGeometry(17,1.5),mat({map:face,roughness:.6}));f.position.set(0,y+6.6,-.37);f.rotation.y=Math.PI;
 for(let k=0;k<3;k++){const b=add(new T.SphereGeometry(.26,12,8),new T.MeshBasicMaterial({color:0x2c1311}),0,0);b.position.set(1-k,y+5.4,-.3);bulbs.push(b)}
 const chk=tex(cv(104,16,(g)=>{for(let i=0;i<13;i++)for(let j=0;j<2;j++){g.fillStyle=(i+j)%2?'#eee':'#151515';g.fillRect(i*8,j*8,8,8)}}));chk.magFilter=T.NearestFilter;const l=add(new T.PlaneGeometry(12.6,1.9),mat({map:chk,roughness:.8}));l.rotation.x=-Math.PI/2;l.position.set(0,y+.04,0);
 const st=[];for(let r=0;r<7;r++)st.push([box(1.5,.5+r*.75,70),r%2?'#a9adab':'#b9bdba',15.6+r*1.5,y-.6+(.5+r*.75)/2,-34]);
 st.push([box(13,.25,72),'#e9e7e0',21,y+9.3,-34,0,0,.06]);for(let k=0;k<6;k++)st.push([cyl(.16,.16,10,8),'#4b5356',26.4,y+4.4,-66+k*13]);st.push([box(.3,9.5,71),'#0b4a55',26.8,y+4.2,-34]);add(join(st),mV,1);
 const cr=[],cols=['#d8402b','#f1eee6','#2a6fb0','#e6b23a','#3d4a4e','#6fa08a','#c98f73'].map(c=>new T.Color(c));for(let r=0;r<7;r++)for(let k=0;k<72;k++)if(rnd()<.78)cr.push({x:15.6+r*1.5,y:y+.15+r*.75,z:-68+k*.95+rnd()*.3,s:.9+rnd()*.2,c:cols[Math.floor(rnd()*7)]});
 if(window.TREEI?.crowd){const cm=mat({map:tex(TREEI.crowd),alphaTest:.5,roughness:1,side:T.DoubleSide,envMapIntensity:.5}),by=Array.from({length:8},()=>[]);cr.forEach(a=>{const w=a.s*(rnd()<.5?1:1.06);by[Math.floor(rnd()*8)].push({x:a.x-.1,y:a.y+.28,z:a.z,r:-Math.PI/2+(rnd()-.5)*.5,s:w})});by.forEach((l,i)=>{const g=new T.PlaneGeometry(.62,1.12),u=g.attributes.uv;for(let k=0;k<u.count;k++)u.setX(k,(i+.02+u.getX(k)*.96)/8);many(g,cm,Object.assign(l,{cell:1}),0)})}
 else{many(cyl(.17,.24,.75,6),mat({roughness:1}),cr,0);many(new T.SphereGeometry(.14,6,5),mat({color:0x8a5a40,roughness:1}),cr.map(a=>({x:a.x,y:a.y+.52,z:a.z})),0)}
 for(let i=0;i<6;i++){const s=-10-8*i,o=at(s,i%2?2.7:-2.7),q=add(join([[box(2.3,.01,.12),'#eee',0,0,0],[box(.12,.01,1),'#eee',1.1,0,-.5],[box(.12,.01,1),'#eee',-1.1,0,-.5]]),mV,0);q.position.set(o.x,o.y+.035,o.z+2.6)}}

/* ---------- sky and light ---------- */
const SUN=new T.Vector3(-.62,.5,-.6).normalize();
const skyU={sun:{value:SUN},wet:{value:0},nt:{value:0}};
const skyM=new T.ShaderMaterial({uniforms:skyU,side:T.BackSide,depthWrite:false,fog:false,vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
fragmentShader:`varying vec3 d;uniform vec3 sun;uniform float wet,nt;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}
float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=0.,s=.5;for(int i=0;i<5;i++){a+=s*n(p);p=p*2.07+3.1;s*=.5;}return a;}
void main(){vec3 v=normalize(d);float y=max(v.y,0.),s=max(dot(v,sun),0.);
vec3 c=mix(vec3(.74,.78,.76),vec3(.13,.33,.6),pow(y,.48));c+=vec3(1.,.72,.42)*(.35*pow(s,6.)+.5*pow(s,60.));
vec2 q=v.xz/(y+.12);float k=smoothstep(.48,.78,fb(q*1.1))*smoothstep(.02,.2,y);c=mix(c,vec3(1.06,1.,.93)-.22*fb(q*2.3+4.),k*.85);
c+=vec3(14.,11.,8.)*smoothstep(.9993,.9997,s)*(1.-k);
vec3 g=mix(vec3(.47,.52,.54),vec3(.27,.32,.36),smoothstep(0.,.6,y))+.12*(fb(q*1.6)-.5);c=mix(c,g,wet);
if(nt>0.){vec3 z=mix(vec3(.055,.075,.12),vec3(.008,.014,.035),smoothstep(0.,.5,y));z+=vec3(.05,.06,.09)*smoothstep(.45,.8,fb(q*1.1))*smoothstep(.02,.2,y);vec2 a=floor(vec2(atan(v.x,v.z)*150.,v.y*170.));z+=(1.-wet)*step(.9965,h(a))*smoothstep(.05,.4,y)*(.4+.6*h(a+7.));z+=vec3(.8,.85,1.)*smoothstep(.9988,.9992,s)*(1.-wet);c=mix(c,z,nt);}
if(v.y<0.)c=mix(c,mix(mix(vec3(.2,.2,.13),vec3(.14,.15,.14),wet),vec3(.02,.025,.03),nt),smoothstep(0.,-.08,v.y));
gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});
const sky=new T.Mesh(new T.SphereGeometry(3500,32,20),skyM);sky.frustumCulled=false;scene.add(sky);
scene.fog=new T.Fog(0xb9c4c1,250,1900);
const sun=new T.DirectionalLight(0xffe2b8,3.6),hemi=new T.HemisphereLight(0xbfd8ee,0x6b6a45,.75);sun.castShadow=true;scene.add(sun,sun.target,hemi);
{const c=sun.shadow.camera;c.left=c.bottom=-46;c.right=c.top=46;c.near=20;c.far=260;sun.shadow.bias=-.0004;sun.shadow.normalBias=.05}
const beamC=new T.SpotLight(0xfff0d2,0,190,.42,.75,1.700);beamC.visible=false;scene.add(beamC,beamC.target);
const pm=new T.PMREMGenerator(R);let env;
const rainN=1100,rainM=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:{value:0},o:{value:new T.Vector3()},w:{value:new T.Vector3()}},
 vertexShader:`attribute float e;uniform float t;uniform vec3 o,w;varying float a;void main(){vec3 p=position*40.;p.y-=t*22.;p=mod(p-o,40.)-20.+o;p+=e*(vec3(0.,.5,0.)+w*.022);a=1.-e;vec4 m=viewMatrix*vec4(p,1.);a*=smoothstep(.8,3.,-m.z);gl_Position=projectionMatrix*m;}`,
 fragmentShader:'varying float a;void main(){gl_FragColor=vec4(.8,.87,.9,.12+.3*a);}'});
const rain=(()=>{const p=[],e=[];for(let i=0;i<rainN;i++){const a=[rnd(),rnd(),rnd()];p.push(...a,...a);e.push(0,1)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('e',new T.Float32BufferAttribute(e,1));const o=new T.LineSegments(g,rainM);o.frustumCulled=false;scene.add(o);return o})();
const weather=()=>{const w=opt.wet;skyU.wet.value=w;rain.visible=!!w;
 sun.intensity=w?.55:3.6;sun.color.set(w?0xcfdbe2:0xffe2b8);hemi.intensity=w?2.1:.8;R.toneMappingExposure=w?1:.92;
 scene.fog.color.set(w?0x87939a:0xb9c4c1);scene.fog.near=w?60:250;scene.fog.far=w?850:1900;
 mRoad.roughness=w?.3:.92;mRoad.color.set(w?0x8f979c:0xffffff).multiplyScalar(RK);mRoad.normalScale.setScalar(w?.2:.55);mRoad.envMapIntensity=w?.8:.5;mGr.color.setRGB(GK[0]*(w?1.3:1),GK[1]*(w?1.3:1),GK[2]*(w?1.3:1));mSea.color.set(w?0x2b444a:0x0c5560);
 const nt=opt.night?1:0;skyU.nt.value=nt;beamC.visible=!!nt;if(nt){sun.intensity=w?.5:1.100;sun.color.set(0x9fb4dc);hemi.intensity=2.200;R.toneMappingExposure=1.250;scene.fog.color.set(0x141b29);scene.fog.near=50;scene.fog.far=w?480:900}hemi.color.set(nt?0x53658f:0xbfd8ee);hemi.groundColor.set(nt?0x35322b:0x6b6a45);
 const s=new T.Scene();s.add(new T.Mesh(sky.geometry,skyM));if(env)env.dispose();env=pm.fromScene(s,0,1,5000);scene.environment=env.texture;profile();lineColors()};
mGr.envMapIntensity=.45;mV.envMapIntensity=.5;

/* ---------- car model ---------- */
const spl=(tb,z)=>{let i=0;while(i<tb.length-2&&z>tb[i+1][0])i++;const a=tb[Math.max(0,i-1)],b=tb[i],c=tb[i+1],d=tb[Math.min(tb.length-1,i+2)],t=clamp((z-b[0])/(c[0]-b[0]),0,1);return b.map((_,k)=>{const m0=(c[k]-a[k])/((c[0]-a[0])||1)*(c[0]-b[0]),m1=(d[k]-b[k])/((d[0]-b[0])||1)*(c[0]-b[0]),t2=t*t,t3=t2*t;return (2*t3-3*t2+1)*b[k]+(t3-2*t2+t)*m0+(-2*t3+3*t2)*c[k]+(t3-t2)*m1})};

const loft=(zs,sec,grp)=>{const S=zs.map(sec),M=S[0].length,F=2*M-1,p=[],ix=[[],[],[]];
 zs.forEach((z,i)=>{for(let j=0;j<F;j++){const m=j<M,q=S[i][m?j:2*M-2-j];p.push(m?q[0]:-q[0],q[1],z)}});
 for(let i=0;i<zs.length-1;i++)for(let j=0;j<F-1;j++){const A=i*F+j,k=j<M-1?j:F-2-j,t=ix[grp(k,(zs[i]+zs[i+1])/2)];t.push(A,A+1,A+F,A+1,A+F+1,A+F)}
 for(const [i,f] of [[0,0],[zs.length-1,1]]){const c=p.length/3;let y=0;for(let j=0;j<F;j++)y+=p[(i*F+j)*3+1]/F;const b=c;for(let j=0;j<F;j++)p.push(p[(i*F+j)*3],p[(i*F+j)*3+1],zs[i]);p.push(0,y,zs[i]);for(let j=0;j<F;j++){const a=b+j,e=b+(j+1)%F;ix[0].push(...(f?[a,e,b+F]:[a,b+F,e]))}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix.flat());let o=0;ix.forEach((a,i)=>{if(a.length)g.addGroup(o,a.length,i);o+=a.length});g.computeVertexNormals();return g};
/* fine detail shared by every car: shut lines, handles, trim, plates, brakes, and a cabin you can see into */
const sect=(k,z)=>{const [,w,b,s0,t,tw]=spl(k.BT,z);let a=0;for(const c of k.AX){const q=(k.WR+.068)**2-(z-c)**2;if(q>0)a=Math.max(a,k.WR+Math.sqrt(q))}const e=Math.max(b,a),s=Math.max(s0,e+.055);return [[w,e+.035],[w*1.004,mix(e,s,.6)],[w*.965,s],[w*.86,mix(s,t,.62)],[tw,t],[tw*.42,t+.018]]};
const strip3=(pts,wd,col,ax)=>{const p=[],ix=[];pts.forEach((q,i)=>{const d=ax==='z'?[0,0,wd/2]:[0,wd/2,0];p.push(q[0]-d[0],q[1]-d[1],q[2]-d[2],q[0]+d[0],q[1]+d[1],q[2]+d[2]);if(i){const a=i*2-2;ix.push(a,a+1,a+2,a+1,a+3,a+2,a,a+2,a+1,a+1,a+2,a+3)}});const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();const n=g.attributes.normal;for(let i=0;i<n.count;i++)n.setXYZ(i,Math.sign(p[i*3])*.8,.6,0);return [g,col]};
const detail=(k,cop)=>{const L=[],DK='#050607',{BT,CT,AX}=k,z0=BT[0][0],z1=BT[BT.length-1][0],hasP=k.pil<8,f=k.side[1]+.02,m=hasP?k.pil:null,r0=hasP?Math.max(k.side[0]+.12,AX[0]+k.WR+.16):Math.max(k.side[0]+.1,AX[0]+k.WR+.12);
 const cross=(z,from=0,to=3)=>{for(const s of [1,-1])L.push(strip3(sect(k,z).slice(from,to+1).map(([x,y])=>[s*(x+.0035),y+.001,z]),.011,DK,'z'))};
 const along=(a,b,j,lift=0,wd=.01,col=DK,out=.004)=>{for(const s of [1,-1]){const p=[];for(let i=0;i<=16;i++){const z=mix(a,b,i/16),q=sect(k,z)[j];p.push([s*(q[0]+out),q[1]+lift,z])}L.push(strip3(p,wd,col,'y'))}};
 cross(f,0,4);if(m!=null)cross(m);cross(r0,0,3);along(r0,f,0,.045);
 // bonnet and boot shut lines
 {const a=k.side[1]+.42,b=z1-.42;for(const s of [1,-1]){const p=[];for(let i=0;i<=14;i++){const z=mix(a,b,i/14),q=sect(k,z)[4];p.push([s*(q[0]-.02),q[1]+.009,z])}const g=[],ix=[];p.forEach((q,i)=>{g.push(q[0]-.005,q[1],q[2],q[0]+.005,q[1],q[2]);if(i){const c=i*2-2;ix.push(c,c+2,c+1,c+1,c+2,c+3,c,c+1,c+2,c+1,c+3,c+2)}});const G3=new T.BufferGeometry();G3.setAttribute('position',new T.Float32BufferAttribute(g,3));G3.setIndex(ix);G3.computeVertexNormals();L.push([G3,DK])}}
 // handles, window trim, wipers, plates, callipers
 const hs=m!=null?[m+.17,r0+.16]:[r0+.2];for(const s of [1,-1]){for(const z of hs){const q=sect(k,z);L.push(cop?[box(.03,.026,.17),'#c9ced1',s*(q[2][0]*.45+q[3][0]*.55+.012),mix(q[2][1],q[3][1],.55),z]:[box(.02,.032,.17),k.ev||k.stripe?CH:'#1a1d1f',s*(q[1][0]*.5+q[2][0]*.5+.012),mix(q[1][1],q[2][1],.62),z])}
  for(const z of AX){L.push([box(.055,.17,.085),k.cal||'#b3201a',s*(k.TR+.075),k.WR+.03,z-.145])}}
 {const p=[];for(let i=0;i<=20;i++){const z=mix(k.side[0]+.05,k.side[1]+.12,i/20),c=spl(CT,z);p.push([z,c])}for(const s of [1,-1])L.push(strip3(p.map(([z,c])=>[s*(c[2]+.006-(sect(k,z)[4][1]+.02-k.by)/Math.max(.2,c[1]-.075-k.by)*(c[2]-c[3]-.045)),Math.max(k.by,sect(k,z)[4][1]+.02),z]),.016,k.ev||k.stripe||k.sp===12?CH:DK,'y'))}
 const zw=CT[CT.length-1][0]-.12;if(k.by>.76)for(const s of [.3,-.2]){const c=spl(CT,zw-.1),e=spl(CT,zw-.2),a=Math.atan2(e[1]-c[1],.1);L.push([box(.4,.007,.012),DK,s,c[1]+.034,zw-.1,a,0,.05])}
 const pl=(z,y,s)=>L.push([box(.5,.115,.018),'#e8e9e4',0,y,z],[box(.44,.012,.02),'#2a2d30',0,y+.022,z+s*.001],[box(.4,.03,.02),'#1b1e21',0,y-.012,z+s*.001]);pl(z0-.05-(k.pb||0),k.pr||.5,-1);
 return join(L)};
const cabin=(k,empty)=>{const {CT}=k,a=CT[0][0],b=CT[CT.length-1][0],B1='#0b0d0e',B2='#24282b',y0=Math.max(sect(k,-.2)[5][1],sect(k,k.side[1])[5][1])+.012,R0=Math.max(...CT.map(c=>c[1])),e=k.side[1]-.62,L=[[box(1.180,.02,Math.max(.6,b-a-1)),B1,0,y0,mix(a,b,.5)-.02],[box(1.020,.08,.2),B1,0,Math.min(y0+.04,spl(CT,k.side[1]+.12)[1]-.1),k.side[1]+.02]];
 for(const z of [e-.3,...(k.pil<8?[e-1.050]:[])])for(const s of [1,-1])if(z>a+.4)L.push([box(.42,R0-y0-.32,.11),B2,s*.34,y0+(R0-y0-.32)/2,z,-.14],[box(.23,.14,.08),B2,s*.34,R0-.235,z-.03,-.1]);
 const sk='#8a5d42';L.push([new T.TorusGeometry(.17,.017,8,24),B1,-.34,y0+.07,e+.42,-.4]);if(k.drv!==0&&!empty)L.push([new T.SphereGeometry(.105,14,10),sk,-.34,R0-.2,e-.13,0,0,0,.88,1.080,.98],[new T.SphereGeometry(.112,14,8,0,6.3,0,1.450),k.cap||'#16181a',-.34,R0-.182,e-.14,0,0,0,.92,1.050,1.020],[box(.4,.2,.18),k.shirt||'#39536b',-.34,y0+.11,e-.17]);
 return join(L)};
const seq=(a,b,n)=>Array.from({length:n+1},(_,i)=>a+(b-a)*i/n);
/* the showpiece car: a detailed model in two weights, see CREDITS */
const REAL=(()=>{const M=window.CARM;if(!M)return null;const un=(b,A2)=>{const s=atob(b),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return new A2(u.buffer)},memo={};
const geo=(o,mir)=>{const p=Float32Array.from(un(o.p,Int16Array),v=>v*1e-4),n=Float32Array.from(un(o.n,Int8Array),v=>v/127),i=Array.from(o.v<65536?un(o.i,Uint16Array):un(o.i,Uint32Array));if(mir){for(let k=0;k<p.length;k+=3){p[k]*=-1;n[k]*=-1}for(let k=0;k<i.length;k+=3){const a=i[k];i[k]=i[k+1];i[k+1]=a}}const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('normal',new T.BufferAttribute(n,3));g.setIndex(i);return g};
const kit=l=>{if(memo[l])return memo[l];const S2=M[l],o={};for(const k in S2)o[k]=geo(S2[k]);const WC={wrim:'#dfe3e6',wrimd:'#17191b',wdisc:'#9aa0a4',wtyre:'#141517'},wh=m=>join(Object.keys(WC).map(k=>[geo(S2[k],m),WC[k]]));o.wL=wh(0);o.wR=wh(1);o.cL=geo(S2.wcal);o.cR=geo(S2.wcal,1);
 // the part of the bonnet a driver sees
 const keep=(g)=>{const p=g.attributes.position,a=g.index.array,i=[];for(let k=0;k<a.length;k+=3){const z=Math.min(p.getZ(a[k]),p.getZ(a[k+1]),p.getZ(a[k+2])),y=Math.min(p.getY(a[k]),p.getY(a[k+1]),p.getY(a[k+2]));if(z>1.150&&y>.6)i.push(a[k],a[k+1],a[k+2])}const h=new T.BufferGeometry();h.setAttribute('position',g.attributes.position);h.setAttribute('normal',g.attributes.normal);h.setIndex(i);return h};o.hood=keep(o.paint1);
 o.pilot=join([[new T.SphereGeometry(.118,20,14),'#e9ecee',0,.94,.5,0,0,0,.95,1,1.080],[new T.SphereGeometry(.121,20,8,0,6.3,1.150,.62),'#0b0d10',0,.94,.512,.1,0,0,.95,1,1.070],[box(.4,.3,.2),'#1c2a3a',0,.68,.42,-.25],[cyl(.045,.04,.36,10),'#1c2a3a',.2,.66,.62,1.200,0,-.25],[cyl(.045,.04,.36,10),'#1c2a3a',-.2,.66,.62,1.200,0,.25]]);return memo[l]=o};
return {kit,wheel:M.wheel}})();
/* five cars. BT rows: z, half width, floor, shoulder, deck, deck half width. CT rows: z, roof, base half width, roof half width */
const B0='#0c0e0f',CH='#b9bec0',pair=f=>[1,-1].flatMap(f);
const KIT=[
{n:'Kestrel GT',c:'Track coupe',t:'Balanced and easy to place. A good first car.',st:[78,76,82,74,50],wh:0.5,P:147,D:0.000248,mu:1,tr:0.7,bk:1.0,nos:1,dirt:.55,snd:1,AX:[-1.32,1.34],WR:.345,TR:.835,no:-.12,by:.8,side:[-1.05,.5],pil:-.42,roof:[-.72,.12],back:-1.45,sp:10,sw:.022,
 BT:[[-2.25,.80,.36,.68,.88,.66],[-2.08,.92,.25,.70,.95,.74],[-1.4,.985,.15,.73,.955,.75],[-.6,.93,.12,.66,.92,.74],[.3,.92,.12,.63,.885,.74],[.9,.95,.12,.66,.85,.73],[1.35,.975,.13,.69,.79,.7],[1.9,.91,.14,.57,.66,.6],[2.18,.77,.17,.47,.53,.48],[2.29,.62,.24,.4,.44,.4]],
 CT:[[-1.95,.9,.6,.56],[-1.3,1.1,.7,.58],[-.7,1.235,.77,.6],[-.2,1.265,.79,.61],[.15,1.225,.79,.61],[.6,1.03,.78,.63],[1.05,.82,.74,.64]],
 ex:[[.42,.34,-2.29],[-.42,.34,-2.29]],
 trim:()=>[[box(1.5,.05,.3),B0,0,.16,2.14],[box(1.02,.15,.08),B0,0,.31,2.27],[box(1.35,.2,.2),B0,0,.3,-2.2],[box(1.72,.035,.3),B0,0,1.24,-2.06,.1],[box(1.36,.13,.03),B0,0,.73,-2.255],...pair(s=>[[box(.03,.16,.36),B0,s*.86,1.22,-2.06],[box(.04,.32,.16),B0,s*.48,1.08,-2.02],[box(.02,.16,.26),B0,s*.5,.24,-2.28],[box(.02,.16,.26),B0,s*.22,.24,-2.28],[box(.26,.012,.34),B0,s*.34,.815,1.32,.2,0,0],[new T.SphereGeometry(1,18,10),'#101416',s*.71,.605,1.935,.32,s*.25,0,.175,.056,.235],[cyl(.062,.062,.02,18),CH,s*.655,.612,2.020,Math.PI/2],[cyl(.062,.062,.02,18),CH,s*.775,.625,1.945,Math.PI/2],[box(.22,.08,.05),B0,s*.6,.33,2.2,0,s*.4,0],[cyl(.035,.035,.03,14),'#fff6df',s*.6,.33,2.225,Math.PI/2]])],
 skin:()=>[],head:s=>[[new T.SphereGeometry(.05,14,10),'#fff',s*.655,.612,2.030],[new T.SphereGeometry(.05,14,10),'#fff',s*.775,.625,1.955],[box(.24,.012,.02),'#fff',s*.7,.572,2.060,0,s*.5,0]],tail:s=>[[box(.5,.05,.03),'#fff',s*.42,.745,-2.268]]},
{n:'Zephyr X',c:'Hypercar',t:'Fastest on the straights, with a small nitro tank.',st:[96,88,88,52,42],wh:0.42,P:253,D:0.000277,mu:1.02,tr:0.86,bk:1.08,nos:.72,dirt:.45,snd:1.22,AX:[-1.34,1.42],WR:.35,TR:.86,no:.12,noY:.36,by:.72,side:[-.8,.72],pil:9,roof:[-.5,.12],back:-1.1,sp:5,sw:.06,
 BT:[[-2.2,.86,.36,.66,.82,.72],[-2.0,.98,.24,.7,.88,.8],[-1.35,1.02,.13,.73,.9,.8],[-.5,.95,.1,.62,.85,.76],[.4,.94,.1,.57,.78,.74],[1.0,.98,.1,.6,.72,.7],[1.42,1.005,.11,.62,.67,.68],[1.95,.93,.12,.48,.52,.6],[2.25,.76,.14,.36,.4,.5],[2.36,.6,.2,.3,.34,.42]],
 CT:[[-1.8,.88,.42,.34],[-1.1,1.01,.6,.46],[-.5,1.1,.72,.52],[0,1.125,.76,.54],[.35,1.07,.77,.55],[.9,.86,.76,.58],[1.4,.64,.7,.58]],
 ex:[[.13,.56,-2.24],[-.13,.56,-2.24]],
 trim:()=>[[box(1.6,.04,.34),B0,0,.12,2.2],[box(1.5,.24,.2),B0,0,.3,-2.14],[box(1.6,.1,.03),B0,0,.7,-2.205],[box(1.7,.03,.26),B0,0,1.03,-2.08,.12],[box(.03,.1,1.5),B0,0,.99,-1.35,-.1],...pair(s=>[[box(.05,.2,.14),B0,s*.6,.94,-2.06],[box(.05,.26,.55),B0,s*.965,.55,-.72,0,s*.12,0],[box(.02,.2,.3),B0,s*.55,.22,-2.24],[box(.02,.2,.3),B0,s*.25,.22,-2.24],[box(.42,.12,.06),B0,s*.42,.24,2.3,0,s*.3,0]])],
 skin:()=>[],head:s=>[[box(.42,.028,.05),'#fff',s*.68,.5,2.02,0,s*.55,-s*.12],[box(.05,.1,.05),'#fff',s*.87,.46,1.88,0,s*.7,0]],tail:s=>[[box(.76,.03,.03),'#fff',s*.4,.72,-2.22]]},
{n:'Ridge RS',c:'Rally hatch',t:'Grips hard in bends and keeps going on grass.',st:[66,74,96,82,60],wh:0.6,P:93,D:0.000304,mu:1.06,tr:0.62,bk:0.93,nos:1.1,dirt:.82,snd:.92,AX:[-1.24,1.27],WR:.335,TR:.81,no:-.1,noY:.52,by:.9,side:[-1.5,.48],pil:-.36,roof:[-1.74,.08],back:-9,sp:7,sw:.045,rim:'#e8e4da',
 BT:[[-2.0,.80,.4,.74,.98,.72],[-1.85,.91,.3,.76,1.0,.77],[-1.25,.955,.21,.77,.98,.77],[-.4,.89,.19,.7,.96,.76],[.4,.89,.19,.68,.94,.76],[.9,.92,.19,.71,.91,.75],[1.27,.95,.2,.75,.88,.74],[1.7,.88,.22,.68,.79,.68],[1.95,.78,.25,.58,.67,.58],[2.06,.66,.3,.5,.56,.5]],
 CT:[[-1.97,.98,.7,.62],[-1.82,1.28,.73,.63],[-1.2,1.43,.76,.64],[-.4,1.47,.78,.65],[.1,1.43,.78,.65],[.55,1.2,.77,.66],[1.02,.9,.74,.66]],
 ex:[[.5,.34,-2.06]],
 trim:()=>[[box(1.5,.06,.24),B0,0,.24,1.98],[box(1.1,.17,.06),B0,0,.42,2.04],[box(1.4,.22,.18),B0,0,.36,-1.97],[box(1.36,.03,.36),B0,0,1.47,-1.99,.12],[box(.44,.07,.3),B0,0,.93,1.2,.14],...pair(s=>[[box(.03,.18,.34),B0,s*.68,1.42,-1.98],[cyl(.115,.115,.05,18),B0,s*.33,.62,2.02,Math.PI/2],[box(.03,.3,.02),B0,s*.88,.3,-1.7]])],
 skin:()=>[[box(.3,.09,.42),'#fff',0,1.51,-.25,-.05]],head:s=>[[cyl(.095,.095,.06,18),'#fff',s*.33,.62,2.035,Math.PI/2],[new T.SphereGeometry(1,14,8),'#fff',s*.68,.7,1.82,.2,s*.3,0,.15,.1,.1]],tail:s=>[[box(.13,.34,.05),'#fff',s*.73,.83,-1.985]]},
{n:'Bison V8',c:'Muscle car',t:'Huge power and a big nitro tank. Slides if you push it.',st:[88,84,64,98,85],wh:0.85,P:138,D:0.000275,mu:.955,tr:0.64,bk:0.9,nos:1.4,dirt:.5,snd:.66,AX:[-1.42,1.48],WR:.355,TR:.83,no:-.35,noY:.5,by:.86,side:[-1.12,.2],pil:9,roof:[-.92,-.12],back:-1.42,sp:5,sw:.075,stripe:1,
 BT:[[-2.42,.84,.4,.76,.93,.74],[-2.26,.94,.3,.78,.97,.8],[-1.45,.98,.18,.77,.97,.79],[-.6,.94,.16,.71,.93,.77],[.3,.94,.16,.7,.93,.77],[.9,.95,.16,.72,.94,.78],[1.48,.97,.18,.75,.93,.79],[2.05,.94,.2,.72,.88,.77],[2.33,.89,.24,.66,.8,.74],[2.42,.84,.3,.6,.73,.7]],
 CT:[[-1.95,.93,.64,.58],[-1.4,1.14,.7,.58],[-.9,1.29,.76,.6],[-.45,1.325,.77,.61],[-.1,1.27,.77,.61],[.35,1.07,.76,.63],[.78,.88,.73,.65]],
 ex:[[.55,.32,-2.44],[-.55,.32,-2.44]],
 trim:()=>[[box(1.46,.05,.2),B0,0,.27,2.34],[box(1.5,.2,.06),B0,0,.56,2.41],[box(1.0,.1,.05),B0,0,.34,2.42],[box(1.5,.2,.16),B0,0,.36,-2.36],[box(1.5,.14,.03),B0,0,.76,-2.425],[box(.5,.05,.04),B0,0,1.03,1.62],...pair(s=>[[box(.04,.09,1.1),B0,s*.93,.2,0]])],
 skin:()=>[[box(1.5,.035,.24),'#fff',0,1.0,-2.32,.2],[box(.56,.09,.8),'#fff',0,.995,1.2,.03]],head:s=>[[cyl(.085,.085,.05,18),'#fff',s*.6,.57,2.43,Math.PI/2],[cyl(.06,.06,.05,18),'#fff',s*.4,.57,2.43,Math.PI/2]],tail:s=>[0,1,2].map(k=>[box(.14,.085,.03),'#fff',s*(.3+k*.18),.765,-2.438])},
{n:'Ion E',c:'Electric',t:'Instant launch and no gear changes. Quiet, too.',st:[70,98,78,68,50],wh:0.5,P:144,D:0.000388,mu:1.01,tr:0.84,bk:0.95,nos:.9,dirt:.55,snd:1.9,ev:1,AX:[-1.36,1.42],WR:.35,TR:.815,no:-.1,noY:.46,by:.84,side:[-1.3,.66],pil:-.4,roof:[9,9],back:-1.75,sp:0,sw:0,
 BT:[[-2.2,.78,.38,.72,.95,.64],[-2.05,.89,.27,.74,.98,.71],[-1.4,.96,.17,.74,.975,.74],[-.5,.92,.14,.68,.94,.75],[.4,.91,.14,.66,.9,.75],[1.0,.94,.14,.67,.85,.73],[1.42,.96,.15,.69,.79,.7],[1.92,.89,.17,.59,.67,.63],[2.17,.76,.2,.49,.55,.53],[2.27,.62,.26,.43,.47,.45]],
 CT:[[-2.05,.95,.6,.54],[-1.4,1.17,.7,.58],[-.8,1.31,.76,.61],[-.1,1.35,.79,.62],[.3,1.29,.79,.63],[.8,1.06,.77,.64],[1.32,.81,.72,.64]],
 ex:[[.3,.3,-2.26],[-.3,.3,-2.26]],
 trim:()=>[[box(1.4,.04,.24),B0,0,.17,2.12],[box(1.3,.18,.16),B0,0,.32,-2.14],[box(1.3,.02,.18),B0,0,1.0,-2.14,.2],[box(1.34,.09,.03),B0,0,.8,-2.205],...pair(s=>[[box(.06,.05,1.7),B0,s*.88,.17,0]])],
 skin:()=>[],head:s=>[[box(.36,.022,.03),'#fff',s*.18,.54,2.215],[box(.42,.022,.03),'#fff',s*.55,.555,2.12,0,s*.5,0]],tail:s=>[[box(.62,.04,.03),'#fff',s*.31,.8,-2.226]]},
{n:'Monarch S',c:'Sports sedan',t:'Four doors, long legs and calm steering at high speed.',st:[90,82,84,76,55],P:122,D:0.000176,mu:1.03,tr:0.74,bk:0.98,nos:1.05,dirt:.55,snd:.82,wh:.55,AX:[-1.44,1.46],WR:.355,TR:.815,no:.12,noY:.46,by:.88,side:[-1.42,.55],pil:-.36,roof:[-.85,.14],back:-1.66,sp:12,sw:.02,
 BT:[[-2.4,.80,.38,.74,.93,.7],[-2.22,.91,.27,.77,.98,.77],[-1.45,.96,.17,.76,.97,.77],[-.6,.92,.15,.71,.95,.77],[.4,.92,.15,.7,.93,.76],[1.0,.94,.15,.72,.91,.76],[1.46,.965,.17,.75,.88,.76],[2.0,.9,.2,.68,.8,.71],[2.28,.8,.24,.6,.7,.62],[2.4,.68,.3,.54,.6,.54]],
 CT:[[-1.85,.95,.66,.6],[-1.4,1.17,.72,.6],[-.9,1.36,.77,.61],[-.2,1.42,.79,.63],[.2,1.38,.79,.64],[.65,1.15,.78,.66],[1.1,.92,.74,.66]],
 ex:[[.5,.33,-2.42],[.36,.33,-2.42],[-.5,.33,-2.42],[-.36,.33,-2.42]],
 trim:()=>[...pair(s=>[[box(.42,.1,.12),'#0d1113',s*.615,.62,2.270,0,s*.6,0],[cyl(.044,.044,.02,16),CH,s*.53,.612,2.350,Math.PI/2],[cyl(.044,.044,.02,16),CH,s*.64,.612,2.285,Math.PI/2],[box(.24,.09,.04),B0,s*.55,.36,2.360,0,s*.35,0],[box(.18,.02,.02),'#fff3d8',s*.55,.37,2.385,0,s*.35,0]]),[box(1.3,.04,.22),B0,0,.24,2.3],[box(1.5,.2,.14),B0,0,.34,-2.34],[box(1.0,.15,.06),B0,0,.47,2.4],[box(1.5,.17,.03),B0,0,.77,-2.41],...[.43,.47,.51].map(y=>[box(.98,.012,.03),CH,0,y,2.435]),...pair(s=>[[box(.05,.04,1.9),B0,s*.915,.17,0],[box(.02,.018,1.9),CH,s*.79,.915,-.45]])],
 skin:()=>[[box(1.3,.03,.16),'#fff',0,1.0,-2.27,.25]],head:s=>[[box(.36,.014,.03),'#fff',s*.615,.652,2.320,0,s*.6,0],[new T.SphereGeometry(.036,12,8),'#fff',s*.53,.612,2.360],[new T.SphereGeometry(.036,12,8),'#fff',s*.64,.612,2.295]],tail:s=>[[box(.5,.05,.03),'#fff',s*.43,.8,-2.43],[box(.05,.13,.03),'#fff',s*.68,.76,-2.43]]},
{n:'Yak 4x4',c:'Off-road SUV',t:'Big and heavy. Cuts across grass as if it were road.',st:[62,72,70,82,70],P:65,D:0.000335,mu:.98,tr:0.56,bk:0.8,nos:1.1,dirt:.94,snd:.72,wh:.7,AX:[-1.36,1.4],WR:.43,TR:.85,no:-.25,noY:.72,by:1.1,side:[-1.95,.5],pil:-.5,roof:[-2.02,.2],back:-9,sp:6,sw:.07,
 BT:[[-2.25,.84,.5,.95,1.15,.8],[-2.1,.95,.42,.98,1.18,.86],[-1.36,1.01,.37,1.0,1.17,.87],[-.5,.95,.35,.93,1.16,.86],[.4,.95,.35,.93,1.15,.86],[1.0,.98,.35,.97,1.14,.86],[1.4,1.01,.37,1.0,1.12,.86],[1.95,.96,.42,.93,1.06,.83],[2.15,.91,.48,.87,1.0,.79],[2.23,.85,.52,.83,.94,.75]],
 CT:[[-2.2,1.2,.82,.76],[-2.1,1.66,.84,.76],[-1.4,1.8,.85,.77],[-.3,1.82,.85,.77],[.25,1.78,.84,.77],[.6,1.5,.83,.76],[.95,1.12,.8,.75]],
 ex:[[.6,.42,-2.28]],
 trim:()=>[[box(1.75,.16,.16),B0,0,.5,2.24],[box(1.76,.16,.16),B0,0,.5,-2.24],[box(1.0,.2,.05),B0,0,.78,2.23],[cyl(.36,.36,.2,24),B0,0,1.05,-2.33,Math.PI/2],[cyl(.17,.17,.22,20),CH,0,1.05,-2.34,Math.PI/2],[box(1.3,.05,.1),B0,0,1.93,.2],...[-1.7,-1.1,-.5,.1].map(z=>[box(1.44,.03,.05),B0,0,1.9,z]),...pair(s=>[[box(.05,.05,2.1),B0,s*.7,1.88,-.8],[box(.12,.07,1.8),B0,s*.95,.36,0],[box(.07,.34,.07),B0,s*.4,.7,2.31]])],
 skin:()=>[],head:s=>[[cyl(.11,.11,.05,18),'#fff',s*.66,.8,2.23,Math.PI/2],[cyl(.065,.065,.06,14),'#fff',s*.45,1.96,.24,Math.PI/2],[cyl(.065,.065,.06,14),'#fff',s*.16,1.96,.24,Math.PI/2]],tail:s=>[[box(.12,.26,.04),'#fff',s*.72,.9,-2.255]]},
{n:'Comet 68',c:'Drag special',t:'Built to lift its nose. The wheelie king.',st:[80,97,56,90,100],P:100,D:0.000253,mu:.95,tr:0.8,bk:0.86,nos:1.25,dirt:.48,snd:.58,wh:1,AX:[-1.38,1.5],WR:.37,TR:.79,no:-.3,noY:.47,by:.84,side:[-1.12,.02],pil:9,roof:[-.98,-.24],back:-9,sp:5,sw:.09,stripe:1,
 BT:[[-2.3,.78,.42,.76,.9,.68],[-2.15,.9,.32,.79,.93,.75],[-1.38,.96,.22,.79,.93,.77],[-.5,.89,.2,.71,.9,.75],[.4,.88,.2,.69,.89,.74],[1.0,.89,.2,.72,.89,.74],[1.5,.93,.22,.77,.88,.75],[2.0,.88,.25,.7,.84,.72],[2.25,.84,.3,.64,.77,.69],[2.32,.8,.34,.6,.71,.66]],
 CT:[[-2.1,.9,.6,.54],[-1.5,1.12,.7,.57],[-.95,1.27,.75,.6],[-.5,1.3,.76,.61],[-.2,1.24,.76,.61],[.15,1.05,.75,.62],[.5,.86,.72,.64]],
 ex:[[.5,.36,-2.34],[-.5,.36,-2.34]],
 trim:()=>[[box(1.5,.09,.08),CH,0,.42,2.35],[box(1.5,.09,.08),CH,0,.48,-2.33],[box(1.3,.16,.05),B0,0,.6,2.325],[box(.46,.2,.62),CH,0,1.02,1.15],[box(.56,.14,.4),B0,0,1.17,1.15],[box(.5,.1,.04),CH,0,1.18,1.36],...pair(s=>[[cyl(.03,.03,.95,8),CH,s*.32,.2,-2.6,Math.PI/2+.1],[cyl(.08,.08,.05,14),B0,s*.32,.13,-3.05,0,0,Math.PI/2],...[0,1,2].map(k=>[cyl(.03,.03,.34,8),CH,s*.36,1.02,.98+k*.16,0,0,s*-.9])])],
 skin:()=>[],head:s=>[[cyl(.1,.1,.05,20),'#fff',s*.58,.61,2.34,Math.PI/2]],tail:s=>[[cyl(.075,.075,.04,18),'#fff',s*.56,.72,-2.31,Math.PI/2],[cyl(.055,.055,.04,18),'#fff',s*.36,.72,-2.31,Math.PI/2]]}];
if(REAL)KIT.push({n:'Aurora One',c:'Concept hypercar',t:'The flagship. Fast, planted and calm at any speed.',real:1,st:[97,93,95,86,45],P:195,D:0.000251,mu:1.06,tr:0.86,bk:1.05,nos:1.1,dirt:.5,snd:1.120,wh:.42,AX:[-1.314,1.486],WR:.384,TR:.98,no:0,by:.75,side:[-.8,1.020],pil:9,roof:[-.5,.1],back:-1.2,sp:0,sw:0,
 BT:[[-1.94,.95,.35,.7,.95,.7],[-1.3,1.1,.15,.8,1.0,.8],[0,1.1,.12,.75,.92,.8],[1.4,1.1,.12,.7,.85,.75],[2.1,.9,.15,.55,.66,.6],[2.41,.6,.2,.35,.4,.4]],CT:[[-1.7,.95,.7,.6],[-1,1.1,.8,.6],[-.2,1.150,.85,.65],[.6,1.080,.88,.66],[1.7,.8,.8,.6]],ex:[[.24,.34,-1.900],[-.24,.34,-1.900]],trim:()=>[],skin:()=>[],head:()=>[],tail:()=>[]});
const flames=(k,o)=>{const f=[];for(const [x,y,z] of k.ex)for(const [r,l,c] of [[.13,1.9,'#1c57d8'],[.075,1.1,'#9fe6ff']]){const g=new T.ConeGeometry(r,l,12,1,true);g.rotateX(-Math.PI/2);g.translate(0,0,-l/2);f.push([g,c,x,y,0])}o.flame=join(f);
 const zz=k.ex[0][2]-.05;o.fz=zz};
const build=k=>{const {BT,CT,AX,WR}=k,z0=BT[0][0],z1=BT[BT.length-1][0],o={};if(k.real){flames(k,o);return o}
 o.body=loft(seq(z0,z1,100),z=>{let [,w,b,s,t,tw]=spl(BT,z),a=0;for(const c of AX){const q=(WR+.068)**2-(z-c)**2;if(q>0)a=Math.max(a,WR+Math.sqrt(q))}const e=Math.max(b,a);s=Math.max(s,e+.055);
  return [[0,b],[w*.6,b],[w*.605,e],[w*.965,e],[w,e+.035],[w*1.004,mix(e,s,.6)],[w*.965,s],[w*.86,mix(s,t,.62)],[tw,t],[tw*.42,t+.018],[tw*.12,t+.023],[0,t+.024]]},(j,z)=>j<3?1:k.stripe&&j===9&&z>z0+.1?2:0);
 {const zs=seq(k.side[1]+.3,z1,34);o.hood=loft(zs,z=>{const [,w,b,s,t,tw]=spl(BT,z);return [[w*.965,s-.12],[w*.965,s],[w*.86,mix(s,t,.62)],[tw,t],[tw*.42,t+.018],[0,t+.024]]},()=>0);o.hood.clearGroups()}
 o.cab=loft(seq(CT[0][0],CT[CT.length-1][0],60),z=>{const [,r,bw,rw]=spl(CT,z);return [[bw,k.by],[rw+.045,Math.max(k.by+.01,r-.075)],[rw-.02,r],[rw*.5,r+.018],[0,r+.022]]},(j,z)=>j==0?(z>k.side[0]&&z<k.side[1]&&!(z>k.pil-.05&&z<k.pil+.04)?1:0):j==1?0:(z>k.roof[0]&&z<k.roof[1])||z<k.back?0:1);
 const mz=k.side[1],mw=spl(BT,mz)[1];
 o.trim=join([...k.trim(),...pair(s=>[[box(.1,.07,1.5),B0,s*(spl(BT,0)[1]-.03),spl(BT,0)[2]+.03,0],[new T.SphereGeometry(.12,10,6),B0,s*(mw+.05),k.by+.15,mz,0,0,0,1,.62,.6],[box(.16,.03,.05),B0,s*(mw-.08),k.by+.12,mz]]),...(k.ev?[]:k.ex.map(e=>[cyl(.055,.055,.12,14),CH,...e,Math.PI/2]))]);
 o.detail=detail(k);o.cabin=cabin(k);o.skin=join([...k.skin(),[box(.01,.01,.01),'#fff',0,.4,0]]);o.head=join(pair(k.head));o.tail=join(pair(k.tail));
 const p=[[new T.TorusGeometry(WR-.083,.09,10,28),'#141516',0,0,0,0,Math.PI/2,0,1,1,1.5],[cyl(WR-.095,WR-.095,.2,24),'#101112',0,0,0,0,0,Math.PI/2],[cyl(.17,.17,.215,20),'#6d6f70',0,0,0,0,0,Math.PI/2]],rc=k.rim||'#c9cdd0',R1=WR-.11;
 for(const s of [1,-1]){p.push([new T.TorusGeometry(R1,.018,8,28),rc,s*.115,0,0,0,Math.PI/2,0],[cyl(.05,.05,.04,12),rc,s*.12,0,0,0,0,Math.PI/2]);if(!k.sp)p.push([cyl(R1-.03,R1-.03,.02,28),'#8f979c',s*.112,0,0,0,0,Math.PI/2],[cyl(.11,.11,.03,6),'#22282b',s*.115,0,0,0,0,Math.PI/2]);for(let i=0;i<k.sp;i++){const a=i*2*Math.PI/k.sp;p.push([box(.022,R1-.03,k.sw+.004),rc,s*.12,Math.cos(a)*(R1/2+.015),Math.sin(a)*(R1/2+.015),a,0,0])}}
 o.wheel=join(p);
 flames(k,o);return o};
const tBlob=new T.CanvasTexture(cv(128,256,g=>{const d=g.createImageData(128,256);for(let y=0;y<256;y++)for(let x=0;x<128;x++){const a=Math.abs(x-63.5)/63.5/.69,b=Math.abs(y-127.5)/127.5/.835,ox=Math.max(0,a-.8)*.69,oy=Math.max(0,b-.9)*1.2,q=Math.hypot(ox,oy)/.36,e=Math.max(0,1-q);d.data[(y*128+x)*4+3]=255*e*e*(3-2*e)*(.86+.14*Math.min(1,a*1.2))}g.putImageData(d,0,0)}));
const mBlack=mat({color:0x0b0c0d,roughness:.7}),mTrim=mat({vertexColors:true,roughness:.55}),mGlass=mat({color:0x0a1013,roughness:.04,metalness:.3,envMapIntensity:1.300,transparent:true,opacity:.58}),mIn=mat({vertexColors:true,roughness:.85,envMapIntensity:.5}),mPlate=mat({vertexColors:true,roughness:.5,metalness:.15}),mRim=mat({vertexColors:true,roughness:.45,metalness:.15}),mBlob=new T.MeshBasicMaterial({map:tBlob,color:0x000000,transparent:true,opacity:.88,depthWrite:false,polygonOffset:true,polygonOffsetFactor:-3,polygonOffsetUnits:-3});mBlob.onBeforeCompile=q=>bendV(q);
const mFlame=new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.85,blending:T.AdditiveBlending,depthWrite:false,fog:false}),mStripe=mat({color:0xf3f1ea,roughness:.4});
const paintMat=(col,map)=>{const m=new T.MeshPhysicalMaterial({color:col,map:map||null,roughness:.4,metalness:.38,clearcoat:1,clearcoatRoughness:.035,envMapIntensity:1.150});const sU=m.userData.stk={stk:{value:null},sOn:{value:0},sA:{value:new T.Color('#fff')},sB:{value:new T.Color('#ff6a13')}};m.customProgramCacheKey=()=>'pc'+(map?1:0);m.onBeforeCompile=q=>{bendV(q);Object.assign(q.uniforms,sU);q.vertexShader='varying vec3 vOb;varying vec3 vOn;\n'+q.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvOb=position;vOn=normal;');q.fragmentShader='varying vec3 vOb;varying vec3 vOn;uniform sampler2D stk;uniform float sOn;uniform vec3 sA,sB;float pk=1.;\nvec3 fk(vec3 p){return fract(sin(vec3(dot(p,vec3(127.1,311.7,74.7)),dot(p,vec3(269.5,183.3,246.1)),dot(p,vec3(113.5,271.9,124.6))))*43758.5453);}\n'+q.fragmentShader.replace('#include <map_fragment>',(map?'{vec4 t=texture2D(map,vMapUv);pk=clamp((t.a-.5)*2.,0.,1.);diffuseColor.rgb=mix(t.rgb,diffuseColor.rgb*t.g*1.18,pk);}':'')+'if(sOn>.5){float up=step(abs(vOn.x),max(.62,abs(vOn.z)*.9))*step(.35,vOn.y),sd=step(.5,abs(vOn.x));vec2 su=up>.5?vec2(.5+vOb.z*.1953,1.-(680.+vOb.x*290.)/1024.):vec2(.5+vOb.z*sign(vOb.x)*.1953*sign(vOb.x),1.-(330.-vOb.y*205.)/1024.);if(up+sd>.5){vec4 s=texture2D(stk,su);vec3 c=s.r>.5&&s.b>.5?sA:s.g>.5&&s.b>.5&&s.r<.5?sB:s.rgb;diffuseColor.rgb=mix(diffuseColor.rgb,c,s.a*pk);}}').replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(.55,roughnessFactor,pk);').replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nmetalnessFactor*=pk;').replace('#include <lights_physical_fragment>','#include <lights_physical_fragment>\nmaterial.clearcoat*=mix(.15,1.,pk);').replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n{vec3 fr=fk(floor(vOb*520.));float fd=smoothstep(9.,2.500,vViewPosition.z);normal=normalize(normal+(fr-.5)*.2*fd*step(.35,fr.y));}')};return m};
const rM={};
const bdgT={},bdgRay=new T.Raycaster(),bdgP={},badge=(m,name)=>{if(!bdgT[name]){const t=(w,h,f)=>{const x=new T.CanvasTexture(cv(w,h,f));x.colorSpace=T.SRGBColorSpace;x.anisotropy=8;return mat({map:x,transparent:true,roughness:.22,metalness:.55,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4})};bdgT[name]=t(512,80,g=>{g.font='italic 800 58px Saira,sans-serif';g.textAlign='center';g.textBaseline='middle';g.letterSpacing='6px';g.lineWidth=7;g.strokeStyle='#15191c';g.strokeText(name.toUpperCase(),256,42);const q=g.createLinearGradient(0,14,0,68);q.addColorStop(0,'#fff');q.addColorStop(.5,'#aeb8bf');q.addColorStop(.52,'#f4f7f9');q.addColorStop(1,'#c3ccd2');g.fillStyle=q;g.fillText(name.toUpperCase(),256,42)});bdgT.ring??=t(128,128,g=>{g.fillStyle='#10161a';g.beginPath();g.arc(64,64,58,0,7);g.fill();g.strokeStyle='#e6ecef';g.lineWidth=9;g.beginPath();g.arc(64,64,54,0,7);g.stroke();g.lineCap='round';g.lineWidth=12;g.beginPath();g.moveTo(40,84);g.lineTo(88,44);g.stroke()})}
 m.g.updateMatrixWorld(true);const o=new T.Vector3(),d=new T.Vector3(),n=new T.Vector3(),put=(s,par,ma,w,h,y0,y1)=>{const ck=name+s,hit=bdgP[ck];if(hit!==undefined){if(hit){const q=new T.Mesh(hit.geometry,ma);q.position.copy(hit.position);q.rotation.copy(hit.rotation);q.userData.badge=1;par.add(q)}return}bdgP[ck]=null;let best=null;for(let y=y0;y>=y1;y-=.03){const c=[0,w*.42,-w*.42].map(x=>{o.set(x,y,s*6);d.set(0,0,-s);bdgRay.set(m.g.localToWorld(o),d);const k=bdgRay.intersectObjects(m.ext.slice(0,4).filter(Boolean),false)[0];return k&&{p:m.g.worldToLocal(k.point.clone()),n:Math.abs(n.copy(k.face.normal).normalize().z),ny:k.face.normal.y}});if(c.some(k=>!k))continue;const sp=Math.max(...c.map(k=>k.p.z))-Math.min(...c.map(k=>k.p.z)),sc=c[0].n-sp*5;if(!best||sc>best.sc+.03)best={sc,c}}if(!best||best.sc<.2)return;const c=best.c[0],z=s>0?Math.max(...best.c.map(k=>k.p.z)):Math.min(...best.c.map(k=>k.p.z)),q=new T.Mesh(new T.PlaneGeometry(w,h),ma);q.position.set(0,c.p.y,z+s*.012);q.rotation.set(0,s>0?0:Math.PI,0);q.rotation.x=(s>0?-1:1)*Math.min(.6,Math.acos(Math.min(1,c.n)))*(Math.sign(c.ny)||1);if(s<0)q.rotation.order='YXZ';q.userData.badge=1;par.add(q);bdgP[ck]=q};
 if(name!=='Yak 4x4')put(-1,m.ext[5],bdgT[name],.62,.097,name==='Bison V8'?.66:1.02,.5);put(1,m.ext[4],bdgT.ring,.13,.13,.86,.45);return m};
const makeReal=(ki,col,no,lo)=>{const k=KIT[ki],o=REAL.kit(lo?'lo':'hi'),g=new T.Group(),b=new T.Group();g.rotation.order='YXZ';if(!rM.black){Object.assign(rM,{black:mat({color:0x0c0d0f,roughness:.62,side:T.DoubleSide}),inner:mat({color:0x17191c,roughness:.82,side:T.DoubleSide,envMapIntensity:.7}),metal:mat({color:0xb9bfc3,roughness:.16,metalness:.95,side:T.DoubleSide}),cal:mat({color:0xb81410,roughness:.35}),glass:bendy(new T.MeshPhysicalMaterial({color:0x0b1114,roughness:.03,metalness:.1,transparent:true,opacity:.46,envMapIntensity:1.500,side:T.DoubleSide})),wheel:mat({vertexColors:true,roughness:.34,metalness:.42,side:T.DoubleSide}),carbon:mat({color:0x15181b,roughness:.3,metalness:.35,side:T.DoubleSide}),seat:mat({color:0x8d1410,roughness:.55,side:T.DoubleSide})})}
 const paint=paintMat(col);paint.side=T.DoubleSide;const M=(ge,m,sh=1)=>{const q=new T.Mesh(ge,m);q.castShadow=!!sh;b.add(q);return q};
 M(o.paint1,paint);const cab=M(o.glass,rM.glass,0);cab.renderOrder=2;M(o.black,rM.black);M(o.paint2,rM.carbon);M(o.head,mat({color:0xe8eef2,roughness:.1,emissive:0xf2f6ff,emissiveIntensity:.9}),0);const tail=mat({color:0x5a0906,roughness:.2,emissive:0xff1606,emissiveIntensity:.6});M(o.tail,tail,0);M(o.metal,rM.metal);M(o.inner,rM.inner);M(o.trimc,rM.seat);M(o.pilot,mIn).userData.pilot=1;
 const hood=new T.Mesh(o.hood,paint);hood.visible=false;b.add(hood);const fl=new T.Mesh(k.g.flame,mFlame);fl.position.z=k.g.fz;fl.visible=false;fl.renderOrder=4;b.add(fl);
 const wh=[];for(const z of k.AX)for(const s of [1,-1]){const h=new T.Group(),w=new T.Mesh(s>0?o.wL:o.wR,rM.wheel);w.castShadow=true;h.position.set(s*k.TR,k.WR+.012,z);h.add(w,new T.Mesh(s>0?o.cL:o.cR,rM.cal));g.add(h);wh.push([h,w,z>0])}
 const bl=new T.Mesh(new T.PlaneGeometry(3.1,5.500),mBlob);bl.rotation.x=-Math.PI/2;bl.position.set(0,.05,.2);bl.renderOrder=1;g.add(bl);g.add(b);const ext=b.children.filter(q=>q!==hood&&q!==fl);scene.add(g);return {ext,hood,k,fl,g,b,cab,wh,tail,paint,roll:0,pit:0,rv:0,pv:0,spin:0}};
const makeCar=(ki,col,no,lo)=>dress(KIT[ki].pc!=null?makePC(ki,col,no,lo):makeCar0(ki,col,no,lo),ki,no===7);
const makeCar0=(ki,col,no,lo)=>{const k=KIT[ki],q0=k.g||(k.g=build(k)),g=new T.Group(),b=new T.Group();g.rotation.order='YXZ';if(k.real)return makeReal(ki,col,no,lo);const paint=paintMat(col);
 const M=(ge,m)=>{const o=new T.Mesh(ge,m);o.castShadow=true;b.add(o);return o};M(q0.body,[paint,mBlack,mStripe]);const cab=M(q0.cab,[paint,mGlass]);M(q0.trim,mTrim);M(q0.skin,paint);
 M(q0.head,mat({color:0xdfe8ee,roughness:.1,emissive:0xfff3da,emissiveIntensity:.9}));const tail=mat({color:0x5a0906,roughness:.3,emissive:0xff1606,emissiveIntensity:.6});M(q0.tail,tail);const fl=new T.Mesh(q0.flame,mFlame);fl.position.z=q0.fz;fl.visible=false;fl.renderOrder=4;b.add(fl);
 const dt=tex(cv(128,128,(q)=>{q.fillStyle='#fff';q.beginPath();q.arc(64,64,60,0,7);q.fill();q.fillStyle='#111';q.font='800 82px Saira,sans-serif';q.textAlign='center';q.textBaseline='middle';q.fillText(bn(no),64,72)})),dm=mat({map:dt,transparent:true,roughness:.4,polygonOffset:true,polygonOffsetFactor:-2});
 for(const s of [1,-1]){const o=new T.Mesh(new T.CircleGeometry(.215,24),dm);o.position.set(s*(spl(k.BT,k.no)[1]*1.004+.012),k.noY||.44,k.no);o.rotation.y=s*Math.PI/2;b.add(o)}
 const wh=[];for(const z of k.AX)for(const s of [1,-1]){const h=new T.Group(),w=new T.Mesh(q0.wheel,mRim);w.castShadow=true;h.position.set(s*k.TR,k.WR+.012,z);h.add(w);g.add(h);wh.push([h,w,z>0])}
 const bl=new T.Mesh(new T.PlaneGeometry(2.9,5.7),mBlob);bl.rotation.x=-Math.PI/2;bl.position.y=.05;bl.renderOrder=1;g.add(bl);g.add(b);M(q0.detail,mPlate);{const o=M(q0.cabin,mIn);o.castShadow=false}cab.renderOrder=2;const hood=new T.Mesh(q0.hood,paint);hood.visible=false;b.add(hood);const ext=b.children.filter(o=>o!==hood&&o!==fl);scene.add(g);return {ext,hood,k,fl,g,b,cab,wh,tail,paint,roll:0,pit:0,rv:0,pv:0,spin:0}};

/* ---------- the player's cars: detailed bodies, own engines and gearboxes, badges and plates ----------
   Models: "Generic Sport Coupe Car" and "Generic Sedan Car" by Marcio Meireles, "Fictional supercar - V12 Goblin" by ollitei,
   "Generic passenger car pack" by Comrade1280, all CC BY 4.0, changed for this game. */
const KIT0=KIT.map(k=>({...k})),M_=(...z)=>[1,-1].flatMap(z[0]);
if(window.PCAR)KIT.push({...KIT0[5],n:'Varuna S6',c:'Sport sedan',t:'Four doors and a hard-edged six. Quick, planted and practical.',st:[92,88,90,80,48],P:124,D:.00023,mu:1.0,tr:.78,bk:1.03,nos:1.05,snd:.96,wh:.5,ex:[[.5,.3,-2.3],[-.5,.3,-2.3]]});
// engine and gearbox: redline, idle, number of gears, shift time (s), torque shape (0 = pulls evenly, 1 = needs revs), top gear reaches redline at this share of top speed
const ENG={'Kestrel GT':[7800,850,6,.12,.55,1.05,'v8',1.04],'Zephyr X':[9000,1000,7,.05,.65,1.03,'v12',1.06],'Ridge RS':[7200,900,6,.16,.5,1.06,'i6',1.12],'Bison V8':[6200,700,6,.2,.25,1.12,'v8',.8],'Ion E':[16000,0,1,0,0,1.04,'ev',1],'Monarch S':[6500,700,8,.1,.35,1.16,'i6',.86],'Yak 4x4':[5500,700,5,.26,.2,1.1,'i6',.72],'Comet 68':[6000,800,4,.3,.2,1.06,'v8',.7],'Aurora One':[8600,950,8,.05,.6,1.04,'v12',1],'Varuna S6':[7000,800,6,.09,.45,1.07,'i6',1]};
const gearing=k=>{const E=ENG[k.n]||ENG['Kestrel GT'],[red,idle,ng,sft,tq,ov,fam,pit]=E,vm=Math.cbrt(k.P/k.D)*ov,v1=Math.min(ng<5?20:ng<6?14.5:17,vm*.3),GR=[0];if(ng===1)GR.push(vm);else for(let i=0;i<ng;i++){const t=i/(ng-1);GR.push(v1*Math.pow(vm/v1,Math.pow(t,.86)))}Object.assign(k,{red,idle,ng,sft,tq,fam,pit,GR})};
KIT.forEach(gearing);KIT0.forEach(gearing);
// share of peak power at these revs; 1 near the power peak
const torq=(k,x)=>{if(k.ev)return x>.75?1-.15*(x-.75)/.25:1;const pk=.9,d=clamp((pk-x)/pk,0,1);return 1.04-k.tq*d*d*1.1-.08*d-(x>.97?.12:0)};
const revs=c=>clamp(Math.abs(c.v)/c.k.GR[Math.min(c.gear,c.k.GR.length-1)],c.k.idle/c.k.red,1.02);
/* which body each car wears. AX/WR/TR: axles, wheel radius, half track; zW: foot of the windscreen; wt: wheel design */
const PC={
0:{m:'coupe',AX:[-1.433,1.406],WR:.366,TR:.806,zW:.78,seat:[.36,.36,-.16],wt:'y',ww:.36,glass:.42},
1:{m:'goblin',AX:[-1.312,1.331],WR:.368,TR:.803,TRr:.905,zW:.86,seat:[.33,.24,-.05],wt:'s',rim:0x4a4d52,ww:.36,glass:.62,fit:0},
2:{m:'hatch',AX:[-1.262,1.262],WR:.325,TR:.735,zW:.9,seat:[.36,.42,-.1],wt:'s',ww:.34,rim:0xf1efe6,glass:.6,fit:[.86,.98,.94,-.02,-.02]},
3:{m:'muscle',AX:[-1.327,1.327],WR:.34,TR:.755,zW:.62,seat:[.36,.36,-.36],wt:'y',ww:.38,rim:0x8d9296,glass:.6,fit:[.88,.94,.92,-.02,-.3]},
4:{m:'sedan',AX:[-1.321,1.551],WR:.352,TR:.806,zW:.98,seat:[.36,.4,-.02],wt:'aero',ww:.34,glass:.6,ev:1},
5:{m:'saloon',AX:[-1.399,1.399],WR:.34,TR:.755,zW:.92,seat:[.36,.42,-.1],wt:'s',ww:.32,glass:.55,fit:[.93,.98,.96,-.02,-.06]},
6:{m:'offroad',AX:[-1.3,1.3],WR:.43,TR:.84,zW:.42,seat:[.38,.68,-.42],wt:'mud',ww:.36,glass:.55,fit:[.9,1.1,.8,.12,-.5]},
7:{m:'pickup',AX:[-1.597,1.597],WR:.345,WRr:.42,TR:.76,TRr:.80,zW:1.12,seat:[.38,.62,.2],wt:'y',ww:.24,wwr:.5,rim:0xe8eaec,glass:.55,fit:[.95,1.08,.86,.1,.14]},
9:{m:'sedan',AX:[-1.321,1.551],WR:.358,TR:.812,zW:.98,seat:[.36,.4,-.02],wt:'y',ww:.35,rim:0x6d7276,glass:.45,low:.03}};
const PCM=(()=>{const D=window.PCAR;if(!D)return null;const memo={},un=(b,A2)=>{const s=atob(b),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return new A2(u.buffer)};
 const geo=(o,mir,f)=>{const p=Float32Array.from(un(o.p,Int16Array),v=>v*1e-4),n=Float32Array.from(un(o.n,Int8Array),v=>v/127),i=Array.from(o.v<65536?un(o.i,Uint16Array):un(o.i,Uint32Array)),g=new T.BufferGeometry();if(mir){for(let k=0;k<p.length;k+=3){p[k]*=-1;n[k]*=-1}for(let k=0;k<i.length;k+=3){const a=i[k];i[k]=i[k+1];i[k+1]=a}}if(f)f(p,n);
  g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('normal',new T.BufferAttribute(n,3));if(o.u)g.setAttribute('uv',new T.BufferAttribute(Float32Array.from(un(o.u,Uint16Array),v=>v/65535),2));if(o.c)g.setAttribute('color',new T.BufferAttribute(Float32Array.from(un(o.c,Uint8Array),v=>(v/255)**2.2),3));g.setIndex(i);return g};
 const tx={},texOf=(b,n)=>{if(tx[n])return tx[n];const t=new T.TextureLoader().load('data:image/webp;base64,'+b);t.flipY=false;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;t.colorSpace=T.SRGBColorSpace;return tx[n]=t};
 const kit=(ki,l)=>{const c=PC[ki],id=ki+l;if(memo[id])return memo[id];const S2=D[c.m][l],o={map:texOf(D[c.m].map,c.m)};const wr=SHAPE[ki];for(const r in S2)o[r]=geo(S2[r],0,wr);
  if(!S2.inner&&c.fit){const [sx,sy,sz,dy,dz]=c.fit;o.inner=geo(D.sedan[l].inner,0,p=>{for(let k=0;k<p.length;k+=3){p[k]*=sx;p[k+1]=p[k+1]*sy+dy;p[k+2]=p[k+2]*sz+dz}})}
  // the part of the bonnet that the driver sees
  {const q=o.paint.attributes.position,a=o.paint.index.array,i=[];for(let k=0;k<a.length;k+=3){if(Math.min(q.getZ(a[k]),q.getZ(a[k+1]),q.getZ(a[k+2]))>c.zW+.1&&Math.min(q.getY(a[k]),q.getY(a[k+1]),q.getY(a[k+2]))>.5)i.push(a[k],a[k+1],a[k+2])}const h=new T.BufferGeometry();for(const n in o.paint.attributes)h.setAttribute(n,o.paint.attributes[n]);h.setIndex(i);o.hood=h;let y=.8;for(const v of i)if(q.getZ(v)>c.zW+.2)y=Math.max(y,q.getY(v));KIT[ki].bc=[Math.min(y,1.4)+.2,c.zW+.15]}
  o.wheels=wheelOf(c,l);const [sx,sy,sz]=c.seat;o.pilot=join([[new T.SphereGeometry(.112,18,12),'#e9ecee',-sx,sy+.56,sz-.02,0,0,0,.95,1,1.08],[new T.SphereGeometry(.115,18,8,0,6.3,1.15,.62),'#0b0d10',-sx,sy+.56,sz-.008,.1,0,0,.95,1,1.07],[box(.38,.42,.2),'#22384e',-sx,sy+.2,sz-.12,-.2],[cyl(.045,.04,.36,10),'#22384e',-sx+.18,sy+.2,sz+.12,1.2,0,-.25],[cyl(.045,.04,.36,10),'#22384e',-sx-.18,sy+.2,sz+.12,1.2,0,.25]]);
  if(EXTRA[ki]){const e=EXTRA[ki](o);if(e.k.length)o.ex=join(e.k);for(const g of [o.ex,e.p&&join(e.p)])if(g){const q=g.attributes.position;for(let v=0;v<q.count;v++)if(q.getZ(v)>c.zW+.1&&q.getY(v)<1.5)KIT[ki].bc[0]=Math.max(KIT[ki].bc[0],q.getY(v)+.12)}if(e.p)o.exP=join(e.p)}
  {const g=o.paint;g.computeBoundingBox();o.bb=g.boundingBox}return memo[id]=o};
 const wheelOf=(c,l)=>{const mk=(w,r)=>{const col=c.rim?new T.Color(c.rim):null;if(c.wt==='aero'||c.wt==='mud')return [1,-1].map(s=>[OWNW[c.wt](r,w,s),null]);const Q=D.wheels[c.wt][l],f=(p,n)=>{for(let k=0;k<p.length;k+=3){p[k]*=w;p[k+1]*=r;p[k+2]*=r}};return [0,1].map(m=>{const g=geo(Q.wheel,m,f);if(col){const a=g.attributes.color;for(let i=0;i<a.count;i++)if(a.getX(i)>.05&&a.getX(i)<a.getZ(i)*1.6)a.setXYZ(i,a.getX(i)*col.r*1.5,a.getY(i)*col.g*1.5,a.getZ(i)*col.b*1.5)}return [g,geo(Q.cal,m,f)]})};return {f:mk(c.ww,c.WR),r:mk(c.wwr||c.ww,c.WRr||c.WR)}};
 return {kit,D,texOf}})();
// wheels of our own: a covered aero wheel and a steel off-road wheel on a chunky tyre
const OWNW={aero:(r,w,s)=>{const L=[[new T.TorusGeometry(r-.05,.052,12,40),'#151617',0,0,0,0,Math.PI/2,0,1,1,w*2.4],[cyl(r-.07,r-.07,w*.5,40),'#1c1f22',0,0,0,0,0,Math.PI/2],[cyl(r-.1,r-.1,.012,40),'#a7aeb3',s*w*.27,0,0,0,0,Math.PI/2],[cyl(.045,.045,.02,20),'#e8ecee',s*w*.28,0,0,0,0,Math.PI/2]];for(let i=0;i<5;i++){const a=i*Math.PI*.4;L.push([box(.014,r*.5,.05),'#101214',s*w*.276,Math.cos(a)*r*.38,Math.sin(a)*r*.38,a+.35,0,0])}return join(L)},
 mud:(r,w,s)=>{const L=[[new T.TorusGeometry(r-.075,.078,10,36),'#161616',0,0,0,0,Math.PI/2,0,1,1,w*1.7],[cyl(r-.14,r-.14,w*.5,28),'#0e0f10',0,0,0,0,0,Math.PI/2],[new T.TorusGeometry(r-.165,.016,8,32),'#c8cdd0',s*w*.3,0,0,0,Math.PI/2,0],[cyl(.07,.08,.05,16),'#c8cdd0',s*w*.24,0,0,0,0,Math.PI/2]];for(let i=0;i<26;i++){const a=i/26*Math.PI*2;for(const q of [1,-1])L.push([box(w*.36,.03,.05),'#1a1a1a',q*w*.24,Math.cos(a+q*.06)*(r-.006),Math.sin(a+q*.06)*(r-.006),a,0,0])}for(let i=0;i<8;i++){const a=i*Math.PI/4;L.push([box(.018,r-.2,.055),'#b4babd',s*w*.22,Math.cos(a)*(r*.33),Math.sin(a)*(r*.33),a,0,0])}return join(L)}};
const sm01=(a,b,x)=>{x=clamp((x-a)/(b-a),0,1);return x*x*(3-2*x)};
// body changes made in the game: the electric car gets a fastback tail, the sport sedan sits lower with a raised tail
const SHAPE={4:p=>{for(let k=0;k<p.length;k+=3){const z=p[k+2],y=p[k+1];if(y>.8&&z<-1.05)p[k+1]=y+(.12*sm01(-1.05,-1.75,z)*(1-sm01(-1.75,-2.5,z)*.45))*clamp((1.42-y)/.4,0,1)}},
 9:p=>{for(let k=0;k<p.length;k+=3){const y=p[k+1];if(y>.9)p[k+1]=.9+(y-.9)*.9;p[k+1]-=.025}}};
// strips that follow the shape of the nose: x half-width, y centre, height, colour; laid just in front of the bodywork
const strap=(o,L)=>{const ms=['paint','black','metal','head'].filter(n=>o[n]).map(n=>new T.Mesh(o[n],new T.MeshBasicMaterial({side:T.DoubleSide}))),ray=new T.Raycaster(),A=new T.Vector3(),D=new T.Vector3(0,0,-1),out=[];
 for(const [hw,y,h,col,off=.012,sl=0] of L){const n=14,P=[],I=[];for(let i=0;i<=n;i++){const x=(i/n*2-1)*hw;let z=-9;for(const q of [-.5,-.2,.2,.5]){ray.set(A.set(x,y+q*h,6),D);const t=ray.intersectObjects(ms,false)[0];if(t)z=Math.max(z,t.point.z)}if(z<-8)z=P.length?P[P.length-1]:2.2;const k=1-Math.abs(i/n*2-1)*sl;P.push(x,y-h/2*k,z+off,x,y+h/2*k,z+off);if(i<n){const a=i*2;I.push(a,a+2,a+1,a+1,a+2,a+3)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(new Float32Array(P.length/3*2),2));g.setIndex(I);g.computeVertexNormals();out.push([g,col,0,0,0])}return out};
const EXTRA={
 2:()=>({k:[],p:[[box(.34,.06,.4),'#fff',0,1.435,.1,-.04]]}),
 3:()=>({k:[[box(.4,.045,.02),B0,0,1.0,1.62],...M_(s=>[[box(.2,.012,.32),B0,s*.42,.955,1.3,.06]])],p:[[box(.52,.07,.66),'#fff',0,.965,1.3,.05]]}),
 4:o=>({k:strap(o,[[.6,.735,.016,'#f4fbff',.02]]),p:strap(o,[[.62,.665,.15,'#fff',.012,.35]])}),
 6:o=>({k:[...strap(o,[[.48,.92,.19,'#121416',.012],[.45,.86,.026,'#8f979c',.03],[.45,.92,.026,'#8f979c',.03],[.45,.98,.026,'#8f979c',.03]]),[box(1.12,.075,.07),B0,0,1.795,.32],...[-4,-3,-2,-1,0,1,2,3,4].map(i=>[box(.095,.05,.02),'#fff6dd',i*.118,1.795,.362])]}),
 7:()=>({k:[[box(.4,.16,.5),CH,0,1.17,1.5],[box(.46,.11,.4),'#17191b',0,1.29,1.5],...[-.13,0,.13].map(x=>[cyl(.042,.042,.05,14),'#b3201a',x,1.31,1.71,Math.PI/2]),...M_(s=>[[cyl(.02,.02,.62,8),'#7d8488',s*.34,.27,-2.72,Math.PI/2+.1],[cyl(.06,.06,.045,16),B0,s*.34,.19,-3.03,0,0,Math.PI/2]])]}),
 9:o=>({k:strap(o,[[.5,.665,.2,'#0b0d0e',.012,.3],[.44,.72,.014,'#c3cacd',.03],[.47,.665,.014,'#c3cacd',.03],[.44,.61,.014,'#c3cacd',.03]]).concat([-.3,-.1,.1,.3].map(x=>[box(.018,.13,.16),'#17191b',x,.25,-2.34]))})};
// new measurements for the cars that wear a new body
if(PCM)for(const i in PC){const k=KIT[i],c=PC[i];if(!k)continue;const l=PCM.D[c.m].box;k.pc=+i;delete k.g;Object.assign(k,{AX:c.AX,WR:c.WR,TR:c.TR,side:[-1.2,c.zW],pil:9,by:.85,BT:[[l[2][0],l[0][1]*.93,.2,.6,.9,.7],[l[2][1],l[0][1]*.93,.2,.6,.9,.7]],CT:[[l[2][0],l[1][1]-(c.low?.08:0),.8,.6],[l[2][1],l[1][1]-(c.low?.08:0),.8,.6]]});
 k.ex={0:[[.62,.3,-2.2],[-.62,.3,-2.2]],1:[[.13,.46,-2.16],[-.13,.46,-2.16]],2:[[.5,.3,-2.06]],3:[[.5,.28,-2.3],[-.5,.28,-2.3]],5:[[.5,.28,-2.28],[-.5,.28,-2.28]],6:[[.6,.42,-2.1]],7:[[.62,.36,-2.4],[-.62,.36,-2.4]]}[i]||[[.5,.3,-2.38],[-.5,.3,-2.38]]}
if(PCM){Object.assign(KIT[7],{c:'Drag truck',t:'A V8 pickup built to lift its nose. The wheelie king.'});KIT[3].c='Muscle car'}
const CRED={coupe:'"Generic Sport Coup\u00e9 Car" by M\u00e1rcio Meireles',sedan:'"Generic Sedan Car" by M\u00e1rcio Meireles',goblin:'"Fictional supercar - V12 Goblin" by ollitei'};
const credit=k=>k.pc!=null?k.n+' is based on '+(CRED[PC[k.pc].m]||'"Generic passenger car pack" by Comrade1280')+', CC BY 4.0, changed':'Aurora One is based on "Car Concept" by Eric Chadwick, Darmstadt Graphics Group, CC BY 4.0, changed';
const pM={};
const makePC=(ki,col,no,lo)=>{const k=KIT[ki],c=PC[ki],o=PCM.kit(ki,lo?'lo':'hi'),g=new T.Group(),b=new T.Group();g.rotation.order='YXZ';
 if(!pM.black){Object.assign(pM,{black:mat({color:0x0b0c0e,roughness:.6,side:T.DoubleSide}),metal:mat({vertexColors:true,roughness:.25,metalness:.7,side:T.DoubleSide}),red:mat({color:0x6a0906,roughness:.12,metalness:.1,envMapIntensity:1.4,side:T.DoubleSide}),inner:mat({vertexColors:true,roughness:.8,side:T.DoubleSide,envMapIntensity:.6}),wheel:mat({vertexColors:true,roughness:.36,metalness:.45,side:T.DoubleSide}),cal:mat({color:0xc02015,roughness:.35}),ex:mat({vertexColors:true,roughness:.42,metalness:.35,side:T.DoubleSide}),glass:{}})}
 const gl=pM.glass[c.glass]??=bendy(new T.MeshPhysicalMaterial({color:0x080c0f,roughness:.04,metalness:.1,transparent:true,opacity:c.glass,envMapIntensity:1.4,side:T.DoubleSide}));
 if(!k.g){k.g={};flames(k,k.g)}
 const paint=paintMat(col,o.map);paint.side=T.DoubleSide;const E=new T.BufferGeometry();E.setAttribute('position',new T.Float32BufferAttribute([],3));const M=(ge,m,sh=1)=>{const q=new T.Mesh(ge||E,m);if(!ge)q.frustumCulled=false;q.castShadow=!!sh&&!!ge;b.add(q);return q};
 const body=M(o.paint,paint);body.userData.keep=1;const cab=M(o.glass,gl,0);cab.renderOrder=2;M(o.black,pM.black);M(o.ex,pM.ex);
 const head=o.lensF?M(o.lensF,mat({map:PCM.texOf(PCM.D.optics,'optics'),roughness:.08,emissive:0x9a9a9a,emissiveMap:PCM.texOf(PCM.D.optics,'optics'),emissiveIntensity:.9}),0):M(o.head,mat({color:0xe8eef2,roughness:.1,emissive:0xf2f6ff,emissiveIntensity:.9,side:T.DoubleSide}),0);
 const tail=o.lensR?mat({map:PCM.texOf(PCM.D.optics,'optics'),roughness:.1,emissive:0x5a2a26,emissiveMap:PCM.texOf(PCM.D.optics,'optics'),emissiveIntensity:.6}):mat({color:0x5a0906,roughness:.2,emissive:0xff1606,emissiveIntensity:.6,side:T.DoubleSide});M(o.lensR||o.tail,tail,0);
 M(o.metal,pM.metal,0);M(o.inner,pM.inner,0);M(o.red,pM.red,0);const pl=M(o.pilot,mIn,0);pl.userData.pilot=1;if(o.exP)M(o.exP,paintMat2(paint));
 const hood=new T.Mesh(o.hood,paint);hood.visible=false;b.add(hood);const fl=new T.Mesh(k.g.flame,mFlame);fl.position.z=k.g.fz;fl.visible=false;fl.renderOrder=4;b.add(fl);
 const wh=[];for(const z of k.AX)for(const s of [1,-1]){const h=new T.Group(),fr=z>0,W2=o.wheels[fr?'f':'r'][s>0?0:1],w=new T.Mesh(W2[0],pM.wheel);w.castShadow=true;h.position.set(s*(fr?c.TR:c.TRr||c.TR),(fr?c.WR:c.WRr||c.WR)+.012,z);h.userData.dy=(fr?0:(c.WRr||c.WR)-c.WR);h.add(w);if(W2[1])h.add(new T.Mesh(W2[1],pM.cal));g.add(h);wh.push([h,w,fr])}
 const bl=new T.Mesh(new T.PlaneGeometry(o.bb.max.x*2.75,(o.bb.max.z-o.bb.min.z)*1.2),mBlob);bl.rotation.x=-Math.PI/2;bl.position.set(0,.05,(o.bb.max.z+o.bb.min.z)/2);bl.renderOrder=1;g.add(bl);g.add(b);const ext=b.children.filter(q=>q!==hood&&q!==fl);scene.add(g);
 return {ext,hood,k,fl,g,b,cab,wh,tail,paint,roll:0,pit:0,rv:0,pv:0,spin:0}};
// parts bolted on share the paint colour but have no texture of their own
const paintMat2=p=>{const m=paintMat('#fff');m.color=p.color;m.side=T.DoubleSide;return m};
/* ---------- badges of our own ---------- */
const EMB={'Kestrel GT':['#7a1410',g=>{g.moveTo(-34,-14);g.quadraticCurveTo(-8,-22,0,10);g.quadraticCurveTo(8,-22,34,-14);g.quadraticCurveTo(14,0,0,30);g.quadraticCurveTo(-14,0,-34,-14)}],'Zephyr X':['#0f3a4a',g=>{for(const y of [-14,0,14]){g.moveTo(-28+Math.abs(y)*.5,y);g.bezierCurveTo(-8,y-14,8,y+14,28-Math.abs(y)*.5,y)}},1],'Ridge RS':['#1d4a2a',g=>{g.moveTo(-34,22);g.lineTo(-10,-20);g.lineTo(2,2);g.lineTo(12,-12);g.lineTo(34,22);g.closePath()}],'Bison V8':['#2a211a',g=>{g.moveTo(-34,-20);g.quadraticCurveTo(-30,8,-10,4);g.lineTo(0,30);g.lineTo(10,4);g.quadraticCurveTo(30,8,34,-20);g.quadraticCurveTo(22,-6,8,-8);g.lineTo(-8,-8);g.quadraticCurveTo(-22,-6,-34,-20)}],'Ion E':['#0c2b2a',g=>{g.ellipse(0,0,32,12,.6,0,7);g.moveTo(26,-18);g.ellipse(0,0,32,12,-.6,-.0,7)},1],'Monarch S':['#2b1840',g=>{g.moveTo(0,20);g.quadraticCurveTo(-40,28,-30,-16);g.quadraticCurveTo(-8,-22,0,4);g.quadraticCurveTo(8,-22,30,-16);g.quadraticCurveTo(40,28,0,20)}],'Yak 4x4':['#3a2c12',g=>{g.rect(-28,-16,14,32);g.rect(-7,-16,14,32);g.rect(14,-16,14,32)}],'Comet 68':['#5a2208',g=>{g.moveTo(-34,18);g.lineTo(14,-20);g.lineTo(30,-6);g.closePath();g.moveTo(30,-12);g.arc(20,-12,12,0,7)}],'Aurora One':['#10161a',g=>{g.moveTo(-24,20);g.quadraticCurveTo(0,-36,24,20)},1],'Varuna S6':['#0a2c3c',g=>{for(const [y,w] of [[-12,20],[3,30],[18,18]]){g.moveTo(-w,y+5);g.quadraticCurveTo(-w/2,y-9,0,y+2);g.quadraticCurveTo(w/2,y+11,w,y-2)}},1]};
const emblem=(g,n,x,y,r)=>{const [bg,f,ln]=EMB[n]||EMB['Aurora One'],hex=n==='Varuna S6'||n==='Ridge RS'||n==='Yak 4x4',sh=n==='Bison V8'||n==='Kestrel GT'||n==='Comet 68';g.save();g.translate(x,y);g.scale(r/60,r/60);const P=()=>{g.beginPath();if(hex){for(let i=0;i<6;i++){const a=i*Math.PI/3+(n==='Yak 4x4'?0:Math.PI/6);g.lineTo(Math.cos(a)*54,Math.sin(a)*54)}g.closePath()}else if(sh){g.moveTo(-46,-46);g.lineTo(46,-46);g.lineTo(44,14);g.quadraticCurveTo(36,42,0,56);g.quadraticCurveTo(-36,42,-44,14);g.closePath()}else g.arc(0,0,52,0,7)};P();g.fillStyle=bg;g.fill();g.lineWidth=7;g.strokeStyle='#dfe5e8';g.stroke();g.beginPath();f(g);if(ln){g.lineWidth=8;g.lineCap='round';g.strokeStyle='#eef2f4';g.stroke()}else{g.fillStyle='#eef2f4';g.fill()}g.restore()};
/* ---------- number plates: right format for the country, made-up district codes ---------- */
const PL_CC=()=>['in','bd','us','uk','ae'].includes(opt.country)?opt.country:'in',rnI=n=>Math.floor(Math.random()*n),AZ='ABCDEFGHJKLMNPRSTUVWXYZ',az=n=>Array.from({length:n},()=>AZ[rnI(AZ.length)]).join(''),d0=(n,l)=>String(rnI(n)).padStart(l,'0'),bnD=s=>String(s).replace(/\d/g,x=>'০১২৩৪৫৬৭৮৯'[x]);
const plateNo=cc=>cc==='us'?[d0(10,1)+az(2)+' '+d0(1000,3)]:cc==='uk'?['ZZ'+d0(100,2)+' '+az(3)]:cc==='ae'?[AZ[rnI(23)],d0(100000,5)]:cc==='bd'?['মেরিন মেট্রো-'+['ক','খ','গ','ঘ'][rnI(4)],bnD(d0(100,2)+'-'+d0(10000,4))]:['MC '+d0(100,2)+' '+az(2)+' '+d0(10000,4)];
// draws one plate in a w x h box at x, y; rear plates are yellow in the UK
const plate=(g,cc,t,x,y,w,h,rear)=>{g.save();g.translate(x,y);g.beginPath();g.roundRect(2,2,w-4,h-4,h*.12);g.fillStyle=cc==='uk'&&rear?'#f5c518':'#f3f4f1';g.fill();g.lineWidth=h*.035;g.strokeStyle='#17191b';g.stroke();g.fillStyle='#101214';g.textAlign='center';g.textBaseline='middle';const F=(s,p,W=800)=>g.font=W+' '+p+'px Saira,"Noto Sans Bengali",sans-serif';
 if(cc==='us'){g.fillStyle='#1d4f8c';F(0,h*.2,700);g.fillText('MARINE BAY',w/2,h*.17,w*.8);g.fillStyle='#14233a';F(0,h*.6);g.fillText(t[0],w/2,h*.6,w*.9)}
 else if(cc==='ae'){g.fillStyle='#a3231c';F(0,h*.62);g.fillText(t[0],w*.13,h*.55);g.fillStyle='#101214';F(0,h*.2,700);g.fillText('MARINA',w*.33,h*.52,w*.2);F(0,h*.68);g.fillText(t[1],w*.7,h*.55,w*.52)}
 else if(cc==='bd'){F(0,h*.36,700);g.fillText(t[0],w/2,h*.28,w*.92);F(0,h*.5);g.fillText(t[1],w/2,h*.7,w*.92)}
 else if(cc==='in'){g.fillStyle='#2456a8';g.fillRect(h*.1,h*.2,h*.22,h*.6);g.fillStyle='#101214';F(0,h*.62);g.fillText(t[0],w*.54,h*.55,w*.84)}
 else{F(0,h*.7);g.fillText(t[0],w/2,h*.55,w*.92)}g.restore()};
const PSZ={us:[.33,.165],bd:[.4,.17]},psz=cc=>PSZ[cc]||[.5,.112];
let myNo={};
// finds the flattest spot on a body and hangs a flat sign on it
const hang=(par,meshes,ma,w,h,s,y0,y1,x=0,min=.55)=>{const root=par,ray=new T.Raycaster(),o=new T.Vector3(),d=new T.Vector3(0,0,-s),inv=new T.Matrix4();root.updateWorldMatrix(true,true);inv.copy(root.matrixWorld).invert();let best=null;const dir=d.clone().transformDirection(root.matrixWorld);for(let y=y0;y>=y1;y-=.025){const c=[[0,0],[.42,0],[-.42,0],[0,.42],[0,-.42]].map(([a,b])=>{ray.set(o.set(x+a*w,y+b*h,s*7).applyMatrix4(root.matrixWorld),dir);const q=ray.intersectObjects(meshes,false)[0];return q&&{z:q.point.applyMatrix4(inv).z,n:Math.abs(q.face.normal.z),ny:q.face.normal.y}});if(c.some(q=>!q))continue;const zs=c.map(q=>q.z*s),sp=Math.max(...zs)-Math.min(...zs),sc=c[0].n-sp*4;if(!best||sc>best.sc+.02)best={sc,y,z:Math.max(...zs),t:Math.atan2(c[3].z*s-c[4].z*s,h*.84)}}if(!best||best.sc<min)return null;// push it out until nothing pokes through
 const tl=clamp(best.t,-.5,.5);let out=-9;for(const b of [-.48,-.3,-.1,.1,.3,.48])for(const a of [-.45,0,.45]){ray.set(o.set(x+a*w,best.y+b*h*Math.cos(tl),s*7).applyMatrix4(root.matrixWorld),dir);const q=ray.intersectObjects(meshes,false)[0];if(q)out=Math.max(out,q.point.applyMatrix4(inv).z*s-Math.sin(tl)*b*h)}
 if(out<best.z-.02||out>best.z+.09)out=best.z;
 const q=new T.Mesh(new T.PlaneGeometry(w,h),ma);q.rotation.order='YXZ';q.position.set(x,best.y,s*(out+.008));q.rotation.set(clamp(best.t,-.5,.5),s>0?0:Math.PI,0);q.userData.badge=1;par.add(q);return q};
const PLY={0:[[.5,.3],[.72,.35]],1:[[.4,.2],[.62,.3]],2:[[.52,.28],[.78,.3]],3:[[.5,.28],[.62,.3]],4:[[.44,.28],[.68,.665]],5:[[.46,.26],[.78,.36]],6:[[.7,.45],[1.0,.45]],7:[[.72,.4],[1.0,.4]],8:[[.5,.2],[.62,.2]],9:[[.42,.28],[.68,.665]]},BGY={0:[.98,.72],1:[.8,.55],2:[1.0,.72],3:[.98,.7],4:[1.0,.7],5:[.67,.52],6:[1.45,.95],7:[1.15,.8],8:[.98,.55],9:[.9,.72]};
const sign=(w,h,f,o={})=>{const t=new T.CanvasTexture(cv(w,h,f));t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return mat({map:t,transparent:true,roughness:.3,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4,...o})},bT={};
const dress=(m,ki,mine)=>{const k=m.k,par=m.b,hit=[m.ext[0],m.ext[2],m.ext[3]].filter(o=>o&&o.geometry.attributes.position?.count);
 const cc=PL_CC(),no=mine?(myNo[cc+ki]??=plateNo(cc)):plateNo(cc),[w,h]=psz(cc),big=mine?512:256;
 let py=.3,ry=.3;for(const s of [1,-1]){const Y=PLY[ki][s>0?0:1],q=hang(par,hit,sign(big,Math.round(big*h/w),(g,W2,H2)=>plate(g,cc,no,0,0,W2,H2,s<0),{metalness:.1}),w,h,s,Y[0],Y[1],0,.2);if(q){q.userData.plate=1;if(s>0)py=q.position.y;else ry=q.position.y}}
 const nm=bT[k.n]??=sign(512,72,g=>{g.font='italic 800 52px Saira,sans-serif';g.textAlign='center';g.textBaseline='middle';g.letterSpacing='5px';g.lineWidth=7;g.strokeStyle='#15191c';g.strokeText(k.n.toUpperCase(),256,38);const q=g.createLinearGradient(0,14,0,62);q.addColorStop(0,'#fff');q.addColorStop(.5,'#aeb8bf');q.addColorStop(.52,'#f4f7f9');q.addColorStop(1,'#c3ccd2');g.fillStyle=q;g.fillText(k.n.toUpperCase(),256,38)},{roughness:.3,metalness:.1}),em=bT['e'+k.n]??=sign(128,128,g=>emblem(g,k.n,64,64,62),{roughness:.25,metalness:.1});
 const B=BGY[ki];hang(par,hit,nm,.46,.065,-1,B[0],B[0]<ry?B[1]:Math.min(B[0],Math.max(B[1],ry+h/2+.05)),0,.2);{const t=ki===6||ki===7?1.05:ki===1?.64:.86;if(ki===1)hang(par,hit,em,.13,.13,-1,.715,.7,0,-9);hang(par,hit,em,.105,.105,1,t,Math.min(t,Math.max(.4,py+h/2+.07)),0,.2)};return m};
/* ---------- stickers, painted onto the body from the side and from above ---------- */
const STK=['None','Twin','Offset','Wave','Number','Shards'],stkT={};
const stickers=n=>{if(!n)return null;return stkT[n]??=(()=>{const t=new T.CanvasTexture(cv(1024,1024,g=>{g.clearRect(0,0,1024,1024);const W='#ff00ff',A2='#00ffff';// magenta = main colour, cyan = accent
  // the side view is the top 340 rows (front of the car on the right), the plan view the rest
  const X=z=>512+z*200,Y=y=>330-y*205,PX=z=>512+z*200,PY=x=>680+x*290;
  if(n===1){g.fillStyle=W;for(const s of [1,-1])g.fillRect(0,PY(s*.19)-29,1024,58)}
  if(n===2){g.fillStyle=W;g.fillRect(0,PY(-.36)-46,1024,92);g.fillStyle=A2;g.fillRect(0,PY(-.36)+54,1024,11)}
  if(n===3){for(const [c,o,h] of [[W,0,46],[A2,38,20]]){g.fillStyle=c;g.beginPath();g.moveTo(X(-2.4),Y(.95)+o);g.bezierCurveTo(X(-1),Y(.95)+o,X(-.6),Y(.3)+o,X(.5),Y(.42)+o);g.bezierCurveTo(X(1.2),Y(.5)+o,X(1.8),Y(.66)+o,X(2.4),Y(.6)+o);g.lineTo(X(2.4),Y(.6)+o+h*.2);g.bezierCurveTo(X(1.7),Y(.62)+o+h,X(1.1),Y(.46)+o+h,X(.4),Y(.38)+o+h);g.bezierCurveTo(X(-.5),Y(.28)+o+h,X(-1.1),Y(.88)+o+h,X(-2.4),Y(.88)+o+h);g.fill()}}
  if(n===4){const R0=(x,y,r)=>{g.fillStyle=W;g.beginPath();g.arc(x,y,r,0,7);g.fill();g.textAlign='center';g.textBaseline='middle';g.font='800 '+r*1.35+'px Saira,sans-serif'};R0(X(-.12),Y(.62),62);g.globalCompositeOperation='destination-out';g.fillText('7',X(-.12),Y(.62)+5);g.globalCompositeOperation='source-over';R0(PX(1.42),PY(0),62);g.save();g.translate(PX(1.42),PY(0));g.rotate(Math.PI/2);g.globalCompositeOperation='destination-out';g.fillText('7',0,5);g.restore();g.fillStyle=A2;g.fillRect(0,Y(.3),1024,12)}
  if(n===5){let q=11;const r=()=>(q=(q*16807)%2147483647)/2147483647;for(let i=0;i<26;i++){const z=-2.4+r()*2.6,y=.25+r()*.75,l=.25+r()*.7;g.fillStyle=i%3?W:A2;g.beginPath();g.moveTo(X(z),Y(y));g.lineTo(X(z+l),Y(y+.12+r()*.1));g.lineTo(X(z+l*.35),Y(y-.05-r()*.08));g.fill()}for(let i=0;i<16;i++){const z=-2.4+r()*2,x=-.8+r()*1.6,l=.3+r()*.6;g.fillStyle=i%3?W:A2;g.beginPath();g.moveTo(PX(z),PY(x));g.lineTo(PX(z+l),PY(x+.06));g.lineTo(PX(z+l*.3),PY(x-.09));g.fill()}}}));t.anisotropy=8;t.generateMipmaps=true;return t})()};
/* the wheel on the touch screen follows the car too */
const touchWheel=k=>{const el=$('wheel').firstElementChild;if(!el||el.dataset.k===k.n)return;el.dataset.k=k.n;const q={'Kestrel GT':['round','#c8281c'],'Zephyr X':['flat','#2aa3c2'],'Ridge RS':['round','#2f9a52'],'Bison V8':['classic','#9a6a34'],'Ion E':['yoke','#2fd0c0'],'Monarch S':['four','#8f6bbd'],'Yak 4x4':['big','#d6a236'],'Comet 68':['classic','#e8762c'],'Aurora One':['flat','#ff4a2e'],'Varuna S6':['flat','#2f9ac6']}[k.n]||['round','#ff4a2e'],[t,c]=q;
 const r={round:80,flat:80,classic:86,yoke:82,four:84,big:88}[t],w={round:23,flat:25,classic:13,yoke:24,four:20,big:27}[t],rim=t==='yoke'?'M72 152H50Q26 152 24 124L22 84Q22 56 42 52M128 152h22q24 0 26-28l2-40q0-28-20-32':t==='flat'?'M42 160A80 80 0 1 1 158 160Q150 166 140 166H60Q50 166 42 160Z':`M100 ${100-r}a${r} ${r} 0 1 1-.01 0Z`,rc=t==='classic'&&k.n==='Bison V8'?'#5c3416':'#15191b';
 const spk={round:'M24 90h152v22h-46l-16 14v52H86v-52l-16-14H24z',flat:'M22 90h156v20h-42l-12 18 6 40h-12l-12-36h-12l-12 36H70l6-40-12-18H22z',classic:'M14 93h172v14h-64l-15 12v68H93v-68l-15-12H14z',yoke:'M24 88h152v26h-40l-10 26H74l-10-26H24z',four:'M18 84h164v20h-44l42 44-12 12-46-42h-44l-46 42-12-12 42-44H18z',big:'M12 86h176v28h-48l22 62-18 8-28-58h-32l-28 58-18-8 22-62H12z'}[t],m=t==='classic'?'#b9c0c4':'#22292d',cv2=touchWheel.c??=document.createElement('canvas');cv2.width=cv2.height=128;const g=cv2.getContext('2d');g.clearRect(0,0,128,128);emblem(g,k.n,64,64,62);
 el.innerHTML=`<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${rim}" stroke="#ffffff3a" stroke-width="${w+4}"/><path d="${rim}" stroke="${rc}" stroke-width="${w}"/></g><path d="${spk}" fill="${m}"/>${t==='classic'?'<g fill="#0a0c0d"><circle cx="38" cy="100" r="4"/><circle cx="54" cy="100" r="4"/><circle cx="146" cy="100" r="4"/><circle cx="162" cy="100" r="4"/><circle cx="100" cy="148" r="4"/><circle cx="100" cy="164" r="4"/></g>':`<circle cx="52" cy="100" r="5" fill="${c}"/><circle cx="148" cy="100" r="5" fill="#5fe0ff"/>`}${t==='yoke'?`<path d="M88 146h24" stroke="${c}" stroke-width="7"/>`:`<path d="M100 ${100-r-w/2+1}v${w-2}" stroke="${c}" stroke-width="15"/>`}<circle cx="100" cy="100" r="${t==='classic'?19:26}" fill="#0d1214" stroke="#5a6a6e" stroke-width="2"/><image href="${cv2.toDataURL()}" x="${t==='classic'?84:79}" y="${t==='classic'?84:79}" width="${t==='classic'?32:42}" height="${t==='classic'?32:42}"/>`};
// after a dent, plates and badges are put back on the surface; a hard hit leaves them crooked
const reseat=(m,d)=>{const ray=new T.Raycaster(),o=new T.Vector3(),D=new T.Vector3(),inv=new T.Matrix4(),L=m.b.children.filter(q=>q.userData.badge);if(!L.length)return;m.b.updateWorldMatrix(true,true);inv.copy(m.b.matrixWorld).invert();const ms=[m.ext[0],m.ext[2],m.ext[3]].filter(q=>q.geometry.attributes.position?.count&&q.visible);
 for(const q of L){const p=q.userData.p0??={p:q.position.clone(),z:q.rotation.z,i:rnd()-.5};q.position.copy(p.p);q.rotation.z=p.z;if(!d)continue;const s=Math.sign(p.p.z);D.set(0,0,-s).transformDirection(m.b.matrixWorld);let z=-9;for(const a of [-.14,0,.14]){ray.set(o.set(p.p.x+a,p.p.y,s*7).applyMatrix4(m.b.matrixWorld),D);const h=ray.intersectObjects(ms,false)[0];if(h)z=Math.max(z,h.point.applyMatrix4(inv).z*s)}if(z>-8)q.position.z=s*(Math.min(z,p.p.z*s+.1)+.02);if(q.userData.plate&&d>36)q.rotation.z=p.i*.5}};
// the country can change while the car is in use: new plates on the same car
const newPlate=()=>{const m=me.m;for(const q of m.b.children.filter(q=>q.userData.badge))q.removeFromParent();dress(m,opt.car,1)};

/* ---------- cars ---------- */
const NAMES=['You','Rakib','Arnab','Sayem','Tithi','Deba'];
const cars=NAMES.map((name,i)=>{const m=i?makeCar([5,1,3,6,4,REAL?8:7][i],['','#1b7f8c','#e8e4da','#6b1f2a','#e07b1a','#3a4046'][i],[7,12,23,46,58,81][i],1):makeCar(clamp(opt.car,0,KIT.length-1),COLS[opt.col],7,!opt.q);return {i,name,m,k:m.k,x:0,z:0,h:0,vx:0,vz:0,v:0}});
const me=cars[0],inp={s:0,g:0,b:0,h:0,n:0,w:0,an:0},GEAR=[0,17,28,40,53,66,82];
let LAPS=opt.laps,state='menu',clock=0,raceT=0,countT=0,cars2=[],msgT=0,overT=0,autoTest=false;
const tachMax=k=>k.ev?k.red*1.05:Math.ceil(k.red*1.1/1000)*1000;let tzK=null;const tacho=()=>{const k=me.m.k,x=tachMax(k),v=rpm*k.red/x;$('aR').style.strokeDasharray=(v*100).toFixed(1)+' 200';$('aR').style.stroke=rpm>.95&&!k.ev?'#ff4a2e':'#fff';if(tzK!==k){tzK=k;const z=k.red/x*100;$('aZ').style.strokeDasharray=k.ev?'0 200':'0 '+z.toFixed(1)+' '+(100-z).toFixed(1)+' 200'}txt($('rv'),k.ev?'':(Math.round(rpm*k.red/50)*50)+' rpm')};
const NOS=6.5,health=c=>c.dm?1-.45*Math.max(0,c.dm.front-30)/70:1,pull=(c,v,mu)=>Math.min(mu*G*c.k.tr,c.k.P*torq(c.k,revs(c))*health(c)/Math.max(v,8)),dragOf=(c,v)=>c.k.D*(c.draft?.72:1)*v*v;
// nitro refills slowly, faster when drifting or in a slipstream
const tank=(c,on,dt)=>{c.boost=on&&c.nos>0&&c.v>3;c.nos=clamp(c.nos+(c.boost?-dt/(2.8*c.k.nos):dt*(.022+(c.draft?.1:0)+(c.drift?.17:0)+(c.stunt?.15:0))),0,1);if(c.nos===0)c.boost=false};
const grid=()=>{raceT=0;countT=0;overT=0;const o={};cars.forEach(c=>{const slot=c.i?c.i-1:5,s=-10-8*slot;c.d=slot%2?2.7:-2.7;at(s,c.d,o);
 Object.assign(c,{s,prog:s,x:o.x,z:o.z,y:o.y,h:o.h,vx:0,vz:0,v:0,r:0,ax:0,ay:0,idx:o.i,steer:0,gear:1,shift:0,slip:0,lap:0,lapT:0,last:null,best:null,fin:null,brk:0,off:0,td:c.d,react:.12+rnd()*.3,hc:0,skill:0,px:o.x,pz:o.z,ph:o.h,bad:0,hitT:0,wall:0,nos:.6,wa:0,wv:0,wt:0,turn:0,spin:false,burnout:false,stunt:false,boost:false,draft:false,drift:false,burn:false})});
 if(opt.mode&&state!=='menu')for(const c of cars)if(c.i){c.d=999;c.x=1e5;c.px=1e5}
 for(const c of cars)c.m.g.visible=!c.i||!opt.mode;
 cars.forEach(c=>{if(c.i)c.skill=[.75,.83,.91][opt.diff]+(3-c.i)*.012});skid.reset()};
// skid marks: a ring of quads
const skid=(()=>{const M=700,g=new T.BufferGeometry(),p=new Float32Array(M*12),a=new Float32Array(M*4),ix=[];for(let i=0;i<M;i++)ix.push(i*4,i*4+1,i*4+2,i*4+1,i*4+3,i*4+2);
 g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('a',new T.BufferAttribute(a,1));g.setIndex(ix);const o=new T.Mesh(g,new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,polygonOffset:true,polygonOffsetFactor:-1,vertexShader:'attribute float a;varying float k;uniform vec2 bend;void main(){k=a;vec4 m=modelViewMatrix*vec4(position,1.);{float bz=max(0.,-m.z-4.);m.xy+=bend*bz*bz;}gl_Position=projectionMatrix*m;}',uniforms:{hdr,bend},fragmentShader:'varying float k;uniform float hdr;void main(){gl_FragColor=vec4(vec3(mix(.015,.004,hdr)),k);}'}));o.frustumCulled=false;scene.add(o);let n=0;const last=[null,null];
 return {o,flip(z0){for(let i=0;i<p.length;i+=3){p[i]=-p[i];p[i+2]=2*z0-p[i+2]}last[0]=last[1]=null;g.attributes.position.needsUpdate=true},reset(){a.fill(0);g.attributes.a.needsUpdate=true;last[0]=last[1]=null},lift(){last[0]=last[1]=null},put(w,x,y,z,h,k){const L=last[w],dx=-Math.cos(h)*.12,dz=Math.sin(h)*.12,q=[x-dx,y,z-dz,x+dx,y,z+dz,k];if(!L){last[w]=q;return}if((L[0]-q[0])**2+(L[2]-q[2])**2<.16)return;p.set([...L.slice(0,6),...q.slice(0,6)],n*12);a.set([L[6],L[6],k,k],n*4);n=(n+1)%M;last[w]=q;g.attributes.position.needsUpdate=g.attributes.a.needsUpdate=true}}})();
// smoke, dust, spray, sparks
const puff=(()=>{const M=900,p=new Float32Array(M*3),q=new Float32Array(M*4),z=new Float32Array(M),L=Array.from({length:M},()=>({t:1,l:1,x:0,y:0,z:0,a:0,b:0,c:0,s:1,k:[1,1,1],o:0,g:0})),g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('q',new T.BufferAttribute(q,4));g.setAttribute('z',new T.BufferAttribute(z,1));g.setAttribute('sd',new T.BufferAttribute(Float32Array.from({length:M},()=>Math.random()*6.28),1));
 const m=new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{H:{value:800},hdr,bend},vertexShader:'attribute vec4 q;attribute float z;attribute float sd;varying vec4 c;varying float vs;uniform float H;uniform vec2 bend;void main(){c=q;vs=sd;vec4 m=modelViewMatrix*vec4(position,1.);{float bz=max(0.,-m.z-4.);m.xy+=bend*bz*bz;}gl_PointSize=min(z*H/max(.5,-m.z),300.);gl_Position=projectionMatrix*m;m.z=min(m.z+z*2.,-.3);vec4 b=projectionMatrix*m;gl_Position.z=b.z/b.w*gl_Position.w;}',fragmentShader:'varying vec4 c;varying float vs;uniform float hdr;float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}void main(){vec2 p=gl_PointCoord-.5;float r=length(p)*2.,sp=step(.99,c.r);float cs=cos(vs),sn=sin(vs);vec2 q=mat2(cs,-sn,sn,cs)*p*3.2+vs;float n=vn(q)*.6+vn(q*2.3+3.)*.4;float a=(1.-smoothstep(.1,1.,r))*mix(.45+.75*n,1.,sp)*(1.-smoothstep(.55,1.,r+(1.-n)*.35*(1.-sp)));vec3 col=c.rgb*mix(.78+.34*(1.-gl_PointCoord.y)+.12*n,1.,sp);gl_FragColor=vec4(mix(col,pow(col,vec3(2.2))*(1.+sp*5.),hdr),c.a*a);}'}),o=new T.Points(g,m);o.frustumCulled=false;o.renderOrder=3;scene.add(o);let n=0;
 return {m,o,flip(z0){for(const e of L){e.x=-e.x;e.z=2*z0-e.z;e.a=-e.a;e.c=-e.c}},add(x,y,z,a,b,c,s,l,k,o,gr=0){Object.assign(L[n],{t:0,l,x,y,z,a,b,c,s,k,o,g:gr});n=(n+1)%M},step(dt){L.forEach((e,i)=>{e.t+=dt;const f=e.t/e.l;if(f>=1){q[i*4+3]=0;z[i]=0}else{e.b-=e.g*dt;e.x+=e.a*dt;e.y+=e.b*dt;e.z+=e.c*dt;p[i*3]=e.x;p[i*3+1]=e.y;p[i*3+2]=e.z;q.set([...e.k,e.o*(1-f)],i*4);z[i]=e.g?e.s:e.s*(1+f*2.6)}});g.attributes.position.needsUpdate=g.attributes.q.needsUpdate=g.attributes.z.needsUpdate=true}}})();

/* ---------- player physics (120 steps a second) ---------- */
const locate=c=>{if(AR.on){c.d=0;c.idx=0;return 0}let b=1e9,k=c.idx;for(let j=-6;j<=6;j++){const i=I(c.idx+j),q=(P[i].x-c.x)**2+(P[i].z-c.z)**2;if(q<b){b=q;k=i}}c.idx=k;const a=P[k],dx=c.x-a.x,dz=c.z-a.z,sn=Math.sin(TH[k]),cs=Math.cos(TH[k]),al=dx*sn+dz*cs;c.d=-dx*cs+dz*sn;const s=k*DS+al;let ds=s-c.s;ds-=Math.round(ds/LEN)*LEN;c.prog+=ds;c.s=s;c.y=a.y+SL[k]*al;return k};
const steerBot=c=>{const o=at(c.s+7+c.v*.5,LD[I(Math.round((c.s+7+c.v*.5)/DS))]),a=wrapA(Math.atan2(o.x-c.x,o.z-c.z)-c.h),t=VP[I(c.idx+Math.round(c.v*.06))]*.9*Math.sqrt(c.k.mu);
 const need=-a*2*c.v/Math.hypot(o.x-c.x,o.z-c.z),max=Math.min(c.v*.24+.05,MU*c.k.mu*G*1.08/Math.max(c.v,4));return {s:clamp(need/max,-1,1),g:c.v<t?1:0,b:c.v>t+1?clamp((c.v-t)/4,0,1):0,h:0,w:0,n:autoTest===2&&c.v<t-6&&Math.abs(need)<.25}};
let hit=0,tyre=0;
const buzz=n=>{try{navigator.vibrate?.(n)}catch(e){}};
const land=c=>{const p=clamp(-c.wv/3,0,1);c.m.pv+=1.3*p;if(c.i)return;hit=Math.max(hit,p*.45);thud(.25+.4*p);buzz(25);if(c.wt>1){c.nos=Math.min(1,c.nos+.08);say('Wheelie '+c.wt.toFixed(1)+' s',1.1)}for(let k=0;k<8;k++)puff.add(c.x+Math.sin(c.h)*c.k.AX[1]+(rnd()-.5)*1.6,c.y+.15,c.z+Math.cos(c.h)*c.k.AX[1]+(rnd()-.5)*1.6,c.vx*.5,.6,c.vz*.5,.4,.6,[.7,.68,.64],.3)};
const drive=(c,u,dt)=>{if(AR.on&&AR.fly(c,dt))return;const rate=u.an?14:(.55+opt.sens*.09)*((Math.abs(u.s)<Math.abs(c.steer)||u.s*c.steer<0)?7:mix(5,3.2,clamp(c.v/50,0,1)));c.steer+=clamp(u.s-c.steer,-rate*dt,rate*dt);
 const fx=Math.sin(c.h),fz=Math.cos(c.h),rx=-fz,rz=fx;let vf=c.vx*fx+c.vz*fz,vr=c.vx*rx+c.vz*rz;const sp=Math.hypot(vf,vr),ad=Math.abs(c.d),grass=ad>7.8?1:0,mu=MU*c.k.mu*(grass?c.k.dirt:1);c.drift=!grass&&c.slip>2.300&&vf>8;tank(c,u.n,dt);if(c.boost)u.g=1;
 // engine, gears, brakes
 c.shift=Math.max(0,c.shift-dt);if(c.spin||c.burnout)c.gear=1;else if(c.k.ev)c.gear=1;else if(vf>c.k.GR[c.gear]*.97&&c.gear<c.k.ng){c.gear++;c.shift=c.k.sft}else if(c.gear>1&&vf<c.k.GR[c.gear-1]*.68)c.gear--;
 let ax=0;if(u.g>0&&c.shift<=0)ax+=u.g*pull(c,Math.abs(vf),mu);if(c.boost)ax+=NOS*(grass?.4:1);
 if(u.b>0)ax+=vf>.6?-u.b*mu*G*.88*(c.k.br||1)*(c.k.bk||1):u.g?0:-u.b*(vf>-9?3.5:0);
 if(u.h&&vf>.5)ax-=mu*G*.3;ax-=Math.sign(vf)*(dragOf(c,vf)+(Math.abs(vf)>.2?.18+(u.g?0:.9):0)+(grass?1.6+Math.abs(vf)*.07:0));ax-=AR.on?G*Math.sin(c.pt):G*SL[c.idx]*Math.cos(c.h-TH[c.idx]);
 // drift button at low speed: hold still and burn rubber, or steer to spin round
 const gas=u.g>0,low=u.h&&gas&&Math.abs(vf)<11&&!c.boost;c.spin=low&&Math.abs(c.steer)>.3;c.burnout=low&&!c.spin&&vf<5;if(c.spin)ax=clamp((3.2-vf)*4,-9,9);else if(c.burnout)ax=clamp(-vf*4,-7,7);
 // wheelie: the nose climbs while held, then falls and lands
 const wm=.12+.3*c.k.wh,up=gas&&!u.b&&!u.h&&!grass&&vf>2&&vf<58&&c.wt<4&&(u.w||(c.boost&&c.k.wh>.8&&vf<20));
 if(up){c.wa+=(wm-c.wa)*Math.min(1,3.6*dt);c.wv=0;c.wt+=dt}else if(c.wa>0){c.wv-=(7+c.wa*10)*dt;c.wa+=c.wv*dt;if(c.wa<=0){land(c);c.wa=0;c.wv=0}}else if(!u.w)c.wt=0;
 c.stunt=c.wa>.09||c.spin;
 if(!u.g&&!u.b&&Math.abs(vf)<.4){ax=0;vf*=.9}
 // friction circle: hard braking leaves less grip for turning
 const lat=mu*G*(u.h?.5:1)*Math.sqrt(Math.max(.25,1-(Math.min(1,Math.abs(ax)/(mu*G))**2)*.75));
 const slip=Math.atan2(vr,Math.max(Math.abs(vf),2)),rmax=Math.min(Math.abs(vf)*.24,mu*G*(u.h?1.75:1.07)/Math.max(Math.abs(vf),4));
 let want=c.steer*rmax*(vf<-.2?-1:1);want+=slip*(u.h?.6:2.2)*clamp(sp/12,0,1);want*=1-.6*clamp(c.wa/.3,0,1);if(c.spin)want=c.steer*3.3;c.r+=(want-c.r)*Math.min(1,(u.h?5:9)*dt);
 if(u.h){c.turn+=c.r*dt;if(Math.abs(c.turn)>6.28){c.turn=0;c.nos=Math.min(1,c.nos+.2);say('360 spin!',1.1)}}else c.turn=0;
 const lt=c.spin?mu*G*.95:lat,dv=clamp(-vr,-lt*dt,lt*dt);vf+=ax*dt;vr+=dv;c.ax=mix(c.ax,ax,.12);c.ay=mix(c.ay,dv/dt,.12);c.slip=mix(c.slip,Math.abs(vr),.15);
 c.vx=fx*vf+rx*vr;c.vz=fz*vf+rz*vr;c.h=wrapA(c.h-c.r*dt);c.x+=c.vx*dt;c.z+=c.vz*dt;c.v=vf;c.brk=u.b>0&&vf>.5;c.off=grass;c.thr=u.g;locate(c);
 // barrier: after contact the nose slides along it, it does not dig in
 if(c.wall&&!c.spin){const al=wrapA(TH[c.idx]-c.h);if(u.g&&Math.abs(c.v)<16&&Math.abs(al)<2.2&&al*c.wall>0){c.h=wrapA(c.h+clamp(al*2,-1,1)*2*dt);if(c.r*c.wall>0)c.r=0}const q=Math.abs(c.wall)-dt;c.wall=q>0?Math.sign(c.wall)*q:0}
 const lim=WALL-Math.abs(Math.sin(c.h-TH[c.idx]))*1.1;if(Math.abs(c.d)>lim){const k=c.idx,s=Math.sign(c.d),nx=-Math.cos(TH[k])*s,nz=Math.sin(TH[k])*s,vn=c.vx*nx+c.vz*nz,ov=Math.abs(c.d)-lim;c.x-=nx*ov;c.z-=nz*ov;
  c.wall=.3*s;
  if(vn>0){const tx=Math.sin(TH[k]),tz=Math.cos(TH[k]),vt=(c.vx*tx+c.vz*tz)*(1-Math.min(.3,vn*.022));c.vx=tx*vt-nx*vn*.22;c.vz=tz*vt-nz*vn*.22;const al=wrapA((vt<0?TH[k]+Math.PI:TH[k])-c.h);if(Math.abs(al)<1.4)c.h=wrapA(c.h+al*Math.min(.12,vn*.02));if(vn>.8){if(c.hitT<=0&&vn>2){const q=wrapA(c.h-TH[k]),n=Math.abs(Math.sin(q))>.45;DMG.hitCar(c,n?(vf>=0?'front':'rear'):(s>0)===(Math.cos(q)>0)?'right':'left',Math.min(70,vn*(n?3.400:2.200)),0)}bump(c,vn,c.x+nx,c.z+nz)}}}};
const knock=(A,B,dv,side)=>{if(dv<1.200||(A.hc||0)>raceT||(B.hc||0)>raceT)return;A.hc=B.hc=raceT+.4;const m=Math.min(60,dv*(side?1.300:2.300)),s=c=>Math.cos(c.h-TH[c.idx])<0;if(side){DMG.hitCar(A,s(A)?'left':'right',m,(rnd()-.5)*2);DMG.hitCar(B,s(B)?'right':'left',m,(rnd()-.5)*2)}else{DMG.hitCar(A,s(A)?'rear':'front',m,(rnd()-.5));DMG.hitCar(B,s(B)?'front':'rear',m,(rnd()-.5))}};
const bump=(c,p,x,z)=>{if(c.i||c.hitT>0)return;c.hitT=.12;hit=Math.max(hit,Math.min(1,p/12));thud(Math.min(1,p/10));buzz(Math.min(60,p*6));for(let k=0;k<Math.min(14,p*2);k++)puff.add(x,c.y+.4+rnd()*.4,z,c.vx*.5+rnd()*6-3,1+rnd()*3,c.vz*.5+rnd()*6-3,.07,.35+rnd()*.3,[1,.72,.3],1,9)};

/* ---------- rivals: same engine and grip; they look only at cars ahead ---------- */
const O={};
const rival=(c,dt)=>{if(raceT<c.react)return;const i=I(Math.round(c.s/DS)),v=c.v;let tv=VP[I(i+Math.round(v*.05))]*c.skill*Math.sqrt(c.k.mu),want=LD[I(i+Math.round(v*.5/DS))];
 if(c.fin)tv=Math.min(tv,24);
 for(const q of cars){if(q===c)continue;let g=q.s-c.s;g-=Math.round(g/LEN)*LEN;const look=9+v*.55;if(g>-3.5&&g<look){const close=v-q.v;if(Math.abs(want-q.d)<2.5&&(close>-1||g<8)){const side=q.d>want?-1:1,a=q.d+side*2.7;want=Math.abs(a)<5.2?a:q.d-side*2.7}
   if(g>3&&g<6+Math.max(0,close)*.9&&Math.abs(c.d-q.d)<2.05)tv=Math.min(tv,q.v-.6)}}
 want=clamp(want,-5.2,5.2);c.td+=clamp(want-c.td,-3.2*dt,3.2*dt);
 if(opt.diff&&c.nos>.75&&v<tv-9&&Math.abs(K[I(i+12)])<.006)c.burn=true;if(c.nos<.1||v>tv-2)c.burn=false;c.drift=false;tank(c,c.burn&&!c.fin,dt);
 let ax=v<tv?pull(c,v,MU*c.k.mu)*mix(.9,1,c.skill)-dragOf(c,v)+(c.boost?NOS:0):Math.max(-MU*G*.8,(tv-v)*5);ax-=G*SL[i]*.8;c.v=Math.max(0,v+ax*dt);c.brk=ax<-2.5&&v>3;c.ax=mix(c.ax,ax,.12);
 c.wa=c.k.wh>.8&&raceT<2.2?.34*Math.max(0,Math.sin(Math.PI*clamp((raceT-.35)/1.7,0,1))):0;
 const od=c.d;c.d+=clamp((c.td-c.d)*2.4,-.16*c.v,.16*c.v)*dt;const kk=K[i],ds=c.v*dt/(1+kk*c.d);c.s+=ds;c.prog+=ds;if(c.s>=LEN)c.s-=LEN;at(c.s,c.d,O);c.x=O.x;c.z=O.z;c.y=O.y;c.idx=O.i;
 const nh=O.h-Math.atan2(c.d-od,Math.max(ds,.02));c.h=wrapA(c.h+wrapA(nh-c.h)*Math.min(1,10*dt));c.ay=mix(c.ay,-c.v*c.v*kk,.1);c.steer=clamp(-kk*30,-1,1)};
const contact=()=>{for(let a=0;a<6;a++)for(let b=a+1;b<6;b++){const A=cars[a],B=cars[b];let g=B.s-A.s;g-=Math.round(g/LEN)*LEN;const e=B.d-A.d,kL=c=>c.m.k.L||4.5,kW=c=>c.m.k.W||1.93,sl=!a?Math.abs(Math.sin(A.h-TH[A.idx])):0,ox=(kL(A)+kL(B))/2+.05-Math.abs(g),oy=(kW(A)+kW(B))/2+Math.min(1.2,sl*2.2)+.03-Math.abs(e);if(ox<=0||oy<=0)continue;
  const k=A.idx,sn=Math.sin(TH[k]),cs=Math.cos(TH[k]);
  if(ox<oy*1.6){const s=Math.sign(g)||1,rear=s>0?A:B,fr=s>0?B:A,dv=rear.v-fr.v;const mv=(c,d)=>{if(c.i){c.s+=d;c.prog+=d}else{c.x+=sn*d;c.z+=cs*d}};mv(rear,-ox*.5);mv(fr,ox*.5);if(dv>0){const j=dv*.6;const im=(c,d)=>{if(c.i)c.v=Math.max(0,c.v+d);else{c.vx+=sn*d;c.vz+=cs*d}};im(rear,-j);im(fr,j);knock(rear,fr,dv,0);if(!a&&dv>1)bump(A,dv*1.3,(A.x+B.x)/2,(A.z+B.z)/2)}}
  else{const s=Math.sign(e)||1,q=oy*.5;if(!a){A.x+=cs*s*q;A.z-=sn*s*q;const vn=(-A.vx*cs+A.vz*sn)*s;if(vn>0){A.vx+=cs*s*vn*.7;A.vz-=sn*s*vn*.7;s>0?knock(A,B,vn,1):knock(B,A,vn,1);if(vn>1)bump(A,vn*1.5,(A.x+B.x)/2,(A.z+B.z)/2)}const bd=B.d;B.d=clamp(B.d+s*q*1.2,-6.2,6.2);B.td=B.d;const lft=q-Math.abs(B.d-bd);if(lft>0){A.x+=cs*s*lft;A.z-=sn*s*lft}}else{A.d=clamp(A.d-s*q,-6.2,6.2);B.d=clamp(B.d+s*q,-6.2,6.2)}}}};

/* ---------- race rules ---------- */
const say=(t,s=1.6)=>{$('msg').textContent=t;msgT=s};
const rank=()=>[...cars].sort((a,b)=>(a.fin&&b.fin)?a.fin-b.fin:a.fin?-1:b.fin?1:b.prog-a.prog);
const step=dt=>{for(const c of cars){c.px=c.x;c.pz=c.z;c.ph=c.h;c.py=c.y}
 if(state==='count'){countT+=dt;const n=Math.min(3,Math.floor(countT/.9));if(n!==step.n){step.n=n;if(n)beep(420,.12);[...$('lights').children].forEach((e,i)=>e.classList.toggle('on',i<n));bulbs.forEach((b,i)=>b.material.color.set(i<n?0xff2a16:0x2c1311))}
  me.thr=inp.g||opt.auto;if(countT>3.5){state='race';step.n=-1;beep(840,.4);say('GO!',1);$('lights').hidden=true;bulbs.forEach(b=>b.material.color.set(0x2c1311))}return}
 raceT+=dt;
 const u=me.fin||autoTest?steerBot(me):{s:inp.s,g:opt.auto?(inp.b?0:1):inp.g,b:inp.b,h:inp.h,n:inp.n,w:inp.w,an:inp.an};if(me.fin){u.g=me.v<22?u.g:0}
 if(!opt.mode&&(raceT-(step.d||0)>.1||raceT<.1)){step.d=raceT;for(const c of cars)c.draft=c.v>20&&cars.some(q=>{let g=q.s-c.s;g-=Math.round(g/LEN)*LEN;return q!==c&&g>4&&g<20&&Math.abs(q.d-c.d)<1.200})}
 drive(me,u,dt);if(!opt.mode){for(let i=1;i<6;i++)rival(cars[i],dt);contact()}locate(me);if(AR.on){if(!me.air)AR.post(me,dt);AR.roll(dt);AR.tick(dt);me.hitT=Math.max(0,me.hitT-dt);return}me.hitT=Math.max(0,me.hitT-dt);
 for(const c of cars){const l=Math.floor(c.prog/LEN)+1;if(!c.fin&&l>Math.max(c.lap,0)){if(c.lap>0){const t=raceT-c.lapT;c.last=t;if(!c.best||t<c.best)c.best=t;if(!c.i&&l<=LAPS)say(l===LAPS?'Final lap':'Lap '+fmt(t))}c.lap=l;c.lapT=raceT;c.nos=Math.min(1,c.nos+.25);if(l>LAPS){c.fin=raceT;if(!c.i)finish()}}}
 // wrong way
 const back=me.vx*Math.sin(TH[me.idx])+me.vz*Math.cos(TH[me.idx]);me.bad=back<-4&&!me.fin?me.bad+dt:0;if(me.bad>1.2)say('Wrong way',.4)};
const finish=()=>{const p=rank().indexOf(me)+1;me.won=[0,150,100,70,40,30,20][p];opt.coins+=me.won;const k=opt.wet?'wet':'dry';me.place=p;if(!opt.best[k]||me.best<opt.best[k]){opt.best[k]=me.best;me.rec=true}else me.rec=false;save();overT=2.2;say(p===1?'You win!':'Finish',2.2)};
const ORD=['','1st','2nd','3rd','4th','5th','6th'];
const hitList=()=>HW.on?HW.run().hit:cars.slice(1).map(c=>({label:c.name+', '+c.m.k.n,dm:c.dm}));
const results=()=>{DMG.report($('rep'),hitList());const r=rank();$('dT').textContent=me.place===1?'You won the race':'You finished '+ORD[me.place];$('dS').textContent='Best lap '+fmt(me.best)+(me.rec?', a new record':'')+'. Coins earned: '+me.won;$('res').replaceChildren(...r.map((c,i)=>{const l=document.createElement('li');if(!c.i)l.className='me';l.append(...[String(i+1),c.name+' ',c.fin?fmt(c.fin):'Racing'].map((t,j)=>{const s=document.createElement('span');s.textContent=t;if(j===1){const q=document.createElement('small');q.textContent=c.k.n;s.append(q)}return s}));return l}))};
const resetCar=()=>{if(state!=='race'||me.fin)return;if(AR.on){Object.assign(me,{x:0,z:-8,y:0,px:0,pz:-8,py:0,h:0,ph:0,vx:0,vz:0,v:0,r:0,vy:0,air:0,pt:0,wa:0,wt:0,steer:0,gear:1});skid.lift();camH=0;return}const o=at(me.s,clamp(me.d,-3,3));Object.assign(me,{x:o.x,z:o.z,h:o.h,vx:0,vz:0,v:0,r:0,wa:0,wv:0,wt:0,turn:0,steer:0,gear:1,px:o.x,pz:o.z,ph:o.h});skid.lift();camH=o.h};

/* ---------- sound, all synthesised ---------- */
let A=null,S={};
const audio=()=>{if(A){A.resume();return}try{A=new (window.AudioContext||webkitAudioContext)()}catch(e){return}
 const m=S.m=A.createGain();m.gain.value=opt.snd?.5:0;const cp=A.createDynamicsCompressor();m.connect(cp);cp.connect(A.destination);
 const sh=A.createWaveShaper(),cu=new Float32Array(257);for(let i=0;i<257;i++){const x=i/128-1;cu[i]=Math.tanh(x*2.4)}sh.curve=cu;S.lp=A.createBiquadFilter();S.lp.type='lowpass';S.lp.Q.value=1.2;S.eg=A.createGain();S.eg.gain.value=0;sh.connect(S.lp);S.lp.connect(S.eg);S.eg.connect(m);
 S.o=[['sawtooth',1,.32],['sawtooth',.5,.34],['square',.25,.16],['triangle',1.503,.13]].map(([t,k,g])=>{const o=A.createOscillator(),q=A.createGain();o.type=t;q.gain.value=g;o.connect(q);q.connect(sh);o.start();return [o,k]});
 const b=A.createBuffer(1,A.sampleRate*2,A.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;S.nb=b;
 const nz=(type,f,q)=>{const s=A.createBufferSource();s.buffer=b;s.loop=true;const l=A.createBiquadFilter();l.type=type;l.frequency.value=f;l.Q.value=q;const g=A.createGain();g.gain.value=0;s.connect(l);l.connect(g);g.connect(m);s.start(0,Math.random());return {g,l}};
 S.wind=nz('lowpass',500,.3);S.sq=nz('bandpass',1050,12);S.sq2=nz('bandpass',1700,14);S.gr=nz('lowpass',220,1);S.rn=nz('highpass',2600,.2);S.ns=nz('bandpass',1500,.8)};
const beep=(f,l)=>{if(!A)return;const o=A.createOscillator(),g=A.createGain();o.frequency.value=f;g.gain.setValueAtTime(.25,A.currentTime);g.gain.exponentialRampToValueAtTime(.001,A.currentTime+l);o.connect(g);g.connect(S.m);o.start();o.stop(A.currentTime+l)};
const audioBank=()=>S;
const thud=p=>{if(!A)return;RSND.hit(p);const s=A.createBufferSource(),l=A.createBiquadFilter(),g=A.createGain();s.buffer=S.nb;l.type='lowpass';l.frequency.value=300+900*p;g.gain.setValueAtTime(.9*p,A.currentTime);g.gain.exponentialRampToValueAtTime(.001,A.currentTime+.3);s.connect(l);l.connect(g);g.connect(S.m);s.start(0,Math.random());s.stop(A.currentTime+.32)};
/* ---------- recorded sound: engine loops at many revs, effects and voices ---------- */
const RSND=(()=>{const B={};let state=0,out=null,wet=null,eng=null,vox=null,gearWas=1,vq=0;
 const dec=(d,k)=>new Promise(ok=>{const s=atob(d),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);A.decodeAudioData(u.buffer,b=>{B[k]=b;ok()},()=>ok())});
 let vcc='';const vdone={};
 // spoken lines are a separate file per country, fetched when first needed
 const voice=cc=>{vcc=cc;if(!A||vdone[cc])return;vdone[cc]=1;(window.VOICE?.[cc]?Promise.resolve():lib(`voices-${cc}.js`)).then(()=>Promise.all(Object.entries(VOICE[cc]).map(([k,d])=>dec(d,'v_'+cc+'_'+k)))).catch(()=>{vdone[cc]=0})};
 const load=()=>{if(state||!A||!window.SFXR)return state===2;state=1;out=A.createGain();out.connect(S.m);
  // open-road echo for voices, shots and doors
  wet=A.createConvolver();const L=A.sampleRate*.7|0,ir=A.createBuffer(2,L,A.sampleRate);for(let c=0;c<2;c++){const d=ir.getChannelData(c);for(let i=0;i<L;i++)d[i]=(Math.random()*2-1)*Math.exp(-9*i/A.sampleRate)*.35}wet.buffer=ir;wet.connect(S.m);
  Promise.all(Object.entries(SFXR.d).map(([k,d])=>dec(d,k))).then(()=>{state=2});return false};
 const one=(k,g=1,rate=1,at=0,echo=.15)=>{if(!opt.snd||!load()||!B[k])return false;const s=A.createBufferSource(),q=A.createGain(),e=A.createGain();s.buffer=B[k];s.playbackRate.value=rate;q.gain.value=g;e.gain.value=echo;s.connect(q);q.connect(out);q.connect(e);e.connect(wet);s.start(A.currentTime+at);return s};
 const pick=(p,n,from=0)=>p+(from+(Math.random()*n|0));
 const fx=kind=>{if(!load())return false;const v=.94+Math.random()*.12;
  if(kind==='open')return !!one('dooropen',.9,v);if(kind==='shut')return !!one('doorshut',1,v);if(kind==='cuff')return !!one('cuff',.7,v);
  if(kind==='shot')return !!one(pick('gun',3,1),1,v,0,.55);if(kind==='burst'){one('burst',1,v,0,.3);return !!one('scrap',.5,.8,.15)}
  if(kind==='step')return !!one(pick('step',5),.35,v,0,.05);return false};
 const hit=p=>{if(!load())return;one(pick('hit',8),Math.min(1,.25+p*.85),.9+Math.random()*.15,0,.2);if(p>.75)one('scrap',.3*p,.9,.08)};
 // which engine each car has: V8, straight six or V12
 
 const layers=f=>Object.keys(SFXR.loop).filter(k=>k.startsWith(f+'_')).sort((a,b)=>SFXR.loop[a][2]-SFXR.loop[b][2]);
 const engine=(on,rpm,thr,car,gear)=>{if(!load()){return false}const kk=KIT[car],f=kk.fam;if(!layers(f).length)return false;
  if(!eng||eng.f!==f){if(eng)for(const v of eng.v)v.s.stop();const lp=A.createBiquadFilter(),g=A.createGain();lp.type='lowpass';g.gain.value=0;lp.connect(g);g.connect(out);
   eng={f,lp,g,v:layers(f).map(k=>{const s=A.createBufferSource(),q=A.createGain(),[a,b,r]=SFXR.loop[k];s.buffer=B[k];s.loop=true;s.loopStart=a;s.loopEnd=b;q.gain.value=0;s.connect(q);q.connect(lp);s.start(0,a+Math.random()*(b-a));return {s,q,r}})}}
  const n=A.currentTime,R=Math.max(kk.idle*.9,kk.red*rpm*(thr&&rpm>.985?.97+.03*Math.sin(n*90):1)),V=eng.v;
  let i=0;while(i<V.length-2&&R>V[i+1].r)i++;const t=clamp((R-V[i].r)/(V[i+1].r-V[i].r),0,1);
  V.forEach((v,j)=>{v.q.gain.setTargetAtTime(j===i?Math.cos(t*Math.PI/2):j===i+1?Math.sin(t*Math.PI/2):0,n,.04);v.s.playbackRate.setTargetAtTime(clamp(R/v.r,.5,2)*kk.pit,n,.04)});
  eng.g.gain.setTargetAtTime(on?(thr?.85:.42)*(.75+.25*rpm):0,n,.06);eng.lp.frequency.setTargetAtTime(thr?3500+9000*rpm:1400+2600*rpm,n,.06);
  if(on&&gear>gearWas)one('gear',.3,1,0,0);gearWas=gear;return true};
 const hush=()=>{for(const s of vox||[])try{s.stop()}catch(e){}vox=null};
 // spoken lines: each is one or two recorded clips in a row
 const say=keys=>{const K=keys.map(k=>'v_'+vcc+'_'+k);if(!opt.snd||!load()||K.some(k=>!B[k]))return false;hush();let at=0;vox=K.map(k=>{const s=one(k,1,1,at,.12);at+=B[k].duration+.08;return s});return true};
 return {load,voice,fx,hit,engine,say,hush,B,get ready(){return state===2}}})();
let rpm=.2;
const sound=dt=>{const c=me,t=state==='menu'?c.k.idle/c.k.red:state==='count'?(c.thr?.7:c.k.idle/c.k.red):c.spin||c.burnout?.88+.08*Math.sin(clock*31):c.k.ev?clamp(Math.abs(c.v)/c.k.GR[1],0,1):revs(c);rpm+=(t-rpm)*Math.min(1,dt*(state==='count'?6:14));if(!A)return;const n=A.currentTime,on=state==='race'||state==='count'||state==='hw'&&!HW.run().dead,set=(p,v)=>p.setTargetAtTime(v,n,.03);
 SFX.weather2(Math.abs(c.v),opt.wet&&!HW.on,on&&!paused);SFX.engine(on&&!paused&&!(RSND.ready&&!c.k.ev),rpm,c.thr&&c.shift<=0?1:0,c.k.ev);S.o.forEach(([o,k])=>set(o.frequency,(42+300*rpm)*k*c.k.snd));set(S.lp.frequency,380+(c.thr?3000:900)*rpm);const rec=!c.k.ev&&RSND.engine(on&&!paused,rpm,c.thr&&c.shift<=0,opt.car,c.gear);if(!rec&&c.k.ev&&RSND.ready)RSND.engine(false,rpm,0,opt.car,1);set(S.eg.gain,on&&!rec?(c.thr&&c.shift<=0?.34:.17)*(c.k.ev?.45:SFX.ready()?.4:1):0);set(S.wind.g.gain,on&&!SFX.ready()?clamp(c.v/70,0,1)**2*.5:0);{const q=on&&!c.off?clamp((tyre-.25)*1.2,0,1)*(opt.wet?.12:.5):0,wb=1+.045*Math.sin(clock*11.3)+.025*Math.sin(clock*29.1+1.3),f=(980+Math.min(c.v,60)*5)*(.92+.16*Math.min(1,tyre))*wb;set(S.sq.g.gain,q);set(S.sq2.g.gain,q*.5);set(S.sq.l.frequency,f);set(S.sq2.l.frequency,f*1.63)}set(S.gr.g.gain,on&&c.off?clamp(c.v/20,0,1)*.9:0);set(S.ns.g.gain,on&&c.boost?.6:0);set(S.ns.l.frequency,1100+c.v*18);set(S.rn.g.gain,on&&opt.wet&&!SFX.ready()?.07:0)};

/* ---------- drawing ---------- */
let bst=0,W=1,H=1,pr=1,camH=0,shake=0,camV=0,orb=2.45;
const fitUI=()=>{const c=getComputedStyle($('safe')),x=innerWidth-parseFloat(c.paddingLeft)-parseFloat(c.paddingRight),y=innerHeight-parseFloat(c.paddingTop)-parseFloat(c.paddingBottom),a=Math.min(x,y),b=Math.max(x,y),d=document.documentElement.style,l=x>y;d.setProperty('--u',clamp(Math.min(a/390,b/(l?740:700)),.72,1.55).toFixed(3)+'px');d.setProperty('--w',clamp(Math.min(a/(l?390:375),b/(l?760:700)),.8,1.4).toFixed(3)+'px')};
const size=()=>{fitUI();W=innerWidth;H=innerHeight;const d=devicePixelRatio||1,sh=Math.min(W,H),ar=W*H;let v=opt.res?opt.res/sh:Math.min([1.700,2.200,3.500][opt.q],d);if(!opt.res)v=Math.min(v,Math.sqrt([2.4e6,4.4e6,9.2e6][opt.q]/ar));const mx=Math.min(R.capabilities.maxTextureSize,R.getContext().getParameter(R.getContext().MAX_RENDERBUFFER_SIZE));pr=Math.min(v,mx/Math.max(W,H));R.setPixelRatio(pr);R.setSize(W,H,false);cam.aspect=W/H;FX.on=opt.q>0;FX.fit()};
const quality=()=>{const z=[1024,2048,4096][opt.q];if(sun.shadow.mapSize.x!==z){sun.shadow.mapSize.set(z,z);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}HW.setSh(z*.75)}FX.s=1;gov.cap=1;size()};
// the governor: keeps the frame rate by trimming the drawn area, a little at a time
const gov={cap:1,rest:2,ref:1/60,avg:1/60,ok:0,bad:0,f:[],fps:60,n:0,t:0,
 tick(raw){if(raw>.25||raw<=0)return;this.f.push(raw);if(this.f.length>40){const a=[...this.f].sort((x,y)=>x-y);this.ref=clamp(a[6],1/240,1/30);this.f.length=0}this.n++;this.t+=raw;if(this.t>.5){this.fps=Math.round(this.n/this.t);this.n=this.t=0;if(opt.meter)txt($('fps'),this.fps+' fps  '+Math.round(FX.w*(FX.on?FX.s:1))+' \u00d7 '+Math.round(FX.h*(FX.on?FX.s:1)))}
  this.rest-=raw;if(this.rest>0||paused||document.hidden)return;this.avg=mix(this.avg,raw,.08);const want=opt.fps?Math.max(this.ref,1/120):1/60,slow=this.avg>want*1.120+.0008;if(slow){this.bad+=raw;this.ok=0}else{this.ok+=raw;this.bad=Math.max(0,this.bad-raw)}
  if(this.bad>.45){this.bad=0;this.avg=want;if(!opt.res){if(FX.on){if(FX.s>.56){this.cap=Math.max(.55,FX.s-.03);FX.s=Math.max(.55,FX.s*.9)}else if(opt.q===2&&!this.down){this.down=1;opt.q=1;marks();quality();FX.s=.75;toast('Graphics set to High to keep the game smooth')}else if(opt.q===1&&this.avg>1/40&&!this.low){this.low=1;opt.q=0;marks();quality();toast('Graphics set to Low to keep the game smooth')}}else if(pr>.75){pr=Math.max(.75,pr*.88);R.setPixelRatio(pr);R.setSize(W,H,false);FX.fit()}}}
  else if(this.ok>3&&FX.on&&!opt.res&&FX.s<this.cap){this.ok=1.5;FX.s=Math.min(this.cap,FX.s+.04)}else if(this.ok>7&&this.cap<1){this.cap=Math.min(1,this.cap+.08);this.ok=3}}};
addEventListener('resize',size);
const V=new T.Vector3(),V2=new T.Vector3();
const place=(c,al,dt)=>{const m=c.m,x=mix(c.px,c.x,al),z=mix(c.pz,c.z,al),h=c.ph+wrapA(c.h-c.ph)*al;c.rx=x;c.rz=z;c.rh=h;c.ry=(c.ry==null||Math.abs(c.ry-c.y)>2)?c.y:mix(c.ry,c.y,1-Math.exp(-25*dt));const k=c.idx,rel=h-TH[k],sk=HW.on||AR.on?0:SL[k];
 m.g.position.set(x,c.ry+.02,z);m.g.rotation.set(AR.on&&!c.i?-c.pt:-Math.atan(sk*Math.cos(rel)),h,-Math.atan(sk*Math.sin(rel)));
 // body on springs
 const n=Math.min(4,Math.ceil(dt*120)||1);for(let q=0;q<n;q++){const e=dt/n;m.rv+=((-c.ay*.0062-m.roll)*150-m.rv*14)*e;m.roll+=m.rv*e;m.pv+=((-c.ax*.0036-m.pit)*170-m.pv*15)*e;m.pit+=m.pv*e}
 const jit=c.off?Math.sin(clock*47)*.006*clamp(c.v/15,0,1):0;m.b.rotation.set(m.pit+jit,0,m.roll+jit);{const a=-(c.wa||0),z=m.k.AX[0],w=m.k.WR,L=m.k.AX[1]-z,sn=Math.sin(a),cs=Math.cos(a);m.b.rotation.x+=a;m.b.position.set(0,jit+w-w*cs+z*sn,z-w*sn-z*cs);for(const [h,,f] of m.wh)if(f){h.position.y=w+.012-L*sn;h.position.z=z+L*cs}}
 m.spin+=c.v/m.k.WR*dt;m.wh.forEach(([a,w,f])=>{w.rotation.x=m.spin;a.rotation.y=f?-c.steer*mix(.5,.12,clamp(c.v/45,0,1)):0});m.tail.emissiveIntensity=c.brk?7:1.300;m.fl.visible=!!c.boost&&!(!c.i&&state!=='menu'&&(HW.on?opt.hcam!==1&&opt.hcam!==3:opt.cam===1||opt.cam===2));if(m.fl.visible)m.fl.scale.set(1,1,.75+.35*Math.sin(clock*90+c.i)+.15*Math.sin(clock*53))};
const look=(dt)=>{puff.m.uniforms.H.value=FX.px*.9;const c=me,por=W<H;let fov;const ck=opt.cam===2&&state!=='menu';HW.view(c,ck);if(!ck)$('crack').setAttribute('hidden','');if(!ck)c.m.cab.visible=!(opt.cam===1&&state!=='menu');
 if(state==='menu'){orb+=still?0:dt*.12;const r=por?11:7;V.set(c.rx+Math.sin(orb)*r,c.ry+1.75,c.rz+Math.cos(orb)*r);cam.position.copy(V);V2.set(c.rx,c.ry+(por?-1.5:.5),c.rz);if(!por){const sx=Math.cos(orb),sz=-Math.sin(orb);V2.x-=sx*2.7;V2.z-=sz*2.7}cam.up.set(0,1,0);cam.lookAt(V2);fov=por?54:44}
 else{const sp=Math.hypot(c.vx,c.vz),vh=sp>4?Math.atan2(c.vx,c.vz):c.rh,tgt=c.spin?camH:c.v<-1?c.rh:c.rh+wrapA(vh-c.rh)*.45;camH=wrapA(camH+wrapA(tgt-camH)*(1-Math.exp(-7*dt)));shake=Math.max(c.boost&&!still?.28:0,shake-dt*2.4,still?0:hit);hit=0;const j=shake*shake*.22,jx=Math.sin(clock*71)*j,jy=Math.sin(clock*89+1)*j,sf=Math.sin(camH),cf=Math.cos(camH);camV=mix(camV,clamp(c.v/65,0,1),1-Math.exp(-3*dt));
  if(ck){HW.sit(c,por,dt)}else if(opt.cam===3){const w=camH+(still?0:Math.sin(clock*.13)*.35);cam.position.set(c.rx-Math.sin(w)*23,c.ry+21,c.rz-Math.cos(w)*23);V2.set(c.rx+sf*10,c.ry,c.rz+cf*10)}else if(opt.cam===1){const a=Math.sin(c.rh),b=Math.cos(c.rh);const bz=c.m.k.bc?.[1]||(c.m.k.real?.9:.55);cam.position.set(c.rx+a*bz,c.ry+(c.m.k.bc?.[0]||(c.m.k.real?1.2:1.16))+jy,c.rz+b*bz);V2.set(c.rx+a*20,c.ry+1.0+slo(c)*18,c.rz+b*20)}
  else{const D=5.5+camV*.9-clamp(c.ax,-10,8)*-.03;cam.position.set(c.rx-sf*D+cf*jx,c.ry+1.95+jy-slo(c)*D*.75,c.rz-cf*D-sf*jx);V2.set(c.rx+sf*6,c.ry+.95+slo(c)*6,c.rz+cf*6)}
  if(!ck)cam.lookAt(V2);fov=(opt.cam===1?62:56)+(still?0:camV*13+(bst=mix(bst,c.boost?9:0,1-Math.exp(-5*dt))))}
 if(state!=='menu'&&!opt.cam)cam.rotateX(por?-.2:-.05);if(opt.cam===1&&state!=='menu')cam.rotateX(c.wa*.7);if(por&&state!=='menu')fov=Math.min(84,2*Math.atan(Math.tan(fov*Math.PI/360)*Math.min(1.75,1.05/Math.sqrt(W/H)))*180/Math.PI);if(Math.abs(cam.fov-fov)>.01)cam.fov=fov;cam.updateProjectionMatrix();
 sky.position.copy(cam.position);const f=state==='menu'?0:22;V.set(c.rx+Math.sin(camH)*f,c.ry,c.rz+Math.cos(camH)*f);const tx=92/sun.shadow.mapSize.x*4;V.x=Math.round(V.x/tx)*tx;V.z=Math.round(V.z/tx)*tx;sun.target.position.copy(V);sun.position.copy(V).addScaledVector(SUN,130);if(beamC.visible)aim(beamC,c);AR.light()};
let emit=0;
const effects=dt=>{const c=me;tyre=mix(tyre,c.off||c.air?0:c.spin||c.burnout?1.15:clamp(c.slip/5+(c.brk&&c.v>12?.32:0)+(state==='race'&&c.v<9&&c.thr&&c.v>.3?.5:0),0,1.2),.2);
 const s=Math.sin(c.h),k=Math.cos(c.h),ra=c.k.AX[0],wx=w=>c.x+s*ra+k*w,wz=w=>c.z+k*ra-s*w;if(state==='race'&&tyre>.3&&!c.off){skid.put(0,wx(.82),c.y+.045,wz(.82),c.h,clamp(tyre-.2,0,.55)*(opt.wet?.25:1));skid.put(1,wx(-.82),c.y+.045,wz(-.82),c.h,clamp(tyre-.2,0,.55)*(opt.wet?.25:1))}else skid.lift();
 emit+=dt*(c.spin||c.burnout?85:40);while(emit>1){emit--;if(state!=='race')continue;const w=rnd()<.5?.82:-.82;if(c.off&&c.v>5)puff.add(wx(w),c.y+.2,wz(w),c.vx*.3,.9,c.vz*.3,.5,.8,opt.wet?[.3,.26,.2]:[.55,.46,.32],.4);else if(tyre>.55&&(!opt.wet||c.spin||c.burnout))puff.add(wx(w),c.y+.2,wz(w),c.vx*.25+rnd()-.5,.7,c.vz*.25+rnd()-.5,.6,c.spin||c.burnout?1.9:1.1,[.84,.84,.84],.28*tyre);
  if(opt.wet)for(const q of cars)if(q.v>14&&rnd()<.4&&(q.x-c.x)**2+(q.z-c.z)**2<6400){const a=Math.sin(q.h),b=Math.cos(q.h),e=rnd()*1.6-.8;puff.add(q.x-a*2.1+b*e,q.y+.25,q.z-b*2.1-a*e,a*q.v*.45,1.3,b*q.v*.45,.55,.6,[.72,.77,.8],.17)}}
 puff.step(dt);DMG.step(dt,()=>me.y);DMG.tick(dt);if(state==='race')for(const q of cars)if(q.dm&&q.dm.front>=55&&!(q.i&&opt.mode)){const a=Math.sin(q.h),b=Math.cos(q.h);DMG.smoke(q,{x:q.x+a*1.500,y:q.y+.95,z:q.z+b*1.500},{x:a*q.v,z:b*q.v},dt)}};
// HUD
const mg=$('map').getContext('2d'),mb=P.reduce((a,p)=>[Math.min(a[0],p.x),Math.max(a[1],p.x),Math.min(a[2],p.z),Math.max(a[3],p.z)],[1e9,-1e9,1e9,-1e9]),ms=200/Math.max(mb[1]-mb[0],mb[3]-mb[2]),mx=(x,z)=>[112-(x-(mb[0]+mb[1])/2)*ms,112-(z-(mb[2]+mb[3])/2)*ms];
const mapBg=cv(224,224,g=>{for(const [w,c] of [[12,'#07222ab0'],[5,'#fff']]){g.strokeStyle=c;g.lineWidth=w;g.lineJoin='round';g.beginPath();for(let i=0;i<=N;i+=6)g.lineTo(...mx(P[I(i)].x,P[I(i)].z));g.closePath();g.stroke()}});
let act=scene;let hudT=0;const txt=(e,t)=>{if(e._t!==t)e.textContent=e._t=t},posB=document.createElement('span'),posS=document.createElement('small');$('pos').append(posB,posS);const lapEl=[0,1,2].map(()=>$('laps').appendChild(document.createElement('div')));
const wheelBack=dt=>{if(es()==='wheel'&&whA){if(!whOn){whA-=Math.sign(whA)*Math.min(Math.abs(whA),clamp(Math.abs(whA)*9,40,1300)*dt);if(Math.abs(whA)<.4)whA=0}read()}const tg=es()==='wheel'&&whA?whA:clamp(me.steer||0,-1,1)*mix(240,105,clamp(Math.abs(me.v)/42,0,1));whS=whOn?whA:mix(whS,tg,1-Math.exp(-16*dt));$('wheel').firstChild.style.transform='rotate('+whS.toFixed(1)+'deg)'};
const hud=dt=>{wheelBack(dt);const ar=AR.on;msgT-=dt;if(msgT<=0)txt($('msg'),'');else $('msg')._t=null;tacho();$('aN').style.strokeDasharray=(me.nos*100).toFixed(1)+' 200';hudT-=dt;if(hudT>0)return;hudT=.08;
 const r=rank(),p=r.indexOf(me);txt(posB,ar?Math.round(AR.run().score).toLocaleString('en'):opt.mode?'Free':String(p+1));txt(posS,opt.mode?'':'/6');txt($('kmh'),String(Math.round(Math.abs(me.v)*3.6)));txt($('gear'),'km/h  '+(me.v<-.5?'R':me.k.ev?'D':me.gear));$('bN').style.setProperty('--n',(me.nos*100).toFixed(0)+'%');
 txt($('tag'),state!=='race'||me.fin||msgT>0?'':me.boost?'Nitro':me.spin?'Spin':me.burnout?'Burnout':me.wa>.09?'Wheelie: nitro charging':me.drift?'Drift: nitro charging':me.draft?'Slipstream: nitro charging':'');
 if(ar){const q=AR.run();txt(lapEl[0],'Stunt arena');txt(lapEl[1],Math.floor(q.t/60)+':'+String(Math.floor(q.t%60)).padStart(2,'0')+' left');txt(lapEl[2],'Smashed '+q.smash+'   Jumps '+q.jumps);if(me.air>.3)txt($('tag'),'In the air '+me.air.toFixed(1)+' s');return}
 txt(lapEl[0],'Lap '+clamp(me.lap,1,LAPS)+(opt.mode?'':' / '+LAPS));txt(lapEl[1],fmt(state==='race'?(me.fin||raceT)-Math.max(0,me.lapT):0));const o=p?r[p-1]:r[1],g=Math.abs(o.prog-me.prog);txt(lapEl[2],opt.mode?(me.best?'Best '+fmt(me.best):''):state==='race'&&!me.fin?o.name+(p?' +':' \u2212')+Math.round(g)+' m':'');
 mg.clearRect(0,0,224,224);mg.drawImage(mapBg,0,0);[...cars].reverse().forEach(c=>{if(c.i&&opt.mode)return;mg.fillStyle=c.i?'#0b3038':'#ff4a2e';mg.strokeStyle='#fff';mg.lineWidth=3;mg.beginPath();mg.arc(...mx(c.x,c.z),c.i?6:10,0,7);mg.fill();mg.stroke()})};

/* ---------- horns, engines and sirens from real recordings (sounds.js) ---------- */
const SFX=(()=>{
const B={};let bus=null,wet=null,vs=null,si=null,mine=null,tuneT=0;
// each car's horn: [recording, pitch, level], two layers for the big ones
const HORN=[[['h2',1,1]],[['h5',1,.7],['h1',1.19,.6]],[['h4',1,1]],[['h1',.84,1]],[['h3',1.06,1]],[['h1',1,1]],[['h2',.8,1],['h3',.8,.5]],[['h1',.75,.9],['h1',.944,.6]],[['h1',1.060,.9],['h5',1,.45]]];
const TRAF=[[['h7',1,1]],[['h6',1,1]],[['h4',.94,1]],[['h3',1.1,1]],[['h1',.53,1],['h1',.67,.8]],[['h2',.68,1],['h1',.62,.6]],[['h7',1.32,1]],[['h2',1,1]]];
const TUNE=[1,1,1.335,1.335,1.498,1.335,1.122,1];
const pan=()=>A.createStereoPanner?A.createStereoPanner():Object.assign(A.createGain(),{pan:null});
const ready=()=>{if(bus)return true;if(!A||!window.SND)return false;for(const k in SND){const s=atob(SND[k].d),n=s.length,b=A.createBuffer(1,n,22050),d=b.getChannelData(0);for(let i=0;i<n;i++){const u=(s.charCodeAt(i)-128)/127;d[i]=Math.sign(u)*(256**Math.abs(u)-1)/255}B[k]={b,s:SND[k].s/22050,e:SND[k].e/22050}}
 // a short street echo so horns and sirens sit in the open air
 bus=A.createGain();bus.connect(S.m);wet=A.createGain();const cv2=A.createConvolver(),L=A.sampleRate*1.300|0,ir=A.createBuffer(2,L,A.sampleRate);for(let c=0;c<2;c++){const d=ir.getChannelData(c);let lp=0;for(let i=0;i<L;i++){const t=i/A.sampleRate;lp+=((Math.random()*2-1)-lp)*(.5-.32*Math.min(1,t));d[i]=lp*Math.exp(-5.200*t)*(t<.012?0:1)*.5}for(const [t,g] of [[.031,.5],[.058,.36],[.097,.27],[.151,.18]])d[(t+c*.006)*A.sampleRate|0]+=g}cv2.buffer=ir;wet.connect(cv2);cv2.connect(S.m);return true};
// a looping voice: source(s) -> air filter -> level -> pan -> street and echo
const voice=(ly,g,o={})=>{const n=A.currentTime,air=A.createBiquadFilter(),out=A.createGain(),p=pan(),ec=A.createGain();air.type='lowpass';air.frequency.value=o.far?5000:11000;ec.gain.value=o.echo??.28;out.gain.setValueAtTime(g,n);
 const ss=ly.map(([k,r,v])=>{const s=A.createBufferSource(),q=A.createGain(),z=B[k];s.buffer=z.b;s.loop=true;s.loopStart=z.s;s.loopEnd=z.e;s.playbackRate.value=r;q.gain.value=v;s.connect(q);q.connect(air);s.start(n,o.rand?z.s+Math.random()*(z.e-z.s):0);return [s,r]});air.connect(out);out.connect(p);p.connect(bus);p.connect(ec);ec.connect(wet);
 return {ss,air,out,set(v,x,k,f){const t=A.currentTime;out.gain.setTargetAtTime(v,t,.045);if(p.pan&&x!=null)p.pan.setTargetAtTime(clamp(x,-1,1),t,.05);if(k)for(const [s,r] of ss)s.playbackRate.setTargetAtTime(r*k,t,.05);if(f)air.frequency.setTargetAtTime(f,t,.06)},stop(){const t=A.currentTime;out.gain.cancelScheduledValues(t);out.gain.setTargetAtTime(0,t,.022);for(const [s] of ss)s.stop(t+.2);setTimeout(()=>{p.disconnect();ec.disconnect()},1800)}}};
const press=on=>{if(!A||!on===!mine)return;if(on){if(!ready())return;const h=opt.horn;tuneT=0;mine=voice(h===1?[['h1',1.060,1],['h5',1,.45]]:h===2?[['h1',.5,1],['h1',.63,.85],['h2',.6,.5]]:h===3?[['h1',1,1]]:HORN[opt.car],.62,{echo:.22})}else{mine.stop();mine=null}};
const honk=(c,len)=>{if(!opt.snd||c.hn||(c.hk||0)>0||!A||!ready())return;c.hk=2.500+Math.random()*4;c.ht=len;const k=.96+Math.random()*.08;c.hn=voice(TRAF[c.t].map(([a,r,v])=>[a,r*k,v]),0,{far:1,echo:.4})};
const hush=l=>{for(const c of l)if(c.hn){c.hn.stop();c.hn=null}};
const ENG=[['e2',1],['e2',1.080],['e2',.92],['e2',1],['e3',.8],['e3',.9],['e4',1.500],['e1',1]];
// four voices follow the four nearest vehicles
const near=(dt,l)=>{if(!A||!ready())return;if(!vs)vs=[0,1,2,3].map(()=>{const v={k:'',v:null},nz=A.createBufferSource(),bp=A.createBiquadFilter(),g=A.createGain(),p=pan();nz.buffer=S.nb;nz.loop=true;bp.type='bandpass';bp.Q.value=.5;bp.frequency.value=700;g.gain.value=0;nz.connect(bp);bp.connect(g);g.connect(p);p.connect(S.m);nz.start(0,Math.random());return Object.assign(v,{bp,g,p})});
 const t0=A.currentTime,L=l.map(c=>({c,d:Math.hypot(c.dx,c.dz)})).sort((a,b)=>a.d-b.d);vs.forEach((v,i)=>{const q=L[i],off=!q||q.d>95||paused;if(off){v.g.gain.setTargetAtTime(0,t0,.08);if(v.v)v.v.set(0);return}const {c,d}=q,sp=Math.abs(c.sp),dop=1-clamp(c.rv/340,-.25,.25)*1.300,[k,r]=ENG[c.t]||ENG[0];if(v.k!==k){if(v.v)v.v.stop();v.k=k;v.v=voice([[k,r,1]],0,{far:1,echo:.06,rand:1})}
  const at=Math.min(1,(5.500/Math.max(d,2))**1.250),big=c.t===4||c.t===5,x=clamp(c.dx/9,-.9,.9);v.v.set((c.t===3?.08:big?.6:.42)*at,x,(big?.75+sp*.03:c.t===6?.8+sp*.05:.8+sp*.036)*dop,1200+9000/(1+d*.12));
  v.bp.frequency.setTargetAtTime((420+sp*20)*dop,t0,.06);v.g.gain.setTargetAtTime(at*Math.min(.5,sp*.011),t0,.06);if(v.p.pan)v.p.pan.setTargetAtTime(x,t0,.05)});
 for(const c of l){c.src.hk=Math.max(0,(c.src.hk||0)-dt);const h=c.src.hn;if(h){c.src.ht-=dt;const d=Math.hypot(c.dx,c.dz);h.set(.55*Math.min(1,(14/Math.max(d,6))**1.150),c.dx/10,1-clamp(c.rv/340,-.2,.2)*1.300,1500+9000/(1+d*.05));if(c.src.ht<0){h.stop();c.src.hn=null}}}
 if(mine&&opt.horn===3){tuneT+=dt;mine.set(.62,0,TUNE[Math.floor(tuneT/.17)%8])}};
// the patrol car's wail; it switches to yelp when it is on your bumper
const siren=(d,x,close,rv=0)=>{if(!A)return;if(d==null){if(si){si.w.stop();si.y.stop();si=null}return}if(!ready())return;if(!si)si={w:voice([['wail',1,1]],0,{far:1,echo:.45}),y:voice([['yelp',1,1]],0,{far:1,echo:.4}),m:0,t:0};si.t-=1/60;if(si.t<0&&!!close!==!!si.m){si.m=close?1:0;si.t=2.500}
 const g=.5*Math.min(1,(24/Math.max(d,9))**1.050),k=1-clamp(rv/340,-.2,.2)*1.300,f=1800+9000/(1+d*.035);si.w.set(si.m?0:g,x/12,k,f);si.y.set(si.m?g:0,x/12,k,f)};
// the player's engine note, under the synthesised layer
let eng=null;const engine=(on,rpm,load,ev)=>{if(!A||!ready())return;if(!eng)eng={a:voice([['e1',1,1]],0,{echo:.03,rand:1}),b:voice([['e5',1,1]],0,{echo:.03,rand:1})};const v=on&&!ev?1:0,h=sm(.3,.75,rpm);eng.a.set(v*(.26+.2*load)*(1-h*.7),0,(.62+rpm*1.500)*KIT[opt.car].snd**.5,1200+rpm*7000);eng.b.set(v*(.16+.3*load)*h,0,(.55+rpm*1.050)*KIT[opt.car].snd**.5,1500+rpm*8000)};
const play=(k,g,r=1)=>{if(!A||!ready())return;const x=A.createBufferSource(),q=A.createGain(),e=A.createGain();x.buffer=B[k].b;x.playbackRate.value=r*(.93+Math.random()*.14);q.gain.value=g;e.gain.value=.5;x.connect(q);q.connect(bus);q.connect(e);e.connect(wet);x.start()};
let air=null;const weather2=(sp,rn,on)=>{if(!A||!ready())return;if(!air)air={w:voice([['wind',1,1]],0,{echo:0,rand:1}),r:voice([['rain',1,1]],0,{echo:0,rand:1})};air.w.set(on?Math.min(.55,(sp/70)**1.8*.6):0,0,.8+sp*.009,700+sp*70);air.r.set(on&&rn?.42:0,0,1,9000)};
return {play,weather2,press,honk,hush,near,siren,engine,ready,B,get on(){return !!mine}}})();

const slo=c=>AR.on?0:SL[c.idx];
// headlights: 0 off, 1 low, 2 high
const aim=(b,c)=>{const l=c.lt||0;b.intensity=l===2?5200:l?2000:0;b.angle=l===2?.36:.46;const s=Math.sin(c.rh??c.h),k=Math.cos(c.rh??c.h),y=c.ry||0;b.position.set(c.rx+s*2.2,y+.8,c.rz+k*2.2);b.target.position.set(c.rx+s*40,y+(l===2?.2:-.6),c.rz+k*40)};
const lamps=()=>{const m=me.m.ext[4].material,l=me.lt||0;m.emissiveIntensity=[.15,2.2,6][l];$('bLt').dataset.on=l};
const lightSw=()=>{if(state==='menu')return;me.lt=((me.lt||0)+1)%3;lamps();if(me.lt===2)me.flash=1.200};
const rowsOut=a=>$('res').replaceChildren(...a.map(q=>{const l=document.createElement('li');l.style.gridTemplateColumns='minmax(0,1fr) auto';for(const t of q){const e=document.createElement('span');e.textContent=t;l.append(e)}return l}));

/* ---------- damage: every car keeps front, rear, left and right wear from 0 to 100 ---------- */
const DMG=(()=>{
const PARTS={front:[[18,'Front bumper'],[36,'Headlights'],[55,'Bonnet'],[74,'Radiator'],[100,'Engine']],rear:[[18,'Rear bumper'],[36,'Tail lights'],[60,'Boot lid'],[85,'Exhaust']],left:[[14,'Left mirror'],[34,'Left door'],[58,'Left windows'],[84,'Left wheel']],right:[[14,'Right mirror'],[34,'Right door'],[58,'Right windows'],[84,'Right wheel']]};
const Z=['front','rear','left','right'],fresh=()=>({front:0,rear:0,left:0,right:0,list:[]}),total=d=>d?Math.max(d.front,d.rear,d.left,d.right)>=100?100:Math.min(99,Math.round(Math.max(d.front,d.rear,d.left,d.right)*.7+(d.front+d.rear+d.left+d.right)*.12)):0;
// loose parts
const bits=[],mB=[mat({color:0x111416,roughness:.7}),mat({color:0xbfd4da,roughness:.1,metalness:.2}),mat({color:0x8d9498,roughness:.35,metalness:.6})],gB=[box(1.35,.16,.09),box(.34,.05,.26),box(.13,.03,.1),box(.5,.05,.42)];
for(let i=0;i<46;i++){const o=new T.Mesh(gB[i<6?0:i<16?1:i<38?2:3],mB[i<6?0:i%3]);o.visible=false;o.castShadow=true;o.frustumCulled=false;bits.push({o,big:i<6,t:0,v:new T.Vector3(),w:new T.Vector3()})}let bn2=0,bg=0;
const fling=(big,p,v,paint)=>{let b;if(big)b=bits[bg++%6];else b=bits[6+bn2++%40];act.add(b.o);b.o.visible=true;b.t=9;b.o.position.copy(p);b.o.rotation.set(rnd()*6,rnd()*6,0);b.v.set(v.x+(rnd()-.5)*6,1.500+rnd()*4,v.z+(rnd()-.5)*8);b.w.set(rnd()*14-7,rnd()*14-7,rnd()*14-7);if(paint&&(big||rnd()<.4))b.o.material=paint;else b.o.material=mB[Math.floor(rnd()*3)]};
const step=(dt,floor=0)=>{for(const b of bits){if(!b.o.visible)continue;b.t-=dt;if(b.t<=0){b.o.visible=false;continue}const p=b.o.position;b.v.y-=9.8*dt;p.addScaledVector(b.v,dt);const y=(typeof floor==='function'?floor():floor)+.05;if(p.y<y){p.y=y;if(b.v.y<-1){b.v.y*=-.35;b.v.x*=.7;b.v.z*=.7;b.w.multiplyScalar(.5)}else{b.v.y=0;b.v.multiplyScalar(Math.exp(-3.5*dt));b.w.set(0,0,0);b.o.rotation.x*=.9;b.o.rotation.z*=.9}}b.o.rotation.x+=b.w.x*dt;b.o.rotation.y+=b.w.y*dt;b.o.rotation.z+=b.w.z*dt}};
// push the metal in around the point that was hit; each wrecked car gets its own copy of the mesh
const dent=(meshes,p,dir,power)=>{const R1=.75+power*.9,D=.1+power*.44,n=new T.Vector3();for(const o of meshes){if(!o||!o.geometry)continue;if(!o.userData.g0){o.userData.g0=o.geometry;o.geometry=o.geometry.clone()}const a=o.geometry.attributes.position,co=o.material?.vertexColors&&o.geometry.attributes.color?.normalized?o.geometry.attributes.color:null,n0=o.geometry.attributes.normal?.array.slice(),mk=new Uint8Array(a.count);let hit=0;for(let i=0;i<a.count;i++){n.set(a.getX(i),a.getY(i),a.getZ(i));const q=n.distanceTo(p);if(q>R1)continue;const f=(1-q/R1)**1.3,h=hash(Math.round(n.x*14),Math.round(n.y*14)+Math.round(n.z*14)*7),w=Math.sin(n.x*9.1+n.y*13.7+p.x*5)*Math.sin(n.z*8.3-n.y*11.9+p.z*3),k=D*f*(.8+.32*w+.16*h);a.setXYZ(i,n.x+dir.x*k+w*.045*f*power,n.y+dir.y*k+w*.06*f*power,n.z+dir.z*k);mk[i]=1;hit++;if(co&&f*(.5+h)>.42){const e=Math.min(1,(f*(.5+h)-.42)*2.2)*Math.min(1,power*2.4),z=co.getX(i)*(1-e)+(.2+.2*h)*e;co.setXYZ(i,z,z,z)}}if(hit){a.needsUpdate=true;if(co)co.needsUpdate=true;if(o.geometry.index){o.geometry.computeVertexNormals();if(n0){const N=o.geometry.attributes.normal;for(let i=0;i<mk.length;i++)if(!mk[i])N.setXYZ(i,n0[i*3],n0[i*3+1],n0[i*3+2])}}}}};
const mend=m=>{for(const o of m)if(o?.userData.g0){o.geometry.dispose();o.geometry=o.userData.g0;o.userData.g0=null}};
// box: half width and front/rear ends in the car's own axes; world(p) turns a car point into a scene point
const hurt=(c,zone,amt,o)=>{const d=c.dm||(c.dm=fresh()),b0=d[zone];if(amt<1.500)return [];d[zone]=Math.min(100,b0+amt);const side=zone==='left'?1:zone==='right'?-1:0,along=clamp(o.at||0,o.z0+.4,o.z1-.4),p=side?new T.Vector3(side*o.w,.65,along):new T.Vector3(clamp(o.at||0,-o.w,o.w),.62,zone==='front'?o.z1:o.z0),dir=new T.Vector3(-side,-.05,side?0:zone==='front'?-1:1);
 dent(o.mesh,p,dir,clamp(amt/70,.08,1));const w=o.world(p.clone()),got=[];for(const [lim,name] of PARTS[zone])if(b0<lim&&d[zone]>=lim){got.push(name);d.list.push(name);if(/bumper|Boot|Bonnet|door/.test(name))fling(true,w,o.v,/door|Boot|Bonnet/.test(name)?o.paint:null);if(/Headl/.test(name)&&o.head){o.head.userData.gone=true;o.head.visible=false}if(/Tail/.test(name)&&o.tail){o.tail.userData.gone=true;o.tail.visible=false}}
 if(amt>9){const n=Math.hypot(w.x-(HW.on?-me.u:me.x),w.z-(HW.on?me.s:me.z)),v=Math.min(1,amt/45)*Math.min(1,14/Math.max(n,8));SFX.play(amt>34?'g1':rnd()<.5?'g2':'g3',v*.8,amt>34?.9:1)}for(let i=0;i<Math.min(9,2+amt/8);i++)fling(false,w,o.v,o.paint);for(let i=0;i<Math.min(16,amt/3);i++)puff.add(w.x,w.y,w.z,o.v.x*.6+rnd()*8-4,1+rnd()*4,o.v.z*.6+rnd()*8-4,.07,.35+rnd()*.35,[1,.75,.35],1,9);return got};
// steam, then dark smoke, from a broken front
const smoke=(c,w,v,dt)=>{const f=c.dm?c.dm.front:0;if(f<55||Math.random()>dt*(f>85?34:18))return;const k=f>85?.16+Math.random()*.08:.82+Math.random()*.1;puff.add(w.x+Math.random()*.6-.3,w.y,w.z+Math.random()*.4-.2,v.x*.6+(Math.random()-.5)*.6,1.1+Math.random()*.7,v.z*.6,.55+Math.random()*.25,f>85?2.6:1.8,[k,k,k*1.02],f>85?.5:.32)};
/* on-screen diagram, live list and report */
const col=v=>v<14?'#e9f0f0':v<36?'#ffd34d':v<74?'#ff8a2a':'#ff2f1c',feed=[];
const tell=(who,got)=>{if(!got.length)return;const f=feed.find(a=>a.who===who&&a.t>2.6);if(f){f.l.push(...got.filter(g=>!f.l.includes(g)));f.t=4.500}else feed.push({t:4.500,who,l:[...got]});feed.sort((a,b)=>(a.who?1:0)-(b.who?1:0));while(feed.length>(H<430?1:H<520?2:4))feed.splice(1,1);draw()};
const draw=()=>{const d=me.dm||fresh();for(const z of Z)$('d-'+z).style.fill=col(d[z]);$('d-core').style.fill=d.front>=100?'#ff2f1c':'#0b3038';txt($('d-pc'),total(d)+'%');$('feed').replaceChildren(...feed.map(f=>{const e=document.createElement('div');e.textContent=(f.who||'Your car')+': '+f.l.join(', ')+' broken';if(f.who)e.className='o';return e}))};
const tick=dt=>{let ch=0;for(const f of feed)f.t-=dt;while(feed.length&&feed[0].t<0){feed.shift();ch=1}if(ch)draw()};
const report=(el,others)=>{const row=(n,d)=>{const s=document.createElement('section'),h=document.createElement('div'),a=document.createElement('b'),v=document.createElement('span'),b=document.createElement('div'),i=document.createElement('i'),p=document.createElement('p');h.className='h';a.textContent=n;const t=total(d);v.textContent=t>=95?'Destroyed':t+'% damaged';b.className='bar';i.style.width=t+'%';i.style.background=t<30?'#ffd34d':t<65?'#ff8a2a':'#ff2f1c';b.append(i);h.append(a,v);p.textContent=d.list.length?d.list.join(', '):t?'Dents and scratches':'No damage';s.append(h,b,p);return s};
 const l=others.filter(c=>c.dm&&total(c.dm)>0).sort((a,b)=>total(b.dm)-total(a.dm)).slice(0,6),h=document.createElement('h3');h.textContent='Damage report';el.replaceChildren(h,row('Your car, '+me.k.n,me.dm||fresh()),...l.map(c=>row(c.label,c.dm)))};
// circuit cars and the player
const rig=c=>{const m=c.m,k=m.k,e=m.ext;return {mesh:[...e.slice(0,4),e[6],e[7],e[8],m.hood],head:e[4],tail:e[5],paint:m.paint,w:spl(k.BT,0)[1],z0:k.BT[0][0],z1:k.BT[k.BT.length-1][0],world:p=>{m.g.updateMatrixWorld();return m.g.localToWorld(p)},v:HW.on?{x:0,z:c.v}:{x:Math.sin(c.h)*c.v,z:Math.cos(c.h)*c.v}}};
const hitCar=(c,zone,amt,at)=>{const g=hurt(c,zone,amt,{...rig(c),at});if(amt>3&&(zone==='front'||zone==='rear'))reseat(c.m,c.dm[zone]);if(c.i===0)tell('',g);else if(g.length)tell(c.name,g);if(!c.i){draw();const f=c.dm.front;$('crack').toggleAttribute('hidden',f<55||!(HW.on?opt.hcam===0:opt.cam===2));$('crack').style.opacity=f<100?.4:.8}return g};
const fix=c=>{c.dm=fresh();if(c.m){mend([...c.m.ext,c.m.hood]);reseat(c.m,0);for(const o of c.m.ext){o.userData.gone=false;o.visible=true}}};
const reset=()=>{cars.forEach(fix);feed.length=0;for(const b of bits)b.o.visible=false;$('crack').setAttribute('hidden','');draw()};
return {fresh,total,hurt,hitCar,mend,fix,reset,step,smoke,tell,tick,report,draw,dent,bits}})();

/* ---------- stunt arena: open ground, ramps and things to smash ---------- */
const AR=(()=>{
const S=new T.Scene(),RAD=128,solids=[],ramps=[];let built=false,on=false,run={};
const RP=[[0,34,0,16,7,2.6],[0,-46,Math.PI,16,7,2.6],[62,0,Math.PI/2,20,8,4],[-62,10,-Math.PI/2,20,8,4],[44,62,-2.35,13,6,1.900],[-48,-58,.8,13,6,1.900],[-40,60,2.4,12,6,1.700]];
let cone,barrel;const loose=[];
const build=()=>{built=true;S.fog=new T.Fog(0xb9c4c1,160,1200);const sk=new T.Mesh(sky.geometry,skyM);sk.frustumCulled=false;S.add(sk);S.userData.sky=sk;
 const g=new T.PlaneGeometry(900,900);g.rotateX(-Math.PI/2);{const u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getX(i)*260,u.getY(i)*260)}const gr=new T.Mesh(g,mat({map:tRoad,normalMap:tRoadN,normalScale:new T.Vector2(.5,.5),color:new T.Color(0x5c5c5e).multiplyScalar(RK),roughness:.92}));gr.receiveShadow=true;S.add(gr);
 const pt=cv(1024,1024,c=>{c.clearRect(0,0,1024,1024);c.strokeStyle='rgba(255,255,255,.8)';c.lineWidth=5;for(const r of [90,190,470]){c.beginPath();c.arc(512,512,r,0,7);c.stroke()}c.strokeStyle='rgba(242,180,0,.85)';c.setLineDash([26,20]);c.beginPath();c.arc(512,512,330,0,7);c.stroke();c.setLineDash([]);c.fillStyle='rgba(255,74,46,.9)';c.font='italic 800 88px Saira,sans-serif';c.textAlign='center';c.save();c.translate(512,512);c.rotate(Math.PI);c.fillText('ARENA',0,30);c.restore()});
 const pm2=new T.Mesh(new T.PlaneGeometry(256,256),mat({map:tex(pt),transparent:true,roughness:.8,polygonOffset:true,polygonOffsetFactor:-1}));pm2.rotation.x=-Math.PI/2;pm2.position.y=.012;pm2.receiveShadow=true;S.add(pm2);
 const wall=[],n=72;for(let i=0;i<n;i++){const a=i/n*Math.PI*2;wall.push([box(11.4,1.100,.6),i%2?'#e9e6df':'#c4251b',Math.sin(a)*RAD,.55,Math.cos(a)*RAD,0,a,0])}for(let r=0;r<7;r++)for(let i=0;i<36;i++){const a=(i+.5)/36*Math.PI*2;if(i%9===4)continue;wall.push([box(23+r*.36,.8+r*.8,2),r%2?'#a4a9a8':'#babfbd',Math.sin(a)*(RAD+7+r*2),(.8+r*.8)/2,Math.cos(a)*(RAD+7+r*2),0,a,0])}
 const w=new T.Mesh(join(wall),mV);w.castShadow=w.receiveShadow=true;S.add(w);
 const cr=[],cc=['#d8402b','#f1eee6','#2a6fb0','#e6b23a','#3d4a4e','#6fa08a','#c98f73'].map(c=>new T.Color(c));for(let i=0;i<1500;i++){const r=Math.floor(rnd()*7),k=Math.floor(rnd()*36);if(k%9===4)continue;const a=(k+rnd())/36*Math.PI*2;cr.push({x:Math.sin(a)*(RAD+7+r*2),y:1.200+r*.8,z:Math.cos(a)*(RAD+7+r*2),s:.9+rnd()*.25,c:cc[Math.floor(rnd()*7)]})}
 const im=(g,m,l,sh=1)=>{const o=new T.InstancedMesh(g,m,l.length),M=new T.Matrix4(),q=new T.Quaternion();l.forEach((a,i)=>{M.compose(new T.Vector3(a.x,a.y,a.z),q.identity(),new T.Vector3(a.s||1,a.s||1,a.s||1));o.setMatrixAt(i,M);if(a.c)o.setColorAt(i,a.c)});o.castShadow=!!sh;o.receiveShadow=true;o.frustumCulled=false;S.add(o);return o};im(cyl(.17,.25,.8,6),mat({roughness:1}),cr,0);im(new T.SphereGeometry(.15,6,5),mat({color:0x8a5a40,roughness:1}),cr.map(a=>({x:a.x,y:a.y+.55,z:a.z})),0);
 for(const [x,z,yaw,L,W2,h] of RP){ramps.push({x,z,s:Math.sin(yaw),c:Math.cos(yaw),L,W:W2/2,h});const p=[-W2/2,0,0,W2/2,0,0,-W2/2,h,L,W2/2,h,L,-W2/2,0,L,W2/2,0,L],g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute([0,0,1,0,0,3,1,3,0,0,1,0],2));g.setIndex([0,2,1,1,2,3,2,4,3,3,4,5,0,4,2,1,3,5]);const G2=g.toNonIndexed();G2.computeVertexNormals();
  const o=new T.Mesh(G2,ramps.mat||(ramps.mat=mat({side:T.DoubleSide,roughness:.7,map:tex(cv(256,256,c=>{c.fillStyle='#f2b400';c.fillRect(0,0,256,256);c.strokeStyle='#1b1d1e';c.lineWidth=26;for(let y=-40;y<300;y+=86){c.beginPath();c.moveTo(20,y+60);c.lineTo(128,y);c.lineTo(236,y+60);c.stroke()}}))})));o.position.set(x,0,z);o.rotation.y=yaw;o.castShadow=o.receiveShadow=true;S.add(o)}
 // containers and a row of old cars to jump
 const bx=(x,z,yaw,col,y=0)=>{const o=new T.Mesh(join([[box(2.5,2.6,9),col,0,1.300,0],...Array.from({length:14},(_,i)=>[box(2.56,2.3,.1),'#00000',0,1.300,-4.200+i*.64]).map(a=>(a[1]=col,a))]),mat({vertexColors:true,roughness:.6}));o.position.set(x,y,z);o.rotation.y=yaw;o.castShadow=o.receiveShadow=true;S.add(o);if(!y)solids.push({x,z,s:Math.sin(yaw),c:Math.cos(yaw),w:1.250,l:4.500,h:2.6})};
 bx(28,-28,.3,'#b2402c');bx(31.5,-29,.3,'#2d6a86');bx(29.7,-28.5,.3,'#7f8a3a',2.6);bx(-30,-20,1.200,'#0d6f86');bx(-78,60,.5,'#c98a1c');bx(80,50,-.6,'#6b4a7d');bx(84,-52,.9,'#b2402c');bx(-86,-40,0,'#3d5a47');
 for(let i=0;i<4;i++){const k=[5,2,6,4][i],m=makeCar(k,['#8d9498','#6b7f4a','#b0563a','#4a6b8a'][i],[31,8,64,19][i]);m.g.position.set(0,.02,57.500+i*2.35);m.g.rotation.y=Math.PI/2;S.add(m.g);solids.push({x:0,z:57.500+i*2.35,s:1,c:0,w:1,l:2.3,h:1.150})}
 const cl=[],bl=[];for(let i=0;i<26;i++){const a=i/26*6.283;cl.push([Math.sin(a)*47.500,Math.cos(a)*47.500])}for(let i=0;i<14;i++)cl.push([20,-95+i*7]);for(let i=0;i<12;i++)bl.push([-20+(i%6)*1.050,-78+Math.floor(i/6)*1.050]);for(let i=0;i<15;i++)bl.push([70+(i%5)*1.050,-20+Math.floor(i/5)*1.050]);for(let i=0;i<10;i++)bl.push([-95+rnd()*6,10+rnd()*8]);
 const cg=join([[new T.ConeGeometry(.2,.7,12),'#ff5a1f',0,.38,0],[cyl(.115,.145,.12,12),'#f4f1ea',0,.42,0],[box(.44,.05,.44),'#ff5a1f',0,.03,0]]),bg=join([[cyl(.36,.36,1,16),'#c4251b',0,.5,0],[cyl(.37,.37,.2,16),'#f4f1ea',0,.5,0]]);cone=im(cg,mV,cl.map(()=>({x:0,y:0,z:0})));barrel=im(bg,mV,bl.map(()=>({x:0,y:0,z:0})));cl.forEach(([x,z],i)=>loose.push({im:cone,i,x0:x,z0:z,r:.3,m:0}));bl.forEach(([x,z],i)=>loose.push({im:barrel,i,x0:x,z0:z,r:.42,m:1}));
 const su=new T.DirectionalLight(0xffe2b8,3.6),he=new T.HemisphereLight(0xbfd8ee,0x6b6a45,.75),bm=new T.SpotLight(0xfff0d2,0,190,.42,.75,1.700);su.castShadow=true;su.shadow.mapSize.set(1536,1536);{const c=su.shadow.camera;c.left=c.bottom=-46;c.right=c.top=46;c.near=20;c.far=260;su.shadow.bias=-.0004;su.shadow.normalBias=.05}S.add(su,su.target,he,bm,bm.target);Object.assign(S.userData,{su,he,bm})};
const height=(x,z)=>{let h=0;for(const r of ramps){const dx=x-r.x,dz=z-r.z,l=dx*r.s+dz*r.c,w=dx*r.c-dz*r.s;if(l>=0&&l<=r.L&&Math.abs(w)<r.W)h=Math.max(h,r.h*l/r.L)}return h};
const M=new T.Matrix4(),Q=new T.Quaternion(),E=new T.Euler(),one=new T.Vector3(1,1,1);
const put=o=>{M.compose(V.set(o.x,o.y,o.z),Q.setFromEuler(E.set(o.rx,0,o.rz)),one);o.im.setMatrixAt(o.i,M);o.im.instanceMatrix.needsUpdate=true};
const start=()=>{if(!built)build();on=true;act=S;S.add(me.m.g,puff.o,skid.o);S.environment=scene.environment;const u=S.userData;u.su.color.copy(sun.color);u.su.intensity=sun.intensity;u.he.color.copy(hemi.color);u.he.groundColor.copy(hemi.groundColor);u.he.intensity=hemi.intensity;S.fog.color.copy(scene.fog.color);u.bm.visible=!!opt.night;for(const o of loose){Object.assign(o,{x:o.x0,z:o.z0,y:0,rx:0,rz:0,vx:0,vy:0,vz:0,mv:false,hit:false});put(o)}
 Object.assign(me,{x:0,z:-8,px:0,pz:-8,y:0,ry:0,h:0,ph:0,vx:0,vz:0,v:0,vy:0,air:0,pt:0,d:0,idx:0,nos:.7});run={score:0,t:120,smash:0,best:0,jumps:0,over:false,drift:0};document.body.dataset.ar=1};
const stop=()=>{if(!on)return;on=false;act=scene;scene.add(me.m.g,puff.o,skid.o);delete document.body.dataset.ar;me.air=0;me.pt=0};
// returns true while flying
const fly=(c,dt)=>{if(!c.air)return false;c.air+=dt;c.vy-=9.81*dt;c.x+=c.vx*dt;c.z+=c.vz*dt;c.y+=c.vy*dt;c.h=wrapA(c.h-c.r*dt*.5);c.pt=mix(c.pt,clamp(Math.atan2(c.vy,Math.hypot(c.vx,c.vz)+4),-.4,.5),1-Math.exp(-1.800*dt));c.slip=0;c.drift=false;c.stunt=true;c.spin=c.burnout=false;tank(c,false,dt);
 const g=height(c.x,c.z);if(c.y<=g){const p=-c.vy;c.y=g;hit=Math.max(hit,Math.min(1,p/9));thud(Math.min(1,.25+p/10));buzz(50);c.m.pv+=p*.25;if(p>8.500)DMG.hitCar(c,'front',(p-8)*7,0);if(c.air>.55){run.jumps++;run.best=Math.max(run.best,c.air);const s=Math.round(c.air*c.air*400);run.score+=s;c.nos=Math.min(1,c.nos+.25);say((c.air>1.500?'Huge air ':'Air ')+c.air.toFixed(1)+' s  +'+s,1.500)}for(let i=0;i<10;i++)puff.add(c.x+rnd()*2-1,c.y+.15,c.z+rnd()*3-1.500,c.vx*.4,.7,c.vz*.4,.5,.9,[.75,.73,.7],.3);c.air=0;c.vy=0}solid(c,dt);return true};
const solid=(c,dt)=>{const s=Math.sin(c.h),k=Math.cos(c.h),push=(nx,nz,ov,lz,mv)=>{c.x+=nx*ov;c.z+=nz*ov;const vn=c.vx*nx+c.vz*nz;if(vn<0){c.vx-=nx*vn*1.250;c.vz-=nz*vn*1.250;const lf=nx*s+nz*k,p=-vn;if(p>2&&c.hitT<=0)DMG.hitCar(c,Math.abs(lf)>.6?(lf<0?'front':'rear'):(nx*k-nz*s>0?'right':'left'),Math.min(60,p*2.100),0);if(p>.8)bump(c,p,c.x-nx,c.z-nz);if(Math.abs(lf)<.95)c.h=wrapA(c.h+(nx*k-nz*s>0?1:-1)*Math.min(.05,p*.01)*(lz>0?1:-1))}};
 for(const lz of [1.300,-1.300]){const x=c.x+s*lz,z=c.z+k*lz,r=Math.hypot(x,z);if(r>RAD-1.300)push(-x/r,-z/r,r-RAD+1.300,lz);
  for(const o of solids){if(c.y>o.h-.35)continue;const dx=x-o.x,dz=z-o.z,l=dx*o.s+dz*o.c,w=dx*o.c-dz*o.s,cl2=clamp(l,-o.l,o.l),cw=clamp(w,-o.w,o.w),el=l-cl2,ew=w-cw,d=Math.hypot(el,ew);if(d<1&&d>1e-4){const nl=el/d,nw=ew/d;push(nl*o.s+nw*o.c,nl*o.c-nw*o.s,1-d,lz)}else if(d<=1e-4){const a=o.w-Math.abs(w)+1,sg=Math.sign(w)||1;push(o.c*sg,-o.s*sg,a,lz)}}
  if(c.y<1)for(const o of loose){const dx=o.x-x,dz=o.z-z,d=Math.hypot(dx,dz);if(d<.95+o.r&&o.y<1){const n=1/Math.max(d,.1),sp=Math.hypot(c.vx,c.vz);if(sp<.5)continue;o.mv=true;o.vx=c.vx*.9+dx*n*sp*.35;o.vz=c.vz*.9+dz*n*sp*.35;o.vy=1.500+sp*.12*(.5+rnd());o.wx=rnd()*16-8;o.wz=rnd()*16-8;o.x+=dx*n*.2;o.z+=dz*n*.2;if(!o.hit){o.hit=true;run.smash++;run.score+=o.m?60:30;thud(o.m?.5:.2);if(o.m){c.vx*=.985;c.vz*=.985}}}}}};
const post=(c,dt)=>{const g=height(c.x,c.z),up=(g-c.y)/dt;if(g-c.y>.55){const s=Math.sign(c.v)||1;c.x-=c.vx*dt*2;c.z-=c.vz*dt*2;const p=Math.hypot(c.vx,c.vz);c.vx*=-.3;c.vz*=-.3;if(p>2){DMG.hitCar(c,s>0?'front':'rear',Math.min(60,p*2.100),0);bump(c,p,c.x,c.z)}}else if(g<c.y-.12&&c.vy>-1){c.air=.001}else{c.vy=up;c.y=g;const f=height(c.x+Math.sin(c.h)*1.300,c.z+Math.cos(c.h)*1.300),b=height(c.x-Math.sin(c.h)*1.300,c.z-Math.cos(c.h)*1.300);c.pt=mix(c.pt,f<b&&b>.5?c.pt:Math.atan2(f-b,2.6),1-Math.exp(-14*dt))}
 if(!c.air&&g===0&&Math.abs(c.vy)<.01)c.vy=0;solid(c,dt)};
const roll=dt=>{for(const o of loose)if(o.mv){o.vy-=9.81*dt;o.x+=o.vx*dt;o.y+=o.vy*dt;o.z+=o.vz*dt;o.rx+=o.wx*dt;o.rz+=o.wz*dt;const R0=Math.hypot(o.x,o.z);if(R0>RAD-.8){o.vx*=-.4;o.vz*=-.4;o.x*=(RAD-1)/R0;o.z*=(RAD-1)/R0}if(o.y<0){o.y=0;o.vy*=-.35;const f=Math.exp(-3*dt*8);o.vx*=f;o.vz*=f;o.wx*=.8;o.wz*=.8;if(Math.hypot(o.vx,o.vz)<.25){o.mv=false;o.rx=Math.PI/2;o.rz=rnd()*6;o.y=o.m?.36:.2}}put(o)}};
const tick=dt=>{if(run.over)return;run.t-=dt;const c=me;if((c.drift||c.spin)&&!c.air){const a=c.slip*dt*(c.spin?14:22);run.score+=a;run.drift+=a}if(c.stunt&&!c.air)run.score+=dt*45;if(run.t<=0){run.over=true;run.t=0;end()}};
const end=()=>{const c=Math.round(run.score/18),rec=run.score>(opt.best.ar||0);opt.coins+=c;if(rec)opt.best.ar=Math.round(run.score);save();clear();$('dT').textContent=Math.round(run.score).toLocaleString('en')+' points';$('dS').textContent=rec?'New arena record':'Arena record '+(opt.best.ar||0).toLocaleString('en');rowsOut([['Longest jump',run.best.toFixed(1)+' s'],['Jumps',run.jumps],['Things smashed',run.smash],['Drift points',Math.round(run.drift)],['Coins earned','+'+c]]);DMG.report($('rep'),[]);$('done').scrollTop=0;$('done').hidden=false;$('hud').hidden=true};
const light=()=>{if(!built||!on)return;const u=S.userData;u.sky.position.copy(cam.position);V.set(Math.round(me.rx*2)/2,0,Math.round(me.rz*2)/2);u.su.target.position.copy(V);u.su.position.copy(V).addScaledVector(SUN,130);aim(u.bm,me)};
return {solids,S,start,stop,fly,post,roll,tick,light,height,get on(){return on},run:()=>run,ramps}})();

/* ---------- highway: a straight road that the shader bends, so it never ends.
   u = metres to the driver's right of the road centre (world x = -u), z = distance driven ---------- */
const HW=(()=>{
const S=new T.Scene();S.fog=new T.Fog(0xffffff,150,900);
const LANE=[-5.4,-1.8,1.8,5.4],EDGE=8.7,CH=600,LONG=1100;
const TH3={
 coast:{top:'#2a67ad',hor:'#c3d2d3',gr:'#7d7a55',sunC:'#ffe7c4',sun:[.55,.62,-.45],si:3.5,hi:1.25,hemi:['#c4dcf0','#6f6c48'],fog:'#bccaca',f:[180,950],exp:.92,hill:'#7f9488',ground:[.38,.43,.18],stars:0,cl:1},
 desert:{top:'#47508c',hor:'#f2a56c',gr:'#8a5a3a',sunC:'#ff9c55',sun:[-.62,.2,.6],si:3.3,hi:.75,hemi:['#d8a898','#8a5c3e'],fog:'#dfa078',f:[140,900],exp:.95,hill:'#a5624a',ground:[1.15,.78,.5],stars:0,cl:.7},
 city:{top:'#5d84ad',hor:'#cad3d8',gr:'#5a5e62',sunC:'#fff0dc',sun:[.5,.72,-.4],si:3.3,hi:1.9,hemi:['#d5e0ec','#76716a'],fog:'#b9c3c9',f:[150,820],exp:.92,hill:'#8d99a2',ground:[.42,.44,.46],stars:0,cl:.8}};
TH3.village={top:'#2f74b8',hor:'#cfe0d8',gr:'#6f7a45',sunC:'#fff0cf',sun:[-.5,.66,-.45],si:3.4,hi:.9,hemi:['#c8e0f0','#67703f'],fog:'#c4d3c8',f:[170,900],exp:.92,hill:'#86a08a',ground:[.36,.52,.15],stars:0,cl:1};
TH3.snow={top:'#6f9cc9',hor:'#dde7ee',gr:'#b9c4cc',sunC:'#fff1dc',sun:[.6,.42,.4],si:2.700,hi:1.050,hemi:['#d6e4f2','#a9b4bf'],fog:'#d3dde5',f:[110,720],exp:.86,hill:'#c3d2de',ground:[1.250,1.330,1.420],stars:0,cl:.9};
const dark=t=>t.stars?t:{...t,top:'#050a1a',hor:'#223049',gr:'#0b0e14',sunC:'#9fb4dc',si:1.100,hi:2.300,hemi:['#5b6f9c','#45413a'],fog:'#19212f',f:[70,620],exp:1.250,hill:'#0f1724',stars:1,cl:.3,ground:t.ground.map(v=>v*.85)};
/* sky */
const U={top:{value:new T.Color()},hor:{value:new T.Color()},gr:{value:new T.Color()},sc:{value:new T.Color()},sun:{value:new T.Vector3()},st:{value:0},cl:{value:1}};
const skM=new T.ShaderMaterial({uniforms:U,side:T.BackSide,depthWrite:false,fog:false,vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec3 d;uniform vec3 top,hor,gr,sc,sun;uniform float st,cl;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=0.,s=.5;for(int i=0;i<5;i++){a+=s*n(p);p=p*2.07+3.1;s*=.5;}return a;}
void main(){vec3 v=normalize(d);float y=max(v.y,0.),s=max(dot(v,sun),0.);vec3 c=mix(hor,top,pow(y,.5));c+=sc*(1.-st*.8)*(.3*pow(s,5.)+.55*pow(s,70.));
vec2 q=v.xz/(y+.14);float k=smoothstep(.46,.8,fb(q*1.2))*smoothstep(.02,.18,y)*cl;c=mix(c,mix(sc,hor,.35)*(1.05-.3*fb(q*2.4+4.)),k*.8);c+=sc*12.*smoothstep(.9991,.9996,s)*(1.-k)*(1.-st*.75);
vec2 g=floor(vec2(atan(v.x,v.z)*150.,v.y*170.));c+=st*step(.9965,h(g))*smoothstep(.05,.4,y)*(.4+.6*h(g+7.));if(v.y<0.)c=mix(c,gr,smoothstep(0.,-.06,v.y));gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
#include <colorspace_fragment>
}`});
const dome=new T.Mesh(new T.SphereGeometry(3000,32,20),skM);dome.frustumCulled=false;S.add(dome);
const hillG=new T.BufferGeometry();{const p=[],ix=[],M=220;for(let i=0;i<=M;i++){const a=i/M*Math.PI*2,q=i%M,h=70+170*fbm(8+3.2*Math.cos(q/M*6.283),8+3.2*Math.sin(q/M*6.283))**1.6+22*noise(q*.35,2);p.push(Math.sin(a)*2300,-60,Math.cos(a)*2300,Math.sin(a)*2300,h,Math.cos(a)*2300);if(i<M)ix.push(i*2,i*2+1,i*2+2,i*2+1,i*2+3,i*2+2)}hillG.setAttribute('position',new T.Float32BufferAttribute(p,3));hillG.setIndex(ix)}
const hillM=new T.MeshBasicMaterial({side:T.DoubleSide,fog:false}),hills=new T.Mesh(hillG,hillM);hills.frustumCulled=false;S.add(hills);const alps=HB2.alps();S.add(alps);
{hillM.fog=false;hillM.onBeforeCompile=q=>{q.vertexShader='varying vec3 vHp;\n'+q.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvHp=position;');
 q.fragmentShader='varying vec3 vHp;\nfloat hh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float hn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y);}float hf(vec2 p){return hn(p)*.5+hn(p*2.1+3.)*.27+hn(p*4.3+7.)*.15+hn(p*9.1)*.08;}\n'+q.fragmentShader.replace('#include <color_fragment>',`#include <color_fragment>
{float a=atan(vHp.x,vHp.z)*40.,y=vHp.y*.022;vec2 p=vec2(a+y*.35,y);float e=.16,h0=hf(p),dx=hf(p+vec2(e,0.))-h0,dy=hf(p+vec2(0.,e))-h0;
float li=clamp(.5+dx*2.6-dy*1.3,0.,1.),fo=smoothstep(.42,.62,hf(p*2.3+11.));vec3 c=diffuseColor.rgb;vec3 lit=mix(c*vec3(.58,.68,.6),c*vec3(1.06,1.05,.92),li);lit=mix(lit,lit*vec3(.72,.86,.7),fo*.6);
float hz=1.-smoothstep(-20.,190.,vHp.y);diffuseColor.rgb=mix(lit,c*1.12+.05,.32+.5*hz);}`)};}
const sun=new T.DirectionalLight(0xffffff,3),hemi=new T.HemisphereLight(0xffffff,0x888888,1);sun.castShadow=true;S.add(sun,sun.target,hemi);
{const c=sun.shadow.camera;c.left=c.bottom=-44;c.right=c.top=44;c.near=20;c.far=260;sun.shadow.bias=-.0005;sun.shadow.normalBias=.05;sun.shadow.mapSize.set(1536,1536)}
const beam=new T.SpotLight(0xeef2ff,1250,170,.36,.62,1.6);S.add(beam,beam.target);
/* road, ground, rail: long strips that jump forward by one pattern length */
const WG=new T.Group();S.add(WG);const strips=[],strip=(x0,x1,y0,y1,per,uv,m,nx=1,re=1)=>{const n=Math.round((LONG+100)/per),g=new T.PlaneGeometry(1,1,nx,n),p=g.attributes.position,t=g.attributes.uv;for(let i=0;i<p.count;i++){const a=p.getX(i)+.5,z=(p.getY(i)+.5)*n*per-100;p.setXYZ(i,mix(x0,x1,a),mix(y0,y1,a),z);t.setXY(i,uv[2]?a:mix(x0,x1,a)/uv[0],z/uv[1])}g.computeVertexNormals();const o=new T.Mesh(g,m);o.frustumCulled=false;o.receiveShadow=!!re;o.userData.per=per;WG.add(o);strips.push(o);return o};
const mR=mat({map:tRoad,normalMap:tRoadN,normalScale:new T.Vector2(.6,.6),color:0x55565a,roughness:.88,envMapIntensity:.5}),mG=mat({map:tGrass,roughness:1,envMapIntensity:.4}),mW=mat({color:0xdedcd2,roughness:.6}),mY=mat({color:0xe2ac25,roughness:.6}),mRl=mat({map:tRail,metalness:.35,roughness:.45,side:T.DoubleSide});
// tyres polish two tracks in every lane, oil darkens the middle, and old patches break up the tiling
mR.onBeforeCompile=q=>{bendV(q);q.vertexShader='varying vec2 vRd;\n'+q.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvRd=geo.x*(modelMatrix*vec4(position,1.)).xz+vec2(0.,geo.y);');q.fragmentShader='varying vec2 vRd;\nfloat rh(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float rn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(rh(i),rh(i+vec2(1,0)),f.x),mix(rh(i+vec2(0,1)),rh(i+vec2(1,1)),f.x),f.y);}\n'+q.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nfloat rl=mod(-vRd.x+7.2,3.6)-1.8,rz=mod(vRd.y,4000.),rw=rn(vec2(vRd.x*.35,rz*.045)),rt2=exp(-pow((abs(rl)-.8)/.3,2.));diffuseColor.rgb*=(.84+.3*rw)*(1.-.2*rt2*(.6+.4*rn(vec2(vRd.x*2.,rz*.12))))*(1.-.1*exp(-rl*rl*14.));').replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor-=.16*rt2+.06*rw;')};
roadNoise(mR);groundNoise(mG);strip(EDGE+.6,-EDGE-.6,0,0,20,[3,3],mR,8);strip(700,EDGE+.4,-3,-.03,20,[4,4],mG,8);const right=strip(-EDGE-.4,-700,-.03,-3,20,[4,4],mG,8);
for(const x of [EDGE+.35,-EDGE-.35])strip(x,x,.86,.44,10,[1,1,1],mRl);{for(const o of strips.slice(-2)){const t=o.geometry.attributes.uv;for(let i=0;i<t.count;i++){const v=t.getX(i);t.setXY(i,.5,v)}}}
const marks=(xs,m,dash)=>{const p=[],ix=[];for(const x of xs)for(let z=-96;z<LONG;z+=dash?12:20){const l=dash?4.500:20,b=p.length/3;for(const [dx,dz] of [[.07,0],[-.07,0],[.07,l],[-.07,l]])p.push(x+dx,.015,z+dz);ix.push(b,b+2,b+1,b+1,b+2,b+3)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();if(g.attributes.normal.getY(0)<0){g.setIndex(ix.map((_,i)=>ix[i-i%3+2-i%3]));g.computeVertexNormals()}const o=new T.Mesh(g,m);o.frustumCulled=false;o.receiveShadow=true;o.userData.per=dash?12:20;WG.add(o);strips.push(o);return o};
marks([7.500,-7.500],mW);marks([3.600,-3.600],mW,1);const mid1=marks([0],mW,1),mid2=marks([.13,-.13],mY);
const sea=new T.Mesh(new T.PlaneGeometry(1600,3000,1,90),(m=>(waterize(m,1),m))(mat({color:0x0d5a68,roughness:.16,metalness:.1,normalMap:tWave})));sea.rotation.x=-Math.PI/2;WG.add(sea);
const flakes=(()=>{const p=[];for(let i=0;i<1500;i++)p.push(rnd(),rnd(),rnd());const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));const o=new T.Points(g,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{t:{value:0},o:{value:new T.Vector3()},v:{value:0},H:{value:800}},vertexShader:'uniform float t,H,v;uniform vec3 o;varying float a;void main(){vec3 p=position*46.;p.y-=t*2.2;p.x+=sin(t*.7+position.z*40.)*1.2;p=mod(p-o,46.)-23.+o;vec4 m=viewMatrix*vec4(p,1.);a=smoothstep(1.2,4.,-m.z)*smoothstep(23.,14.,length(m.xyz));gl_PointSize=min(.075*H/max(1.,-m.z),14.);gl_Position=projectionMatrix*m;}',fragmentShader:'varying float a;void main(){float r=length(gl_PointCoord-.5)*2.;gl_FragColor=vec4(1.,1.,1.,a*.85*(1.-smoothstep(.4,1.,r)));}'}));o.frustumCulled=false;S.add(o);return o})();
/* scenery chunks */
const inst=(g,m,l,cast=1)=>{const o=new T.InstancedMesh(g,m,Math.max(1,l.length)),M=new T.Matrix4(),q=new T.Quaternion(),e=new T.Euler();l.forEach((a,i)=>{const s=a.s||1;M.compose(new T.Vector3(a.x,a.y||0,a.z),q.setFromEuler(e.set(0,a.r||0,0)),new T.Vector3(a.sx||s,a.sy||s,a.sz||a.sx||s));o.setMatrixAt(i,M);if(a.c)o.setColorAt(i,a.c)});o.count=l.length;o.castShadow=!!cast;o.receiveShadow=true;o.frustumCulled=false;return o};
const spread=(n,a,b,f)=>Array.from({length:n},()=>{const s=rnd()<.5?1:-1;return f(s*(a+(b-a)*rnd()**1.6),rnd()*CH)}).filter(Boolean),tone=()=>new T.Color().setHSL(.17+rnd()*.08,.16,.75+rnd()*.23);
const sign=(t,u)=>{const g=new T.Group(),f=tex(cv(1024,256,(c,w,h)=>{c.fillStyle='#0c6b45';c.fillRect(0,0,w,h);c.strokeStyle='#fff';c.lineWidth=8;c.strokeRect(12,12,w-24,h-24);c.fillStyle='#fff';c.textBaseline='middle';c.font='700 92px Saira,sans-serif';c.fillText(t,56,90);c.font='600 64px Saira,sans-serif';c.fillText(u,56,184);c.font='800 130px Saira,sans-serif';c.textAlign='right';c.fillText('\u2191',w-70,130)}));
 const b=new T.Mesh(join([[box(.35,7.4,.35),'#7c858a',EDGE+1.200,3.6,0],[box(.35,7.4,.35),'#7c858a',-EDGE-1.200,3.6,0],[box(2*EDGE+2.8,.3,.3),'#7c858a',0,7.2,0],[box(2*EDGE+2.8,.2,.2),'#7c858a',0,6.1,0]]),mV);b.castShadow=true;b.frustumCulled=false;const s=new T.Mesh(new T.PlaneGeometry(8,2),mat({map:f,roughness:.6,emissive:0xffffff,emissiveMap:f,emissiveIntensity:.18}));s.rotation.y=Math.PI;s.position.set(3.500,6.7,-.25);s.frustumCulled=false;g.add(b,s);return g};
const tWinN=tex(cv(256,512,(g)=>{g.fillStyle='#0a0c12';g.fillRect(0,0,256,512);for(let y=0;y<32;y++)for(let x=0;x<16;x++)if(rnd()<.26){const w=rnd();g.fillStyle=w<.6?'#ffd48a':w<.85?'#fff2d4':'#a8cfff';g.globalAlpha=.35+rnd()*.65;g.fillRect(x*16+3,y*16+3,10,9)}g.globalAlpha=1}));
const glowT=new T.CanvasTexture(cv(64,64,g=>{const l=g.createRadialGradient(32,32,0,32,32,32);l.addColorStop(0,'rgba(255,205,130,.55)');l.addColorStop(1,'rgba(255,190,110,0)');g.fillStyle=l;g.fillRect(0,0,64,64)}));
const lampG=join([[cyl(.09,.14,8.500,8),'#6d767b',0,4.2,0],[box(2.4,.1,.12),'#6d767b',-1.100,8.4,0]]),headG=box(.8,.08,.3);headG.translate(-2.1,8.33,0);
const bare=l=>l.map(({c,...a})=>a);
/* ---------- Team A: city facades. Four building types in one atlas: glass curtain wall, concrete offices,
   brick flats, dark glass tower. Windows are laid out in each building's own space, so they keep
   their size on every building, glass reflects the sky, and at night only some offices are lit. ---------- */
const CITYA=(()=>{const TW=256,TH=512,C=8,F=16,cw=TW/C,fh=TH/F;
 const P=[{wall:'#a9b4bd',glass:['#4d6c84','#b3c8d6'],frame:'#c9d1d6',glassW:.92,glassH:.78,slab:'#55606a'},
  {wall:'#c9bea9',glass:['#24303a','#71899a'],frame:'#9d9586',glassW:.56,glassH:.56,slab:'#b3a892'},
  {wall:'#8a5a46',glass:['#1f2a33','#5e7584'],frame:'#e0d8cc',glassW:.42,glassH:.52,slab:'#74493a',balc:1},
  {wall:'#3c434a',glass:['#26343e','#6f8a9a'],frame:'#4a525a',glassW:.96,glassH:.86,slab:'#22272c'}];
 let R0=1;const r=()=>{R0=(R0*16807)%2147483647;return R0/2147483647};
 const atlas=f=>{const c=document.createElement('canvas');const Z=opt.q>0?4:2;c.width=TW*4*Z;c.height=TH*Z;const g=c.getContext('2d');g.scale(Z,Z);P.forEach((p,i)=>{g.save();g.translate(i*TW,0);f(g,p,i);g.restore()});return c};
 const win=(p,x,y)=>{const w=cw*p.glassW,h=fh*p.glassH;return [x*cw+(cw-w)/2,y*fh+(fh-h)*.42,w,h]};
 const col=atlas((g,p)=>{g.fillStyle=p.wall;g.fillRect(0,0,TW,TH);
  for(let y=0;y<F;y++){g.fillStyle=p.slab;g.fillRect(0,y*fh+fh-3,TW,3);
   for(let x=0;x<C;x++){const [a,b,w,h]=win(p,x,y),l=g.createLinearGradient(0,b,0,b+h),k=.85+r()*.3;l.addColorStop(0,p.glass[1]);l.addColorStop(.55,p.glass[0]);l.addColorStop(1,p.glass[0]);
    g.fillStyle=p.frame;g.fillRect(a-1.5,b-1.5,w+3,h+3);g.fillStyle=l;g.globalAlpha=k;g.fillRect(a,b,w,h);g.globalAlpha=1;
    if(r()<.3){g.fillStyle='rgba(230,226,214,.55)';g.fillRect(a,b,w,h*(.2+r()*.5))}   // blinds
    g.fillStyle=p.frame;g.fillRect(a+w/2-.75,b,1.5,h);
    if(p.balc&&y%2==0){g.fillStyle='#d8d2c6';g.fillRect(a-3,b+h-2,w+6,3);g.fillStyle='rgba(30,30,30,.35)';for(let q=0;q<5;q++)g.fillRect(a-2+q*(w+4)/4,b+h*.62,1,h*.38)}}}
  g.fillStyle='rgba(0,0,0,.18)';for(let i=0;i<60;i++)g.fillRect(r()*TW,r()*TH,1+r()*2,4+r()*14)});
 const rm=atlas((g,p)=>{g.fillStyle='rgb(0,220,0)';g.fillRect(0,0,TW,TH);for(let y=0;y<F;y++)for(let x=0;x<C;x++){const [a,b,w,h]=win(p,x,y);g.fillStyle='rgb(0,22,170)';g.fillRect(a,b,w,h)}});
 const em=atlas((g,p,i)=>{g.fillStyle='#000';g.fillRect(0,0,TW,TH);
  for(let y=0;y<F;y++){const busy=r()<.45;for(let x=0;x<C;x++){if(r()>(busy?.42:.07))continue;const [a,b,w,h]=win(p,x,y),warm=r(),c=warm<.6?[255,196,120]:warm<.88?[255,232,190]:[190,220,255],l=g.createRadialGradient(a+w/2,b+h*.4,1,a+w/2,b+h*.4,w*.8),k=.45+r()*.55;
   l.addColorStop(0,`rgba(${c},${k})`);l.addColorStop(1,`rgba(${c},${k*.35})`);g.fillStyle=l;g.fillRect(a,b,w,h)}}});
 const T3=(c,srgb)=>{const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.ClampToEdgeWrapping;t.anisotropy=8;if(srgb)t.colorSpace=T.SRGBColorSpace;return t};
 const m=new T.MeshStandardMaterial({color:0xffffff,map:T3(col,1),roughnessMap:T3(rm),metalnessMap:T3(rm),roughness:1,metalness:.55,emissive:0xffffff,emissiveMap:T3(em,1),emissiveIntensity:0,envMapIntensity:1.15});
 m.onBeforeCompile=q=>{bendV(q);
  q.vertexShader='varying vec2 vF;varying float vP,vR;\n'+q.vertexShader.replace('#include <fog_vertex>',`#include <fog_vertex>
  {vec4 lp=instanceMatrix*vec4(position,1.);vec3 ln=normalize(mat3(instanceMatrix)*normal);vec3 ip=instanceMatrix[3].xyz;float hs=fract(sin(dot(ip.xz,vec2(12.9898,78.233)))*43758.5453);
   vP=floor(hs*3.999);vR=step(.5,ln.y);float u=abs(ln.x)>.5?lp.z:lp.x;vF=vec2(u/24.+floor(hs*97.)*.125,(lp.y-ip.y)/56.+floor(hs*31.)*.0625);}`);
  q.fragmentShader='varying vec2 vF;varying float vP,vR;\n'+q.fragmentShader.replace('void main() {','void main() {\n vec2 fuv=vec2((clamp(fract(vF.x),.002,.998)+vP)*.25,clamp(fract(vF.y),.002,.998)),gx=dFdx(vF)*vec2(.25,1.),gy=dFdy(vF)*vec2(.25,1.);')
   .replace('#include <map_fragment>','diffuseColor*=textureGrad(map,fuv,gx,gy);if(vR>.5)diffuseColor.rgb=vec3(.16,.165,.17);')
   .replace('#include <roughnessmap_fragment>','float roughnessFactor=roughness*mix(textureGrad(roughnessMap,fuv,gx,gy).g,.92,vR);')
   .replace('#include <metalnessmap_fragment>','float metalnessFactor=metalness*mix(textureGrad(metalnessMap,fuv,gx,gy).b,0.,vR);')
   .replace('#include <emissivemap_fragment>','totalEmissiveRadiance*=textureGrad(emissiveMap,fuv,gx,gy).rgb*(1.-vR);')};
 // plant rooms, water tanks and aerials on the roofs
 const roof=list=>{const l=[];for(const a of list){const n=1+(r()*3|0);for(let i=0;i<n;i++)l.push({x:a.x+(r()-.5)*a.sx*.55,y:a.sy,z:a.z+(r()-.5)*a.sz*.55,sx:2+r()*4,sy:1.2+r()*2.6,sz:2+r()*4})}return l};
 const roofM=new T.MeshStandardMaterial({color:0x6f747a,roughness:.85});roofM.onBeforeCompile=q=>bendV(q);
 return {m,roof,roofM,night(v){m.emissiveIntensity=v?.8:0}}})();
/* ---------- Team A: rain on the highway. Grey sky and haze, a darker shiny road, falling streaks
   around the camera and spray thrown up by every car. ---------- */
const RAINA=(()=>{const n=1700,p=new Float32Array(n*6),e=new Float32Array(n*2);
 for(let i=0;i<n;i++){const x=(Math.random()-.5)*44,y=Math.random()*22,z=(Math.random()-.5)*60;p.set([x,y,z,x,y,z],i*6);e[i*2]=0;e[i*2+1]=1}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('e',new T.BufferAttribute(e,1));
 const u={t:{value:0},o:{value:new T.Vector3()},w:{value:new T.Vector3()},a:{value:.32}};
 const m=new T.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,fog:false,
  vertexShader:`attribute float e;uniform float t;uniform vec3 o,w;varying float vE;void main(){
   vec3 q=vec3(mod(position.x-o.x,44.)-22.+o.x,o.y-8.+mod(position.y-t*17.,22.),mod(position.z-o.z,60.)-15.+o.z);
   q+=vec3(0.,17.,w.z*.55)*.03*e;vE=e;gl_Position=projectionMatrix*viewMatrix*vec4(q,1.);}`,
  fragmentShader:`uniform float a;varying float vE;void main(){gl_FragColor=vec4(.78,.82,.86,a*(1.-vE*.7));}`});
 const o=new T.LineSegments(g,m);o.frustumCulled=false;o.visible=false;o.renderOrder=5;
 let on=0,base=null,sp=0;
 const apply=(S,U,sun,hemi,mR,mG)=>{
  if(!base)base={roughness:mR.roughness,env:mR.envMapIntensity,ns:mR.normalScale.x};
  on=!!opt.wet;o.visible=on;if(!o.parent)S.add(o);
  mR.roughness=on?.32:base.roughness;mR.envMapIntensity=on?1.25:base.env;mR.normalScale.setScalar(on?.25:base.ns);
  if(!on)return;const nt=!!opt.night||U.st.value>.5;u.a.value=nt?.1:.16;const grey=new T.Color(nt?0x1a2027:0x8d979d);
  U.top.value.lerp(new T.Color(nt?0x0b0f15:0x5b6670),.85);U.hor.value.lerp(grey,.8);U.sc.value.multiplyScalar(.2);U.cl.value=1;
  S.fog.color.lerp(grey,.85);S.fog.near*=.35;S.fog.far*=.55;sun.intensity*=.28;hemi.intensity*=1.15;
  mR.color.multiplyScalar(.72);mG.color.multiplyScalar(.8)};
 // call every frame; px,pz is the player, cars is the traffic list
 const step=(d,cam,me,fleet,puff)=>{if(!on)return;u.t.value+=d;u.o.value.copy(cam.position);u.w.value.set(0,0,me.v);
  sp+=d*60;if(sp<1)return;sp=0;
  const spray=(x,z,v,dir)=>{if(v<9)return;const k=Math.min(1,v/40);for(const s of [1,-1])puff.add(x+s*.85,.2,z-dir*2.1,(Math.random()-.5)*1.4,.4+Math.random()*.6,v*dir*.6,.45,1.4+k*1.8,[.74,.77,.8],.055*k)};
  spray(-me.u,me.s,me.v,1);for(const c of fleet)if(c.on&&c.g.visible&&Math.abs(c.s-me.s)<90)spray(-c.u,c.s,Math.abs(c.v),c.dir||1)};
 return {o,apply,step,get on(){return on}}})();
// chimney smoke from the houses near you, tyre smoke and a puff of exhaust on each upshift
let b2t=0,b2g=2;const B2smoke=d=>{b2t+=d;if(b2t<.1)return;const k=b2t;b2t=0;const M2=Math.random,sn=opt.loc==='snow',wx=sn?.55:.35;
 for(const c of chunks){const L=c.userData.chim;if(!L)continue;const cz=c.position.z;for(const [x0,y,z] of L){const [x,wz]=D3.toW(x0,cz+z);if(wz<me.s-30||wz>me.s+190||M2()>k*2.6)continue;puff.add(x+(M2()-.5)*.2,y,wz+(M2()-.5)*.2,wx+(M2()-.5)*.35,.7+M2()*.35,(M2()-.5)*.35,1+M2()*.6,7,opt.night?[.2,.21,.25]:[.84,.85,.88],.2)}}
 const t2=Math.max(0,tyre-(opt.loc==="snow"?.7:.6))*(opt.loc==="snow"?.6:1);if(me.v>2&&t2>0&&!run.dead&&!me.dr){const n=Math.min(8,Math.round(k*80*t2+M2()));for(let i=0;i<n;i++){const s2=M2()<.5?1:-1,w=opt.wet?.35:1;puff.add(-me.u+s2*.8+(M2()-.5)*.3,.25,me.s-1.35+(M2()-.5)*.6,(M2()-.5)*1.2,.45+M2()*.5,me.v*.22,.8+M2()*.5,2.3+M2()*1.2,sn?[.95,.96,.98]:[.86,.86,.86],Math.min(.5,.36*t2*2.2)*w)}}
 if(!me.k.ev&&me.gear>b2g&&me.v>3)for(let i=0;i<4;i++)puff.add(-me.u+.45+(M2()-.5)*.15,.33,me.s-2.35,(M2()-.5)*.5,.35,me.v*.55,.32+M2()*.15,.8,[.32,.32,.33],.28);b2g=me.gear};
const BUILD={
 village(){const g=new T.Group(),pd=new T.PlaneGeometry(1,1);pd.rotateX(-Math.PI/2);const f=[],w=[],chim=[];
  // paddy fields stay on the far side; the near side (towards the sea side of the map) is a lake shore
  for(let z=0;z<CH;z+=30)for(let k=0;k<4;k++){const x=27+k*27,y=-.12-k*.12;if(rnd()<.14)w.push({x,z:z+15,y:y+.03,sx:24,sz:27,s:1});else f.push({x,z:z+15,y:y+.04,sx:24.500,sz:27.500,s:1,c:new T.Color().setHSL(.2+rnd()*.08,.62,.3+rnd()*.16)})}
  for(let z=0;z<CH;z+=30)f.push({x:-25,z:z+15,y:-.08,sx:24,sz:30.5,s:1,c:new T.Color().setHSL(.23+rnd()*.05,.45,.3+rnd()*.08)});
  const pm2=mat({map:tGrass,roughness:1});g.add(inst(pd,pm2,f,0),inst(pd,mat({color:0x5b7f86,roughness:.08,metalness:.2}),w,0));
  // the lake: open water, a muddy bank and reeds
  const lake=new T.Mesh(new T.PlaneGeometry(1700,CH+2),mat({color:0x2b5560,roughness:.05,metalness:.15,envMapIntensity:1.15}));lake.rotation.x=-Math.PI/2;lake.position.set(-42-850,-.32,CH/2);lake.receiveShadow=true;g.add(lake);
  
  g.add(inst(HB2.reedG,HB2.plantM,HB2.scatter(180,38,47,CH).filter(a=>a.x<0).map(a=>({...a,y:-.32,r:rnd()*6,s:1.1+rnd()*.9})),0));
  // houses: a row along the lake side, a few farmhouses beyond the road on the other side
  const D=['twostorey','flat','verandah'],by={},TN=()=>new T.Color(...[[1,1,1],[1,.93,.84],[.9,.96,1],[1,.9,.9],[.94,1,.92],[1,.97,.8]][Math.floor(rnd()*6)]);const add=(k,v,a)=>((by[k+'|'+v]??=[]).push(a));const hs=[];
  for(let z=10;z<CH-10;z+=rnd()<.5?26:40){if(rnd()<.18)continue;const x=-(21+rnd()*8);hs.push({x,z});add(D[Math.floor(rnd()*3)],Math.floor(rnd()*2),{x,z,r:Math.PI/2+(rnd()-.5)*.25,s:.95+rnd()*.1,c:TN()})}
  for(let i=0;i<5;i++){const x=17+rnd()*5,z=i*118+rnd()*60;hs.push({x,z});add(rnd()<.6?'flat':'verandah',Math.floor(rnd()*2),{x,z,r:-Math.PI/2+(rnd()-.5)*.3,c:TN()})}
  for(const k in by){const [d,v]=k.split('|');chim.push(...HB2.place(g,d,+v,by[k],-.05))}
  // jetties into the lake, a boathouse at the end of some, boats tied up
  const jet=HB2.get('jetty'),jl=[],bh=[],bt=[];for(let z=40;z<CH;z+=95+rnd()*60){jl.push({x:-52,z,r:0,y:0});if(rnd()<.55)bh.push({x:-64,z:z+4,r:-Math.PI/2});else bt.push({x:-60,z:z+2.5,r:(rnd()-.5)*.4});bt.push({x:-49+rnd()*6,z:z-2.6,r:(rnd()-.5)*.5})}
  HB2.place(g,'jetty',0,jl);HB2.place(g,'boathouse',0,bh,-.2);HB2.place(g,'boat',0,bt.map(a=>({...a,y:-.36})));
  // haystacks on the farm side, trees round the houses and along the water
  g.add(inst(join([[cyl(.9,1.200,1.500,12),'#c9a658',0,.75,0],[new T.ConeGeometry(1.300,1.300,12),'#b8944a',0,2.100,0]]),mV,spread(9,14,24,(x,z)=>x<0?null:{x,z,y:-.1,s:.8+rnd()*.5})));
  const pl=[],bn3=[],ok=[];for(const h of hs)for(let i=0;i<3;i++){const a=rnd()*6,x=h.x+Math.sin(a)*7.5,z=h.z+Math.cos(a)*7.5;if(Math.abs(x)<12.500||(x<0&&x<-37))continue;(i<2?bn3:pl).push({x,z,y:-.2,r:rnd()*6,s:.8+rnd()*.5,c:tone()})}
  for(let z=6;z<CH;z+=22+rnd()*22)pl.push({x:-37-rnd()*3,z,y:-.25,r:rnd()*6,s:.9+rnd()*.5,c:tone()});
  for(let i=0;i<20;i++)ok.push({x:12.8+rnd()*2,z:rnd()*CH,y:-.4,r:rnd()*6,s:.8+rnd()*.7,c:tone()});for(let i=0;i<14;i++)pl.push({x:13+rnd()*110,z:rnd()*CH,y:-.5,r:rnd()*6,s:.9+rnd()*.5,c:tone()});
  for(const [v,m,l] of [[veg.palm,veg.mF,pl],[veg.banana,veg.mB,bn3],[veg.oak,veg.mL,ok]])g.add(inst(v[0],mK,bare(l)),inst(v[1],m,l));
  g.add(inst(veg.tuft,veg.mT,spread(220,9.800,20,(x,z)=>({x,z,y:-.1,r:rnd()*6,s:.4+rnd()*.5,sx:.8,c:tone()})),0));
  g.add(inst(HB2.flowerG,HB2.plantM,HB2.scatter(60,10,34,CH).map(a=>({...a,y:-.12,r:rnd()*6,s:.8+rnd()*.7})),0));
  g.add(inst(HB2.rockCol(HB2.rockG,0),HB2.rockM,HB2.scatter(50,36,44,CH).filter(a=>a.x<0).map(a=>({...a,y:-.45,r:rnd()*6,s:.3+rnd()*.8}))));
  g.add(inst(join([[cyl(.11,.16,7.500,7),'#8d8a82',0,3.700,0],[box(1.700,.1,.1),'#8d8a82',0,7,0]]),mV,Array.from({length:12},(_,i)=>({x:11.500,z:i*50+20}))));
  g.userData.chim=chim;return g},
 snow(){const g=new T.Group(),chim=[];
  // a few hamlets: chalets, stone cottages, log houses and an A-frame, each on a cleared plot
  const D=[['chalet',2],['cottage',2],['logs',2],['aframe',1]],by={},hs=[];
  for(let z=30;z<CH;z+=70+rnd()*80){const s=rnd()<.5?1:-1,n=1+Math.floor(rnd()*3);for(let j=0;j<n;j++){const x=s*(21+j*13+rnd()*4),zz=z+(rnd()-.5)*14,[d,nv]=D[Math.floor(rnd()*D.length)];hs.push({x,z:zz,s});((by[d+'|'+Math.floor(rnd()*nv)])??=[]).push({x,z:zz,r:s>0?-Math.PI/2+(rnd()-.5)*.3:Math.PI/2+(rnd()-.5)*.3})}}
  for(const k in by){const [d,v]=k.split('|');chim.push(...HB2.place(g,d,+v,by[k],-.15))}
  // fences on the road side of each plot, a car parked by some
  const fl=[];for(const h of hs){const fx=h.x-h.s*7.5;for(let i=-3;i<=3;i++)if(i!==0)fl.push({x:fx,z:h.z+i*2.5,r:0})}HB2.place(g,'fence',1,fl,-.1);
  if(kinds){const pc=[];for(const h of hs)if(rnd()<.5)pc.push({x:h.x-h.s*4.2,z:h.z+6.5,r:rnd()<.5?0:Math.PI,c:new T.Color(['#d9dcdc','#23282b','#8d2020','#23507f','#b7bcbf'][Math.floor(rnd()*5)])});
   const k0=kinds[0];if(pc.length){g.add(inst(k0.full||k0.paint,mat({color:0xffffff,roughness:.35,metalness:.3,envMapIntensity:1.1}),pc));g.add(inst(k0.rest,mRest,pc.map(({c,...a})=>a)));const snowR=box(1.45,.14,1.9);snowR.translate(0,(k0.H||1.4)+.06,-.15);g.add(inst(snowR,mat({color:0xf4f8fb,roughness:.9}),pc.map(({c,...a})=>a)))}}
  // conifers in groves, thinner near the road, none on the plots
  const TR=HB2.trees(1),L=[[],[],[]];for(const a of HB2.scatter(145,12.5,150,CH,(x,z)=>!hs.some(h=>Math.hypot(h.x-x,h.z-z)<10.5)))L[Math.floor(rnd()*3)].push({...a,y:-.4,r:rnd()*6,s:.6+rnd()*.85});
  L.forEach((l,i)=>g.add(inst(TR[i],HB2.treeM,l.filter(a=>Math.abs(a.x)<40)),inst(TR[i],HB2.treeM,l.filter(a=>Math.abs(a.x)>=40),0)));
  // ploughed snow banks along both edges, drifts, rocks breaking through
  const dr=new T.SphereGeometry(1,9,3,0,Math.PI*2,0,Math.PI/2),sm2=mat({color:0xeef3f7,roughness:.85});
  const bk=[];for(const s of [1,-1])for(let z=0;z<CH;z+=4.6)bk.push({x:s*(EDGE+1.7+rnd()*.5),z:z+rnd(),y:-.12,r:(rnd()-.5)*.2,sx:1.3+rnd()*.4,sy:.45+rnd()*.35,sz:3.4,s:1});
  g.add(inst(dr,sm2,bk,0),inst(dr,sm2,spread(70,13,70,(x,z)=>hs.some(h=>Math.hypot(h.x-x,h.z-z)<9)?null:{x,z,y:-.15,r:rnd()*6,sx:1.5+rnd()*3.5,sy:.35+rnd()*.7,s:1})));
  g.add(inst(HB2.rockCol(HB2.rockG,1),HB2.rockM,HB2.scatter(70,12,60,CH).map(a=>({...a,y:-.25,r:rnd()*6,s:.35+rnd()**2*1.6}))));
  g.add(inst(veg.tuft,veg.mT,HB2.scatter(160,11.5,26,CH).map(a=>({...a,y:-.05,r:rnd()*6,s:.35+rnd()*.35,sx:.6,c:new T.Color(.78,.66,.45)})),0));
  g.add(inst(join([[cyl(.05,.05,1.800,6),'#c4251b',0,.8,0],[cyl(.055,.055,.3,6),'#f4f1ea',0,1.300,0]]),mV,Array.from({length:60},(_,i)=>({x:(i%2?1:-1)*9.700,z:i*10}))));
  g.userData.chim=chim;return g},
 coast(){const g=new T.Group(),L={};L.palm=[];for(let z=8;z<CH;z+=26)for(const s of [1,-1])if(rnd()<.8)L.palm.push({x:s*(12.500+rnd()*3),z:z+rnd()*8,y:-.3,r:rnd()*6,s:.85+rnd()*.4,c:tone()});
  L.oak=spread(46,17,120,(x,z)=>x<-34?null:{x,z,y:-.5,r:rnd()*6,s:.9+rnd()*.8,c:tone()});L.bush=spread(70,11.500,60,(x,z)=>x<-34?null:{x,z,y:-.25,r:rnd()*6,s:.7+rnd()*.9,c:tone()});L.ban=spread(16,13,30,(x,z)=>({x,z,y:-.2,r:rnd()*6,s:.8+rnd()*.5,c:tone()}));
  const bare=l=>l.map(({c,...a})=>a);for(const [k,v,m] of [['palm',veg.palm,veg.mF],['oak',veg.oak,veg.mL],['bush',veg.bush,veg.mL],['ban',veg.banana,veg.mB]]){if(v[0])g.add(inst(v[0],mK,bare(L[k])));g.add(inst(v[1],m,L[k]))}
  g.add(inst(veg.tuft,veg.mT,spread(230,9.800,24,(x,z)=>({x,z,y:-.1,r:rnd()*6,s:.4+rnd()*.5,sx:.7+rnd()*.4,c:tone()})),0));
  const by=[[],[],[],[],[]];for(let i=0;i<9;i++)by[i%5].push({x:34+rnd()*60,z:i*64+rnd()*30,y:-.4,r:-Math.PI/2+(rnd()-.5)*.5});by.forEach((l,v)=>HB2.place(g,'villa',v,l));
  g.add(inst(HB2.flowerG,HB2.plantM,HB2.scatter(70,10,30,CH,(x)=>x>-30).map(a=>({...a,y:-.12,r:rnd()*6,s:.8+rnd()*.6})),0),inst(HB2.rockCol(HB2.rockG,0),HB2.rockM,HB2.scatter(40,11,40,CH,(x)=>x>-30).map(a=>({...a,y:-.3,r:rnd()*6,s:.3+rnd()*.9}))));return g},
 desert(){const g=new T.Group(),rk=new T.IcosahedronGeometry(1,1),p=rk.attributes.position;for(let i=0;i<p.count;i++){const f=.7+.5*hash(Math.round(p.getX(i)*9),Math.round(p.getY(i)*9+p.getZ(i)*31));p.setXYZ(i,p.getX(i)*f,p.getY(i)*f*.7,p.getZ(i)*f)}rk.computeVertexNormals();
  g.add(inst(rk,mat({color:0xa9694a,roughness:.95}),[...spread(70,12,120,(x,z)=>({x,z,y:-.2,r:rnd()*6,s:.4+rnd()**2*3.5})),...spread(7,70,170,(x,z)=>({x,z,y:4,r:rnd()*6,s:14+rnd()*16}))]));
  const cac=join([[cyl(.2,.24,3.4,9),'#5d7443',0,1.7,0],[new T.SphereGeometry(.2,9,6),'#5d7443',0,3.4,0],[cyl(.14,.14,.8,8),'#667e4a',.45,1.7,0,0,0,Math.PI/2],[cyl(.14,.13,1.1,8),'#667e4a',.82,2.2,0],[new T.SphereGeometry(.14,8,6),'#667e4a',.82,2.75,0],[cyl(.13,.13,.7,8),'#54693c',-.4,2.1,0,0,0,Math.PI/2],[cyl(.13,.12,.9,8),'#54693c',-.72,2.5,0]]);
  g.add(inst(cac,mV,spread(46,12.500,90,(x,z)=>({x,z,y:-.2,r:rnd()*6,s:.8+rnd()*.8}))));g.add(inst(veg.tuft,veg.mT,spread(170,10,45,(x,z)=>({x,z,y:-.1,r:rnd()*6,s:.35+rnd()*.5,sx:.8,c:new T.Color(1,.82,.5)})),0));
  g.add(inst(join([[cyl(.12,.17,8.500,7),'#5b4433',0,4,0],[box(2.4,.14,.14),'#5b4433',0,7.4,0]]),mV,Array.from({length:12},(_,i)=>({x:16,z:i*50+10}))));return g},
 city(){const g=new T.Group(),bg=box(1,1,1);bg.translate(0,.5,0);{const u=bg.attributes.uv;for(let i=8;i<12;i++)u.setXY(i,0,0)}
  const bm=CITYA.m,l=[];for(let z=0;z<CH;z+=22)for(const s of [1,-1]){const h=16+rnd()**2*62;l.push({x:s*(24+rnd()*6),z:z+rnd()*4,sx:16+rnd()*5,sz:15+rnd()*4,sy:h,s:1});if(rnd()<.7)l.push({x:s*(50+rnd()*22),z:z+rnd()*8,sx:20,sz:18,sy:30+rnd()*70,s:1})}g.add(inst(bg,bm,l),inst(bg,CITYA.roofM,CITYA.roof(l)));
  const la=[];for(let z=10;z<CH;z+=40){la.push({x:EDGE+.9,z},{x:-EDGE-.9,z:z+20,r:Math.PI})}g.add(inst(lampG,mV,la));g.add(inst(headG,window.LAMPH??=new T.MeshBasicMaterial({color:0xffe0a8}),la,0));const pl=new T.PlaneGeometry(17,26);pl.rotateX(-Math.PI/2);const o=inst(pl,CITYA.glowM??=bendy(new T.MeshBasicMaterial({map:glowT,transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:.26})),la.map(a=>({x:a.x>0?4.500:-4.500,y:.03,z:a.z})),0);g.add(o);
  g.add(inst(veg.oak[0],mK,la.map(a=>({x:Math.sign(a.x)*12.500,z:a.z+9,s:.8}))),inst(veg.oak[1],veg.mL,la.map(a=>({x:Math.sign(a.x)*12.500,z:a.z+9,s:.8}))));
  const nb=['MARINE CIRCUIT','KESTREL GT','MONARCH S','COMET 68'];nb.forEach((t,i)=>{const f=tex(cv(512,160,(c,w,h)=>{c.fillStyle=['#ff4a2e','#0d6f86','#e9ecea','#f2b400'][i];c.fillRect(0,0,w,h);c.fillStyle=i>1?'#0b2229':'#fff';c.font='italic 800 62px Saira,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(t,w/2,h/2+4)})),m=new T.Mesh(new T.PlaneGeometry(10,3.100),bendy(new T.MeshBasicMaterial({map:f})));const s=i%2?1:-1;m.position.set(s*14.500,7.500,i*150+70);m.rotation.y=Math.PI+s*.35;m.frustumCulled=false;g.add(m)});return g}};
const cache={};let chunks=[],loc='';
let expo=1;
const setLoc=n=>{loc=n+(opt.night?1:0);const t=opt.night?dark(TH3[n]):TH3[n];expo=t.exp;flakes.visible=n==='snow';mR.color.set(n==='snow'?0x7b8086:0x55565a).multiplyScalar(RK);{const gz=n==='coast'||n==='village',K2=gz?GK:[1,1,1];mG.map=gz?tGr:tGrass;for(const c of fleet)if(c.pool)c.pool.visible=!!t.stars;mHd.emissiveIntensity=t.stars?5:1.200;for(const k of ['top','hor','gr'])U[k].value.set(t[k]);U.sc.value.set(t.sunC);U.sun.value.set(...t.sun).normalize();U.st.value=t.stars;U.cl.value=t.cl;hillM.color.set(t.hill);sun.color.set(t.sunC);sun.intensity=t.si;hemi.intensity=t.hi;hemi.color.set(t.hemi[0]);hemi.groundColor.set(t.hemi[1]);S.fog.color.set(t.fog);[S.fog.near,S.fog.far]=t.f;mG.color.setRGB(...t.ground.map((v,i)=>v*K2[i]))}sea.visible=n==='coast';right.visible=n!=='coast'||true;beam.visible=!!t.stars;cl.night(t.stars?1:.25);hills.visible=n!=='snow';alps.visible=n==='snow';alps.userData.m.color.set(t.stars?0x27304a:0xffffff);HB2.night(!!t.stars);CITYA.night(t.stars);if(CITYA.glowM)CITYA.glowM.opacity=t.stars?.26:0;if(window.LAMPH)LAMPH.color.setRGB(1,.86,.62).multiplyScalar(t.stars&&opt.q>=1?7:1);if(t.stars&&opt.q>=1)CITYA.m.emissiveIntensity=1.7;mHd.emissiveIntensity=t.stars?(opt.q>=1?9:5):1.2;
 if(!cache[n]){seed=n.length*991+3;cache[n]=[0,1,2].map(i=>{const g=BUILD[n]();g.add((()=>{const s=sign(['Marine City','Harbour Road','Airport'][i],['24 km','Exit 7, 2 km','Keep left'][i]);s.position.z=300;return s})());return g})}
 chunks.forEach(c=>WG.remove(c));chunks=cache[n];chunks.forEach(c=>WG.add(c));const ek='env'+(opt.night?1:0);if(!cache[n][ek]){const q=new T.Scene();q.add(new T.Mesh(dome.geometry,skM));cache[n][ek]=pm.fromScene(q,0,1,4000).texture}S.environment=cache[n][ek];if(CITYA.glowM)CITYA.glowM.opacity=t.stars?.26:0};
// the coast road has the sea on the driver's right
{const p=right.geometry.attributes.position;right.userData.y0=Array.from({length:p.count},(_,i)=>p.getY(i))}
const shore=on=>{const p=right.geometry.attributes.position;for(let i=0;i<p.count;i++){const x=-p.getX(i);p.setY(i,on===2?(x>47?-2.4:x>37?-.02-(x-37)*.12:right.userData.y0[i]):on&&x>60?-9:on&&x>9.500?-.03-(x-9)*.02:right.userData.y0[i])}p.needsUpdate=true;right.geometry.computeVertexNormals()};
/* traffic */
const part=(g,k)=>{const q=g.groups.find(a=>a.materialIndex===k),o=new T.BufferGeometry();o.setAttribute('position',g.attributes.position);o.setAttribute('normal',g.attributes.normal);o.setIndex(Array.from(g.index.array.slice(q.start,q.start+q.count)));return o};
const glue=l=>{const p=[],n=[],c=[];for(const g of l){p.push(...g.attributes.position.array);n.push(...g.attributes.normal.array);c.push(...g.attributes.color.array)}const g=new T.BufferGeometry();for(const [k,a] of [['position',p],['normal',n],['color',c]])g.setAttribute(k,new T.Float32BufferAttribute(a,3));return g};
const fromKit=i=>{const k=KIT0[i],q=k.g||(k.g=build(k)),W='#fff';if(k.real){const o=REAL.kit('lo'),w2=[];for(const z of k.AX)for(const s of [1,-1]){const w=(s>0?o.wL:o.wR).clone();w.translate(s*k.TR,k.WR,z);w2.push(w)}return {paint:join([[o.paint1,W]]),rest:glue([join([[o.paint2,'#15181b'],[o.black,'#0c0d0f'],[o.glass,'#0c1216'],[o.inner,'#15171a'],[o.head,'#e6edf2'],[o.metal,'#b9bfc3']]),...w2]),tail:join([[o.tail,W]]),head:join([[o.head,W]]),L:4.350,W:2.100,H:1.150,bz:[-1.850,2.200],by:.68,bx:.8}}
 const wh=[];for(const z of k.AX)for(const s of [1,-1]){const w=q.wheel.clone();w.translate(s*k.TR,k.WR,z);wh.push(w)}const L=k.BT[k.BT.length-1][0]-k.BT[0][0];
 return {paint:join([[part(q.body,0),W],[part(q.cab,0),W],[q.skin,W]]),rest:glue([join([[part(q.body,1),'#0b0c0d'],[part(q.cab,1),'#0c1013'],[q.head,'#dfe8ee']]),q.trim,q.detail,...wh]),tail:q.tail,head:q.head,L,W:1.95,H:1.4,bz:[k.BT[0][0]+.12,k.BT[k.BT.length-1][0]-.2],by:.72,bx:.8}};
const D='#101314',wheels=(x,r,zs,w=.3)=>zs.flatMap(z=>[1,-1].flatMap(s=>[[cyl(r,r,w,18),'#17191a',s*x,r,z,0,0,Math.PI/2],[cyl(r*.5,r*.5,w+.02,12),'#8d9498',s*x,r,z,0,0,Math.PI/2]]));
const truck=()=>({paint:join([[box(2.3,1.9,1.8),'#fff',0,1.75,3.05],[box(2.3,.5,1.7),'#fff',0,2.9,2.95,.14]]),rest:join([[box(2.1,.8,.06),D,0,2.2,3.96],[box(.05,.7,.9),D,1.16,2.2,3.2],[box(.05,.7,.9),D,-1.16,2.2,3.2],[box(2.36,.5,.2),D,0,.7,3.95],[box(1.5,.4,.05),D,0,1.35,3.97],[box(2.44,2.55,5.9),'#d9d8d0',0,2.2,-.95],[box(2.46,.35,5.92),'#0d6f86',0,1.5,-.95],[box(.04,2.4,.03),D,0,2.2,-3.92],...[1,-1].flatMap(s=>[[box(.05,2.3,.05),'#8d9498',s*.35,2.2,-3.93],[box(.22,.12,.03),'#fff7e4',s*.9,.95,4.06]]),[box(2.4,.14,.04),'#c42a1e',0,1.02,-3.93],[box(2.3,.28,.3),D,0,.72,-3.7],[box(1.1,.3,7),D,0,.75,0],...wheels(1.02,.5,[2.9,-1.9,-3])]),tail:join([1,-1].map(s=>[box(.34,.14,.04),'#fff',s*.9,.78,-3.88])),head:join([1,-1].map(s=>[box(.3,.16,.04),'#fff',s*.85,.95,4.07])),L:8,W:2.45,bz:[-3.95,4.05],by:.95,bx:1.12});
const bus=()=>({paint:join([[box(2.5,2.6,10.4),'#fff',0,1.85,0]]),rest:join([[box(2.54,.8,9.3),'#0e1417',0,2.45,-.15],...[-3.6,-2,-.4,1.2,2.8].map(z=>[box(2.56,.8,.1),'#c9cdc9',0,2.45,z]),[box(2.2,1.15,.06),'#0e1417',0,2.3,5.2],[box(1.9,.7,.06),'#0e1417',0,2.5,-5.2],[box(2.52,.22,10.42),'#f2ede0',0,1.5,0],[box(2.4,.35,10.3),D,0,.5,0],[box(2.1,.1,7),'#dcdfe0',0,3.2,-.5],[box(1.2,.35,.05),D,0,1.1,-5.22],[box(1.7,.26,.05),'#f2b400',0,3.02,5.21],...wheels(1.08,.48,[3.3,-2.9])]),tail:join([1,-1].map(s=>[box(.16,.55,.04),'#fff',s*1.1,1.15,-5.23])),head:join([1,-1].map(s=>[box(.34,.18,.04),'#fff',s*.95,.95,5.22])),L:10.500,W:2.55,bz:[-5.24,5.24],by:1.500,bx:1.12});
const auto3=()=>({paint:join([[box(1.3,.5,1.5),'#fff',0,.68,-.5],[box(.9,.55,.35),'#fff',0,.7,1.05,-.25],[box(1.1,.12,1),'#fff',0,.42,.4]]),rest:join([[cyl(.68,.68,1.9,18),'#e4b71c',0,1.33,-.25,Math.PI/2,0,0,1,1,.55],[box(1.3,.5,.05),'#c9a016',0,1.15,-1.22],[box(.7,.26,.03),D,0,1.3,-1.26],[box(.9,.5,.04),'#1a2429',0,1.25,.95,-.3],[box(.9,.3,.5),D,0,.95,-.7],[cyl(.1,.1,.06,12),'#fff7e4',0,.88,1.26,Math.PI/2],[box(.4,.12,.02),'#f4f4ee',0,.55,-1.27],...wheels(.58,.22,[-.75],.12),[cyl(.22,.22,.12,14),'#17191a',0,.22,1.05,0,0,Math.PI/2]]),tail:join([1,-1].map(s=>[box(.12,.1,.04),'#fff',s*.55,.75,-1.27])),head:join([[box(.12,.12,.04),'#fff',0,.88,1.28]]),L:2.7,W:1.35,bz:[-1.28,1.1],by:.9,bx:.58});
const mPaint=['#d9dcdc','#23282b','#8d2020','#23507f','#b7bcbf','#c98a1c','#3d5a47','#eceae2'].map(c=>mat({color:c,roughness:.32,metalness:.25,envMapIntensity:1.1})),mAuto=mat({color:0x2d7a3e,roughness:.45}),mRest=mat({vertexColors:true,roughness:.42,metalness:.1}),mT0=mat({color:0x6a0d08,emissive:0xff1a08,emissiveIntensity:.35,roughness:.3}),mT1=mat({color:0x8a1008,emissive:0xff2210,emissiveIntensity:6}),mHd=mat({color:0xffffff,emissive:0xfff0cc,emissiveIntensity:1.2}),mBl=mat({color:0xff9a10,emissive:0xff8a00,emissiveIntensity:5});
let kinds,fleet=[];
const poolM=bendy(new T.MeshBasicMaterial({map:glowT,transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:.5})),poolG=new T.PlaneGeometry(5,15);poolG.rotateX(-Math.PI/2);
const makeFleet=()=>{kinds=[fromKit(5),fromKit(2),fromKit(6),fromKit(REAL?8:4),truck(),bus(),auto3()];const VNAMES=['green-sedan-car','beige-hatchback-car','black-suv','white-electric-car','indian-decorated-truck','indian-state-transport-bus','auto-rickshaw'];VNAMES.forEach((n,i)=>{const k=vehKind(n);if(k)kinds[i]=k});kinds.forEach(k=>{k.bl=[1,-1].map(s=>join(k.bz.map(z=>[box(.16,.12,.08),'#fff',-s*k.bx,k.by,z])))});const mixk=[0,0,0,0,1,1,1,2,2,2,3,3,4,4,4,5,5,6,6,6,0,1];
 fleet=mixk.map((t,i)=>{const k=kinds[t],g=new T.Group(),M=(a,m,c=1)=>{const o=new T.Mesh(a,m);o.castShadow=!!c;g.add(o);return o};M(k.paint,k.mat||(t===6?mAuto:mPaint[(i*5+t)%8]));M(k.rest,mRest);const tail=M(k.tail,mT0,0);M(k.head,mHd,0);const bl=k.bl.map(b=>{const o=M(b,mBl,0);o.visible=false;return o});const body=[g.children[0],g.children[1]],head=g.children[3];const sh=new T.Mesh(new T.PlaneGeometry(k.W*1.45,k.L*1.2),mBlob);sh.rotation.x=-Math.PI/2;sh.position.y=.03;g.add(sh);const pool=new T.Mesh(poolG,poolM);pool.position.set(0,.04,k.L/2+7);pool.visible=false;g.add(pool);g.visible=false;S.add(g);return {pool,t,k,g,tail,bl,body,head,label:['Sedan','Hatchback','SUV','Electric car','Truck','Bus','Auto rickshaw'][t],on:false}});makeCops()};

/* police: they join when you hit someone (or from the start in Police mode), box you in and arrest you when you stop */
const COPS=[],pol={heat:0,bust:0,far:0,next:0,n:0};
const makeCops=()=>{const k=KIT0[5],q=k.g||(k.g=build(k)),W=[.93,.94,.94],K0=[.012,.014,.017],BL=[.02,.09,.42];
 // black and white, split along the real door lines, with a blue band
 const paint=join([[part(q.body,0),'#fff'],[part(q.cab,0),'#fff'],[q.skin,'#fff']]);{const p=paint.attributes.position,c=paint.attributes.color;for(let i=0;i<p.count;i+=3){const z=(p.getZ(i)+p.getZ(i+1)+p.getZ(i+2))/3,y=(p.getY(i)+p.getY(i+1)+p.getY(i+2))/3;const st=4.8/100,zq=-2.4+(Math.floor((Math.min(p.getZ(i),p.getZ(i+1),p.getZ(i+2))+2.4)/st+.5)+.5)*st,white=(zq>-.93&&zq<.57&&y<1.02)||y>1.02;const C=white?W:K0;for(let j=0;j<3;j++)c.setXYZ(i+j,...C)}}
 const wh=[];for(const z of k.AX)for(const s of [1,-1])for(const a of [[new T.TorusGeometry(k.WR-.083,.09,10,28),'#141516',0,0,0,0,Math.PI/2,0,1,1,1.500],[cyl(k.WR-.095,k.WR-.095,.2,24),'#0d0e0f',0,0,0,0,0,Math.PI/2],[new T.TorusGeometry(.215,.03,10,28),'#23272a',s*.1,0,0,0,Math.PI/2,0],[cyl(.2,.2,.03,24),'#2c3135',s*.09,0,0,0,0,Math.PI/2],...Array.from({length:12},(_,i)=>[cyl(.02,.02,.04,8),'#050607',s*.1,Math.cos(i*.5236)*.15,Math.sin(i*.5236)*.15,0,0,Math.PI/2]),[cyl(.062,.05,.05,16),'#b9bec0',s*.12,0,0,0,0,s>0?-Math.PI/2:Math.PI/2]])wh.push([a[0],a[1],(a[2]||0)+s*k.TR,(a[3]||0)+k.WR,(a[4]||0)+z,...a.slice(5)]);
 const tube=(a,b,rd,c)=>{const p=new T.Vector3(...a),w=new T.Vector3(...b),g=cyl(rd,rd,p.distanceTo(w),10);g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),w.clone().sub(p).normalize()));const m=p.add(w).multiplyScalar(.5);return [g,c,m.x,m.y,m.z]},P1='#0c0e0f',zf=2.53;
 const kitx=join([...wh,
  // push bumper
  ...[.42,-.42].flatMap(x=>[[box(.055,.52,.1),P1,x,.5,zf-.04],[box(.05,.06,.3),P1,x,.36,zf-.16]]),tube([-.5,.72,zf],[.5,.72,zf],.028,P1),tube([-.62,.5,zf],[.62,.5,zf],.03,P1),tube([-.5,.3,zf],[.5,.3,zf],.028,P1),tube([-.62,.5,zf],[-.72,.62,zf-.18],.026,P1),tube([.62,.5,zf],[.72,.62,zf-.18],.026,P1),[box(.7,.17,.02),'#181b1d',0,.6,zf-.03],
  // light bar body, feet and end caps
  [box(1.240,.022,.3),'#aab2b6',0,1.462,-.3],[box(1.200,.035,.26),P1,0,1.480,-.3],[box(1.220,.014,.27),P1,0,1.566,-.3],...[.5,-.5].map(x=>[box(.08,.05,.18),P1,x,1.440,-.3]),...[.61,-.61].map(x=>[box(.03,.1,.26),P1,x,1.520,-.3]),
  // antennas, spotlights, unit computer
  tube([.3,1.400,-1.150],[.3,1.830,-1.260],.005,P1),tube([-.35,1.200,-1.700],[-.35,1.620,-1.800],.005,P1),[cyl(.03,.03,.03,10),P1,.3,1.395,-1.150],...[1,-1].flatMap(s=>[[cyl(.075,.06,.11,16),P1,s*.93,1.060,.88,Math.PI/2],[cyl(.066,.066,.012,16),'#dfe7ea',s*.93,1.060,.94,Math.PI/2],tube([s*.93,1.060,.84],[s*.83,1.020,.72],.012,P1)]),[box(.22,.15,.02),'#1c2a33',.02,1.080,.5,-.3]]);
 const mods=(f)=>{const l=[];for(let i=0;i<10;i++){const x=-.54+i*.12;if(!f(i))continue;l.push([box(.108,.062,.02),'#fff',x,1.523,-.168],[box(.108,.062,.02),'#fff',x,1.523,-.432])}return l};
 // red on the driver's left, blue on the right, white alley lights in the middle, grille and rear-window flashers
 const gR=join([...mods(i=>i>5),[box(.02,.062,.2),'#fff',.628,1.523,-.3],[box(.12,.04,.03),'#fff',.24,.47,zf-.12],[box(.2,.045,.03),'#fff',.3,1.120,-1.440],[box(.03,.035,.12),'#fff',.99,.93,.62]]),gB=join([...mods(i=>i<4),[box(.02,.062,.2),'#fff',-.628,1.523,-.3],[box(.12,.04,.03),'#fff',-.24,.47,zf-.12],[box(.2,.045,.03),'#fff',-.3,1.120,-1.440],[box(.03,.035,.12),'#fff',-.99,.93,.62]]),gW=join(mods(i=>i===4||i===5));
 const dec=(w,h,f)=>mat({transparent:true,roughness:.4,polygonOffset:true,polygonOffsetFactor:-2,map:tex(cv(w,h,f))}),shield=(c,x,y,r)=>{c.save();c.translate(x,y);c.fillStyle='#d9b24a';c.beginPath();for(let i=0;i<14;i++){const a=i*Math.PI/7-Math.PI/2,q=i%2?r*.72:r;c.lineTo(Math.cos(a)*q,Math.sin(a)*q)}c.closePath();c.fill();c.fillStyle='#123a8c';c.beginPath();c.arc(0,0,r*.5,0,7);c.fill();c.strokeStyle='#f3e2ad';c.lineWidth=r*.07;c.stroke();c.fillStyle='#fff';c.font=`800 ${r*.52|0}px Saira,sans-serif`;c.textAlign='center';c.textBaseline='middle';c.fillText('MC',0,r*.04);c.restore()};
 const side=dec(1024,320,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle='#0f2f86';c.fillRect(0,214,w,26);c.fillStyle='#c9a13c';c.fillRect(0,246,w,8);c.fillStyle='#0c1a3f';c.font='italic 800 132px Saira,sans-serif';c.textBaseline='middle';c.fillText('POLICE',300,146);shield(c,170,124,84)}),small=dec(512,96,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle='#f1f4f5';c.font='800 78px Saira,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('POLICE',w/2,h/2+4)}),roof=i=>dec(256,128,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle='#0c1a3f';c.font='800 118px Saira,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(String(41+i*13),w/2,h/2+6)}),unit=i=>dec(256,64,(c,w,h)=>{c.clearRect(0,0,w,h);c.fillStyle='#f1f4f5';c.font='700 50px Saira,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText('UNIT '+(41+i*13),w/2,h/2+3)});
 // decals wrap the bodywork
 const wrap=(z0,z1,j0,j1,s)=>{const n=14,p=[],u=[],ix=[];for(let i=0;i<=n;i++){const z=mix(z0,z1,i/n),q=sect(k,z);for(let m=0;m<=4;m++){const t=mix(j0,j1,m/4),a=Math.floor(t),b=Math.min(5,a+1),f=t-a;p.push(s*(mix(q[a][0],q[b][0],f)+.007),mix(q[a][1],q[b][1],f)+.002,z);u.push(s>0?1-i/n:i/n,m/4)}}for(let i=0;i<n;i++)for(let m=0;m<4;m++){const a=i*5+m;s>0?ix.push(a,a+1,a+5,a+1,a+6,a+5):ix.push(a,a+5,a+1,a+1,a+5,a+6)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('uv',new T.Float32BufferAttribute(u,2));g.setIndex(ix);g.computeVertexNormals();return g};
 const sd=[1,-1].map(s=>wrap(-.92,.56,.25,2.750,s)),rest=glue([join([[part(q.body,1),'#0b0c0d'],[q.head,'#dfe8ee']]),q.trim,detail(k,1),kitx]),glass=part(q.cab,1),base={L:4.9,W:1.98,H:1.6,bz:[-2.300,2.200],by:.72,bx:.8};
 const vk=vehKind('indian-police-car');if(vk)for(let i=0;i<5;i++){const g=new T.Group(),M=(a,m,c=1)=>{const o=new T.Mesh(a,m);o.castShadow=!!c;g.add(o);return o};const p=M(vk.paint,vk.mat),rs=M(vk.rest,mRest),tail=M(vk.tail,mT0,0),head=M(vk.head,mHd,0),bar=(x,w)=>M(join([[box(w,.085,.2),'#fff',x,vk.top+.035,vk.zt]]),x>0?mRedO:x<0?mBluO:mWhtO,0);const li=[bar(.3,.34),bar(-.3,.34),bar(0,.16)],gl=[1,-1].map(s=>{const o=M(new T.PlaneGeometry(10,10),s>0?gRed:gBlu,0);o.rotation.x=-Math.PI/2;o.position.set(s*1.600,.05,-.3);return o});const sh=M(new T.PlaneGeometry(vk.W*1.4,vk.L*1.2),mBlob,0);sh.rotation.x=-Math.PI/2;sh.position.y=.03;const pool=M(poolG,poolM,0);pool.position.set(0,.04,vk.L/2+7);pool.visible=false;g.visible=false;S.add(g);const c={pool,t:7,k:vk,g,tail,head,body:[p,rs],bl:[{visible:false},{visible:false}],li,gl,pol:true,idx:i,label:'Police car',on:false};COPS.push(c);fleet.push(c)}
 else for(let i=0;i<5;i++){const g=new T.Group(),M=(a,m,c=1)=>{const o=new T.Mesh(a,m);o.castShadow=!!c;g.add(o);return o};const p=M(paint,mCop),rs=M(rest,mRest),tail=M(q.tail,mT0,0),head=M(q.head,mHd,0);M(q.cabin,mIn,0);const gl0=M(glass,mGlass,0);gl0.renderOrder=2;for(const a of sd)M(a,side,0);
  {const o=M(new T.PlaneGeometry(.95,.18),small,0);const y=sect(k,1.500)[5][1];o.position.set(0,y+.028,1.620);o.rotation.set(-Math.PI/2+.12,0,0);o.rotation.order='YXZ';o.rotation.y=0;const e=M(new T.PlaneGeometry(.62,.12),small,0);e.position.set(0,.915,-2.432);e.rotation.y=Math.PI;const f=M(new T.PlaneGeometry(.7,.35),roof(i),0);f.position.set(0,1.453,-.72);f.rotation.set(-Math.PI/2,0,Math.PI);const h=M(new T.PlaneGeometry(.36,.09),unit(i),0);h.position.set(.62,.66,-2.432);h.rotation.y=Math.PI}
  const li=[M(gR,mRedO,0),M(gB,mBluO,0),M(gW,mWhtO,0)],gl=[1,-1].map(s=>{const o=M(new T.PlaneGeometry(10,10),s>0?gRed:gBlu,0);o.rotation.x=-Math.PI/2;o.position.set(s*1.600,.05,-.3);return o});
  const sh=M(new T.PlaneGeometry(2.8,5.9),mBlob,0);sh.rotation.x=-Math.PI/2;sh.position.y=.03;const pool=M(poolG,poolM,0);pool.position.set(0,.04,9.500);pool.visible=false;g.visible=false;S.add(g);const c={pool,t:7,k:base,g,tail,head,body:[p,rs],bl:[{visible:false},{visible:false}],li,gl,pol:true,idx:i,label:'Police car',on:false};COPS.push(c);fleet.push(c)}};
const mCop=mat({vertexColors:true,roughness:.26,metalness:.2,envMapIntensity:1.250}),mBarK=mat({color:0x15191c,roughness:.4}),mRed=mat({color:0xd01008,emissive:0xff0018,emissiveIntensity:2.4}),mBlu=mat({color:0x0a30d0,emissive:0x0016ff,emissiveIntensity:3}),mWht=mat({color:0xffffff,emissive:0xf4f8ff,emissiveIntensity:2.500}),mRedO=mat({color:0x5a100a,roughness:.15}),mBluO=mat({color:0x0a1f5c,roughness:.15}),mWhtO=mat({color:0x8d979c,roughness:.15});
const mHdHi=mat({color:0xffffff,emissive:0xffffff,emissiveIntensity:8});
const glow2=h=>bendy(new T.MeshBasicMaterial({transparent:true,blending:T.AdditiveBlending,depthWrite:false,map:new T.CanvasTexture(cv(64,64,g=>{const l=g.createRadialGradient(32,32,0,32,32,32);l.addColorStop(0,h);l.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=l;g.fillRect(0,0,64,64)}))})),gRed=glow2('rgba(255,40,20,.8)'),gBlu=glow2('rgba(40,90,255,.9)');
const callCop=(z,u,block)=>{const c=COPS.find(q=>!q.on);if(!c)return null;clean(c);Object.assign(c,{on:true,lane:0,to:0,dir:1,z,u,lu:0,v:block?0:me.v+4,v0:0,rel:z-me.s,sig:0,think:99,brk:0,done:true,block:!!block,yaw:0,ram:3+rnd()*3});c.g.visible=true;return c};
const heatUp=n=>{const a=Math.floor(pol.heat);pol.heat=clamp(pol.heat+n,0,5);if(!a&&pol.heat>=1){say('Police are after you',1.800);pol.far=0;pol.next=0}};
const police=dt=>{if(run.caught)return;const act2=COPS.filter(c=>c.on&&!c.wreck),chase=act2.filter(c=>!c.block);if(pol.heat>=1&&!run.dead){pol.next-=dt;const want=Math.min(4,Math.floor(pol.heat));if(chase.length<want&&pol.next<0){const l=LANE.map((u,i)=>[u,i]).filter(([u])=>!fleet.some(q=>q.on&&Math.abs(q.u-u)<2.300&&Math.abs(q.z-me.s+58)<9));if(l.length){callCop(me.s-58,l[Math.floor(rnd()*l.length)][0]);pol.next=3.500}}
  if(pol.heat>=3&&!COPS.some(c=>c.block&&c.on)&&me.s>(pol.bl||0)&&!opt.way){pol.bl=me.s+1500+rnd()*900;const gap=Math.floor(rnd()*4),z=me.s+520;for(const l of [0,1,2,3])if(l!==gap&&l!==(gap+1)%4){const c=callCop(z+(l%2?2.500:0),LANE[l],true);if(c)c.yaw=Math.PI/2*(rnd()<.5?1:-1)}for(const q of fleet)if(q.on&&!q.pol&&Math.abs(q.z-z)<50){q.on=false;q.g.visible=false}}
  const d=Math.min(999,...chase.map(c=>Math.abs(c.z-me.s)));if(d<12&&D3.spd()<9)pol.bust+=dt/2.600;else pol.bust=Math.max(0,pol.bust-dt*.7);if(pol.bust>=1&&!run.caught){run.dead=true;run.busted=true;run.t=0;$('hBust').firstChild.style.width='100%';say('Busted',2.500);thud(.5)}
  if(chase.length&&d>190)pol.far+=dt;else pol.far=Math.max(0,pol.far-dt*2);if(pol.far>6){const b=40+Math.floor(pol.heat)*30;run.coins+=b;run.score+=b*12;run.esc++;say('Escaped  +'+b+' coins',2);for(const c of COPS){c.on=false;c.g.visible=false}pol.heat=opt.mode===3?Math.max(2,Math.floor(pol.heat)-1):0;pol.far=0;pol.next=opt.mode===3?9:0}
  if(opt.mode===3){heatUp(dt/38);run.score+=dt*30*Math.floor(pol.heat)}}
 for(const c of COPS){if(!c.on)continue;const fl=Math.sin(clock*22+c.idx)>0;{const t=(clock*2.300+c.idx*.31)%1,a=t<.5,q=(t*12|0)%2===0;c.li[0].material=a&&q?mRed:mRedO;c.li[1].material=!a&&q?mBlu:mBluO;c.li[2].material=(clock*7|0)%3===0?mWht:mWhtO;c.gl[0].visible=a&&q;c.gl[1].visible=!a&&q;c.head.material=(clock*4+c.idx|0)%2?mHd:mHdHi}if(c.z<me.s-420||c.z>me.s+900||c.wreck&&c.z<me.s-95){c.on=false;c.g.visible=false}}
 const nr=act2.map(c=>[Math.hypot(c.z-me.s,c.u-me.u),c.u-me.u,(c.v-me.v)*Math.sign(c.z-me.s)]).sort((a,b)=>a[0]-b[0])[0];SFX.siren(nr&&!paused&&!run.shown?nr[0]:null,nr?nr[1]:0,nr&&nr[0]<16,nr?nr[2]:0)};
const cop=(c,dt)=>{c.cool=Math.max(0,(c.cool||0)-dt);if(c.ut){if(!(ch&&ch.car===c))D3.uturn(c,dt);return}if(c.block){c.g.position.set(-c.u,0,c.z);c.g.rotation.y=c.yaw;return}const k=COPS.filter(q=>q.on&&!q.block&&!q.wreck).indexOf(c),gap=me.s-c.z,H2=pol.heat;c.ram-=dt;
 // first follows and nudges, second pulls alongside, third gets in front and brakes
 const role=run.dead||me.v<9?(k?3:0):k%3,tz=[-5.600,.6,8.500,-7][role],side=k%2?1:-1;let tu=role===0?me.u+(run.dead?1.500*side:0):role===1?me.u+side*(c.ram<0?1.200:2.700):role===2?me.u:me.u+side*2.4;if(c.ram<-1.200)c.ram=2.500+rnd()*3-H2*.3;const e=gap+tz+(role===0&&c.ram<0?3:0);let tv=clamp(me.v+clamp(e*.42,-11,24),0,Math.min(62+H2*4.500,Math.cbrt(me.k.P/me.k.D)*(1+.04*H2)));
 for(const q of fleet){if(!q.on||q===c)continue;const g=q.z-c.z;if(g>0&&g<16+c.v*.75&&Math.abs(q.u-c.u)<2.350){const s=q.u>c.u?-1:1,a=q.u+s*2.750;tu=Math.abs(a)<EDGE-1.100?a:q.u-s*2.750;if(g<8+(c.v-q.v)*.55)tv=Math.min(tv,q.v)}}
 const a=clamp((tv-c.v)*1.800,-10,9.500);c.brk=a<-2?.3:Math.max(0,c.brk-dt);c.v=Math.max(0,c.v+a*dt);c.z+=c.v*dt;tu=clamp(tu,-EDGE+1.100,EDGE-1.100);c.lu=mix(c.lu,clamp((tu-c.u)*1.900,-1,1)*Math.min(6.500,c.v*.3),1-Math.exp(-5*dt));c.u+=c.lu*dt;
 for(const q of fleet){if(!q.on||q===c)continue;const dz=q.z-c.z,du=q.u-c.u;if(Math.abs(dz)<(q.k.L+c.k.L)/2&&Math.abs(du)<(q.k.W+c.k.W)/2){const rel=Math.abs(c.v-q.v);if(rel>7&&!(c.cool>0)&&!q.wreck){c.cool=1;hitT(c,Math.abs(dz)>3?(dz>0?'front':'rear'):(du>0?'right':'left'),rel*1.300,-Math.sign(du),0);hitT(q,other(q,dz,Math.abs(dz)>3?0:du),rel*1.500,Math.sign(du)*2,rnd()-.5)}c.v=mix(c.v,q.v,.4);const px=(q.k.W+c.k.W)/2-Math.abs(du),pz=(q.k.L+c.k.L)/2-Math.abs(dz),nu=c.u-Math.sign(du||1)*(px+.05);if(px<pz&&Math.abs(nu)<EDGE-1)c.u=nu;else{c.z-=Math.sign(dz||1)*(pz+.05);if(dz>0)c.v=Math.min(c.v,q.v)}}}
 c.tail.material=c.brk>0?mT1:mT0;c.g.position.set(-c.u,0,c.z);c.g.rotation.y=-Math.atan2(c.lu,Math.max(8,c.v))};
/* ---------- cockpit ---------- */
const cock=new T.Group(),cl={};
{const gT=(()=>{const t=tex(cv(256,256,(g,w,h)=>{grain(g,w,h,96,160);g.globalAlpha=.25;for(let i=0;i<900;i++){g.fillStyle=Math.random()<.5?'#000':'#fff';g.beginPath();g.arc(Math.random()*w,Math.random()*h,.6+Math.random()*1.6,0,7);g.fill()}}),7,7,false);return t})(),mD=mat({color:0x2f3438,roughness:.86,envMapIntensity:.55,bumpMap:gT,bumpScale:1.2,roughnessMap:gT,emissive:0x141d22,emissiveIntensity:0}),mD2=mat({color:0x16191c,roughness:.7,envMapIntensity:.55,bumpMap:gT,bumpScale:1,emissive:0x0c1216,emissiveIntensity:0}),mAl=mat({color:0x8e959a,roughness:.32,metalness:.85}),mL=mat({color:0x1e2225,roughness:.62,envMapIntensity:.6,bumpMap:gT,bumpScale:1.6,emissive:0x10181c,emissiveIntensity:0}),mP=mat({color:0x6b1a15,roughness:.55,bumpMap:gT,bumpScale:1.4});cl.accent=mP;cl.night=v=>{for(const m of [mD,mD2,mL])m.emissiveIntensity=v};
 const A=(g,m,x=0,y=0,z=0,rx=0,ry=0,rz=0,par=cock)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);par.add(o);return o};
 const sweep=(prof,w,bow,m)=>{const n=24,M=prof.length,p=[],ix=[];for(let i=0;i<=n;i++){const x=-w+2*w*i/n,b=(x/w)**2;for(const [z,y] of prof)p.push(x,y+.012*b,z-bow*b)}for(let i=0;i<n;i++)for(let j=0;j<M-1;j++){const a=i*M+j;ix.push(a,a+M,a+1,a+1,a+M,a+M+1)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();m.side=T.DoubleSide;return A(g,m)};
 sweep([[.60,-.9],[.585,-.44],[.60,-.375]],.84,.05,mD2);sweep([[.60,-.375],[.592,-.36],[.598,-.345]],.84,.05,mP);sweep([[.60,-.345],[.612,-.262],[.65,-.222],[.74,-.2],[.95,-.19],[1.35,-.2]],.84,.05,mD);
 const E=-.36;cl.E=E;
 // instrument hood and live cluster
 {const g=new T.CylinderGeometry(.205,.215,.17,28,1,true,-Math.PI/2,Math.PI);g.rotateX(Math.PI/2);g.scale(1,.56,1);mD2.side=T.DoubleSide;A(g,mD2,E,-.262,.64);const bk=new T.CircleGeometry(.2,28,0,Math.PI);bk.scale(1,.56,1);A(bk,mD2,E,-.262,.70,0,Math.PI)}
 cl.cv=cv(512,208,()=>{});cl.tx=new T.CanvasTexture(cl.cv);cl.tx.colorSpace=T.SRGBColorSpace;A(new T.PlaneGeometry(.345,.14),new T.MeshBasicMaterial({map:cl.tx,toneMapped:false}),E,-.24,.588,-.22,Math.PI);
 // centre screen: cars around you
 cl.rv=cv(384,232,()=>{});cl.rt=new T.CanvasTexture(cl.rv);cl.rt.colorSpace=T.SRGBColorSpace;cl.vrt=new T.WebGLRenderTarget(640,386,{type:T.HalfFloatType,samples:4});{const g=new T.Group();g.position.set(.04,-.235,.535);g.rotation.set(-.14,Math.PI+.3,0);cock.add(g);A(box(.29,.18,.016),mD2,0,0,-.01,0,0,0,g);A(new T.PlaneGeometry(.272,.164),new T.MeshBasicMaterial({map:cl.vrt.texture}),0,0,.001,0,0,0,g)}
 for(const x of [-.72,.42,.62])for(let i=0;i<4;i++)A(box(.15,.006,.02),i%3?mD2:mAl,x,-.285-i*.017,.585-.05*(x/.84)**2);
 // wheel
 const col=new T.Group();col.position.set(E,-.318,.455);col.rotation.set(.38,Math.PI,0);cock.add(col);A(cyl(.045,.055,.22,16),mD2,0,0,-.12,Math.PI/2,0,0,col);const w=new T.Group();col.add(w);cl.w=w;
 {const g=new T.TorusGeometry(.187,.0165,14,64),p=g.attributes.position;for(let i=0;i<p.count;i++)if(p.getY(i)<-.13)p.setY(i,mix(p.getY(i),-.15+(p.getY(i)+.187)*.35,.75));g.computeVertexNormals();A(g,mL,0,0,0,0,0,0,w)}
 A(new T.TorusGeometry(.187,.0172,14,6,.1),mP,0,0,0,0,0,Math.PI/2-.05,w);const hub=new T.SphereGeometry(.062,24,14);hub.scale(1.15,1,.42);A(hub,mD2,0,0,.004,0,0,0,w);A(new T.TorusGeometry(.021,.0022,8,28),mAl,0,.004,.0295,0,0,0,w);A(box(.02,.004,.004),mAl,0,.004,.03,0,0,.7,w);
 for(const s of [1,-1]){A(box(.115,.034,.014),mD2,s*.118,.006,0,0,0,s*.06,w);A(box(.05,.022,.006),mD,s*.098,.008,.01,0,0,0,w);for(let i=0;i<3;i++)A(cyl(.0045,.0045,.006,10),i==1?mP:mAl,s*(.084+i*.014),.008,.0145,Math.PI/2,0,0,w);A(box(.02,.1,.006),mAl,s*.135,.055,-.028,0,0,s*-.18,w)}A(box(.034,.1,.013),mAl,0,-.095,0,0,0,0,w);
 // pillars, header, doors, mirrors
 const bar=(a,b,w,t,m)=>{const p=new T.Vector3(...a),q=new T.Vector3(...b),o=A(box(w,p.distanceTo(q),t),m);o.position.copy(p).add(q).multiplyScalar(.5);o.quaternion.setFromUnitVectors(new T.Vector3(0,1,0),q.sub(p).normalize());return o};
 for(const s of [1,-1]){bar([s*.83,-.24,1.0],[s*.6,.26,.2],.05,.09,mD);A(box(.09,.12,1.500),mD,s*.86,-.27,.05);A(box(.05,.03,1.500),mD2,s*.84,-.2,.05)}const hd=A(box(1.3,.05,.5),mD2,0,.3,.02);hd.castShadow=true;
 cl.mrt=new T.WebGLRenderTarget(640,188,{type:T.HalfFloatType,samples:2});cl.mrt.texture.wrapS=T.RepeatWrapping;const mm=new T.MeshBasicMaterial({map:cl.mrt.texture}),fl=(a,b)=>{const g=new T.PlaneGeometry(a,b),u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setX(i,1-u.getX(i));return g};cl.mm=mm;
 {const g=new T.Group();g.position.set(-.13,.118,.5);g.rotation.set(.1,Math.PI+.3,0);cock.add(g);A(box(.262,.078,.018),mD2,0,0,-.011,0,0,0,g);A(fl(.248,.064),mm,0,0,0,0,0,0,g);A(cyl(.008,.008,.12,8),mD2,0,.08,-.02,0,0,0,g)}
 for(const s of [1,-1]){const g=new T.Group();g.position.set(s*1.0,-.13,.66);g.rotation.set(0,Math.PI+(s>0?.55:-.12),0);cock.add(g);A(box(.2,.12,.05),mD2,0,0,-.028,0,0,0,g);A(fl(.185,.105),mm,0,0,-.002,0,0,0,g)}}
// steering wheels: round sport, flat-bottomed, thin classic, big off-road, yoke; each with the maker's own emblem
const SW={'Kestrel GT':{t:'round',r:.182,rim:.0165,c:'#7a1410'},'Zephyr X':{t:'flat',r:.17,rim:.018,c:'#1f7f98',mark:1},'Ridge RS':{t:'round',r:.175,rim:.0185,c:'#1f6b38',mark:1,dish:.03},'Bison V8':{t:'classic',r:.195,rim:.013,c:'#8a5a2b',wood:1},'Ion E':{t:'yoke',r:.18,rim:.0175,c:'#1fb5a8'},'Monarch S':{t:'four',r:.19,rim:.0165,c:'#6a4b8a'},'Yak 4x4':{t:'big',r:.212,rim:.019,c:'#b98a2a'},'Comet 68':{t:'classic',r:.17,rim:.015,c:'#15181a',holes:1,dish:.04},'Aurora One':{t:'flat',r:.178,rim:.017,c:'#6b1a15',mark:1},'Varuna S6':{t:'flat',r:.184,rim:.0175,c:'#1c6f92'}};
let swK=null;const swM={},emT={};
const cockWheel=k=>{if(swK===k.n)return;swK=k.n;const q=SW[k.n]||SW['Kestrel GT'],w=cl.w;for(const o of [...w.children]){o.removeFromParent();o.geometry?.dispose()}
 swM.l??=mat({color:0x1b1e21,roughness:.6,envMapIntensity:.6});swM.d??=mat({color:0x15181b,roughness:.7,envMapIntensity:.5});swM.a??=mat({color:0xaab1b6,roughness:.28,metalness:.85});swM.w??=mat({color:0x6d3a18,roughness:.32,envMapIntensity:.9});const ac=swM[q.c]??=mat({color:new T.Color(q.c),roughness:.5});
 const A=(g,m,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);w.add(o);return o},R0=q.r,d=-(q.dish||.012);
 // the rim as a tube along its own outline
 const P=[],n=72;for(let i=0;i<n;i++){const a=i/n*Math.PI*2;let x=Math.sin(a)*R0,y=Math.cos(a)*R0;if(q.t==='flat'&&y<-R0*.74)y=-R0*.74-(-R0*.74-y)*.12;if(q.t==='yoke'){x=Math.sign(x)*R0*Math.min(1,Math.abs(Math.sin(a))*1.35);y=clamp(y,-R0*.62,R0*.5)}P.push(new T.Vector3(x,y,0))}
 if(q.t==='yoke'){for(const s of [1,-1]){const c=new T.CatmullRomCurve3([[s*.05,-R0*.6,0],[s*R0*.72,-R0*.62,0],[s*R0*.98,-R0*.4,0],[s*R0*1.0,0,0],[s*R0*.94,R0*.46,0],[s*R0*.8,R0*.55,0]].map(p=>new T.Vector3(...p)));A(new T.TubeGeometry(c,40,q.rim,12),swM.l);A(new T.SphereGeometry(q.rim*1.02,12,8),swM.l,s*R0*.8,R0*.55,0)}A(box(.12,q.rim*1.8,q.rim*1.6),swM.l,0,-R0*.6,0)}
 else A(new T.TubeGeometry(new T.CatmullRomCurve3(P,true),110,q.rim,12,true),q.wood?swM.w:swM.l);
 if(q.mark)A(box(.022,q.rim*2.15,q.rim*2.15),ac,0,R0,0);
 const sp=(a,wd,m,len=R0-.02)=>{const o=A(box(wd,len-.03,.011),m,Math.sin(a)*(len/2+.012),Math.cos(a)*(len/2+.012),d*.45,0,0,-a);return o};const D2=Math.PI/180;
 if(q.t==='classic'){for(const a of [90,-90,180]){sp(a*D2,.03,swM.a);for(let i=0;i<3;i++){const t=.07+i*.034;A(cyl(.0085,.0085,.0125,14),swM.d,Math.sin(a*D2)*t,Math.cos(a*D2)*t,d*.45,Math.PI/2)}}}
 else if(q.t==='four')for(const a of [80,-80,150,-150])sp(a*D2,a>-100&&a<100?.045:.028,swM.d);
 else if(q.t==='big'){for(const a of [82,-82])sp(a*D2,.055,swM.d);for(const a of [160,-160])sp(a*D2,.024,swM.a)}
 else if(q.t==='yoke')for(const s of [1,-1])A(box(R0-.05,.05,.014),swM.d,s*(R0/2+.01),-.012,d*.4);
 else{for(const a of [88,-88])sp(a*D2,.038,swM.d);if(q.t==='round')sp(Math.PI,.034,swM.a);else for(const s of [1,-1])A(box(.012,R0*.62,.01),swM.a,s*.022,-R0*.42,d*.4,0,0,s*.05)}
 // hub, airbag cover, buttons, paddles
 const hr=q.t==='classic'?.036:q.t==='big'?.068:.056,hub=new T.SphereGeometry(hr,28,14);hub.scale(q.t==='classic'?1:1.18,q.t==='flat'?.92:1,.42);A(hub,swM.d,0,0,d*.3);
 const e=emT[k.n]??=new T.CanvasTexture(cv(128,128,g=>emblem(g,k.n,64,64,62)));e.colorSpace=T.SRGBColorSpace;const em=swM['e'+k.n]??=mat({map:e,transparent:true,roughness:.3,metalness:.3});A(new T.PlaneGeometry(.042,.042),em,0,0,d*.3+hr*.42+.0012);
 if(q.t!=='classic')for(const s of [1,-1])for(let i=0;i<4;i++)A(cyl(.005,.005,.006,10),i===1?ac:swM.a,s*(hr*1.18+.016+(i%2)*.014),.008-(i>1?.017:0),d*.45+.0075,Math.PI/2);
 if(k.ng>5&&!k.ev)for(const s of [1,-1])A(box(.02,.085,.006),swM.a,s*(R0-.045),.05,-.03,0,0,s*-.16)};

const rcam=new T.PerspectiveCamera(20,3.4,.5,4000);
const rr=(g,x,y,w,h,r)=>{g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
const drawCluster=()=>{const g=cl.cv.getContext('2d'),v=Math.round(Math.abs(me.v)*3.6);g.fillStyle='#05090b';g.fillRect(0,0,512,208);const dial=(x,f,n,red,lab)=>{const a0=Math.PI*.8,a1=Math.PI*2.2;g.lineWidth=5;g.strokeStyle='#2b3a40';g.beginPath();g.arc(x,108,84,a0,a1);g.stroke();for(let i=0;i<=n;i++){const a=mix(a0,a1,i/n),c=Math.cos(a),s=Math.sin(a);g.strokeStyle=i/n>=red?'#ff4a2e':'#dfe8ea';g.lineWidth=3;g.beginPath();g.moveTo(x+c*82,108+s*82);g.lineTo(x+c*70,108+s*70);g.stroke();g.fillStyle='#b7c6ca';g.font='600 16px Saira,sans-serif';g.textAlign='center';g.textBaseline='middle';if(n<9||i%2===0)g.fillText(lab(i),x+c*54,108+s*54)}const a=mix(a0,a1,clamp(f,0,1));g.strokeStyle='#ff4a2e';g.lineWidth=5;g.beginPath();g.moveTo(x-Math.cos(a)*14,108-Math.sin(a)*14);g.lineTo(x+Math.cos(a)*74,108+Math.sin(a)*74);g.stroke();g.fillStyle='#1d282c';g.beginPath();g.arc(x,108,11,0,7);g.fill()};
 {const k=me.m.k,x=tachMax(k),n=k.ev?8:x/1000;dial(98,rpm*k.red/x,n,k.ev?2:k.red/x-.001,i=>k.ev?i*2:i);const sm=k.GR[k.ng]*3.6>300?400:320;dial(414,Math.abs(me.v)*3.6/sm,16,2,i=>i*sm/16)}g.fillStyle='#fff';g.textAlign='center';g.font='800 62px Saira,sans-serif';g.fillText(v,256,92);g.font='600 19px Saira,sans-serif';g.fillStyle='#b7c6ca';g.fillText('km/h',256,132);g.fillStyle='#5fe0ff';g.font='700 30px Saira,sans-serif';g.fillText(me.v<-.3?'R':me.k.ev?'D':me.gear,256,172);if(me.lt){g.fillStyle=me.lt===2?'#4d8dff':'#5fd67a';g.beginPath();g.arc(206,168,10,Math.PI/2,Math.PI*1.500);g.fill();for(let i=0;i<4;i++)g.fillRect(212,159+i*5.500,14,2.500)}cl.tx.needsUpdate=true};
const drawRadar=()=>{const g=cl.rv.getContext('2d');g.fillStyle='#071318';g.fillRect(0,0,384,232);g.fillStyle='#16282f';g.fillRect(24,0,150,232);g.setLineDash([14,12]);g.strokeStyle='#6f868d';g.lineWidth=2;for(const u of [-3.6,0,3.6]){g.beginPath();g.moveTo(99+u*9,0);g.lineTo(99+u*9,232);g.stroke()}g.setLineDash([]);for(const c of fleet)if(c.on){const y=186-(c.z-me.s)*1.35;if(y<-20||y>250)continue;g.fillStyle=c.pol?(Math.sin(clock*12)>0?'#ff3b28':'#3f7bff'):c.dir<0?'#ff6a4d':'#c9d6d9';rr(g,99+c.u*9-c.k.W*4.5,y-c.k.L*2,c.k.W*9,c.k.L*4,3)}g.fillStyle='#5fe0ff';rr(g,99+me.u*9-9,177,18,19,4);
 g.textAlign='left';g.textBaseline='alphabetic';const t=(l,v,y)=>{g.fillStyle='#8fa6ad';g.font='600 18px Saira,sans-serif';g.fillText(l,200,y);g.fillStyle='#fff';g.font='700 32px Saira,sans-serif';g.fillText(v,200,y+31)};t('Distance',(Math.max(0,me.s)/1000).toFixed(2)+' km',34);t('Overtakes',run.over,106);t('Coins',run.coins|0,178);cl.rt.needsUpdate=true};
/* ---------- run ---------- */
let on=false,run={},cur=0,want=0,nextB=0,head=0,tick=0,cam0=0,slide0=0;
const H=c=>c.k.W/2;
const clean=c=>{d1Clean(c);if(c.dm)DMG.mend(c.body);c.dm=null;c.rec=null;c.wreck=false;c.ut=null;c.cool=0;c.out=false;c.ask=0;c.fl=0;if(c.hn){c.hn.stop();c.hn=null}c.head.visible=c.tail.visible=true;c.head.userData.gone=c.tail.userData.gone=false;c.bl[0].visible=c.bl[1].visible=false};
const spawn=(c,first)=>{const two=opt.way;for(let tr=0;tr<6;tr++){let l=Math.floor(rnd()*4);if(c.t===6)l=0;else if(c.t===4||c.t===5)l=two?0:Math.floor(rnd()*2);const wr=D3.wrong();if(wr&&(c.t===6||c.t===4||c.t===5))l=3-l;const dir=wr||two&&l>1?-1:1,z=me.s+(first?55+rnd()*560:(dir<0?420:300)+rnd()*330);
  if(fleet.some(q=>q.on&&q!==c&&(Math.abs(q.z-z)<(q.lane===l?26+q.k.L:0))))continue;if(fleet.filter(q=>q.on&&q!==c&&(q.dir>0||wr)&&Math.abs(q.z-z)<20).length>(two?0:1))continue;
  Object.assign(c,{on:true,lane:l,to:l,dir,z,u:LANE[l],lu:0,v0:dir*(c.t===6?12+rnd()*2:two?18+rnd()*7:[17,20,24,28][wr?3-l:l]+rnd()*4-(c.t>3?3:0)),rel:z-me.s,sig:0,sigT:0,think:2+rnd()*6,brk:0,done:false});clean(c);c.v=c.v0;c.g.visible=true;return}};
const apart=()=>{const L=fleet.filter(c=>c.on),w=c=>c.block?c.k.L:c.k.W,l=c=>c.block?c.k.W:c.k.L;for(let k=0;k<2;k++)for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i],b=L[j],dz=b.z-a.z,pz=(l(a)+l(b))/2-Math.abs(dz);if(pz<=0)continue;const du=b.u-a.u,px=(w(a)+w(b))/2-Math.abs(du);if(px<=0||a.block&&b.block)continue;
 // the one behind gives way, or a police car slides across
 const m=a.block?b:b.block?a:a.pol&&!b.pol?a:b.pol&&!a.pol?b:dz>0?a:b,o=m===a?b:a,su=Math.sign(m.u-o.u||1),nu=m.u+su*(px+.04);if(px<pz&&Math.abs(nu)<EDGE-1)m.u=nu;else m.z+=Math.sign(m.z-o.z||-1)*(pz+.04);m.g.position.x=-m.u;m.g.position.z=m.z}};
const traffic=dt=>{traffic0(dt);apart()};
const traffic0=dt=>{police(dt);let n=0;const cap=Math.round((opt.mode===3?.7:1)*(Math.min(22,(opt.way?9:11)+me.s/450+(opt.diff||0)*2)));for(const c of fleet){if(c.pol)continue;if(c.on&&(c.z<me.s-95||c.z>me.s+980)){c.on=false;c.g.visible=false}if(c.on)n++}
 if(n<cap){const f=fleet.filter(c=>!c.on&&!c.pol);if(f.length&&rnd()<dt*5)spawn(f[Math.floor(rnd()*f.length)])}
 for(const c of fleet){if(!c.on)continue;c.cool=Math.max(0,(c.cool||0)-dt);if(c.dm){const w=c.g.localToWorld(V.set(0,.9,c.k.L/2-.5));DMG.smoke(c,w,{x:0,z:c.v},dt)}if(c.wreck){slide(c,dt);continue}if(c.pol){cop(c,dt);continue}if(c.limp){limpStep(c,dt);continue}let tv=c.v0*c.dir,gap=1e9,lead=0;const see=(u,z,v,L)=>{const g=(z-c.z)*c.dir-(L+c.k.L)/2;if(g>-1&&g<gap&&Math.abs(u-c.u)<1.9){gap=g;lead=v*c.dir}};for(const q of fleet)if(q!==c&&q.on&&q.dir===c.dir)see(q.u,q.z,q.v,q.k.L);see(me.u,me.s,me.v,4.5);
  const sp=c.v*c.dir;if(gap<8+sp*1.300)tv=Math.min(tv,Math.max(0,lead+(gap-6)*.45));const a=clamp((tv-sp)*1.500,-8,2);c.brk=a<-1.200?.35:Math.max(0,c.brk-dt);c.v+=a*c.dir*dt;c.z+=c.v*dt;
  {const g=(me.s-c.z)*c.dir,cl=Math.abs(me.u-c.u);if(c.dir>0){if(g>0&&g<18&&cl<1.900&&c.v>me.v+3)SFX.honk(c,.35+rnd()*.7);if(gap<16&&lead<4&&sp>3&&rnd()<dt*.8)SFX.honk(c,.6+rnd()*.8)}else if(g>0&&g<110&&cl<2.300&&me.v>8){SFX.honk(c,1.300);c.fl=1}
   // your horn or high beam asks the car ahead to move over; a siren behind does too
   c.ask=(c.ask||0);const beg=c.dir>0&&g<-3&&g>-48&&cl<2&&(SFX.on||me.flash>0);c.ask=beg?c.ask+dt:Math.max(0,c.ask-dt*.4);if(c.ask>.45&&!c.sig&&c.dir>0){c.ask=-1.500;const l=[c.lane-1,c.lane+1].filter(l=>l>=0&&l<(opt.way?2:4)&&clear2(c,l));if(l.length&&c.t!==4&&c.t!==5||l.length&&rnd()<.5){c.to=l[0];c.sig=Math.sign(c.to-c.lane);c.sigT=.35;c.think=5}else c.v0+=2.500}}
  {const n=Math.abs(c.z-me.s)<60;if(c.sh!==n){c.sh=n;c.g.children[0].castShadow=c.g.children[1].castShadow=n}}c.think-=dt;if(c.think<0&&!c.sig){c.think=3+rnd()*7;const s=rnd()<.5?1:-1,l=c.lane+s;if(c.t<4&&l>=0&&l<4&&(!opt.way||(c.dir>0?l<2:l>1))&&(gap<45||rnd()<.35)&&clear2(c,l)){c.sig=s;c.sigT=1.500;c.to=l}}
  if(c.sig){c.sigT-=dt;if(c.sigT<0){if(c.lane!==c.to&&!clear2(c,c.to)&&Math.abs(c.u-LANE[c.lane])<.3){c.sig=0;c.to=c.lane}else c.lane=c.to}}const d=LANE[c.lane]-c.u;c.lu=mix(c.lu,clamp(d*1.100,-1.700,1.700),1-Math.exp(-3*dt));c.u+=c.lu*dt;if(c.sig&&c.sigT<0&&Math.abs(d)<.15)c.sig=0;
  const b=c.sig&&(clock*2.6%1)<.55;c.bl[0].visible=!!b&&c.sig*c.dir>0;c.bl[1].visible=!!b&&c.sig*c.dir<0;c.tail.material=c.brk>0?mT1:mT0;c.g.position.set(-c.u,0,c.z);c.g.rotation.y=(c.dir<0?Math.PI:0)-Math.atan2(c.lu,Math.max(6,Math.abs(c.v)))*c.dir}};
const clear2=(c,l)=>![...fleet.filter(q=>q.on&&q!==c),{u:me.u,z:me.s,v:me.v,k:{L:4.5}}].some(q=>Math.abs(q.u-LANE[l])<2.2&&(q.z-c.z)*c.dir>-14-Math.max(0,(q.v-c.v)*c.dir)*1.800&&(q.z-c.z)*c.dir<16);
const pop=(t,s)=>{say(t,s||1)};
// what a hit does to a traffic vehicle; hard hits send it spinning
let d1By=0;const hitT=(q,zone,amt,push,spin)=>{if(ch&&q===ch.car&&!d1By)amt=Math.min(amt,4);const k=q.k,o={mesh:q.body,tail:q.tail,head:q.head,paint:q.body[0].material,w:k.W/2,z0:-k.L/2,z1:k.L/2,world:p=>{q.g.updateMatrixWorld();return q.g.localToWorld(p)},v:{x:0,z:q.v}};DMG.tell(q.label,DMG.hurt(q,zone,amt,o));if(!run.hit.includes(q.rec||0)){q.rec={label:q.label,dm:q.dm};run.hit.push(q.rec)}q.brk=2;if(amt>26&&!q.wreck){q.wreck=true;q.sig=0;q.vu=push;q.w=spin;q.yaw=q.g.rotation.y}else if(q.wreck){q.vu+=push*.6;q.w+=spin*.5}d1Hit(q,zone,amt,push,spin)};
const other=(q,dz,side)=>side?((side>0)===(q.dir>0)?'left':'right'):(dz>0)===(q.dir>0)?'rear':'front';
const crash=(q,dz,du,side,rel)=>{const c=me,amt=rel*(side?1.900:2.700)*(q.t>3&&q.t<6?1.250:q.t===6?.6:1),sg=Math.sign(du)||1;if(c.hitT>0&&amt<30)return;c.hitT=.35;hit=Math.max(hit,Math.min(1,amt/45));thud(Math.min(1,.35+amt/60));if(amt>30)thud(.7);buzz(amt>40?[80,40,120]:45);
 if(opt.arrest&&(opt.mode===2||opt.mode===3)&&!run.dead&&!run.caught&&amt>5&&(q.pol?!side&&dz>0:side?c.lv*sg>.4:dz>0)){run.caught={label:q.pol?'police car':String(q.label||'car'),kmh:Math.max(10,Math.round(c.v*3.6)),police:!!q.pol};run.t=0;run.wait=0;chaseStart()}const mine=side?(sg>0?'right':'left'):dz>0?'front':'rear';const ps=q.pol&&side;d1By=1;DMG.hitCar(c,mine,ps?Math.min(2,amt*.1):amt,side?dz*.5:-du*.6);hitT(q,other(q,dz,side?sg:0),ps?clamp(amt*2,8,18):amt*(q.t>3&&q.t<6?.6:1.100),sg*(1+rnd()*2+amt*.03),(rnd()-.5)*amt*.09-sg*amt*.02);d1By=0;run.mul=1;if(q.pol){heatUp(.35);if(amt>8)run.score+=amt*8}else if(opt.mode===3||amt>7)heatUp(pol.heat<1?1:.4);if(q.dm&&q.pol&&DMG.total(q.dm)>70&&!q.out){q.out=true;run.cops++;run.coins+=25;say('Police car out  +25',1.300)}SFX.honk(q,.9);
 if(!side){const m=q.t>3&&q.t<6?.85:.6,v=q.v;q.v=mix(q.v,c.v,1-m);c.v=dz>0?Math.max(0,mix(c.v,v,m)*.92):c.v+rel*.35;c.lv+=-sg*Math.min(4,amt*.05)}else c.v*=1-Math.min(.25,amt*.004);
 if(Math.max(c.dm.front,c.dm.rear,c.dm.left,c.dm.right)>=100){if(run.caught&&!run.busted){if(!run.limp)say('Badly damaged',1.5);run.limp=1;c.v*=.7}else{run.dead=true;if(!run.caught){run.t=0;run.why=1;say('Wrecked',2.2)}c.v*=.5}}else if(amt>18)say(amt>45?'Heavy crash':'Crash',1)};
// wrecks slide, spin, and take others with them
const slide=(c,dt)=>{c.v*=Math.exp(-.35*dt);c.v-=clamp(c.v,-7.500*dt,7.500*dt);c.vu*=Math.exp(-1.300*dt);c.w*=Math.exp(-1.100*dt);if(Math.abs(c.v)<1)c.w*=.9;c.z+=c.v*dt;c.u+=c.vu*dt;c.yaw+=c.w*dt;const lim=EDGE-c.k.W/2;if(Math.abs(c.u)>lim){c.u=Math.sign(c.u)*lim;if(Math.abs(c.vu)>1)hitT(c,(c.u>0)===(c.dir>0)?'right':'left',Math.abs(c.vu)*5,0,0);c.vu*=-.3}
 for(const q of fleet){if(q===c||!q.on)continue;const dz=q.z-c.z,du=q.u-c.u,L=(q.k.L+c.k.L)/2*.96,Wd=(q.k.W+c.k.W)/2*.95;if(Math.abs(dz)>L||Math.abs(du)>Wd)continue;const rel=Math.abs(q.v-c.v)+Math.abs(c.vu)*.7,sd=Wd-Math.abs(du)<(L-Math.abs(dz))*.5,s=Math.sign(du)||1;if(rel>3&&!(q.cool>0)){q.cool=.5;const a=rel*2.300;hitT(q,other(q,dz,sd?s:0),a,s*(1+rel*.08),(rnd()-.5)*rel*.12);hitT(c,sd?((s>0)===(c.dir>0)?'right':'left'):(dz>0)===(c.dir>0)?'front':'rear',a*.7,-s,0);run.pile++;if(Math.abs(c.z-me.s)<120)thud(Math.min(.8,rel/25))}
  const v=(q.v+c.v)/2;q.v=mix(q.v,v,.5);c.v=mix(c.v,v,.5);if(sd)q.u+=s*(Wd-Math.abs(du))*.5;else q.z+=Math.sign(dz)*(L-Math.abs(dz))*.5}
 c.g.position.set(-c.u,0,c.z);c.g.rotation.y=c.yaw;c.tail.material=mT1;c.bl[0].visible=c.bl[1].visible=(clock*2.6%1)<.5};
const auto=()=>{let best=0,bs=-1e9;for(let l=0;l<(opt.way?2:4);l++){let g=400;for(const q of fleet)if(q.on&&Math.abs(q.u-LANE[l])<2.3&&q.z>me.s-9)g=Math.min(g,q.dir>0?q.z-me.s:(q.z-me.s)*.3);const c=g-Math.abs(LANE[l]-me.u)*9;if(c>bs){bs=c;best=l}}let g=400,lv=99;for(const q of fleet)if(q.on&&Math.abs(q.u-me.u)<2.2&&q.z>me.s&&q.z-me.s<g){g=q.z-me.s;lv=q.v}inp.s=clamp((LANE[best]-me.u)*.5,-1,1);inp.an=1;const slow=me.v>lv+Math.max(0,(g-14)*.32);inp.b=slow?1:0;inp.g=slow||me.v>46?0:1};
const phys=dt=>{const c=me,k=c.k;if(run.dead){c.v=Math.max(0,Math.abs(c.v)-(run.flat?6:9)*dt);c.s+=c.v*dt;c.z=c.s;c.boost=false;return}
 const g=opt.auto?(inp.b?0:1):inp.g,b=inp.b;c.thr=g;c.shift=Math.max(0,c.shift-dt);if(k.ev)c.gear=1;else if(c.v>k.GR[c.gear]*.97&&c.gear<k.ng){c.gear++;c.shift=k.sft}else if(c.gear>1&&c.v<k.GR[c.gear-1]*.68)c.gear--;
 if(inp.h&&!c.dr&&c.v>4&&!run.busted)D3.start();c.draft=fleet.some(q=>q.on&&q.dir>0&&q.z-c.s>4&&q.z-c.s<22&&Math.abs(q.u-c.u)<1.300);c.drift=c.stunt=false;tank(c,inp.n,dt);let a=0;if((g||c.boost)&&c.shift<=0)a+=pull(c,c.v,1.35*k.mu);if(c.boost)a+=NOS;if(b)a-=c.v>.4?1.35*G*.85*k.br*(k.bk||1):4.500;a-=Math.sign(c.v)*(dragOf(c,c.v)+.2+(g?0:1.100));c.stuck=c.v<1.500&&c.v>-.5&&!b?(c.stuck||0)+dt:0;const off=Math.abs(c.u)>7.700;if(off)a-=2;c.off=0;
 if(!c.dr){c.v=clamp(c.v+a*dt,b&&c.v<.6?-7:Math.min(0,c.v),95);if(!b&&!g&&Math.abs(c.v)<.2)c.v=0;c.brk=!!b&&c.v>.5;c.ax=mix(c.ax,a,.12)}c.steer+=clamp(inp.s-c.steer,-(inp.an?14:4.500)*dt,(inp.an?14:4.500)*dt);
 if(c.dr)D3.step(dt,b,g);else{const sn=opt.loc==='snow',lt=(c.steer+(c.dm.right-c.dm.left)*.0012)*Math.min(c.v*.3,8.200)*(1+.25*(inp.x||0))*(sn?.8:1),am=G*1.02*k.mu*(sn?.55:1)*(b&&c.v>3?.72:1)*(c.dm.front>70?.88:1),dem=(lt-c.lv)*4.4,la=clamp(dem,-am,am);c.la=(c.la||0)+(la-(c.la||0))*Math.min(1,dt/.12);c.lv+=c.la*dt;c.ay=-c.la;c.u+=(c.lv-cur*c.v*c.v*.2)*dt;c.slip=c.brk&&c.v>12?2.2:c.v>8?clamp((Math.abs(dem)-am*.78)/am,0,1.4)*4.2:0;c.hx=(c.hx||0)*Math.exp(-5*dt)}const hf=c.dr?D3.half(c):null;
 const lim=EDGE-(hf?hf[0]+.13:1.050);if(Math.abs(c.u)>lim){const s=Math.sign(c.u),q=c.lv*s;c.u=s*lim;if(q>.4){hit=Math.max(hit,Math.min(.7,q/7));if(c.hitT<=0){thud(Math.min(1,q/7));buzz(40);c.hitT=.25;DMG.hitCar(c,s>0?'right':'left',q*2.200,0);if((c.dm.left>=100||c.dm.right>=100)&&!(run.caught&&!run.busted)){run.dead=true;run.t=0;say('Wrecked',2.2)}else if(c.dm.left>=100||c.dm.right>=100)run.limp=1}for(let i=0;i<6;i++)puff.add(-c.u-s*.95,.5+rnd()*.3,c.s+rnd()*3-1,(rnd()-.5)*3,1+rnd()*2,c.v*.6+rnd()*4,.06,.4,[1,.75,.35],1,9);c.v*=1-Math.min(.12,q*.018);run.mul=1}c.lv=-s*.8}c.hitT-=dt;c.s+=c.v*dt;c.h=c.dr?-c.dr.p:-Math.atan2(c.lv,Math.max(10,c.v))-(c.hx||0);
 for(const q of fleet){if(!q.on)continue;const dz=q.z-c.s,du=q.u-c.u,L=((hf?hf[1]*2:4.4)+q.k.L)/2,Wd=(hf?hf[0]:.92)+H(q);if(Math.abs(dz)<L&&Math.abs(du)<Wd){const ox=Wd-Math.abs(du),rel=c.v-q.v;const side=ox<.75&&ox<(L-Math.abs(dz)),sg=Math.sign(du)||1;
   if(side){c.u-=sg*ox;const p=Math.abs(rel)*.14+Math.abs(c.lv-(q.lu||q.vu||0))*1.600;crash(q,dz,du,true,p);c.lv=-sg*1.600}
   else if(dz>0?rel>0:rel<0){crash(q,dz,du,false,Math.abs(rel));if(dz>0){c.s=q.z-L-.05;if(c.v>q.v)c.v=Math.max(0,q.v-.5)}else{q.z=c.s-L-.05;q.v=Math.min(q.v,c.v-.5)}}if(run.dead)return}
  if(!q.pol&&!q.done&&dz<-1&&q.rel>-1){q.done=true;const gap=Math.abs(du)-Wd;if(q.dir>0)run.over++;if(gap<.75&&rnd()<.6)SFX.honk(q,.4+rnd()*.7);if(gap<1.100&&Math.abs(c.v-q.v)>5&&c.v>20){run.close++;run.mul=Math.min(5,run.mul+1);run.mt=5;const pt=(q.dir<0?20:10)*run.mul;run.coins+=pt*.3;run.score+=pt*10;c.nos=Math.min(1,c.nos+.07);pop((q.dir<0?'Oncoming pass':'Close pass')+'  \u00d7'+run.mul,1);beep(660+run.mul*90,.12)}else if(q.dir>0){run.coins+=2;run.score+=20}}if(dz>1)q.done=false;q.rel=dz}
 {const w=me.m.g.localToWorld(V.set(0,.95,1.500));DMG.smoke(c,w,{x:0,z:c.v},dt)}run.mt-=dt;if(run.mt<0)run.mul=1;run.top=Math.max(run.top,c.v);const f=c.v>27.8?1+(c.v-27.8)*.04:.4;run.score+=Math.max(0,c.v)*dt*f*(D3.wrong()?2:opt.way&&c.u>0?1.6:1);run.coins+=c.v*dt*f/45};
/* ---------- Team D3: drifting, the handbrake turn and turning round on the highway ----------
   The highway code always drives "forwards" along s. While the car slides it gets a real heading (p, to the
   right of the road direction) and a velocity in two directions (me.v along the road, me.lv across it).
   When the nose has swung past sideways the whole frame is turned by half a circle: road, scenery, traffic,
   police, smoke and camera together, so nothing moves on the screen and everything else keeps working. */
const D3=(()=>{
 let sg=1,C=0,cy=0;const st={flips:0,get sg(){return sg},get cy(){return cy}};
 const sm=(a,b,x)=>{const u=clamp((x-a)/(b-a),0,1);return u*u*(3-2*u)},spd=()=>Math.hypot(me.v,me.lv),geoS=()=>C+sg*me.s;
 const sync=()=>{geo.value.set(sg,C);WG.rotation.y=sg>0?0:Math.PI;WG.position.z=-sg*C};
 const reset=()=>{sg=1;C=0;cy=0;st.flips=0;me.dr=null;me.hx=0;sync()};
 const wrong=()=>sg<0&&!opt.way;
 // place road strips, scenery and sea so that there is always road where the camera looks
 const world=()=>{const g=geoS(),mid=me.dr&&Math.abs(me.dr.p)>.8||Math.abs(cy)>.8,z=mid?Math.floor((g-500)/60)*60:sg>0?Math.floor(g/60)*60:Math.ceil((g-1000)/60)*60;for(const o of strips)o.position.z=z;
  chunks.forEach((c,i)=>{const b=(i-1)*CH,p=CH*3;c.position.z=mid?b+Math.round((g-CH/2-b)/p)*p:sg>0?b+Math.ceil((g-110-CH-b)/p)*p:b+Math.floor((g+110-b)/p)*p});sea.position.set(-840,-3.5,g+(mid?0:900*sg))};
 const start=()=>{me.dr={p:Math.atan2(me.lv,Math.max(10,me.v)),r:0,pts:0,t:0,turn:0,off:0};me.hx=0};
 const bank=d=>{const n=Math.round(d.pts/10)*10;if(n>=80){const m=d.t>4?3:d.t>2?2:1;run.score+=n*m;run.coins+=n*m/60;run.drift=(run.drift||0)+n*m;run.bestDrift=Math.max(run.bestDrift||0,n*m);say('Drift  +'+n*m,1.3)}};
 const flip=()=>{const c=me,d=c.dr,z0=c.s,g=geoS();sg=-sg;C=g-sg*z0;const k=Math.sign(d.p)||1;d.p-=k*Math.PI;c.u=-c.u;c.v=-c.v;c.lv=-c.lv;c.la=0;cy=cy+k*Math.PI;cam0=-cam0;slide0=0;cur=want=0;nextB=c.s+350;st.flips++;
  for(const q of fleet){if(!q.on)continue;q.z=2*z0-q.z;q.u=-q.u;q.v=-(q.v||0);q.lu=-(q.lu||0);q.rel=q.z-z0;if(q.vu)q.vu=-q.vu;if(q.yaw!=null)q.yaw+=Math.PI;
   if(q.pol){if(!q.block||ch&&ch.car===q){if(!q.wreck){q.ut={k:0,side:q.u>c.u?1:-1};q.yaw=0}}}
   else{q.v0=-(q.v0||0);q.dir=-q.dir;q.lane=3-q.lane;q.to=3-q.to;q.sig=-q.sig;q.done=q.rel<-1}
   q.g.position.set(-q.u,0,q.z);q.g.rotation.y+=Math.PI}
  if(ch){ch.k=-ch.k;if(ch.wait0)ch.car.ut=null;if(ch.film){ch.film=ch.officer=false;gun.visible=false;if(PPL){const {cop}=people();cop.g.visible=false;legs(cop,1)}}}
  puff.flip(z0);skid.flip(z0);sync();say(wrong()?'Wrong way!':'Turned round',1.6)};
 // a police car that you have just turned away from brakes, turns round and comes after you
 const uturn=(c,dt)=>{const o=c.ut;if(c.v<0){c.v=Math.min(0,c.v+9*dt);c.z+=c.v*dt;if(Math.abs(c.z-me.s)<16&&Math.abs(c.u-me.u)<2.6)c.u+=o.side*3.2*dt}if(c.v>-5)o.k=Math.min(1,o.k+dt/1.9);
  c.u=clamp(c.u+(o.k>0&&o.k<1?-Math.sign(c.u||1)*1.6*dt:0),-EDGE+1.4,EDGE-1.4);c.brk=.3;c.lu=0;c.g.position.set(-c.u,0,c.z);c.g.rotation.y=Math.PI*(1-sm(0,1,o.k))*o.side;if(o.k>=1&&c.v>-.1){c.ut=null;c.v=2;c.ram=2.5;c.g.rotation.y=0}};
 const half=c=>{const p=c.dr.p;return [Math.abs(Math.cos(p))*.92+Math.abs(Math.sin(p))*2.15,Math.abs(Math.cos(p))*2.2+Math.abs(Math.sin(p))*.92]};
 // one physics step while sliding; c.v and c.lv stay the velocity along and across the road
 const step=(dt,b,g)=>{const c=me,d=c.dr,k=c.k,hb=!!inp.h,s=c.steer,cs=Math.cos(d.p),sn=Math.sin(d.p),v=spd(),vl=c.v*cs+c.lv*sn,vr=-c.v*sn+c.lv*cs,be=v>.6?Math.atan2(vr,vl):0,gr=(opt.loc==='snow'?.55:opt.wet?.8:1)*k.mu,slow=1-sm(17,25,v),free=Math.abs(s)<.12;
  d.t+=dt;
  // yaw: the steering turns the nose, the tyres pull it back towards the way the car is moving
  let R,K,q=7;const xs=1+.3*(inp.x||0);if(hb){R=s*xs*mix(1.55,3.1,slow);K=mix(13.5,.6,slow)}else{const m=sm(3,9,v);R=mix(s*clamp(vl*.35,-1,1.5)+s*.25,s*1.15,m);K=11*m}
  let tq=(R-d.r)*q+K*Math.sin(be);if(free&&!hb){const w=Math.max(.35,Math.min(1,v/5));tq+=(-clamp((d.p+clamp(c.u*.02,-.08,.08))*2.4,-2.3,2.3)*w-d.r)*5}
  d.r=clamp(d.r+tq*dt,-3.4,3.4);d.p+=d.r*dt;d.turn+=d.r*dt;
  // tyres: weak sideways when the rear is locked, engine or brakes along the car
  const mL=(hb?.5:.78)*G*gr,aR=-Math.sign(vr)*Math.min(mL*Math.tanh(Math.abs(vr)/1.4),Math.abs(vr)/dt);let aL=0;
  if(hb)aL=-Math.sign(vl)*Math.min(.3*G*gr,Math.abs(vl)/dt);else if(b)aL=-Math.sign(vl)*Math.min(.8*G*gr,Math.abs(vl)/dt);else if(g||c.boost)aL=Math.min(.68*G*gr,pull(c,v,1.35*k.mu))*(free&&vl>1&&Math.abs(d.p)>.45&&v<14?.35:1)+(vl<0?3:0)+(c.boost?NOS:0);aL-=Math.sign(vl)*Math.min(dragOf(c,vl)+.2,Math.abs(vl)/dt);
  const wide=v>18?.55:1;c.v=clamp(c.v+(aL*cs-aR*sn)*dt,-95,95);c.lv+=(aL*sn+aR*cs)*dt*wide;if(free&&!hb)c.lv*=Math.exp(-1.3*dt);
  c.u+=(c.lv-cur*c.v*c.v*.2*Math.max(0,cs))*dt;c.ay=-aR;c.ax=mix(c.ax,aL,.12);c.brk=!!b||hb;
  c.slip=Math.min(6.5,Math.abs(Math.sin(be))*Math.min(v,22)*.5+(hb&&v>4?2.4:0));const ang=Math.abs(Math.atan2(vr,Math.abs(vl)));c.drift=ang>.17&&v>6;
  if(c.drift){d.pts+=ang*57*v*.1*dt;d.off=0;c.nos=Math.min(1,c.nos+.12*dt);if(Math.abs(c.u)>EDGE-1.4)d.pts*=1-dt}else d.off+=dt;
  if(Math.abs(d.turn)>Math.PI*2){d.turn=0;run.score+=500;run.coins+=8;say('Full spin  +500',1.2)}
  if(Math.abs(d.p)>Math.PI/2+.45)flip();
  if(!hb&&vlOk(c)&&Math.abs(d.p)<.1&&Math.abs(be)<.1&&Math.abs(d.r)<.35||!hb&&v<.7&&Math.abs(d.p)<.14){const h=Math.atan2(c.lv,Math.max(10,c.v));c.hx=d.p-h;bank(d);c.dr=null;c.drift=false}};
 const vlOk=c=>c.v*Math.cos(c.dr.p)+c.lv*Math.sin(c.dr.p)>-.5;
 // tyre marks and smoke from the rear wheels, wherever they point
 let em=0;const marks2=dt=>{const c=me,h=c.h,s=Math.sin(h),k=Math.cos(h),ra=c.k.AX?.[0]??-1.35,v=spd(),on2=c.dr&&c.slip>1&&!run.dead,sw=c.slip/6.5;
  const lk=!on2&&c.brk&&c.v>14&&tyre>.5;if(on2||lk){const a=clamp((on2?sw:.5)*.6,0,.55)*(opt.wet?.3:1)*(opt.loc==='snow'?.35:1);for(const [i,w] of [[0,.8],[1,-.8]])skid.put(i,-c.u+s*ra+k*w,.035,c.s+k*ra-s*w,h,a)}else skid.lift();
  if(!on2)return;em+=dt*(opt.q?46:24)*sw*Math.min(1,v/8);const sn2=opt.loc==='snow';while(em>1){em--;const w=rnd()<.5?.8:-.8,a=c.lv,b2=c.v;puff.add(-c.u+s*ra+k*w+rnd()*.3-.15,.22,c.s+k*ra-s*w+rnd()*.3-.15,-a*.25+rnd()-.5,.5+rnd()*.5,b2*.25+rnd()-.5,.75+rnd()*.4,1.5+rnd()*.9,sn2?[.95,.96,.98]:[.87,.87,.87],(opt.wet?.12:.34)*Math.min(1,sw*1.3))}};
 // the camera follows between the way the car moves and the way it points, and swings right round in a turn
 const O=new T.Vector3();const camera=dt=>{let t=0;if(me.dr){const a=Math.abs(me.h);t=me.h*(.5+.5*sm(1,2.1,a))}cy+=(t-cy)*(1-Math.exp(-(me.dr?5:3.5)*dt));if(Math.abs(cy)<.0005&&!t)cy=0;if(!cy)return;const s=Math.sin(cy),k=Math.cos(cy);for(const p of [cam.position,V2]){O.set(p.x+me.u,0,p.z-me.s);p.x=-me.u+O.x*k+O.z*s;p.z=me.s-O.x*s+O.z*k}cam.position.x=clamp(cam.position.x,-EDGE-3.5,EDGE+3.5)};
 // the road's curve is drawn by depth, so it fades out while the camera looks sideways
 const bendK=()=>clamp(1-Math.abs(cy)*1.6,0,1);
 return {st,reset,world,start,step,flip,uturn,half,marks2,camera,bendK,wrong,spd,sun:v=>sg>0?v:O.set(-v.x,v.y,-v.z),rot:()=>sg>0?0:Math.PI,toW:(x,z)=>[sg*x,sg*(z-C)]}})();
// number plates for the traffic: one shared sheet of plates, two small signs per vehicle
let plT=null,plM=null,plCC='';const plates=()=>{const cc=PL_CC(),C=4,RW=16;if(plCC===cc)return;plCC=cc;if(!plT){plT=new T.CanvasTexture(cv(1024,1024,()=>{}));plT.colorSpace=T.SRGBColorSpace;plT.anisotropy=8;plM=mat({map:plT,roughness:.4,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4})}
 const g=plT.image.getContext('2d');g.clearRect(0,0,1024,1024);g.fillStyle='#222';g.fillRect(0,0,1024,1024);for(let i=0;i<C*RW/2;i++){const no=plateNo(cc);for(const e of [0,1]){const n=i*2+e;plate(g,cc,no,n%C*256,Math.floor(n/C)*64,256,64,!!e)}}plT.needsUpdate=true;
 const [w,h]=psz(cc),spot={};fleet.forEach((c,i)=>{for(const q of c.pl||[])q.removeFromParent();c.pl=[];if(!c.body?.[0])return;const src=c.body[0].userData.g0||c.body[0].geometry,big=c.k.H>2.6;
  for(const s of [1,-1]){const key=src.uuid+s;if(spot[key]===undefined){const t=new T.Group(),m=c.body.slice(0,2).map(o=>new T.Mesh(o.userData.g0||o.geometry,new T.MeshBasicMaterial({side:T.DoubleSide})));t.add(...m);const q=hang(t,m,plM,w,h,s,big?1.0:s>0?.62:.95,.36,0,.25);spot[key]=q?[q.position.clone(),q.rotation.clone()]:null}const S0=spot[key];if(!S0)continue;const geo=new T.PlaneGeometry(w,h),u=geo.attributes.uv,n=(i*2)%(C*RW)+(s<0?1:0),x=n%C,y=Math.floor(n/C);for(let k=0;k<u.count;k++)u.setXY(k,(x+u.getX(k))/C,1-(y+1-u.getY(k))/RW);const q=new T.Mesh(geo,plM);q.position.copy(S0[0]);q.rotation.copy(S0[1]);q.userData.badge=1;c.g.add(q);c.pl.push(q)}})};

const start=()=>{on=true;act=S;D3.reset();if(!fleet.length)makeFleet();plates();dressCops();RSND.voice(VCC());if(loc!==opt.loc+(opt.night?1:0)||RAINA.was!==opt.wet){RAINA.was=opt.wet;setLoc(opt.loc);shore(opt.loc==='coast'?1:opt.loc==='village'?2:0);RAINA.apply(S,U,sun,hemi,mR,mG)}mid1.visible=!opt.way;mid2.visible=!!opt.way;S.add(me.m.g,puff.o,skid.o);skid.reset();seed=(Date.now()%2147480000)+1;Object.assign(me,{s:0,u:-1.8,lv:0,v:17,r:0,ax:0,ay:0,steer:0,gear:2,shift:0,slip:0,nos:.6,wa:0,fin:null,boost:false,hitT:0,h:0,brk:0,spin:false,burnout:false,ry:0});run={score:0,coins:0,over:0,close:0,mul:1,mt:0,top:0,dead:false,t:0,hit:[],pile:0,cops:0,esc:0,time:0,n:opt.best.hw||0};cur=want=0;nextB=350;head=0;fleet.forEach(c=>{c.on=false;c.g.visible=false;clean(c)});for(let i=0;i<10;i++)spawn(fleet[Math.floor(rnd()*22)],1);chunks.forEach((c,i)=>c.position.z=(i-1)*CH);DMG.reset();R.toneMappingExposure=expo;me.lt=TH3[opt.loc].stars||opt.night?1:0;lamps();cutStop();chaseReset();driverIn(true);Object.assign(pol,{heat:0,bust:0,far:0,next:0,bl:900});for(const c of COPS){c.on=false;c.g.visible=false}if(opt.mode===3){heatUp(2);say('Outrun the police',1.800)}
 $('crack').setAttribute('hidden','');document.body.dataset.hw=1;cl.accent.color.set(COLS[opt.col]);say('Go!',1);if(!cl.warm){cl.warm=1;R.compile(S,cam)}};
const stop=()=>{cutStop();chaseReset();driverIn(true);on=false;act=scene;scene.add(me.m.g,puff.o,skid.o);skid.reset();D3.reset();bend.value.set(0,0);weather();$('heat').hidden=true;delete document.body.dataset.hw;$('crack').setAttribute('hidden','')};
const end=()=>{const c=Math.round(run.coins);opt.coins+=c;const rec=run.score>run.n;if(rec)opt.best.hw=Math.round(run.score);const pr=opt.mode===3&&run.time>(opt.best.po||0);if(pr)opt.best.po=run.time;save();SFX.siren(null);$('dT').textContent=Math.round(run.score).toLocaleString('en')+' points';$('dS').textContent=rec?'New high score':'High score '+(opt.best.hw||0).toLocaleString('en');if(run.busted)$('dT').textContent='Busted: '+$('dT').textContent;if(opt.mode===3)$('dS').textContent='Chase time '+fmt(run.time)+(pr?', a new record':'');rowsOut([['Distance',(Math.max(0,me.s)/1000).toFixed(2)+' km'],['Overtakes',run.over],['Close passes',run.close],['Top speed',Math.round(run.top*3.6)+' km/h'],['Vehicles hit',run.hit.length],...(run.drift?[['Drift points',Math.round(run.drift).toLocaleString('en')],['Best drift',Math.round(run.bestDrift).toLocaleString('en')]]:[]),['Police escaped',run.esc],['Police cars stopped',run.cops],['Coins earned','+'+c],...(run.busted?[['Arrested for',run.caught?'Hitting a '+run.caught.label.toLowerCase():'Running from police']]:[])]);DMG.report($('rep'),run.hit);$('done').scrollTop=0;$('done').hidden=false;$('hud').hidden=true};
const q0=new T.Quaternion(),flip=new T.Quaternion().setFromEuler(new T.Euler(0,Math.PI,0)),eul=new T.Euler(0,0,0,'YXZ');
// seat the camera in any car; the same cockpit serves the circuit
const sit=(c,por,dt)=>{const k=c.m.k;cockWheel(k);const R0=Math.max(...k.CT.map(a=>a[1])),ey=R0-.2,ez=k.side[1]-.62;if(cock.parent!==c.m.b)c.m.b.add(cock);cock.position.set(0,ey,ez);c.m.g.updateMatrixWorld(true);cam.position.set(cl.E,ey,ez);c.m.b.localToWorld(cam.position);c.m.b.getWorldQuaternion(q0);cam.quaternion.copy(q0).multiply(flip).multiply(new T.Quaternion().setFromEuler(eul.set(por?-.2:-.125,(por?.0:.035)-c.steer*.05,0)));
 shake=Math.max(c.boost&&!still?.14:0,shake-dt*2.4,still?0:hit);hit=0;const j=shake*shake*.05+(still?0:clamp(c.v/90,0,1)*.0012);cam.position.y+=Math.sin(clock*83)*j;cam.position.x+=Math.sin(clock*67)*j;cl.w.rotation.z=-whS*Math.PI/180;tick++;if(tick%4===0)drawCluster();if(!on){if(tick%2===1)VIS.dash(cl.vrt);mirror(c,scene)}};
// real mirrors: a small second view from the tail, every third frame
const mirror=(c,sc)=>{if(!opt.q||FX.s<.62||tick%(4-opt.q))return;hdr.value=1;const g=c.m.g,b=bend.value.x,sh=R.shadowMap.autoUpdate;rcam.position.set(0,1.35,-1.900);g.localToWorld(rcam.position);V2.set(0,1.0,-30);g.localToWorld(V2);rcam.up.set(0,1,0);rcam.lookAt(V2);bend.value.x=-b;R.shadowMap.autoUpdate=false;g.visible=false;R.setRenderTarget(cl.mrt);R.render(sc,rcam);R.setRenderTarget(null);hdr.value=0;g.visible=true;R.shadowMap.autoUpdate=sh;bend.value.x=b};
const drawTrack=()=>{const g=cl.rv.getContext('2d');g.fillStyle='#071318';g.fillRect(0,0,384,232);g.drawImage($('map'),0,14,204,204);const t=(l,v,y)=>{g.textAlign='left';g.textBaseline='alphabetic';g.fillStyle='#8fa6ad';g.font='600 18px Saira,sans-serif';g.fillText(l,214,y);g.fillStyle='#fff';g.font='700 32px Saira,sans-serif';g.fillText(v,214,y+31)};t('Lap',fmt(state==='race'?(me.fin||raceT)-Math.max(0,me.lapT):0),34);t('Best',fmt(me.best),106);t('Position',opt.mode?'Free':(rank().indexOf(me)+1)+' of 6',178);cl.rt.needsUpdate=true};
const view=(c,ck)=>{const m=c.m;for(const o of m.ext)o.visible=!ck&&!o.userData.gone;m.hood.visible=ck;cock.visible=ck;document.body.dataset.cock=ck?1:0};
/* ---------- the arrest: the police car pulls up, the officer walks over, cuffs you and takes you away ---------- */
let cut=null;const Q=new T.Quaternion(),ZA=new T.Vector3(0,0,1);
const cuffGeo=new T.TorusGeometry(4.3,.75,8,20),cuffMat=mat({color:0xc9d0d6,metalness:.95,roughness:.22});
const smooth=(a,b,t)=>{const u=clamp((t-a)/(b-a),0,1);return u*u*(3-2*u)};
// the seated driver leaves the car once the person on the road appears
// ---------- who is on duty: country, and a man or a woman for each role ----------
const CC=()=>['in','bd','us','uk','ae'].includes(opt.country)?opt.country:'in',VCC=()=>{const v=opt.voice||'auto',l=opt.lang,c=CC();if(v==='hi'||v==='auto'&&l==='hi')return 'in';if(v==='bn'||v==='auto'&&l==='bn')return 'bn';if(v==='en')return c==='us'||c==='ae'?'us':'uk';return c==='ae'?'us':c==='bd'?'bn':c};
let CAST=null;const gender=v=>v===1?'m':v===2?'f':Math.random()<.5?'m':'f';
const castNow=()=>(window.__cast=CAST??={o:gender(+opt.officer),d:gender(+opt.driver)});
const voiceKeys=text=>{const fixed={'Police! Stop the engine.':'stop_engine','Step out of the car.':'step_out','Keep your hands where I can see them.':'hands','Turn around. You are under arrest.':'turn','Walk to the police car.':'walk','Watch your head. Get in.':'head','We are going to the station.':'station','Police! Pull over!':'pull','Stop your car now, or we will shoot your tyres!':'shoot','You were running from the police.':'ran','That is why you are under arrest.':'why','You attacked a police vehicle. That is a serious offence.':'attack','That is over speeding and dangerous driving.':'speeding','That is careless and dangerous driving.':'careless'};if(fixed[text])return [fixed[text]];if(/^I am (really )?sorry/.test(text))return ['sorry_'+castNow().o];const m=text.match(/^You hit an? (.+) at (\d+) kilometres/);return m?['hit_'+m[1].replace(/ /g,'_'),'spd'+Math.max(20,Math.min(200,Math.round(m[2]/10)*10))]:null};
// subtitles stay in English; the voices speak the language of the country
const speak=(who,text)=>{if(!opt.snd)return;RSND.voice(VCC());const k=voiceKeys(text),c=castNow(),g=who?c.d:c.o;if(k&&RSND.say(k.map(x=>g+'_'+x)))return;if(!['us','uk'].includes(VCC())||!window.speechSynthesis)return;try{const u=new SpeechSynthesisUtterance(text);u.lang='en-US';u.pitch=g==='f'?1.2:.8;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}};
const hush=()=>{RSND.hush();try{window.speechSynthesis?.cancel()}catch(e){}};
const charge=()=>{const c=run.caught;if(!c)return ['You were running from the police.','That is why you are under arrest.'];const n=c.label.toLowerCase(),a=/^[aeiou]/.test(n)?'an ':'a ';return [`You hit ${a}${n} at ${c.kmh} kilometres an hour.`,c.police?'You attacked a police vehicle. That is a serious offence.':c.kmh>90?'That is over speeding and dangerous driving.':'That is careless and dangerous driving.']};
// cut doors out of any car (player or police) so that they can swing open
const carve=(root,sx,W2,H,spans,y0,y1,skip)=>{root.updateMatrixWorld(true);const inv=root.matrixWorld.clone().invert(),V=new T.Vector3(),undo=[],add=[],hinge=[],xm=W2*.55;
 const pv=spans.map(([z0,z1])=>{const g=new T.Group();g.position.set(sx*W2*.9,0,z1);root.add(g);add.push(g);hinge.push(g);return g});
 const meshes=[];root.traverse(o=>{if(o.isMesh&&!o.isSkinnedMesh&&!o.isInstancedMesh&&o.visible&&!skip?.(o))meshes.push(o)});
 for(const m of meshes){const geo=m.geometry,rel=inv.clone().multiply(m.matrixWorld);if(!geo.boundingBox)geo.computeBoundingBox();const bb=geo.boundingBox.clone().applyMatrix4(rel);
  if((sx>0?bb.max.x<xm:bb.min.x>-xm)||bb.max.y<y0||bb.min.y>y1||!spans.some(([z0,z1])=>bb.max.z>z0&&bb.min.z<z1))continue;
  const names=Object.keys(geo.attributes),sizes=names.map(n=>geo.attributes[n].itemSize),off={};let P=0;names.forEach((n,i)=>{off[n]=P;P+=sizes[i]});const pa=geo.attributes.position,ix=geo.index?.array,N=ix?ix.length:pa.count;
  const vert=i=>{const v=[];names.forEach((n,k)=>{const a=geo.attributes[n];for(let j=0;j<sizes[k];j++)v.push(a.getComponent(i,j))});V.fromBufferAttribute(pa,i).applyMatrix4(rel);v.push(V.x,V.y,V.z);return v};
  const many=Array.isArray(m.material),grp=many&&geo.groups.length?geo.groups:[{start:0,count:N,materialIndex:0}],parts=[];let out;const emit=(to,poly)=>{for(let i=1;i+1<poly.length;i++)out[to].push(poly[0],poly[i],poly[i+1])};
  const split=(poly,o,v,sign)=>{const inn=[],ex=[];for(let i=0;i<poly.length;i++){const a=poly[i],b=poly[(i+1)%poly.length],da=(a[o]-v)*sign,db=(b[o]-v)*sign;(da>=0?inn:ex).push(a);if((da>=0)!==(db>=0)){const u=da/(da-db),q=a.map((n,j)=>n+(b[j]-n)*u);inn.push(q);ex.push(q)}}return [inn,ex]};
  for(const G_ of grp){out=[[],...spans.map(()=>[])];parts.push([G_.materialIndex,out]);
  for(let i=G_.start;i<Math.min(N,G_.start+G_.count);i+=3){const t=[0,1,2].map(j=>vert(ix?ix[i+j]:i+j));let rest=[t];
   if(t.some(v=>v[P]*sx>xm))spans.forEach(([z0,z1],k)=>{const todo=rest;rest=[];for(let poly of todo){for(const [o,v,sg] of [[P+2,z0,1],[P+2,z1,-1],[P+1,y0,1],[P+1,y1,-1],[P,sx*xm,sx]]){const [inn,ex]=split(poly,o,v,sg);if(ex.length>2)rest.push(ex);poly=inn;if(poly.length<3)break}if(poly.length>2)emit(k+1,poly)}});
   for(const q of rest)emit(0,q)}}
  if(!parts.some(([,o])=>o.slice(1).some(l=>l.length)))continue;
  const sub=j=>{const list=[],g=new T.BufferGeometry();for(const [mi,o] of parts){if(many&&o[j].length)g.addGroup(list.length,o[j].length,mi);for(const v of o[j])list.push(v)}names.forEach((n,k)=>{const a=new Float32Array(list.length*sizes[k]);list.forEach((v,i)=>{for(let j=0;j<sizes[k];j++)a[i*sizes[k]+j]=v[off[n]+j]});g.setAttribute(n,new T.BufferAttribute(a,sizes[k]))});return g};
  undo.push([m,geo]);m.geometry=sub(0);
  spans.forEach((q,k)=>{if(!parts.some(([,o])=>o[k+1].length))return;const d=new T.Mesh(sub(k+1),m.material);d.castShadow=true;d.matrixAutoUpdate=false;d.matrix.makeTranslation(-pv[k].position.x,0,-pv[k].position.z).multiply(rel);pv[k].add(d);add.push(d)})}
 const dark=mat({color:0x0b0d10,roughness:.9}),seat=mat({color:0x23272d,roughness:.8}),put=(w,h,l,m,x,y,z)=>{const o=new T.Mesh(box(w,h,l),m);o.position.set(x,y,z);root.add(o);add.push(o)};
 spans.forEach(([z0,z1])=>{const L=(z1-z0)*.6,zc=z0+L/2+.04;put(.04,(y1-y0)*.55,L,dark,sx*W2*.3,y0+(y1-y0)*.28,zc);put(W2*.5,.05,L,dark,sx*W2*.55,y0+.02,zc);put(W2*.32,.12,L*.7,seat,sx*W2*.52,y0+.14,zc)});
 (window.__cv??=[]).push(meshes.map(m=>{m.geometry.computeBoundingBox();const b=m.geometry.boundingBox.clone().applyMatrix4(inv.clone().multiply(m.matrixWorld));return [b.min.x,b.max.x,b.min.y,b.max.y,b.min.z,b.max.z].map(v=>+v.toFixed(2)).join(' ')+' n'+m.geometry.attributes.position.count+' m'+(m.geometry.index?1:0)+' '+m.material.color?.getHexString()}));
 return {open:(k,a)=>{hinge[k].rotation.y=-sx*a*1.1},
  handle:k=>{const [z0,z1]=spans[k];hinge[k].updateWorldMatrix(true,false);return hinge[k].localToWorld(new T.Vector3(sx*W2*.1,y0+(y1-y0)*.55,z0-z1+.12))},
  close:()=>{for(const [m,g] of undo)m.geometry=g;for(const o of add)o.removeFromParent()}}};
// two-bone solver: puts a hand or a foot exactly on a point in the world
const ik=(p,names,to,pole,w=1)=>{const [u,f,h]=names.map(n=>p.by[n]);p.g.updateMatrixWorld(true);
 const S0=u.getWorldPosition(new T.Vector3()),E0=f.getWorldPosition(new T.Vector3()),H0=h.getWorldPosition(new T.Vector3()),l1=S0.distanceTo(E0),l2=E0.distanceTo(H0),gq=p.g.getWorldQuaternion(new T.Quaternion()),dir=to.clone().sub(S0),d=clamp(dir.length(),Math.abs(l1-l2)+.01,l1+l2-.002);dir.normalize();
 const pv=new T.Vector3(...pole).applyQuaternion(gq);pv.addScaledVector(dir,-pv.dot(dir)).normalize();const c=clamp((l1*l1+d*d-l2*l2)/(2*l1*d),-1,1),el=S0.clone().addScaledVector(dir,l1*c).addScaledVector(pv,l1*Math.sqrt(1-c*c)),wr=S0.clone().addScaledVector(dir,d),iq=gq.invert();
 const a=el.clone().sub(S0).applyQuaternion(iq),b=wr.sub(el).applyQuaternion(iq);p.aim(names[0],names[1],a.x,a.y,a.z,w);p.aim(names[1],names[2],b.x,b.y,b.z,w)};
const reach=(p,s,to,w=1)=>{if(w<=0)return;ik(p,[`Bip01_${s}_UpperArm`,`Bip01_${s}_Forearm`,`Bip01_${s}_Hand`],to,[s==='L'?.6:-.6,-.7,-.45],w);
 // close the fingers
 p.f0??={};for(const n of ['1','11','2','21','3','31','4','41']){const o=p.by[`Bip01_${s}_Finger${n}`];if(!o)continue;p.f0[s+n]??=o.quaternion.clone();o.quaternion.copy(p.f0[s+n]).multiply(Q.setFromAxisAngle(ZA,-.55*w))}};
// sitting down: the hips drop to the seat, the feet rest on the floor under them (never below it)
const seat=(p,u,hip,floorAt,fwd=.46)=>{if(u<=.001)return;p.g.position.y=0;p.g.updateMatrixWorld(true);const q=p.g.getWorldQuaternion(new T.Quaternion());
 const now=bone(p,'Bip01_Pelvis'),feet=['L','R'].map(n=>bone(p,`Bip01_${n}_Foot`)),low=Math.max(.095,Math.min(feet[0].y,feet[1].y)),flat=['L','R'].map(n=>p.by[`Bip01_${n}_Foot`].getWorldQuaternion(new T.Quaternion()));
 p.by.Bip01.position.y-=(now.y-mix(now.y,hip,u))*100;
 ['L','R'].forEach((n,i)=>{const t=new T.Vector3(n==='L'?.14:-.14,0,fwd).applyQuaternion(q).add(p.g.position),to=feet[i].clone().lerp(t,u);to.y=mix(feet[i].y,floorAt(t)+low,u);to.y=Math.max(to.y,floorAt(to)+low);ik(p,[`Bip01_${n}_Thigh`,`Bip01_${n}_Calf`,`Bip01_${n}_Foot`],to,[0,.2,1]);
  // keep the sole level
  const foot=p.by[`Bip01_${n}_Foot`];p.g.updateMatrixWorld(true);foot.quaternion.copy(foot.parent.getWorldQuaternion(new T.Quaternion()).invert()).multiply(flat[i])})};
// turn neck and head toward a point (only sideways, like a person following someone with the eyes)
const UPV=new T.Vector3(0,1,0);
const gaze=(p,to,w=1,max=1.15)=>{if(w<=0||!p.g.visible)return;p.g.updateMatrixWorld(true);const hb=p.by.Bip01_Head,nb=p.by.Bip01_Neck,h=hb.getWorldPosition(new T.Vector3()),r=p.g.rotation.y;
 const fwd=Math.atan2(Math.sin(r),Math.cos(r)),cur=Math.atan2(to.x-h.x,to.z-h.z);let yaw=clamp(wrapA(cur-fwd),-max,max);
 for(const [b,k] of [[nb,.45],[hb,.55]]){p.g.updateMatrixWorld(true);const q=b.getWorldQuaternion(new T.Quaternion()).premultiply(new T.Quaternion().setFromAxisAngle(UPV,yaw*k*w)),pq=b.parent.getWorldQuaternion(new T.Quaternion()).invert();b.quaternion.copy(pq.multiply(q))}};
const handsUp=(p,n,s,w)=>{if(w<=0)return;p.g.updateMatrixWorld(true);const q=p.g.getWorldQuaternion(new T.Quaternion()),sh=p.by[`Bip01_${n}_UpperArm`].getWorldPosition(new T.Vector3()),to=new T.Vector3(s*.21,.33,.13).applyQuaternion(q).add(sh);
 ik(p,[`Bip01_${n}_UpperArm`,`Bip01_${n}_Forearm`,`Bip01_${n}_Hand`],to,[s*.85,-.45,-.15],w)};
const bone=(p,n,dy=0)=>{p.g.updateMatrixWorld(true);const v=p.by[n].getWorldPosition(new T.Vector3());v.y+=dy;return v};
// door, handcuff and footstep sounds, made on the spot
const sfx=kind=>{const bank=audioBank();if(!opt.snd||!A||!bank.m||!bank.nb)return;sfx.n=(sfx.n||0)+1;if(RSND.fx(kind))return;const t=A.currentTime;
 const noise=(at,dur,f,q,vol,type='bandpass')=>{const s=A.createBufferSource(),l=A.createBiquadFilter(),g=A.createGain();s.buffer=bank.nb;l.type=type;l.frequency.value=f;l.Q.value=q;g.gain.setValueAtTime(.0001,t+at);g.gain.exponentialRampToValueAtTime(vol,t+at+.004);g.gain.exponentialRampToValueAtTime(.0001,t+at+dur);s.connect(l);l.connect(g);g.connect(bank.m);s.start(t+at,Math.random()*.5);s.stop(t+at+dur+.02)};
 const tone=(at,dur,f,vol)=>{const o=A.createOscillator(),g=A.createGain();o.frequency.setValueAtTime(f,t+at);o.frequency.exponentialRampToValueAtTime(f*.55,t+at+dur);g.gain.setValueAtTime(vol,t+at);g.gain.exponentialRampToValueAtTime(.0001,t+at+dur);o.connect(g);g.connect(bank.m);o.start(t+at);o.stop(t+at+dur+.02)};
 if(kind==='open'){noise(0,.03,2600,6,.5);noise(.07,.05,1500,5,.65);tone(.07,.12,210,.25);noise(.14,.3,520,3,.1)}
 else if(kind==='shut'){tone(0,.22,95,.9);noise(0,.16,260,1,1,'lowpass');noise(.012,.04,2100,4,.45);noise(.05,.12,900,7,.16)}
 else if(kind==='cuff'){for(let i=0;i<6;i++)noise(i*.045,.022,3600+i*180,9,.4);tone(.29,.08,1900,.12)}
 else if(kind==='shot'){noise(0,.045,1700,.5,1.5,'highpass');noise(0,.3,520,.7,1.3,'lowpass');tone(0,.2,150,1.1);noise(.07,.6,900,.6,.22);noise(.19,.7,600,.8,.1)}
 else if(kind==='burst'){noise(0,.35,800,.6,1.6,'lowpass');tone(0,.35,75,1.3);noise(.02,.1,1900,1,1,'bandpass');noise(.05,1.5,3600,.9,.55,'highpass')}
 else if(kind==='scrape')noise(0,.13,2400+Math.random()*1800,7,.2)
 else noise(0,.07,330,1.2,.16,'lowpass')};
/* ---------- the chase: the police shoot out a tyre if you will not stop ---------- */
let ch=null;const junk=[];
// subtitles during the chase (the cut-scene has its own)
const csub=(()=>{let el=null,end=0;return (text,hint='',sec=3)=>{if(!el){el=document.createElement('p');el.id='chaseT';el.style.cssText='position:fixed;left:12px;right:12px;bottom:calc(22vh + 10px);margin:0;text-align:center;font:700 19px Saira,sans-serif;color:#fff;text-shadow:0 2px 8px #000;pointer-events:none;z-index:8';document.body.append(el)}
 el.innerHTML='';if(text){const a=document.createElement('span');a.textContent=text;el.append(a)}if(hint){const b=document.createElement('span');b.textContent=hint;b.style.cssText='display:block;font-size:14px;font-weight:600;color:#ffd257;margin-top:4px';el.append(b)}
 el.hidden=!text&&!hint;clearTimeout(end);if(sec>0)end=setTimeout(()=>{el.hidden=true},sec*1000)}})();
// police light pools: strong at night, only a faint wash on the road by day
const pools=on=>{const k=on&&!opt.night?.035:1;gRed.opacity=gBlu.opacity=k};
// chase camera: behind the police car, beside the officer while shooting, and back at the wheel after it is shot out
const chaseCam=(k,x,mx,s,far,por)=>{const c=ch,shot=run.flat&&c.tb<2.6?'wheel':c.officer&&(c.t%7)>3.6?'side':'behind';
 if(shot!==c.shot){c.shot=shot;c.cut=0}c.cut+=1/60;
 if(shot==='behind'){cam.position.set(clamp(x+s*3.4,-EDGE-1,EDGE+1),3.1*far,k.z-7*far);V2.set(mix(x,mx,.6),.9,mix(k.z,me.s,.65));cam.fov=por?66:46}
 else if(shot==='side'){const out=-c.side;cam.position.set(clamp(x+out*(2.3*far),-EDGE-1.5,EDGE+1.5),1.25,k.z-1.1);V2.set(mix(x,mx,.5),.95,mix(k.z+1,me.s,.55));cam.fov=por?62:44}
 else{const f=run.flat;cam.position.set(clamp(mx+f*3.2*far,-EDGE-1.5,EDGE+1.5),.95,me.s+5.5*far);V2.set(mx+f*.6,.45,me.s-1.6);cam.fov=por?58:40}
 const j=Math.sin(c.t*13)*.012+Math.sin(c.t*7.3)*.01;cam.position.y+=j;cam.up.set(0,1,0);cam.lookAt(V2);cam.updateProjectionMatrix()};
const glow=c=>new T.MeshBasicMaterial({color:c,transparent:true,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false});
const gun=new T.Group();{const m=mat({color:0x17191c,roughness:.35,metalness:.8});for(const [w,h,l,y,z] of [[.035,.05,.2,.02,.04],[.032,.11,.05,-.05,-.03]]){const o=new T.Mesh(box(w,h,l),m);o.position.set(0,y,z);gun.add(o)}}
const flash=new T.Mesh(new T.IcosahedronGeometry(.13,0),glow(0xffc860)),tracer=new T.Mesh(box(.018,.018,1),glow(0xffe0a0));
const SN=160,spGeo=new T.BufferGeometry(),spP=new Float32Array(SN*3).fill(-50),spV=new Float32Array(SN*3),spL=new Float32Array(SN);spGeo.setAttribute('position',new T.BufferAttribute(spP,3));
const sparks=new T.Points(spGeo,new T.PointsMaterial({color:0xffa83c,size:.09,transparent:true,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false}));sparks.frustumCulled=false;let spI=0;
const spark=(at,n,vz=0,pow=1)=>{for(let i=0;i<n;i++){const k=spI=(spI+1)%SN;spP[k*3]=at.x;spP[k*3+1]=at.y;spP[k*3+2]=at.z;spV[k*3]=(rnd()-.5)*5*pow;spV[k*3+1]=rnd()*3.5*pow;spV[k*3+2]=vz+(rnd()-.5)*5*pow;spL[k]=.2+rnd()*.45}};
const bits=dt=>{for(let k=0;k<SN;k++){if(spL[k]<=0)continue;spL[k]-=dt;spV[k*3+1]-=9.8*dt;for(let j=0;j<3;j++)spP[k*3+j]+=spV[k*3+j]*dt;if(spP[k*3+1]<.02){spP[k*3+1]=.02;spV[k*3+1]*=-.35}if(spL[k]<=0)spP[k*3+1]=-50}spGeo.attributes.position.needsUpdate=true;
 for(const d of junk){d.v.y-=9.8*dt;d.o.position.addScaledVector(d.v,dt);if(d.o.position.y<d.r){d.o.position.y=d.r;if(d.v.y<-1.2){if(d.hits++<4)sfx('step')}d.v.y=d.v.y<-.8?-d.v.y*.55:0;d.v.x*=.82;d.v.z*=Math.exp(-(d.v.y?.1:.9)*dt)}
  const sp=Math.hypot(d.v.x,d.v.z);d.spin+=d.v.z/d.r*dt;if(sp<2.2)d.tip=Math.min(Math.PI/2,d.tip+dt*2.6);d.o.quaternion.setFromAxisAngle(ZA,d.tip*d.side).multiply(Q.setFromAxisAngle(new T.Vector3(1,0,0),d.spin)).multiply(d.q0);if(d.tip>=1.57){d.r=.16;d.v.x*=.9;d.v.z*=.9}}
 if(ch){if((ch.flash-=dt)<0)flash.visible=false;if((ch.trace-=dt)<0)tracer.visible=false}};
const legs=(p,k)=>{for(const n of ['L','R'])p.by[`Bip01_${n}_Thigh`].scale.setScalar(k)}; // inside the car only the upper body shows
const dressCops=()=>{const cc=CC();if(!window.VEH||!COPS.length)return;
 if(cc!=='in'&&VEH.liveries){VEH['police-'+cc]??={...VEH['white-electric-car'],map:VEH.liveries[cc]};VSPEC['police-'+cc]=[2.02,1.7,4.7]}
 const vk=vehKind(cc==='in'?'indian-police-car':'police-'+cc);if(!vk)return;
 for(const c of COPS){if(c.cc===cc||c.body.length<2||!c.li)continue;c.cc=cc;c.body[0].geometry=vk.paint;c.body[0].material=vk.mat;c.body[1].geometry=vk.rest;c.tail.geometry=vk.tail;c.head.geometry=vk.head;c.k=vk;
  c.li.forEach((o,i)=>{o.geometry=join([[box(i<2?.34:.16,.085,.2),'#fff',[.3,-.3,0][i],vk.top+.035,vk.zt]])})}};
const chaseStart=()=>{const k=me.u>0?-1:1;let car=COPS.filter(c=>c.on&&!c.wreck&&!c.block&&me.s-c.z<60&&me.s>c.z)[0]||callCop(me.s-30,me.u+k*2.6)||COPS[0];
 for(const c of COPS)if(c!==car){c.on=false;c.g.visible=false}clean(car);Object.assign(car,{on:true,block:true,yaw:0,v:me.v+6});car.g.visible=true;
 ch={t:0,car,k,unit:1,cv:me.v+6,vmax:topV()*.9,hold:0,lost:0,gone:0,free:false,wait0:false,ram:-6,shots:0,next:6,flash:0,trace:0,film:false,officer:false,said:0,wheel:null,scrape:0,q:0};S.add(gun,flash,tracer,sparks);gun.visible=flash.visible=tracer.visible=false;
 csub('Police (loudspeaker): Pull over!','Stop to give up, or outrun them',3.5);speak(false,'Police! Pull over!');pools(true)};
const burst=()=>{const m=me.m;m.g.updateMatrixWorld(true);const v=new T.Vector3();let best=null;
 // the rear wheel on the police side
 for(const [h,w,f] of m.wh){h.getWorldPosition(v);const side=Math.sign(v.x-m.g.position.x)||1,score=(side===-ch.side?2:0)+(f?0:1);if(!best||score>best.score)best={h,score,side,p:v.clone()}}
 const o=best.h.clone(true);o.position.copy(best.p);best.h.getWorldQuaternion(o.quaternion);S.add(o);best.h.visible=false;
 junk.push({o,q0:o.quaternion.clone(),r:Math.max(.25,best.p.y),v:new T.Vector3(best.side*3.2,4.6,me.v*.72),spin:0,tip:0,side:best.side,hits:0});
 ch.wheel=best;ch.tb=0;run.flat=best.side;ch.cv=Math.min(ch.cv,me.v+1);spark(best.p,50,me.v*.6,1.6);sfx('burst');thud(1);buzz([120,60,200]);shake=1;csub('','Rear tyre shot out. You can still drive, slowly',2.6)};
const fire=()=>{const c=ch,m=me.m;c.shots++;const rear=new T.Vector3(m.g.position.x-c.side*.9,.36,m.g.position.z-1.35);
 const aimAt=c.shots<3?rear.clone().add(new T.Vector3(c.side*(c.shots===1?1.1:-.5),c.shots===1?-.34:.45,c.shots===1?1.8:-.2)):rear;
 const from=new T.Vector3(0,.02,.17).applyQuaternion(gun.quaternion).add(gun.position),d=aimAt.clone().sub(from),len=d.length();
 flash.position.copy(from);flash.scale.setScalar(.7+rnd()*.8);flash.rotation.set(rnd()*3,rnd()*3,0);flash.visible=true;c.flash=.07;
 tracer.position.copy(from).addScaledVector(d,.5);tracer.scale.set(1,1,len);tracer.lookAt(aimAt);tracer.visible=true;c.trace=.07;sfx('shot');spark(aimAt,c.shots<3?14:24,me.v*.7);
 if(c.shots===3)burst()};
const topV=()=>{const v=Math.cbrt((me.k?.P||0)/(me.k?.D||1));return isFinite(v)&&v>20?v:62};
// a police unit: chases from behind, or waits across the road ahead as a roadblock
const unit=(n,car,ahead)=>{Object.assign(car,{on:true,block:true,yaw:0,wreck:false});car.g.visible=true;const c=ch;c.car=car;c.unit=n;c.cv=ahead?0:me.v+8;c.wait0=ahead;c.hold=0;c.lost=0;c.officer=false;c.film=false;c.vmax=n===1?topV()*.9:Math.max(topV(),me.v*.97)*(n===2?1:1.07);c.shots=0;c.ram=-6;c.ramN=n===1?0:1;c.next=run.wait+(n===1?6:2.5);
 if(ahead){const L=LANE.reduce((b,u)=>Math.abs(u-me.u)<Math.abs(b-me.u)?u:b,LANE[0]);car.u=L;car.z=me.s+260;car.v=0;car.g.rotation.y=Math.PI/2*.85}else{car.u=me.u+c.k*2.6;car.z=me.s-95;car.v=c.cv;car.g.rotation.y=0}};
const chaseStep=dt=>{const c=ch,car=c.car,w=run.wait,mx=-me.u;c.t+=dt;
 // a burst tyre or a wrecked car still drives, only slower
 const capTo=c.boxed?0:run.flat?15.5:run.limp?23:1e9;if(capTo<1e9){c.cap=Math.max(capTo,Math.min(c.cap??me.v,me.v)-7*dt);me.v=Math.min(me.v,c.cap)}
 if(c.free){if(run.flat){const s=run.flat,hub=new T.Vector3(mx+s*.95,.08,me.s-1.35);if(me.v>1){spark(hub,Math.ceil(me.v/9),me.v*.75,.5);if((c.scrape-=dt)<0){c.scrape=.09;sfx('scrape')}me.h=Math.sin(c.t*8.5)*.045*Math.min(1,me.v/18);me.u=clamp(me.u-s*me.v*.022*dt,-EDGE+1.1,EDGE-1.1);shake=Math.max(shake,Math.min(.45,me.v/60))}else me.h=0}
return}
 if(c.gone>0){c.gone-=dt;if(c.gone<=0){const nc=callCop(me.s-95,me.u+c.k*2.6)||car;unit(c.unit+1,nc,c.unit+1>=3);if(c.unit===2){csub('Police (radio): All units, stop that car!','Another police car is coming',3);speak(false,'Police! Pull over!')}else{csub('Police roadblock ahead!','Go around it, or stop',3)}} if(run.flat){const s=run.flat,hub=new T.Vector3(mx+s*.95,.08,me.s-1.35);if(me.v>1){spark(hub,Math.ceil(me.v/9),me.v*.75,.5);if((c.scrape-=dt)<0){c.scrape=.09;sfx('scrape')}me.h=Math.sin(c.t*8.5)*.045*Math.min(1,me.v/18);me.u=clamp(me.u-s*me.v*.022*dt,-EDGE+1.1,EDGE-1.1);shake=Math.max(shake,Math.min(.45,me.v/60))}else me.h=0}
return}
 if(car.wreck){car.wreck=false;car.yaw=0}if(car.ut){D3.uturn(car,dt);c.cv=2;c.film=c.officer=false;return}const gapz=me.s-car.z;if(car.wreck){c.film=c.officer=false;gun.visible=false;for(const p of Object.values(PPL?.cache||{})){legs(p,1);p.g.visible=false}c.ram=0;c.box=0;c.boxed=0;run.esc++;if(!car.out){car.out=true;run.cops++;run.coins+=40;run.score+=400}if(c.unit>=3){c.free=true;run.coins+=150;run.score+=1800;csub('Police car wrecked!','You got away, +150 coins',3.5);SFX.siren(null);pools(false)}else{c.gone=5;csub('Police car wrecked!','Another unit is coming',3)}return}
 c.ram=(c.ram||0)-dt;if(!c.wait0&&!run.flat&&!run.limp&&me.v>10&&gapz<15&&gapz>-1&&(c.ramN||0)<2&&c.ram<-6&&w>1.6){c.ram=2.6;c.ramN=(c.ramN||0)+1;c.film=c.officer=false;gun.visible=false;for(const p of Object.values(PPL?.cache||{}))p.g.visible=false}if(c.ram>0&&me.v<9)c.ram=0;const rmg=c.ram>0;
 if(c.wait0){// roadblock: parked across the lane until you pass it, then it turns and chases
  car.g.position.set(-car.u,0,car.z);if(gapz>4){c.wait0=false;c.cv=Math.max(6,me.v*.5);car.g.rotation.y=0;csub('','The roadblock is after you',2)}}
 else{
 const lat=rmg?(c.ram<1.1?1.4:2.8):(run.flat||run.limp)&&me.v<18?3.1:2.6;let tu=me.u+c.k*lat;if(Math.abs(tu)>EDGE-1.1){c.k=-c.k;tu=me.u+c.k*lat}const gap=rmg?.3:(run.flat||run.limp)&&me.v<18?.8:c.film?8.2:11;car.u=mix(car.u,clamp(tu,-EDGE+1.1,EDGE-1.1),1-Math.exp(-2.2*dt));
 // the police car has its own engine: it can only go as fast as its top speed
 const want=Math.min(c.vmax,Math.max(0,me.v+clamp((me.s-gap-car.z)*1.2,-16,30)));c.cv+=clamp(want-c.cv,-11*dt,7.5*dt);car.v=c.cv;car.z+=c.cv*dt;
 if(Math.abs(car.u-me.u)<1.9&&c.ram<-1&&gapz>0)car.z=Math.min(car.z,me.s-4.6);if(c.ram>-2&&car.z>me.s+1.2){car.z=me.s+1.2;c.cv=car.v=Math.min(c.cv,me.v+1)}else if(gapz<-5&&me.v<5)car.z-=5*dt;car.g.position.set(-car.u,0,car.z);car.g.rotation.y=0}
 c.side=Math.sign(-car.u-mx)||1;
 for(const q of fleet)if(q.on&&q!==car&&!q.block&&Math.abs(q.z-car.z)<6&&Math.abs(q.u-car.u)<2.3){q.on=false;q.g.visible=false}
 const near=!c.wait0&&!rmg&&gapz<16&&gapz>2;
 if(near&&c.said<1&&me.v>3&&w>2.5){c.said=1;csub('Police: Stop your car now, or we will shoot your tyres!','',3.4);speak(false,'Stop your car now, or we will shoot your tyres!')}
 if(c.tb!==undefined)c.tb+=dt;
 // the camera and the officer only while the police car is close
 if(near&&w>3.5&&me.v>6&&PPL&&!run.flat){c.film=c.officer=true}else if(c.film&&(gapz>40||gapz<-6||c.wait0)){c.film=c.officer=false;gun.visible=false;const {cop}=people();cop.g.visible=false;legs(cop,1)}
 // the officer leans out of the window and aims
 if(c.officer&&!run.flat){const {cop}=people(),out=-c.side;if(cop.g.parent!==S)S.add(cop.g);cop.g.visible=true;const rear=new T.Vector3(mx-c.side*.9,.36,me.s-1.35);
  cop.g.position.set(-car.u+out*.72,-.06,car.z+.3);legs(cop,.02);cop.g.rotation.y=Math.atan2(rear.x-cop.g.position.x,rear.z-cop.g.position.z);cop.pose('idle',c.t);
  const lean=new T.Vector3(out*.42,1,.22).applyAxisAngle(new T.Vector3(0,1,0),-cop.g.rotation.y);cop.aim('Bip01_Spine1','Bip01_Spine2',lean.x,lean.y,lean.z);
  const head=bone(cop,'Bip01_Head'),dir=rear.clone().sub(head).normalize(),kick=c.flash>0?.05:0,hand=head.clone().addScaledVector(dir,.5-kick);hand.y+=-.1+kick;
  reach(cop,'R',hand,1);reach(cop,'L',hand.clone().add(new T.Vector3(0,-.04,0)),1);
  gun.position.copy(bone(cop,'Bip01_R_Hand',.05)).addScaledVector(dir,.07);gun.lookAt(rear);gun.visible=true}
 if(!run.flat&&c.officer&&near&&me.v>5&&w>=c.next){c.next=w+.85;fire()}
 if(run.flat){const s=run.flat,hub=new T.Vector3(mx+s*.95,.08,me.s-1.35);if(me.v>1){spark(hub,Math.ceil(me.v/9),me.v*.75,.5);if((c.scrape-=dt)<0){c.scrape=.09;sfx('scrape')}me.h=Math.sin(c.t*8.5)*.045*Math.min(1,me.v/18);me.u=clamp(me.u-s*me.v*.022*dt,-EDGE+1.1,EDGE-1.1);shake=Math.max(shake,Math.min(.45,me.v/60))}else me.h=0}
 // caught: you stop and the police car is right there
 const close=Math.abs(gapz)<12.5&&Math.abs(car.u-me.u)<4.5;
 // a slow, damaged car gets boxed in: the police car pulls alongside and forces it to stop
 if(close&&!c.wait0&&me.v<18&&(run.flat||run.limp)){c.box=(c.box||0)+dt;if(c.box>4&&!c.boxed){c.boxed=1;csub('Police boxed you in','',2.5)}}else c.box=Math.max(0,(c.box||0)-dt*.3);
 if(c.boxed&&me.v<.6)me.v=0;if(close&&D3.spd()<1.6)c.hold+=dt;else c.hold=Math.max(0,c.hold-dt*.5);
 if(c.hold>1.3){run.busted=true;run.t=0;me.v=0;me.h=0;c.film=c.officer=false;gun.visible=false;if(c.wait0||Math.abs(car.u-me.u)>2.6){car.u=me.u+c.k*2.6;car.z=me.s-8;car.g.position.set(-car.u,0,car.z);car.g.rotation.y=0}if(!PPL){run.shown=true;end()}return}
 // escaped: this police car is left far behind
 if(!c.wait0&&gapz>210)c.lost+=dt;else c.lost=0;
 if(c.lost>2.5||(c.wait0&&gapz<-420)){car.on=false;car.g.visible=false;c.film=c.officer=false;gun.visible=false;run.esc++;
  if(c.unit>=3){c.free=true;const b=80+40*c.unit;run.coins+=b;run.score+=b*12;csub('You got away from the police!','+'+b+' coins',3.5);SFX.siren(null);pools(false)}
  else{c.gone=6;csub('You lost the police car','More police are coming',3)}}};
const chaseReset=()=>{run.limp=0;pools(false);csub('','',0);if(ch){for(const o of [gun,flash,tracer,sparks])o.removeFromParent();if(ch.wheel)ch.wheel.h.visible=true;for(const p of Object.values(PPL?.cache||{})){legs(p,1);p.g.removeFromParent()}ch=null}CAST=null;for(const d of junk)d.o.removeFromParent();junk.length=0;spL.fill(0);spP.fill(-50);me.m.b.rotation.set(0,0,0)};
const driverIn=on=>{const m=me.m;for(const o of m.b.children){if(m.k.real||m.k.pc!=null){if(o.userData.pilot){o.userData.gone=!on;o.visible=on}}else if(m.k.g.cabin&&(o.geometry===m.k.g.cabin||o.geometry===m.k.g.cabinE))o.geometry=on?m.k.g.cabin:(m.k.g.cabinE??=cabin(m.k,1))}};
// the officer's peaked cap, for the model that comes without one
const capFor=(p,cc)=>{const col={in:0xa68a5c,bd:0x1e2c60,us:0x1f2b48,uk:0x14161a,ae:0x66744f}[cc],cloth=mat({color:col,roughness:.85}),dark=mat({color:0x17120e,roughness:.45}),g=new T.Group(),put=(geo,m,y,z=0)=>{const o=new T.Mesh(geo,m);o.position.set(0,y,z);o.castShadow=true;g.add(o);return o};
 put(new T.CylinderGeometry(.108,.093,.052,24),cloth,.028);put(new T.CylinderGeometry(.094,.094,.022,24),dark,-.004);put(new T.CylinderGeometry(.088,.088,.008,24,1,false,-1.15,2.3),dark,-.012,.028).rotation.x=.14;put(new T.SphereGeometry(.012,10,8),mat({color:0xd8b24a,metalness:.9,roughness:.3}),.026,.101);
 p.g.updateMatrixWorld(true);const h=new T.Vector3();p.by.Bip01_Head.getWorldPosition(h);g.position.set(h.x,h.y+.142,h.z+.012);g.rotation.x=-.08;p.g.add(g);g.updateMatrixWorld(true);p.by.Bip01_Head.attach(g)};
const people=()=>{const all=PPL.cache??={},c=castNow(),cc=CC(),ok=(c.o==='f'?'copf':'cop')+(cc==='in'?'':':'+cc),dk=c.d==='f'?'woman':'man';
 let cop=all[ok];if(!cop){cop=all[ok]=PPL.make(ok);if(c.o==='f')capFor(cop,cc)}
 let man=all[dk];if(!man){man=all[dk]=PPL.make(dk);man.cuffs=[];for(const n of ['L','R']){const m=new T.Mesh(cuffGeo,cuffMat);m.rotation.y=Math.PI/2;m.visible=false;man.by[`Bip01_${n}_Hand`].add(m);man.cuffs.push(m)}}
 return {cop,man}};
const cutStart=()=>{me.dr=null;me.hx=0;csub('','',0);if(ch){if(PPL?.cache)legs(people().cop,1);ch.film=false;ch.officer=false;gun.visible=flash.visible=tracer.visible=false}const cx=-me.u,cz=me.s,sx=cx>0?-1:1;
 const car=COPS.filter(c=>c.on&&!c.wreck).sort((a,b)=>Math.abs(a.z-cz)-Math.abs(b.z-cz))[0]||COPS[0];
 for(const c of COPS)if(c!==car){c.on=false;c.g.visible=false}for(const c of fleet)if(c!==car&&c.z>cz-70&&c.z<cz+220)c.g.visible=false;
 clean(car);car.on=true;car.g.visible=true;
 const {cop,man}=people();
 cop.g.visible=man.g.visible=false;S.add(cop.g,man.g);for(const r of man.cuffs)r.visible=false;
 if(!man.jaw){man.jaw=man.by.Bip01_MJaw;cop.jaw=cop.by.Bip01_MJaw;for(const q of [man,cop])if(q.jaw)q.q0=q.jaw.quaternion.clone()}
 me.v=0;me.lv=0;me.boost=false;me.h=0;me.m.g.rotation.set(0,0,0);me.m.g.position.set(cx,me.m.g.position.y,cz);
 const pz=cz-8.6,px=cx+sx*.25;car.g.position.set(px,0,pz);car.g.rotation.set(0,0,0);
 // size of the player's car and where its driver sits
 me.m.g.updateMatrixWorld(true);const inv=me.m.g.matrixWorld.clone().invert(),bb=new T.Box3(),one=new T.Box3();let zs=-.1;
 me.m.b.traverse(o=>{if(!o.isMesh||!o.geometry.attributes.position)return;o.geometry.computeBoundingBox();one.copy(o.geometry.boundingBox).applyMatrix4(inv.clone().multiply(o.matrixWorld));if(o.userData.pilot)zs=clamp((one.min.z+one.max.z)/2,-.6,.6);else bb.union(one)});
 const W2=clamp(Math.min(bb.max.x,-bb.min.x),.75,1.15),H=clamp(bb.max.y,1,1.8);
 driverIn(false);if(run.flat)me.m.b.rotation.set(-.012,0,-run.flat*.04);
 const mine=carve(me.m.g,sx,W2,H,[[zs-.55,zs+.62]],H*.24,H*.93,o=>{for(let q=o;q&&q!==me.m.g;q=q.parent)if(q===me.m.b)return false;return true});
 let body=null;car.g.traverse(o=>{if(o.isMesh&&o.geometry.index&&(!body||o.geometry.index.count>body.geometry.index.count))body=o});
 body.geometry.computeBoundingBox();const cb=body.geometry.boundingBox,CW=Math.max(cb.max.x,-cb.min.x),CH=cb.max.y;
 const theirs=carve(car.g,sx,CW,CH,[[-1.0,-.06],[.06,.95]],CH*.24,CH*.84,o=>o!==body);
 cut={t:0,cx,cz,sx,px,pz,zs,W2,H,CW,car,cop,man,mine,theirs,roof:new Map(),body,why:charge(),said:-1,talk:[0,0],ev:0,done:false};
 $('cut').hidden=false;$('heat').hidden=true;document.body.dataset.cut=1};
const rayDown=new T.Raycaster(),DOWN=new T.Vector3(0,-1,0);
const roofAt=(c,x,z)=>{const key=Math.round(x*10)+','+Math.round(z*10);let y=c.roof.get(key);if(y===undefined){rayDown.set(new T.Vector3(Math.round(x*10)/10,4,Math.round(z*10)/10),DOWN);const hit=rayDown.intersectObjects([me.m.b,c.body],true).find(h=>h.object.visible&&!h.object.userData.pilot);y=hit&&hit.point.y>.85?hit.point.y:99;c.roof.set(key,y)}return y};
const headRoom=(c,p)=>{const h=bone(p,'Bip01_Head');let roof=99;for(const [dx,dz] of [[0,0],[.1,0],[-.1,0],[0,.1],[0,-.1]])roof=Math.min(roof,roofAt(c,h.x+dx,h.z+dz));return h.y+.19-(roof-.08)};
const duck=(c,p,dt)=>{if(!p.g.visible){p.dk=0;return}p.g.updateMatrixWorld(true);const ex=headRoom(c,p);p.dk=Math.max(ex>0?ex:0,(p.dk||0)-dt*1.4);if(p.dk<=.005)return;
 const feet=['L','R'].map(n=>bone(p,`Bip01_${n}_Foot`)),flat=['L','R'].map(n=>p.by[`Bip01_${n}_Foot`].getWorldQuaternion(new T.Quaternion())),hip=bone(p,'Bip01_Pelvis').y,down=Math.min(p.dk,Math.max(0,hip-.22));
 p.by.Bip01.position.y-=down*100;
 ['L','R'].forEach((n,i)=>{ik(p,[`Bip01_${n}_Thigh`,`Bip01_${n}_Calf`,`Bip01_${n}_Foot`],feet[i],[0,.2,1]);const f=p.by[`Bip01_${n}_Foot`];p.g.updateMatrixWorld(true);f.quaternion.copy(f.parent.getWorldQuaternion(new T.Quaternion()).invert()).multiply(flat[i])});
 // still too tall: bow the back and the neck
 for(const [a,b,k] of [['Spine1','Spine2',1.1],['Spine2','Neck',1.5],['Neck','Head',2]]){const over=headRoom(c,p);if(over<=0)break;p.aim(`Bip01_${a}`,`Bip01_${b}`,0,1,k,Math.min(1,over*5))}};
const cutStop=()=>{pools(false);if(!cut)return;cut.man.g.scale.setScalar(1);hush();cut.mine.close();cut.theirs.close();cut.cop.g.removeFromParent();cut.man.g.removeFromParent();cut=null;$('cut').hidden=true;delete document.body.dataset.cut};
const turnTo=(p,x,z,w=1)=>{const a=Math.atan2(x-p.g.position.x,z-p.g.position.z);p.g.rotation.y+=wrapA(a-p.g.rotation.y)*w};
const lerp2=(a,b,u)=>[mix(a[0],b[0],u),mix(a[1],b[1],u)];
const cutStep=dt=>{const c=cut,{cx,cz,sx,px,pz,zs,W2,H,CW,cop,man,car,mine,theirs}=c,t=c.t+=dt;
 const X=d=>cx+sx*d,Y=d=>px+sx*d;                          // metres out from the middle of each car
 // times
 const O1=2.3,W1=4.6,A0=W1+5.6,OUT=A0+1.1,UP=A0+3.0,CL=A0+3.7,A=CL+.9,B=A+13,t2=B+3.6,E=t2+6.2,IN=E+1.5,SH=IN+1.7,G=SH+1,H1=G+1.9,F=H1+3;
 // where everyone stands
 const dr=[X(W2+.45),zs+cz-.75],back=[X(W2+1.35),zs+cz-.35],man0=[X(W2*.5),cz+zs],stood=[X(W2+.55),cz+zs-.3],man1=[X(W2+.7),cz+zs-1.2],talk=[X(W2+1.6),cz+zs-.65];
 const pf=[Y(CW+.5),pz+.1],cop0=[Y(CW*.5),pz+.5];
 const rearH=[Y(CW+.45),pz-1.05],rearO=[Y(CW+1.3),pz-.55],wait=[Y(CW+.55),pz-1.65],frontH=[Y(CW+.45),pz-.1],frontO=[Y(CW+1.25),pz+.35],seatR=[Y(CW*.5),pz-.55];
 const at=(p,q,y=0)=>p.g.position.set(q[0],y,q[1]);
 const go=(p,path,from,to)=>{const L=path.slice(1).map((b,i)=>Math.hypot(b[0]-path[i][0],b[1]-path[i][1])),sum=L.reduce((a,b)=>a+b,0)||1;let d=smooth(from,to,t)*sum;for(let i=0;i<L.length;i++){if(d<=L[i]||i===L.length-1){const u=L[i]?d/L[i]:1,q=lerp2(path[i],path[i+1],u);at(p,q);p.g.rotation.y=Math.atan2(path[i+1][0]-path[i][0],path[i+1][1]-path[i][1]);break}d-=L[i]}
  const moving=t>from+.1&&t<to-.1;p.pose(moving?'walk':'idle',moving?t*clamp(sum/(to-from)/p.speed,.6,1.5):t)};
 // floors: inside a car the feet stand on its floor, outside on the road
 const inCar=(x,z,w)=>Math.abs(x)<w&&z>-1.4&&z<1.4,floorAt=v=>inCar(v.x-cx,v.z-(cz+zs),W2*.92)?.16:inCar(v.x-px,v.z-pz,CW*.9)&&t<F?.48:0;
 const sit=(p,u,hip,lean)=>{p.g.position.y=0;p.aim('Bip01_Spine1','Bip01_Spine2',0,1,-lean,u);seat(p,u,hip,floorAt)};
 const doorAt=(t0,t1,t2_,t3)=>smooth(t0,t1,t)*(1-smooth(t2_,t3,t));
 // ---- police car: pulls up, waits, then drives away with the prisoner
 const arr=smooth(0,2.2,t),run_=Math.max(0,t-F),sw=smooth(0,1.7,run_),czp=pz-(1-arr)*16+1.15*run_*run_,cxp=px+sx*2.9*sw;
 car.u=-cxp;car.z=czp;car.g.position.set(cxp,0,czp);car.g.rotation.y=run_>0?Math.atan2(sx*2.9*6*clamp(run_/1.7,0,1)*(1-clamp(run_/1.7,0,1))/1.7,Math.max(2.5,2.3*run_)):0;car.tail.material=t<2.4?mT1:mT0;{const a=(clock*2.3)%1<.5,q=(clock*27|0)%2===0;car.li[0].material=a&&q?mRed:mRedO;car.li[1].material=!a&&q?mBlu:mBluO;car.gl[0].visible=a&&q;car.gl[1].visible=!a&&q}
 theirs.open(1,doorAt(O1,O1+.7,W1-.3,W1+.3)+doorAt(H1,H1+.6,H1+1.9,H1+2.4));
 theirs.open(0,doorAt(E,E+.9,SH,SH+.7));
 mine.open(0,doorAt(A0,A0+.9,CL,CL+.7));
 // ---- the officer
 cop.g.visible=t>O1+.2&&t<H1+2.1;man.g.visible=t<IN+1.45;
 if(t<W1){const u=smooth(O1+.7,O1+1.9,t);at(cop,lerp2(cop0,pf,u));cop.g.rotation.y=sx*Math.PI/2*smooth(O1+.5,O1+1.1,t);cop.pose('idle',t);sit(cop,1-smooth(O1+1,O1+1.9,t),.9,.08);reach(cop,sx>0?'L':'R',theirs.handle(1),smooth(O1+1.9,O1+2.1,t))}
 else if(t<A0)go(cop,[pf,[X(2.9),pz+4],[X(W2+1.2),cz+zs-1.5],dr],W1,A0-.1);
 else if(t<UP){const u=smooth(A0+.25,A0+.9,t);at(cop,lerp2(dr,back,u));turnTo(cop,X(W2*.6),cz+zs-.2);cop.pose(u>0&&u<1?'walk':'idle',t);const h=mine.handle(0);reach(cop,sx>0?'R':'L',h,doorAt(A0-.2,A0+.1,A0+1.2,A0+1.6));
  if(t>A0+1.4){const w=doorAt(A0+1.4,A0+1.9,UP-.3,UP);cop.side('R',w).arm(-.3,-.55,.78);cop.side('R',w).fore(-.1,.15,1)}}
 else if(t<A){const u=smooth(CL-.15,CL+.55,t);const from=back,to=[X(W2+.55),cz+zs-.55];at(cop,u<1?lerp2(from,to,u):lerp2(to,talk,smooth(CL+.55,A,t)));turnTo(cop,man1[0],man1[1]);cop.pose(u>0&&t<A-.2?'walk':'idle',t);reach(cop,sx>0?'R':'L',mine.handle(0),doorAt(UP,CL-.1,CL+.6,CL+.8))}
 else if(t<t2){at(cop,talk);const behind=smooth(B,B+1.2,t);if(behind>0)at(cop,lerp2(talk,[man.g.position.x+sx*.48,man.g.position.z+.14],behind));turnTo(cop,man.g.position.x,man.g.position.z);cop.pose(behind>0&&behind<1?'walk':'idle',t)}
 else if(t<E){}    /* placed after the man below */
 else if(t<E+.95){const u=smooth(E+.2,E+.9,t);at(cop,lerp2(rearH,rearO,u));turnTo(cop,Y(CW),pz-.8);cop.pose(u>0&&u<1?'walk':'idle',t);reach(cop,sx>0?'R':'L',theirs.handle(0),doorAt(E-.2,E,E+1,E+1.3))}
 else if(t<SH){}   /* placed after the man below */
 else if(t<G){const u=smooth(SH,SH+.7,t);at(cop,lerp2(rearO,rearH,u));turnTo(cop,Y(CW),pz-.6);cop.pose(u>0&&u<1?'walk':'idle',t);reach(cop,sx>0?'R':'L',theirs.handle(0),doorAt(SH-.3,SH,SH+.75,SH+1))}
 else if(t<H1)go(cop,[rearH,frontH],G,H1-.1);
 else{const u=smooth(H1+.6,H1+1.5,t),o=smooth(H1,H1+.6,t);at(cop,lerp2(lerp2(frontH,frontO,o),cop0,u));turnTo(cop,Y(-2),pz+.7,.4+.6*u);cop.pose(o<1||u>0?'walk':'idle',t);sit(cop,u,.9,.08);reach(cop,sx>0?'R':'L',theirs.handle(1),doorAt(H1-.2,H1,H1+.6,H1+.9)+doorAt(H1+1.7,H1+1.9,H1+2.3,H1+2.4))}
 // ---- the driver
 const low_=clamp(H*.36,.38,.55);
 if(t<OUT){at(man,man0);man.g.rotation.y=sx*Math.PI/2*smooth(A0+.8,OUT,t);man.g.scale.setScalar(.9);man.pose('sit',t);sit(man,1,low_,.38);const w=1-smooth(A0+.7,A0+1,t);for(const n of ['L','R'])reach(man,n,new T.Vector3(cx+(n==='L'?.17:-.17),H*.66,cz+zs+.48),w)}
 else if(t<UP){const u=smooth(OUT,UP,t),q=lerp2(man0,stood,smooth(OUT,UP-.5,t));at(man,q);man.g.rotation.y=sx*Math.PI/2;man.g.scale.setScalar(mix(.9,1,smooth(.1,.7,u)));man.pose('sit',t);man.pose('cout',u*1.9,smooth(0,.35,u),1);man.pose('idle',t,smooth(.8,1,u));sit(man,1-u,low_,.15);
  const bend=Math.sin(Math.PI*u);man.aim('Bip01_Spine1','Bip01_Spine2',0,1,.8,bend*.8);reach(man,sx>0?'R':'L',new T.Vector3(X(W2+.05),H*.9,cz+zs+.35),bend)}
 else if(t<t2){man.g.scale.setScalar(1);const u=smooth(CL-.5,CL+.3,t),back_=smooth(B-.1,B+1,t);at(man,lerp2(stood,man1,u));man.g.rotation.y=mix(sx*Math.PI/2,sx*Math.PI/2*(1-u*.3),u)+(-sx*Math.PI/2-sx*Math.PI/2*.7)*0;
  const face=Math.atan2(talk[0]-man.g.position.x,talk[1]-man.g.position.z);man.g.rotation.y=face+Math.PI*back_;man.pose(u>0&&u<1?'walk':'idle',t*.9+1.7);
  if(u<=0||u>=1)man.pose('nervous',t,.7);
  const up=smooth(CL+.5,A+.2,t)*(1-smooth(A+4,A+4.8,t)),bk=smooth(B+.9,B+1.9,t);
  for(const s of [1,-1]){const n=s>0?'L':'R';if(up>0)handsUp(man,n,s,up);if(bk>0){const h=man.side(n,bk);h.arm(s*.18,-.94,-.28);h.fore(-s*.62,-.62,-.48)}}
  const sorry=smooth(A+10.6,A+11.1,t)*(1-smooth(B-.2,B+.3,t));if(sorry>0)man.aim('Bip01_Neck','Bip01_Head',0,.85,.5,sorry)}
 const cuffed=()=>{for(const s of [1,-1]){const h=man.side(s>0?'L':'R',1);h.arm(s*.18,-.94,-.28);h.fore(-s*.62,-.62,-.48)}man.aim('Bip01_Neck','Bip01_Head',0,.9,.4,.7)};
 if(t>=t2&&t<IN){const turned=Math.atan2(talk[0]-man1[0],talk[1]-man1[1])+Math.PI;
  if(t<E){go(man,[man1,[X(2.7),cz+zs-2.2],[Y(2.6),pz+2.4],wait],t2+.3,E-.2);if(t<t2+.3)man.g.rotation.y=turned}
  else{at(man,wait);man.g.rotation.y=0;turnTo(man,Y(CW*.5),pz-.8,smooth(E+.6,E+1.3,t));man.pose('idle',t)}
  cuffed()}
 else if(t>=IN){const u=smooth(IN,IN+1.4,t),q=lerp2(wait,seatR,u);at(man,q);man.g.rotation.y=0;turnTo(man,Y(-3),pz-.55,.45+.55*u);man.pose('idle',t);man.pose('cout',2*(1-smooth(.35,.9,u)),smooth(.35,.65,u),1);man.pose('sit',t,smooth(.75,1,u));
  sit(man,smooth(.45,1,u),.82,.1);cuffed()}
 // ---- recorded gestures over the top
 const said=(from,to)=>smooth(from,from+.4,t)*(1-smooth(to-.4,to,t));
 if(t>A0-.6&&t<A0+.1)cop.pose('talk',t,.6);
 if(t>A0+.1&&t<A0+1.3){cop.pose('door',(t-A0)*1.3,.45,1);reach(cop,sx>0?'R':'L',mine.handle(0),doorAt(A0-.2,A0+.1,A0+1.2,A0+1.6))}
 if(t>A+.3&&t<A+2.4)cop.pose('talk',t,said(A+.3,A+2.4)*.85);
 if(t>A+2.4&&t<A+7.3)cop.pose('angry',t-A-2.4,said(A+2.4,A+7.3));
 if(t>A+7.1&&t<A+10.8)cop.pose('excited',t-A-7.1,said(A+7.1,A+10.8)*.8);
 if(t>A+10.6&&t<B)cop.pose('listen',t,said(A+10.6,B)*.7);
 if(t>A+1&&t<B-.2){const w=said(A+7,B-.2),up=said(A+.2,A+7.2);man.pose('listen',t,w*(1-up)*.9);const sorry=said(A+11,B-.2);if(sorry>0)man.pose('sad',t,sorry*.9)}
 {const hc=bone(cop,'Bip01_Head'),hm=bone(man,'Bip01_Head'),wob=Math.sin(t*.9)*.06+Math.sin(t*2.3)*.03;
  const wm=smooth(OUT+.6,UP,t)*(1-smooth(B-.1,B+.5,t))+.35*smooth(t2+.3,t2+.8,t)*(1-smooth(E-.6,E,t));if(wm>0&&t<IN)gaze(man,hc.add(new T.Vector3(wob,0,0)),wm);
  c.wc=smooth(A0-1.5,A0-.8,t)*(1-smooth(E-.3,E,t))+smooth(E+1,E+1.4,t)*(1-smooth(IN+1.1,IN+1.5,t));c.hm=hm}
 man.smooth(dt);duck(c,man,dt);
 // ---- the officer's hands on the prisoner
 const hold=(w,head)=>{const f=man.g.rotation.y,near=(cop.g.position.x-man.g.position.x)*Math.cos(f)-(cop.g.position.z-man.g.position.z)*Math.sin(f)>0?'L':'R';
  const a=bone(man,`Bip01_${near}_UpperArm`).lerp(bone(man,`Bip01_${near}_Forearm`),.7);reach(cop,near==='L'?'R':'L',a,w);
  if(head>0)reach(cop,near,bone(man,'Bip01_Head',.14),head);else reach(cop,near,bone(man,`Bip01_${near}_Hand`,.04),w*.9)};
 if(t>=B+1&&t<t2){const w=smooth(B+1.2,B+1.7,t);for(const n of ['L','R'])reach(cop,n,bone(man,`Bip01_${n==='L'?'R':'L'}_Hand`,.02),w)}
 if(t>=t2&&t<E){const f=man.g.rotation.y,m=man.g.position,o=[m.x-Math.sin(f)*.36+Math.cos(f)*.34*sx,m.z-Math.cos(f)*.36-Math.sin(f)*.34*sx];const u=smooth(t2,t2+.5,t);at(cop,u<1?lerp2([man1[0]+sx*.48,man1[1]+.14],o,u):o);cop.g.rotation.y=f;const moving=t>t2+.3&&t<E-.3;cop.pose(moving?'walk':'idle',moving?t+.4:t);
  if(t>E-.55)at(cop,lerp2(o,rearH,smooth(E-.55,E,t)));else hold(1,0)}
 if(t>=E+.95&&t<SH){const m=man.g.position,u=smooth(E+.95,IN,t),o=[sx*Math.max(sx*(m.x+sx*.18),sx*Y(CW+.3)),m.z-.6];at(cop,lerp2(rearO,o,u));turnTo(cop,m.x,m.z);cop.pose(u>0&&u<1?'walk':'idle',t);
  const w=smooth(E+1.1,E+1.5,t)*(1-smooth(IN+1.2,IN+1.6,t));hold(w,smooth(IN-.1,IN+.4,t)*(1-smooth(IN+1.2,IN+1.6,t)))}
 if(c.wc>0)gaze(cop,c.hm,c.wc*(t>B+.9&&t<t2?.4:1));
 cop.smooth(dt);duck(c,cop,dt);
 for(const r of man.cuffs)r.visible=t>B+1.7&&man.g.visible;
 // ---- sounds, each at its moment
 const ev=[[O1,'open'],[W1+.2,'shut'],[A0+.1,'open'],[CL+.65,'shut'],[B+1.8,'cuff'],[B+2.3,'cuff'],[E+.1,'open'],[SH+.65,'shut'],[H1+.1,'open'],[H1+2.35,'shut']];while(c.ev<ev.length&&t>ev[c.ev][0])sfx(ev[c.ev++][1]);
 if((t>W1&&t<A0)||(t>t2+.3&&t<E)){const n=(t/.52)|0;if(n!==c.step){c.step=n;sfx('step')}}
 // ---- what is said
 const Of='Officer',D=(opt.pname||'').trim()||'Driver',lines=[[.3,Of,'Police! Stop the engine.'],[A0-.4,Of,'Step out of the car.'],[A+.4,Of,'Keep your hands where I can see them.'],[A+2.4,Of,c.why[0]],[A+7.65,Of,c.why[1]],[A+11.3,D,"I am sorry, officer."],[B+.6,Of,'Turn around. You are under arrest.'],[t2+.5,Of,'Walk to the police car.'],[E+1.2,Of,'Watch your head. Get in.'],[F-.6,Of,'We are going to the station.']];
 pools(true);if(c.subEnd&&t>c.subEnd&&t<F+1.2){$('cutT').textContent='';c.subEnd=0}
 for(let i=c.said+1;i<lines.length;i++)if(t>lines[i][0]){const [,who,text]=lines[i];c.said=i;$('cutT').textContent=who+': '+text;c.subEnd=t+Math.max(2.4,text.length*.075)+.7;c.talk[who===D?1:0]=t+Math.min(3,text.length*.062);speak(who===D,text)}
 if(t>F+1.2)$('cutT').textContent='Taken to the police station';
 [cop,man].forEach((p,i)=>{if(p.jaw)p.jaw.quaternion.copy(p.q0).multiply(Q.setFromAxisAngle(ZA,t<c.talk[i]?-.2*Math.abs(Math.sin(t*11+i))*(.5+.5*Math.sin(t*3.7)**2):0))});
 if(run_>0){SFX.siren(Math.hypot(cxp-cx,czp-cz)+4,cxp-cx,false,8)}else if(t>2.3&&!c.quiet){c.quiet=1;SFX.siren(null)}

 // ---- camera
 const por=W<H0(),far=por?1.45:1,hh=(a,b)=>Math.sin(t*a+b)*.6+Math.sin(t*a*2.7+b*1.7)*.4,look=(x,y,z,tx,ty,tz,fov)=>{cam.position.set(tx+(x-tx)*far+hh(.7,0)*.018,y+hh(.9,2)*.012,tz+(z-tz)*far+hh(.6,4)*.018);V2.set(tx+hh(.5,1)*.012,ty+hh(.8,3)*.01,tz+hh(.55,5)*.012);cam.up.set(0,1,0);cam.lookAt(V2);cam.fov=por?fov*1.25:fov;cam.updateProjectionMatrix();A2.focus=cam.position.distanceTo(V2);A2.focusT=A2.now;
  if(opt.q>=1){if(!A2.key){A2.key=new T.SpotLight(0xfff1e0,0,14,.7,1,1.6);A2.rim=new T.SpotLight(0xbcd4ff,0,12,.55,1,1.6);S.add(A2.key,A2.key.target,A2.rim,A2.rim.target)}
   const k=A2.key,m=A2.rim,dx=cam.position.x-V2.x,dz=cam.position.z-V2.z,L=Math.hypot(dx,dz)||1;k.position.set(V2.x+dx/L*3-dz/L*2.2,V2.y+3.2,V2.z+dz/L*3+dx/L*2.2);k.target.position.copy(V2);m.position.set(V2.x-dx/L*3.4+dz/L*1.2,V2.y+2.2,V2.z-dz/L*3.4-dx/L*1.2);m.target.position.copy(V2);k.target.updateMatrixWorld();m.target.updateMatrixWorld();
   k.intensity=opt.night?16:9;m.intensity=opt.night?18:8;A2.lit=A2.now}};
 const lim=v=>clamp(v,-EDGE-2.5,EDGE+2.5);
 if(t<O1)look(lim(X(3.6)),1.35,cz+4.5,px,.9,czp+2,44);
 else if(t<W1+.4)look(lim(Y(4.4)),1.6,pz+3,Y(CW),.95,pz+.3,38);
 else if(t<A0-1.6){const p=cop.g.position;look(lim(p.x+sx*2.6),1.55,p.z+3,p.x,1.05,p.z,40)}
 else if(t<A)look(lim(X(W2+3)),1.75,cz+zs-3.6,X(W2+.35),.8,cz+zs-.1,38);
 else if(t<A+2.4)look(lim(X(4.3)),1.65,cz-3,X(W2+1),1.1,cz+zs-.9,36);
 else if(t<B-.3){
  // over the shoulder: first onto the officer while the charge is read, then onto the driver for the reaction
  const onCop=t<A+7.65,a=onCop?man:cop,b=onCop?cop:man,pa=a.g.position,hb=bone(b,'Bip01_Head'),dx=pa.x-hb.x,dz=pa.z-hb.z,d=Math.hypot(dx,dz)||1,push=smooth(onCop?A+2.4:A+7.65,onCop?A+7.3:B,t)*.25,back=(onCop?.95:1.05)-push;
  let cxo=pa.x+dx/d*back-dz/d*.45*sx,czo=pa.z+dz/d*back+dx/d*.45*sx;if(sx*(cxo-cx)<W2+.25)cxo=cx+sx*(W2+.25);
  look(lim(cxo),hb.y+.06,czo,hb.x,hb.y-.1,hb.z,onCop?30:32)}
 else if(t<t2){const u=smooth(B-.3,B+1.2,t);look(lim(X(mix(4,3.6,u))),1.65,cz+zs+mix(-3,-3.4,u),X(W2+.9),1.05,cz+zs-.9,34)}
 else if(t<E-.6){const p=man.g.position;look(lim(p.x+sx*3.8),1.8,p.z+1.8,p.x,1,p.z-.2,40)}
 else if(t>E+1&&t<SH-.2)look(lim(Y(CW+3.5)),1.6,pz-1.75,Y(CW*.75),1,pz-.75,38);
 else if(t<F)look(lim(Y(CW+2.9)),1.8,pz-4,Y(CW*.8),.95,pz-.4,40);
 else look(lim(X(4.8)),2,cz+7.5,cxp,.9,czp,44);
 if(t>F+4.6&&!c.done){c.done=true;finish()}};
const finish=()=>{cutStop();run.shown=true;SFX.siren(null);end()};
$('cutSkip').onclick=()=>{if(!cut||cut.done)return;cut.done=true;finish()};
/* ---------- Team D1: turning wheels, breakdowns and loose parts for every other car ---------- */
const d1M=new T.Vector3(),mLoose=mat({color:0x1b1e20,roughness:.75});
// two extra meshes per car: the front pair steers and spins, the rear pair spins
const d1Wheels=c=>{for(const o of c.whl||[])o.removeFromParent();c.whk=c.k;c.whl=(c.k.whl||[]).map((w,i)=>{const o=new T.Mesh(w.g,c.k.mat);o.position.set(0,w.y,w.z);o.rotation.order='YXZ';o.userData.r=w.r;o.userData.front=!i;o.castShadow=true;c.g.add(o);return o});for(const o of c.g.children)if(o.material===mBlob)o.renderOrder=1};
const d1Loose=(c,zone)=>{c.loose??={};if(c.loose[zone]||zone!=='front'&&zone!=='rear')return;const k=c.k,s=zone==='front'?1:-1,o=new T.Mesh(box(k.W*.84,.15,.09),mLoose),t=rnd()<.5?1:-1;o.position.set(t*.1,Math.min(.44,k.H*.26),s*(k.L/2-.1));o.rotation.set(s*.25,t*s*.1,t*.2);o.castShadow=true;c.g.add(o);c.loose[zone]=o};
const d1Clean=c=>{for(const o of Object.values(c.loose||{}))o.removeFromParent();c.loose={};c.limp=0;c.wr=null;for(const o of c.whl||[])o.rotation.z=0};
// after a hit: a badly damaged car is a wreck, a damaged one gives up and pulls over
const d1Hit=(q,zone,amt,push,spin)=>{const d=q.dm;if(!d)return;if(d[zone]>=36)d1Loose(q,zone);const t=DMG.total(d),m=Math.max(d.front,d.rear,d.left,d.right);
 if(!q.wreck&&(m>=100||t>=76)){q.wreck=true;q.sig=0;q.vu=push*1.5;q.w=spin;q.yaw=q.g.rotation.y;q.block=false}else if(!q.wreck&&!q.pol&&t>=24&&!q.limp){q.limp=1;q.sig=0}
 if((d.left>=84||d.right>=84||q.wreck&&m>=100)&&q.whl?.[0])q.whl[0].rotation.z=(d.left>d.right?1:-1)*.09};
const limpStep=(c,dt)=>{const s=opt.way?Math.sign(LANE[c.dir>0?0:3]):Math.sign(c.u)||1,tu=s*(EDGE-c.k.W/2-.2),far=Math.abs(tu-c.u),sp=Math.abs(c.v),tv=far>.35?Math.max(5,Math.min(sp,10)):0,n=sp+clamp(tv-sp,-4.500*dt,2*dt);c.v=n<.15&&!tv?0:n*c.dir;c.z+=c.v*dt;c.lu=mix(c.lu,clamp((tu-c.u)*1.200,-2.200,2.200)*Math.min(1,n/4),1-Math.exp(-3*dt));c.u+=c.lu*dt;c.brk=.3;c.tail.material=mT1;
 const b=(clock*2.6%1)<.55;c.bl[0].visible=c.bl[1].visible=b;c.g.position.set(-c.u,0,c.z);c.g.rotation.y=(c.dir<0?Math.PI:0)-Math.atan2(c.lu,Math.max(4,n))*c.dir};
const d1Step=d=>{const dt=Math.max(d,1e-4);gRed.opacity=gBlu.opacity=opt.night?1:.05;if(opt.q>=1&&opt.arrest&&PPL)PPL.hd();
 for(const c of fleet){if(!c.on&&!c.g.visible)continue;if(c.whk!==c.k)d1Wheels(c);
  if(c.pol&&run.caught&&!cut){const t=(clock*2.300+c.idx*.31)%1,a=t<.5,q=(t*12|0)%2===0;if(c.wreck){for(const l of c.gl)l.visible=false;if(c.z<me.s-150){c.on=false;c.g.visible=false;continue}}else if(c.li){c.li[0].material=a&&q?mRed:mRedO;c.li[1].material=!a&&q?mBlu:mBluO;c.gl[0].visible=a&&q;c.gl[1].visible=!a&&q}}
  if(c.dm&&(c.dm.front>=40||c.dm.rear>=40))c.bl[0].visible=c.bl[1].visible=false;
  if(!c.whl.length||!d)continue;const p=c.g.position,far=Math.abs(p.z-cam.position.z)>170,w=c.wr||(c.wr={x:p.x,z:p.z,a:0,st:0,v:0,h:c.g.rotation.y}),h=c.g.rotation.y;
  d1M.set(p.x-w.x,0,p.z-w.z);const f=d1M.x*Math.sin(h)+d1M.z*Math.cos(h),l=d1M.x*Math.cos(h)-d1M.z*Math.sin(h);let dh=h-w.h;dh=Math.atan2(Math.sin(dh),Math.cos(dh));w.x=p.x;w.z=p.z;w.h=h;
  if(Math.abs(f)<9){const v=f/dt;w.v=mix(w.v,v,1-Math.exp(-14*dt));
   // the front wheels point where the car is going, and into the turn
   const st=c.wreck?w.st:Math.abs(f)>.004?clamp(Math.atan2(l,Math.abs(f))*1.6+dh*c.k.L*.6/Math.max(.02,Math.abs(f))*Math.sign(f),-.55,.55):w.st*.98;w.st=mix(w.st,st,1-Math.exp(-7*dt))}
  for(const o of c.whl){o.visible=!far;if(far)continue;const r=o.userData.r,q=w.v/r,lock=c.wreck&&Math.abs(w.v)>1&&!o.userData.front;
   // a camera cannot follow a wheel at speed: keep the turn per frame below the point where it seems to stand still
   if(!lock)o.rotation.x+=24*Math.tanh(q/24)*dt;if(o.userData.front)o.rotation.y=w.st;o.castShadow=c.sh!==false}
  if((c.wreck||c.limp)&&c.dm&&c.dm.front<55&&Math.abs(c.z-me.s)<120&&Math.random()<dt*(c.wreck?12:6)){const g=c.g.localToWorld(d1M.set((Math.random()-.5)*.7,.95,c.k.L/2-.7)),k=.7+Math.random()*.15;puff.add(g.x,g.y,g.z,(Math.random()-.5)*.6,1+Math.random()*.6,(c.v||0)*.5,.5+Math.random()*.25,1.9,[k,k,k],.26)}
 }};
const frame=dt=>{puff.m.uniforms.H.value=FX.px*.9;clock+=dt;const d=paused?0:dt;if(d){RAINA.step(d,cam,me,fleet,puff);bits(d);if(run.caught&&!run.busted){run.wait+=d;chaseStep(d)}}if(d&&run.busted&&PPL&&!run.shown){run.t+=d;if(!cut&&run.t>1)cutStart()}
 if(d&&!(cut||run.busted&&run.shown&&PPL)){if(autoTest)auto();const n=Math.max(1,Math.ceil(d*90));for(let i=0;i<n&&on;i++){phys(d/n);traffic(d/n)}if(!run.dead)run.time+=d;me.flash=Math.max(0,(me.flash||0)-d);
  if(me.s>nextB){nextB=me.s+260+rnd()*420;want=rnd()<.3?0:(rnd()-.5)*.0042}cur=mix(cur,want,1-Math.exp(-.7*d));head+=cur*me.v*d;if(run.dead&&!run.shown&&!run.caught&&!(run.busted&&PPL)&&(run.t+=d)>2.600){run.shown=true;end()}}
 me.x=me.px=-me.u;me.z=me.pz=me.s;me.ph=me.h;me.y=0;const show2=run.dead&&(run.t>.9||run.shown),ck=opt.hcam===0&&!show2&&!(ch&&ch.film)&&!run.busted&&!cut;view(me,ck);place(me,1,d);const por=W<H0();if(run.flat&&!cut)me.m.b.rotation.set(-.012,0,-run.flat*.04);
 if(ck)sit(me,por,d);else if(cut){$('crack').setAttribute('hidden','');cutStep(d)}else if(ch&&ch.film&&!run.busted){$('crack').setAttribute('hidden','');const k=ch.car,x=-k.u,mx=-me.u,s=Math.sign(mx-x)||1,far=por?1.35:1;chaseCam(k,x,mx,s,far,por)}else if(show2&&!(run.busted&&PPL)){$('crack').setAttribute('hidden','');const a=.55+(still?0:run.t*.11),D=por?8.5:6.400;cam.position.set(-me.u+Math.sin(a)*D,1.900,me.s+Math.cos(a)*D);V2.set(-me.u,.6,me.s+.4);cam.up.set(0,1,0);cam.lookAt(V2);if(!por){V2.set(2.1,0,0).applyQuaternion(cam.quaternion);cam.position.sub(V2)}else cam.rotateX(-.17)}else{shake=Math.max(me.boost&&!still?.28:0,shake-d*2.4,still?0:hit);hit=0;const j=shake*shake*.2;camV=mix(camV,clamp(me.v/70,0,1),1-Math.exp(-3*d));if(opt.hcam===3){const w=still?0:Math.sin(clock*.13)*.42;cam0=mix(cam0,me.u,1-Math.exp(-3*d));poolM.opacity=.16;cam.position.set(-cam0*.6+Math.sin(w)*24,20+camV*5,me.s-Math.cos(w)*21);V2.set(-cam0*.7,0,me.s+11+camV*7)}else if(opt.hcam===2){cam.position.set(-me.u,(me.k.bc?.[0]||1.25)+Math.sin(clock*80)*j,me.s+(me.k.bc?.[1]||.6));V2.set(-me.u-me.lv*.25,1.0,me.s+22)}else{cam0=mix(cam0,me.u,1-Math.exp(-6*d));cam.position.set(-cam0+Math.sin(clock*71)*j,2.35+Math.sin(clock*89)*j,me.s-6.2-camV*1.200);V2.set(-mix(cam0,me.u,.5),1.200,me.s+8)}D3.camera(d);cam.up.set(0,1,0);cam.lookAt(V2);if(por)cam.rotateX(-.16)}
 const f=(ck?56:56)+(still?0:(bst=mix(bst,me.boost?9:0,1-Math.exp(-5*d)))+clamp(me.v/75,0,1)*(ck?6:10));cam.fov=por?Math.min(84,f*1.340):f;cam.updateProjectionMatrix();
 if(show2)bend.value.set(0,0);else bend.value.set(cur/2,Math.sin(me.s*.0021)*.00005).multiplyScalar(D3.bendK());D3.world();dome.position.copy(cam.position);dome.rotation.y=hills.rotation.y=head+D3.rot();hills.position.set(cam.position.x,0,cam.position.z);alps.position.copy(hills.position);alps.rotation.y=head+D3.rot();
 V.set(Math.round(-me.u*2)/2,0,Math.round((me.s+22)*2)/2);sun.target.position.copy(V);sun.position.copy(V).addScaledVector(D3.sun(U.sun.value),130);if(beam.visible){aim(beam,me)}
 wind.value=still?0:clock;tWave.offset.set(clock*.006,clock*.004);if(d){puff.step(d);DMG.step(d);DMG.tick(d)}tyre=mix(tyre,me.off||run.dead&&!run.flat?0:clamp(me.slip/5+(me.brk&&me.v>12?.32:0),0,1.2),1-Math.exp(-12*d));if(d){B2smoke(d);D3.marks2(d)}d1Step(d);sound(d);SFX.near(d,fleet.filter(c=>c.on||c.hn).map(c=>({src:c,t:c.t,dx:c.u-me.u,dz:c.z-me.s,sp:c.v,rv:(c.v-me.v)*Math.sign(c.z-me.s)})));if(flakes.visible){const u=flakes.material.uniforms;u.t.value=clock;u.o.value.copy(cam.position);u.H.value=FX.px}hud2(d);
 if(ck&&tick%2===1)VIS.dash(cl.vrt);
 if(ck)mirror(me,S)};
const H0=()=>innerHeight;let ht=0;
const hud2=dt=>{const hs=Math.floor(pol.heat);$('heat').hidden=hs<1;if(hs>0){[...$('hSt').children].forEach((e,i)=>e.classList.toggle('on',i<hs));$('hBust').firstChild.style.width=(pol.bust*100).toFixed(0)+'%'}msgT-=dt;if(msgT<=0)txt($('msg'),'');else $('msg')._t=null;wheelBack(dt);tacho();$('aN').style.strokeDasharray=(me.nos*100).toFixed(1)+' 200';ht-=dt;if(ht>0)return;ht=.07;txt(posB,Math.round(run.score||0).toLocaleString('en'));txt(posS,'');txt(lapEl[0],'Distance '+(Math.max(0,me.s)/1000).toFixed(2)+' km');txt(lapEl[1],Math.round(D3.spd()*3.6)+' km/h');txt(lapEl[2],'Coins '+Math.round(run.coins||0)+(run.mul>1?'   Combo \u00d7'+run.mul:''));txt($('kmh'),String(Math.round(D3.spd()*3.6)));txt($('gear'),'km/h  '+(me.k.ev?'D':me.gear));$('bN').style.setProperty('--n',(me.nos*100).toFixed(0)+'%');txt($('tag'),run.dead||msgT>0?'':me.stuck>1.500?'Blocked: hold Brake to reverse':pol.bust>.05?'Being arrested: drive!':pol.far>.5?'Losing them':pol.heat>=1&&me.boost?'Nitro':me.dr&&me.dr.pts>40?'Drift '+Math.round(me.dr.pts/10)*10:me.boost?'Nitro':D3.wrong()?'Wrong way: score \u00d72':opt.way&&me.u>0?'Wrong side: score \u00d71.6':'')};
return {D3,plates:()=>{if(fleet.length)plates()},mats:{mRed,mBlu},pol,COPS,heatUp,S,start,stop,frame,sit,view,cock,cl,fleet:()=>fleet,run:()=>run,auto,setSh(n){sun.shadow.mapSize.set(n,n);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}},get on(){return on}}})();

/* ---------- live 3D map: the road and every car around you, seen from above and behind ---------- */
const VIS=(()=>{
const S=new T.Scene();S.background=new T.Color(0x1b222a);S.fog=new T.Fog(0x1b222a,70,150);const vc=new T.PerspectiveCamera(30,1.6,1,400);
const su=new T.DirectionalLight(0xffffff,2.6);su.position.set(-30,60,-25);S.add(su,su.target,new T.HemisphereLight(0xdfe8f2,0x39424c,1.7));
const clay=mat({color:0xc3ccd4,roughness:.55,metalness:.1,envMapIntensity:0}),dark=mat({color:0x525e69,roughness:.6,envMapIntensity:0}),mine=mat({color:0x2f7dff,roughness:.35,envMapIntensity:0,emissive:0x0c2c66,emissiveIntensity:.6}),warn=mat({color:0xff9a2e,roughness:.5,envMapIntensity:0,emissive:0x7a3300,emissiveIntensity:.7}),bad2=mat({color:0xff3b28,roughness:.5,envMapIntensity:0,emissive:0x7a0800,emissiveIntensity:.8}),blue=mat({color:0x3f7bff,roughness:.4,envMapIntensity:0,emissive:0x1030c0,emissiveIntensity:1.2}),rd=mat({color:0x46515c,roughness:.95,envMapIntensity:0}),ln=mat({color:0xf1f5f8,roughness:.8,envMapIntensity:0,emissive:0x6a7178,emissiveIntensity:.6}),gd=mat({color:0x222a32,roughness:1,envMapIntensity:0}),wl=mat({color:0x59646f,roughness:.8,envMapIntensity:0});
// highway: a strip of road that moves with you
const hw=new T.Group();S.add(hw);{const P2=(w,l,x,y,z,m,n=1)=>{const g=new T.PlaneGeometry(w,l,1,n);g.rotateX(-Math.PI/2);const o=new T.Mesh(g,m);o.position.set(x,y,z);o.frustumCulled=false;hw.add(o);return o};P2(400,320,0,-.4,60,gd,20);P2(18.4,320,0,0,60,rd,30);for(const x of [7.5,-7.5])P2(.22,320,x,.03,60,ln,30);for(const s of [1,-1]){const g=box(.3,.9,320),o=new T.Mesh(g,wl);o.position.set(s*9.1,.45,60);o.visible=true;hw.add(o)}}
const dash=new T.Group();hw.add(dash);{const p=[];for(const x of [3.6,0,-3.6])for(let z=-96;z<216;z+=12)p.push([box(.2,.03,4.6),'#fff',x,.03,z]);dash.add(new T.Mesh(join(p),ln))}
// circuit: the whole track as one ribbon
const ct=new T.Group();S.add(ct);{const a=(g,m)=>{const o=new T.Mesh(g,m);o.frustumCulled=false;ct.add(o)};a(ribbon([[-6.5,0],[6.5,0]],10),rd);for(const s of [-1,1])a(ribbon(s<0?[[-6.75,.05],[-6.35,.05]]:[[6.35,.05],[6.75,.05]],10),ln);a(ribbon([[-26,-.6],[-6.7,-.05]],10),gd);a(ribbon([[6.7,-.05],[26,-.6]],10),gd)}
const ar=new T.Group();S.add(ar);let arOk=false;
const cars2=new Map(),shape=c=>{const g=new T.Group();if(c.body){g.add(new T.Mesh(c.body[0].geometry,clay),new T.Mesh(c.body[1].geometry,dark))}else{const m=c.m;m.ext.slice(0,m.ext.length).forEach((o,i)=>{if(i===7||i===8||o.material?.map&&!o.userData.keep)return;g.add(new T.Mesh(o.userData.g0||o.geometry,o.material===m.paint||o.material?.color?.equals?.(m.paint?.color??{})?clay:dark))})}g.userData.k=c.m||c.k;S.add(g);return g};
const show=(c,x,y,z,h,m)=>{let g=cars2.get(c);if(!g||g.userData.k!==(c.m||c.k)){if(g)S.remove(g);g=shape(c);cars2.set(c,g)}g.visible=true;g.position.set(x,y,z);g.rotation.y=h;if(g.userData.m!==m){g.userData.m=m;g.userData.b??=g.children.filter(o=>o.material===clay);for(const o of g.userData.b)o.material=m}return g};
let yaw=0;const update=()=>{for(const g of cars2.values())g.visible=false;const on=HW.on;hw.visible=on;ct.visible=!on&&!AR.on;ar.visible=AR.on;
 if(on){const s=me.s;hw.position.z=s;dash.position.z=-(((s%12)+12)%12);for(const c of HW.fleet()){if(!c.on||c.z<s-45||c.z>s+130)continue;const dz=c.z-s,du=Math.abs(c.u-me.u),cl=me.v-c.v,tt=dz>0&&cl>0?(dz-4)/cl:99,near2=du<2.300&&dz>-3;const m=c.pol?(Math.sin(clock*12+c.idx)>0?bad2:blue):c.wreck?bad2:near2&&tt<1.6||Math.abs(dz)<6&&du<2.7?bad2:near2&&tt<3.2?warn:clay;show(c,-c.u,0,c.z,c.g.rotation.y,m)}
  show(me,-me.u,0,s,me.h,mine);yaw=still?0:Math.sin(clock*.16)*.2;vc.position.set(-me.u*.55+Math.sin(yaw)*26,15,s-Math.cos(yaw)*21);V2.set(-me.u*.6,0,s+8.5)}
 else{const f=AR.on?0:me.idx;if(AR.on&&!arOk){arOk=true;const g=new T.Mesh(new T.CircleGeometry(130,48),rd);g.rotation.x=-Math.PI/2;ar.add(g);for(const r of AR.S.children)if(r.isMesh&&r.material===AR.ramps.mat)ar.add(new T.Mesh(r.geometry,warn).copy(r,false));for(const o of ar.children)if(o.geometry!==g.geometry)o.material=warn;for(const q of AR.solids){const b=new T.Mesh(box(q.w*2,q.h,q.l*2),wl);b.position.set(q.x,q.h/2,q.z);b.rotation.y=Math.atan2(q.s,q.c);ar.add(b)}}
  if(!opt.mode)for(const c of cars)if(c.i&&(c.x-me.x)**2+(c.z-me.z)**2<22000)show(c,c.x,c.y,c.z,c.h,Math.hypot(c.x-me.x,c.z-me.z)<7?warn:clay);show(me,me.x,me.y,me.z,me.h,mine);yaw+=wrapA(me.h-yaw)*.06;const a=yaw;vc.position.set(me.x-Math.sin(a)*24,me.y+21,me.z-Math.cos(a)*24);V2.set(me.x+Math.sin(a)*8,me.y,me.z+Math.cos(a)*8)}
 vc.up.set(0,1,0);vc.lookAt(V2)};
let big=0;const box2=$('v3');box2.onclick=()=>{big=big?0:1;box2.classList.toggle('big',!!big)};
return {S,update,on:()=>state!=='menu'&&opt.map3&&!(HW.on&&(HW.run().dead||HW.run().busted))&&$('done').hidden&&!paused,
 // inset on the screen
 inset(){const show3=VIS.on()&&!(document.body.dataset.cock==='1'&&W>H);box2.hidden=!show3;if(!show3)return;const r=box2.getBoundingClientRect();if(r.width<8)return;update();const e=R.toneMappingExposure;R.toneMappingExposure=.95;vc.aspect=r.width/r.height;vc.updateProjectionMatrix();R.setRenderTarget(null);const bx=bend.value.x,by=bend.value.y;bend.value.y=0;R.setViewport(r.left,H-r.bottom,r.width,r.height);R.setScissor(r.left,H-r.bottom,r.width,r.height);R.setScissorTest(true);R.render(S,vc);R.setScissorTest(false);R.setViewport(0,0,W,H);R.toneMappingExposure=e;bend.value.y=by},
 // the same map on the dashboard screen
 dash(rt){update();vc.aspect=384/232;vc.updateProjectionMatrix();const by=bend.value.y;bend.value.y=0;hdr.value=1;R.setRenderTarget(rt);R.render(S,vc);R.setRenderTarget(null);hdr.value=0;bend.value.y=by}}})();

/* ---------- photo-textured road vehicles (mint.gg, CC0) ---------- */
// real width, height, length in metres; flip turns the model to face forward
const VSPEC={'green-sedan-car':[1.92,1.46,4.6],'beige-hatchback-car':[1.86,1.45,4.0],'black-suv':[2.02,1.92,4.7],'white-electric-car':[1.98,1.42,4.7],'indian-decorated-truck':[2.5,3.45,7.8],'indian-state-transport-bus':[2.6,3.2,9.6],'auto-rickshaw':[1.38,1.95,2.8],'indian-police-car':[2.02,1.8,4.7]},VFLIP={};
const VWHL={"indian-state-transport-bus":[[0.525,-0.5048,0.152],[-0.43,-0.5048,0.152]],"indian-decorated-truck":[[0.525,-0.6204,0.203],[-0.565,-0.6024,0.209]],"auto-rickshaw":[[0.775,-0.5271,0.176,1],[-0.64,-0.5361,0.158]],"indian-police-car":[[0.56,-0.2658,0.167],[-0.58,-0.2688,0.167]],"green-sedan-car":[[0.585,-0.1601,0.138],[-0.53,-0.1631,0.14]],"beige-hatchback-car":[[0.57,-0.1846,0.149],[-0.62,-0.1846,0.149]],"black-suv":[[0.585,-0.2341,0.176],[-0.53,-0.2341,0.176]],"white-electric-car":[[0.595,-0.1402,0.146],[-0.57,-0.1372,0.145]]};
const vehMade={};
const vehicle=n=>{if(vehMade[n])return vehMade[n];const d=window.VEH?.[n];if(!d)return null;
 const un=(s,C)=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new C(u.buffer)};
 const P=Float32Array.from(un(d.p,Int16Array),v=>v*d.sc),Nn=Float32Array.from(un(d.n,Int8Array),v=>v/127),g=new T.BufferGeometry();
 const bb=[[9,-9],[9,-9],[9,-9]];for(let i=0;i<P.length;i++){const b=bb[i%3];b[0]=Math.min(b[0],P[i]);b[1]=Math.max(b[1],P[i])}
 const [W,H,L]=VSPEC[n],kx=W/(bb[0][1]-bb[0][0]),ky=H/(bb[1][1]-bb[1][0]),ml=bb[2][1]-bb[2][0],f=VFLIP[n]?-1:1;
 // long vehicles grow between the axles, so their wheels stay round
 const kz=Math.min(L/ml,Math.max(kx,ky)*1.04),extra=Math.max(0,L-ml*kz),mid=ml*.13;
 for(let i=0;i<P.length;i+=3){const z=P[i+2];P[i]*=kx*f;P[i+1]=(P[i+1]-bb[1][0])*ky;P[i+2]=(z*kz+extra/2*clamp(z/mid,-1,1))*f;const x=Nn[i]*f/kx,y=Nn[i+1]/ky,w=Nn[i+2]*f/kz,l=Math.hypot(x,y,w)||1;Nn[i]=x/l;Nn[i+1]=y/l;Nn[i+2]=w/l}
 g.setAttribute('position',new T.BufferAttribute(P,3));g.setAttribute('normal',new T.BufferAttribute(Nn,3));g.setAttribute('uv',new T.BufferAttribute(Float32Array.from(un(d.u,Int16Array),v=>v/8192),2));g.setIndex(new T.BufferAttribute(un(d.i,Uint16Array),1));g.computeBoundingSphere();
 const tex=(s,srgb)=>{const t=new T.TextureLoader().load('data:image/webp;base64,'+s);t.flipY=false;t.anisotropy=8;t.wrapS=t.wrapT=T.RepeatWrapping;if(srgb)t.colorSpace=T.SRGBColorSpace;return t};
 const mr=tex(d.mr),m=bendy(new T.MeshStandardMaterial({map:tex(d.map,true),roughnessMap:mr,metalnessMap:mr,metalness:.55,roughness:1,normalMap:tex(d.nrm),envMapIntensity:1.15}));
 m.vertexColors=true;g.setAttribute('color',new T.BufferAttribute(new Uint8Array(P.length).fill(255),3,true));
 const ix=g.index.array,full=g.clone(),used=new Uint8Array(ix.length/3),whl=(VWHL[n]||VWHL['white-electric-car']).map(([z0,y0,r0,mid1])=>{const zc=z0*kz+extra/2*clamp(z0/mid,-1,1),yc=(y0-bb[1][0])*ky,ry=r0*ky,rz=r0*kz,list=[];
  for(let t=0;t<ix.length;t+=3){let ok=true;for(let e=0;e<3&&ok;e++){const v=ix[t+e]*3;ok=Math.hypot((P[v+2]-zc)/rz,(P[v+1]-yc)/ry)<1.05&&(mid1?Math.abs(P[v])<W*.2:Math.abs(P[v])>W*.2)}if(ok){list.push(ix[t],ix[t+1],ix[t+2]);used[t/3]=1}}
  // its own small mesh around the axle, made exactly round so that it does not wobble
  const map=new Map(),nx=new Uint16Array(list.length),uv=g.attributes.uv.array;list.forEach((v,i)=>{let q=map.get(v);if(q===undefined)map.set(v,q=map.size);nx[i]=q});const p=new Float32Array(map.size*3),no=new Float32Array(map.size*3),u=new Float32Array(map.size*2);
  for(const [v,q] of map){p[q*3]=P[v*3];p[q*3+1]=P[v*3+1]-yc;p[q*3+2]=(P[v*3+2]-zc)*ry/rz;no[q*3]=Nn[v*3];no[q*3+1]=Nn[v*3+1];no[q*3+2]=Nn[v*3+2];u[q*2]=uv[v*2];u[q*2+1]=uv[v*2+1]}
  const w=new T.BufferGeometry();w.setAttribute('position',new T.BufferAttribute(p,3));w.setAttribute('normal',new T.BufferAttribute(no,3));w.setAttribute('uv',new T.BufferAttribute(u,2));w.setAttribute('color',new T.BufferAttribute(new Uint8Array(p.length).fill(255),3,true));w.setIndex(new T.BufferAttribute(nx,1));return {g:w,z:zc,y:yc,r:ry}});
 {const keep=[];for(let t=0;t<ix.length;t+=3)if(!used[t/3])keep.push(ix[t],ix[t+1],ix[t+2]);g.setIndex(new T.BufferAttribute(new Uint16Array(keep),1))}
 return vehMade[n]={g,full,whl,m,W,H,L:extra||kz*ml>=L?L:kz*ml}};

// lamps sit on the surface of the model, found by looking at it
const vehLamps=(v,lamp)=>{const probe=new T.Mesh(v.g,new T.MeshBasicMaterial({side:T.DoubleSide})),ray=new T.Raycaster(),o=new T.Vector3(),d=new T.Vector3(),by=Math.min(.95,v.H*.45),bx=v.W*.34;
 const at=s=>{for(const y of [by,by-.12,by+.14,by-.25]){o.set(bx,y,s*20);d.set(0,0,-s);ray.set(o,d);const h=ray.intersectObject(probe)[0];if(h&&Math.abs(h.point.z)>v.L*.3)return [y,h.point.z+s*.015]}return [by,s*v.L/2]};
 const f=at(1),r=at(-1);let top=0,zt=0;for(let z=-v.L*.3;z<=v.L*.2;z+=.1){o.set(0,9,z);d.set(0,-1,0);ray.set(o,d);const h=ray.intersectObject(probe)[0];if(h&&h.point.y>top){top=h.point.y;zt=z}}
 return {head:join([1,-1].map(s=>[box(.2,.07,.02),'#fff',s*bx,f[0],f[1]])),tail:join([1,-1].map(s=>[box(.2,.07,.02),'#fff',s*bx,r[0],r[1]])),bz:[r[1],f[1]],by:r[0],bx,top,zt}};
const vehKind=n=>{const v=vehicle(n);if(!v)return null;const l=vehLamps(v),rest=join([[box(.02,.02,.02),'#000',0,v.H*.4,0]]);return {paint:v.g,full:v.full,whl:v.whl,mat:v.m,rest,tail:l.tail,head:l.head,L:v.L,W:v.W,H:v.H,bz:l.bz,by:l.by,bx:l.bx,top:l.top,zt:l.zt}};

/* ---------- people: a police officer and a driver (Microsoft Rocketbox, MIT) ---------- */
const PPL=(()=>{
const D=window.PEOPLE;if(!D)return null;
const un=(s,C)=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new C(u.buffer)};
const made={},FACE={jaw:.13,lid:1.15,eye:new T.Vector3(1,0,0)};
// High and Ultra: sharper colour, normal and roughness maps from people-hd.js
let hdS=0;const hd=()=>{if(hdS)return;hdS=1;extra('PEOPLE_HD','people-hd.js').then(()=>{hdS=window.PEOPLE_HD?2:3;if(hdS===2)for(const k in made)sharp(k)})};
const img=s=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=s});
// other countries' uniforms: the sharp picture takes the colours of the small one
const recol=async(hi,lv,li)=>{const [a,b,c]=await Promise.all([hi,lv,li].map(img)),W=a.width,rd=i=>cv(W,W,g=>{g.imageSmoothingQuality='high';g.drawImage(i,0,0,W,W)}).getContext('2d').getImageData(0,0,W,W),A=rd(a),B=rd(b).data,C=rd(c).data,D2=A.data;for(let i=0;i<D2.length;i+=4)for(let j=0;j<3;j++)D2[i+j]=Math.min(255,(D2[i+j]+6)*(B[i+j]+6)/(C[i+j]+6)-6);const o=cv(W,W,()=>{});o.getContext('2d').putImageData(A,0,0);return o};
const sharp=k=>{const base=k.split(':')[0],H=window.PEOPLE_HD?.[base],d=D[base],m=made[k];if(!H||!m||m.hd)return;m.hd=1;const uni=D.uni?.[k];
 m.mats.forEach(async(mt,i)=>{const h=H[i];if(!h)return;const mk=(im,srgb)=>{const t=new T.Texture(im);if(srgb)t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.needsUpdate=true;return t},lv=D.uni?.[k+'#'+i]??(uni&&uni[0]===i?uni[1]:null);try{
  const c=mk(lv?await recol(h.c,lv,d.tex[i]):await img(h.c),1),n=h.n&&mk(await img(h.n)),r2=h.r&&mk(await img(h.r)),head=/head/.test(d.mats[i]);
  for(const q of [mt,mt.userData.soft]){if(!q)continue;q.map=q.emissiveMap=c;q.emissiveIntensity=.12;if(n){q.normalMap=n;q.normalScale.set(head?.75:1,head?.75:1)}if(r2){q.roughnessMap=r2;q.roughness=1}q.needsUpdate=true}}catch(e){}})};
// skin: light bleeds warm across the edge of the shadow
const skin=m=>{m.onBeforeCompile=q=>{bendV(q);q.fragmentShader=q.fragmentShader.replace('#include <lights_fragment_end>','#include <lights_fragment_end>\n{float sk=smoothstep(.05,.2,diffuseColor.r-diffuseColor.b)*smoothstep(.12,.3,diffuseColor.r),l=dot(reflectedLight.directDiffuse,vec3(.4))/max(.05,dot(diffuseColor.rgb,vec3(.4)));reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(.13,.035,.02)*sk*smoothstep(0.,.12,l+.06)*(1.-smoothstep(.25,.9,l));}')};return m};
const prep=k=>{if(made[k])return made[k];const base=k.split(':')[0],d=D[base],uni=D.uni?.[k],mats=d.tex.map((s,i)=>D.uni?.[k+"#"+i]??(uni&&uni[0]===i?uni[1]:s)).map((src,i)=>{const t=new T.TextureLoader().load(src);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;const alpha=/opacity/.test(d.mats[i]);return skin(new T.MeshStandardMaterial({emissive:0xffffff,emissiveMap:t,emissiveIntensity:.2,map:t,roughness:/head/.test(d.mats[i])?.62:.82,metalness:0,envMapIntensity:.55,alphaTest:alpha?.5:0,side:alpha?T.DoubleSide:T.FrontSide}))});
 const geos=d.parts.map(q=>{const g=new T.BufferGeometry();const A=(n,a,s)=>g.setAttribute(n,new T.BufferAttribute(a,s));A('position',Float32Array.from(un(q.p,Int16Array),v=>v/100),3);A('normal',Float32Array.from(un(q.n,Int8Array),v=>v/127),3);A('uv',Float32Array.from(un(q.u,Int16Array),v=>v/8192),2);A('skinIndex',Uint16Array.from(un(q.si,Uint8Array)),4);{const w=Float32Array.from(un(q.sw,Uint8Array));for(let i=0;i<w.length;i+=4){const s=w[i]+w[i+1]+w[i+2]+w[i+3]||1;for(let j=0;j<4;j++)w[i+j]/=s}A('skinWeight',w,4)}g.setIndex(new T.BufferAttribute(un(q.i,Uint16Array),1));return [g,mats[q.m]]});
 // soft ends of the hair: a second, see-through pass over the solid strands
 for(const [g,m] of [...geos])if(m.alphaTest){const s=m.clone();s.onBeforeCompile=m.onBeforeCompile;s.transparent=true;s.alphaTest=.04;s.depthWrite=false;m.userData.soft=s;geos.push([g,s])}
 made[k]={d,geos,mats};if(hdS===2)sharp(k);return made[k]};
const anims={};for(const n of ['walk','idle','sit','talk','angry','listen','sad','nervous','door','cin','cout','excited','talk2','f_walk','f_idle','f_talk','f_angry','f_listen','f_sad','f_nervous'])if(D[n]){const a=D[n];anims[n]={fps:a.fps,n:a.n,speed:a.speed,q:un(a.q,Int16Array),h:un(a.h,Int16Array)}}
const names=D.names,q1=new T.Quaternion(),q2=new T.Quaternion(),va=new T.Vector3(),vb=new T.Vector3(),vc=new T.Vector3(),qa=new T.Quaternion(),qp=new T.Quaternion();
const make=k=>{const fem=/^(copf|woman)/.test(k),clip=n=>fem&&anims['f_'+n]||anims[n],{d,geos}=prep(k),bones=d.bones.map(b=>{const o=new T.Bone();o.name=b.n;o.position.fromArray(b.t);o.quaternion.fromArray(b.q);return o});d.bones.forEach((b,i)=>{if(b.p>=0)bones[b.p].add(bones[i])});
 const g=new T.Group(),body=new T.Group();body.scale.setScalar(.01);g.add(body);body.add(bones[0]);g.updateMatrixWorld(true);const sk=new T.Skeleton(bones);
 for(const [geo,m] of geos){const s=new T.SkinnedMesh(geo,m);s.castShadow=!m.transparent;if(m.transparent)s.renderOrder=3;s.frustumCulled=false;body.add(s);s.updateMatrixWorld(true);s.bind(sk,s.matrixWorld)}
 const by={};for(const b of bones)by[b.name]??=b;const use=names.map(n=>/_(M|L|R)(Jaw|Mouth|Masseter|Caninus|Nose|Upperlip|OuterEyebrow|Cheek|BottomLip|UpperLip|InnerEyebrow|MiddleEyebrow|Eye|EyeBlink|Tongue)/.test(n)?null:by[n]);
 // the body recordings carry another person's face: keep this face as it was modelled, and let it blink and speak
 const fb=['Bip01_MJaw','Bip01_LEyeBlinkTop','Bip01_REyeBlinkTop','Bip01_LEye','Bip01_REye'].map(n=>by[n]),fq=fb.map(b=>b?.quaternion.clone()),zx=new T.Vector3(0,0,1),lx=fb.map(b=>b?.position.x);let ft=rnd()*4,nb=1+rnd()*3,talk=0;
 const face=dt=>{ft+=dt;talk=Math.max(0,talk-dt*3);if(ft>nb+.16)nb=ft+1.600+rnd()*3.200;const k=ft>nb?Math.sin((ft-nb)/.16*Math.PI):0,j=talk*Math.max(0,.5+.5*Math.sin(ft*17)*Math.sin(ft*7.3+1)-.12),s=Math.sin(ft*.7)*.06+Math.sin(ft*1.900)*.03;
  const rot=(i,a)=>{if(fb[i])fb[i].quaternion.copy(fq[i]).multiply(q1.setFromAxisAngle(zx,a))};rot(0,j*FACE.jaw);for(const i of [1,2])if(fb[i])fb[i].position.x=lx[i]-k*FACE.lid;for(const i of [3,4])if(fb[i])fb[i].quaternion.setFromAxisAngle(FACE.eye,s).multiply(fq[i])};
 // turn a bone so its child points along a direction given in the person's own space (x left, y up, z forward)
 const aim=(bn,child,x,y,z,w=1)=>{const b=by[bn],c=by[child];if(!b||!c)return;g.updateMatrixWorld(true);b.getWorldPosition(va);c.getWorldPosition(vb);vb.sub(va).normalize();g.getWorldQuaternion(qp);vc.set(x,y,z).normalize().applyQuaternion(qp);q1.setFromUnitVectors(vb,vc);q2.identity().slerp(q1,w);b.getWorldQuaternion(qa);qa.premultiply(q2);b.parent.getWorldQuaternion(qp);b.quaternion.copy(qp.invert().multiply(qa))};
 // recorded human motion; w blends it over what the body is already doing, once stops at the last frame
 const pose=(name,t,w=1,once=0)=>{const a=clip(name);if(w<=0)return;if(/talk|angry|excited/.test(name)&&w>.25)talk=Math.max(talk,Math.min(1,w*1.2));const f=once?Math.max(0,Math.min(a.n-1.001,t*a.fps)):((t*a.fps)%a.n+a.n)%a.n,i=Math.floor(f),j=(i+1)%a.n,u=f-i,N=names.length;for(let b=0;b<N;b++){const o=use[b];if(!o)continue;const p=(i*N+b)*4,r=(j*N+b)*4;if(!(a.q[p]||a.q[p+1]||a.q[p+2]||a.q[p+3]))continue;q1.set(a.q[p],a.q[p+1],a.q[p+2],a.q[p+3]).normalize();q2.set(a.q[r],a.q[r+1],a.q[r+2],a.q[r+3]).normalize();q1.slerp(q2,u);if(w<1)o.quaternion.slerp(q1,w);else o.quaternion.copy(q1)}
  if(by.Bip01)by.Bip01.position.y=mix(by.Bip01.position.y,mix(a.h[i*2],a.h[j*2],u)/100,w)};
 // ease from the last frame to this one, so that nothing ever snaps
 let prev=null;const smooth=dt=>{if(!g.visible){prev=null;return}const k=1-Math.exp(-13*dt);if(!prev){prev={q:bones.map(o=>o.quaternion.clone()),y:by.Bip01.position.y,r:g.rotation.y};return}
  bones.forEach((o,i)=>{prev.q[i].slerp(o.quaternion,k);o.quaternion.copy(prev.q[i])});prev.y=mix(prev.y,by.Bip01.position.y,k);by.Bip01.position.y=prev.y;let d=g.rotation.y-prev.r;d=Math.atan2(Math.sin(d),Math.cos(d));prev.r+=d*k;g.rotation.y=prev.r;face(dt)};
 const L=(s,w)=>({arm:(x,y,z)=>aim(`Bip01_${s}_UpperArm`,`Bip01_${s}_Forearm`,x,y,z,w),fore:(x,y,z)=>aim(`Bip01_${s}_Forearm`,`Bip01_${s}_Hand`,x,y,z,w)});
 return {g,by,pose,aim,smooth,side:L,speed:clip('walk').speed,fem}};
return {make,anims,hd,FACE}})();

/* ---------- showroom: black hall, soft light panels, polished floor ---------- */
const GAR=(()=>{
const S=new T.Scene();S.background=new T.Color(0);let mir=null,env2=null,on=false,vel=0,a=.72,idle=0;
const gl=(w,h,x,y,z,rx,ry,k,par)=>{const o=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(k,k,k*1.030),side:T.DoubleSide}));o.position.set(x,y,z);o.rotation.set(rx,ry,0);par.add(o);return o};
const lit=(par,e)=>{for(const x of [-3.900,0,3.900])gl(1.100,13,x,5.200,0,Math.PI/2,0,(x?3.400:4.600)*e,par);gl(.12,16,-9.500,2.200,0,0,Math.PI/2,5*e,par);gl(.12,16,9.500,2.200,0,0,Math.PI/2,5*e,par)};
{const e=new T.Scene();e.add(new T.Mesh(new T.BoxGeometry(24,11,24),new T.MeshBasicMaterial({color:0x07080a,side:T.BackSide})));lit(e,1.500);gl(9,2.600,0,2.400,-11.500,0,0,1.300,e);gl(9,2.600,0,2.400,11.500,0,0,1.300,e);gl(2.200,3.600,-11.500,2.200,3,0,Math.PI/2,2.600,e);gl(2.200,3.600,11.500,2.200,-3,0,Math.PI/2,2.600,e);env2=pm.fromScene(e,.012,.1,60).texture}
S.environment=env2;const hall=new T.Group();S.add(hall);lit(hall,.55);
{const w=[];for(let i=0;i<26;i++){const t=i/26*Math.PI*2;w.push([box(3.050,7,.2),i%2?'#17191d':'#1e2126',Math.sin(t)*12.500,3.4,Math.cos(t)*12.500,0,t,0])}const o=new T.Mesh(join(w),mat({vertexColors:true,roughness:.45,envMapIntensity:.7}));hall.add(o);for(let i=0;i<26;i+=2){const t=(i+.5)/26*Math.PI*2;const l=gl(.05,5.600,Math.sin(t)*12.300,3.200,Math.cos(t)*12.300,0,t,1.700,hall);l.material.color.multiplyScalar(i%6?.35:1)}}
const fl=new T.Mesh(new T.CircleGeometry(13,64),mat({color:0x0d0e10,roughness:.46,metalness:0,envMapIntensity:.55}));fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;fl.renderOrder=1;S.add(fl);
{const r=new T.Mesh(new T.RingGeometry(3.350,3.385,96),new T.MeshBasicMaterial({color:new T.Color(2.4,.42,.22)}));r.rotation.x=-Math.PI/2;r.position.y=.004;r.renderOrder=2;S.add(r)}
const k1=new T.SpotLight(0xffffff,120,24,.62,.85,1.800);k1.position.set(3.5,7.500,4);k1.castShadow=true;k1.shadow.mapSize.set(1024,1024);k1.shadow.bias=-.0004;k1.shadow.normalBias=.03;const k2=new T.SpotLight(0xdfe8ff,60,24,.6,.9,1.800);k2.position.set(-5,6.500,-4);S.add(k1,k1.target,k2,k2.target);
const adopt=()=>{if(!on)return;const m=me.m;if(mir)S.remove(mir);mir=null;S.add(m.g);m.g.visible=true;m.g.position.set(0,0,0);m.g.rotation.set(0,0,0);m.b.position.set(0,0,0);m.b.rotation.set(0,0,0);m.hood.visible=false;m.fl.visible=false;for(const o of m.ext)o.visible=true;m.cab.visible=true;m.wh.forEach(([h,w,f])=>{h.position.y=m.k.WR+.012+(h.userData.dy||0);h.position.z=m.k.AX[f?1:0];h.rotation.y=f?.32:0});m.tail.emissiveIntensity=3.200;if(HW.cock.parent===m.b)HW.cock.visible=false;
 for(const o of [...S.children])if(o.userData.car&&o!==m.g)S.remove(o);m.g.userData.car=1};
const enter=()=>{on=true;act=S;R.toneMappingExposure=1;adopt();me.lt=1;lamps()};
const leave=()=>{if(!on)return;on=false;if(mir)S.remove(mir);mir=null;act=scene;scene.add(me.m.g);weather()};
const frame=dt=>{clock+=dt;idle+=dt;vel*=Math.exp(-3*dt);a+=vel*dt+(idle>2.500&&!still?dt*.13:0);const por=W<H,D=por?11.6:8.900,y=1.250;cam.position.set(Math.sin(a)*D,y,Math.cos(a)*D);V2.set(0,por?-1.150:.5,0);if(!por){V2.x-=Math.cos(a)*3.100;V2.z+=Math.sin(a)*3.100}cam.up.set(0,1,0);cam.lookAt(V2);cam.fov=por?50:40;cam.updateProjectionMatrix();SFX.near(dt,[]);sound(dt)};
let px=null;const vw=$('view');vw.addEventListener('pointerdown',e=>{if(on)px=e.clientX});addEventListener('pointermove',e=>{if(px==null||!on)return;const d=e.clientX-px;px=e.clientX;a-=d*.0085;vel=-d*.35;idle=0});for(const n of ['pointerup','pointercancel'])addEventListener(n,()=>px=null);
return {set ang(v){a=v;idle=0;vel=0},S,enter,leave,adopt,frame,get on(){return on}}})();

/* ---------- loop ---------- */
const STEP=1/120;let last=0,bank=0,slow=0,fast=0,paused=false;
const others=()=>{const a=Math.sin(me.h),b=Math.cos(me.h);return cars.slice(1).map(c=>{const x=c.x-me.x,z=c.z-me.z,dz=x*a+z*b,dx=-x*b+z*a,d=Math.hypot(x,z)||1,e=Math.sin(c.h)*c.v-me.vx,f=Math.cos(c.h)*c.v-me.vz;return {src:c,t:c.m.k.ev?3:0,dx,dz,sp:c.v,rv:(e*x+f*z)/d}})};
const frame=dt=>{if(state==='menu'&&GAR.on){GAR.frame(dt);return}if(HW.on){HW.frame(dt);return}clock+=dt;if(!paused&&(state==='race'||state==='count')){bank+=dt;while(bank>=STEP){step(STEP);bank-=STEP}}
 const d=paused?0:dt;cars.forEach(c=>place(c,state==='menu'?1:bank/STEP,d));if(!paused){effects(d);if(overT>0&&(overT-=d)<=0){results();$('done').hidden=false;$('hud').hidden=true}else if(me.fin&&!$('done').hidden&&(frame.r=(frame.r||0)+d)>.5){frame.r=0;results()}}
 look(d);sound(d);SFX.near(d,state==='race'&&!opt.mode?others():[]);if(state!=='menu')hud(d);wind.value=still?0:clock;tWave.offset.set(clock*.006,clock*.004);rainM.uniforms.t.value=clock;rainM.uniforms.o.value.copy(cam.position);rainM.uniforms.w.value.set(me.vx,0,me.vz)};
let run=true;
const loop=t=>{if(!run)return;requestAnimationFrame(loop);const raw=(t-last)/1000;last=t;
 // a frame that is only a hair early or late is shown as a steady one
 let dt=clamp(raw,0,.1);const k=Math.round(dt/gov.ref);if(k>0&&k<4&&Math.abs(dt-k*gov.ref)<.0032)dt=k*gov.ref;frame(dt);A2.now+=dt;if(A2.key&&A2.now-A2.lit>.3)A2.key.intensity=A2.rim.intensity=0;A2.t.value+=dt;A2.wet.value=mix(A2.wet.value,opt.wet?1:0,1-Math.exp(-dt*.6));A2.q.value=opt.q;A2.night=opt.night?1:0;FX.render(act,cam);VIS.inset();gov.tick(raw)};

/* ---------- controls: tilt, thumb slide, buttons, keyboard ---------- */
const key={},pad={};let slideX=0,tiltDeg=null,tilt0=0,tiltSeen=0,whA=0,whOn=false;
const es=()=>opt.steer==='tilt'&&!tiltSeen?'wheel':opt.steer;
const curveIn=x=>Math.sign(x)*Math.abs(x)**1.25;
// degrees of lean needed for full lock: 44 at sensitivity 1, 12 at 10
const tiltTo=(deg)=>{const lock=mix(44,12,(opt.sens-1)/9),d=deg-tilt0,a=Math.max(0,Math.abs(d)-1);return clamp(curveIn(a/lock)*Math.sign(d||1),-1,1)};
// wheel: turn it 160 degrees for full lock at sensitivity 1, 45 at 10
const lockA=()=>mix(160,45,(opt.sens-1)/9);
const wheelLock=()=>lockA()*mix(1.7,1,clamp((Math.hypot(me.v,HW.on?me.lv||0:0)-4)/22,0,1));let whS=0;
const read=()=>{inp.x=0;const L=key.ArrowLeft||key.KeyA||pad.bL,Q=key.ArrowRight||key.KeyD||pad.bR;inp.an=0;inp.s=(Q?1:0)-(L?1:0);
 if(!inp.s&&opt.steer==='slide'&&slideX){inp.s=slideX;inp.an=1}else if(!inp.s&&es()==='wheel'&&whA){const wl=wheelLock();inp.s=clamp(curveIn(whA/wl),-1,1);inp.x=clamp((Math.abs(whA)-wl)/Math.max(60,450-wl),0,1);inp.an=1}else if(!inp.s&&opt.steer==='tilt'&&tiltDeg!=null){inp.s=tiltTo(tiltDeg);inp.an=1}
 inp.g=key.ArrowUp||key.KeyW||pad.bG?1:0;inp.b=key.ArrowDown||key.KeyS||pad.bB?1:0;inp.h=key.Space||pad.bH?1:0;inp.w=key.KeyX||pad.bW?1:0;inp.n=key.ShiftLeft||key.ShiftRight||key.KeyN||pad.bN?1:0};
const knob=()=>{const e=document.querySelector('#slide i'),w=e.parentNode.clientWidth/2-30;e.style.transform='translateX('+(slideX*w).toFixed(1)+'px)'};
const clear=()=>{for(const k in key)key[k]=0;for(const k in pad)pad[k]=0;slideX=0;whA=0;whOn=false;SFX.press(0);knob();document.querySelectorAll('.pad').forEach(e=>e.classList.remove('on'));read()};
addEventListener('keydown',e=>{if(/^(Arrow|Space)/.test(e.code)&&state!=='menu'&&!paused&&$('done').hidden)e.preventDefault();if(!e.repeat){if(e.code==='KeyC')camSw();if(e.code==='KeyL')lightSw();if(e.code==='KeyH'&&state!=='menu')SFX.press(1);if(e.code==='KeyR')resetCar();if(e.code==='Escape'||e.code==='KeyP')pause(!paused);if(state==='menu'&&e.target.type!=='range'){if(e.code==='ArrowLeft')setCar(opt.car-1);if(e.code==='ArrowRight')setCar(opt.car+1)}}key[e.code]=1;read()});
addEventListener('keyup',e=>{key[e.code]=0;if(e.code==='KeyH')SFX.press(0);read()});addEventListener('blur',()=>{clear();pause(true)});document.addEventListener('visibilitychange',()=>{if(document.hidden){clear();pause(true)}});
// thumbs may slide between buttons, and several may be held at once
{const own=new Map(),pads=[...document.querySelectorAll('.pad')],upd=()=>{pads.forEach(p=>{const on=[...own.values()].includes(p.id);if(p.id==='bHn'&&!!pad.bHn!==on)SFX.press(on);pad[p.id]=on;p.classList.toggle('on',on)});read()};let sid=null,sx=0,wid=null,wa0=0;const ang=e=>{const b=$('wheel').getBoundingClientRect();return Math.atan2(e.clientY-b.top-b.height/2,e.clientX-b.left-b.width/2)};
 const find=e=>{const q=document.elementFromPoint(e.clientX,e.clientY);return q&&q.closest('.pad')?.id};
 const drag=e=>{slideX=clamp(curveIn((e.clientX-sx)/mix(150,42,(opt.sens-1)/9)),-1,1);knob();read()};
 addEventListener('pointerdown',e=>{const i=find(e);if(i){e.preventDefault();own.set(e.pointerId,i);if(e.target.hasPointerCapture?.(e.pointerId))e.target.releasePointerCapture(e.pointerId);upd()}else if(wid===null&&es()==='wheel'&&e.target.closest?.('#wheel')){wid=e.pointerId;whOn=true;wa0=ang(e)}else if(sid===null&&e.target.closest?.('#slide')){sid=e.pointerId;sx=e.clientX;drag(e)}});
 addEventListener('pointermove',e=>{if(e.pointerId===wid){const a=ang(e),d=wrapA(a-wa0)*180/Math.PI;wa0=a;const ex=Math.abs(whA)-wheelLock();whA=clamp(whA+(ex>0&&d*whA<0?Math.sign(d)*Math.min(Math.abs(d)*4,Math.abs(d)+ex):d),-450,450);read()}else if(e.pointerId===sid)drag(e);else if(own.has(e.pointerId)){const i=find(e);if(i&&i!==own.get(e.pointerId)){own.set(e.pointerId,i);upd()}}});
 for(const n of ['pointerup','pointercancel'])addEventListener(n,e=>{if(e.pointerId===wid){wid=null;whOn=false}else if(e.pointerId===sid){sid=null;slideX=0;knob();read()}else if(own.delete(e.pointerId))upd()});addEventListener('blur',()=>{own.clear();sid=null;wid=null});addEventListener('contextmenu',e=>e.preventDefault())}
// tilt: how far the screen's right edge dips below its left, in any orientation
const onTilt=e=>{if(e.beta==null||e.gamma==null)return;const r=Math.PI/180,b=e.beta*r,g=e.gamma*r,a=(screen.orientation?.angle??window.orientation??0)*r,ux=-Math.cos(b)*Math.sin(g),uy=Math.sin(b),d=-Math.asin(clamp(ux*Math.cos(a)-uy*Math.sin(a),-1,1))/r;tiltDeg=tiltDeg==null?d:mix(tiltDeg,d,.45);const first=!tiltSeen;tiltSeen=performance.now();if(first){level();marks()}
 if(opt.steer==='tilt'){read();document.querySelectorAll('.live i').forEach(e=>e.style.transform='translateX('+(inp.s*e.parentNode.clientWidth*.46).toFixed(1)+'px)');$('tiltbar').firstChild.style.transform='translateX('+(inp.s*66).toFixed(1)+'px)'}};
let perms=null,toastT=0,listening=false;
if(window.claude?.use)window.claude.use('permissions').then(p=>perms=p).catch(()=>{});
const toast=t=>{$('toast').textContent=t;$('toast').hidden=false;clearTimeout(toastT);toastT=setTimeout(()=>$('toast').hidden=true,3800)};
const level=()=>{tilt0=tiltDeg==null?0:clamp(tiltDeg,-20,20)};
const within=(p,ms)=>Promise.race([p,new Promise(r=>setTimeout(r,ms))]);let asking=false;
const tiltOn=async()=>{if(asking)return false;asking=true;try{return await tiltAsk()}finally{asking=false}};
const tiltAsk=async()=>{if(performance.now()-tiltSeen<800&&tiltSeen)return true;
 try{for(const E of [window.DeviceOrientationEvent,window.DeviceMotionEvent])if(E?.requestPermission)await within(E.requestPermission(),15000)}catch(e){}
 try{if(perms&&(perms.state?await within(perms.state('motion'),2000):'')!=='unavailable')await within(perms.request(['motion']),15000)}catch(e){}
 if(!listening){listening=true;addEventListener('deviceorientation',onTilt)}
 await new Promise(r=>setTimeout(r,1100));if(tiltSeen&&performance.now()-tiltSeen<1100){level();return true}
 if(opt.steer==='tilt'){opt.steer='wheel';save();marks();toast('Tilt steering is blocked in this app, so the wheel is on. Open in Chrome or Safari to tilt.')}return false};
const camSw=()=>{if(state==='menu')return;const nm=['Cockpit','Chase','Bonnet','Helicopter'];if(HW.on){opt.hcam=(opt.hcam+1)%4;say(nm[opt.hcam],.9)}else{opt.cam=(opt.cam+1)%4;say(['Chase','Bonnet','Cockpit','Helicopter'][opt.cam],.9)}save()};
const pause=p=>{if(state==='menu'||me.fin||AR.on&&AR.run().over||HW.on&&HW.run().dead||p===paused)return;paused=p;clear();$('pause').hidden=!p;$('hud').style.visibility=p?'hidden':'';SFX.press(0);if(A)p?A.suspend():A.resume();if(p)DMG.report($('rep2'),hitList());if(p)$('resume').focus({preventScroll:true})};
const show=(...a)=>{$('credit').hidden=!a.includes('garage')||!KIT[opt.car].real&&KIT[opt.car].pc==null;for(const i of ['menu','pause','done','garage'])$(i).hidden=!a.includes(i)};
const begin=()=>{$('prof').hidden=$('profBg').hidden=true;GAR.leave();gov.rest=1.5;audio();document.activeElement?.blur?.();paused=false;LAPS=opt.mode?1e9:opt.laps;state='count';$('hud').style.visibility='';show();SFX.hush([...cars,...HW.fleet()]);if(opt.mode>1&&opt.mode<4){AR.stop();$('hud').hidden=false;$('pads').hidden=false;$('lights').hidden=true;grid();me.lt=opt.night||opt.loc==='city'?1:0;state='hw';msgT=0;clear();HW.start();if(opt.steer==='tilt')tiltOn().then(ok=>ok&&level());return}if(HW.on)HW.stop();$('hud').hidden=false;$('pads').hidden=false;$('lights').hidden=false;grid();DMG.reset();if(opt.mode===4)AR.start();else AR.stop();me.lt=opt.night?1:0;lamps();bank=0;step.n=-1;state='count';msgT=0;camH=me.h;camV=0;clear();driveLine.visible=!!opt.line;if(opt.steer==='tilt')tiltOn().then(ok=>ok&&level())};
const menu=()=>{SFX.hush([...cars,...HW.fleet()]);SFX.siren(null);AR.stop();if(HW.on)HW.stop();me.lt=0;lamps();coin();state='menu';paused=false;$('hud').hidden=true;show('menu','garage');grid();DMG.reset();bank=0;driveLine.visible=false;if(A)A.resume();best();GAR.enter()};
const best=()=>{const b=opt.best[opt.wet?'wet':'dry'];$('best').textContent=opt.mode===4?'Arena record: '+(opt.best.ar?opt.best.ar.toLocaleString('en'):'none yet'):opt.mode===3?'Longest chase: '+(opt.best.po?fmt(opt.best.po):'none yet'):opt.mode===2?'High score: '+(opt.best.hw?opt.best.hw.toLocaleString('en'):'none yet'):'Your best lap in the '+(opt.wet?'rain':'dry')+': '+(b?fmt(b):'none yet')};
const STAT=['Top speed','Acceleration','Grip','Nitro','Wheelies'];$('cs').innerHTML=STAT.map(t=>`<div>${t}<div><i></i></div></div>`).join('');
const card=()=>{const k=KIT[opt.car];$('cn').textContent=k.n;$('cc').textContent=k.c+'  '+(opt.car+1)+'/'+KIT.length;$('cd').textContent=k.t;$('credit').textContent=credit(k);$('credit').hidden=!k.real&&k.pc==null||state!=='menu';touchWheel(k);[...$('cs').querySelectorAll('i')].forEach((e,i)=>e.style.width=k.st[i]+'%');coin()};
const PR=[200,450,900,1600,2600],UPN=['Engine','Brakes','Handling'],lev=()=>opt.up[opt.car]||(opt.up[opt.car]=[0,0,0]);
const coin=()=>{const l=lev();$('coins').textContent=opt.coins.toLocaleString('en');$('ups').querySelectorAll('button').forEach((b,i)=>{const n=l[i];b.children[1].textContent=n<5?PR[n]:'Max';b.children[2].firstChild.style.width=n*20+'%';b.disabled=n>4||opt.coins<PR[n]});me.k={...me.m.k,P:me.m.k.P*(1+.055*l[0]),mu:me.m.k.mu*(1+.022*l[2]),br:1+.08*l[1]}};
$('ups').innerHTML=UPN.map(n=>`<button><b>${n}</b><span></span><div><i></i></div></button>`).join('');$('ups').querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{const l=lev(),c=PR[l[i]];if(l[i]>4||opt.coins<c)return;opt.coins-=c;l[i]++;save();coin()});
const stickOn=(m=me.m,n=+opt.stk||0,co)=>{const u=m.paint.userData.stk,c=m.paint.color,l=.3*c.r+.6*c.g+.1*c.b;u.stk.value=stickers(n);u.sOn.value=n?1:0;u.sA.value.set(co||(l>.35?'#14171a':'#f3f3ee'));u.sB.value.set(c.r>.5&&c.g<.35?'#f2c230':'#ff6a13')};const setCar=n=>{SFX.press(0);opt.car=((n%KIT.length)+KIT.length)%KIT.length;save();const old=me.m;if(HW.cock.parent===old.b)old.b.remove(HW.cock);old.g.removeFromParent();DMG.mend(old.ext);old.paint?.dispose?.();me.dm=null;me.m=makeCar(opt.car,COLS[opt.col],7,!opt.q);stickOn();if(!GAR.on)(HW.on?HW.S:AR.on?AR.S:scene).add(me.m.g);card();GAR.adopt()};
$('prev').onclick=()=>setCar(opt.car-1);$('next').onclick=()=>setCar(opt.car+1);
$('fs').hidden=!document.fullscreenEnabled;$('fs').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else{await document.documentElement.requestFullscreen();await screen.orientation?.lock?.('landscape')}}catch(e){}};
$('start').onclick=()=>{if(touch){if(opt.fsc&&document.fullscreenEnabled&&!document.fullscreenElement)document.documentElement.requestFullscreen({navigationUI:'hide'}).then(()=>screen.orientation?.lock?.('landscape')).catch(()=>{});try{navigator.wakeLock?.request('screen').catch(()=>{})}catch(e){}if(W<H)setTimeout(()=>{if(innerWidth<innerHeight)toast('Turn your phone sideways for the full view')},900)}begin()};
let dl=null;if(window.claude?.use)window.claude.use('downloads').then(d=>dl=d).catch(()=>{});
document.querySelectorAll('[data-photo]').forEach(b=>b.onclick=async()=>{const t=b.textContent;b.disabled=true;b.textContent='Rendering';await new Promise(r=>setTimeout(r,40));try{const p=await FX.photo(+b.dataset.photo),fn='marine-circuit-'+p.w+'x'+p.h+'.jpg';if(dl)await dl.save({filename:fn,data:p.blob});else{const a=document.createElement('a');a.href=URL.createObjectURL(p.blob);a.download=fn;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),20000)}toast('Photo ready: '+p.w+' \u00d7 '+p.h)}catch(e){toast(/memory|size|alloc/i.test(String(e))?'This device has too little memory for that size. Try 4K.':'The photo was not saved')}b.disabled=false;b.textContent=t;FX.fit();FX.render(act,cam)});$('resume').onclick=()=>{pause(false);if(opt.steer==='tilt')level()};$('bPause').onclick=()=>pause(true);$('bCam').onclick=camSw;$('bReset').onclick=resetCar;$('bLt').onclick=lightSw;
document.querySelectorAll('[data-act]').forEach(b=>b.onclick=()=>b.dataset.act==='menu'?menu():begin());
for(const i of ['p-ctl','p-ctl2'])$(i).append($('ctl').content.cloneNode(true));for(const i of ['p-dsp','p-ctl2'])$(i).append($('dsp').content.cloneNode(true));if(touch)document.querySelectorAll('[data-pc]').forEach(e=>e.remove());
const tab=t=>{document.querySelectorAll('.tabs button').forEach(b=>b.setAttribute('aria-selected',b.dataset.t===t));for(const i of ['car','race','ctl','dsp'])$('p-'+i).hidden=i!==t;$('menu').scrollTop=0};
document.querySelectorAll('.tabs button').forEach(b=>b.onclick=()=>tab(b.dataset.t));tab('car');
document.querySelector('.sw').innerHTML=COLS.map((c,i)=>`<button data-v="${i}" style="background:${c}" aria-label="${CNAME[i]}"></button>`).join('');
const NOTE={wheel:'Put your thumb on the wheel and turn it. Let go and it centres itself.',tilt:'Lean the phone left and right like a wheel. The angle you hold at the start is straight ahead.',slide:'Put your thumb on the left of the screen and slide it.',btn:'Hold the arrows. Keyboard: arrows or WASD, Space drift, Shift nitro, X wheelie, H horn, L lights, C camera, R reset.'};
const marks=()=>{document.querySelectorAll('[data-k]').forEach(s=>[...s.children].forEach(b=>b.setAttribute('aria-pressed',opt[s.dataset.k]==b.dataset.v)));document.querySelectorAll('.sens').forEach(l=>{l.children[0].value=opt.sens;l.children[1].textContent=opt.sens});document.querySelectorAll('.note').forEach(e=>e.textContent=NOTE[opt.steer]);document.body.dataset.steer=es();document.body.dataset.auto=opt.auto;document.querySelectorAll('[data-m]').forEach(e=>e.hidden=!e.dataset.m.includes(opt.mode));best()};
document.querySelectorAll('.sens input').forEach(e=>e.oninput=()=>{opt.sens=+e.value;save();marks()});
const APPLY={lang:()=>{I18N.set(opt.lang);pchip()},country:()=>{pchip();newPlate();HW.plates?.()},driver:()=>{pchip();pval()},mode:()=>{$('start').textContent=opt.mode?'Drive':'Start race'},wet:()=>{weather();best()},night:()=>weather(),horn:()=>{if(A){SFX.press(1);setTimeout(()=>SFX.press(0),550)}else{audio();setTimeout(()=>{SFX.press(1);setTimeout(()=>SFX.press(0),550)},60)}},col:()=>{me.m.paint.color.set(COLS[opt.col]);stickOn()},stk:()=>stickOn(),snd:()=>{if(A)S.m.gain.value=opt.snd?.5:0},line:()=>driveLine.visible=!!opt.line&&state!=='menu',q:()=>{gov.down=gov.low=0;quality();if(REAL&&KIT[opt.car].real||KIT[opt.car].pc!=null)setCar(opt.car)},res:()=>quality(),amo:()=>FX.space(),meter:()=>{$('fps').hidden=!opt.meter},pad:()=>{document.body.dataset.pad=opt.pad},steer:()=>{if(opt.steer==='tilt')tiltOn()}};
document.querySelectorAll('[data-k]').forEach(s=>s.onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=s.dataset.k;opt[k]=isNaN(b.dataset.v)?b.dataset.v:+b.dataset.v;save();marks();APPLY[k]?.()});
stickOn();cars.forEach((c,i)=>{if(i)stickOn(c.m,[0,4,1,2,3,5][i])});
/* ---------- player profile ---------- */
const LNAME={en:'English',hi:'हिन्दी',bn:'বাংলা'},CNAME2={in:'India',bd:'Bangladesh',us:'USA',uk:'UK',ae:'UAE'};
const pchip=()=>{const n=(opt.pname||'').trim(),g=+opt.driver;$('pcN').textContent=n||I18N.tr('Driver');$('pcI').textContent=(n||'D').slice(0,1).toUpperCase();$('pcI').dataset.g=g;
 $('pcC').textContent=CNAME2[opt.country]||'India';$('pcG').textContent=g===2?'Female':g===1?'Male':'Mix';$('pcL').textContent=LNAME[opt.lang]||'English';$('pcL').lang=opt.lang};
const pval=()=>{const ok=opt.driver===1||opt.driver===2;$('pSave').disabled=!ok;$('pNeed').hidden=ok};
const openProf=()=>{$('pName').value=opt.pname||'';$('pClose').hidden=!opt.pdone;$('pSave').textContent=opt.pdone?'Save':"Let's drive";$('prof').hidden=$('profBg').hidden=false;marks();pval();setTimeout(()=>$(opt.pdone?'pClose':'pName')?.focus({preventScroll:true}),60)};
const closeProf=()=>{$('prof').hidden=$('profBg').hidden=true;pchip()};
$('pName').addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter')e.target.blur()});$('pName').addEventListener('keyup',e=>e.stopPropagation());
$('pName').oninput=e=>{opt.pname=e.target.value.replace(/[<>"]/g,'').slice(0,16);save();pchip()};
$('pSave').onclick=()=>{if($('pSave').disabled)return;opt.pname=$('pName').value.replace(/[<>"]/g,'').trim().slice(0,16);opt.pdone=1;save();closeProf()};
$('pClose').onclick=()=>{if(opt.pdone)closeProf()};$('profBg').onclick=()=>{if(opt.pdone)closeProf()};
$('pchip').onclick=openProf;document.addEventListener('click',e=>{if(e.target.closest?.('.pedit'))openProf()});
I18N.set(opt.lang);pchip();if(!opt.pdone)openProf();
card();
{const cx=430,cy=150,A=[];let d='';for(let i=0;i<17;i++){const a=i*.37+rnd()*.2;let x=cx,y=cy;A.push([]);d+=`M${x} ${y}`;for(let k=1;k<8;k++){x=cx+Math.cos(a+(rnd()-.5)*.16)*k*k*9;y=cy+Math.sin(a+(rnd()-.5)*.16)*k*k*6.5;A[i].push([x,y]);d+=`L${x|0} ${y|0}`}}for(let k=1;k<5;k++)for(let i=0;i<17;i++)if(rnd()<.7){const p=A[i][k],q=A[(i+1)%17][k];d+=`M${p[0]|0} ${p[1]|0}L${q[0]|0} ${q[1]|0}`}$('crk').setAttribute('d',d)}
quality();weather();marks();APPLY.meter();APPLY.pad();menu();
frame(.016);FX.space();FX.render(act,cam);
$('start').disabled=false;$('start').textContent=opt.mode?'Drive':'Start race';
window.game={garA:v=>{GAR.ang=v},vehicle,PPL,cam,mats:HW.mats,get A(){return A},get S(){return S},SFX,AR,lightSw,DMG,KIT,tiltTo,setCar,get steer(){return inp.s},LEN,N,K,VP,LD,P,cars,me,inp,opt,step,frame,begin,menu,weather,grid,R,get state(){return state},get raceT(){return raceT},auto(v){autoTest=v},stop(){run=false},HW,FX,GAR,gov,VIS,draw(){FX.render(act,cam);VIS.inset()},go(s){for(let i=0;i<s*120;i++){if(i%2==0)frame(1/60)}}};
requestAnimationFrame(t=>{last=t;loop(t)});
};
// let the menu paint first, and wait briefly for the lettering used on the signs
const lib=u=>new Promise((ok,no)=>{const e=document.createElement('script');e.src=u;e.onload=ok;e.onerror=no;document.head.append(e);setTimeout(no,20000)});
const extra=(k,u)=>window[k]?Promise.resolve():lib(u).catch(()=>{});
const getTex=async()=>{await extra('TREED','trees.js');try{await window.TREER}catch(e){}await extra('TEXD','textures.js');if(!window.TEXD)return;const o={};await Promise.all(Object.entries(TEXD).map(async([k,u])=>{const i=new Image();i.src=u;try{await i.decode();o[k]=i}catch(e){}}));if(o.road&&o.roadn&&o.grass)window.TEXI=o;window.TEXD=1};
const getSnd=()=>window.SND?Promise.resolve():lib('sounds.js').catch(()=>{});
const getLib=async()=>{if(window.THREE){T=window.THREE;return}for(const u of ['three.min.js','https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js','https://unpkg.com/three@0.160.0/build/three.min.js','https://cdn.jsdelivr.net/npm/three@0.159.0/build/three.min.js'])try{await lib(u);if(window.THREE){T=window.THREE;return}}catch(e){}};
const fail=t=>{$('start').disabled=false;$('start').textContent=t+' Tap to retry';$('start').onclick=()=>location.reload()};
$('start').textContent='Downloading…';
Promise.all([getLib(),getSnd(),getTex(),extra('CARM','car-model.js'),extra('PEOPLE','people.js'),extra('PCAR','player-cars.js'),extra('VEH','vehicles.js'),extra('SFXR','real-sounds.js')]).then(()=>Promise.race([document.fonts.load('italic 800 40px Saira'),new Promise(r=>setTimeout(r,1800))]).catch(()=>{})).then(()=>{$('start').textContent='Building the road…';setTimeout(()=>{try{boot()}catch(e){console.error(e);fail('Could not start: '+String(e.message||e).slice(0,60)+'.')}},60)});
}