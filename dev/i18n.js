/* ---------- languages: English, Hindi, Bengali ----------
   Every text the game puts on screen is written in English; this layer rewrites it
   into the chosen language as it appears, so nothing in the game logic changes. */
const I18N=(()=>{
const E={
"Clear screen":["साफ़ स्क्रीन", "পরিষ্কার স্ক্রিন"],"Clear screen hides all writing while you drive. Or switch off only what you do not want:":["साफ़ स्क्रीन गाड़ी चलाते समय सारी लिखावट छिपा देती है। या जो नहीं चाहिए सिर्फ़ वही बंद करें:", "পরিষ্কার স্ক্রিন চালানোর সময় সব লেখা লুকিয়ে দেয়। অথবা যেটা চান না শুধু সেটা বন্ধ করুন:"],"Score and coins":["स्कोर और सिक्के", "স্কোর ও কয়েন"],"Navigation card":["नेविगेशन कार्ड", "নেভিগেশন কার্ড"],"Messages":["संदेश", "বার্তা"],"Small map":["छोटा नक्शा", "ছোট ম্যাপ"],"Light, gear and music buttons":["लाइट, गियर और संगीत बटन", "লাইট, গিয়ার ও গানের বোতাম"],"Names on buttons":["बटनों के नाम", "বোতামের নাম"],"Clear screen button":["साफ़ स्क्रीन बटन", "পরিষ্কার স্ক্রিনের বোতাম"],
"Bend left":["बाएँ मोड़", "বাঁয়ে বাঁক"],"Bend right":["दाएँ मोड़", "ডানে বাঁক"],"Go straight":["सीधे चलें", "সোজা যান"],"Arriving soon":["पहुँचने वाले हैं", "পৌঁছে যাচ্ছেন"],"Auto":["ऑटो", "অটো"],"Automatic gears":["ऑटोमैटिक गियर", "অটোমেটিক গিয়ার"],"Manual gears":["मैनुअल गियर", "ম্যানুয়াল গিয়ার"],"Mid-engine supercar":["मिड-इंजन सुपरकार", "মিড-ইঞ্জিন সুপারকার"],"Navigation":["नेविगेशन", "নেভিগেশন"],"Gearbox button":["गियरबॉक्स बटन", "গিয়ারবক্স বোতাম"],"Music button":["संगीत बटन", "গানের বোতাম"],
"Fire Mountain":["ज्वालामुखी", "আগুনের পাহাড়"],
"Light":["लाइट", "লাইট"],"Under lights button":["नीचे की लाइट का बटन", "নিচের আলোর বোতাম"],"Hyperbike 1100 cc":["हाइपरबाइक 1100 cc", "হাইপারবাইক ১১০০ সিসি"],
'Slide':['स्लाइड','স্লাইড'],'Damage':['नुकसान','ক্ষতি'],'Police stars':['पुलिस स्टार','পুলিশ স্টার'],
'Maps':['मैप','ম্যাপ'],
/*E3*/"Cars":["कारें", "গাড়ি"],"Everyday":["रोज़मर्रा", "রোজকার"],"Heavy":["भारी", "ভারী"],"Hand brake":["हैंड ब्रेक", "হ্যান্ড ব্রেক"],"Vehicle type":["वाहन का प्रकार", "গাড়ির ধরন"],"City bus":["सिटी बस", "সিটি বাস"],"Decorated truck":["सजा हुआ ट्रक", "সাজানো ট্রাক"],"Family SUV":["फ़ैमिली SUV", "ফ্যামিলি SUV"],"City sedan":["सिटी सेडान", "সিটি সেডান"],"Small electric car":["छोटी इलेक्ट्रिक कार", "ছোট ইলেকট্রিক গাড়ি"],"Three wheels, a handlebar and a very small engine. Slips through any gap.":["तीन पहिए, हैंडल और छोटा सा इंजन। हर संकरी जगह से निकल जाता है।", "তিন চাকা, হ্যান্ডেল আর ছোট্ট ইঞ্জিন। যেকোনো ফাঁক গলে বেরিয়ে যায়।"],"Eleven tonnes of diesel. Slow to start and slow to stop, but traffic bounces off.":["ग्यारह टन की डीज़ल बस। देर से चलती और देर से रुकती है, पर टक्कर में दूसरे ही हटते हैं।", "এগারো টনের ডিজেল বাস। চলতে আর থামতে সময় লাগে, তবে ধাক্কায় অন্যরাই ছিটকে যায়।"],"A painted highway truck with a big wheel, big horns and a lot of weight.":["रंग-बिरंगा हाईवे ट्रक: बड़ा स्टीयरिंग, बड़े हॉर्न और भारी वज़न।", "রঙিন হাইওয়ে ট্রাক: বড় স্টিয়ারিং, বড় হর্ন আর অনেক ওজন।"],"High seat, strong diesel and four driven wheels. Leans in fast bends.":["ऊँची सीट, दमदार डीज़ल और चारों पहियों की ताकत। तेज़ मोड़ पर झुकती है।", "উঁচু সিট, শক্তিশালী ডিজেল আর চার চাকার টান। দ্রুত বাঁকে হেলে পড়ে।"],"The sensible family four-door. Light, honest and easy to drive.":["परिवार के लिए चार दरवाज़ों वाली सीधी-सादी कार। हल्की और चलाने में आसान।", "পরিবারের জন্য চার দরজার সহজ গাড়ি। হালকা আর চালানো সোজা।"],"Small, nippy and cheap to run. Best in tight traffic.":["छोटी, फुर्तीली और किफ़ायती। भीड़ भरे ट्रैफ़िक में सबसे अच्छी।", "ছোট, চটপটে আর সাশ্রয়ী। ভিড়ের রাস্তায় সবচেয়ে ভালো।"],"Quiet, smooth and quick away from the lights. One gear.":["शांत, नरम और सिग्नल से तेज़ निकलने वाली। एक ही गियर।", "নিঃশব্দ, মসৃণ আর সিগন্যাল থেকে দ্রুত ছোটে। একটাই গিয়ার।"],
'Egypt':['मिस्र','মিশর'],'Japan':['जापान','জাপান'],'France':['फ़्रांस','ফ্রান্স'],'Bikes':['बाइक','বাইক'],'Sport motorcycle':['स्पोर्ट मोटरसाइकिल','স্পোর্ট মোটরসাইকেল'],
/*E2*/'Dubai':['दुबई','দুবাই'],'London':['लंदन','লন্ডন'],'New York':['न्यूयॉर्क','নিউ ইয়র্ক'],
/*E1*/'Mumbai':['मुंबई','মুম্বাই'],'Dhaka':['ढाका','ঢাকা'],'Dubai':['दुबई','দুবাই'],'London':['लंदन','লন্ডন'],'New York':['न्यूयॉर्क','নিউ ইয়র্ক'],'Sky':['आसमान','আকাশ'],'Normal':['सामान्य','সাধারণ'],'Sunset':['सूर्यास्त','সূর্যাস্ত'],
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
