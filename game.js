{
/* ---------- languages: English, Hindi, Bengali ----------
   Every text the game puts on screen is written in English; this layer rewrites it
   into the chosen language as it appears, so nothing in the game logic changes. */
const I18N=(()=>{
const E={
"Corner lights under the car":["गाड़ी के नीचे कोने की लाइटें", "গাড়ির নিচে চার কোনার আলো"],"Car stereo":["कार स्टीरियो", "গাড়ির স্টেরিও"],"Add songs from this phone":["इस फ़ोन से गाने जोड़ें", "এই ফোন থেকে গান যোগ করো"],"Remove my songs":["मेरे गाने हटाएँ", "আমার গান সরাও"],"Volume":["आवाज़", "ভলিউম"],"Off":["बंद", "বন্ধ"],"Warm":["गरम", "উষ্ণ"],
"Workshop":["वर्कशॉप", "ওয়ার্কশপ"],"Parts":["पार्ट्स", "পার্টস"],"Wheels":["पहिए", "চাকা"],"Paint":["रंग", "রং"],"Extras":["अतिरिक्त", "বাড়তি"],"Name":["नाम", "নাম"],"Workshop: parts, wheels, colours, your name":["वर्कशॉप: पार्ट्स, पहिए, रंग, आपका नाम", "ওয়ার্কশপ: পার্টস, চাকা, রং, তোমার নাম"],"More parts":["और पार्ट्स", "আরও পার্টস"],"Wheel design":["पहिए का डिज़ाइन", "চাকার ডিজাইন"],"Rim colour":["रिम का रंग", "রিমের রং"],"Brake caliper colour":["ब्रेक कैलिपर का रंग", "ব্রেক ক্যালিপারের রং"],"Body":["बॉडी", "বডি"],"Finish":["फ़िनिश", "ফিনিশ"],"Bonnet":["बोनट", "বনেট"],"Roof":["छत", "ছাদ"],"Bumpers and skirts":["बंपर और निचला हिस्सा", "বাম্পার ও নিচের অংশ"],"Unlock separate colour":["अलग रंग खोलें", "আলাদা রং খোলো"],"Window tint":["शीशे का रंग", "কাচের রং"],"Spoiler":["स्पॉइलर", "স্পয়লার"],"Spoiler colour":["स्पॉइलर का रंग", "স্পয়লারের রং"],"Neon under the car":["गाड़ी के नीचे नियॉन", "গাড়ির নিচে নিয়ন"],"Your name on the back of the car":["गाड़ी के पीछे आपका नाम", "গাড়ির পিছনে তোমার নাম"],"Put it on the car":["गाड़ी पर लगाएँ", "গাড়িতে লাগাও"],"Remove":["हटाएँ", "সরাও"],"Letter colour":["अक्षर का रंग", "অক্ষরের রং"],
'Police car wrecked!':['पुलिस की गाड़ी टूट गई!','পুলিশের গাড়ি ভেঙে গেছে!'],'Another unit is coming':['दूसरी पुलिस गाड़ी आ रही है','আরেকটা পুলিশের গাড়ি আসছে'],'You got away, +150 coins':['आप बच निकले, +150 सिक्के','আপনি পালিয়ে গেছেন, +150 কয়েন'],
"The fastest machine in the garage. Nine gears and a top speed of 1000 km/h.":["गैरेज की सबसे तेज़ मशीन। नौ गियर और 1000 किमी/घंटा की रफ़्तार।", "গ্যারেজের সবচেয়ে দ্রুত গাড়ি। নয়টা গিয়ার আর সর্বোচ্চ গতি ১০০০ কিমি/ঘণ্টা।"],
"A motorcycle has no screen. Choose a car":["मोटरसाइकिल में स्क्रीन नहीं होती। गाड़ी चुनें", "মোটরসাইকেলে স্ক্রিন নেই। একটা গাড়ি বাছো"],
"City population":["शहर की आबादी", "শহরের জনসংখ্যা"],"Capital":["राजधानी", "রাজধানী"],"Country population":["देश की आबादी", "দেশের জনসংখ্যা"],"Continent":["महाद्वीप", "মহাদেশ"],"Cities on the map":["नक्शे पर शहर", "ম্যাপে শহর"],"Visited":["घूमा", "ঘোরা হয়েছে"],"Not yet":["अभी नहीं", "এখনো না"],"Welcome to":["स्वागत है:", "স্বাগতম:"],"Open sea":["खुला समुद्र", "খোলা সমুদ্র"],"Countries":["देश", "দেশ"],"Asia":["एशिया", "এশিয়া"],"Africa":["अफ़्रीका", "আফ্রিকা"],"Europe":["यूरोप", "ইউরোপ"],"North America":["उत्तर अमेरिका", "উত্তর আমেরিকা"],"South America":["दक्षिण अमेरिका", "দক্ষিণ আমেরিকা"],"Oceania":["ओशिआनिया", "ওশেনিয়া"],"Jungle Earth":["जंगल पृथ्वी","জঙ্গল পৃথিবী"],"Go there":["वहाँ चलें","ওখানে যান"],"Search a country or city":["देश या शहर खोजें","দেশ বা শহর খুঁজুন"],"Place not found":["जगह नहीं मिली","জায়গাটা পাওয়া যায়নি"],"The whole Earth: forests, cities and every country":["पूरी पृथ्वी: जंगल, शहर और हर देश","পুরো পৃথিবী: জঙ্গল, শহর আর সব দেশ"],"Jungle":["जंगल","জঙ্গল"],"Hill tops":["पहाड़ की चोटियाँ","পাহাড়ের চূড়া"],"Saved: the game now works without internet":["सेव हो गया: अब गेम बिना इंटरनेट चलेगा","সেভ হয়েছে: গেম এখন ইন্টারনেট ছাড়াই চলবে"],"Video":["वीडियो", "ভিডিও"],"Touch the rear-view mirror to adjust it":["पीछे देखने का शीशा ठीक करने के लिए उसे छुएँ", "পেছনের আয়না ঠিক করতে ওটায় ছোঁয়া দিন"],"Stop the car and tap the video twice for its YouTube buttons":["YouTube के बटन के लिए गाड़ी रोककर वीडियो पर दो बार छुएँ","YouTube-এর বোতামের জন্য গাড়ি থামিয়ে ভিডিওতে দুবার ছোঁয়ান"],"YouTube link":["YouTube लिंक", "YouTube লিঙ্ক"],"Play":["चलाएँ", "চালাও"],"Video from this phone":["इस फ़ोन का वीडियो", "এই ফোনের ভিডিও"],"Choose a video":["वीडियो चुनें", "ভিডিও বাছো"],"Car screen":["गाड़ी की स्क्रीन", "গাড়ির স্ক্রিন"],"Stop":["बंद करें", "বন্ধ করো"],"This video cannot be played here":["यह वीडियो यहाँ नहीं चल सकता", "এই ভিডিও এখানে চলবে না"],"Playing on the car screen":["गाड़ी की स्क्रीन पर चल रहा है", "গাড়ির স্ক্রিনে চলছে"],"This is not a YouTube link":["यह YouTube लिंक नहीं है", "এটা YouTube লিঙ্ক নয়"],"YouTube is blocked in this preview. Open the game from its own web address.":["इस प्रीव्यू में YouTube बंद है। गेम को उसके अपने वेब पते से खोलें।", "এই প্রিভিউতে YouTube বন্ধ। গেমটা তার নিজের ওয়েব ঠিকানা থেকে খোলো।"],"Loading":["लोड हो रहा है", "লোড হচ্ছে"],"No connection. Tap to try again":["इंटरनेट नहीं है। फिर दबाएँ", "ইন্টারনেট নেই। আবার চাপো"],
"Road":["सड़क", "রাস্তা"],"Speed breakers and jumps":["स्पीड ब्रेकर और उछाल", "স্পিড ব্রেকার আর লাফ"],"Wind":["हवा", "বাতাস"],"Calm":["शांत", "শান্ত"],"Strong":["तेज़", "জোরে"],
"On-screen buttons":["स्क्रीन के बटन", "স্ক্রিনের বোতাম"],"Under-car light":["गाड़ी के नीचे की लाइट", "গাড়ির নিচের আলো"],"Back on the road":["सड़क पर वापस", "রাস্তায় ফেরা"],"Wheelie":["व्हीली", "হুইলি"],"Drift":["ड्रिफ्ट", "ড্রিফট"],"Gearbox":["गियरबॉक्स", "গিয়ারবক্স"],
"Settings":["सेटिंग्स", "সেটিংস"],"About":["जानकारी", "পরিচিতি"],"Assists":["ड्राइविंग मदद", "চালাতে সাহায্য"],"Camera":["कैमरा", "ক্যামেরা"],"Lights":["लाइट", "আলো"],"Music":["संगीत", "গান"],"Picture":["तस्वीर", "ছবি"],"Version":["संस्करण", "সংস্করণ"],"Default":["डिफ़ॉल्ट", "ডিফল্ট"],"Stay in lane":["लेन में रखें", "লেনে রাখো"],"Automatic braking":["अपने आप ब्रेक", "নিজে থেকে ব্রেক"],"Position and size":["जगह और आकार", "জায়গা আর মাপ"],"Layout":["लेआउट", "লেআউট"],"Reset layout":["लेआउट रीसेट", "লেআউট রিসেট"],"Visibility":["कितना दिखे", "কতটা দেখা যাবে"],"View":["दृश्य", "ভিউ"],"Cockpit":["अंदर से", "ভেতর থেকে"],"Chase":["पीछे से", "পেছন থেকে"],"Helicopter":["हेलिकॉप्टर", "হেলিকপ্টার"],"Near":["पास", "কাছে"],"Far":["दूर", "দূরে"],"Field of view":["देखने का कोण", "দেখার কোণ"],"Camera shake":["कैमरा कंपन", "ক্যামেরার কাঁপুনি"],"Low":["कम", "কম"],"Full":["पूरा", "পুরো"],"Dead zone":["डेड ज़ोन", "ডেড জোন"],"Tilt direction":["झुकाव की दिशा", "হেলানোর দিক"],"Reversed":["उल्टा", "উল্টো"],"Straight ahead":["सीधी स्थिति", "সোজা অবস্থান"],"Set now":["अभी सेट करें", "এখন ঠিক করো"],"Vibration":["कंपन", "ভাইব্রেশন"],"Damage to your car":["आपकी गाड़ी को नुकसान", "তোমার গাড়ির ক্ষতি"],"Half":["आधा", "অর্ধেক"],"Speed unit":["गति की इकाई", "গতির একক"],"Damage picture":["नुकसान की तस्वीर", "ক্ষতির ছবি"],"Limit":["सीमा", "সীমা"],"Quality":["गुणवत्ता", "মান"],"Shadows":["छाया", "ছায়া"],"Motion blur":["मोशन ब्लर", "মোশন ব্লার"],"Light glow":["रोशनी की चमक", "আলোর আভা"],"Horn sound":["हॉर्न की आवाज़", "হর্নের শব্দ"],"Horn and siren volume":["हॉर्न और सायरन की आवाज़", "হর্ন আর সাইরেনের ভলিউম"],"Game language":["गेम की भाषा", "গেমের ভাষা"],"Brightness":["चमक", "উজ্জ্বলতা"],"Name and country":["नाम और देश", "নাম আর দেশ"],"Arrest on crash":["टक्कर पर गिरफ़्तारी", "ধাক্কায় গ্রেফতার"],"Voice":["आवाज़", "কণ্ঠ"],"Reset all settings":["सारी सेटिंग रीसेट करें", "সব সেটিং রিসেট করো"],"Overall":["कुल", "মোট"],"Effects":["इफ़ेक्ट", "ইফেক্ট"],"Voices":["आवाज़ें", "কণ্ঠ"],"Amount":["मात्रा", "পরিমাণ"],"Direction":["दिशा", "দিক"],"Reset":["रीसेट", "রিসেট"],"Tap again to reset":["रीसेट के लिए फिर दबाएँ", "রিসেট করতে আবার চাপো"],"Default settings are back":["डिफ़ॉल्ट सेटिंग वापस आ गई", "ডিফল্ট সেটিং ফিরে এসেছে"],"This is straight ahead now":["अब यही सीधी स्थिति है", "এখন এটাই সোজা অবস্থান"],
"Clear screen":["साफ़ स्क्रीन", "পরিষ্কার স্ক্রিন"],"Clear screen hides all writing while you drive. Or switch off only what you do not want:":["साफ़ स्क्रीन गाड़ी चलाते समय सारी लिखावट छिपा देती है। या जो नहीं चाहिए सिर्फ़ वही बंद करें:", "পরিষ্কার স্ক্রিন চালানোর সময় সব লেখা লুকিয়ে দেয়। অথবা যেটা চান না শুধু সেটা বন্ধ করুন:"],"Score and coins":["स्कोर और सिक्के", "স্কোর ও কয়েন"],"Navigation card":["नेविगेशन कार्ड", "নেভিগেশন কার্ড"],"Messages":["संदेश", "বার্তা"],"Small map":["छोटा नक्शा", "ছোট ম্যাপ"],"Light, gear and music buttons":["लाइट, गियर और संगीत बटन", "লাইট, গিয়ার ও গানের বোতাম"],"Names on buttons":["बटनों के नाम", "বোতামের নাম"],"Clear screen button":["साफ़ स्क्रीन बटन", "পরিষ্কার স্ক্রিনের বোতাম"],
"Turn the steering wheel with your finger":["स्टीयरिंग को उंगली से घुमाएँ","স্টিয়ারিংটা আঙুল দিয়ে ঘোরান"],"Wipers":["वाइपर","ওয়াইপার"],"Slow":["धीमा","ধীরে"],"Fast":["तेज़","জোরে"],"Rain: tap the windscreen for the wipers":["बारिश: वाइपर के लिए शीशे को छुएँ","বৃষ্টি: ওয়াইপারের জন্য কাঁচে ছোঁয়া দিন"],"Drift by steering":["स्टीयरिंग से ड्रिफ़्ट","স্টিয়ারিং ঘুরিয়ে ড্রিফট"],"Bend left":["बाएँ मोड़", "বাঁয়ে বাঁক"],"Bend right":["दाएँ मोड़", "ডানে বাঁক"],"Go straight":["सीधे चलें", "সোজা যান"],"Arriving soon":["पहुँचने वाले हैं", "পৌঁছে যাচ্ছেন"],"Auto":["ऑटो", "অটো"],"Automatic gears":["ऑटोमैटिक गियर", "অটোমেটিক গিয়ার"],"Manual gears":["मैनुअल गियर", "ম্যানুয়াল গিয়ার"],"Mid-engine supercar":["मिड-इंजन सुपरकार", "মিড-ইঞ্জিন সুপারকার"],"Navigation":["नेविगेशन", "নেভিগেশন"],"Gearbox button":["गियरबॉक्स बटन", "গিয়ারবক্স বোতাম"],"Music button":["संगीत बटन", "গানের বোতাম"],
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
'Bike sensitivity':['बाइक की संवेदनशीलता','বাইকের সংবেদনশীলতা'],'Sensitivity':['संवेदनशीलता','সংবেদনশীলতা'],'Steering sensitivity':['स्टीयरिंग संवेदनशीलता','স্টিয়ারিং সংবেদনশীলতা'],
'Gas':['गैस','গ্যাস'],'Automatic':['ऑटोमैटिक','স্বয়ংক্রিয়'],'Manual':['मैनुअल','ম্যানুয়াল'],
'Police arrest on crash':['टक्कर पर पुलिस गिरफ़्तारी','ধাক্কায় পুলিশি গ্রেফতার'],'On':['चालू','চালু'],'Off':['बंद','বন্ধ'],
'Police country':['पुलिस का देश','পুলিশের দেশ'],'India':['भारत','ভারত'],'Bangladesh':['बांग्लादेश','বাংলাদেশ'],'USA':['अमेरिका','যুক্তরাষ্ট্র'],'UK':['ब्रिटेन','যুক্তরাজ্য'],'UAE':['यूएई','আমিরাত'],
'Police officer':['पुलिस अधिकारी','পুলিশ অফিসার'],'Mix':['मिला-जुला','মিশ্র'],'Male':['पुरुष','পুরুষ'],'Female':['महिला','নারী'],'Driver':['ड्राइवर','চালক'],
'Race line':['रेसिंग लाइन','রেসিং লাইন'],'Horn':['हॉर्न','হর্ন'],'Own':['अपना','নিজস্ব'],'Sport':['स्पोर्ट','স্পোর্ট'],'Air':['एयर','এয়ার'],'Tune':['धुन','সুর'],'Sound':['आवाज़','শব্দ'],
'Gearbox':['गियरबॉक्स','গিয়ারবক্স'],'Gear +':['गियर +','গিয়ার +'],'Gear −':['गियर −','গিয়ার −'],'Gear number':['गियर नंबर','গিয়ার নম্বর'],'Headlights button':['हेडलाइट बटन','হেডলাইট বোতাম'],'Camera button':['कैमरा बटन','ক্যামেরা বোতাম'],'Reset car button':['कार रीसेट बटन','গাড়ি রিসেট বোতাম'],'Pause button':['पॉज़ बटन','পজ বোতাম'],'Hide panel':['पैनल छिपाएँ','প্যানেল লুকাও'],'Show panel':['पैनल दिखाएँ','প্যানেল দেখাও'],'Graphics':['ग्राफ़िक्स','গ্রাফিক্স'],'Fast':['तेज़','দ্রুত'],'High':['हाई','হাই'],'Ultra':['अल्ट्रा','আল্ট্রা'],'Resolution':['रिज़ॉल्यूशन','রেজোলিউশন'],'Auto':['ऑटो','অটো'],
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
'Police! Stop the engine.':['पुलिस! इंजन बंद कीजिए।','পুলিশ! ইঞ্জিন বন্ধ করুন।'],'Step off the bike.':['बाइक से नीचे उतरिए।','বাইক থেকে নেমে আসুন।'],'Step out of the car.':['गाड़ी से बाहर आइए।','গাড়ি থেকে নেমে আসুন।'],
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
 const IDS=['wheel','slide','bL','bR','bG','bB','bN','bH','bW','bWi','bUg','bGx','bMu','nav','bHn','bGu','bGd','gi','dial','v3','map','bLt','bCam','bReset','bEye','bPause','tiltbar','pos','laps','dmg','heat'];
 const NAME={wheel:'Steering wheel',bL:'Left',bR:'Right',bG:'Gas',bB:'Brake',bN:'Nitro',bH:'Handbrake',bWi:'Wipers',bUg:'Under lights button',bGx:'Gearbox button',bMu:'Music button',nav:'Navigation',bW:'Horn',bHn:'Horn',dial:'Speedometer',v3:'Map',top:'Top buttons',tiltbar:'Tilt bar',pos:'Score',laps:'Stats',slide:'Slide',map:'Map',dmg:'Damage',heat:'Police stars',bGu:'Gear +',bGd:'Gear −',gi:'Gear number',bLt:'Headlights button',bCam:'Camera button',bReset:'Reset car button',bEye:'Clear screen button',bPause:'Pause button'};
 const KEY='mc-hud';let all={};try{all=JSON.parse(localStorage.getItem(KEY)||'{}')||{}}catch(e){all={}}
 const ori=()=>innerWidth>=innerHeight?'L':'P';
 const store=()=>{try{localStorage.setItem(KEY,JSON.stringify(all))}catch(e){}};
 const tr=t=>window.I18N?I18N.tr(t):t;
 // put one element at a saved centre (fractions of the screen), size and opacity
 const put=(el,v)=>{const st=el.style;if(!v){for(const k of ['left','top','right','bottom','margin','transform','translate','scale','opacity','transformOrigin','position'])st[k]='';return}
  const p=el.offsetParent||document.body,r=p.getBoundingClientRect();
  if(el.parentNode.classList?.contains('slot'))st.position='absolute';st.right='auto';st.bottom='auto';st.margin='0';st.left=(v.x*innerWidth-r.left).toFixed(1)+'px';st.top=(v.y*innerHeight-r.top).toFixed(1)+'px';
  st.transform='none';st.translate='-50% -50%';st.transformOrigin='50% 50%';st.scale=String(v.s??1);st.opacity=String(v.o??1);
  // whatever the screen, a control never ends up outside it
  const c=getComputedStyle(document.documentElement),i=k=>parseFloat(c.getPropertyValue(k))||0,q=el.getBoundingClientRect();if(q.width){const L=i('--sl')+2,T=i('--st')+2,R=innerWidth-i('--sr')-2,B=innerHeight-i('--sb')-2,dx=q.left<L?L-q.left:q.right>R?Math.max(L-q.left,R-q.right):0,dy=q.top<T?T-q.top:q.bottom>B?Math.max(T-q.top,B-q.bottom):0;if(dx)st.left=(parseFloat(st.left)+dx).toFixed(1)+'px';if(dy)st.top=(parseFloat(st.top)+dy).toFixed(1)+'px'}};
 const apply=()=>{const L=all[ori()]||{};for(const id of IDS){const el=document.getElementById(id);if(el){el.toggleAttribute('data-placed',!!L[id]);put(el,L[id])}}};
 let raf=0;const later=()=>{cancelAnimationFrame(raf);raf=requestAnimationFrame(()=>requestAnimationFrame(apply))};
 addEventListener('resize',later);addEventListener('orientationchange',later);document.addEventListener('fullscreenchange',later);
 // ---- the editor: the whole screen as it looks while driving, with a small bar in the empty middle
 let ov=null,sel=null,draft=null,ds=null,was='';
 const css=`#hedit{position:fixed;inset:0;z-index:60;touch-action:none;user-select:none;-webkit-user-select:none;overflow:hidden;background:#0d1216}
#hedit>img{position:absolute;inset:-12px;width:calc(100% + 24px);height:calc(100% + 24px);object-fit:cover;filter:blur(3px) brightness(.72)}#hedit.helive{background:#0004}
#hedit #hud{pointer-events:none;z-index:1}#hedit #hud *{pointer-events:none!important;transition:none!important;animation:none!important}
#hedit .ed{outline:1.5px dashed #ffffffa0;outline-offset:2px}#hedit .ed.sel{outline:2.5px solid #ff6a2b;outline-offset:3px}
#hedit #v3{background:linear-gradient(#5b7d9c 0 38%,#3b434a 38%);overflow:hidden}#hedit #v3::before{content:'';position:absolute;left:50%;top:38%;bottom:0;width:4%;translate:-50% 0;background:repeating-linear-gradient(#fff 0 12%,#0000 12% 26%)}
#hedit #map{background:#0a0c0e90;border-radius:14px}
#heH{position:absolute;z-index:3;width:44px;height:44px;margin:-22px 0 0 -22px;display:grid;place-items:center;touch-action:none}#heH i{width:22px;height:22px;border-radius:50%;background:#ff6a2b;border:3px solid #fff;box-shadow:0 1px 6px #000a}
#hedit :is(#bG,#bW,#bH,#bHn,#bN,#bB,#bGu,#bGd,#gi){display:grid!important}
#hePanel.min{width:auto!important}#hePanel.min label,#hePanel.min .bt{display:none}#hePanel.drag{opacity:.25}
#hePanel{position:absolute;left:50%;top:calc(var(--st,0px) + var(--u,1px)*112);translate:-50% 0;width:min(var(--u,1px)*372,94vw);box-sizing:border-box;background:#0b0e10e8;border:1px solid #ffffff30;border-radius:14px;padding:6px 10px 8px;color:#fff;font-size:13px;z-index:4;touch-action:none}
#hePanel .hd1{display:flex;align-items:center;gap:8px;min-height:34px}#hePanel .nm{flex:1;font-weight:700;font-size:15px;color:#ffb08a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;cursor:move}#hePanel .nm::before{content:'☰';margin-right:8px;color:#fff9;font-weight:400}
#hePanel label{display:grid;grid-template-columns:62px 34px 1fr 34px 44px;align-items:center;gap:6px;margin:3px 0}#hePanel label b{text-align:right;font-variant-numeric:tabular-nums}
#hePanel input{width:100%;min-width:0;margin:0;height:28px;accent-color:#ff6a2b}
#hePanel button{min-height:32px;min-width:0;padding:3px 10px;border-radius:9px;background:#ffffff20;color:#fff;font-weight:600;font-size:13px;line-height:1.1}#hePanel label button{padding:0;font-size:19px}
#hePanel button.go2{background:#ff6a2b;color:#140700}#hePanel .bt{display:flex;gap:6px;margin-top:5px}#hePanel .bt button{flex:1 1 auto}
@media (orientation:portrait){#hePanel{top:44%}#hePanel button{min-height:38px}}`;
 const MODES=['wheel','btn','slide','tilt'],MN={wheel:'Wheel',btn:'Buttons',slide:'Slide',tilt:'Tilt'};
 const open=(keep,view)=>{if(ov)return;const B=document.body.dataset,live=B.hw!==undefined||!document.getElementById('hud').hidden;
  if(!ds)ds={hw:B.hw,steer:B.steer,cock:B.cock,auto:B.auto};was=ori();
  // same rules as on the road: highway layout, chosen steering, outside camera
  if([2,3].includes(opt.mode))B.hw='1';else delete B.hw;B.cock='0';B.steer=view||B.steer||opt.steer;if(view)B.auto='0';
  const s=document.createElement('style');s.textContent=css;ov=document.createElement('div');ov.id='hedit';ov.append(s);
  if(live)ov.classList.add('helive');else{const k=opt.mode===4?(opt.ow==='jungle'?'jungle':'arena'):opt.mode<2?'circuit':opt.loc,im=document.querySelector(`#maps [data-l="${k}"] img`);if(im){const g=im.cloneNode();ov.append(g)}}
  const src=document.getElementById('hud'),h=src.cloneNode(true);h.hidden=false;h.querySelectorAll('#crack,#tag,#msg,#lights,#feed').forEach(e=>e.remove());
  h.querySelectorAll('[hidden]').forEach(e=>{if(IDS.includes(e.id)&&(e.id!=='heat'||opt.mode===3))e.removeAttribute('hidden')});ov.append(h);const q=id=>h.querySelector('#'+id);
  if(!q('pos').textContent.trim())q('pos').textContent=opt.mode>1?'1250':'P1';if(!q('laps').textContent.trim())q('laps').innerHTML=opt.mode>1?`<div>${tr('Distance')} 1.20 km</div><div></div><div>${tr('Coins')} 24</div>`:'<div>1/3</div>';
  if(q('kmh').textContent==='0'){q('kmh').textContent='120';q('gear').textContent='km/h 4'}
  document.body.append(ov);const base=keep||all[ori()]||{};draft=JSON.parse(JSON.stringify(base));
  const P=document.createElement('div');P.id='hePanel';P.innerHTML=`<div class="hd1"><span class="nm" id="heName">${tr('Pick a control')}</span><button type="button" id="heMin" aria-label="${tr('Hide panel')}">▲</button><button type="button" id="heC">${tr('Cancel')}</button><button type="button" class="go2" id="heOk">${tr('Save')}</button></div>
<label>${tr('Size')}<button type="button" data-d="s-">−</button><input id="heS" type="range" min="40" max="220" value="100"><button type="button" data-d="s+">+</button><b id="heSv">100%</b></label>
<label>${tr('Opacity')}<button type="button" data-d="o-">−</button><input id="heO" type="range" min="15" max="100" value="100"><button type="button" data-d="o+">+</button><b id="heOv">100%</b></label>
<div class="bt"><button type="button" id="heR">${tr('Reset')}</button><button type="button" id="heRA">${tr('Reset all')}</button><button type="button" id="heV">${tr(MN[B.steer]||'Wheel')} ⟳</button></div>`;
  const H=document.createElement('div');H.id='heH';H.innerHTML='<i></i>';H.hidden=true;ov.append(P,H);
  const seen=id=>{const e=q(id);if(!e||getComputedStyle(e).display==='none')return null;const r=e.getBoundingClientRect();return r.width<4||r.height<4?null:e};
  for(const id of IDS){const e=q(id);if(!e)continue;put(e,draft[id]);if(seen(id)){e.classList.add('ed');e.dataset.ed=id}}
  const $p=s=>P.querySelector(s),S=$p('#heS'),O=$p('#heO');
  const cur=id=>{if(!draft[id]){const r=q(id).getBoundingClientRect(),cs=getComputedStyle(q(id)),sc=parseFloat(cs.scale)||1;draft[id]={x:(r.left+r.width/2)/innerWidth,y:(r.top+r.height/2)/innerHeight,s:sc,o:+cs.opacity||1}}return draft[id]};
  const val=id=>draft[id]||{s:parseFloat(getComputedStyle(q(id)).scale)||1,o:+getComputedStyle(q(id)).opacity||1};
  const show=()=>{if(!sel){H.hidden=true;return}const v=val(sel),r=q(sel).getBoundingClientRect();S.value=Math.round(v.s*100);O.value=Math.round(v.o*100);$p('#heSv').textContent=Math.round(v.s*100)+'%';$p('#heOv').textContent=Math.round(v.o*100)+'%';H.hidden=false;H.style.left=Math.min(innerWidth-12,r.right+3)+'px';H.style.top=Math.min(innerHeight-12,r.bottom+3)+'px'};
  const pick=id=>{sel=id;h.querySelectorAll('.ed').forEach(e=>e.classList.toggle('sel',e.dataset.ed===id));$p('#heName').textContent=tr(NAME[id]||id);show()};
  const size=s=>{if(!sel)return;const v=cur(sel);v.s=Math.min(2.2,Math.max(.4,s));put(q(sel),v);show()},fade=o=>{if(!sel)return;const v=cur(sel);v.o=Math.min(1,Math.max(.15,o));put(q(sel),v);show()};
  S.oninput=()=>size(S.value/100);O.oninput=()=>fade(O.value/100);
  P.querySelectorAll('[data-d]').forEach(b=>b.onclick=()=>{if(!sel)return;const v=val(sel),d=b.dataset.d,k=d[1]==='+'?.05:-.05;d[0]==='s'?size(Math.round((v.s+k)*20)/20):fade(Math.round((v.o+k)*20)/20)});
  $p('#heR').onclick=()=>{if(!sel)return;delete draft[sel];put(q(sel),null);show()};
  $p('#heRA').onclick=()=>{draft={};for(const id of IDS){const e=q(id);if(e)put(e,null)}show()};
  $p('#heMin').onclick=()=>{const m=P.classList.toggle('min');$p('#heMin').textContent=m?'▼':'▲';$p('#heMin').setAttribute('aria-label',tr(m?'Show panel':'Hide panel'))};$p('#heC').onclick=()=>close(false);$p('#heOk').onclick=()=>close(true);
  // see and arrange the controls of the other steering types too
  $p('#heV').onclick=()=>{const d=draft,n=MODES[(MODES.indexOf(B.steer)+1)%4];shut();open(d,n)};
  const pts=new Map();let drag=null,pin=null,bar=null;const dist=()=>{const [a,b]=[...pts.values()];return Math.hypot(a.x-b.x,a.y-b.y)};
  ov.addEventListener('pointerdown',e=>{if(e.target.closest('#heName')){const r=P.getBoundingClientRect();bar={id:e.pointerId,x:e.clientX-r.left,y:e.clientY-r.top};ov.setPointerCapture(e.pointerId);return}if(P.contains(e.target))return;
   pts.set(e.pointerId,{x:e.clientX,y:e.clientY});ov.setPointerCapture(e.pointerId);e.preventDefault();
   if(pts.size===2&&sel){drag=null;pin={d:dist(),s:cur(sel).s};return}
   if(H.contains(e.target)&&sel){const v=cur(sel),cx=v.x*innerWidth,cy=v.y*innerHeight;drag={size:1,pid:e.pointerId,cx,cy,d:Math.max(12,Math.hypot(e.clientX-cx,e.clientY-cy)),s:v.s};return}
   let hit=null,best=1e12;h.querySelectorAll('.ed').forEach(x=>{const b=x.getBoundingClientRect(),pad=10;if(x.dataset.ed===sel&&e.clientX>=b.left&&e.clientX<=b.right&&e.clientY>=b.top&&e.clientY<=b.bottom){hit=x;best=-1}if(e.clientX>=b.left-pad&&e.clientX<=b.right+pad&&e.clientY>=b.top-pad&&e.clientY<=b.bottom+pad&&b.width*b.height<best){best=b.width*b.height;hit=x}});if(!hit)return;
   const id=hit.dataset.ed;pick(id);const r=hit.getBoundingClientRect();drag={pid:e.pointerId,id,dx:e.clientX-r.left-r.width/2,dy:e.clientY-r.top-r.height/2,x:e.clientX,y:e.clientY,on:0}});
  ov.addEventListener('pointermove',e=>{if(bar&&e.pointerId===bar.id){const w=P.offsetWidth,g=P.offsetHeight;P.style.translate='none';P.style.left=Math.min(innerWidth-w,Math.max(0,e.clientX-bar.x))+'px';P.style.top=Math.min(innerHeight-g,Math.max(0,e.clientY-bar.y))+'px';return}
   if(pts.has(e.pointerId))pts.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pin&&pts.size===2){size(pin.s*dist()/Math.max(20,pin.d));return}
   if(!drag||e.pointerId!==drag.pid)return;if(drag.size){size(drag.s*Math.hypot(e.clientX-drag.cx,e.clientY-drag.cy)/drag.d);return}
   if(!drag.on&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<4)return;drag.on=1;P.classList.add('drag');const v=cur(drag.id),el=q(drag.id);v.x=(e.clientX-drag.dx)/innerWidth;v.y=(e.clientY-drag.dy)/innerHeight;put(el,v);const r=el.getBoundingClientRect();v.x=(r.left+r.width/2)/innerWidth;v.y=(r.top+r.height/2)/innerHeight;show()});
  const up=e=>{P.classList.remove('drag');pts.delete(e.pointerId);if(pts.size<2)pin=null;if(drag&&e.pointerId===drag.pid)drag=null;if(bar&&e.pointerId===bar.id)bar=null};ov.addEventListener('pointerup',up);ov.addEventListener('pointercancel',up);
  const first=IDS.find(id=>q(id)?.dataset.ed);if(first)pick(first)};
 const shut=()=>{ov?.remove();ov=null;sel=null};
 const close=save=>{if(!ov)return;if(save){all[was]=draft;store()}shut();draft=null;const B=document.body.dataset;for(const k in ds)if(ds[k]===undefined)delete B[k];else B[k]=ds[k];ds=null;apply();if(save)try{toast(tr('Layout saved'))}catch(e){}};
 // turning the phone while arranging: keep the work and open the other layout
 addEventListener('resize',()=>{if(ov&&ori()!==was){all[was]=draft;store();const v=document.body.dataset.steer;shut();open(null,ds&&v!==ds.steer?v:undefined)}});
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
/* ---------- data files: small ones, fetched when they are needed, tried again when the network drops ---------- */
const MEM=navigator.deviceMemory||4,WEAK=MEM<=3||(navigator.hardwareConcurrency||8)<=4&&matchMedia('(pointer:coarse)').matches;
for(const k of ['VEH','PVT','SCAR','CARM'])window[k]??={};window.PCAR=Object.assign({"coupe":{"box":[[-1.097,1.097],[0.176,1.306],[-2.258,2.302]]},"sedan":{"box":[[-1.037,1.037],[0.161,1.464],[-2.454,2.449]]},"goblin":{"box":[[-1.095,1.095],[0.051,1.177],[-2.201,2.419]]},"hatch":{"box":[[-0.916,0.913],[0.145,1.424],[-2.036,2.118]]},"muscle":{"box":[[-1.036,1.036],[0.12,1.352],[-2.314,2.349]]},"offroad":{"box":[[-1.098,1.098],[0.215,1.758],[-2.275,2.137]]},"pickup":{"box":[[-1.034,1.034],[0.185,1.698],[-2.709,2.471]]},"saloon":{"box":[[-1.03,1.028],[0.156,1.425],[-2.346,2.318]]},"compact":{"box":[[-0.981,0.981],[0.132,1.571],[-1.901,2.072]]},"mpv":{"box":[[-0.934,0.934],[0.164,1.793],[-2.371,2.238]]}},window.PCAR||{});
const SIZE={"world-kit":440,"fish-kit":270,"jungle-kit":980,"pc-base":227,"pc-coupe":63,"pc-coupe-hi":322,"pc-sedan":76,"pc-sedan-hi":325,"pc-goblin":110,"pc-goblin-hi":347,"pc-hatch":50,"pc-hatch-hi":69,"pc-muscle":53,"pc-muscle-hi":64,"pc-offroad":48,"pc-offroad-hi":62,"pc-pickup":59,"pc-pickup-hi":70,"pc-saloon":64,"pc-saloon-hi":75,"pc-compact":52,"pc-compact-hi":75,"pc-mpv":78,"pc-mpv-hi":74,"v-bus":385,"v-truck":378,"v-auto":267,"v-police":175,"v-foreign":397,"s-mid":494,"s-rear":209,"s-muscle":228,"s-volt":188,"s-sport":206,"s-hatch":189,"s-exec":187,"s-limo":212,"s-off":254,"s-mid2":211,"s-retro":173,"s-sev":162,"s-pick":225,"s-suv5":501,"s-suv7":501,"s-lt":491,"s-trk":213,"c-lo":107,"c-hi":780,"three.min":164,"sounds":604,"textures":784,"trees":946,"people":1278,"photo-tex":191,"trees2":93,"real-sounds":1433,"bike-model":392,"bike2-model":508,"riders":610,"walkers":999,"peds":1390,"people-hd":1886,"voices-in":823,"voices-bn":1154,"voices-uk":992,"voices-us":870},CARF=["pc-coupe","pc-goblin","pc-hatch","pc-muscle","pc-sedan","pc-saloon","pc-offroad","pc-pickup","real","pc-sedan","v-auto","v-bus","v-truck","pc-mpv","pc-saloon","pc-compact","pc-hatch","bike","bike","s-mid","s-rear","s-muscle","s-volt","s-sport","s-hatch","s-exec","s-limo","s-off","s-lt","s-trk","s-mid2","s-suv5","s-suv7","s-pick","s-retro","s-sev"],okF={},jobF={};
const carFiles=(i,hi)=>{const f=CARF[i]||'real';return f==='real'?hi?['c-lo','c-hi']:['c-lo']:f==='bike'?['bike-model','bike2-model','riders']:f.startsWith('pc-')?hi?['pc-base',f,f+'-hi']:['pc-base',f]:[f]};
const wait=ms=>new Promise(r=>setTimeout(r,ms)),afterF={};
const need=n=>jobF[n]??=(async()=>{if(!window.INLINE)for(let t=0;;t++)try{await lib(n+'.js');break}catch(e){if(t>4){jobF[n]=null;throw e}await wait([600,1500,3000,6000,9000][t])}
 if(n.startsWith('v-'))await Promise.all(Object.entries(window.PVT).map(async([k,d])=>{if(typeof d!=='string')return;const i=new Image();i.src='data:image/webp;base64,'+d;PVT[k]=i;try{await i.decode()}catch(e){delete PVT[k]}}));
 okF[n]=1;try{await afterF[n]?.()}catch(e){console.warn(n,e)}})();
// loads a list and reports how far it is, by size
const needAll=(l,f)=>{const T0=l.reduce((a,n)=>a+(SIZE[n]||50),0);let d=l.reduce((a,n)=>a+(okF[n]?SIZE[n]||50:0),0);f?.(d/T0);return Promise.all(l.map(n=>okF[n]?0:need(n).then(()=>{d+=SIZE[n]||50;f?.(d/T0)})))};
// pictures that arrive later: a plain colour stands in until the real one is there
const late=(keys,o={})=>{for(const [k,c] of Object.entries(keys)){const a=document.createElement('canvas');a.width=a.height=4;const g=a.getContext('2d');if(c){g.fillStyle=c;g.fillRect(0,0,4,4)}a._late=[];o[k]=a}return o};
const arrive=(set,k,img)=>{for(const t of set[k]?._late||[]){t.dispose();t.image=img;t.needsUpdate=true}};
if(!window.TEXI){window.TEXI=late({road:'#77797b',roadn:'#8080ff',grass:'#6d7f45'});window.TREEI=late({leaf:'',ash:'',need:'',frond:'',bark:'#6e5c49',barkn:'#8080ff',crowd:''})}
const pics=async(src,set)=>{for(const [k,u] of Object.entries(src)){const i=new Image();i.src=u;try{await i.decode();arrive(set,k,i)}catch(e){}await wait(0)}};
afterF.textures=()=>pics(window.TEXD,window.TEXI);afterF.trees=()=>pics(window.TREED,window.__TL);window.__TL=window.TREEI;
const DEF={ver:5,bmp:1,wnd:1,oLt:0,oGx:0,oMu:0,oEye:0,oHd:1,oCam:1,oRes:1,oHn:1,oDr:0,oWh:1,oWi:0,sdr:1,wip:0,las:0,abr:0,hop:100,cdist:1,fov:0,shk:2,dz:1,inv:0,vib:1,dmg:0,unit:0,shd:MEM<=3?0:1,mbl:1,glo:1,hl:0,bri:100,vM:100,vE:100,vX:100,vV:100,vH:100,vMu:70,tra:2,clean:0,hScore:1,hNav:0,hMsg:1,hDmg:1,hMap:1,hDial:1,hLab:1,map3:MEM<=2?0:1,dusk:0,gbx:0,amo:1,res:0,fps:0,pad:1,meter:0,fsc:1,horn:0,night:0,mode:2,loc:'coast',way:0,hcam:0,coins:0,up:{},car:8,wet:0,diff:0,col:0,laps:3,snd:1,line:1,auto:1,arrest:1,country:'in',officer:0,driver:0,stk:0,lang:'en',voice:'auto',pname:'',pdone:0,steer:touch?'tilt':'btn',sens:5,q:touch&&((navigator.deviceMemory||4)<=3||(navigator.hardwareConcurrency||8)<=4)?0:1,cam:0,best:{}};
const readOpt=()=>{Object.assign(opt,JSON.parse(JSON.stringify(DEF)));
try{Object.assign(opt,(o=>o.ver>4?o:o.ver===4?{...o,ver:5,car:8,q:o.q?1:0}:{car:8,...o,mode:2,auto:1,ver:5,...(o.ver>2?{}:{steer:touch?'tilt':'btn'})})(JSON.parse(localStorage.getItem('marine-circuit')||'{}')))}catch(e){}};
const save=()=>{try{localStorage.setItem('marine-circuit',JSON.stringify(opt))}catch(e){}};

const boot=()=>{readOpt();opt.bsn??=4;if(!opt.v42){opt.v42=1;if((navigator.deviceMemory||4)>=4)opt.fps=1;save()}if(!opt.v39){opt.v39=1;opt.oDr=0;opt.oWi=0;save()}if(!opt.v33){opt.v33=1;opt.hNav=0;delete opt.hBtn;save()}
if(!T){fail('No connection.');return}
let R;
try{R=new T.WebGLRenderer({canvas:$('view'),alpha:true,antialias:!opt.q,powerPreference:'high-performance'})}
catch(e){fail('3D is not available in this browser.');return}
R.debug.checkShaderErrors=!!window.DEBUGSH;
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
const uC={dt:{value:null},db:{value:null},dof:{value:0},fz:{value:-1},cn:{value:.1},cf:{value:1000},split:{value:0},grain:{value:0},mb:{value:0},mz:{value:9},t:{value:null},b:{value:null},px:{value:new T.Vector2()},s:{value:1},bl:{value:.5},sat:{value:1.06},con:{value:0},blk:{value:0},vig:{value:.22},sp:{value:0},shp:{value:0},tile:{value:new T.Vector4(0,0,1,1)},tm:{value:0},br:{value:1},hl:{value:0}};
const mC=pass(`varying vec2 uv0;uniform sampler2D t,b;uniform vec2 px;uniform vec4 tile;uniform float s,bl,sat,con,blk,vig,sp,shp,tm,br;uniform sampler2D dt,db;uniform float dof,fz,cn,cf,split,grain,mb,mz,hl;
vec3 g(vec2 u){return texture2D(t,clamp(u*s,px*.5,vec2(s)-px*.5)).rgb;}
float lz(vec2 u){float d=texture2D(dt,clamp(u*s,px*.5,vec2(s)-px*.5)).x*2.-1.;return 2.*cn*cf/(cf+cn-d*(cf-cn));}
void main(){vec2 u=uv0,w=uv0*tile.zw+tile.xy,d=w-vec2(.5,.46);vec3 c=g(u);
if(shp>0.){vec2 e=px/s;vec3 n=g(u+vec2(e.x,0.))+g(u-vec2(e.x,0.))+g(u+vec2(0.,e.y))+g(u-vec2(0.,e.y));vec3 q=c/(1.+c),m=n*.25;m/=1.+m;q=clamp(q+(q-m)*shp,0.,.985);c=q/(1.-q);}
if(sp>0.){float r=smoothstep(.34,.8,length(d))*sp;if(r>.001){float j=fract(sin(dot(gl_FragCoord.xy+tm,vec2(12.9898,78.233)))*43758.5453);vec3 a=vec3(0.);for(int i=0;i<8;i++)a+=g(u-d*r*(float(i)+j)*.0065);c=a/8.;}}
if(mb>0.){float z=lz(u);vec2 fo=u-vec2(.5,.56);float own=step(z,mz)*(1.-smoothstep(.17,.23,abs(fo.x)))*step(u.y,.62);if(mz<3.)own=step(z,mz);vec2 v=fo*min(mb/max(z,1.5),.16)*(1.-own);if(dot(v,v)>1e-6){float j=fract(sin(dot(gl_FragCoord.xy+tm,vec2(12.9898,78.233)))*43758.5453);vec3 a=c;float n=1.;for(int i=0;i<7;i++){vec2 p=u+v*((float(i)+j)/7.-.5);float zz=lz(p),w=mz>3.&&zz<mz&&abs(p.x-.5)<.2&&p.y<.62?0.:1.;a+=g(p)*w;n+=w;}c=a/n;}}
if(dof>0.){float z=lz(u),f=fz>0.?fz:min(min(lz(vec2(.5)),lz(vec2(.47,.5))),min(lz(vec2(.53,.5)),min(lz(vec2(.5,.45)),lz(vec2(.5,.55)))));float k=smoothstep(.08,1.,max(z-f,(f-z)*.35)/(f*.4+.6))*dof;c=mix(c,texture2D(db,u).rgb,k);}
c+=texture2D(b,w).rgb*bl;c*=1.-vig*smoothstep(.25,.95,length(d*vec2(1.,.9)));
gl_FragColor=vec4(c,1.);
#include <tonemapping_fragment>
vec3 k=gl_FragColor.rgb;k=mix(vec3(dot(k,vec3(.2126,.7152,.0722))),k,sat);k=max(k-blk,0.)/(1.-blk);k=mix(k,k*k*(3.-2.*k),con);if(split>0.){float l=dot(k,vec3(.2126,.7152,.0722));k*=mix(vec3(1.),mix(vec3(.955,1.,1.06),vec3(1.03,1.,.96),smoothstep(.12,.7,l)),split);k+=(fract(sin(dot(gl_FragCoord.xy+tm*3.1,vec2(41.3,289.1)))*91573.17)-.5)*grain*(1.-l*.6);}gl_FragColor.rgb=pow(clamp(k,0.,1.),vec3(br));
#include <colorspace_fragment>
gl_FragColor.rgb+=(fract(sin(dot(gl_FragCoord.xy+tm,vec2(12.9898,78.233)))*43758.5453)-.5)/255.;if(hl>.5){float al=texture2D(t,clamp(u*s,px*.5,vec2(s)-px*.5)).a;gl_FragColor=vec4(min(gl_FragColor.rgb,vec3(al)),al);}}`,uC);
let rt=null,ch=[],w=0,h=0,sm=-1,s=1,cap=1,vivid=false,dq=-1,dA=null,dB=null;
const HF={type:T.HalfFloatType,format:T.RGBAFormat,generateMipmaps:false};
const quad=(m,t)=>{qm.material=m;R.setRenderTarget(t);R.render(qs,oc)};
const fit=()=>{const v=new T.Vector2();R.getDrawingBufferSize(v);const n=Math.min(R.capabilities.maxSamples||4,v.x*v.y>2.2e7?0:v.x*v.y>1e7?2:4);if(!FX.on){drop();w=v.x;h=v.y;return}if(rt&&w===v.x&&h===v.y&&sm===n&&dq===opt.q)return;drop();w=v.x;h=v.y;sm=n;dq=opt.q;rt=new T.WebGLRenderTarget(w,h,{...HF,samples:n});if(opt.q>=1){rt.depthTexture=new T.DepthTexture(w,h);rt.depthTexture.type=T.UnsignedIntType;const dw=Math.max(8,w/3|0),dh=Math.max(8,h/3|0);dA=new T.WebGLRenderTarget(dw,dh,{...HF,depthBuffer:false});dB=new T.WebGLRenderTarget(dw,dh,{...HF,depthBuffer:false})}rt.scissorTest=true;let a=Math.min(w/2,1280),b2=a*h/w;for(let i=0;i<6;i++){ch.push(new T.WebGLRenderTarget(Math.max(4,a|0),Math.max(4,b2|0),{...HF,depthBuffer:false}));a/=2;b2/=2}};
const drop=()=>{rt?.depthTexture?.dispose();rt?.dispose();rt=null;dA?.dispose();dB?.dispose();dA=dB=null;ch.forEach(c=>c.dispose());ch=[];sm=-1};
const world=(sc,cm,t)=>{hdr.value=1;R.setRenderTarget(t);R.render(sc,cm);hdr.value=0};
const bloom=()=>{let src=rt,sw=w,sh=h;ch.forEach((c,i)=>{uD.t.value=src.texture;uD.px.value.set(1/sw,1/sh);uD.s.value=i?1:s;uD.k.value=i?0:1;quad(mD,c);src=c;sw=c.width;sh=c.height});for(let i=ch.length-1;i>0;i--){uU.t.value=ch[i].texture;uU.px.value.set(1/ch[i].width,1/ch[i].height);uU.g.value=.82;R.autoClear=false;quad(mU,ch[i-1]);R.autoClear=true}};
const grade=()=>{const a=opt.amo;uC.sat.value=a?(vivid?1.04:1.13):1.02;uC.con.value=a?.17:.04;uC.blk.value=a?.005:.0;uC.vig.value=state==='menu'?.12:opt.q>=1?.28:.24;uC.bl.value=opt.q>=1?(A2.night?.3:.15)+(opt.q>=2?.03:0):.17;uC.split.value=opt.q>=1?(A2.night?0:.6):0;uC.grain.value=opt.q>=2?.007:0;uC.mb.value=still||state==='menu'||act===scene?0:A2.mb||0;uC.mz.value=A2.mbz||9;if(uC.mb.value&&rt?.depthTexture){uC.dt.value=rt.depthTexture;uC.cn.value=cam.near;uC.cf.value=cam.far}else uC.mb.value=0;uC.sp.value=still||state==='menu'||opt.q<2&&opt.q<1?0:mix(uC.sp.value,me.boost?1:0,.08);uC.br.value=100/opt.bri;if(!opt.glo)uC.bl.value=0;if(!opt.mbl){uC.mb.value=0;uC.sp.value=0}uC.shp.value=s<.98?.32*(1-s)+.12:.06;uC.tm.value=(uC.tm.value+1.37)%61;uC.hl.value=window.__hole||0};
return {on:true,bind(){R.setRenderTarget(FX.on&&rt?rt:null)},get s(){return s},set s(v){s=v},get w(){return w},get h(){return h},get px(){return h*(FX.on?s:1)},hdr,fit,
 space(){const gl=R.getContext();vivid=!!opt.amo&&matchMedia('(color-gamut: p3)').matches&&'drawingBufferColorSpace' in gl;try{gl.drawingBufferColorSpace=vivid?'display-p3':'srgb'}catch(e){vivid=false}},
 render(sc,cm){if(!FX.on||!rt){R.setRenderTarget(null);R.render(sc,cm);return}const a=Math.max(8,w*s|0),b=Math.max(8,h*s|0);rt.viewport.set(0,0,a,b);rt.scissor.set(0,0,a,b);const q=s;s=b/h;FX.pre?.(sc,cm,a,b);world(sc,cm,rt);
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
const tex=(c,rx=1,ry=1,srgb=true)=>{const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=Math.min(16,R.capabilities.getMaxAnisotropy());if(srgb)t.colorSpace=T.SRGBColorSpace;if(c._late){c._late.push(t);t.clone=function(){const q=T.Texture.prototype.clone.call(this);c._late.push(q);return q}}return t};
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
 vec2 a2c=texture2D(normalMap,vA2.xz*.0056+vec2(a2t*.006,-a2t*.004)).xy*2.-1.,a2d2=texture2D(normalMap,vec2(vA2.z,vA2.x)*.21+vec2(a2t*.05,a2t*.03)).xy*2.-1.;
 vec3 a2n3=normalize(vec3((a2a.x+a2b.x*.6+a2c.x*.9)*.2*a2far+a2d2.x*.16*a2far*a2far,1.,(a2a.y+a2b.y*.6+a2c.y*.9)*.2*a2far+a2d2.y*.16*a2far*a2far));
 diffuseColor.rgb*=.86+.3*clamp(.5+a2c.x*.6+a2c.y*.4,0.,1.);normal=normalize((viewMatrix*vec4(a2n3,0.)).xyz);}`)
 .replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(roughnessFactor,.85,a2fo);roughnessFactor=mix(roughnessFactor,.04,step(.82,a2f(vA2.xz*2.6+vec2(a2t*1.7,-a2t*1.3)))*(1.-a2fo));')};m.needsUpdate=true};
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
 const treeM=[mat({vertexColors:true,roughness:.95,side:T.DoubleSide}),mat({vertexColors:true,roughness:.9,side:T.DoubleSide,alphaTest:.38})];treeM[0].name=treeM[1].name='hb2-tree';
 const fir=(snowy,v)=>{const N=(a,b)=>{const x=Math.sin(a*12.9898+b*78.233)*43758.5453;return x-Math.floor(x)},H=9.5+v*1.4,P=[],Nn=[],U=[],Cl=[],I=[],q=(x,y,z,nx,ny,nz,u,w,c)=>{P.push(x,y,z);Nn.push(nx,ny,nz);U.push(u,w);Cl.push(...c);return P.length/3-1};
  // trunk and a dark core so that no light falls straight through
  const ring=(r0,r1,y0,y1,s,c)=>{for(let i=0;i<=s;i++){const a=i/s*Math.PI*2,x=Math.cos(a),z=Math.sin(a);q(x*r0,y0,z*r0,x,.2,z,0,0,c);q(x*r1,y1,z*r1,x,.2,z,0,0,c);if(i<s){const b=P.length/3-2;I.push(b,b+1,b+2,b+1,b+3,b+2)}}};ring(.24,.05,-.3,H*.96,6,[.13,.085,.055]);ring(.62,.03,1.6,H*.9,7,[.022,.04,.026]);const g1=I.length;
  const tiers=15;for(let k=0;k<tiers;k++){const t=k/(tiers-1),y=1.15+(H-1.5)*Math.pow(t,.93),R1=(2.5*Math.pow(1-t,.85)+.32)*(.9+.2*N(k,v)),n=Math.round(9-4*t);
   for(let i=0;i<n;i++){const a=i/n*6.283+k*2.4+(N(i,k+v)-.5)*.5,L=R1*(.82+.36*N(i+3,k)),dr=(.12+.3*(1-t))*L*(.7+.6*N(k,i)),w=L*.46+.12,ca=Math.cos(a),sa=Math.sin(a),sn=snowy?.35+.65*N(i+k*7,v+2):0,sh=.62+.38*t;
    const pt=(l,s,u,vv)=>{const f=l/L,yy=y+.16*L*Math.sin(f*2.2)-dr*f*f-(Math.abs(s)>0?.1*w*f:0),x=ca*l-sa*s,z=sa*l+ca*s,c=sn>.45&&f>.18&&f<.97?[.8+.14*sn,.84+.12*sn,.9]:sn>.45?[.5,.58,.56]:[.2*sh,.36*sh,.25*sh];return q(x,yy,z,ca*.5,.82,sa*.5,u,vv,c)};
    const c0=pt(.05,-w,0,0),c1=pt(.05,w,1,0),c2=pt(L*.55,-w,0,.55),c3=pt(L*.55,w,1,.55),c4=pt(L,-w,0,1),c5=pt(L,w,1,1);I.push(c0,c1,c2,c1,c3,c2,c2,c3,c4,c3,c5,c4)}}
  const g=new T.BufferGeometry();for(const [n,d,s] of [['position',P,3],['normal',Nn,3],['uv',U,2],['color',Cl,3]])g.setAttribute(n,new T.Float32BufferAttribute(d,s));g.setIndex(I);g.addGroup(0,g1,0);g.addGroup(g1,I.length-g1,1);return g};
 const trees=(snowy)=>[0,1,2].map(v=>{if(!treeM[1].map){treeM[1].map=tNeed;treeM[1].needsUpdate=true}return cache['tree'+snowy+v]??=fir(snowy,v)});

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

const wind={value:0},windK={value:1};let veg;
// kind: 0 wood, 1 leaves, 2 grass, flowers and crops. A gust travels across the land, so trees do not move together
const windy=(m,kind)=>{if(!m||m.userData.wy)return m;m.userData.wy=1;const f=m.onBeforeCompile,ck=m.customProgramCacheKey,own=Object.prototype.hasOwnProperty.call(m,'customProgramCacheKey');
 m.onBeforeCompile=(q,R)=>{f&&f.call(m,q,R);q.uniforms.wind=wind;q.uniforms.windK=windK;
  q.vertexShader=(/uniform float wind;/.test(q.vertexShader)?'':'uniform float wind;\n')+'uniform float windK;\n'+q.vertexShader.replace('#include <begin_vertex>',`#include <begin_vertex>
{
#ifdef USE_INSTANCING
 vec2 wo=instanceMatrix[3].xz;
#else
 vec2 wo=position.xz*.4;
#endif
 float wp=wo.x*.7+wo.y,wg=(.62+.38*sin(wind*.55+wo.x*.035+wo.y*.028)+.18*sin(wind*1.7+wp*.1))*windK;
 ${kind===2?`float wh=max(0.,position.y);transformed.x+=wh*(.10+.13*sin(wind*2.3+wp+position.x))*wg;transformed.z+=wh*.09*sin(wind*2.9+wp*1.3+position.z*1.7)*wg;`
 :`float wh=max(0.,position.y-.8),wb=wh*wh/(wh+4.);transformed.x+=wb*(.020+.034*sin(wind*1.15+wp))*wg;transformed.z+=wb*.026*sin(wind*.93+wp*1.3)*wg;`}
 ${kind===1?`float wq=dot(position,vec3(1.7,2.1,1.9)),wl=min(1.,wh*.5+.25);transformed+=vec3(sin(wind*4.3+wq*1.9+wp),.75*sin(wind*5.6+wq*2.7),cos(wind*3.7+wq*2.3+wp))*.052*wl*wg+vec3(sin(wind*1.9+wq*.35+wp),.5*sin(wind*2.4+wq*.4),cos(wind*1.6+wq*.3))*.06*wl*wg;`:''}
}`)};
 const key=own?ck.call(m):(f?f.toString():'');m.customProgramCacheKey=()=>'windy'+kind+key;m.needsUpdate=true;return m};
windy(HB2.treeM[0],0);windy(HB2.treeM[1],1);windy(HB2.plantM,2);
// leaf cards: lit as one round crown, swaying a little
const leafM=(map,o={})=>{const m=mat({map,vertexColors:true,alphaTest:.42,side:T.DoubleSide,roughness:.85,envMapIntensity:.45,...o});m.onBeforeCompile=q=>{bendV(q);q.uniforms.wind=wind;q.vertexShader='uniform float wind;\n'+q.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n');
 q.fragmentShader=q.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n{vec2 lx=dFdx(vMapUv)*512.,ly=dFdy(vMapUv)*512.;float lm=max(0.,.5*log2(max(dot(lx,lx),dot(ly,ly))));diffuseColor.a*=1.+min(lm*.1,.45);}').replace('#include <normal_fragment_begin>','float faceDirection=1.;vec3 normal=normalize(vNormal);vec3 nonPerturbedNormal=normal;')};return m};
const leafT=(n,len,wid,round,seedTone)=>{const t=tex(cv(256,256,(g,w)=>{g.clearRect(0,0,w,w);
  g.strokeStyle='#5a4a34';g.lineWidth=3;for(let i=0;i<7;i++){const a=rnd()*6.3;g.beginPath();g.moveTo(128,128);g.lineTo(128+Math.cos(a)*95,128+Math.sin(a)*95);g.stroke()}
  for(let i=0;i<n;i++){const f=i/n,a=rnd()*6.283,q=Math.sqrt(rnd())*(118-len*.5),x=128+Math.cos(a)*q,y=128+Math.sin(a)*q,v=seedTone+f*70+rnd()*45;g.save();g.translate(x,y);g.rotate(rnd()*6.3);g.fillStyle=`rgb(${v*.93|0},${v|0},${v*.72|0})`;g.beginPath();g.ellipse(0,0,len*(.7+rnd()*.5),wid*(.7+rnd()*.5),0,0,6.3);g.fill();if(round){g.strokeStyle='rgba(255,255,220,.22)';g.lineWidth=1;g.beginPath();g.moveTo(-len*.7,0);g.lineTo(len*.7,0);g.stroke()}g.restore()}}));t.wrapS=t.wrapT=T.ClampToEdgeWrapping;return t};
const phT=(k,f)=>{const i=window.TREEI?.[k];if(!i)return f();if(i._late){const q=f();i._late.push(q);return q}const t=tex(i);t.wrapS=t.wrapT=T.ClampToEdgeWrapping;return t};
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
/* ---------- birds over the road ---------- */
const BIRDS=(()=>{const n=27,g=new T.BufferGeometry(),P=[],CO=[];const RG=[[.58,.012,.004],[.5,.05,.03],[.4,.085,.05],[.25,.12,.03],[.02,.13,.02],[-.22,.09,.02],[-.42,.04,.03]],pt=(i,a)=>{const [z,rd,y]=RG[i];return [Math.cos(a)*rd,y+Math.sin(a)*rd*.9,z]};for(let i=0;i<6;i++)for(let k=0;k<8;k++){const a=k*Math.PI/4,e=a+Math.PI/4,A=pt(i,a),B=pt(i,e),C=pt(i+1,e),D=pt(i+1,a);P.push(...A,...B,...C,...A,...C,...D);const c=i<1?[.85,.5,.12]:Math.sin(a+.4)<0?[.72,.7,.67]:[.30,.27,.25];for(let q=0;q<6;q++)CO.push(...c)}const WN=[[.1,.26,-.16],[.5,.33,-.2],[.95,.22,-.2],[1.35,.04,-.24],[1.62,-.2,-.32]];for(const s of [1,-1])for(let i=0;i<4;i++){const [x,f,b]=WN[i],[X,F,B]=WN[i+1];P.push(s*x,.03,f,s*X,.03,F,s*X,.03,B, s*x,.03,f,s*X,.03,B,s*x,.03,b);const c=i>2?[.05,.05,.05]:i>1?[.16,.14,.13]:[.33,.29,.26];for(let q=0;q<6;q++){const e=q===2||q>3?.6:1;CO.push(c[0]*e,c[1]*e,c[2]*e)}}for(const s of [1,-1]){P.push(0,.03,-.34,s*.16,.03,-.72,0,.03,-.66);CO.push(.3,.27,.25,.1,.09,.09,.1,.09,.09)}
 // a body and two swept wings
 g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('color',new T.Float32BufferAttribute(CO,3));
 const u={value:0},m=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide});m.onBeforeCompile=q=>{q.uniforms.bt=u;q.vertexShader='uniform float bt;\n'+q.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nfloat ph=float(gl_InstanceID)*1.7,fl=sin(bt*(7.+mod(ph,2.))+ph),ax=abs(position.x);transformed.y+=ax*fl*.45+max(0.,ax-.85)*sin(bt*7.+ph-1.)*.3;')};
 const M=new T.InstancedMesh(g,m,n);M.frustumCulled=false;const o=new T.Object3D(),seed=[...Array(n)].map((_,i)=>[Math.sin(i*91.7)*.5+.5,Math.sin(i*47.3)*.5+.5,Math.sin(i*13.1)*.5+.5]);let t=0,az=null;
 return {M,step(d,scn,show){if(M.parent!==scn)scn.add(M);M.visible=show;if(!show)return;t+=d;u.value=t;
  // the flocks keep to the part of the sky ahead of the view
  cam.getWorldDirection(o.position);const a=Math.atan2(o.position.x,o.position.z);if(az===null)az=a;let da=a-az;da=Math.atan2(Math.sin(da),Math.cos(da));az+=da*Math.min(1,d*.6);
  for(let i=0;i<n;i++){const f=i%3,k=Math.floor(i/3),s=seed[i],ph=(t*(.022+f*.006)+f*.37)%1,off=(ph-.5)*1.7+[-.28,.12,.4][f],R0=62+f*48,row=Math.ceil(k/2),side=k%2?1:-1;
   const x=cam.position.x+Math.sin(az+off)*(R0+row*3.2)+side*row*2.4+s[0]*2,z=cam.position.z+Math.cos(az+off)*(R0+row*3.2)+side*row*1.2+s[1]*2,y=15+f*10+Math.sin(t*.5+f*2+k*.4)*2.5+s[2]*1.5;
   o.position.set(x,y,z);o.rotation.set(0,az+off+Math.PI/2,Math.sin(t*.4+f)*.12);o.scale.setScalar(1.25+s[0]*.35);o.updateMatrix();M.setMatrixAt(i,o.matrix)}M.instanceMatrix.needsUpdate=true}}})();
/* ---------- trees with real branching: trunk, limbs, twigs and many small leaf clumps ---------- */
const growTree=(o)=>{const V=(x,y,z)=>new T.Vector3(x,y,z),wood=[],leaves=[];let R0=o.seed;const rr=()=>(R0=(R0*16807)%2147483647)/2147483647;
 const limb=(a,b,r0,r1,seg)=>{const d=b.clone().sub(a),L=d.length(),g=new T.CylinderGeometry(r1,r0,L,seg,1,true);g.translate(0,L/2,0);g.applyQuaternion(new T.Quaternion().setFromUnitVectors(V(0,1,0),d.normalize()));g.translate(a.x,a.y,a.z);wood.push([g,'#6b5640'])};
 const clump=(c,n,rad,size)=>{for(let i=0;i<n;i++){const u=rr()*2-1,a=rr()*6.283,s=Math.sqrt(1-u*u),q=Math.cbrt(rr())*rad;leaves.push({p:V(c.x+Math.cos(a)*s*q,c.y+u*q*.7,c.z+Math.sin(a)*s*q),w:size*(.75+rr()*.5),sh:rr()})}};
 const top=V((rr()-.5)*.25,o.trunk,(rr()-.5)*.25);limb(V(0,-.2,0),top,o.r*1.25,o.r*.7,7);
 const grow=(from,dir,len,r,depth)=>{const mid=from.clone().addScaledVector(dir,len*.55).add(V((rr()-.5)*len*.18,(rr()-.3)*len*.16,(rr()-.5)*len*.18)),end=mid.clone().addScaledVector(dir,len*.45).add(V(0,len*o.lift,0));
  limb(from,mid,r,r*.72,depth?5:4);limb(mid,end,r*.72,r*.4,depth?5:4);
  if(depth>0){for(let i=0;i<o.kids;i++){const a=rr()*6.283,d2=dir.clone().add(V(Math.cos(a)*o.spread,(rr()-.25)*o.spread,Math.sin(a)*o.spread)).normalize();grow(i?mid.clone().lerp(end,rr()):end,d2,len*(.58+rr()*.14),r*.45,depth-1)}}
  else clump(end,o.per,o.cr,o.size)};
 for(let i=0;i<o.limbs;i++){const a=i*2.39996+rr()*.6,up=o.up0+(i/o.limbs)*o.up1,d=V(Math.cos(a)*(1-up*.6),up,Math.sin(a)*(1-up*.6)).normalize();grow(top.clone().multiplyScalar(1-rr()*.18),d,o.len*(.8+rr()*.35),o.r*.55,1)}
 grow(top,V(0,1,0),o.len*.9,o.r*.6,1);
 // leaf cards, shaded darker inside and below, lit as one rounded crown
 let cy=0;for(const l of leaves)cy+=l.p.y;cy/=leaves.length;const RX=Math.max(...leaves.map(l=>Math.hypot(l.p.x,l.p.z))),RY=Math.max(...leaves.map(l=>Math.abs(l.p.y-cy)));
 const card=leaves.map(l=>{const nx=l.p.x/RX,ny=(l.p.y-cy)/RY,nz=l.p.z/RX,outw=Math.min(1,Math.hypot(nx,ny,nz)),sh=mix(.5,1.15,sm(-1,.8,ny))*(.62+.38*outw)*(.84+l.sh*.32);return {x:l.p.x,y:l.p.y,z:l.p.z,w:l.w,h:l.w,nx:nx*1.1,ny:ny*.8+.35,nz:nz*1.1,a:(l.sh-.5)*1.7,b:l.sh*37%6.283,g:l.sh*91%6.283,c:o.col.map(c=>c*sh)}});
 return [join(wood.map(([g,c])=>[g,c,0,0,0])),cards(card)]};
{const mA=windy(leafM(tAsh),1),mL=windy(leafM(tLeaf),1),mN=windy(leafM(tNeed),1),mF=windy(leafM(tFrond),1),mB=windy(leafM(tBan),1),mT=windy(leafM(tTuft,{alphaTest:.35}),2);if(mK!==mV)windy(mK,0);
 const lobes=(list,size,col)=>{const G=list.map(([n,x,y,z,rx,ry])=>{const g=crown(n,y,rx,ry,size,col.map(c=>c*(.86+rnd()*.24)));g.translate(x,0,z);const p=g.attributes.position,q=g.attributes.normal,v=new T.Vector3();for(let i=0;i<p.count;i++){v.set(p.getX(i)/2.4,(p.getY(i)-4)/2.2,p.getZ(i)/2.4).multiplyScalar(.9).add(new T.Vector3(q.getX(i),q.getY(i),q.getZ(i)).multiplyScalar(.55)).normalize();q.setXYZ(i,v.x,v.y,v.z)}return g});
  const o=new T.BufferGeometry();for(const k of ['position','normal','uv','color']){const a=G.flatMap(g=>Array.from(g.attributes[k].array));o.setAttribute(k,new T.Float32BufferAttribute(a,k==='uv'?2:3))}return o};
 const oak0=[limb([[0,1.5,0,0,0,3.200,.15,.27],[.45,3.35,.1,.1,-.6,1.7,.07,.13],[-.45,3.3,.2,.2,.65,1.7,.07,.13],[0,3.4,-.45,-.6,0,1.7,.07,.13]]),lobes([[34,0,5.0,0,1.5,1.15],[22,1.45,4.25,.35,1.05,.85],[22,-1.4,4.1,-.45,1.05,.85],[20,.25,4.05,1.35,1.0,.8],[20,-.2,4.3,-1.4,1.0,.8]],1.6,[.34,.45,.17])];
 const oak=growTree({seed:91,trunk:2.3,r:.24,limbs:6,len:1.55,up0:.15,up1:.6,lift:.12,spread:.85,kids:2,per:11,cr:.62,size:.82,col:[.36,.47,.18]});
 const ash0=[limb([[0,2,0,0,0,4.4,.11,.2],[.3,4,.1,.1,-.4,1.6,.05,.1],[-.3,4.2,0,0,.45,1.6,.05,.1]]),lobes([[26,0,6.7,0,.95,1.1],[24,.75,5.3,.3,.95,1.0],[24,-.7,5.0,-.35,.95,1.0],[20,.1,4.4,.8,.85,.8],[18,-.1,5.7,-.75,.85,.9]],1.45,[.42,.5,.19])];
 const ash=growTree({seed:37,trunk:3.1,r:.18,limbs:5,len:1.35,up0:.45,up1:.5,lift:.2,spread:.6,kids:2,per:10,cr:.55,size:.78,col:[.45,.53,.2]});
 const cyp=[limb([[0,.7,0,0,0,1.700,.12,.17]]),crown(70,4.6,.95,4.1,1.25,[.15,.27,.12],y=>y>0?1-.8*y:1+.25*y)];
 const bush=[null,crown(30,.55,.95,.62,.95,[.27,.35,.13])];
 const tr=[];for(let k=0;k<8;k++)tr.push([cyl(.14-.006*k,.17-.006*k,.95,8),k%2?'#8a7657':'#77664b',.028*k*k,.45+.9*k,0,0,0,-.055*k]);tr.push([new T.SphereGeometry(.3,8,6),'#6d6a3a',1.5,7.15,0]);
 const fr=(n,len,w,y,col,x=0,dr=[.55,1.35],up=.8)=>{const l=[];for(let i=0;i<n;i++)l.push([{a:i*2.4,r0:.05,up:up+rnd()*.2,dr:mix(dr[0],dr[1],i/n)+rnd()*.12},len*(.85+rnd()*.25),w,y,col.map(c=>c*mix(1.1,.7,i/n))]);const g=leafy(l);g.translate(x,0,0);return g};
 const join0=G=>{const o=new T.BufferGeometry();for(const k of ['position','normal','uv','color']){const a=G.flatMap(g=>Array.from(g.attributes[k].array));o.setAttribute(k,new T.Float32BufferAttribute(a,k==='uv'?2:3))}return o};
 const palmT=(()=>{const g=new T.CylinderGeometry(1,1,1,9,26,true),p=g.attributes.position;for(let i=0;i<p.count;i++){const f=p.getY(i)+.5,y=f*7.35,ring=1+.07*(Math.round(f*26)%2),rad=(.115+.075*Math.pow(1-f,2.2)+.05*Math.exp(-f*22))*ring;p.setXYZ(i,p.getX(i)*rad+1.5*f*f,y-.05,p.getZ(i)*rad)}g.computeVertexNormals();return g})();
 const palm=[palmT,join0([fr(22,3.700,1.000,7.3,[.33,.43,.14],1.500,[.5,1.5],.85),fr(16,2.900,.8,7.4,[.4,.5,.16],1.500,[.1,.7],1.5),fr(9,2.600,.7,6.95,[.36,.3,.14],1.500,[1.5,2.3],.1)])];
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
 veg={oak,palm,banana,bush,tuft,ash,cyp,mA,mN,mL,mF,mB,mT};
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
{const W=['AARU CARGAME','KESTREL GT','ZEPHYR X','BISON V8'],bg=['#ff4a2e','#f1f3f1','#0b4a55','#f2b400'],fg=['#fff','#0b3038','#fff','#1b1300'];W.forEach((t,k)=>{const m=mat({roughness:.6,side:T.DoubleSide,map:tex(cv(1024,128,(g,w,h)=>{g.fillStyle=bg[k];g.fillRect(0,0,w,h);g.fillStyle=fg[k];g.font='italic 800 92px Saira,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(t,w/2,h/2+6)}))}),L=[];
 for(let i=k*5;i<N;i+=20)if(Math.abs(K[i])<.007&&noise(i*.02,5)>.42)for(const s of [-1,1])L.push({x:P[i].x-Math.cos(TH[i])*s*(WALL+1.500),y:P[i].y+1.42,z:P[i].z+Math.sin(TH[i])*s*(WALL+1.500),r:TH[i]+s*Math.PI/2});many(new T.PlaneGeometry(8.500,1.060),m,L)})}
// start gantry, line and stand
const bulbs=[];
{const y=P[0].y,D='#1b2224';add(join([[box(.5,7.5,.5),D,-13.2,y+3.2,0],[box(.5,7.5,.5),D,13.2,y+3.2,0],[box(27,1.7,.7),D,0,y+6.6,0]]),mV,1);
 const face=tex(cv(1024,90,(g,w,h)=>{g.fillStyle='#ff4a2e';g.fillRect(0,0,w,h);g.fillStyle='#fff';g.font='800 62px Saira,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText('AARU CARGAME',w/2,h/2+4)}));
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
const REAL=(()=>{const M=window.CARM;const un=(b,A2)=>{const s=atob(b),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return new A2(u.buffer)},memo={};
const geo=(o,mir)=>{const p=Float32Array.from(un(o.p,Int16Array),v=>v*1e-4),n=Float32Array.from(un(o.n,Int8Array),v=>v/127),i=Array.from(o.v<65536?un(o.i,Uint16Array):un(o.i,Uint32Array));if(mir){for(let k=0;k<p.length;k+=3){p[k]*=-1;n[k]*=-1}for(let k=0;k<i.length;k+=3){const a=i[k];i[k]=i[k+1];i[k+1]=a}}const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));g.setAttribute('normal',new T.BufferAttribute(n,3));g.setIndex(i);return g};
const kit=l=>{if(memo[l])return memo[l];const S2=M[l],o={};for(const k in S2)o[k]=geo(S2[k]);const WC={wrim:'#dfe3e6',wrimd:'#17191b',wdisc:'#9aa0a4',wtyre:'#141517'},wh=m=>join(Object.keys(WC).map(k=>[geo(S2[k],m),WC[k]]));o.wL=wh(0);o.wR=wh(1);o.cL=geo(S2.wcal);o.cR=geo(S2.wcal,1);
 // the part of the bonnet a driver sees
 const keep=(g)=>{const p=g.attributes.position,a=g.index.array,i=[];for(let k=0;k<a.length;k+=3){const z=Math.min(p.getZ(a[k]),p.getZ(a[k+1]),p.getZ(a[k+2])),y=Math.min(p.getY(a[k]),p.getY(a[k+1]),p.getY(a[k+2]));if(z>1.150&&y>.6)i.push(a[k],a[k+1],a[k+2])}const h=new T.BufferGeometry();h.setAttribute('position',g.attributes.position);h.setAttribute('normal',g.attributes.normal);h.setIndex(i);return h};o.hood=keep(o.paint1);
 o.pilot=join([[new T.SphereGeometry(.118,20,14),'#e9ecee',0,.94,.5,0,0,0,.95,1,1.080],[new T.SphereGeometry(.121,20,8,0,6.3,1.150,.62),'#0b0d10',0,.94,.512,.1,0,0,.95,1,1.070],[box(.4,.3,.2),'#1c2a3a',0,.68,.42,-.25],[cyl(.045,.04,.36,10),'#1c2a3a',.2,.66,.62,1.200,0,-.25],[cyl(.045,.04,.36,10),'#1c2a3a',-.2,.66,.62,1.200,0,.25]]);return memo[l]=o};
return {kit,get wheel(){return M.wheel}}})();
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
/* Where the pipes end, measured on every model: x, height, depth (and the way it points). Electric cars have no silencer, so no fire. */
const EXH={0:[[.575,.3,-2.06],[-.575,.3,-2.06]],1:[[.25,.665,-2.1],[-.25,.665,-2.1]],2:[[.41,.335,-2]],3:[[.3,.29,-2.27],[-.305,.29,-2.27]],5:[[.45,.335,-2.3],[-.455,.335,-2.3]],6:[[.515,.46,-2]],7:[[.5,.375,-2.67],[-.49,.375,-2.67]],8:[[.5,.36,-1.97],[-.5,.36,-1.97]],9:[[.585,.31,-2.34],[-.585,.31,-2.34]],
 10:[[.3,.24,-1.34]],11:[[.7,.42,-4.78]],12:[[.47,.42,-3.86]],13:[[-.44,.25,-2.3]],14:[[.45,.335,-2.3],[-.455,.335,-2.3]],15:[[0,.34,-1.85]],17:[[.207,.59,-.66]],18:[[.068,.905,-.915,.2],[-.068,.905,-.915,.2]],19:[[.1,.515,-2.23],[-.1,.515,-2.23]],20:[[.165,.35,-2.11],[.065,.35,-2.11],[-.065,.35,-2.11],[-.165,.35,-2.11]],
 21:[[.53,.345,-2.42],[.4,.345,-2.42],[-.4,.345,-2.42],[-.53,.345,-2.42]],23:[[.515,.385,-2.33],[.4,.385,-2.33],[-.4,.385,-2.33],[-.515,.385,-2.33]],24:[[.43,.345,-2.03],[-.43,.345,-2.03]],25:[[.525,.375,-2.4],[-.515,.375,-2.4]],26:[[.56,.32,-2.66],[-.56,.32,-2.66]],27:[[.62,.38,-2.3],[-.62,.38,-2.3]],28:[[.1,.52,-2.57],[-.1,.52,-2.57]],
 29:[[.165,.35,-2.11],[.065,.35,-2.11],[-.065,.35,-2.11],[-.165,.35,-2.11]],30:[[.1,.515,-2.23],[-.1,.515,-2.23]],31:[[.56,.45,-2.57],[-.56,.45,-2.57]],32:[[.56,.45,-2.81],[-.56,.45,-2.81]],33:[[.6,.37,-2.74],[-.6,.37,-2.74]],34:[[.42,.245,-1.69],[-.42,.245,-1.69]],35:[[.43,.32,-2.08],[-.43,.32,-2.08]]};
// models that came without a visible pipe get one: radius and length
const PIPE={8:[.046,.2],10:[.024,.3],11:[.05,.5],12:[.055,.5],27:[.036,.45],33:[.036,.45]};
const FIRE=(()=>{const T0={value:0},G={},NZ='float h2(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float vn(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h2(i),h2(i+vec2(1,0)),f.x),mix(h2(i+vec2(0,1)),h2(i+vec2(1,1)),f.x),f.y);}',BD='{float bz=max(0.,-m.z-4.);m.xy+=bend*bz*bz;}';let mC=null;
 // small turbulent puffs that are born at the pipe, stretch, break up and burn out: white-blue gas first, then yellow, orange, dark red
 const puffs=u=>new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.CustomBlending,blendSrc:T.OneFactor,blendDst:T.OneMinusSrcAlphaFactor,uniforms:u,vertexShader:`attribute vec3 dv;attribute vec4 e;uniform float t,on,H,len,rad;uniform vec2 bend;varying float a,sd;varying float al;
void main(){a=fract(e.x+t*(3.1+e.y*1.3));sd=e.y*37.+floor(e.x+t*(3.1+e.y*1.3))*3.7;float L=len*on*(.82+.18*sin(t*37.+e.y*6.)+.12*sin(t*61.));vec3 p=position+dv*(a*L);float w=a*a;p.xy+=vec2(cos(e.z),sin(e.z))*rad*(.35*(1.-a)+1.5*w)*e.w+vec2(sin(t*27.+sd+a*6.),cos(t*22.+sd*1.7+a*5.))*w*.075*L;p.y+=w*.07*L;
 float s=rad*mix(2.3,5.4,smoothstep(0.,.42,a))*(1.-.62*smoothstep(.45,1.,a))*(.8+.4*e.w)*mix(.6,1.,on);al=on*smoothstep(0.,.05,a)*pow(1.-a,1.15);vec4 m=modelViewMatrix*vec4(p,1.);`+BD+`gl_PointSize=min(s*H/max(.4,-m.z),420.);gl_Position=projectionMatrix*m;}`,
  fragmentShader:'varying float a,sd,al;uniform float t,hdr,off;'+NZ+`void main(){float b=off+(1.-off)*a;vec2 p=gl_PointCoord-.5;float r=length(p)*2.;if(r>1.)discard;float c=cos(sd),s=sin(sd);vec2 q=mat2(c,-s,s,c)*p*4.2+vec2(sd,-t*5.);float n=vn(q)*.55+vn(q*2.3+1.7)*.3+vn(q*4.9)*.15;float d=smoothstep(.12,.82,(1.-r)*1.15+(n-.5)*mix(.5,1.5,a))*al;
 vec3 k=mix(vec3(.42,.66,1.),vec3(1.,.93,.72),smoothstep(.05,.2,b));k=mix(k,vec3(1.,.62,.16),smoothstep(.2,.42,b));k=mix(k,vec3(1.,.27,.03),smoothstep(.4,.68,b));k=mix(k,vec3(.42,.05,.01),smoothstep(.7,1.,b));k*=.55+.9*n;
 vec3 o=mix(k,pow(k,vec3(2.2))*mix(5.5,1.6,b),hdr);gl_FragColor=vec4(o*d,d*mix(.18,.5,b));}`});
 // the hard blue jet right at the pipe, with the bright knots of a fast gas stream
 const jet=u=>new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:T.AdditiveBlending,uniforms:u,vertexShader:'attribute float v;uniform float t,on,len;uniform vec2 bend;varying float y,f;attribute vec3 ax;attribute vec3 o;void main(){y=v;vec3 p=o+(position-o)*(1.+.08*sin(t*70.+v*9.))+ax*v*len*.42*on*(.9+.1*sin(t*53.));vec4 m=modelViewMatrix*vec4(p,1.);f=abs(dot(normalize(normalMatrix*normal),normalize(-m.xyz)));'+BD+'gl_Position=projectionMatrix*m;}',fragmentShader:'varying float y,f;uniform float t,on,hdr;void main(){float k=.55+.45*pow(.5+.5*cos(y*22.-.6),3.);vec3 c=mix(vec3(.35,.6,1.),vec3(.95,.98,1.),k*(1.-y));float a=on*pow(f,1.4)*(1.-y)*(1.-y)*k*1.1;gl_FragColor=vec4(mix(c,pow(c,vec3(2.2))*4.,hdr),a);}'});
 const geo=(i,L)=>G[i]??=(()=>{const N=L.length>2?28:40,P=[],D=[],E=[],JP=[],JN=[],JV=[],JA=[],JO=[],JI=[],r=i===17||i===18?.03:L.length>2?.032:.04;L.forEach(([x,y,z,up=0],j)=>{const q=Math.hypot(1,up),d=[0,up/q,-1/q];for(let k=0;k<N;k++){P.push(x,y,z);D.push(...d);E.push(k/N,Math.random(),Math.random()*6.283,.4+Math.random()*.8)}
   const b=JP.length/3;for(let a=0;a<=12;a++)for(let v=0;v<=6;v++){const A=a/12*6.283,R=r*(.95-.75*(v/6)**1.6);JP.push(x+Math.cos(A)*R,y+Math.sin(A)*R,z);JN.push(Math.cos(A),Math.sin(A),0);JV.push(v/6);JA.push(...d);JO.push(x,y,z)}for(let a=0;a<12;a++)for(let v=0;v<6;v++){const q=b+a*7+v;JI.push(q,q+7,q+1,q+1,q+7,q+8)}});
  const F=(o,n,a,s)=>o.setAttribute(n,new T.Float32BufferAttribute(a,s)),g=new T.BufferGeometry(),h=new T.BufferGeometry();F(g,'position',P,3);F(g,'dv',D,3);F(g,'e',E,4);F(h,'position',JP,3);F(h,'normal',JN,3);F(h,'v',JV,1);F(h,'ax',JA,3);F(h,'o',JO,3);h.setIndex(JI);return {g,h,r}})();
 const make=(k,b)=>{const i=KIT.indexOf(k),g=new T.Group();g.visible=false;g.userData.i=i;const L=EXH[i],p=PIPE[i];if(L&&p){mC??=[mat({color:0xb9bdc1,roughness:.24,metalness:.95,side:T.DoubleSide}),mat({color:0x070707,roughness:1})];for(const [x,y,z] of L){const c=new T.Mesh(new T.CylinderGeometry(p[0],p[0],p[1],18,1,true),mC[0]);c.rotation.x=Math.PI/2;c.position.set(x,y,z+p[1]/2);c.castShadow=true;const q=new T.Mesh(new T.CircleGeometry(p[0]*.96,18),mC[1]);q.rotation.y=Math.PI;q.position.set(x,y,z+.05);b.add(c,q)}}b.add(g);return g};
 // built the first time it burns, so it never gets mixed up with the body
 const light=(m)=>{const i=m.fl.userData.i,L=EXH[i];if(!L)return m.fire={none:1,on:0};const q=geo(i,L),big=i===11||i===12,u={t:T0,on:{value:0},H:puff.m.uniforms.H,hdr:puff.m.uniforms.hdr,bend:puff.m.uniforms.bend,len:{value:(i===17||i===18?.72:big?1.15:L.length>2?1.15:1.45)},rad:{value:q.r*(big?1.5:1)},off:{value:0}},a=new T.Points(q.g,puffs(u)),b=new T.Mesh(q.h,jet(u));a.frustumCulled=b.frustumCulled=false;a.renderOrder=5;b.renderOrder=4;m.fl.add(b,a);return m.fire={u,on:0}};
 // a car on fire: tongues from the bonnet, the wheel arches and the cabin
 const blaze=()=>{const P=[],D=[],E=[],N=84;for(let k=0;k<N;k++){const z=-.5+Math.random()*2.4,x=(Math.random()*2-1)*.72;P.push(x,(z>.7?.62:.95)+Math.random()*.22,z);D.push(x*.12,.96,-.28);E.push(Math.random(),Math.random(),Math.random()*6.283,.4+Math.random())}const g=new T.BufferGeometry();for(const [n,a,s] of [['position',P,3],['dv',D,3],['e',E,4]])g.setAttribute(n,new T.Float32BufferAttribute(a,s));
  const u={t:T0,on:{value:0},H:puff.m.uniforms.H,hdr:puff.m.uniforms.hdr,bend:puff.m.uniforms.bend,len:{value:1.35},rad:{value:.13},off:{value:.2}},o=new T.Points(g,puffs(u));o.material.vertexShader=o.material.vertexShader.replace('t*(3.1+e.y*1.3)','t*(1.1+e.y*.7)').replace('t*(3.1+e.y*1.3)','t*(1.1+e.y*.7)');o.frustumCulled=false;o.renderOrder=5;o.visible=false;return {o,u,car:null,t:0}};
 return {make,blaze,tick(){T0.value=clock%600},step(m,on,show,dt){T0.value=clock%600;if(!on&&!m.fire)return;const f=m.fire||light(m);if(f.none)return;f.on+=((on?1:0)-f.on)*(1-Math.exp(-(on?13:9)*Math.min(dt||.016,.05)));f.u.on.value=f.on;m.fl.visible=show&&f.on>.03}}})();
const mFlame=new T.MeshBasicMaterial({vertexColors:true,transparent:true,opacity:.85,blending:T.AdditiveBlending,depthWrite:false,fog:false}),mStripe=mat({color:0xf3f1ea,roughness:.4});
const paintMat=(col,map)=>{const m=new T.MeshPhysicalMaterial({color:col,map:map||null,roughness:.4,metalness:.38,clearcoat:1,clearcoatRoughness:.035,envMapIntensity:1.150});const sU=m.userData.stk={stk:{value:null},sOn:{value:0},sA:{value:new T.Color('#fff')},sB:{value:new T.Color('#ff6a13')},zh:{value:new T.Vector4()},zr:{value:new T.Vector4()},zs:{value:new T.Vector4()},zP:{value:new T.Vector3(.9,9,-9)}};m.customProgramCacheKey=()=>'pcz'+(map?1:0);m.onBeforeCompile=q=>{bendV(q);Object.assign(q.uniforms,sU);q.vertexShader='varying vec3 vOb;varying vec3 vOn;\n'+q.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvOb=position;vOn=normal;');q.fragmentShader='varying vec3 vOb;varying vec3 vOn;uniform sampler2D stk;uniform float sOn;uniform vec3 sA,sB;uniform vec4 zh,zr,zs;uniform vec3 zP;float pk=1.,zk=1.;\nvec3 fk(vec3 p){return fract(sin(vec3(dot(p,vec3(127.1,311.7,74.7)),dot(p,vec3(269.5,183.3,246.1)),dot(p,vec3(113.5,271.9,124.6))))*43758.5453);}\n'+q.fragmentShader.replace('#include <map_fragment>',(map?'{vec4 t=texture2D(map,vMapUv);pk=clamp((t.a-.5)*2.,0.,1.);zk=t.g*1.18;diffuseColor.rgb=mix(t.rgb,diffuseColor.rgb*t.g*1.18,pk);}':'')+'diffuseColor.rgb=mix(diffuseColor.rgb,zr.rgb*zk,zr.a*pk*step(zP.y,vOb.y)*step(vOb.z,zP.x-.15));diffuseColor.rgb=mix(diffuseColor.rgb,zh.rgb*zk,zh.a*pk*step(zP.x+.05,vOb.z)*step(.55,vOb.y)*step(.4,vOn.y));diffuseColor.rgb=mix(diffuseColor.rgb,zs.rgb*zk,zs.a*pk*step(vOb.y,zP.z));if(sOn>.5){float up=step(abs(vOn.x),max(.62,abs(vOn.z)*.9))*step(.35,vOn.y),sd=step(.5,abs(vOn.x));vec2 su=up>.5?vec2(.5+vOb.z*.1953,1.-(680.+vOb.x*290.)/1024.):vec2(.5+vOb.z*sign(vOb.x)*.1953*sign(vOb.x),1.-(330.-vOb.y*205.)/1024.);if(up+sd>.5){vec4 s=texture2D(stk,su);vec3 c=s.r>.5&&s.b>.5?sA:s.g>.5&&s.b>.5&&s.r<.5?sB:s.rgb;diffuseColor.rgb=mix(diffuseColor.rgb,c,s.a*pk);}}').replace('#include <roughnessmap_fragment>','#include <roughnessmap_fragment>\nroughnessFactor=mix(.55,roughnessFactor,pk);').replace('#include <metalnessmap_fragment>','#include <metalnessmap_fragment>\nmetalnessFactor*=pk;').replace('#include <lights_physical_fragment>','#include <lights_physical_fragment>\nmaterial.clearcoat*=mix(.15,1.,pk);').replace('#include <normal_fragment_maps>','#include <normal_fragment_maps>\n{vec3 fr=fk(floor(vOb*520.));float fd=smoothstep(9.,2.500,vViewPosition.z);normal=normalize(normal+(fr-.5)*.2*fd*step(.35,fr.y));}')};return m};
const rM={};
const bdgT={},bdgRay=new T.Raycaster(),bdgP={},badge=(m,name)=>{if(!bdgT[name]){const t=(w,h,f)=>{const x=new T.CanvasTexture(cv(w,h,f));x.colorSpace=T.SRGBColorSpace;x.anisotropy=8;return mat({map:x,transparent:true,roughness:.22,metalness:.55,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4})};bdgT[name]=t(512,80,g=>{g.font='italic 800 58px Saira,sans-serif';g.textAlign='center';g.textBaseline='middle';g.letterSpacing='6px';g.lineWidth=7;g.strokeStyle='#15191c';g.strokeText(name.toUpperCase(),256,42);const q=g.createLinearGradient(0,14,0,68);q.addColorStop(0,'#fff');q.addColorStop(.5,'#aeb8bf');q.addColorStop(.52,'#f4f7f9');q.addColorStop(1,'#c3ccd2');g.fillStyle=q;g.fillText(name.toUpperCase(),256,42)});bdgT.ring??=t(128,128,g=>{g.fillStyle='#10161a';g.beginPath();g.arc(64,64,58,0,7);g.fill();g.strokeStyle='#e6ecef';g.lineWidth=9;g.beginPath();g.arc(64,64,54,0,7);g.stroke();g.lineCap='round';g.lineWidth=12;g.beginPath();g.moveTo(40,84);g.lineTo(88,44);g.stroke()})}
 m.g.updateMatrixWorld(true);const o=new T.Vector3(),d=new T.Vector3(),n=new T.Vector3(),put=(s,par,ma,w,h,y0,y1)=>{const ck=name+s,hit=bdgP[ck];if(hit!==undefined){if(hit){const q=new T.Mesh(hit.geometry,ma);q.position.copy(hit.position);q.rotation.copy(hit.rotation);q.userData.badge=1;par.add(q)}return}bdgP[ck]=null;let best=null;for(let y=y0;y>=y1;y-=.03){const c=[0,w*.42,-w*.42].map(x=>{o.set(x,y,s*6);d.set(0,0,-s);bdgRay.set(m.g.localToWorld(o),d);const k=bdgRay.intersectObjects(m.ext.slice(0,4).filter(Boolean),false)[0];return k&&{p:m.g.worldToLocal(k.point.clone()),n:Math.abs(n.copy(k.face.normal).normalize().z),ny:k.face.normal.y}});if(c.some(k=>!k))continue;const sp=Math.max(...c.map(k=>k.p.z))-Math.min(...c.map(k=>k.p.z)),sc=c[0].n-sp*5;if(!best||sc>best.sc+.03)best={sc,c}}if(!best||best.sc<.2)return;const c=best.c[0],z=s>0?Math.max(...best.c.map(k=>k.p.z)):Math.min(...best.c.map(k=>k.p.z)),q=new T.Mesh(new T.PlaneGeometry(w,h),ma);q.position.set(0,c.p.y,z+s*.012);q.rotation.set(0,s>0?0:Math.PI,0);q.rotation.x=(s>0?-1:1)*Math.min(.6,Math.acos(Math.min(1,c.n)))*(Math.sign(c.ny)||1);if(s<0)q.rotation.order='YXZ';q.userData.badge=1;par.add(q);bdgP[ck]=q};
 if(name!=='Yak 4x4')put(-1,m.ext[5],bdgT[name],.62,.097,name==='Bison V8'?.66:1.02,.5);put(1,m.ext[4],bdgT.ring,.13,.13,.86,.45);return m};
const makeReal=(ki,col,no,lo)=>{const k=KIT[ki],o=REAL.kit(lo?'lo':'hi'),g=new T.Group(),b=new T.Group();g.rotation.order='YXZ';if(!rM.black){Object.assign(rM,{black:mat({color:0x0c0d0f,roughness:.62,side:T.DoubleSide}),inner:mat({color:0x17191c,roughness:.82,side:T.DoubleSide,envMapIntensity:.7}),metal:mat({color:0xb9bfc3,roughness:.16,metalness:.95,side:T.DoubleSide}),cal:mat({color:0xb81410,roughness:.35}),glass:bendy(new T.MeshPhysicalMaterial({color:0x0b1114,roughness:.03,metalness:.1,transparent:true,opacity:.46,envMapIntensity:1.500,side:T.DoubleSide})),wheel:mat({vertexColors:true,roughness:.34,metalness:.42,side:T.DoubleSide}),carbon:mat({color:0x15181b,roughness:.3,metalness:.35,side:T.DoubleSide}),seat:mat({color:0x8d1410,roughness:.55,side:T.DoubleSide})})}
 const paint=paintMat(col);paint.side=T.DoubleSide;const M=(ge,m,sh=1)=>{const q=new T.Mesh(ge,m);q.castShadow=!!sh;b.add(q);return q};
 M(o.paint1,paint);const cab=M(o.glass,rM.glass,0);cab.renderOrder=2;M(o.black,rM.black);M(o.paint2,rM.carbon);M(o.head,mat({color:0xe8eef2,roughness:.1,emissive:0xf2f6ff,emissiveIntensity:.9}),0);const tail=mat({color:0x5a0906,roughness:.2,emissive:0xff1606,emissiveIntensity:.6});M(o.tail,tail,0);M(o.metal,rM.metal);M(o.inner,rM.inner);M(o.trimc,rM.seat);M(o.pilot,mIn).userData.pilot=1;
 const hood=new T.Mesh(o.hood,paint);hood.visible=false;b.add(hood);const fl=FIRE.make(k,b);
 const wh=[];for(const z of k.AX)for(const s of [1,-1]){const h=new T.Group(),w=new T.Mesh(s>0?o.wL:o.wR,rM.wheel);w.castShadow=true;h.position.set(s*k.TR,k.WR+.012,z);h.add(w,new T.Mesh(s>0?o.cL:o.cR,rM.cal));g.add(h);wh.push([h,w,z>0])}
 const bl=new T.Mesh(new T.PlaneGeometry(3.1,5.500),mBlob);bl.rotation.x=-Math.PI/2;bl.position.set(0,.05,.2);bl.renderOrder=1;g.add(bl);g.add(b);const ext=b.children.filter(q=>q!==hood&&q!==fl);scene.add(g);return {ext,hood,k,fl,g,b,cab,wh,tail,paint,roll:0,pit:0,rv:0,pv:0,spin:0}};
const makeCar=(ki,col,no,lo)=>{pvPrep(ki);if(KIT[ki].bike)return makeBike(ki,col);const m=dress(KIT[ki].sc?makeSC(ki,col):KIT[ki].pv?makePV(ki,col):KIT[ki].pc!=null?makePC(ki,col,no,lo):makeCar0(ki,col,no,lo),ki,no===7);if(no===7)window.__ws?.look(m,ki);return m};
const makeCar0=(ki,col,no,lo)=>{const k=KIT[ki],q0=k.g||(k.g=build(k)),g=new T.Group(),b=new T.Group();g.rotation.order='YXZ';if(k.real)return makeReal(ki,col,no,lo);const paint=paintMat(col);
 const M=(ge,m)=>{const o=new T.Mesh(ge,m);o.castShadow=true;b.add(o);return o};M(q0.body,[paint,mBlack,mStripe]);const cab=M(q0.cab,[paint,mGlass]);M(q0.trim,mTrim);M(q0.skin,paint);
 M(q0.head,mat({color:0xdfe8ee,roughness:.1,emissive:0xfff3da,emissiveIntensity:.9}));const tail=mat({color:0x5a0906,roughness:.3,emissive:0xff1606,emissiveIntensity:.6});M(q0.tail,tail);const fl=FIRE.make(KIT[8],b);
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
const ENG={'Kestrel GT':[7800,850,6,.12,.55,1.05,'gv8',1.04],'Zephyr X':[9000,1000,7,.05,.65,1.03,'v12',1.06],'Ridge RS':[7200,900,6,.16,.5,1.06,'tsu',1.12],'Bison V8':[6200,700,6,.2,.25,1.12,'bv8',.8],'Ion E':[16000,0,1,0,0,1.04,'ev',1],'Monarch S':[6500,700,8,.1,.35,1.16,'bi6',.86],'Yak 4x4':[5500,700,5,.26,.2,1.1,'sz',.72],'Comet 68':[6000,800,4,.3,.2,1.06,'ctv',.7],'Aurora One':[8600,950,8,.05,.6,1.04,'tsp',1],'Varuna S6':[7000,800,6,.09,.45,1.07,'i6',1]};
const gearing=k=>{const E=ENG[k.n]||ENG['Kestrel GT'],[red,idle,ng,sft,tq,ov,fam,pit]=E,vm=Math.cbrt(k.P/k.D)*ov,v1=Math.min(ng<5?20:ng<6?14.5:17,vm*.3),GR=[0];if(ng===1)GR.push(vm);else for(let i=0;i<ng;i++){const t=i/(ng-1);GR.push(v1*Math.pow(vm/v1,Math.pow(t,.86)))}Object.assign(k,{red,idle,ng,sft,tq,fam,pit,GR})};
for(const [n,v] of [['Aurora One',420],['Zephyr X',385],['Kestrel GT',318],['Monarch S',305],['Varuna S6',290]])for(const L of [KIT,KIT0]){const k=L.find(q=>q.n===n);if(k)k.D=k.P/Math.pow(v/3.6,3)}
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
  if(!S2.inner&&c.fit){const [sx,sy,sz,dy,dz]=c.fit;o.inner=geo(D.inner[l].inner,0,p=>{for(let k=0;k<p.length;k+=3){p[k]*=sx;p[k+1]=p[k+1]*sy+dy;p[k+2]=p[k+2]*sz+dz}})}
  // the part of the bonnet that the driver sees
  {const q=o.paint.attributes.position,a=o.paint.index.array,i=[];for(let k=0;k<a.length;k+=3){if(Math.min(q.getZ(a[k]),q.getZ(a[k+1]),q.getZ(a[k+2]))>c.zW+.1&&Math.min(q.getY(a[k]),q.getY(a[k+1]),q.getY(a[k+2]))>.5)i.push(a[k],a[k+1],a[k+2])}const h=new T.BufferGeometry();for(const n in o.paint.attributes)h.setAttribute(n,o.paint.attributes[n]);h.setIndex(i);o.hood=h;let y=.8;for(const v of i)if(q.getZ(v)>c.zW+.2)y=Math.max(y,q.getY(v));KIT[ki].bc=[Math.min(y,1.4)+.2,c.zW+.15]}
  o.wheels=wheelOf(c,l);const [sx,sy,sz]=c.seat;o.pilot=join([[new T.SphereGeometry(.112,18,12),'#e9ecee',-sx,sy+.56,sz-.02,0,0,0,.95,1,1.08],[new T.SphereGeometry(.115,18,8,0,6.3,1.15,.62),'#0b0d10',-sx,sy+.56,sz-.008,.1,0,0,.95,1,1.07],[box(.38,.42,.2),'#22384e',-sx,sy+.2,sz-.12,-.2],[cyl(.045,.04,.36,10),'#22384e',-sx+.18,sy+.2,sz+.12,1.2,0,-.25],[cyl(.045,.04,.36,10),'#22384e',-sx-.18,sy+.2,sz+.12,1.2,0,.25]]);
  if(EXTRA[ki]){const e=EXTRA[ki](o);if(e.k.length)o.ex=join(e.k);for(const g of [o.ex,e.p&&join(e.p)])if(g){const q=g.attributes.position;for(let v=0;v<q.count;v++)if(q.getZ(v)>c.zW+.1&&q.getY(v)<1.5)KIT[ki].bc[0]=Math.max(KIT[ki].bc[0],q.getY(v)+.12)}if(e.p)o.exP=join(e.p)}
  {const g=o.paint;g.computeBoundingBox();o.bb=g.boundingBox}return memo[id]=o};
 const wheelOf=(c,l)=>{const mk=(w,r)=>{const col=c.rim?new T.Color(c.rim):null;if(c.wt==='aero'||c.wt==='mud')return [1,-1].map(s=>[OWNW[c.wt](r,w,s),null]);const Q=D.wheels[c.wt][l],f=(p,n)=>{for(let k=0;k<p.length;k+=3){p[k]*=w;p[k+1]*=r;p[k+2]*=r}};return [0,1].map(m=>{const g=geo(Q.wheel,m,f);if(col){const a=g.attributes.color;for(let i=0;i<a.count;i++)if(a.getX(i)>.05&&a.getX(i)<a.getZ(i)*1.6)a.setXYZ(i,a.getX(i)*col.r*1.5,a.getY(i)*col.g*1.5,a.getZ(i)*col.b*1.5)}return [g,geo(Q.cal,m,f)]})};return {f:mk(c.ww,c.WR),r:mk(c.wwr||c.ww,c.WRr||c.WR)}};
 return {kit,D,texOf}})();
// wheels of our own: a covered aero wheel and a steel off-road wheel on a chunky tyre
const hqW=(r,w,s,t,o)=>{const V=(x,y)=>new T.Vector2(x,y),hw=w/2,N=48,rz=-s*Math.PI/2,L=[],
 rim={truck:.6,bus:.6,auto:.56,mud:.6,alloy:.69,six:.69,ten:.7,mesh:.71,dish:.72}[t],silver=o?.rim||{truck:'#aeb4b8',bus:'#c2c7ca',auto:'#b9bec2',mud:'#c5cacd'}[t]||'#d3d8db';
 const lathe=(pts,col,off=0)=>L.push([new T.LatheGeometry(pts.map(p=>V(...p)),N),col,s*off,0,0,0,0,rz]);
 // tyre: bead, bulging sidewall, shoulder, tread face
 lathe([[r*rim,-hw*.78],[r*(rim+.07),-hw*.98],[r*.86,-hw*1.06],[r*.945,-hw*.97],[r*.985,-hw*.8],[r,-hw*.6],[r,hw*.6],[r*.985,hw*.8],[r*.945,hw*.97],[r*.86,hw*1.06],[r*(rim+.07),hw*.98],[r*rim,hw*.78]],'#111214');
 // moulded rings on the sidewall
 for(const [k,c] of [[rim+.1,'#1d1e20'],[.86,'#232427'],[.9,'#08090a']])L.push([new T.TorusGeometry(r*k,r*.006,5,N),c,s*hw*1.055,0,0,0,Math.PI/2,0]);
 // tread: rib grooves round the tyre and cross blocks on the shoulders
 for(const x of [-.34,0,.34])L.push([new T.TorusGeometry(r*.999,r*.009,4,N),'#030303',x*w,0,0,0,Math.PI/2,0]);
 const big=t==='mud',nb=big?26:44;for(let i=0;i<nb;i++){const a=i/nb*Math.PI*2;for(const q of [1,-1]){const b=a+(q>0?Math.PI/nb:0);L.push([box(w*(big?.34:.22),r*(big?.045:.016),r*(big?.1:.05)),big?'#1a1b1c':'#1c1d1f',q*w*.33,Math.cos(b)*(r*(big?1:.997)),Math.sin(b)*(r*(big?1:.997)),b,0,0])}}
 const face=t==='truck'||t==='bus'?.3:.55;
 // inner barrel, brake disc and caliper seen through the rim
 lathe([[r*rim*.99,-hw*.75],[r*rim*.99,hw*.72]],'#303336');
 L.push([cyl(r*rim*.86,r*rim*.86,w*.05,N),'#5d6165',-s*hw*.12,0,0,0,0,Math.PI/2],[box(w*.16,r*.2,r*.34),o?.cal||'#b3201a',-s*hw*.02,r*rim*.6,-r*.12,.35,0,0],[cyl(r*rim*.97,r*rim*.97,.01,N),'#101113',-s*hw*.6,0,0,0,0,Math.PI/2]);
 // outer lip
 lathe([[r*(rim+.012),hw*.8],[r*rim*1.0,hw*.98],[r*rim*.93,hw*.93],[r*rim*.9,hw*.7]],silver);
 const at=(a,q,x)=>[s*hw*x,Math.cos(a)*r*q,Math.sin(a)*r*q];
 if(t!=='truck'&&t!=='bus'&&t!=='auto'){const n={alloy:5,mud:6,six:6,ten:10,mesh:12,dish:5}[t],x=t==='dish'?.34:.7,arm=(m,wd,d,xx)=>L.push([box(w*d,r*rim*.82,r*wd),silver,...at(m,rim*.57,xx),m,0,0]);
  for(let i=0;i<n;i++){const a=i/n*Math.PI*2;if(t==='alloy')for(const d of [-.13,.13])arm(a+d*.55,.055,.09,x);else if(t==='mesh')for(const q of [-1,1])L.push([box(w*.06,r*rim*.86,r*.028),silver,...at(a,rim*.57,x+q*.02),a+q*.32,0,0]);else arm(a,t==='ten'?.05:t==='dish'?.15:.12,.09,x)}
  if(t==='dish'){lathe([[r*rim*.93,hw*.93],[r*rim*.84,hw*.9],[r*rim*.8,hw*.4]],silver);L.push([cyl(r*.2,r*.2,w*.1,24),silver,s*hw*.34,0,0,0,0,Math.PI/2])}
  if(t==='mesh')L.push([new T.TorusGeometry(r*rim*.55,r*.012,5,N),silver,s*hw*.72,0,0,0,Math.PI/2,0]);
  lathe([[r*.19,hw*.66],[r*.17,hw*.82],[r*.09,hw*.86],[.001,hw*.87]],silver);
  L.push([cyl(r*.055,r*.055,w*.05,20),'#15171a',s*hw*.89,0,0,0,0,Math.PI/2]);for(let i=0;i<5;i++)L.push([cyl(r*.022,r*.022,w*.06,8),'#44484c',...at(i*Math.PI*.4+.3,.125,.86),0,0,Math.PI/2])}
 else{ // pressed steel: dished disc, hand holes, hub and wheel nuts
  lathe([[r*rim*.91,hw*.72],[r*rim*.72,hw*(face+.18)],[r*rim*.55,hw*face],[r*.2,hw*face],[r*.19,hw*(face+.1)]],silver);
  const nh=t==='auto'?4:8,nn=t==='auto'?4:10;
  for(let i=0;i<nh;i++){const a=i/nh*Math.PI*2+.2;L.push([cyl(r*rim*.13,r*rim*.13,w*.06,18),'#0c0d0e',...at(a,rim*.69,face+.2),0,0,Math.PI/2]);L.push([new T.TorusGeometry(r*rim*.14,r*.008,5,18),'#8b9094',...at(a,rim*.69,face+.27),0,Math.PI/2,0])}
  const hub=t==='truck'?.62:t==='bus'?.34:.5;
  lathe([[r*.21,hw*(face+.08)],[r*.17,hw*(face+.2)],[r*.13,hw*(hub+.45)],[r*.08,hw*(hub+.6)],[.001,hw*(hub+.66)]],t==='truck'?'#9b2f22':silver);
  for(let i=0;i<nn;i++){const a=i/nn*Math.PI*2;L.push([cyl(r*.026,r*.03,w*.1,6),'#d5d9dc',...at(a,.27,face+.12),0,0,Math.PI/2])}}
 return join(L)};
const OWNW={mud:(r,w,s)=>hqW(r,w,s,'mud'),aero:(r,w,s)=>hqW(r,w,s,'alloy')};
const OWNW0={aero:(r,w,s)=>{const L=[[new T.TorusGeometry(r-.05,.052,12,40),'#151617',0,0,0,0,Math.PI/2,0,1,1,w*2.4],[cyl(r-.07,r-.07,w*.5,40),'#1c1f22',0,0,0,0,0,Math.PI/2],[cyl(r-.1,r-.1,.012,40),'#a7aeb3',s*w*.27,0,0,0,0,Math.PI/2],[cyl(.045,.045,.02,20),'#e8ecee',s*w*.28,0,0,0,0,Math.PI/2]];for(let i=0;i<5;i++){const a=i*Math.PI*.4;L.push([box(.014,r*.5,.05),'#101214',s*w*.276,Math.cos(a)*r*.38,Math.sin(a)*r*.38,a+.35,0,0])}return join(L)},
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
const credit=k=>/decorated-truck/.test(k.pv)?k.n+' was built for this game':k.pv?k.n+' is based on a CC0 model from mint.gg, changed':k.pc!=null?k.n+' is based on '+(CRED[PC[k.pc].m]||'"Generic passenger car pack" by Comrade1280')+', CC BY 4.0, changed':'Aurora One is based on "Car Concept" by Eric Chadwick, Darmstadt Graphics Group, CC BY 4.0, changed';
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
 const hood=new T.Mesh(o.hood,paint);hood.visible=false;b.add(hood);const fl=FIRE.make(k,b);
 const wh=[];for(const z of k.AX)for(const s of [1,-1]){const h=new T.Group(),fr=z>0,W2=o.wheels[fr?'f':'r'][s>0?0:1],w=new T.Mesh(W2[0],pM.wheel);w.castShadow=true;h.position.set(s*(fr?c.TR:c.TRr||c.TR),(fr?c.WR:c.WRr||c.WR)+.012,z);h.userData.dy=(fr?0:(c.WRr||c.WR)-c.WR);h.add(w);if(W2[1])h.add(new T.Mesh(W2[1],pM.cal));g.add(h);wh.push([h,w,fr])}
 const bl=new T.Mesh(new T.PlaneGeometry(o.bb.max.x*2.75,(o.bb.max.z-o.bb.min.z)*1.2),mBlob);bl.rotation.x=-Math.PI/2;bl.position.set(0,.05,(o.bb.max.z+o.bb.min.z)/2);bl.renderOrder=1;g.add(bl);g.add(b);const ext=b.children.filter(q=>q!==hood&&q!==fl);scene.add(g);
 return {ext,hood,k,fl,g,b,cab,wh,tail,paint,roll:0,pit:0,rv:0,pv:0,spin:0}};
// parts bolted on share the paint colour but have no texture of their own
const paintMat2=p=>{const m=paintMat('#fff');m.color=p.color;m.side=T.DoubleSide;return m};
/* ---------- badges of our own ---------- */
const EMB={'Tuktuki':['#12813a',g=>{for(const [x,y] of [[-20,16],[20,16],[0,-18]]){g.moveTo(x+12,y);g.arc(x,y,12,0,7)}}],'Sagar Bus':['#7d1620',g=>{for(const y of [-10,10]){g.moveTo(-32,y);g.quadraticCurveTo(-16,y-18,0,y);g.quadraticCurveTo(16,y+18,32,y)}},1],'Raja HD':['#8c1a14',g=>{g.moveTo(-32,20);g.lineTo(-32,-16);g.lineTo(-14,2);g.lineTo(0,-24);g.lineTo(14,2);g.lineTo(32,-16);g.lineTo(32,20);g.closePath()}],'Himal X':['#1b2a38',g=>{g.moveTo(-36,22);g.lineTo(-12,-14);g.lineTo(0,4);g.lineTo(14,-24);g.lineTo(36,22);g.closePath()}],'Shimul':['#4a1420',g=>{for(let i=0;i<5;i++){const a=i*Math.PI*.4-Math.PI/2;g.moveTo(0,0);g.ellipse(Math.cos(a)*18,Math.sin(a)*18,15,8,a,0,7)}}],'Tota':['#1c5a2c',g=>{g.moveTo(-10,28);g.quadraticCurveTo(-30,-10,2,-26);g.quadraticCurveTo(26,-26,28,-4);g.lineTo(12,-6);g.quadraticCurveTo(10,16,-10,28)}],'Jhilik E':['#0f4a50',g=>{g.moveTo(8,-30);g.lineTo(-20,6);g.lineTo(-2,6);g.lineTo(-8,30);g.lineTo(20,-6);g.lineTo(2,-6);g.closePath()}],'Kestrel GT':['#7a1410',g=>{g.moveTo(-34,-14);g.quadraticCurveTo(-8,-22,0,10);g.quadraticCurveTo(8,-22,34,-14);g.quadraticCurveTo(14,0,0,30);g.quadraticCurveTo(-14,0,-34,-14)}],'Zephyr X':['#0f3a4a',g=>{for(const y of [-14,0,14]){g.moveTo(-28+Math.abs(y)*.5,y);g.bezierCurveTo(-8,y-14,8,y+14,28-Math.abs(y)*.5,y)}},1],'Ridge RS':['#1d4a2a',g=>{g.moveTo(-34,22);g.lineTo(-10,-20);g.lineTo(2,2);g.lineTo(12,-12);g.lineTo(34,22);g.closePath()}],'Bison V8':['#2a211a',g=>{g.moveTo(-34,-20);g.quadraticCurveTo(-30,8,-10,4);g.lineTo(0,30);g.lineTo(10,4);g.quadraticCurveTo(30,8,34,-20);g.quadraticCurveTo(22,-6,8,-8);g.lineTo(-8,-8);g.quadraticCurveTo(-22,-6,-34,-20)}],'Ion E':['#0c2b2a',g=>{g.ellipse(0,0,32,12,.6,0,7);g.moveTo(26,-18);g.ellipse(0,0,32,12,-.6,-.0,7)},1],'Monarch S':['#2b1840',g=>{g.moveTo(0,20);g.quadraticCurveTo(-40,28,-30,-16);g.quadraticCurveTo(-8,-22,0,4);g.quadraticCurveTo(8,-22,30,-16);g.quadraticCurveTo(40,28,0,20)}],'Yak 4x4':['#3a2c12',g=>{g.rect(-28,-16,14,32);g.rect(-7,-16,14,32);g.rect(14,-16,14,32)}],'Comet 68':['#5a2208',g=>{g.moveTo(-34,18);g.lineTo(14,-20);g.lineTo(30,-6);g.closePath();g.moveTo(30,-12);g.arc(20,-12,12,0,7)}],'Aurora One':['#10161a',g=>{g.moveTo(-24,20);g.quadraticCurveTo(0,-36,24,20)},1],'Varuna S6':['#0a2c3c',g=>{for(const [y,w] of [[-12,20],[3,30],[18,18]]){g.moveTo(-w,y+5);g.quadraticCurveTo(-w/2,y-9,0,y+2);g.quadraticCurveTo(w/2,y+11,w,y-2)}},1]};
const emblem=(g,n,x,y,r)=>{const [bg,f,ln]=EMB[n]||EMB['Aurora One'],hex=n==='Varuna S6'||n==='Ridge RS'||n==='Yak 4x4',sh=n==='Bison V8'||n==='Kestrel GT'||n==='Comet 68';g.save();g.translate(x,y);g.scale(r/60,r/60);const P=()=>{g.beginPath();if(hex){for(let i=0;i<6;i++){const a=i*Math.PI/3+(n==='Yak 4x4'?0:Math.PI/6);g.lineTo(Math.cos(a)*54,Math.sin(a)*54)}g.closePath()}else if(sh){g.moveTo(-46,-46);g.lineTo(46,-46);g.lineTo(44,14);g.quadraticCurveTo(36,42,0,56);g.quadraticCurveTo(-36,42,-44,14);g.closePath()}else g.arc(0,0,52,0,7)};P();g.fillStyle=bg;g.fill();g.lineWidth=7;g.strokeStyle='#dfe5e8';g.stroke();g.beginPath();f(g);if(ln){g.lineWidth=8;g.lineCap='round';g.strokeStyle='#eef2f4';g.stroke()}else{g.fillStyle='#eef2f4';g.fill()}g.restore()};
/* ---------- number plates: right format for the country, made-up district codes ---------- */
const PL_CC=()=>['in','bd','us','uk','ae'].includes(opt.country)?opt.country:'in',rnI=n=>Math.floor(Math.random()*n),AZ='ABCDEFGHJKLMNPRSTUVWXYZ',az=n=>Array.from({length:n},()=>AZ[rnI(AZ.length)]).join(''),d0=(n,l)=>String(rnI(n)).padStart(l,'0'),bnD=s=>String(s).replace(/\d/g,x=>'০১২৩৪৫৬৭৮৯'[x]);
const plateNo=cc=>cc==='us'?[d0(10,1)+az(2)+' '+d0(1000,3)]:cc==='uk'?['ZZ'+d0(100,2)+' '+az(3)]:cc==='ae'?[AZ[rnI(23)],d0(100000,5)]:cc==='bd'?['মেরিন মেট্রো-'+['ক','খ','গ','ঘ'][rnI(4)],bnD(d0(100,2)+'-'+d0(10000,4))]:['MC '+d0(100,2)+' '+az(2)+' '+d0(10000,4)];
// draws one plate in a w x h box at x, y; rear plates are yellow in the UK
const plate=(g,cc,t,x,y,w,h,rear)=>{g.save();g.translate(x,y);g.beginPath();g.roundRect(2,2,w-4,h-4,h*.12);g.fillStyle=cc==='uk'&&rear?'#f5c518':'#f3f4f1';g.fill();g.lineWidth=h*.035;g.strokeStyle='#17191b';g.stroke();g.fillStyle='#101214';g.textAlign='center';g.textBaseline='middle';const F=(s,p,W=800)=>g.font=W+' '+p+'px Saira,"Noto Sans Bengali",sans-serif';
 if(cc==='us'){g.fillStyle='#1d4f8c';F(0,h*.2,700);g.fillText('AARU BAY',w/2,h*.17,w*.8);g.fillStyle='#14233a';F(0,h*.6);g.fillText(t[0],w/2,h*.6,w*.9)}
 else if(cc==='ae'){g.fillStyle='#a3231c';F(0,h*.62);g.fillText(t[0],w*.13,h*.55);g.fillStyle='#101214';F(0,h*.2,700);g.fillText('MARINA',w*.33,h*.52,w*.2);F(0,h*.68);g.fillText(t[1],w*.7,h*.55,w*.52)}
 else if(cc==='bd'){F(0,h*.36,700);g.fillText(t[0],w/2,h*.28,w*.92);F(0,h*.5);g.fillText(t[1],w/2,h*.7,w*.92)}
 else if(cc==='in'){g.fillStyle='#2456a8';g.fillRect(h*.1,h*.2,h*.22,h*.6);g.fillStyle='#101214';F(0,h*.62);g.fillText(t[0],w*.54,h*.55,w*.84)}
 else{F(0,h*.7);g.fillText(t[0],w/2,h*.55,w*.92)}g.restore()};
const PSZ={us:[.33,.165],bd:[.4,.17]},psz=cc=>PSZ[cc]||[.5,.112];
let myNo={};
// rays along one axis against many triangles: collect only the triangles inside the searched window once, then test those
const triWin=(root,meshes,ax,lo,hi)=>{const out=[],inv=new T.Matrix4(),M=new T.Matrix4(),v=[0,0,0,0,0,0,0,0,0],A=ax==='z'?[0,1,2]:[2,1,0];root.updateWorldMatrix(true,true);inv.copy(root.matrixWorld).invert();
 for(const o of meshes){const p=o.geometry.attributes.position,ix=o.geometry.index,m=Array.isArray(o.material)?o.material[0]:o.material,db=m.side===T.DoubleSide?0:m.side===T.BackSide?-1:1,n=ix?ix.count:p.count,e=M.multiplyMatrices(inv,o.matrixWorld).elements,pa=p.array,plain=!p.isInterleavedBufferAttribute&&!p.normalized;
  for(let i=0;i<n;i+=3){let x0=1e9,x1=-1e9,y0=1e9,y1=-1e9;for(let k=0;k<3;k++){const j=ix?ix.array[i+k]:i+k,a=plain?pa[j*3]:p.getX(j),b=plain?pa[j*3+1]:p.getY(j),c=plain?pa[j*3+2]:p.getZ(j);const w0=e[0]*a+e[4]*b+e[8]*c+e[12],w1=e[1]*a+e[5]*b+e[9]*c+e[13],w2=e[2]*a+e[6]*b+e[10]*c+e[14];const u=ax==='z'?w0:w2,d=ax==='z'?w2:w0;v[k*3]=u;v[k*3+1]=w1;v[k*3+2]=d;if(u<x0)x0=u;if(u>x1)x1=u;if(w1<y0)y0=w1;if(w1>y1)y1=w1}
   if(x1<lo[0]||x0>hi[0]||y1<lo[1]||y0>hi[1])continue;out.push(x0,x1,y0,y1,v[0],v[1],v[2],v[3],v[4],v[5],v[6],v[7],v[8],db)}}
 return new Float64Array(out)};
// nearest hit seen from far away on side s: depth along the axis and the direction the face looks
const triHit=(L,x,y,s,flip,ids)=>{let best=-1e9,bi=-1;const N=ids?ids.length:L.length/14;for(let q=0;q<N;q++){const i=(ids?ids[q]:q)*14;if(x<L[i]||x>L[i+1]||y<L[i+2]||y>L[i+3])continue;const ax=L[i+4]-x,ay=L[i+5]-y,bx=L[i+7]-x,by=L[i+8]-y,cx=L[i+10]-x,cy=L[i+11]-y,a=bx*cy-by*cx,b=cx*ay-cy*ax,c=ax*by-ay*bx,D=a+b+c;if(!D||!(a>=0&&b>=0&&c>=0||a<=0&&b<=0&&c<=0))continue;const db=L[i+13];if(db&&(D*flip*s*db<0))continue;const z=(a*L[i+6]+b*L[i+9]+c*L[i+12])/D*s;if(z>best){best=z;bi=i}}
 return bi<0?null:[best*s,bi]};
// finds the flattest spot on a body and hangs a flat sign on it
const hang=(par,meshes,ma,w,h,s,y0,y1,x=0,min=.55)=>{let best=null;const L=triWin(par,meshes,'z',[x-w*.5,y1-h*.5],[x+w*.5,y0+h*.5]),cast=(a,b)=>{const q=triHit(L,a,b,s,1);if(!q)return null;const i=q[1],ux=L[i+7]-L[i+4],uy=L[i+8]-L[i+5],uz=L[i+9]-L[i+6],vx=L[i+10]-L[i+4],vy=L[i+11]-L[i+5],vz=L[i+12]-L[i+6],nx=uy*vz-uz*vy,ny=uz*vx-ux*vz,nz=ux*vy-uy*vx,l=Math.hypot(nx,ny,nz)||1;return {z:q[0],n:Math.abs(nz/l),ny:ny/l}};
 for(let y=y0;y>=y1;y-=.025){const c=[[0,0],[.42,0],[-.42,0],[0,.42],[0,-.42]].map(([a,b])=>cast(x+a*w,y+b*h));if(c.some(q=>!q))continue;const zs=c.map(q=>q.z*s),sp=Math.max(...zs)-Math.min(...zs),sc=c[0].n-sp*4;if(!best||sc>best.sc+.02)best={sc,y,z:Math.max(...zs),t:Math.atan2(c[3].z*s-c[4].z*s,h*.84)}}if(!best||best.sc<min)return null;// push it out until nothing pokes through
 const tl=clamp(best.t,-.5,.5);let out=-9;for(const b of [-.48,-.3,-.1,.1,.3,.48])for(const a of [-.45,0,.45]){const q=cast(x+a*w,best.y+b*h*Math.cos(tl));if(q)out=Math.max(out,q.z*s-Math.sin(tl)*b*h)}
 if(out<best.z-.02||out>best.z+.09)out=best.z;
 const q=new T.Mesh(new T.PlaneGeometry(w,h),ma);q.rotation.order='YXZ';q.position.set(x,best.y,s*(out+.008));q.rotation.set(clamp(best.t,-.5,.5),s>0?0:Math.PI,0);q.userData.badge=1;par.add(q);return q};
const PLY={0:[[.5,.3],[.72,.35]],1:[[.4,.2],[.62,.3]],2:[[.52,.28],[.78,.3]],3:[[.5,.28],[.62,.3]],4:[[.44,.28],[.68,.665]],5:[[.46,.26],[.78,.36]],6:[[.7,.45],[1.0,.45]],7:[[.72,.4],[1.0,.4]],8:[[.5,.2],[.62,.2]],9:[[.42,.28],[.68,.665]]},BGY={0:[.98,.72],1:[.8,.55],2:[1.0,.72],3:[.98,.7],4:[1.0,.7],5:[.67,.52],6:[1.45,.95],7:[1.15,.8],8:[.98,.55],9:[.9,.72]};
const sign=(w,h,f,o={})=>{const t=new T.CanvasTexture(cv(w,h,f));t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return mat({map:t,transparent:true,roughness:.3,polygonOffset:true,polygonOffsetFactor:-4,polygonOffsetUnits:-4,...o})},bT={};
const dress=(m,ki,mine)=>{const k=m.k,par=m.b,hit=[m.ext[0],m.ext[2],m.ext[3]].filter(o=>o&&o.geometry.attributes.position?.count);
 const cc=PL_CC(),no=mine?(myNo[cc+ki]??=plateNo(cc)):plateNo(cc),[w,h]=psz(cc),big=mine?512:256;
 let py=.3,ry=.3;for(const s of [1,-1]){const Y=PLY[ki][s>0?0:1],q=hang(par,hit,sign(big,Math.round(big*h/w),(g,W2,H2)=>plate(g,cc,no,0,0,W2,H2,s<0),{metalness:.1}),w,h,s,Y[0],Y[1],0,.2);if(q){q.userData.plate=1;if(s>0)py=q.position.y;else ry=q.position.y}}
 const nm=bT[k.n]??=sign(512,72,g=>{g.font='italic 800 52px Saira,sans-serif';g.textAlign='center';g.textBaseline='middle';g.letterSpacing='5px';g.lineWidth=7;g.strokeStyle='#15191c';g.strokeText(k.n.toUpperCase(),256,38);const q=g.createLinearGradient(0,14,0,62);q.addColorStop(0,'#fff');q.addColorStop(.5,'#aeb8bf');q.addColorStop(.52,'#f4f7f9');q.addColorStop(1,'#c3ccd2');g.fillStyle=q;g.fillText(k.n.toUpperCase(),256,38)},{roughness:.3,metalness:.1}),em=bT['e'+k.n]??=sign(128,128,g=>emblem(g,k.n,64,64,62),{roughness:.25,metalness:.1});
 const own=mine&&window.__ws?.nameOf(ki),nmB=own?sign(640,128,g=>{g.font='800 92px Saira,"Noto Sans Bengali","Noto Sans Devanagari",sans-serif';g.textAlign='center';g.textBaseline='middle';g.lineWidth=12;g.strokeStyle='#101214';g.strokeText(own.t,320,68,610);g.fillStyle=own.c;g.fillText(own.t,320,68,610)},{roughness:.3,metalness:.1}):null;
 const B=BGY[ki];hang(par,hit,nmB||nm,own?.72:.46,own?.144:.065,-1,B[0],B[0]<ry?B[1]:Math.min(B[0],Math.max(B[1],ry+h/2+.05)),0,.2);{const t=ki===6||ki===7?1.05:ki===1?.64:.86;if(ki===1)hang(par,hit,em,.13,.13,-1,.715,.7,0,-9);hang(par,hit,em,.105,.105,1,t,Math.min(t,Math.max(.4,py+h/2+.07)),0,.2)};return m};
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
const touchWheel=k=>{const el=$('wheel').firstElementChild;if(!el||el.dataset.k===k.n)return;el.dataset.k=k.n;const q={'Kestrel GT':['round','#c8281c'],'Zephyr X':['flat','#2aa3c2'],'Ridge RS':['round','#2f9a52'],'Bison V8':['classic','#9a6a34'],'Ion E':['yoke','#2fd0c0'],'Monarch S':['four','#8f6bbd'],'Yak 4x4':['big','#d6a236'],'Comet 68':['classic','#e8762c'],'Aurora One':['flat','#ff4a2e'],'Varuna S6':['flat','#2f9ac6']}[k.n]||k.tw||['round','#ff4a2e'],[t1,c]=q,t=t1==='flat'||t1==='yoke'?'round':t1;if(t==='bar'){el.innerHTML='<circle cx="100" cy="100" r="92" fill="#0a0f1238" stroke="#ffffff2e" stroke-width="3"/><g fill="none" stroke-linecap="round"><path d="M22 86Q60 78 82 98H118Q140 78 178 86" stroke="#ffffff3a" stroke-width="17"/><path d="M22 86Q60 78 82 98H118Q140 78 178 86" stroke="#c3cacf" stroke-width="12"/><path d="M14 86L50 82M150 82L186 86" stroke="#15191b" stroke-width="25"/><path d="M26 64L62 70M138 70L174 64" stroke="#c3cacf" stroke-width="7"/></g><path d="M76 78h48l10 26-14 34H80L66 104z" fill="#1b2226" stroke="#5a6a6e" stroke-width="2"/><circle cx="100" cy="102" r="19" fill="'+c+'"/><path d="M100 92v20M92 100l8-9 8 9" stroke="#fff" stroke-width="4" fill="none"/>';return}
 const r={round:80,flat:80,classic:86,yoke:82,four:84,big:88}[t],w={round:23,flat:25,classic:13,yoke:24,four:20,big:27}[t],rim=t==='yoke'?'M72 152H50Q26 152 24 124L22 84Q22 56 42 52M128 152h22q24 0 26-28l2-40q0-28-20-32':t==='flat'?'M42 160A80 80 0 1 1 158 160Q150 166 140 166H60Q50 166 42 160Z':`M100 ${100-r}a${r} ${r} 0 1 1-.01 0Z`,rc=t==='classic'&&k.n==='Bison V8'?'#5c3416':'#15191b';
 const spk={round:'M24 90h152v22h-46l-16 14v52H86v-52l-16-14H24z',flat:'M22 90h156v20h-42l-12 18 6 40h-12l-12-36h-12l-12 36H70l6-40-12-18H22z',classic:'M14 93h172v14h-64l-15 12v68H93v-68l-15-12H14z',yoke:'M24 88h152v26h-40l-10 26H74l-10-26H24z',four:'M18 84h164v20h-44l42 44-12 12-46-42h-44l-46 42-12-12 42-44H18z',big:'M12 86h176v28h-48l22 62-18 8-28-58h-32l-28 58-18-8 22-62H12z'}[t],m=t==='classic'?'#b9c0c4':'#22292d',cv2=touchWheel.c??=document.createElement('canvas');cv2.width=cv2.height=128;const g=cv2.getContext('2d');g.clearRect(0,0,128,128);emblem(g,k.n,64,64,62);
 el.innerHTML=`<g fill="none" stroke-linecap="round" stroke-linejoin="round"><path d="${rim}" stroke="#ffffff3a" stroke-width="${w+4}"/><path d="${rim}" stroke="${rc}" stroke-width="${w}"/></g><path d="${spk}" fill="${m}"/>${t==='classic'?'<g fill="#0a0c0d"><circle cx="38" cy="100" r="4"/><circle cx="54" cy="100" r="4"/><circle cx="146" cy="100" r="4"/><circle cx="162" cy="100" r="4"/><circle cx="100" cy="148" r="4"/><circle cx="100" cy="164" r="4"/></g>':`<circle cx="52" cy="100" r="5" fill="${c}"/><circle cx="148" cy="100" r="5" fill="#5fe0ff"/>`}${t==='yoke'?`<path d="M88 146h24" stroke="${c}" stroke-width="7"/>`:`<path d="M100 ${100-r-w/2+1}v${w-2}" stroke="${c}" stroke-width="15"/>`}<circle cx="100" cy="100" r="${t==='classic'?19:26}" fill="#0d1214" stroke="#5a6a6e" stroke-width="2"/><image href="${cv2.toDataURL()}" x="${t==='classic'?84:79}" y="${t==='classic'?84:79}" width="${t==='classic'?32:42}" height="${t==='classic'?32:42}"/>`};
// after a dent, plates and badges are put back on the surface; a hard hit leaves them crooked
const reseat=(m,d)=>{const ray=new T.Raycaster(),o=new T.Vector3(),D=new T.Vector3(),inv=new T.Matrix4(),L=m.b.children.filter(q=>q.userData.badge);if(!L.length)return;m.b.updateWorldMatrix(true,true);inv.copy(m.b.matrixWorld).invert();const ms=[m.ext[0],m.ext[2],m.ext[3]].filter(q=>q.geometry.attributes.position?.count&&q.visible);
 for(const q of L){const p=q.userData.p0??={p:q.position.clone(),z:q.rotation.z,i:rnd()-.5};q.position.copy(p.p);q.rotation.z=p.z;if(!d)continue;const s=Math.sign(p.p.z);D.set(0,0,-s).transformDirection(m.b.matrixWorld);let z=-9;for(const a of [-.14,0,.14]){ray.set(o.set(p.p.x+a,p.p.y,s*7).applyMatrix4(m.b.matrixWorld),D);const h=ray.intersectObjects(ms,false)[0];if(h)z=Math.max(z,h.point.applyMatrix4(inv).z*s)}if(z>-8)q.position.z=s*(Math.min(z,p.p.z*s+.1)+.02);if(q.userData.plate&&d>36)q.rotation.z=p.i*.5}};
// the country can change while the car is in use: new plates on the same car
const newPlate=()=>{const m=me.m;for(const q of m.b.children.filter(q=>q.userData.badge))q.removeFromParent();dress(m,opt.car,1)};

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
/* ---------- Team E3: everyday vehicles you can drive ----------
   Auto rickshaw, bus, decorated truck, SUV, sedan, hatchback and small electric car, from the CC0 traffic models (mint.gg),
   with sharper textures, their own parts, engines, gearboxes, horns, cockpits and sizes. */
// gs: garage size, cd/cy: chase camera further back and higher, xl/xw: half length and half width beyond a normal car,
// nb: nitro push, rl/pl: roll and pitch, sa: highway steering, tc: circuit turning, hv: heavy (handbrake only brakes), dk: slide amount
const PV=[
{pv:'auto-rickshaw',cat:1,n:'Tuktuki',c:'Auto rickshaw',t:'Three wheels, a handlebar and a very small engine. Slips through any gap.',st:[14,18,46,20,8],P:26,D:.0038,mu:.74,tr:.42,bk:.62,nos:1,nb:1.1,snd:1.3,wh:0,rl:2.1,pl:1.7,sa:1,tc:.34,dk:.75,cd:-.7,cy:.15,gs:1,mass:.42,own:1,top:65,
 eng:[5200,1100,4,.28,.25,.93,'e4',1.35],hn:[['h7',1,1]]},
{pv:'indian-state-transport-bus',cat:2,n:'Sagar Bus',c:'City bus',t:'Eleven tonnes of diesel. Slow to start and slow to stop, but traffic bounces off.',st:[26,14,30,26,4],P:17,D:.00053,mu:.72,tr:.3,bk:.56,nos:1,nb:1.2,snd:.6,wh:0,hv:1,rl:1.5,pl:1.3,sa:.62,tc:.13,dk:0,cd:6.2,cy:1.75,gs:1.62,mass:6,own:1,
 eng:[2600,600,6,.45,.12,.9,'e3',.95],hn:[['h1',.53,1],['h1',.67,.8]]},
{pv:'indian-decorated-truck',cat:2,n:'Raja HD',c:'Decorated truck',t:'A painted highway truck with a big wheel, big horns and a lot of weight.',st:[22,12,32,28,4],P:14,D:.0005,mu:.72,tr:.28,bk:.55,nos:1,nb:1.1,snd:.55,wh:0,hv:1,rl:1.8,pl:1.4,sa:.66,tc:.15,dk:0,cd:5,cy:1.85,gs:1.45,mass:7,own:1,
 eng:[2400,550,6,.5,.1,.86,'e3',.82],hn:[['h2',.68,1],['h1',.62,.6]]},
{pv:'black-suv',cat:1,n:'Himal X',c:'Family SUV',t:'High seat, strong diesel and four driven wheels. Leans in fast bends.',st:[58,48,66,46,24],P:50,D:.00032,mu:.88,tr:.6,bk:.92,nos:1,nb:4.2,dirt:.78,snd:.8,wh:.12,rl:1.6,pl:1.3,sa:.9,tc:.22,dk:.85,cd:.55,cy:.3,gs:1.05,mass:1.4,col:1,
 eng:[4600,750,6,.2,.15,1.04,'i6',.8],hn:[['h1',.84,1]]},
{pv:'green-sedan-car',cat:1,n:'Shimul',c:'City sedan',t:'The sensible family four-door. Light, honest and easy to drive.',st:[60,46,68,48,20],P:50,D:.000268,mu:.88,tr:.52,bk:.92,nos:1,nb:4.4,dirt:.55,snd:1,wh:.1,rl:1.2,pl:1.2,sa:1,tc:.24,dk:1,cd:0,cy:.05,gs:1,mass:1,col:1,
 eng:[6200,800,5,.22,.4,1.05,'i6',1.02],hn:[['h4',.94,1]]},
{pv:'beige-hatchback-car',cat:1,n:'Tota',c:'Hatchback',t:'Small, nippy and cheap to run. Best in tight traffic.',st:[52,42,72,44,24],P:43,D:.00034,mu:.9,tr:.52,bk:.92,nos:1,nb:4.2,dirt:.55,snd:1.12,wh:.14,rl:1.25,pl:1.25,sa:1.04,tc:.26,dk:1,cd:-.2,cy:0,gs:1,mass:.8,col:1,
 eng:[6400,850,5,.22,.45,1.05,'i6',1.18],hn:[['h6',1,1]]},
{pv:'white-electric-car',cat:1,n:'Jhilik E',c:'Small electric car',t:'Quiet, smooth and quick away from the lights. One gear.',st:[56,62,72,40,16],P:62,D:.00041,mu:.9,tr:.62,bk:.96,nos:.9,nb:4,dirt:.5,snd:1.3,wh:.1,ev:1,rl:1,pl:1,sa:1,tc:.24,dk:1,cd:0,cy:0,gs:1,mass:1.2,col:1,
 eng:[13000,0,1,0,0,1.02,'ev',1],hn:[['h2',1,1]]}];
// real top speed: where the engine's push equals drag and rolling

const BKGS={};const bkArr=(s,C)=>{const u=Uint8Array.from(atob(s),c=>c.charCodeAt(0));return new C(u.buffer)};
const bkGeo=(d,dy,dz)=>{const g=new T.BufferGeometry(),p=Float32Array.from(bkArr(d.p,Int16Array),v=>v/8000);if(dy||dz)for(let i=0;i<p.length;i+=3){p[i+1]-=dy;p[i+2]-=dz}g.setAttribute('position',new T.BufferAttribute(p,3));
 g.setAttribute('normal',new T.BufferAttribute(bkArr(d.n,Int8Array),3,true));if(d.c)g.setAttribute('color',new T.BufferAttribute(Float32Array.from(bkArr(d.c,Uint8Array),v=>Math.pow(v/255,2.2)),3));
 g.setAttribute('uv',new T.BufferAttribute(d.u?Float32Array.from(bkArr(d.u,Int16Array),v=>v/16000):new Float32Array(p.length/3*2),2));g.setIndex(new T.BufferAttribute(bkArr(d.i,d.big?Uint32Array:Uint16Array),1));return g};
// the rider is alive. Five real poses are mixed: cruising, tucked down at speed, upright with a foot on the ground, and hanging off to either side with the knee out
const lively=(g,d)=>{g.morphAttributes.position=d.map(s=>new T.BufferAttribute(Float32Array.from(bkArr(s,Int16Array),v=>v/8000),3));g.morphTargetsRelative=true;return g};
const PKEY=['tuck','stop','p','n'],rideAnim=(m,c,e)=>{const [b,...h]=m.pil,v=Math.abs(c.v),S=clamp(v/62,0,1),L=clamp(m.roll/.55,-1,1),slow=1-clamp((v-1.5)/4,0,1),W=m.pw,k=(i,t,r)=>W[i]=mix(W[i],t,1-Math.exp(-r*e));
 const hang=Math.pow(Math.abs(L),.8)*clamp(v/9,0,1);k(2,L<0?hang:0,6);k(3,L>0?hang:0,6);k(1,Math.max(slow,c.brk?.55*clamp(v/30,0,1)*0+(.0):0),3.5);k(0,clamp((S*1.05+(c.boost?.35:0)-(c.brk?.7:0)),0,1)*(1-hang*.55)*(1-W[1]),4);
 for(let i=0;i<4;i++)b.morphTargetInfluences[i]=W[i];const B=m.hp.base,P=[0,0,0,0,0,0].map((_,a)=>B[a]+PKEY.reduce((s,n,i)=>s+W[i]*(m.hp[n][a]-B[a]),0));
 // breathing at rest, wind and engine shake at speed, and a glance around now and then
 const j=Math.sin(clock*43)*.0014*S+Math.sin(clock*1.7)*.0025,look=Math.sin(clock*.37)*Math.sin(clock*.23)*(.12+.4*W[1]);for(const q of h){q.position.set(P[0],P[1]+j,P[2]);q.rotation.set(P[3]+Math.sin(clock*1.1)*.012,P[4]+look,-m.roll*.55*clamp(v/9,0,1))}};
const makeBike=(ki,col)=>{const k=KIT[ki],D=k.bike2?window.BIKE2:window.BIKE,BKG=BKGS[k.n]??={},RD=window.RIDER,g=new T.Group(),b=new T.Group();g.rotation.order='YXZ';const sx=+opt.driver===2?'f':'m',r=RD[k.bike2?'race':'sport'][sx];
 const G=BKG.b??={...Object.fromEntries(['paint','metal','matte','glass','head','tail'].map(n=>[n,bkGeo(D.bike[n])])),fw:bkGeo(D.bike.fw,D.ft[0],D.ft[1]),rw:bkGeo(D.bike.rw,D.rt[0],D.rt[1])};
 const Q=BKG[sx]??=(()=>{const tx=src=>{const im=new Image(),t=new T.Texture(im);im.onload=()=>t.needsUpdate=true;im.src=src;t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return t},ht=tx(RD.htex);ht.flipY=false;const H=RD.helmet;return {body:lively(bkGeo(r.body),r.body.d),helmet:bkGeo(H.shell),visor:bkGeo(H.visor),trim:bkGeo(H.trim),hm:mat({map:ht,roughness:.16,metalness:.1,envMapIntensity:1.4}),mat:mat({map:tx(RD.suit[sx]),roughness:.44,envMapIntensity:.9,side:T.DoubleSide})}})();
 const MT=BKG.mt??={metal:mat({vertexColors:true,roughness:.28,metalness:.85,envMapIntensity:1.3,side:T.DoubleSide}),matte:mat({vertexColors:true,roughness:.62,metalness:.15,side:T.DoubleSide}),wheel:mat({vertexColors:true,roughness:.5,metalness:.35,side:T.DoubleSide}),glass:mat({color:0xdfe9ee,roughness:.05,metalness:.2,transparent:true,opacity:.28,side:T.DoubleSide}),visor:mat({color:0x0b0f14,roughness:.04,metalness:.9,envMapIntensity:1.5}),trim:mat({color:0x15171a,roughness:.55,side:T.DoubleSide})};
 const paint=paintMat(k.bike2?0x07090a:col);paint.side=T.DoubleSide;const E=new T.BufferGeometry();E.setAttribute('position',new T.Float32BufferAttribute([],3));
 const pil=[],M=(ge,m,sh=1)=>{const q=new T.Mesh(ge||E,m);if(!ge)q.frustumCulled=false;q.castShadow=!!sh&&!!ge;b.add(q);return q};
 const body=M(G.paint.clone(),paint);body.userData.keep=1;const cab=M(G.glass.clone(),k.bike2?MT.smoke??=mat({color:0x14181b,roughness:.06,metalness:.3,transparent:true,opacity:.62,side:T.DoubleSide}):MT.glass,0);cab.renderOrder=2;M(G.metal.clone(),MT.metal);M(G.matte.clone(),MT.matte);
 M(G.head.clone(),mat({color:0xe8eef2,roughness:.08,emissive:0xfff3da,emissiveIntensity:.9,side:T.DoubleSide}),0);const tail=mat({color:0x8a120c,roughness:.2,emissive:0xff1606,emissiveIntensity:.6,side:T.DoubleSide});M(G.tail.clone(),tail,0);
 for(const [ge,m] of [[Q.body,Q.mat],[Q.helmet,Q.hm],[Q.visor,MT.visor],[Q.trim,MT.matte]]){const q=M(ge.clone(),m);q.userData.pilot=1;pil.push(q);if(ge===Q.trim){const n=new T.Mesh(BKG.nk??=(()=>{const c=new T.CylinderGeometry(.062,.098,.2,20,4,true);c.translate(0,-.055,-.052);return c})(),BKG.nm??=mat({color:0x16171a,roughness:.9,side:T.DoubleSide}));n.castShadow=true;n.userData.pilot=1;q.add(n)}if(ge!==Q.body){q.rotation.order='YXZ';q.position.fromArray(r.h.base);q.rotation.set(r.h.base[3],0,0)}}
 const ext=b.children.slice();const hood=new T.Mesh(E,paint);hood.visible=false;b.add(hood);if(!k.g){k.g={};flames(k,k.g)}const fl=FIRE.make(k,b);
 const wh=[];for(const [ge,c,fr] of [[G.rw,D.rt,false],[G.fw,D.ft,true]]){const h=new T.Group(),w=new T.Mesh(ge,MT.wheel);w.castShadow=true;h.position.set(0,c[0],c[1]);h.userData.dy=c[0]-k.WR-.012;h.userData.r=c[2];h.add(w);b.add(h);wh.push([h,w,fr])}
 const bl=new T.Mesh(new T.PlaneGeometry(.75,2.5),mBlob);bl.rotation.x=-Math.PI/2;bl.position.set(0,.05,0);bl.renderOrder=1;g.add(bl);g.add(b);scene.add(g);
 return {pil,hp:r.h,pw:[0,1,0,0],ext,hood,k,fl,g,b,cab,wh,tail,paint,roll:0,pit:0,rv:0,pv:0,spin:0}};

const SCM={"mid":{"w":{"FL":[0.83,0.33000000000000007,1.3,0.33000001311302185],"FR":[-0.83,0.33000000000000007,1.3,0.33000001311302185],"RL":[0.825,0.355,-1.34,0.35499998927116394],"RR":[-0.825,0.355,-1.34,0.35499998927116394]},"b":[[-1.0725833177566528,-1.3113021835042815e-08,-2.234499931335449],[1.0725833177566528,1.159999966621399,2.2210261821746826]]},"rear":{"w":{"FL":[0.772,0.3343,1.2611,0.3343],"RL":[0.785,0.3343,-1.1989,0.3343]},"b":[[-0.99788,0.09,-2.16627],[0.99712,1.25911,2.16627]]},"muscle":{"w":{"FL":[0.795,0.3493,1.4745,0.3493],"RL":[0.8,0.3493,-1.3155,0.3493]},"b":[[-1.05389,0.1,-2.43497],[1.05389,1.36818,2.43497]]},"volt":{"w":{"FL":[0.8,0.3428,1.5282,0.3428],"RL":[0.805,0.3428,-1.3918,0.3428]},"b":[[-1.04819,0.145,-2.29755],[1.04819,1.39966,2.29755]]},"sport":{"w":{"FL":[0.8,0.339,1.505,0.339],"RL":[0.8,0.339,-1.355,0.339]},"b":[[-1.05156,0.1,-2.40393],[1.05156,1.45311,2.40393]]},"hatch":{"w":{"FL":[0.775,0.317,1.3065,0.317],"RL":[0.775,0.317,-1.2935,0.317]},"b":[[-1.04889,0.1,-2.11014],[1.04889,1.50178,2.11014]]},"exec":{"w":{"FL":[0.8,0.339,1.6198,0.339],"RL":[0.8,0.339,-1.3602,0.339]},"b":[[-1.08258,0.12,-2.50311],[1.08258,1.49785,2.50311]]},"limo":{"w":{"FL":[0.835,0.3893,1.932,0.3893],"RL":[0.835,0.3893,-1.588,0.3893]},"b":[[-1.15166,0.12,-2.74103],[1.15088,1.64006,2.74103]]},"off":{"w":{"FL":[0.79,0.4054,1.4745,0.4054],"RL":[0.79,0.4054,-1.3855,0.4054]},"b":[[-1.14651,0.27969,-2.42815],[1.14726,2.205,2.42815]]},"mid2":{"w":{"FL":[0.83,0.3279,1.306,0.3279],"RL":[0.825,0.3279,-1.334,0.3279]},"b":[[-1.07156,0.065,-2.22701],[1.07156,1.15789,2.22701]]},"retro":{"w":{"FL":[0.71,0.2882,1.1442,0.2882],"RL":[0.71,0.2882,-1.1458,0.2882]},"b":[[-0.96123,0.11,-1.79432],[0.96123,1.63547,1.79432]]},"sev":{"w":{"FL":[0.775,0.323,1.2715,0.323],"RL":[0.775,0.323,-1.3285,0.323]},"b":[[-1.01163,0.1,-2.12664],[1.01163,1.48107,2.12664]]},"pick":{"w":{"FL":[0.79,0.4054,1.9025,0.4054],"RL":[0.79,0.4054,-1.6975,0.4054]},"b":[[-1.14726,0.27969,-2.85886],[1.14726,1.94195,2.85886]]},"suv5":{"w":{"FL":[0.845,0.39,1.47,0.38999998569488525],"FR":[-0.845,0.39,1.47,0.38999998569488525],"RL":[0.8500000000000001,0.39,-1.58,0.38999998569488525],"RR":[-0.8500000000000001,0.39,-1.58,0.38999998569488525]},"b":[[-1.1771677732467651,1.4305114759416426e-08,-2.60827374458313],[1.1771677732467651,2.094952344894409,2.436121940612793]]},"suv7":{"w":{"FL":[0.845,0.39,1.47,0.38999998569488525],"FR":[-0.845,0.39,1.47,0.38999998569488525],"RL":[0.8500000000000001,0.39,-1.8200000000000003,0.38999998569488525],"RR":[-0.8500000000000001,0.39,-1.8200000000000003,0.38999998569488525]},"b":[[-1.1769874095916748,1.4305114759416426e-08,-2.8481621742248535],[1.1769874095916748,1.8474586009979248,2.436121940612793]]},"lt":{"w":{"FL":[0.83,0.33000000000000007,1.3,0.33000001311302185],"FR":[-0.83,0.33000000000000007,1.3,0.33000001311302185],"RL":[0.825,0.355,-1.34,0.35499998927116394],"RR":[-0.825,0.355,-1.34,0.35499998927116394]},"b":[[-1.0725833177566528,-1.3113021835042815e-08,-2.574499931335449],[1.0725833177566528,1.039799970960617,2.3210261821746827]]},"trk":{"w":{"FL":[0.772,0.3343,1.2611,0.3343],"RL":[0.785,0.3343,-1.1989,0.3343]},"b":[[-1.0001581480660136,0.09,-2.16627],[0.99712,1.2311545,2.16627]]}},BKM={"BIKE":{"ft":[0.30000001192092896,0.7421067208051682,0.30000001192092896],"rt":[0.32199999690055847,-0.7078932970762253,0.32199999690055847],"seat":[0,0.8573458490849886,-0.33777331620454787]},"BIKE2":{"ft":[0.29999999999999993,0.7,0.27548959851264954],"rt":[0.32000000000000006,-0.7,0.2906383275985718],"seat":[0,0.8381811396814469,-0.27]}};
const SCG={};const makeSC=(ki,col)=>{const k=KIT[ki],D=window.SCAR[k.sc],g=new T.Group(),b=new T.Group();g.rotation.order='YXZ';
 const G=SCG[k.sc]??=(()=>{const o={};for(const n of ['paint','glass','metal','matte','gloss','head','tail'])if(D[n])o[n]=bkGeo(D[n]);for(const [n,w] of [['fw','FL'],['rw','RL']]){const q=bkGeo(D[n]||D.wheel);if(D[n])q.translate(-D.w[w][0],-D.w[w][1],-D.w[w][2]);o[n]=[q,q.clone().rotateY(Math.PI)]}return o})();
 const MT=SCG.mt??={metal:mat({vertexColors:true,roughness:.26,metalness:.88,envMapIntensity:1.3,side:T.DoubleSide}),matte:mat({vertexColors:true,roughness:.5,metalness:.12,side:T.DoubleSide}),gloss:new T.MeshPhysicalMaterial({vertexColors:true,roughness:.25,metalness:.2,clearcoat:.9,clearcoatRoughness:.06,envMapIntensity:1.1,side:T.DoubleSide}),wheel:mat({vertexColors:true,roughness:.4,metalness:.45,side:T.DoubleSide})};
 const paint=paintMat(col);paint.side=T.DoubleSide;const E=new T.BufferGeometry();E.setAttribute('position',new T.Float32BufferAttribute([],3));const M=(ge,m,sh=1)=>{const q=new T.Mesh(ge,m);q.castShadow=!!sh;b.add(q);return q};
 const body=M(G.paint.clone(),paint);body.userData.keep=1;const cab=M(G.glass.clone(),mat({color:0x0a0f12,roughness:.04,metalness:.2,transparent:true,opacity:.62,envMapIntensity:1.5,side:T.DoubleSide}),0);cab.renderOrder=2;M(G.metal.clone(),MT.metal);M(G.matte.clone(),MT.matte);
 M(G.head.clone(),mat({color:0xe8eef2,roughness:.08,emissive:0xf2f6ff,emissiveIntensity:1.1,side:T.DoubleSide}),0);const tail=mat({color:0x6a0c08,roughness:.2,emissive:0xff1606,emissiveIntensity:.7,side:T.DoubleSide});M(G.tail.clone(),tail,0);
 if(G.gloss)M(G.gloss.clone(),MT.gloss);const ext=b.children.slice(),hood=new T.Mesh(E,paint);hood.visible=false;hood.frustumCulled=false;b.add(hood);if(!k.g){k.g={};flames(k,k.g)}const fl=FIRE.make(k,b);
 const wh=[];for(const [n,w,fr] of [['rw','RL',false],['fw','FL',true]])for(const s of [1,-1]){const c=D.w[w],h=new T.Group(),q=new T.Mesh(G[n][s>0?0:1],MT.wheel);q.castShadow=true;h.position.set(s*c[0],c[1]+.012,c[2]);h.userData.dy=c[1]-k.WR;h.userData.r=c[3];h.add(q);g.add(h);wh.push([h,q,fr])}
 const bl=new T.Mesh(new T.PlaneGeometry(3.1,5.5),mBlob);bl.rotation.x=-Math.PI/2;bl.position.set(0,.05,0);bl.renderOrder=1;g.add(bl);g.add(b);scene.add(g);
 return {ext,hood,k,fl,g,b,cab,wh,tail,paint,roll:0,pit:0,rv:0,pv:0,spin:0}};
const vTop=k=>{let v=k.pv?30:Math.cbrt(k.P/k.D);if(k.pv)for(let i=0;i<30;i++)v=mix(v,Math.sqrt(Math.max(4,(k.P/v-.2)/k.D)),.4);return v};
const pvM={},pvT={};
const pvTex=n=>pvT[n]??=(()=>{const s=window.PVT?.[n];if(!s)return null;const t=new T.Texture(s);t.needsUpdate=true;t.flipY=false;t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;t.colorSpace=T.SRGBColorSpace;return t})();
// a wheel pair from the traffic model becomes two wheels of its own
const pvHalf=(g,s)=>{const p=g.attributes.position,ix=g.index.array,L=[];let a=9,b=-9;for(let i=0;i<ix.length;i+=3){const x=(p.getX(ix[i])+p.getX(ix[i+1])+p.getX(ix[i+2]))/3;if(s&&x*s<=0)continue;for(let e=0;e<3;e++){L.push(ix[i+e]);const v=p.getX(ix[i+e]);a=Math.min(a,v);b=Math.max(b,v)}}
 const map=new Map(),nx=L.map(v=>{let q=map.get(v);if(q===undefined)map.set(v,q=map.size);return q}),o=new T.BufferGeometry(),c=(a+b)/2;for(const n in g.attributes){const A=g.attributes[n],z=A.itemSize,B=new A.array.constructor(map.size*z);for(const [v,q] of map)for(let e=0;e<z;e++)B[q*z+e]=A.array[v*z+e]-(n==='position'&&!e?c:0);o.setAttribute(n,new T.BufferAttribute(B,z,A.normalized))}o.setIndex(nx);return {g:o,x:c}};
PV.forEach(k=>{ENG[k.n]=k.eng;KIT.push(k)});
{const i=KIT.length,BIKE=BKM.BIKE;ENG['Falak R4']=[12500,1400,6,.07,.35,1.05,'i6',1.42];
 KIT.push({bike:1,cat:3,n:'Falak R4',c:'Sport motorcycle',t:'Two wheels and a rider. Very quick off the line, leans hard into bends and lifts its front wheel.',st:[94,96,84,66,96],P:160,D:.00058,mu:1.0,tr:.66,bk:.95,nos:1,snd:1.45,wh:.8,mass:.28,cd:-2.6,cy:-.55,gs:.62,AX:[BIKE.rt[1],BIKE.ft[1]],WR:BIKE.ft[0],WRr:BIKE.rt[0],TR:.02,bc:[1.12,.95],xl:-1.1,xw:-.65,seat:[0,1.2,BIKE.seat[2]],W:.8,BT:[[-1.04,.22,.3,.6,.85,.7],[1.04,.22,.3,.6,.85,.7]],ex:[[.12,.45,-.95]],hn:[['h7',1.1,1]]});
 gearing(KIT[i]);PLY[i]=[[.6,-1.0],[.72,.9]];BGY[i]=[.95,.7]}
window.__sc=()=>{const add=(o,eng)=>{const D=SCM[o.sc];const i=KIT.length;ENG[o.n]=eng;KIT.push({...KIT[0],g:null,pc:null,cat:0,AX:[D.w.RL[2],D.w.FL[2]],WR:D.w.FL[1],TR:D.w.FL[0],BT:[[D.b[0][2],.95,.2,.6,.9,.7],[D.b[1][2],.95,.2,.6,.9,.7]],CT:[[D.b[0][2],D.b[1][1],.8,.6],[D.b[1][2],D.b[1][1],.8,.6]],ex:[[.2,.34,D.b[0][2]+.05],[-.2,.34,D.b[0][2]+.05]],...o});delete KIT[i].pc;delete KIT[i].g;gearing(KIT[i]);PLY[i]=o.ply||[[.42,.24],[.72,.4]];BGY[i]=o.ply?[Math.min(1.1,D.b[1][1]*.72),.55]:[.84,.6]};
  const C=(sc,n,c,tx,st,o,eng)=>add({sc,n,c,t:tx,st,nos:1,snd:1.1,wh:.42,dirt:.5,mu:1,tr:.78,bk:1.04,...o,D:o.P/Math.pow(o.v/3.6,3)},eng);
  C('mid','Trishul V10','Mid-engine supercar','Low, wide and loud. The engine sits behind the seats and pulls hard to 340 km/h.',[94,93,95,70,46],{P:205,v:340,mu:1.08,tr:.84,bk:1.12,nos:.95,snd:1.2},[8700,1000,7,.05,.6,1.04,'v8',1.12]);
  C('rear','Baaz R','Rear-engine sports car','A flat six behind the rear axle. Huge grip out of slow bends.',[88,92,97,66,60],{P:178,v:318,mu:1.1,tr:.92,bk:1.14,ply:[[.44,.26],[.6,.34]]},[9000,950,7,.05,.6,1.03,'ss',1.06]);
  C('muscle','Bahadur 427','Muscle coupe','Seven litres up front, drive at the back, and plenty of smoke.',[82,86,74,78,82],{P:158,v:292,mu:.95,tr:.66,wh:.7,ply:[[.46,.3],[.66,.36]]},[6600,750,6,.16,.25,1.08,'ds8',.92]);
  C('volt','Bijli GT','Electric super saloon','Two motors, no gears and silent launches that push you into the seat.',[90,98,86,72,30],{P:190,v:325,mu:1.02,tr:.94,ply:[[.5,.3],[.74,.42]]},[15000,0,1,0,0,1.04,'ev',.92]);
  C('sport','Vikram S','Sports saloon','Four doors, a twin-turbo six and room for the family.',[85,84,87,66,48],{P:142,v:300,mu:1.02,tr:.8,ply:[[.5,.3],[.76,.42]]},[7200,800,8,.08,.35,1.1,'lo',1.08]);
  C('hatch','Titli R','Hot hatch','Small, light and eager. Best on twisty roads.',[70,74,86,62,44],{P:104,v:262,mu:1,tr:.68,ply:[[.5,.32],[.82,.46]]},[7600,850,6,.12,.42,1.05,'oe',1.16]);
  C('exec','Nawab L','Executive saloon','Quiet, heavy and very quick when you ask.',[74,70,72,58,22],{P:112,v:268,mu:.94,tr:.7,wh:.2,rl:1.2,ply:[[.5,.3],[.8,.46]]},[6400,700,8,.12,.3,1.12,'i6',.84]);
  C('limo','Maharaja V12','Grand limousine','Two and a half tonnes of comfort with twelve cylinders.',[70,62,60,56,14],{P:96,v:255,mu:.9,tr:.66,wh:.12,rl:1.4,mass:1.4,cy:.1,cd:.4,ply:[[.56,.34],[.92,.52]]},[6000,650,8,.14,.22,1.12,'v12',.74]);
  C('off','Sher 4x4','Off-road wagon','Boxy, tall and unstoppable on dirt.',[58,60,58,60,24],{P:82,v:215,mu:.88,tr:.7,wh:.16,rl:1.6,dirt:.85,mass:1.5,cy:.35,cd:.6,ply:[[.66,.42],[.95,.6]]},[6000,700,8,.14,.2,1.1,'ctv',.82]);
  C('lt','Cheetah LT','Long-tail hypercar','The fastest machine in the garage. Nine gears and a top speed of 1000 km/h.',[100,96,96,72,40],{P:2700,v:1000,mu:1.3,tr:.95,bk:1.5,snd:1.25,ply:[[.42,.24],[.72,.4]]},[9800,1000,9,.03,.35,1.05,'v12',1.12]);
  C('trk','Baaz R Track','Track sports car','Wide hips, high wing and hardly any trim. Corners flat out.',[90,95,100,68,52],{P:196,v:312,mu:1.2,tr:.96,bk:1.22,ply:[[.44,.26],[.6,.34]]},[9400,1000,7,.04,.62,1.03,'ss',1.14]);
  C('mid2','Trishul S','Mid-engine coupe','The road version of the V10: no wing, softer springs, same noise.',[92,90,90,70,46],{P:188,v:328,mu:1.04,tr:.82,ply:[[.42,.24],[.72,.4]]},[8500,950,7,.06,.58,1.04,'gv8',1.14]);
  C('suv5','Garud X','Performance SUV','Tall, wide and far quicker than it looks.',[76,80,74,64,30],{cat:1,P:128,v:278,mu:.96,tr:.86,wh:.2,rl:1.3,dirt:.78,mass:1.4,cy:.3,cd:.5,ply:[[.6,.36],[.95,.6]]},[6800,700,8,.1,.25,1.08,'bv8',1.02]);
  C('suv7','Parivar 7','Seven-seat SUV','Room for the whole family and their bags.',[60,54,60,56,18],{cat:1,P:74,v:212,mu:.88,tr:.7,wh:.12,rl:1.5,dirt:.75,mass:1.5,cy:.25,cd:.7,ply:[[.6,.36],[.95,.6]]},[5000,700,8,.16,.18,1.08,'i6',.78]);
  C('pick','Bhalu Pickup','Crew-cab pickup','Five seats, a long bed and plenty of pull.',[56,58,52,60,26],{cat:1,P:80,v:205,mu:.86,tr:.7,wh:.2,rl:1.6,dirt:.85,mass:1.6,cy:.35,cd:1,ply:[[.7,.42],[1,.6]]},[5600,650,8,.15,.18,1.08,'ds8',.8]);
  C('retro','Bachcha 600','Classic city car','Small, round and full of charm. Fits through any gap.',[34,30,62,44,16],{cat:1,P:36,v:128,mu:.82,tr:.55,wh:.1,rl:1.5,mass:.7,cd:-.5,ply:[[.5,.32],[.75,.45]]},[5600,900,4,.28,.3,1.02,'sz',1.22]);
  C('sev','Purano 72','Seventies hatchback','Square lights, thin pillars and a light back end.',[48,46,66,48,28],{cat:1,P:58,v:172,mu:.86,tr:.6,wh:.2,rl:1.4,mass:.85,ply:[[.5,.32],[.8,.46]]},[6200,850,5,.22,.35,1.03,'oe',.94])};
{const i=KIT.length,B=BKM.BIKE2;ENG['Toofan X1100']=[14500,1500,6,.06,.3,1.2,'exh',1.55];
 KIT.push({bike:1,bike2:1,cat:3,n:'Toofan X1100',c:'Hyperbike 1100 cc',t:'Our fastest machine. A full racing body with wings, built for 400 km/h.',st:[100,100,90,78,100],P:420,D:.00029,mu:1.12,tr:.66,bk:1.05,nos:1,snd:1.6,wh:.8,mass:.3,cd:-2.6,cy:-.55,gs:.62,AX:[B.rt[1],B.ft[1]],WR:B.ft[0],WRr:B.rt[0],TR:.02,bc:[1.12,.95],xl:-1.1,xw:-.65,seat:[0,1.12,B.seat[2]],W:.8,BT:[[-1.04,.22,.3,.6,.85,.7],[1.04,.22,.3,.6,.85,.7]],ex:[[.14,.75,-.9]],hn:[['h7',1.1,1]]});
 gearing(KIT[i]);PLY[i]=[[.6,-1.0],[.72,.9]];BGY[i]=[.95,.7]}
window.__sc?.();

PV[0].bar=1;PV[0].tw=['bar','#1f9a4a'];PV[1].tw=['big','#c8323f'];PV[2].tw=['big','#f2c230'];PV[3].tw=['four','#8f9aa3'];PV[4].tw=['round','#8f9aa3'];PV[5].tw=['round','#2f9a52'];PV[6].tw=['flat','#2fd0c0'];
/* ---------- vehicles built for this game: decorated truck, city bus, auto rickshaw ---------- */
const OWNV={};
const vkit=()=>{const P=[],C=[],K=[],G=[],A=[],H=[],Tl=[],D=[];
 const RB=(w,h,d,r=.04)=>{const s=new T.Shape(),x=w/2-r,y=h/2-r;s.moveTo(-x,-h/2);s.lineTo(x,-h/2);s.quadraticCurveTo(w/2,-h/2,w/2,-y);s.lineTo(w/2,y);s.quadraticCurveTo(w/2,h/2,x,h/2);s.lineTo(-x,h/2);s.quadraticCurveTo(-w/2,h/2,-w/2,y);s.lineTo(-w/2,-y);s.quadraticCurveTo(-w/2,-h/2,-x,-h/2);
  const t=Math.min(r,d*.3),dp=d-2*t,g=new T.ExtrudeGeometry(s,{depth:dp,bevelEnabled:true,bevelThickness:t,bevelSize:t*.6,bevelOffset:-t*.6,bevelSegments:3,curveSegments:5});g.translate(0,0,-dp/2);return g};
 const profile=(draw,w,r=.07)=>{const s=new T.Shape();draw(s);const g=new T.ExtrudeGeometry(s,{depth:w-2*r,bevelEnabled:true,bevelThickness:r,bevelSize:r,bevelOffset:-r,bevelSegments:4,curveSegments:14});g.translate(0,0,-(w-2*r)/2);g.rotateY(-Math.PI/2);return g};
 const art=(w,h,f,pw,ph,x,y,z,ry=0,rx=0,o={})=>{const g=new T.PlaneGeometry(pw,ph);A.push([g,pvArt(w,h,f,{side:T.FrontSide,roughness:.34,...o}),x,y,z,ry,rx])};
 return {P,C,K,G,A,H,Tl,D,RB,profile,art,done:extra=>({body:join(P),black:join(C),chrome:join(K),glass:join(G),head:join(H),tail:join(Tl),pilot:D.length?join(D):null,art:A,...extra})}};
const truckParts=()=>{const {P,C,K,G,A,H,Tl,RB,profile,art,done}=vkit();
 const RED='#b81d18',BLUE='#1247a8',YEL='#f2b21b',GRN='#0d7a4b',ORG='#e86a12',CRM='#f4ecd8',WOOD='#7b4a22',STEEL='#c9ced2',BLK='#121416';
 // ---- chassis
 for(const s of [1,-1])C.push([RB(.14,.24,7.2),BLK,s*.45,.74,-.2]);for(const z of [-3.3,-2.2,-1,.2,1.3])C.push([box(.9,.12,.1),BLK,0,.72,z]);
 K.push([cyl(.29,.29,.95,24),STEEL,1.02,.72,.35,Math.PI/2]);for(const z of [0,.7])C.push([cyl(.3,.3,.06,24),BLK,1.02,.72,z,Math.PI/2]);
 C.push([RB(.4,.4,.85),BLK,-1.02,.72,.4]);for(const s of [1,-1])K.push([box(.05,.05,2.6),STEEL,s*1.2,.62,-.55],[box(.05,.05,2.6),STEEL,s*1.2,.9,-.55]);
 // ---- cab
 const cab=s=>{s.moveTo(1.98,.9);s.lineTo(2.34,.9);s.absarc(2.936,.5,.62,Math.PI*.8,Math.PI*.2,true);s.lineTo(3.56,.74);s.lineTo(3.84,.74);s.quadraticCurveTo(3.9,.76,3.9,.9);s.lineTo(3.9,1.68);s.quadraticCurveTo(3.89,1.76,3.86,1.82);s.lineTo(3.72,2.62);s.quadraticCurveTo(3.68,2.78,3.5,2.8);s.quadraticCurveTo(2.8,2.86,2.12,2.8);s.quadraticCurveTo(1.98,2.78,1.98,2.64);s.closePath()};
 P.push([profile(cab,2.42),BLUE]);
 // colour bands round the cab
 for(const s of [1,-1]){P.push([box(.012,.13,1.86),YEL,s*1.214,1.66,2.93],[box(.014,.035,1.86),RED,s*1.215,1.56,2.93],[box(.012,.2,1.86),RED,s*1.214,1.43,2.93],[box(.016,.02,1.86),CRM,s*1.216,1.745,2.93]);
  P.push([new T.TorusGeometry(.66,.055,8,30,Math.PI),ORG,s*1.19,.5,2.936,0,Math.PI/2]);
  // door: outline, handle, step
  for(const z of [2.2,3.42])C.push([box(.008,1.45,.014),BLK,s*1.218,1.82,z]);C.push([box(.008,.014,1.22),BLK,s*1.218,1.1,2.81]);K.push([RB(.035,.04,.17,.012),STEEL,s*1.24,1.62,2.38],[box(.28,.05,.5),STEEL,s*1.14,.7,2.2]);
  // window: frame and glass
  K.push([RB(1.06,.7,.03,.09),STEEL,s*1.213,2.18,2.84,0,s*Math.PI/2]);G.push([new T.PlaneGeometry(.98,.62),'#101b22',s*1.232,2.18,2.84,0,s*Math.PI/2]);
  art(256,256,(g,w)=>{pvFlower(g,w/2,w/2,100,'#ffd23a','#ff5a3a',10);pvFlower(g,w/2,w/2,46,'#fff4f0','#e0246a',8)},0,0,.3,.3,s*1.228,1.2,2.45,s*Math.PI/2);
  // mirrors on stalks
  C.push([cyl(.018,.018,.34,8),BLK,s*1.36,2.34,3.66,0,0,Math.PI/2],[cyl(.018,.018,.34,8),BLK,s*1.36,1.86,3.66,0,0,Math.PI/2],[RB(.17,.46,.09,.035),BLK,s*1.55,2.1,3.66]);K.push([box(.13,.4,.008),'#dfe8ee',s*1.55,2.1,3.608])}
 // ---- windscreen, two panes in a chrome surround
 const tl=-.172,wy=2.21,wz=3.825;K.push([RB(2.3,.82,.04,.08),STEEL,0,wy,wz-.012,tl]);
 for(const s of [1,-1]){G.push([new T.PlaneGeometry(1.06,.72),'#14222b',s*.56,wy,wz+.014,tl]);C.push([box(.55,.014,.012),BLK,s*.6,wy-.2,wz+.062,tl,0,s*.42])}
 K.push([box(.05,.74,.03),STEEL,0,wy,wz+.015,tl]);
 art(1024,128,(g,w,h)=>{g.fillStyle='#b3150f';g.fillRect(0,0,w,h);g.fillStyle='#ffd23a';for(let x=16;x<w;x+=44){g.beginPath();g.moveTo(x,h);g.lineTo(x+16,h-30);g.lineTo(x+32,h);g.fill()}g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font='800 62px '+PVF;g.fillText('★  शुभ यात्रा  ★',w/2,h*.42)},2.24,.2,0,2.67,3.785,0,tl);
 // ---- nose: painted panel, chrome grille, lamps, bumper
 art(1024,440,(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#c8221a');q.addColorStop(1,'#8c120e');g.fillStyle=q;g.beginPath();g.roundRect(4,4,w-8,h-8,34);g.fill();g.strokeStyle='#f2c230';g.lineWidth=12;g.stroke();g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.roundRect(20,20,w-40,h-40,24);g.stroke();
  g.fillStyle='#f4ecd8';g.beginPath();g.roundRect(262,40,500,96,20);g.fill();g.fillStyle='#8c120e';g.textAlign='center';g.textBaseline='middle';g.font='800 76px '+PVF;g.fillText('RAJA HD',w/2,92);
  for(const x of [132,w-132]){pvFlower(g,x,92,62,'#ffd23a','#0d7a4b',10);g.fillStyle='#0d7a4b';g.beginPath();g.arc(x,300,104,0,7);g.fill();g.strokeStyle='#f2c230';g.lineWidth=8;g.stroke()}
  g.fillStyle='#f2c230';g.font='700 34px '+PVF;g.fillText('AARU ROADWAYS',w/2,412)},2.24,.96,0,1.24,3.905);
 K.push([RB(1.04,.5,.04,.05),'#8d949a',0,1.12,3.915]);C.push([box(.96,.42,.02),BLK,0,1.12,3.935]);for(let i=0;i<8;i++)K.push([RB(.96,.022,.025,.008),STEEL,0,.93+i*.054,3.952]);K.push([new T.TorusGeometry(.075,.014,8,24),STEEL,0,1.12,3.972],[cyl(.068,.068,.012,24),YEL,0,1.12,3.966,Math.PI/2]);
 for(const s of [1,-1]){const x=s*.82;K.push([new T.TorusGeometry(.15,.03,10,32),STEEL,x,1.13,3.93],[new T.TorusGeometry(.185,.012,6,32),STEEL,x,1.13,3.915]);
  const l=new T.SphereGeometry(.14,24,10,0,Math.PI*2,0,1.15);l.rotateX(Math.PI/2);l.scale(1,1,.42);H.push([l,'#ffffff',x,1.13,3.885]);K.push([cyl(.05,.05,.03,16),ORG,s*1.04,1.45,3.9,Math.PI/2])}
 K.push([RB(2.52,.2,.2,.06),STEEL,0,.66,3.95]);C.push([box(2.3,.05,.03),BLK,0,.66,4.056]);for(const x of [-.95,-.6,.6,.95])C.push([box(.16,.07,.03),x*x>.5?RED:CRM,x,.66,4.062]);
 for(let i=0;i<13;i++){const x=-1.08+i*.18;K.push([cyl(.004,.004,.1,5),STEEL,x,.51,4.0],[new T.ConeGeometry(.028,.09,8),i%2?YEL:'#d8dde0',x,.43,4.0])}
 // ---- the crown over the cab
 {const s=new T.Shape();s.moveTo(-1.2,0);s.lineTo(1.2,0);s.lineTo(1.2,.3);s.quadraticCurveTo(.95,.42,.78,.3);s.quadraticCurveTo(.55,.68,.3,.5);s.quadraticCurveTo(0,.95,-.3,.5);s.quadraticCurveTo(-.55,.68,-.78,.3);s.quadraticCurveTo(-.95,.42,-1.2,.3);s.closePath();
  const g=new T.ExtrudeGeometry(s,{depth:.08,bevelEnabled:true,bevelThickness:.025,bevelSize:.025,bevelOffset:-.025,bevelSegments:3,curveSegments:16});P.push([g,ORG,0,2.8,3.4]);
  const f=new T.ShapeGeometry(s,16),u=f.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,(u.getX(i)+1.2)/2.4,u.getY(i)/.82);
  A.push([f,pvArt(1024,352,(g,w,h)=>{const q=g.createLinearGradient(0,0,0,h);q.addColorStop(0,'#1a8a57');q.addColorStop(1,'#0c5c3a');g.fillStyle=q;g.fillRect(0,0,w,h);g.fillStyle='#b3150f';g.fillRect(0,h-92,w,92);g.fillStyle='#f2c230';g.fillRect(0,h-100,w,10);g.fillRect(0,h-12,w,12);
    pvBird(g,238,h-168,1.05,1);pvBird(g,w-238,h-168,1.05,-1);pvFlower(g,w/2,124,86,'#ffd23a','#e0246a',12);pvFlower(g,w/2,124,38,'#fff4f0','#ff7a1a',8);for(const x of [66,w-66])pvFlower(g,x,h-160,40,'#ffd23a','#fff',8);
    g.fillStyle='#ffe9a8';g.textAlign='center';g.textBaseline='middle';g.font='800 56px '+PVF;g.fillText('जय भारत',w/2,h-52);for(let x=26;x<w;x+=52){g.beginPath();g.arc(x,h-110,7,0,7);g.fill()}},{side:T.FrontSide,roughness:.3}),0,2.8,3.51,0,0])}
 for(const x of [-.95,-.5,0,.5,.95])K.push([cyl(.05,.05,.07,16),STEEL,x,2.9,3.62,Math.PI/2]),H.push([new T.CircleGeometry(.038,14),x?'#ffc25a':'#ffffff',x,2.9,3.658]);
 for(const s of [1,-1])K.push([new T.ConeGeometry(.1,.38,20,1,true),STEEL,s*.66,2.95,2.95,-Math.PI/2],[cyl(.022,.03,.34,8),STEEL,s*.66,2.95,2.62,Math.PI/2]);
 // ---- cargo body
 const Z0=-3.9,Z1=1.84,Y0=1.06,Y1=2.98,L=Z1-Z0,ZC=(Z0+Z1)/2;
 P.push([RB(2.44,.14,L,.03),'#5a2f14',0,Y0,ZC]);
 for(const s of [1,-1]){P.push([box(.07,Y1-Y0,L),WOOD,s*1.19,(Y0+Y1)/2,ZC]);
  for(let i=0;i<=6;i++){const z=Z0+.04+i*(L-.08)/6;P.push([RB(.07,Y1-Y0+.06,.09,.02),RED,s*1.245,(Y0+Y1)/2+.03,z]);K.push([new T.SphereGeometry(.055,12,8),STEEL,s*1.24,Y1+.11,z])}
  for(const [y,c] of [[Y0+.03,YEL],[Y1-.02,GRN]])P.push([RB(.075,.11,L,.025),c,s*1.25,y,ZC]);
  art(2048,672,(g,w,h)=>{const n=6,pw=w/n;
    // upper planks, painted
    for(let j=0;j<3;j++){g.fillStyle=['#e86a12','#d95a0c','#e86a12'][j];g.fillRect(0,j*46,w,44);g.fillStyle='rgba(60,20,0,.55)';g.fillRect(0,j*46+44,w,3)}
    for(let x=20;x<w;x+=92){pvFlower(g,x+26,68,34,'#fff4d8','#b3150f',8)}
    g.fillStyle='#1247a8';g.fillRect(0,140,w,h-140);
    for(let i=0;i<n;i++){const x=i*pw,cx=x+pw/2,cy=(140+h-70)/2+4,bg=['#b3150f','#0d7a4b','#1247a8'][i%3];
     g.fillStyle='#f2c230';g.beginPath();g.roundRect(x+20,158,pw-40,h-250,26);g.fill();g.fillStyle='#fff';g.beginPath();g.roundRect(x+32,170,pw-64,h-274,20);g.fill();
     const q=g.createRadialGradient(cx,cy,20,cx,cy,220);q.addColorStop(0,bg);q.addColorStop(1,'#10233f');g.fillStyle=q;g.beginPath();g.roundRect(x+40,178,pw-80,h-290,16);g.fill();
     if(i%2)pvBird(g,cx+(s>0?-12:12),cy+34,1.7,s);else{pvFlower(g,cx,cy,104,'#ff4f86','#ffe4ec',12);pvFlower(g,cx,cy,44,'#ffd23a','#fff',8)}
     for(const a of [-1,1])for(const b of [-1,1])pvFlower(g,cx+a*(pw/2-72),cy+b*130,27,'#ffd23a','#ff7a1a',6)}
    g.fillStyle='#8c120e';g.fillRect(0,h-70,w,70);for(let x=0;x<w;x+=64){g.fillStyle=(x/64)%2?'#f2c230':'#f7f3e6';g.beginPath();g.moveTo(x+32,h-62);g.lineTo(x+56,h-35);g.lineTo(x+32,h-8);g.lineTo(x+8,h-35);g.fill();g.fillStyle='#0d7a4b';g.beginPath();g.arc(x+32,h-35,8,0,7);g.fill()}
    for(const y of [142,h-78]){g.fillStyle='#fff';g.fillRect(0,y,w,6)}},L-.16,Y1-Y0-.14,s*1.232,(Y0+Y1)/2,ZC,s*Math.PI/2);
  // hanging chains and mud guards
  for(let i=0;i<22;i++){const z=Z0+.2+i*.25;K.push([cyl(.004,.004,.12,5),STEEL,s*1.25,Y0-.1,z],[new T.ConeGeometry(.026,.08,8),i%2?YEL:'#d8dde0',s*1.25,Y0-.19,z,Math.PI])}
  P.push([new T.TorusGeometry(.6,.05,8,28,Math.PI),BLK,s*1.12,.5,-3.03,0,Math.PI/2]);C.push([box(.55,.5,.03),BLK,s*.92,.55,-3.86])}
 // front board above the cab, tail gate with the old highway greeting
 P.push([RB(2.44,Y1-Y0,.09,.03),WOOD,0,(Y0+Y1)/2,Z1]);P.push([RB(2.46,.13,.12,.04),GRN,0,Y1,Z1]);
 P.push([RB(2.44,Y1-Y0,.09,.03),WOOD,0,(Y0+Y1)/2,Z0]);
 art(1024,800,(g,w,h)=>{g.fillStyle='#1247a8';g.fillRect(0,0,w,h);g.strokeStyle='#f2c230';g.lineWidth=18;g.strokeRect(20,20,w-40,h-40);g.strokeStyle='#fff';g.lineWidth=4;g.strokeRect(42,42,w-84,h-84);g.textAlign='center';g.textBaseline='middle';
   g.fillStyle='#b3150f';g.beginPath();g.roundRect(90,80,w-180,170,30);g.fill();g.fillStyle='#ffe9a8';g.font='800 104px '+PVF;g.fillText('HORN OK PLEASE',w/2,170,w-240);
   pvBird(g,250,470,2,1);pvBird(g,w-250,470,2,-1);pvFlower(g,w/2,420,110,'#ff4f86','#ffe4ec',12);pvFlower(g,w/2,420,46,'#ffd23a','#fff',8);g.fillStyle='#f4ecd8';g.font='800 70px '+PVF;g.fillText('फिर मिलेंगे',w/2,640);g.font='700 44px '+PVF;g.fillText('USE DIPPER AT NIGHT',w/2,730)},2.3,1.8,0,(Y0+Y1)/2,Z0-.052,Math.PI);
 C.push([box(2.3,.2,.08),BLK,0,.78,-3.88]);for(const s of [1,-1]){K.push([cyl(.1,.1,.04,24),STEEL,s*.95,.78,-3.93,Math.PI/2]);Tl.push([cyl(.072,.072,.03,24),'#ffffff',s*.95,.78,-3.95,Math.PI/2],[box(.16,.09,.02),'#ffffff',s*.68,.78,-3.93])}
 return done({
  wheels:k=>{const L=[];for(const [z,fr] of [[k.AX[0],false],[k.AX[1],true]])for(const side of [1,-1])L.push({z,fr,side,x:side*(fr?1.02:1.06),r:.5,w:fr?.36:.32,dual:fr?0:.34,type:'truck'});return L},blob:[2.5,7.9]})};
const makeOwn=(ki,col)=>{const k=KIT[ki],o=pvKit(k),p=OWNV[k.pv]??=(k.pv==='indian-decorated-truck'?truckParts:k.pv==='auto-rickshaw'?autoParts:busParts)(),g=new T.Group(),b=new T.Group();g.rotation.order='YXZ';
 const paint=paintMat('#ffffff');paint.vertexColors=true;paint.metalness=.22;paint.roughness=.38;paint.userData.own=1;
 const chrome=pvM.tch??=mat({vertexColors:true,roughness:.2,metalness:.85,envMapIntensity:1.3}),black=pvM.tbk??=mat({vertexColors:true,roughness:.62,metalness:.15}),gl=pvM.tgl??=mat({color:0x070d12,roughness:.05,metalness:.15,envMapIntensity:.75});
 const M=(ge,m,sh=1)=>{const q=new T.Mesh(ge,m);q.castShadow=!!sh;q.receiveShadow=true;b.add(q);return q};
 const body=M(p.body,paint);body.userData.keep=1;const cab=M(p.glass,gl,0);M(p.chrome,chrome);M(p.black,black);
 M(p.head,mat({color:0xf2f6f8,roughness:.08,emissive:0xfff3da,emissiveIntensity:.8}),0);const tail=mat({color:0x5a0906,roughness:.2,emissive:0xff1606,emissiveIntensity:.6});M(p.tail,tail,0);
 if(p.pilot){const q=M(p.pilot,black);q.userData.pilot=1}
 for(const [ge,m,x,y,z,ry,rx] of p.art){const q=M(ge,m,0);q.position.set(x,y,z);q.rotation.order='YXZ';q.rotation.set(rx,ry,0);q.userData.art=1}
 const E=new T.BufferGeometry();E.setAttribute('position',new T.Float32BufferAttribute([],3));const hood=new T.Mesh(E,paint);hood.visible=false;b.add(hood);const fl=FIRE.make(k,b);
 const wm=pvM.wh??=mat({vertexColors:true,roughness:.42,metalness:.38,side:T.DoubleSide}),wh=[],C2=pvM.ow??={};
 for(const s of p.wheels(k)){const geo=C2[k.pv+s.side+s.r+s.w]??=hqW(s.r,s.w,s.side||1,s.type),h=new T.Group(),w=new T.Mesh(geo,wm);w.castShadow=true;h.position.set(s.x,s.r,s.z);h.userData.dy=s.r-k.WR-.012;h.userData.r=s.r;h.add(w);if(s.dual){const w2=new T.Mesh(geo,wm);w2.position.x=-s.side*s.dual;w.add(w2)}g.add(h);wh.push([h,w,s.fr])}
 const bl=new T.Mesh(new T.PlaneGeometry(p.blob[0]*1.42,p.blob[1]*1.2),mBlob);bl.rotation.x=-Math.PI/2;bl.position.set(0,.05,0);bl.renderOrder=1;g.add(bl);g.add(b);const ext=b.children.filter(q=>q!==hood&&q!==fl);scene.add(g);
 return {ext,hood,k,fl,g,b,cab,wh,tail,paint,roll:0,pit:0,rv:0,pv:0,spin:0}};
const busParts=()=>{const {P,C,K,G,H,Tl,RB,profile,art,done}=vkit();
 const RED='#b01c2a',CRM='#f1ede2',YEL='#f2b21b',BLK='#121416',STEEL='#c6ccd0',DRED='#7d1620';
 const zf=4.78,zb=-4.78;
 // ---- shell with wheel arches
 const side=s=>{s.moveTo(zb,.72);s.lineTo(-3.43-.55,.72);s.absarc(-3.43,.5,.55,Math.PI*.87,Math.PI*.13,true);s.lineTo(3.69-.55,.72);s.absarc(3.69,.5,.55,Math.PI*.87,Math.PI*.13,true);s.lineTo(zf,.72);s.lineTo(zf,1.5);s.quadraticCurveTo(zf+.03,1.62,zf,1.72);s.lineTo(zf-.14,2.72);s.quadraticCurveTo(zf-.22,3.02,zf-.6,3.04);s.quadraticCurveTo(0,3.14,zb+.5,3.04);s.quadraticCurveTo(zb+.04,3.0,zb,2.66);s.closePath()};
 P.push([profile(side,2.56,.14),RED]);
 // cream roof, yellow waist band and dark skirt line
 P.push([RB(2.4,.12,9.0,.06),CRM,0,3.08,-.05]);
 for(const s of [1,-1]){P.push([box(.012,.3,9.3),YEL,s*1.283,1.34,0],[box(.016,.035,9.3),CRM,s*1.285,1.52,0],[box(.016,.035,9.3),CRM,s*1.285,1.16,0],[box(.012,.1,9.3),CRM,s*1.283,2.62,0]);
  for(const z of [-3.43,3.69])C.push([new T.TorusGeometry(.58,.05,8,30,Math.PI*.76),BLK,s*1.27,.5,z,0,Math.PI/2,0],[box(.06,.55,.9),BLK,s*1.0,.75,z]);
  art(1024,96,(g,w,h)=>{g.fillStyle=DRED;g.textAlign='center';g.textBaseline='middle';g.font='800 66px '+PVF;g.fillText(s>0?'SAGAR BUS SERVICE':'সাগর পরিবহন',w/2,h/2+3)},2.9,.272,s*1.293,1.34,-.3,s*Math.PI/2,0,{alphaTest:.4})}
 // ---- windows with aluminium frames and guard bars
 const win=(s,z,w,bars=1)=>{K.push([RB(w+.08,.86,.02,.08),STEEL,s*1.278,2.08,z,0,Math.PI/2]);G.push([new T.PlaneGeometry(w-.02,.76),'#101b22',s*1.296,2.08,z,0,s*Math.PI/2]);
  if(bars){for(const y of [1.82,1.94])K.push([cyl(.011,.011,w-.04,6),STEEL,s*1.31,y,z,Math.PI/2]);K.push([box(.012,.76,.022),STEEL,s*1.305,2.08,z])}};
 for(const s of [1,-1])for(let i=0;i<7;i++){const z=-4.15+i*1.03;if(s>0&&i===6)continue;win(s,z,.92)}
 // driver's window on the right, passenger door on the left
 win(1,3.55,.7,0);win(1,4.2,.45,0);
 {const s=-1;P.push([box(.014,1.95,.98),DRED,s*1.285,1.72,3.62]);for(const z of [3.38,3.86]){G.push([new T.PlaneGeometry(.38,.9),'#101b22',s*1.296,2.12,z,0,-Math.PI/2]);K.push([cyl(.014,.014,.9,8),STEEL,s*1.32,1.55,z+.17])}C.push([box(.016,1.95,.02),BLK,s*1.29,1.72,3.62]);K.push([box(.3,.05,.9),STEEL,s*1.2,.72,3.62]);win(-1,4.3,.34,0)}
 // ---- front: two-piece windscreen, destination board, grille, lamps, bumper
 const tl=-.138,wz=zf-.05;K.push([RB(2.42,1.04,.04,.1),STEEL,0,2.2,wz-.012,tl]);for(const s of [1,-1]){G.push([new T.PlaneGeometry(1.12,.94),'#14222b',s*.59,2.2,wz+.015,tl]);C.push([box(.6,.016,.012),BLK,s*.62,1.86,wz+.065,tl,0,s*.4])}K.push([box(.05,.96,.03),STEEL,0,2.2,wz+.016,tl]);
 art(768,132,(g,w,h)=>{g.fillStyle='#0b0d0e';g.fillRect(0,0,w,h);g.fillStyle='#ffb020';g.textAlign='center';g.textBaseline='middle';g.font='800 66px '+PVF;g.fillText('12  AARU BAY',w/2,h/2+4,w-40);g.fillStyle='#0b0d0e';for(let i=0;i<w;i+=5)g.fillRect(i,0,1.6,h);for(let i=0;i<h;i+=5)g.fillRect(0,i,w,1.6)},1.5,.26,0,2.84,zf-.165,0,tl,{emissive:0xffffff,emissiveIntensity:.35});
 K.push([RB(1.2,.42,.04,.05),'#8d949a',0,1.12,zf+.005]);C.push([box(1.12,.34,.02),BLK,0,1.12,zf+.028]);for(let i=0;i<6;i++)K.push([RB(1.12,.022,.025,.008),STEEL,0,.98+i*.056,zf+.044]);
 for(const s of [1,-1]){const x=s*.93;K.push([new T.TorusGeometry(.135,.028,10,30),STEEL,x,1.12,zf+.02]);const l=new T.SphereGeometry(.125,24,10,0,Math.PI*2,0,1.15);l.rotateX(Math.PI/2);l.scale(1,1,.4);H.push([l,'#ffffff',x,1.12,zf-.02]);K.push([cyl(.055,.055,.03,16),'#ff8a1a',s*1.08,1.42,zf+.01,Math.PI/2]);
  C.push([cyl(.016,.016,.42,8),BLK,s*1.42,2.48,zf-.05,0,0,Math.PI/2],[RB(.19,.44,.1,.04),BLK,s*1.62,2.26,zf+.02]);K.push([box(.15,.38,.008),'#dfe8ee',s*1.62,2.26,zf-.035])}
 K.push([RB(2.6,.22,.22,.07),STEEL,0,.66,zf+.03]);C.push([box(2.4,.05,.03),BLK,0,.66,zf+.145]);
 // ---- back: window, ladder, lamps, bumper
 K.push([RB(2.1,.82,.03,.1),STEEL,0,2.16,zb-.005]);G.push([new T.PlaneGeometry(2.0,.72),'#101b22',0,2.16,zb-.025,0,Math.PI]);
 art(768,160,(g,w,h)=>{g.fillStyle=YEL;g.beginPath();g.roundRect(4,4,w-8,h-8,22);g.fill();g.fillStyle=DRED;g.textAlign='center';g.textBaseline='middle';g.font='800 58px '+PVF;g.fillText('SAGAR BUS SERVICE',w/2,h/2+3,w-50)},1.9,.4,0,1.42,zb-.035,Math.PI);
 for(const s of [1,-1]){Tl.push([cyl(.08,.08,.03,20),'#ffffff',s*1.0,1.05,zb-.02,Math.PI/2],[cyl(.062,.062,.03,20),'#ffffff',s*1.0,.87,zb-.02,Math.PI/2]);K.push([new T.TorusGeometry(.092,.012,6,20),STEEL,s*1.0,1.05,zb-.02])}
 for(const x of [-.95,-.65])K.push([cyl(.018,.018,2.3,8),STEEL,x,1.95,zb-.1]);for(let y=.95;y<3.1;y+=.3)K.push([cyl(.014,.014,.3,8),STEEL,-.8,y,zb-.1,0,0,Math.PI/2]);
 K.push([RB(2.6,.2,.2,.06),STEEL,0,.66,zb-.02]);
 // ---- roof rack with luggage
 for(const s of [1,-1]){K.push([cyl(.022,.022,6.4,8),STEEL,s*1.05,3.34,-1.2,Math.PI/2]);for(let z=-4.4;z<=2;z+=.8)K.push([cyl(.018,.018,.22,6),STEEL,s*1.05,3.23,z])}
 for(const z of [-4.4,2])K.push([cyl(.022,.022,2.1,8),STEEL,0,3.34,z,0,0,Math.PI/2]);
 [['#6b4a2a',-.45,-3.6,.8,.3,.9],['#2f4f6e',.5,-2.7,.7,.26,.8],['#8a2a22',-.3,-1.5,.9,.24,.7],['#4a4f3a',.4,-.2,.8,.3,1.0]].forEach(([c,x,z,w,h,d])=>C.push([RB(w,h,d,.09),c,x,3.2+h/2,z]));
 return done({wheels:k=>{const L=[];for(const [z,fr] of [[-3.43,false],[3.69,true]])for(const s of [1,-1])L.push({z,fr,side:s,x:s*(fr?1.12:1.14),r:.5,w:fr?.34:.3,dual:fr?0:.32,type:'bus'});return L},blob:[2.6,9.6]})};
const autoParts=()=>{const {P,C,K,G,H,Tl,D,RB,profile,art,done}=vkit();
 const GRN='#12803f',YEL='#f4c20d',BLK='#141618',STEEL='#c6ccd0',SEAT='#6b2b1c';
 // ---- rear tub, floor, nose
 const tub=s=>{s.moveTo(-1.36,.42);s.lineTo(-1.24,.42);s.absarc(-.94,.25,.34,Math.PI*.85,Math.PI*.15,true);s.lineTo(-.55,.34);s.lineTo(-.34,.34);s.lineTo(-.34,.86);s.quadraticCurveTo(-.5,1.0,-.75,.99);s.lineTo(-1.3,.98);s.quadraticCurveTo(-1.4,.96,-1.4,.82);s.closePath()};
 P.push([profile(tub,1.3,.07),GRN]);C.push([RB(1.18,.07,1.3,.03),BLK,0,.36,.28]);
 const nose=s=>{s.moveTo(.76,.36);s.lineTo(.96,.36);s.quadraticCurveTo(1.0,.56,1.18,.58);s.lineTo(1.3,.58);s.quadraticCurveTo(1.44,.66,1.4,.86);s.quadraticCurveTo(1.34,1.04,1.1,1.08);s.lineTo(.94,1.1);s.quadraticCurveTo(.78,1.08,.76,.92);s.closePath()};
 P.push([profile(nose,.8,.16),YEL]);P.push([RB(1.22,.66,.07,.03),GRN,0,.72,.8]);P.push([RB(1.24,.09,.09,.03),YEL,0,1.07,.81]);
 // front mudguard and fork
 P.push([new T.TorusGeometry(.29,.055,10,24,Math.PI*.85),GRN,0,.25,1.142,0,Math.PI/2,0,1,1,2.1]);for(const s of [1,-1])K.push([cyl(.022,.022,.46,8),STEEL,s*.11,.46,1.1,-.22]);
 // ---- windscreen, pillars, canvas hood
 for(const s of [1,-1]){P.push([cyl(.028,.028,.76,10),YEL,s*.56,1.44,.78,-.07]);C.push([cyl(.022,.022,.98,10),BLK,s*.6,1.33,-.36]);K.push([cyl(.012,.012,.62,8),STEEL,s*.64,.72,-.02,Math.PI/2])}
 P.push([RB(1.18,.08,.07,.03),YEL,0,1.8,.76]);G.push([new T.PlaneGeometry(1.06,.66),'#16262e',0,1.44,.785,-.07]);K.push([box(.02,.66,.02),STEEL,0,1.44,.795,-.07]);C.push([box(.34,.014,.012),BLK,.08,1.22,.815,0,0,.5]);
 const roof=s=>{s.moveTo(-1.3,1.82);s.lineTo(.84,1.82);s.quadraticCurveTo(.86,1.93,.55,1.97);s.quadraticCurveTo(-.3,2.05,-1.05,1.97);s.quadraticCurveTo(-1.34,1.93,-1.3,1.82)};
 C.push([profile(roof,1.34,.09),BLK]);C.push([RB(1.3,.86,.05,.02),'#1d1f22',0,1.42,-1.31]);G.push([new T.PlaneGeometry(.5,.24),'#2a3942',0,1.52,-1.34,0,Math.PI]);
 for(const s of [1,-1])C.push([box(.03,.3,.62),'#1d1f22',s*.64,1.7,-1.0]);P.push([RB(1.34,.06,2.1,.02),YEL,0,1.815,-.23]);
 // ---- seats, handlebar, meter
 C.push([RB(1.1,.14,.4,.05),SEAT,0,.78,-.92],[RB(1.1,.5,.1,.04),SEAT,0,1.1,-1.16,-.08],[RB(.4,.1,.34,.04),SEAT,0,.7,.1],[RB(.36,.34,.08,.03),SEAT,0,.92,-.08,-.1]);
 K.push([cyl(.02,.02,.6,8),STEEL,0,1.14,.6,0,0,Math.PI/2],[cyl(.025,.03,.4,10),STEEL,0,.94,.68,-.35]);for(const s of [1,-1])C.push([cyl(.03,.03,.11,10),BLK,s*.33,1.14,.6,0,0,Math.PI/2],[RB(.1,.075,.035,.014),BLK,s*.72,1.36,.84]),K.push([cyl(.007,.007,.2,6),STEEL,s*.65,1.3,.83,0,0,s*-.8]);
 // driver
 D.push([RB(.34,.44,.2,.08),'#8a7b52',0,1.08,.08,.08],[new T.SphereGeometry(.105,18,14),'#b07a55',0,1.44,.11],[new T.SphereGeometry(.11,16,8,0,6.3,0,1.3),'#15110e',0,1.46,.095]);
 for(const s of [1,-1])D.push([cyl(.04,.035,.46,8),'#8a7b52',s*.23,1.14,.34,1.1,0,s*-.12],[cyl(.06,.05,.44,8),'#3a3f4a',s*.12,.74,.34,1.3]);
 // ---- lamps, grille, plate surrounds and signs
 {const l=new T.SphereGeometry(.085,20,10,0,Math.PI*2,0,1.2);l.rotateX(Math.PI/2);l.scale(1,1,.45);H.push([l,'#ffffff',0,.9,1.385]);K.push([new T.TorusGeometry(.092,.018,8,24),STEEL,0,.9,1.41])}
 for(const s of [1,-1]){K.push([cyl(.035,.035,.03,14),'#ff8a1a',s*.3,.86,1.34,Math.PI/2]);Tl.push([cyl(.05,.05,.03,16),'#ffffff',s*.5,.84,-1.41,Math.PI/2],[box(.06,.08,.02),'#ffffff',s*.5,.7,-1.4])}
 K.push([RB(1.3,.07,.07,.025),STEEL,0,.46,-1.4]);for(let i=0;i<5;i++)C.push([box(.5,.016,.02),BLK,0,.56+i*.04,-1.405]);
 for(const s of [1,-1])art(768,240,(g,w,h)=>{g.fillStyle=YEL;g.fillRect(0,0,w,42);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font='800 80px '+PVF;g.fillText('মেরিন অটো',w/2,120);g.font='700 44px '+PVF;g.fillText('AARU CITY  •  24 HRS',w/2,200)},.86,.27,s*.657,.72,-.84,s*Math.PI/2,0,{alphaTest:.3});
 return done({wheels:k=>[{z:-.94,fr:false,side:1,x:.56,r:.25,w:.15,type:'auto'},{z:-.94,fr:false,side:-1,x:-.56,r:.25,w:.15,type:'auto'},{z:1.142,fr:true,side:1,x:0,r:.24,w:.12,type:'auto'}],blob:[1.3,2.8]})};
// crisp parts and hand-drawn panels laid over the models
const pvRay=v=>{const m=new T.Mesh(v.g,new T.MeshBasicMaterial({side:T.DoubleSide})),G={},C=.08;const grid=ax=>G[ax]??=(()=>{const L=triWin(m,[m],ax,[-1e9,-1e9],[1e9,1e9]),D=new Map();for(let i=0,k=0;i<L.length;i+=14,k++)for(let a=Math.floor(L[i]/C);a<=Math.floor(L[i+1]/C);a++)for(let b=Math.floor(L[i+2]/C);b<=Math.floor(L[i+3]/C);b++){const q=a*4096+b;let l=D.get(q);if(!l)D.set(q,l=[]);l.push(k)}return {L,D}})();
 const hit=(ax,u,y,s)=>{const g=grid(ax),l=g.D.get(Math.floor(u/C)*4096+Math.floor(y/C));return l&&triHit(g.L,u,y,s,1,l)};return {side:(s,y,z)=>{const h=hit('x',z,y,s);return h?Math.abs(h[0]):0},end:(s,x,y)=>{const h=hit('z',x,y,s);return h?h[0]*s:0}}};
// a panel that follows the bodywork: side panels run front to back, end panels left to right
const pvSkin=(at,A0,A1,y0,y1,na,ny,map,off=.012,tol=.12)=>{const D=[],P=[],U=[],I=[];for(let j=0;j<=ny;j++){D.push([]);for(let i=0;i<=na;i++)D[j].push(at(mix(A0,A1,i/na),mix(y0,y1,j/ny)))}const all=D.flat().filter(v=>v>0).sort((a,b)=>a-b),md=all[all.length>>1]||0;
 for(let j=0;j<=ny;j++)for(let i=0;i<=na;i++){let d=0;for(const [a,b] of [[0,0],[1,0],[-1,0],[0,1],[0,-1]]){const q=D[j+a]?.[i+b];if(q)d=Math.max(d,q)}d=clamp(d||md,md-tol,md+tol*.75)+off;P.push(...map(mix(A0,A1,i/na),mix(y0,y1,j/ny),d));U.push(i/na,j/ny);if(i<na&&j<ny){const a=j*(na+1)+i;I.push(a,a+1,a+na+1,a+1,a+na+2,a+na+1)}}
 const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();return g};
const pvArt=(w,h,f,o={})=>{const t=new T.CanvasTexture(cv(w,h,f));t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;return mat({map:t,roughness:.42,metalness:.1,side:T.DoubleSide,envMapIntensity:.9,alphaTest:.5,...o})};
const PVF='Saira,"Noto Sans Bengali",sans-serif';
const pvFlower=(g,x,y,r,a,b,n=8)=>{for(let k=0;k<2;k++)for(let i=0;i<n;i++){const t=(i+k*.5)/n*Math.PI*2;g.save();g.translate(x,y);g.rotate(t);g.fillStyle=k?b:a;g.beginPath();g.ellipse(0,-r*(k?.42:.62),r*(k?.17:.24),r*(k?.36:.42),0,0,7);g.fill();g.restore()}g.fillStyle='#ffd84a';g.beginPath();g.arc(x,y,r*.2,0,7);g.fill();g.fillStyle='#b3201a';g.beginPath();g.arc(x,y,r*.1,0,7);g.fill()};
const pvBird=(g,x,y,s,f)=>{g.save();g.translate(x,y);g.scale(s*f,s);// a peacock of our own
 for(let i=0;i<9;i++){const a=2.05+i*.17,l=88-Math.abs(i-4)*3;g.strokeStyle='#0c6b4e';g.lineWidth=5;g.beginPath();g.moveTo(-8,8);g.quadraticCurveTo(-30,-10+i*4,Math.cos(a)*l,Math.sin(a)*-l*.75);g.stroke();const ex=Math.cos(a)*l,ey=-Math.sin(a)*l*.75;for(const [r,c] of [[11,'#17a07a'],[7,'#f2c230'],[4,'#123a9c']]){g.fillStyle=c;g.beginPath();g.arc(ex,ey,r,0,7);g.fill()}}
 g.strokeStyle='#fff';g.lineWidth=3;g.fillStyle='#19b3cf';g.beginPath();g.moveTo(-14,16);g.bezierCurveTo(-6,34,28,30,28,6);g.bezierCurveTo(28,-14,22,-26,30,-40);g.arc(34,-44,8,Math.PI,0);g.bezierCurveTo(44,-26,44,18,18,30);g.bezierCurveTo(4,38,-14,30,-14,16);g.stroke();g.fill();g.fillStyle='#f2a900';g.beginPath();g.moveTo(42,-46);g.lineTo(54,-41);g.lineTo(42,-39);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(37,-46,2.6,0,7);g.fill();g.strokeStyle='#19b3cf';g.lineWidth=2;for(const d of [-4,0,4]){g.beginPath();g.moveTo(33,-52);g.lineTo(33+d,-64);g.stroke();g.beginPath();g.arc(33+d,-65,2.4,0,7);g.fill()}g.strokeStyle='#e07b1a';g.lineWidth=3;for(const d of [2,12]){g.beginPath();g.moveTo(d,32);g.lineTo(d,46);g.stroke()}g.restore()};
const pvLamp=(x,y,z,r,s=1)=>({rim:[new T.TorusGeometry(r,r*.13,8,28),CH,x,y,z],lens:[(()=>{const g=new T.SphereGeometry(r*.96,20,8,0,6.3,0,1.2);g.rotateX(s*Math.PI/2);g.scale(1,1,.38);return g})(),'#fff',x,y,z-s*r*.12]});
// lamps that follow the shape of the nose and tail: [x from, x to, y from, y to]
const pvStrip=(R0,s,L)=>{const p=[],n=[];for(const [a,b,c,d] of L)for(const q of [1,-1]){const g=pvSkin((x,y)=>R0.end(s,x,y),q*a,q*b,c,d,5,3,(x,y,z)=>[x,y,s*z],.012,.5).toNonIndexed();p.push([g,'#fff'])}return join(p)};
const pvWin=(z0,z1,y0,y1,f)=>pvArt(1024,Math.round(1024*(y1-y0)/(z1-z0)),(g,w,h)=>{const X=z=>(z1-z)/(z1-z0)*w,Y=y=>(y1-y)/(y1-y0)*h,H=g.canvas.height;f(g,X,y=>(y1-y)/(y1-y0)*H)},{roughness:.08,metalness:.3,envMapIntensity:1.5});
const PVX={
'auto-rickshaw':v=>{const R0=pvRay(v),lz=R0.end(1,.41,.95)||1.2,L=[1,-1].map(s=>pvLamp(s*.41,.955,lz+.005,.088)),bz=R0.end(-1,.42,.95)||1.35;
 // the windscreen becomes real glass
 const g=v.g,ix=g.index.array,u=g.attributes.uv,W=[],K=[];for(let i=0;i<ix.length;i+=3){let c=true;for(let e=0;e<3;e++){const a=u.getX(ix[i+e]),b=u.getY(ix[i+e]);if(a<.748||a>.856||b<.37||b>.575)c=false}(c?W:K).push(ix[i],ix[i+1],ix[i+2]);if(!c){let q=0;for(let e=0;e<3;e++){const a=ix[i+e],p=g.attributes.position;if(Math.abs(p.getX(a))<.55&&p.getY(a)>1.2&&p.getY(a)<1.74&&p.getZ(a)>.55)q++}const a=(u.getX(ix[i])+u.getX(ix[i+1])+u.getX(ix[i+2]))/3,b=(u.getY(ix[i])+u.getY(ix[i+1])+u.getY(ix[i+2]))/3;if(q>0&&a>.58&&a<.8&&b>.655&&b<.79)K.length-=3}}
 const body=g.clone();body.setIndex(K);const gl=new T.BufferGeometry();gl.setAttribute('position',g.attributes.position);gl.setAttribute('normal',g.attributes.normal);gl.setIndex(W);v.g=W.length>5?body:g;
 return {glass:W.length>5?gl:null,zW:9,ply:[[1.09,1.03],[.62,.5]],bgy:[.98,.8],eye:[0,1.5,.16],seat:[0,.7,.15],bc:[1.62,1.1],ex:[[.3,.22,-1.36]],
  head:join(L.map(l=>l.lens)),tail:join([1,-1].flatMap(s=>[[cyl(.045,.045,.03,18),'#fff',s*.5,.86,-bz-.012,Math.PI/2],[box(.05,.1,.02),'#fff',s*.5,.75,-bz-.008]])),
  ex1:join([...L.map(l=>l.rim),...[1,-1].flatMap(s=>[[cyl(.008,.008,.24,8),CH,s*.72,1.2,.82,0,0,s*-.9],[box(.13,.09,.025),'#17191b',s*.83,1.27,.83],[box(.115,.075,.004),'#c9d6dc',s*.83,1.27,.815],[cyl(.04,.04,.02,14),'#ff8a1a',s*.5,.8,(R0.end(1,.5,.8)||1.1)+.005,Math.PI/2]]),
   // driver's seat, handlebar and meter
   [box(.62,.09,.36),'#5b2a1c',0,.7,.06],[box(.58,.34,.07),'#5b2a1c',0,.92,-.13,-.1],[box(.5,.3,.3),'#c9a21a',0,.5,.06],
   [cyl(.03,.035,.62,12),'#2a2e31',0,.82,.61,-.35],[cyl(.014,.014,.62,10),CH,0,1.17,.5,0,0,Math.PI/2],[box(.17,.11,.1),'#1b1e20',0,1.19,.54,-.5],...[1,-1].flatMap(s=>[[cyl(.02,.02,.12,12),'#101214',s*.3,1.17,.5,0,0,Math.PI/2],[cyl(.006,.006,.13,8),CH,s*.27,1.17,.55,0,0,Math.PI/2+s*.12]]),
   [box(.09,.13,.06),'#e8e4da',.38,1.12,.7],[box(.07,.04,.005),'#c8281c',.38,1.14,.668]])}},
'indian-state-transport-bus':v=>{const R0=pvRay(v),zf=v.L/2,lz=R0.end(1,.86,.88)||zf-.1,L=[1,-1].map(s=>pvLamp(s*.86,.885,lz+.012,.125)),Z0=-zf+.2,Z1=zf-.2,Y0=.74,Y1=2.4,WW=2048,HH=400;
 const X=z=>(z-Z0)/(Z1-Z0)*WW,Y=y=>(Y1-y)/(Y1-Y0)*HH,A0=v.whl.map(w=>w.z);
 const side=dr=>pvArt(WW,HH,g=>{const rr=(x,y,w,h,r)=>{g.beginPath();g.roundRect(x,y,w,h,r)};g.fillStyle='#b3222f';g.fillRect(0,0,WW,HH);g.fillStyle='#f1ede2';g.fillRect(0,0,WW,Y(2.35));g.fillStyle='#7d1620';g.fillRect(0,Y(2.35),WW,5);if(dr){g.translate(WW,0);g.scale(-1,1)}const word=(t,z,y)=>{g.save();g.translate(X(z),Y(y));if(dr)g.scale(-1,1);g.fillText(t,0,0);g.restore()};
  // waist band with the operator's name
  g.fillStyle='#f4b41a';g.fillRect(0,Y(1.42),WW,Y(1.12)-Y(1.42));g.fillStyle='#fff';g.fillRect(0,Y(1.45),WW,5);g.fillRect(0,Y(1.12),WW,5);g.fillStyle='#7d1620';g.textAlign='center';g.textBaseline='middle';g.font='800 44px '+PVF;word('SAGAR BUS SERVICE',-1.9,1.265);word('সাগর পরিবহন',1.7,1.265);
  // side panels, rivets and hatches
  g.strokeStyle='#8a1822';g.lineWidth=3;for(let z=Z0+.5;z<Z1;z+=1.05){g.beginPath();g.moveTo(X(z),Y(1.1));g.lineTo(X(z),HH);g.stroke();g.fillStyle='#8a1822';for(let y=1.05;y>.66;y-=.09){g.beginPath();g.arc(X(z)+7,Y(y),2,0,7);g.fill()}}g.fillStyle='#9c1c28';g.fillRect(0,Y(.8),WW,HH);
  g.strokeStyle='#8a1822';rr(X(-2.6),Y(1.02),150,60,6);g.stroke();
  // windows: glass, seats inside, sliding frames and safety bars
  const win=(z0,z1,bars=1)=>{const x=X(z0),w=X(z1)-X(z0),y=Y(2.28),h=Y(1.5)-y;g.fillStyle='#d9dde0';rr(x,y,w,h,14);g.fill();const q=g.createLinearGradient(0,y,0,y+h);q.addColorStop(0,'#5d7482');q.addColorStop(.45,'#2a363e');q.addColorStop(1,'#11171b');g.fillStyle=q;rr(x+7,y+7,w-14,h-14,9);g.fill();g.save();rr(x+7,y+7,w-14,h-14,9);g.clip();g.fillStyle='#6a3a2a';for(let i=0;i<2;i++){rr(x+w*(.14+i*.45),y+h*.6,w*.24,h*.5,10);g.fill()}g.fillStyle='#ffffff16';g.beginPath();g.moveTo(x+w*.1,y+h);g.lineTo(x+w*.45,y);g.lineTo(x+w*.62,y);g.lineTo(x+w*.27,y+h);g.fill();g.restore();g.fillStyle='#d9dde0';g.fillRect(x+w/2-4,y+4,8,h-8);if(bars)for(const k of [.38,.6,.8]){g.fillStyle='#c3cacf';g.fillRect(x,y+h*k,w,5);g.fillStyle='#00000040';g.fillRect(x,y+h*k+5,w,3)}};
  for(let z=Z0+.22;z<Z1-2.3;z+=1.02)win(z,z+.94);
  if(dr){// passenger door on the left, driver's window on the right
   win(Z1-.92,Z1-.12,0);const x=X(Z1-1.95),w=X(Z1-1.05)-x,y=Y(2.3),h=HH-y-6;g.fillStyle='#7d1620';rr(x-6,y-6,w+12,h+12,8);g.fill();for(const k of [0,1]){g.fillStyle='#b3222f';g.fillRect(x+k*w/2+3,y,w/2-6,h);g.fillStyle='#22303a';rr(x+k*w/2+10,y+10,w/2-20,h*.52,6);g.fill();g.fillStyle='#22303a';rr(x+k*w/2+10,y+h*.6,w/2-20,h*.32,6);g.fill()}}
  else{win(Z1-2.05,Z1-1.2);win(Z1-1.1,Z1-.12,0);g.strokeStyle='#7d1620';g.lineWidth=4;rr(X(Z1-1.14),Y(2.32),X(Z1-.08)-X(Z1-1.14),HH-Y(2.32)-8,10);g.stroke();g.fillStyle='#16181a';rr(X(Z1-1.05),Y(1.38),46,12,5);g.fill()}
  g.globalCompositeOperation='destination-out';for(const z of A0){g.beginPath();g.ellipse(X(z),Y(.5),.6*WW/(Z1-Z0),.56*HH/(Y1-Y0),0,0,7);g.fill()}
 });
 const S=s=>pvSkin((z,y)=>R0.side(s,y,z),s>0?Z1:Z0,s>0?Z0:Z1,Y0,Y1,48,10,(z,y,d)=>[s*d,y,z],.014),fr=(x0,x1,y0,y1,f,w,h,o)=>[pvSkin((x,y)=>R0.end(1,x,y),x0,x1,y0,y1,8,4,(x,y,d)=>[x,y,d],.02),pvArt(w,h,f,o)];
 
 const led=(g,w,h)=>{g.fillStyle='#0b0d0e';g.fillRect(0,0,w,h);g.fillStyle='#ffb020';g.textAlign='center';g.textBaseline='middle';g.font='800 64px '+PVF;g.fillText('12  AARU BAY',w/2,h/2+4);g.fillStyle='#0b0d0e';for(let i=0;i<w;i+=5)g.fillRect(i,0,1.6,h);for(let i=0;i<h;i+=5)g.fillRect(0,i,w,1.6)};
 const F=fr(-.52,.52,2.42,2.6,led,768,132,{emissive:0xffffff,roughness:.3});F[1].emissiveMap=F[1].map;F[1].emissiveIntensity=.8;
 const bk=[pvSkin((x,y)=>R0.end(-1,x,y),-1.02,1.02,1.5,2.3,10,5,(x,y,d)=>[x,y,-d],.016),pvArt(768,300,g=>{g.fillStyle='#d9dde0';g.beginPath();g.roundRect(0,0,768,300,30);g.fill();const q=g.createLinearGradient(0,0,0,300);q.addColorStop(0,'#4d626f');q.addColorStop(1,'#11171b');g.fillStyle=q;for(const x of [16,392]){g.beginPath();g.roundRect(x,16,360,268,18);g.fill()}g.fillStyle='#ffffff14';g.beginPath();g.moveTo(90,284);g.lineTo(230,16);g.lineTo(300,16);g.lineTo(160,284);g.fill()})],tz=R0.end(-1,.95,1.0)||zf;
 return {zW:9,ply:[[.66,.56],[.8,.6]],bgy:[1.42,1.2],eye:[-.74,2.02,zf-1.16],seat:[-.7,1.1,zf-1.35],door:[.72,2.4],bc:[2.05,zf+.12],ex:[[.7,.4,-zf-.02]],head:join(L.map(l=>l.lens)),
  tail:join([1,-1].flatMap(s=>[[cyl(.075,.075,.03,20),'#fff',s*.98,1.12,-tz-.02,Math.PI/2],[cyl(.06,.06,.03,20),'#fff',s*.98,.94,-tz-.02,Math.PI/2]])),
  ex1:join([...L.map(l=>l.rim),...[0,1,2,3,4].map(i=>[box(.78,.018,.03),CH,0,1.0+i*.052,(R0.end(1,0,1.1)||zf)+.02]),[box(2.44,.14,.1),'#e8e4da',0,.5,zf-.02],...[-.8,-.4,0,.4,.8].map(x=>[box(.14,.142,.102),'#15181a',x,.5,zf-.018,0,0,0]),
   ...[1,-1].flatMap(s=>[[cyl(.055,.055,.03,16),'#ff8a1a',s*1.06,1.08,(R0.end(1,1.06,1.08)||zf)+.01,Math.PI/2],[box(.05,.42,.24),'#15181a',s*1.5,2.0,zf-.06],[box(.2,.36,.02),'#b9c9d0',s*1.5,2.0,zf-.19],[cyl(.014,.014,.34,8),'#15181a',s*1.38,2.2,zf-.05,0,0,Math.PI/2-.3*s],
     [cyl(.012,.012,.62,8),'#101214',s*.42,1.92,(R0.end(1,s*.42,1.92)||zf)+.03,-.08,0,s*.5]])]),
  art:[[S(1),side(1)],[S(-1),side(0)],F,bk]}},
'indian-decorated-truck':v=>{const R0=pvRay(v),zf=v.L/2,lz=R0.end(1,.82,1.0)||zf-.1,L=[1,-1].map(s=>pvLamp(s*.82,1.13,(R0.end(1,.82,1.13)||zf)+.012,.12)),Z0=-zf+.12,Z1=1.45,Y0=1.28,Y1=2.9,WW=2048,HH=620;
 const side=f=>pvArt(WW,HH,g=>{const cols=['#c8281c','#1450b8','#0c7a4e'],n=5,w=WW/n;g.fillStyle='#e07b1a';g.fillRect(0,0,WW,HH);for(let i=0;i<n;i++){const x=i*w;g.fillStyle='#7a3a12';g.fillRect(x,0,14,HH);g.fillStyle='#f2c230';g.fillRect(x+22,70,w-32,HH-140);g.fillStyle=cols[i%3];g.fillRect(x+32,80,w-52,HH-160);g.strokeStyle='#fff';g.lineWidth=4;g.beginPath();g.roundRect(x+46,96,w-80,HH-192,26);g.stroke();
   const cx=x+w/2+6,cy=HH/2;if(i%2)pvBird(g,cx+(f>0?-14:14),cy+34,2.05,f);else{pvFlower(g,cx,cy,120,'#ff5a8a','#fff0f4',10);for(const [a,b] of [[-1,-1],[1,-1],[-1,1],[1,1]])pvFlower(g,cx+a*134,cy+b*150,38,'#ffd84a','#ff7a1a',6)}
   g.fillStyle='#ffe9a8';for(let k=0;k<14;k++)for(const y of [88,HH-88]){g.beginPath();g.arc(x+48+k*(w-84)/13,y,5,0,7);g.fill()}}
  for(const y of [0,HH-62]){g.fillStyle='#8c1a14';g.fillRect(0,y,WW,62);for(let x=0;x<WW;x+=62){g.fillStyle=(x/62)%2?'#f2c230':'#f7f3e6';g.beginPath();g.moveTo(x+31,y+7);g.lineTo(x+55,y+31);g.lineTo(x+31,y+55);g.lineTo(x+7,y+31);g.fill();g.fillStyle='#0c7a4e';g.beginPath();g.arc(x+31,y+31,8,0,7);g.fill()}}});
 const S=s=>pvSkin((z,y)=>R0.side(s,y,z),s>0?Z1:Z0,s>0?Z0:Z1,Y0,Y1,30,8,(z,y,d)=>[s*d,y,z],.03);

 const board=[(pvSkin((x,y)=>R0.end(1,x,y),-.86,.86,1.5,1.74,12,3,(x,y,d)=>[x,y,d],.022)),pvArt(1024,144,g=>{g.fillStyle='#b3201a';g.fillRect(0,0,1024,144);g.strokeStyle='#f2c230';g.lineWidth=8;g.strokeRect(8,8,1008,128);g.fillStyle='#ffe9a8';g.textAlign='center';g.textBaseline='middle';g.font='800 92px '+PVF;g.fillText('RAJA',512,78);for(const x of [170,854])pvFlower(g,x,72,54,'#ff5a8a','#fff0f4',8)})];
 const bz=R0.end(-1,0,1.9)||zf,back=[(pvSkin((x,y)=>R0.end(-1,x,y),1.12,-1.12,1.3,2.95,8,8,(x,y,d)=>[x,y,-d],.03)),pvArt(1024,752,g=>{g.fillStyle='#1450b8';g.fillRect(0,0,1024,752);g.strokeStyle='#f2c230';g.lineWidth=16;g.strokeRect(20,20,984,712);g.fillStyle='#c8281c';g.fillRect(48,520,928,170);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';g.font='800 112px '+PVF;g.fillText('HORN OK PLEASE',512,612,880);pvBird(g,300,300,2.3,1);pvBird(g,724,300,2.3,-1);pvFlower(g,512,190,110,'#ff5a8a','#fff0f4',10);g.fillStyle='#ffe9a8';g.font='700 60px '+PVF;g.fillText('রাজা',512,400)})];back.r=1;
 const tz=R0.end(-1,.8,.95)||zf;
 return {zW:9,ply:[[.69,.65],[.8,.76]],bgy:[1.2,1.0],eye:[-.6,2.16,zf-.98],seat:[-.6,1.25,zf-1.2],door:[.95,2.55],bc:[2.2,zf+.12],ex:[[.7,.5,-.6]],head:join(L.map(l=>l.lens)),
  tail:join([1,-1].flatMap(s=>[[cyl(.07,.07,.03,18),'#fff',s*.92,1.02,-bz-.05,Math.PI/2],[cyl(.05,.05,.03,18),'#fff',s*.76,1.02,-bz-.05,Math.PI/2]])),
  ex1:join([...L.map(l=>l.rim),[cyl(.17,.17,.03,28),'#f2c230',0,1.17,(R0.end(1,0,1.17)||zf)+.02,Math.PI/2],[cyl(.145,.145,.035,28),'#8c1a14',0,1.17,(R0.end(1,0,1.17)||zf)+.02,Math.PI/2],
   [box(2.1,.2,.05),'#15181a',0,1.02,-bz-.02],...[1,-1].flatMap(s=>[[box(.05,.4,.22),'#15181a',s*1.36,2.1,zf-.12],[box(.18,.34,.02),'#b9c9d0',s*1.36,2.1,zf-.24],[cyl(.014,.014,.3,8),CH,s*1.24,2.28,zf-.12,0,0,Math.PI/2],
    // chrome horns on the roof and tassels under the bumper
    [new T.ConeGeometry(.09,.34,16,1,true),CH,s*.55,2.72,zf-.35,-Math.PI/2],[cyl(.02,.03,.3,8),CH,s*.55,2.72,zf-.6,Math.PI/2],...[.35,.5,.65,.8].map(x=>[new T.ConeGeometry(.022,.2,6),'#15181a',s*x,.62,zf-.12])])]),
  art:[[S(1),side(1)],[S(-1),side(-1)],board,back]}},
'black-suv':v=>{const R0=pvRay(v),z0=-1.98,z1=.8,y0=1.22,y1=1.7,poly=(g,X,Y,P,c)=>{g.fillStyle=c;g.beginPath();for(const [z,y] of P)g.lineTo(X(z),Y(y));g.closePath();g.lineJoin='round';g.lineWidth=14;g.strokeStyle=c;g.stroke();g.fill()},
 win=pvWin(z0,z1,y0,y1,(g,X,Y)=>{const o='#0b0e11';for(const P of [[[.60,1.29],[.06,1.62],[-.02,1.62],[-.02,1.29]],[[-.14,1.29],[-.14,1.62],[-.8,1.62],[-.8,1.29]],[[-.96,1.29],[-.96,1.62],[-1.62,1.60],[-1.84,1.34],[-1.78,1.29]]])poly(g,X,Y,P,o)}),
 S=s=>[pvSkin((z,y)=>R0.side(s,y,z),z1,z0,y0,y1,30,6,(z,y,d)=>[s*d,y,z],.012,.22),win];
 const bk=[pvSkin((x,y)=>R0.end(-1,x,y),-.68,.68,1.36,1.72,12,6,(x,y,d)=>[x,y,-d],.012,.3),pvArt(512,136,g=>{g.fillStyle='#0b0e11';g.beginPath();g.moveTo(50,4);g.lineTo(462,4);g.quadraticCurveTo(476,4,480,16);g.lineTo(508,118);g.quadraticCurveTo(508,132,494,132);g.lineTo(18,132);g.quadraticCurveTo(4,132,4,118);g.lineTo(32,16);g.quadraticCurveTo(36,4,50,4);g.fill()},{roughness:.08,metalness:.3,envMapIntensity:1.5})];
 return {hy:1.27,bc:[1.62,1.2],zW:.75,ply:[[.62,.45],[.98,.6]],bgy:[1.2,1.0],head:pvStrip(R0,1,[[.6,.8,1.06,1.11]]),tail:pvStrip(R0,-1,[[.6,.74,1.2,1.265]]),art:[S(1),S(-1),bk]}},
'green-sedan-car':v=>{const R0=pvRay(v);return {bc:[1.24,1.25],zW:.85,ply:[[.44,.28],[.78,.5]],bgy:[.95,.75],head:pvStrip(R0,1,[[.56,.76,.7,.745]]),tail:pvStrip(R0,-1,[[.48,.76,.86,.93]])}},
'beige-hatchback-car':v=>{const R0=pvRay(v);return {hy:1.0,bc:[1.24,1.15],zW:.95,ply:[[.46,.28],[.82,.5]],bgy:[1.0,.75],head:pvStrip(R0,1,[[.54,.74,.72,.765]]),tail:pvStrip(R0,-1,[[.54,.74,.86,.98]])}},
'white-electric-car':v=>{const R0=pvRay(v);return {hy:.94,zW:1.05,ply:[[.44,.28],[.78,.5]],bgy:[.95,.72],head:pvStrip(R0,1,[[.5,.8,.665,.695]]),tail:pvStrip(R0,-1,[[.1,.8,.86,.89]])}}};

const pvKit=k=>{if(k.kitD)return k.kitD;const v=vehicle(k.pv);if(!k.col&&pvTex(k.pv))v.m.map=pvTex(k.pv);const l=vehLamps(v),H2=v.H,zh=v.L/2,w=v.whl,one=k.pv==='auto-rickshaw',f=one?[pvHalf(w[0].g,0)]:[pvHalf(w[0].g,1),pvHalf(w[0].g,-1)],r=[pvHalf(w[1].g,1),pvHalf(w[1].g,-1)];
 v.g.computeBoundingBox();const bb=v.g.boundingBox,X=PVX[k.pv]?.(v,l)||{};
 const hood=new T.BufferGeometry(),zW=X.zW??9,ix=v.g.index.array,q=v.g.attributes.position,L=[];for(let i=0;i<ix.length;i+=3)if(Math.min(q.getZ(ix[i]),q.getZ(ix[i+1]),q.getZ(ix[i+2]))>zW&&Math.min(q.getY(ix[i]),q.getY(ix[i+1]),q.getY(ix[i+2]))>.5&&Math.max(q.getY(ix[i]),q.getY(ix[i+1]),q.getY(ix[i+2]))<(X.hy||1.02))L.push(ix[i],ix[i+1],ix[i+2]);for(const n in v.g.attributes)hood.setAttribute(n,v.g.attributes[n]);hood.setIndex(L);
 let hy=.8;for(const i of L)hy=Math.max(hy,q.getY(i));
 Object.assign(k,{L:v.L,W:v.W,H:H2,AX:[w[1].z,w[0].z],WR:w[0].y,WRr:w[1].y,TR:Math.abs(r[0].x),by:.8,xl:v.L/2-2.25,xw:Math.max(-.3,v.W/2-.95),side:[-1.2,zW<9?.8:.6],pil:9,back:-9,no:0,sp:5,
  BT:[[bb.min.z,v.W/2*.97,.2,.6,.9,.7],[bb.max.z,v.W/2*.97,.2,.6,.9,.7]],CT:[[bb.min.z,H2,.8,.6],[bb.max.z,H2,.8,.6]],ex:X.ex||[[.4,.3,bb.min.z-.02]],bc:X.bc||[hy+.22,zW+.1],eye:X.eye,seat:X.seat});
 if(!k.g){k.g={};flames(k,k.g)}
 return k.kitD={v,l,f,r,hood,X,bb}};
KIT.forEach((k,i)=>{if(!k.pv)return;gearing(k);PLY[i]=[[.5,.28],[.72,.35]];BGY[i]=[.95,.7]});
// measured from the model, the first time the vehicle is used
const pvPrep=i=>{const k=KIT[i];if(!k.pv||k.kitD)return;pvKit(k);PLY[i]=k.kitD.X.ply||[[.5,.28],[.72,.35]];BGY[i]=k.kitD.X.bgy||[.95,.7]};
// the SUV, sedan, hatchback and small electric car keep their names and handling, on far better bodies
if(PCM&&PCM.D.mpv&&PCM.D.compact){const NEW={
 'black-suv':{m:'mpv',AX:[-1.42,1.42],WR:.355,TR:.75,zW:1.05,seat:[.38,.55,.15],wt:'y',ww:.3,rim:0xc9ced2,glass:.55,fit:[.94,1.08,.9,.08,-.05],ply:[[.6,.3],[.9,.4]],bgy:[1.05,.8]},
 'green-sedan-car':{m:'saloon',AX:[-1.399,1.399],WR:.335,TR:.755,zW:.92,seat:[.36,.42,-.1],wt:'y',ww:.3,rim:0xd8dde0,glass:.55,fit:[.93,.98,.96,-.02,-.06],ply:PLY[5],bgy:BGY[5]},
 'beige-hatchback-car':{m:'compact',AX:[-1.27,1.27],WR:.31,TR:.7,zW:.82,seat:[.33,.44,-.1],wt:'s',ww:.27,rim:0xdfe3e6,glass:.55,fit:[.84,1,.82,0,-.04],ply:PLY[2],bgy:BGY[2]},
 'white-electric-car':{m:'hatch',AX:[-1.262,1.262],WR:.325,TR:.735,zW:.9,seat:[.36,.42,-.1],wt:'y',ww:.3,rim:0xf2f4f5,glass:.55,fit:[.86,.98,.94,-.02,-.02],ply:PLY[2],bgy:BGY[2]}};
 KIT.forEach((k,i)=>{const c=NEW[k.pv];if(!c)return;const l=PCM.D[c.m].box;PC[i]=c;PLY[i]=c.ply;BGY[i]=c.bgy||[.95,.7];
  for(const n of ['pv','kitD','g','eye','bc','seat','door','col','own'])delete k[n];
  Object.assign(k,{L:l[2][1]-l[2][0],W:l[0][1]*2,H:l[1][1],no:0,sp:5,back:-9,pc:i,AX:c.AX,WR:c.WR,WRr:c.WR,TR:c.TR,side:[-1.2,c.zW],pil:9,by:.85,xl:(l[2][1]-l[2][0])/2-2.25,xw:Math.max(-.3,l[0][1]-.95),
   BT:[[l[2][0],l[0][1]*.93,.2,.6,.9,.7],[l[2][1],l[0][1]*.93,.2,.6,.9,.7]],CT:[[l[2][0],l[1][1],.8,.6],[l[2][1],l[1][1],.8,.6]],ex:[[.5,.3,l[2][0]+.06]]})})}
const makePV=(ki,col)=>{if(/decorated-truck/.test(KIT[ki].pv))return makeOwn(ki,col);const k=KIT[ki],o=pvKit(k),v=o.v,X=o.X,g=new T.Group(),b=new T.Group(),map=pvTex(k.pv);g.rotation.order='YXZ';
 const m0=pvM[k.pv]??=(()=>{const m=v.m.clone();m.onBeforeCompile=v.m.onBeforeCompile;m.vertexColors=true;if(map&&!k.col)m.map=map;m.envMapIntensity=1.2;m.side=T.DoubleSide;return m})(),pe=pvM.ex??=mat({vertexColors:true,roughness:.42,metalness:.3,side:T.DoubleSide});
 let paint;if(k.col&&map){paint=paintMat(col,map);paint.vertexColors=true;paint.normalMap=v.m.normalMap;paint.normalScale.set(.6,.6);paint.side=T.DoubleSide}else{paint=m0.clone();paint.onBeforeCompile=v.m.onBeforeCompile;paint.color.set('#fff');paint.userData.stk={stk:{value:null},sOn:{value:0},sA:{value:new T.Color()},sB:{value:new T.Color()}};paint.userData.own=1}
 const E=new T.BufferGeometry();E.setAttribute('position',new T.Float32BufferAttribute([],3));const M=(ge,m,sh=1)=>{const q=new T.Mesh(ge||E,m);if(!ge)q.frustumCulled=false;q.castShadow=!!sh&&!!ge;b.add(q);return q};
 const body=M(v.g,paint);body.userData.keep=1;const cab=M(X.glass,pvM.gl??=bendy(new T.MeshPhysicalMaterial({color:0x0a0f12,roughness:.04,metalness:.1,transparent:true,opacity:.34,envMapIntensity:1.4,side:T.DoubleSide})),0);cab.renderOrder=2;M(X.ex1,pe);M(X.ex2,pe);
 M(X.head||o.l.head,mat({color:0xe8eef2,roughness:.1,emissive:0xfff3da,emissiveIntensity:.9}),0);const tail=mat({color:0x5a0906,roughness:.2,emissive:0xff1606,emissiveIntensity:.6});M(X.tail||o.l.tail,tail,0);
 for(const a of X.art||[]){const q=M(a[0],a[1],0);q.userData.art=1}
 if(X.pilot){const q=M(X.pilot,pe);q.userData.pilot=1}
 const hood=new T.Mesh(o.hood,paint);hood.visible=false;b.add(hood);const fl=FIRE.make(k,b);
 const wh=[];for(const [list,z,y,fr] of [[o.r,k.AX[0],k.WRr,false],[o.f,k.AX[1],k.WR,true]])for(const s of list){s.g.boundingBox||s.g.computeBoundingBox();const pt=k.pv==='auto-rickshaw'?'auto':k.pv==='indian-decorated-truck'?'truck':'bus',pw=clamp(s.g.boundingBox.max.x-s.g.boundingBox.min.x,y*.36,y*.72),side=Math.sign(s.x)||1;s.hq??=hqW(y,pw,side,pt);
  const h=new T.Group(),w=new T.Mesh(s.hq,pvM.wh??=mat({vertexColors:true,roughness:.42,metalness:.38,side:T.DoubleSide}));w.castShadow=true;h.position.set(k.pv==='indian-state-transport-bus'&&!fr?side*.98:s.x,y,z);h.userData.dy=y-k.WR-.012;h.userData.r=y;h.add(w);g.add(h);wh.push([h,w,fr])}
 const bl=new T.Mesh(new T.PlaneGeometry(v.W*1.42,v.L*1.2),mBlob);bl.rotation.x=-Math.PI/2;bl.position.set(0,.05,0);bl.renderOrder=1;g.add(bl);g.add(b);const ext=b.children.filter(q=>q!==hood&&q!==fl);scene.add(g);
 return {ext,hood,k,fl,g,b,cab,wh,tail,paint,roll:0,pit:0,rv:0,pv:0,spin:0}};

/* ---------- cars ---------- */
const NAMES=['You','Rakib','Arnab','Sayem','Tithi','Deba'];
const RIV=[5,1,3,6,4,8],rivals=()=>{for(let i=1;i<6;i++){const c=cars[i];if(!c.m.stub)continue;const m=makeCar(RIV[i],['','#1b7f8c','#e8e4da','#6b1f2a','#e07b1a','#3a4046'][i],[7,12,23,46,58,81][i],1);c.m=m;c.k=m.k;stickOn(m,[0,4,1,2,3,5][i])}};
const cars=NAMES.map((name,i)=>{const m=i?{stub:1,g:new T.Group(),k:KIT[RIV[i]],ext:[],wh:[]}:makeCar(opt.car=(c=>KIT[c].bike&&!(window.RIDER&&window.BIKE&&window.BIKE2)||KIT[c].sc&&!window.SCAR?.[KIT[c].sc]?8:c)(clamp(opt.car,0,KIT.length-1)),COLS[opt.col],7,!opt.q);return {i,name,m,k:m.k,x:0,z:0,h:0,vx:0,vz:0,v:0}});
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
 const need=-a*2*c.v/Math.hypot(o.x-c.x,o.z-c.z),max=Math.min(c.v*(c.k.tc||.24)+.05,MU*c.k.mu*G*1.08/Math.max(c.v,4));return {s:clamp(need/max,-1,1),g:c.v<t?1:0,b:c.v>t+1?clamp((c.v-t)/4,0,1):0,h:0,w:0,n:autoTest===2&&c.v<t-6&&Math.abs(need)<.25}};
let hit=0,tyre=0;
const SU=()=>opt.unit?2.236936:3.6,UN=()=>opt.unit?'mph':'km/h';
const buzz=n=>{if(opt.vib)try{navigator.vibrate?.(n)}catch(e){}};
const land=c=>{const p=clamp(-c.wv/3,0,1);c.m.pv+=1.3*p;if(c.i)return;hit=Math.max(hit,p*.45);thud(.25+.4*p);buzz(25);if(c.wt>1){c.nos=Math.min(1,c.nos+.08);say('Wheelie '+c.wt.toFixed(1)+' s',1.1)}for(let k=0;k<8;k++)puff.add(c.x+Math.sin(c.h)*c.k.AX[1]+(rnd()-.5)*1.6,c.y+.15,c.z+Math.cos(c.h)*c.k.AX[1]+(rnd()-.5)*1.6,c.vx*.5,.6,c.vz*.5,.4,.6,[.7,.68,.64],.3)};
const drive=(c,u,dt)=>{if(c.k.hv&&u.h)u={...u,h:0,b:1};if(AR.on&&AR.fly(c,dt))return;const rate=u.an?c.k.bike?6:14:(.55+(c.k.bike?opt.bsn??4:opt.sens)*.09)*((Math.abs(u.s)<Math.abs(c.steer)||u.s*c.steer<0)?7:mix(5,3.2,clamp(c.v/50,0,1)));c.steer+=clamp(u.s-c.steer,-rate*dt,rate*dt);
 const fx=Math.sin(c.h),fz=Math.cos(c.h),rx=-fz,rz=fx;let vf=c.vx*fx+c.vz*fz,vr=c.vx*rx+c.vz*rz;const sp=Math.hypot(vf,vr),ad=Math.abs(c.d),grass=ad>7.8?1:0,mu=MU*c.k.mu*(grass?c.k.dirt:1);c.drift=!grass&&c.slip>2.300&&vf>8;tank(c,u.n,dt);if(c.boost)u.g=1;
 // engine, gears, brakes
 c.shift=Math.max(0,c.shift-dt);if(c.spin||c.burnout)c.gear=1;else if(c.k.ev)c.gear=1;else if(c===me&&(opt.gbx==1||(c.padT-=dt)>0)){if(vf<1.5&&c.gear>1)c.gear=1}else if(vf>c.k.GR[c.gear]*.97&&c.gear<c.k.ng){c.gear++;c.shift=c.k.sft}else if(c.gear>1&&vf<c.k.GR[c.gear-1]*.68)c.gear--;
 let ax=0;if(u.g>0&&c.shift<=0&&!(c===me&&opt.gbx==1&&!c.k.ev&&c.gear<c.k.ng&&vf>=c.k.GR[c.gear]*.99))ax+=u.g*pull(c,Math.abs(vf),mu);if(c.boost)ax+=(c.k.nb||NOS)*(grass?.4:1);
 if(u.b>0)ax+=vf>.6?-u.b*mu*G*.88*(c.k.br||1)*(c.k.bk||1):u.g?0:-u.b*(vf>-9?3.5:0);
 if(u.h&&vf>.5)ax-=mu*G*.3;ax-=Math.sign(vf)*(dragOf(c,vf)+(Math.abs(vf)>.2?.18+(u.g?0:.9):0)+(grass?1.6+Math.abs(vf)*.07:0));ax-=AR.on?G*Math.sin(c.pt)*(AR.jung?.3:1):G*SL[c.idx]*Math.cos(c.h-TH[c.idx]);
 // drift button at low speed: hold still and burn rubber, or steer to spin round
 const gas=u.g>0,low=u.h&&!c.k.bar&&gas&&Math.abs(vf)<11&&!c.boost;c.spin=low&&Math.abs(c.steer)>.3;c.burnout=low&&!c.spin&&vf<5;if(c.spin)ax=clamp((3.2-vf)*4,-9,9);else if(c.burnout)ax=clamp(-vf*4,-7,7);
 // wheelie: the nose climbs while held, then falls and lands
 const wm=.12+.3*c.k.wh,up=gas&&!(c.k.pv&&!c.k.wh)&&!u.b&&!u.h&&!grass&&vf>2&&vf<58&&c.wt<4&&(u.w||(c.boost&&c.k.wh>.8&&vf<20));
 if(up){c.wa+=(wm-c.wa)*Math.min(1,3.6*dt);c.wv=0;c.wt+=dt}else if(c.wa>0){c.wv-=(7+c.wa*10)*dt;c.wa+=c.wv*dt;if(c.wa<=0){land(c);c.wa=0;c.wv=0}}else if(!u.w)c.wt=0;
 c.stunt=c.wa>.09||c.spin;
 if(!u.g&&!u.b&&Math.abs(vf)<.4){ax=0;vf*=.9}
 // friction circle: hard braking leaves less grip for turning
 const lat=mu*G*(u.h?.5:1)*Math.sqrt(Math.max(.25,1-(Math.min(1,Math.abs(ax)/(mu*G))**2)*.75));
 const slip=Math.atan2(vr,Math.max(Math.abs(vf),2)),rmax=Math.min(Math.abs(vf)*(c.k.tc||.24),mu*G*(u.h?1.75:1.07)/Math.max(Math.abs(vf),4));
 let want=c.steer*rmax*(vf<-.2?-1:1);want+=slip*(u.h?.6:2.2)*clamp(sp/12,0,1);want*=1-.6*clamp(c.wa/.3,0,1);if(c.spin)want=c.steer*3.3;c.r+=(want-c.r)*Math.min(1,(u.h?5:9)*dt);
 if(u.h){c.turn+=c.r*dt;if(Math.abs(c.turn)>6.28){c.turn=0;c.nos=Math.min(1,c.nos+.2);say('360 spin!',1.1)}}else c.turn=0;
 const lt=c.spin?mu*G*.95:lat,dv=clamp(-vr,-lt*dt,lt*dt);vf+=ax*dt;vr+=dv;c.ax=mix(c.ax,ax,.12);c.ay=mix(c.ay,dv/dt,.12);c.slip=mix(c.slip,Math.abs(vr),.15);
 c.vx=fx*vf+rx*vr;c.vz=fz*vf+rz*vr;c.h=wrapA(c.h-c.r*dt);c.x+=c.vx*dt;c.z+=c.vz*dt;c.v=vf;c.brk=u.b>0&&vf>.5;c.off=grass;c.thr=u.g;locate(c);
 // barrier: after contact the nose slides along it, it does not dig in
 if(c.wall&&!c.spin){const al=wrapA(TH[c.idx]-c.h);if(u.g&&Math.abs(c.v)<16&&Math.abs(al)<2.2&&al*c.wall>0){c.h=wrapA(c.h+clamp(al*2,-1,1)*2*dt);if(c.r*c.wall>0)c.r=0}const q=Math.abs(c.wall)-dt;c.wall=q>0?Math.sign(c.wall)*q:0}
 const lim=WALL-(c.k.xw||0)-Math.abs(Math.sin(c.h-TH[c.idx]))*(1.1+(c.k.xl||0));if(Math.abs(c.d)>lim){const k=c.idx,s=Math.sign(c.d),nx=-Math.cos(TH[k])*s,nz=Math.sin(TH[k])*s,vn=c.vx*nx+c.vz*nz,ov=Math.abs(c.d)-lim;c.x-=nx*ov;c.z-=nz*ov;
  c.wall=.3*s;
  if(vn>0){const tx=Math.sin(TH[k]),tz=Math.cos(TH[k]),vt=(c.vx*tx+c.vz*tz)*(1-Math.min(.3,vn*.022));c.vx=tx*vt-nx*vn*.22;c.vz=tz*vt-nz*vn*.22;const al=wrapA((vt<0?TH[k]+Math.PI:TH[k])-c.h);if(Math.abs(al)<1.4)c.h=wrapA(c.h+al*Math.min(.12,vn*.02));if(vn>.8){if(c.hitT<=0&&vn>2){const q=wrapA(c.h-TH[k]),n=Math.abs(Math.sin(q))>.45;DMG.hitCar(c,n?(vf>=0?'front':'rear'):(s>0)===(Math.cos(q)>0)?'right':'left',Math.min(70,vn*(n?3.400:2.200)),0)}bump(c,vn,c.x+nx,c.z+nz)}}}};
const knock=(A,B,dv,side)=>{if(dv<1.200||(A.hc||0)>raceT||(B.hc||0)>raceT)return;A.hc=B.hc=raceT+.4;const m=Math.min(60,dv*(side?1.300:2.300)),s=c=>Math.cos(c.h-TH[c.idx])<0;if(side){DMG.hitCar(A,s(A)?'left':'right',m,(rnd()-.5)*2);DMG.hitCar(B,s(B)?'right':'left',m,(rnd()-.5)*2)}else{DMG.hitCar(A,s(A)?'rear':'front',m,(rnd()-.5));DMG.hitCar(B,s(B)?'front':'rear',m,(rnd()-.5))}};
const bump=(c,p,x,z)=>{if(c.i||c.hitT>0)return;c.hitT=.12;hit=Math.max(hit,Math.min(1,p/12));thud(Math.min(1,p/10));buzz(Math.min(60,p*6));for(let k=0;k<Math.min(14,p*2);k++)puff.add(x,c.y+.4+rnd()*.4,z,c.vx*.5+rnd()*6-3,1+rnd()*3,c.vz*.5+rnd()*6-3,.07,.35+rnd()*.3,[1,.72,.3],1,9)};

/* ---------- rivals: same engine and grip; they look only at cars ahead ---------- */
const O={};
const rival=(c,dt)=>{if(raceT<c.react)return;const i=I(Math.round(c.s/DS)),v=c.v;let tv=VP[I(i+Math.round(v*.05))]*c.skill*Math.sqrt(c.k.mu),want=LD[I(i+Math.round(v*.5/DS))];
 if(me.k.pv&&!opt.mode)tv=Math.min(tv,vTop(me.k)*((me.k.hv?.56:.70)+c.skill*.3));if(c.fin)tv=Math.min(tv,24);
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
const resetCar=()=>{if(state!=='race'||me.fin)return;if(AR.on){if(AR.jung){const y=JG.height(me.x,me.z);Object.assign(me,{px:me.x,pz:me.z,y,py:y,ry:y,vx:0,vz:0,v:0,r:0,vy:0,air:0,pt:0,rl:0,wa:0,wt:0,steer:0,gear:1});skid.lift();return}Object.assign(me,{x:0,z:-8,y:0,px:0,pz:-8,py:0,h:0,ph:0,vx:0,vz:0,v:0,r:0,vy:0,air:0,pt:0,wa:0,wt:0,steer:0,gear:1});skid.lift();camH=0;return}const o=at(me.s,clamp(me.d,-3,3));Object.assign(me,{x:o.x,z:o.z,h:o.h,vx:0,vz:0,v:0,r:0,wa:0,wv:0,wt:0,turn:0,steer:0,gear:1,px:o.x,pz:o.z,ph:o.h});skid.lift();camH=o.h};

/* ---------- sound, all synthesised ---------- */
let A=null,S={};
const audio=()=>{if(A){A.resume();return}try{A=new (window.AudioContext||webkitAudioContext)()}catch(e){return}
 const m=S.m=A.createGain();m.gain.value=opt.snd?.5*opt.vM/100:0;for(const k of ['vE','vX','vV','vH']){S[k]=A.createGain();S[k].gain.value=opt[k]/100;S[k].connect(m)}const cp=A.createDynamicsCompressor();m.connect(cp);cp.connect(A.destination);
 const sh=A.createWaveShaper(),cu=new Float32Array(257);for(let i=0;i<257;i++){const x=i/128-1;cu[i]=Math.tanh(x*2.4)}sh.curve=cu;S.lp=A.createBiquadFilter();S.lp.type='lowpass';S.lp.Q.value=1.2;S.eg=A.createGain();S.eg.gain.value=0;sh.connect(S.lp);S.lp.connect(S.eg);S.eg.connect(S.vE);
 S.o=[['sawtooth',1,.32],['sawtooth',.5,.34],['square',.25,.16],['triangle',1.503,.13]].map(([t,k,g])=>{const o=A.createOscillator(),q=A.createGain();o.type=t;q.gain.value=g;o.connect(q);q.connect(sh);o.start();return [o,k]});
 const b=A.createBuffer(1,A.sampleRate*2,A.sampleRate),d=b.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;S.nb=b;
 const nz=(type,f,q)=>{const s=A.createBufferSource();s.buffer=b;s.loop=true;const l=A.createBiquadFilter();l.type=type;l.frequency.value=f;l.Q.value=q;const g=A.createGain();g.gain.value=0;s.connect(l);l.connect(g);g.connect(S.vX);s.start(0,Math.random());return {g,l}};
 S.wind=nz('lowpass',500,.3);S.sq=nz('bandpass',1050,12);S.sq2=nz('bandpass',1700,14);S.gr=nz('lowpass',220,1);S.rn=nz('highpass',2600,.2);S.ns=nz('bandpass',1500,.8)};
const beep=(f,l)=>{if(!A)return;const o=A.createOscillator(),g=A.createGain();o.frequency.value=f;g.gain.setValueAtTime(.25,A.currentTime);g.gain.exponentialRampToValueAtTime(.001,A.currentTime+l);o.connect(g);g.connect(S.m);o.start();o.stop(A.currentTime+l)};
const audioBank=()=>S;
const thud=p=>{if(!A)return;RSND.hit(p);const s=A.createBufferSource(),l=A.createBiquadFilter(),g=A.createGain();s.buffer=S.nb;l.type='lowpass';l.frequency.value=300+900*p;g.gain.setValueAtTime(.9*p,A.currentTime);g.gain.exponentialRampToValueAtTime(.001,A.currentTime+.3);s.connect(l);l.connect(g);g.connect(S.vX);s.start(0,Math.random());s.stop(A.currentTime+.32)};
// a: recording, p: pitch, b: second recording [name, pitch, level], q: exhaust resonances [Hz, dB, Q], d: drive,
// w: whine [kind, note, level], l: uneven idle (0..1), t: turbo level, g: loudness, x: crackle when lifting off
const VOX={'Kestrel GT':{a:'gv8',p:1.04,q:[[210,3,1],[1150,5,1.4],[3400,3,1]],d:1.5,l:.12,x:.8},
'Zephyr X':{a:'v12',p:1.08,b:['gv8',1.32,.2],q:[[160,-3,1],[1700,6,1.2],[4300,5,1]],d:1.3,w:['gear',7.1,.05],x:.7},
'Ridge RS':{a:'tsu',p:1.12,q:[[130,4,1.2],[620,5,1.6],[2500,-3,1]],d:1.9,t:1.2,l:.2,x:1},
'Bison V8':{a:'bv8',p:.8,b:['ctv',.62,.3],q:[[95,5,1.2],[700,6,1.5],[2900,-3,.8]],d:2.1,w:['sc',9.3,.05],l:.75,x:1,g:.8},
'Monarch S':{a:'bi6',p:.86,q:[[95,3,1],[480,-4,1],[2100,-7,.7]],d:1.05,t:.4,g:1.05},
'Yak 4x4':{a:'sz',p:.72,q:[[110,6,1.4],[300,3,1.2],[1800,-6,.7]],d:1.3,w:['gear',3.2,.045],l:.3},
'Comet 68':{a:'ctv',p:.7,q:[[62,9,1],[260,7,1.4],[1600,-6,.8]],d:2.4,l:1,x:1.2,g:.72},
'Aurora One':{a:'tsp',p:1,b:['v12',.98,.22],q:[[140,2,1],[900,-3,1.2],[2700,7,1.5]],d:1.6,t:.9,w:['gear',8.3,.03],x:1},
'Varuna S6':{a:'i6',p:1,q:[[180,4,1.3],[760,5,1.8],[3000,1,1]],d:1.45,t:.7,l:.08,x:.9},
'Himal X':{a:'lo',p:.7,q:[[100,3,1],[330,6,1.8],[1500,-12,.6]],d:1.1,t:.9,w:['tick',3,.05],g:.8,l:.15},
'Shimul':{a:'oe',p:1.0,q:[[150,1,1],[430,-3,1.3],[2300,-8,.8]],d:1,g:1.35},
'Tota':{a:'sz',p:1.24,q:[[260,5,1.8],[1250,3,1.6],[2800,-3,1]],d:1.25,g:.72,l:.22},
'Falak R4':{a:'ss',p:1.52,b:['exh',1.2,.3],q:[[190,-6,.8],[1450,7,1.8],[4800,4,1]],d:1.5,w:['gear',4.4,.03]},
'Toofan X1100':{a:'exh',p:1.55,b:['tsp',1.4,.25],q:[[240,-4,.8],[1900,6,1.4],[5600,6,1.1]],d:2.1,w:['sc',12.4,.14],x:1.2},
'Trishul V10':{a:'v8',p:1.16,b:['v12',1.24,.42],q:[[200,2,1],[1350,8,2],[3800,4,1.2]],d:1.75,x:1.1,w:['gear',6.2,.03],g:.92},
'Baaz R':{a:'ss',p:1.06,q:[[170,5,1.6],[820,6,2.2],[3300,4,1.1]],d:1.5,l:.18,w:['gear',5.6,.035],x:.8},
'Bahadur 427':{a:'ds8',p:.92,b:['bv8',.86,.4],q:[[78,8,1.2],[340,6,1.5],[2200,-2,1]],d:2.7,l:.9,x:1.3,g:.6},
'Vikram S':{a:'lo',p:1.08,b:['bi6',1.0,.28],q:[[125,3,1],[950,4,1.4],[2600,-2,1]],d:1.35,t:1},
'Titli R':{a:'oe',p:1.08,q:[[240,8,1.6],[700,-5,1],[1800,5,1.5]],d:1.8,t:.8,l:.12,x:1.1,g:.85},
'Nawab L':{a:'bi6',p:.74,b:['v12',.7,.2],q:[[80,2,1],[600,-7,.9],[1900,-10,.6]],d:1,g:1.35},
'Maharaja V12':{a:'v12',p:.74,q:[[90,4,1],[500,-5,1],[1600,-8,.7]],d:1,g:1.9},
'Sher 4x4':{a:'ctv',p:.86,b:['sz',.8,.35],q:[[120,6,1.3],[700,3,1.4],[2000,-4,.8]],d:1.7,w:['sc',7.7,.06],l:.4,x:.8},
'Cheetah LT':{a:'v12',p:1.2,b:['exh',1.05,.45],q:[[150,-3,1],[2400,9,1.6],[6000,7,1]],d:2.2,t:1.6,w:['jet',1,.1],x:1.4},
'Baaz R Track':{a:'ss',p:1.24,b:['tsp',1.1,.35],q:[[130,-5,1],[1350,9,2.4],[5200,7,1]],d:2.2,w:['gear',9.4,.09],l:.25,x:1.3,g:.9},
'Trishul S':{a:'gv8',p:1.2,b:['v8',1.1,.4],q:[[120,6,1.2],[1550,-4,1],[2900,8,1.8]],d:1.9,t:1,x:1.2,g:.9},
'Garud X':{a:'bv8',p:1.02,b:['tsp',.84,.3],q:[[105,4,1.1],[560,6,1.7],[3100,2,1]],d:1.85,w:['sc',10.8,.09],t:.4,l:.3,x:1,g:.85},
'Parivar 7':{a:'tsu',p:.76,q:[[115,2,1],[400,-6,1],[1500,-10,.6]],d:1,t:.5,g:1.25},
'Bhalu Pickup':{a:'ds8',p:.68,b:['lo',.62,.3],q:[[72,7,1.1],[240,6,1.4],[1300,-6,.8]],d:1.6,w:['tick',4,.1],t:1.1,l:.35,g:.74},
'Bachcha 600':{a:'exh',p:.62,q:[[330,11,2.6],[900,-6,.8],[3000,4,1.5]],d:1.2,l:.85,w:['tick',1.5,.06],g:.75},
'Purano 72':{a:'oe',p:.82,b:['ctv',.9,.25],q:[[88,-2,1],[460,10,2],[2400,-8,.7]],d:1.5,l:.65,w:['tick',2,.05],x:.6},
'Ion E':{ev:[5.6,8.4,23.1],lv:[.5,.3,.12],f:92},'Jhilik E':{ev:[6.1,19,44],lv:[.2,.3,.16],f:150},'Bijli GT':{ev:[4.1,12.3,18.2],lv:[.62,.44,.2],f:58,gr:1}};
/* ---------- recorded sound: engine loops at many revs, effects and voices ---------- */
const RSND=(()=>{const B={};let state=0,out=null,wet=null,eng=null,vox=null,gearWas=1,vq=0;
 const dec=(d,k)=>new Promise(ok=>{const s=atob(d),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);A.decodeAudioData(u.buffer,b=>{B[k]=b;ok()},()=>ok())});
 let vcc='';const vdone={};
 // spoken lines are a separate file per country, fetched when first needed
 const voice=cc=>{vcc=cc;if(!A||vdone[cc])return;vdone[cc]=1;(window.VOICE?.[cc]?Promise.resolve():lib(`voices-${cc}.js`)).then(()=>Promise.all(Object.entries(VOICE[cc]).map(([k,d])=>dec(d,'v_'+cc+'_'+k)))).catch(()=>{vdone[cc]=0})};
 const load=()=>{if(state||!A||!window.SFXR)return state===2;state=1;out=A.createGain();out.connect(S.vX);
  // open-road echo for voices, shots and doors
  wet=A.createConvolver();const L=A.sampleRate*.7|0,ir=A.createBuffer(2,L,A.sampleRate);for(let c=0;c<2;c++){const d=ir.getChannelData(c);for(let i=0;i<L;i++)d[i]=(Math.random()*2-1)*Math.exp(-9*i/A.sampleRate)*.35}wet.buffer=ir;wet.connect(S.m);
  Promise.all(Object.entries(SFXR.d).filter(([k])=>!SFXR.loop[k]).map(([k,d])=>dec(d,k))).then(()=>{state=2});return false};
 // engine recordings are unpacked per car, when that car is first heard
 const famS={},fam=f=>{if(famS[f]===2)return true;if(!famS[f]){famS[f]=1;Promise.all(layers(f).map(k=>dec(SFXR.d[k],k))).then(()=>{famS[f]=2})}return false};
 const one=(k,g=1,rate=1,at=0,echo=.15,to='vX')=>{if(!opt.snd||!load()||!B[k])return false;const s=A.createBufferSource(),q=A.createGain(),e=A.createGain();s.buffer=B[k];s.playbackRate.value=rate;q.gain.value=g;e.gain.value=echo*opt[to]/100;s.connect(q);q.connect(to==='vX'?out:S[to]);q.connect(e);e.connect(wet);s.start(A.currentTime+at);return s};
 const pick=(p,n,from=0)=>p+(from+(Math.random()*n|0));
 const fx=kind=>{if(!load())return false;const v=.94+Math.random()*.12;
  if(kind==='open')return !!one('dooropen',.9,v);if(kind==='shut')return !!one('doorshut',1,v);if(kind==='cuff')return !!one('cuff',.7,v);
  if(kind==='shot')return !!one(pick('gun',3,1),1,v,0,.55);if(kind==='burst'){one('burst',1,v,0,.3);return !!one('scrap',.5,.8,.15)}
  if(kind==='step')return !!one(pick('step',5),.35,v,0,.05);return false};
 const hit=p=>{if(!load())return;one(pick('hit',8),Math.min(1,.25+p*.85),.9+Math.random()*.15,0,.2);if(p>.75)one('scrap',.3*p,.9,.08)};
 // which engine each car has: V8, straight six or V12
 
 const layers=f=>Object.keys(SFXR.loop).filter(k=>k.startsWith(f+'_')).sort((a,b)=>SFXR.loop[a][2]-SFXR.loop[b][2]);
 let was=false,ig=0,lt=false,lb=0,sp=0,hs=null,hf=null,hg=null;const engine=(on,rpm,thr,car,gear)=>{if(!load()){return false}const kk=KIT[car],vx=VOX[kk.n]||{},f=vx.a||kk.fam;if(!layers(f).length||!fam(f)){if(eng)eng.g.gain.setTargetAtTime(0,A.currentTime,.05);return false}
  if(!eng||eng.n!==kk.n){if(eng){for(const v of [...eng.v,...eng.b])v.s.stop();for(const o of eng.osc)o.stop();const old=eng.g;old.gain.setTargetAtTime(0,A.currentTime,.03);setTimeout(()=>old.disconnect(),400)}const lp=A.createBiquadFilter(),g=A.createGain(),osc=[];lp.type='lowpass';g.gain.value=0;
   let nd=lp;const dv=vx.d||1;if(dv>1.02){const pr=A.createGain(),sh=A.createWaveShaper(),cu=new Float32Array(1025);for(let i=0;i<1025;i++){const x=i/512-1;cu[i]=(Math.tanh(x*dv*1.3+.12*(dv-1))-Math.tanh(.12*(dv-1)))/Math.tanh(dv*1.3)}sh.curve=cu;sh.oversample=WEAK?'none':'2x';pr.gain.value=.9;nd.connect(pr);pr.connect(sh);nd=sh}
   for(const [F,G2,Q2] of vx.q||[]){const e=A.createBiquadFilter();e.type='peaking';e.frequency.value=F;e.gain.value=G2;e.Q.value=Q2;nd.connect(e);nd=e}
   // cabin: the panels hum along and the top end stays outside
   const cb=A.createBiquadFilter();cb.type='highshelf';cb.frequency.value=1500;cb.gain.value=0;nd.connect(cb);const lb2=A.createBiquadFilter();lb2.type='peaking';lb2.frequency.value=115;lb2.Q.value=1;lb2.gain.value=0;cb.connect(lb2);nd=lb2;
   const lm=A.createGain(),lo=A.createOscillator(),ld=A.createGain();lm.gain.value=1;ld.gain.value=0;lo.type='triangle';lo.connect(ld);ld.connect(lm.gain);lo.start();osc.push(lo);nd.connect(lm);lm.connect(g);g.connect(S.vE);
   let wo=null,wg=null,wf=null;if(vx.w){wo=A.createOscillator();wg=A.createGain();wf=A.createBiquadFilter();wo.type=vx.w[0]==='tick'?'square':vx.w[0]==='sc'?'sawtooth':'triangle';wf.type=vx.w[0]==='tick'?'highpass':'bandpass';wf.Q.value=vx.w[0]==='tick'?.5:2.2;wf.frequency.value=2600;wg.gain.value=0;wo.connect(wf);wf.connect(wg);wg.connect(g);wo.start();osc.push(wo)}
   const bl=vx.b&&!WEAK?vx.b:null,bg=A.createGain();bg.gain.value=bl?bl[2]*1.3:0;bg.connect(lp);
   eng={n:kk.n,f,lp,g,cb,lb2,lo,ld,wo,wg,wf,osc,bl,bg,b:[],v:layers(f).map(k=>{const s=A.createBufferSource(),q=A.createGain(),[a,b,r]=SFXR.loop[k];s.buffer=B[k];s.loop=true;s.loopStart=a;s.loopEnd=b;q.gain.value=0;s.connect(q);q.connect(lp);s.start(0,a+Math.random()*(b-a));return {s,q,r}})}}
  if(eng.bl&&!eng.b.length&&fam(eng.bl[0]))eng.b=layers(eng.bl[0]).map(k=>{const s=A.createBufferSource(),q=A.createGain(),[a,b,r]=SFXR.loop[k];s.buffer=B[k];s.loop=true;s.loopStart=a;s.loopEnd=b;q.gain.value=0;s.connect(q);q.connect(eng.bg);s.start(0,a+Math.random()*(b-a));return {s,q,r}});
  const n=A.currentTime,R=Math.max(kk.idle*.9,kk.red*rpm*(thr&&rpm>.985?.97+.03*Math.sin(n*90):1)),V=eng.v;
  let i=0;while(i<V.length-2&&R>V[i+1].r)i++;const t=clamp((R-V[i].r)/(V[i+1].r-V[i].r),0,1);
  const blend=(V,R,pit)=>{let i=0;while(i<V.length-2&&R>V[i+1].r)i++;const t=clamp((R-V[i].r)/(V[i+1].r-V[i].r),0,1);V.forEach((v,j)=>{v.q.gain.setTargetAtTime(j===i?Math.cos(t*Math.PI/2):j===i+1?Math.sin(t*Math.PI/2):0,n,.04);v.s.playbackRate.setTargetAtTime(clamp(R/v.r,.5,2)*pit,n,.04)})};
  blend(V,R,vx.p||kk.pit);if(eng.b.length)blend(eng.b,R,eng.bl[1]);
  {const x=clamp((rpm-kk.idle/kk.red)/.4,0,1),hz=R/60;eng.lo.frequency.setTargetAtTime(Math.max(2,hz/2),n,.05);eng.ld.gain.setTargetAtTime((vx.l||0)*.42*(1-x)*(1-x),n,.05);const ck=document.body.dataset.cock==='1';eng.cb.gain.setTargetAtTime(ck?-9:0,n,.15);eng.lb2.gain.setTargetAtTime(ck?4:0,n,.15);
   if(eng.wo){const [kd,od,lv]=vx.w,sp2=Math.abs(me.v),F=kd==='gear'?120+sp2*od*6.2:kd==='jet'?900+rpm*3900:kd==='tick'?hz*od:hz*od;eng.wo.frequency.setTargetAtTime(Math.max(20,F),n,.05);if(kd!=='tick')eng.wf.frequency.setTargetAtTime(clamp(F*1.02,60,9000),n,.05);eng.wg.gain.setTargetAtTime(on?lv*(kd==='tick'?.6+.4*(thr?1:0):kd==='gear'?clamp(sp2/45,0,1)*(thr?1:.6):rpm*rpm*(thr?1:.35)):0,n,.07)}}
  const TB=vx.a?vx.t||0:{tsu:1,bi6:1,lo:1,ss:1,sz:1,i6:1}[f],cut=thr&&rpm>.985&&(n*13)%1<.4;
  if(on&&!was){ig=n+.75;one('starter',.55,.94+Math.random()*.1,0,.05)}was=on;
  if(on&&n>ig+.1){if(!thr&&lt&&rpm>.5&&n-lb>.7){lb=n;if(TB)one(rpm>.75?'blow2':'blow1',(.16+.2*rpm)*Math.min(1.5,TB),.95+Math.random()*.12,0,.12);if(!TB||(vx.x||0)>.95){const N=1+(Math.random()*((vx.x||.8)*3)|0);for(let i=0;i<N;i++)one(pick('pop',3,1),(.28+.4*rpm)*(vx.x||.7)*(1-i*.2),(.82+Math.random()*.36)*(vx.p?clamp(vx.p,.75,1.25):1),.05+i*(.07+Math.random()*.06),.25)}}if(gear<gearWas)one('gear',.22,.86,0,0)}lt=thr;
  sp=mix(sp,TB&&on&&thr?rpm:0,.05);if(TB&&!hs){hs=A.createBufferSource();const N2=A.sampleRate*2,bb=A.createBuffer(1,N2,A.sampleRate),q=bb.getChannelData(0);for(let k=0;k<N2;k++)q[k]=Math.random()*2-1;hs.buffer=bb;hs.loop=true;hf=A.createBiquadFilter();hf.type='bandpass';hf.Q.value=9;hg=A.createGain();hg.gain.value=0;hs.connect(hf);hf.connect(hg);hg.connect(S.vE);hs.start()}if(hs){hf.frequency.setTargetAtTime((2200+6200*sp)*(vx.p?1.15-.18*vx.p:1),n,.05);hg.gain.setTargetAtTime(sp*sp*.16*(TB||0),n,.05)}
  if(!on)[...V,...eng.b].forEach(v=>v.s.playbackRate.setTargetAtTime(.35,n,.28));
  eng.g.gain.setTargetAtTime(on?n<ig?0:(cut?.3:thr?.85:.42)*(.75+.25*rpm)*(vx.g||1):0,n,on?n<ig+.4?.12:cut?.012:.06:.3);eng.lp.frequency.setTargetAtTime(thr?3500+9000*rpm:1400+2600*rpm,n,.06);
  if(on&&gear>gearWas)one('gear',.3,1,0,0);gearWas=gear;return true};
 const hush=()=>{for(const s of vox||[])try{s.stop()}catch(e){}vox=null};
 // spoken lines: each is one or two recorded clips in a row
 const say=keys=>{const K=keys.map(k=>'v_'+vcc+'_'+k);if(!opt.snd||!load()||K.some(k=>!B[k]))return false;hush();let at=0;vox=K.map(k=>{const s=one(k,1,1,at,.12,'vV');at+=B[k].duration+.08;return s});return true};
 return {load,voice,fx,hit,engine,say,hush,B,get ready(){return state===2}}})();
const DRF={on:false,t:0,h:0,step(dt){const k=me.k,v=Math.abs(me.v),s=Math.abs(inp.s),ok=opt.sdr&&(state==='race'||state==='hw')&&!paused&&!k.hv&&!k.bike&&!k.bar&&!me.boost;if(!ok||v<8){this.off();return}const w=es(),sg=Math.sign(inp.s);
 if(!this.on){const hard=w==='wheel'&&whA?inp.x>.1:s>.96;this.t=hard&&v>12.5?this.t+dt:Math.max(0,this.t-dt*3);if(this.t>(w==='wheel'&&whA?.06:w==='tilt'?.4:.85)){this.on=true;this.h=0;this.sg=sg;inp.h=1}}
 else{this.h+=dt;if(this.h>.35&&(s<.4||sg!==this.sg)||this.h>6){this.off();this.t=-.5}else inp.h=1}},off(){if(this.on){this.on=false;read()}this.t=Math.min(this.t,0)}};
let evN=null;setTimeout(()=>{for(const k of KIT)if(k.fam==='ev')k.ev=1},0);const evVoice=(c,on,rpm,thr)=>{const X=c.k.ev&&VOX[c.k.n];if(!X||!A){if(evN){evN.g.gain.setTargetAtTime(0,A?A.currentTime:0,.05)}return false}if(evN?.n!==c.k.n){if(evN){evN.o.forEach(o=>o.stop());evN.nz.stop();evN.g.disconnect()}const g=A.createGain(),lp=A.createBiquadFilter();g.gain.value=0;lp.type='lowpass';lp.frequency.value=6000;lp.connect(g);g.connect(S.vE);
 const L=X.ev.map((r,i)=>{const o=A.createOscillator(),q=A.createGain();o.type=X.gr&&i<2?'sawtooth':i?'sine':'triangle';q.gain.value=0;o.connect(q);q.connect(lp);o.start();return [o,q]}),nz=A.createBufferSource(),nf=A.createBiquadFilter(),ng=A.createGain();nz.buffer=S.nb;nz.loop=true;nf.type='bandpass';nf.Q.value=1.1;ng.gain.value=0;nz.connect(nf);nf.connect(ng);ng.connect(lp);nz.start();evN={n:c.k.n,g,lp,L,o:L.map(l=>l[0]),nz,nf,ng}}
 const n=A.currentTime,sp=clamp(rpm,0,1),ld=thr?1:.45,ck=document.body.dataset.cock==='1';evN.L.forEach(([o,q],i)=>{o.frequency.setTargetAtTime(X.f*(.35+sp*X.ev[i]*(1-.06*i*sp)),n,.04);q.gain.setTargetAtTime(X.lv[i]*(i===2?sp*(1-sp*.5):.25+.75*sp)*ld,n,.06)});evN.nf.frequency.setTargetAtTime(500+sp*2600,n,.05);evN.ng.gain.setTargetAtTime(sp*.22*ld,n,.06);evN.lp.frequency.setTargetAtTime(ck?2400:7000,n,.1);evN.g.gain.setTargetAtTime(on?(X.gr?.42:.62)*(.3+.7*sp):0,n,.06);return true};
let hiss=0;const airBrake=(c,on)=>{if(!on||!c.k.hv||!A){hiss=0;return}const p=c.brk&&Math.abs(c.v)<14;if(p)hiss=1;else if(hiss){hiss=0;const s=A.createBufferSource(),f=A.createBiquadFilter(),g=A.createGain(),n=A.currentTime;s.buffer=S.nb;f.type='highpass';f.frequency.value=2100;g.gain.setValueAtTime(0,n);g.gain.linearRampToValueAtTime(.34,n+.03);g.gain.exponentialRampToValueAtTime(.001,n+.75);s.connect(f);f.connect(g);g.connect(S.vE);s.start(n,Math.random());s.stop(n+.8)}};
let rpm=.2;
const sound=dt=>{DRF.step(dt);const c=me,t=state==='menu'?c.k.idle/c.k.red:state==='count'?(c.thr?.7:c.k.idle/c.k.red):c.spin||c.burnout?.88+.08*Math.sin(clock*31):c.k.ev?clamp(Math.abs(c.v)/c.k.GR[1],0,1):revs(c);rpm+=(t-rpm)*Math.min(1,dt*(state==='count'?6:14));if(!A)return;const n=A.currentTime,on=state==='race'||state==='count'||state==='hw'&&!HW.run().dead,set=(p,v)=>p.setTargetAtTime(v,n,.03);
 SFX.weather2(Math.abs(c.v),opt.wet&&!HW.on,on&&!paused);const evOn=evVoice(c,on&&!paused,rpm,c.thr);airBrake(c,on&&!paused);SFX.engine(on&&!paused&&(c.k.own||!(RSND.ready&&!c.k.ev)),rpm,c.thr&&c.shift<=0?1:0,c.k.ev);S.o.forEach(([o,k])=>set(o.frequency,(42+300*rpm)*k*c.k.snd));set(S.lp.frequency,380+(c.thr?3000:900)*rpm);const rec=!c.k.ev&&RSND.engine(on&&!paused,rpm,c.thr&&c.shift<=0,opt.car,c.gear);if(!rec&&c.k.ev&&RSND.ready)RSND.engine(false,rpm,0,opt.car,1);set(S.eg.gain,on&&!rec&&!(c.k.own&&SFX.ready())?(c.thr&&c.shift<=0?.34:.17)*(c.k.ev?.45:SFX.ready()?.4:1)*(evOn?0:1):0);set(S.wind.g.gain,on&&!SFX.ready()?clamp(c.v/70,0,1)**2*.5:0);{const q=on&&!c.off?clamp((tyre-.25)*1.2,0,1)*(opt.wet?.12:.5):0,wb=1+.045*Math.sin(clock*11.3)+.025*Math.sin(clock*29.1+1.3),f=(980+Math.min(c.v,60)*5)*(.92+.16*Math.min(1,tyre))*wb;set(S.sq.g.gain,q);set(S.sq2.g.gain,q*.5);set(S.sq.l.frequency,f);set(S.sq2.l.frequency,f*1.63)}set(S.gr.g.gain,on&&c.off?clamp(c.v/20,0,1)*.9:0);set(S.ns.g.gain,on&&c.boost?.6:0);set(S.ns.l.frequency,1100+c.v*18);set(S.rn.g.gain,on&&opt.wet&&!SFX.ready()?.07:0)};

/* ---------- drawing ---------- */
let bst=0,W=1,H=1,pr=1,camH=0,shake=0,camV=0,orb=2.45;
const fitUI=()=>{const c=getComputedStyle($('safe')),x=innerWidth-parseFloat(c.paddingLeft)-parseFloat(c.paddingRight),y=innerHeight-parseFloat(c.paddingTop)-parseFloat(c.paddingBottom),a=Math.min(x,y),b=Math.max(x,y),d=document.documentElement.style,l=x>y;d.setProperty('--u',clamp(Math.min(a/390,b/(l?740:700)),.72,1.55).toFixed(3)+'px');d.setProperty('--w',clamp(Math.min(a/(l?390:375),b/(l?760:700)),.8,1.4).toFixed(3)+'px')};
const size=()=>{fitUI();W=innerWidth;H=innerHeight;const d=devicePixelRatio||1,sh=Math.min(W,H),ar=W*H;let v=opt.res?opt.res/sh:Math.min([1.700,2.200,3.500][opt.q],d);if(!opt.res)v=Math.min(v,Math.sqrt([WEAK?1.05e6:1.9e6,WEAK?2.4e6:4e6,9.2e6][opt.q]/ar));const mx=Math.min(R.capabilities.maxTextureSize,R.getContext().getParameter(R.getContext().MAX_RENDERBUFFER_SIZE));pr=Math.min(v,mx/Math.max(W,H));R.setPixelRatio(pr);R.setSize(W,H,false);cam.aspect=W/H;FX.on=opt.q>0;FX.fit()};
const quality=()=>{const z=[1024,2048,4096][opt.q];if(sun.shadow.mapSize.x!==z){sun.shadow.mapSize.set(z,z);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}HW.setSh(z*.75)}FX.s=1;gov.cap=1;size()};
// the governor: keeps the frame rate by trimming the drawn area, a little at a time
const gov={cap:1,rest:2,ref:1/60,avg:1/60,ok:0,bad:0,f:[],fps:60,n:0,t:0,
 tick(raw){if(raw>.25||raw<=0)return;this.f.push(raw);if(this.f.length>40){const a=[...this.f].sort((x,y)=>x-y);this.ref=clamp(a[6],1/240,1/30);this.f.length=0}this.n++;this.t+=raw;if(this.t>.5){this.fps=Math.round(this.n/this.t);this.n=this.t=0;if(opt.meter)txt($('fps'),this.fps+' fps  '+Math.round(FX.w*(FX.on?FX.s:1))+' \u00d7 '+Math.round(FX.h*(FX.on?FX.s:1)))}
  this.rest-=raw;if(this.rest>0||paused||document.hidden)return;this.avg=mix(this.avg,raw,.08);const want=opt.fps?Math.max(this.ref,1/120):1/60,slow=this.avg>want*1.120+.0008;if(slow){this.bad+=raw;this.ok=0}else{this.ok+=raw;this.bad=Math.max(0,this.bad-raw)}
  if(this.bad>.45){this.bad=0;this.avg=want;if(!opt.res){if(FX.on){if(FX.s>.8){this.cap=Math.max(.8,FX.s-.03);FX.s=Math.max(.8,FX.s*.93)}else if(opt.q===2&&!this.down){this.down=1;opt.q=1;marks();quality();FX.s=.9;toast('Graphics set to High to keep the game smooth')}else if(opt.q===1&&this.avg>1/40&&!this.low){this.low=1;opt.q=0;marks();quality();toast('Graphics set to Low to keep the game smooth')}}else if(pr>(WEAK?.75:1)){pr=Math.max(WEAK?.75:1,pr*.9);R.setPixelRatio(pr);R.setSize(W,H,false);FX.fit()}}}
  else if(this.ok>3&&FX.on&&!opt.res&&FX.s<this.cap){this.ok=1.5;FX.s=Math.min(this.cap,FX.s+.04)}else if(this.ok>7&&this.cap<1){this.cap=Math.min(1,this.cap+.08);this.ok=3}}};
addEventListener('resize',size);
const V=new T.Vector3(),V2=new T.Vector3();
const WHL=(()=>{
 let TT=null;const tread=()=>TT??=(()=>{const t=tex(cv(128,1024,(g,w,h)=>{g.fillStyle='#17181a';g.fillRect(0,0,w,h);
   for(let i=0;i<26;i++){const y=i*h/26;g.strokeStyle='#050506';g.lineWidth=7;for(const s of [0,1]){g.beginPath();g.moveTo(s?w:0,y+22);g.lineTo(s?w*.62:w*.38,y+4);g.stroke()}g.fillStyle=i%2?'#26282b':'#1f2123';g.fillRect(w*.42,y+3,w*.16,26)}
   g.fillStyle='#060607';for(const x of [.36,.6])g.fillRect(w*x,0,5,h);
   // dust that is never even: this is what lets the eye follow the wheel round
   for(const [y,l,a] of [[60,150,.5],[330,70,.35],[520,210,.42],[860,90,.55]]){const q=g.createLinearGradient(0,y,0,y+l);q.addColorStop(0,'rgba(128,120,106,0)');q.addColorStop(.5,'rgba(128,120,106,'+a+')');q.addColorStop(1,'rgba(128,120,106,0)');g.fillStyle=q;g.fillRect(0,y,w,l)}}));t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=8;return mat({map:t,roughness:.96,metalness:0,envMapIntensity:.4})})();
 let BT=null;const blurT=()=>BT??=tex(cv(256,256,(g,w)=>{const c=w/2,d=g.createImageData(w,w);for(let y=0;y<w;y++)for(let x=0;x<w;x++){const r=Math.hypot(x-c,y-c)/c,a=Math.atan2(y-c,x-c),i=(y*w+x)*4;
   // rings of the spun spokes, dark gaps, bright lip; soft uneven smears turn slowly
   const lip=Math.exp(-(((r-.93)/.035)**2)),hub=Math.exp(-((r/.2)**2)),sm=.5+.22*Math.sin(a*5+r*2)+.12*Math.sin(a*3-1),ring=.5+.18*Math.cos(r*21),gap=Math.exp(-(((r-.3)/.09)**2)),v=clamp(.30+.62*sm*ring+.42*lip+.34*hub-.16*gap,0,1)*255;
   d.data[i]=d.data[i+1]=d.data[i+2]=v;d.data[i+3]=r>.985?0:255*clamp(1-.12*(1-ring)*(1-lip),0,1)}g.putImageData(d,0,0)}));
 const disc=(col,o)=>{const m=bendy(new T.MeshStandardMaterial({map:blurT(),color:col,transparent:true,opacity:o,depthWrite:false,roughness:.38,metalness:.55,envMapIntensity:.9}));return m};
 let far=null;const steps=()=>far??=[.45,.75,.95].map(o=>disc(0xb9bec2,o));
 const v=new T.Vector3(),M=new T.Matrix4();
 // size of a wheel in its own axes, and the mean colour of its spokes
 const probe=w=>{let R=0,a=1e9,b=-1e9;const L=[];w.updateMatrixWorld(true);const I=new T.Matrix4().copy(w.matrixWorld).invert();w.traverse(o=>{if(!o.isMesh||o.userData.wr||!o.geometry.attributes.position)return;const p=o.geometry.attributes.position,c=o.geometry.attributes.color;M.multiplyMatrices(I,o.matrixWorld);const st=Math.max(1,p.count/4000|0);for(let i=0;i<p.count;i+=st){v.fromBufferAttribute(p,i).applyMatrix4(M);const r=Math.hypot(v.y,v.z);R=Math.max(R,r);a=Math.min(a,v.x);b=Math.max(b,v.x);L.push([v.x,r,c?c.getX(i):-1,c?c.getY(i):0,c?c.getZ(i):0])}});
  let n=0,cr=0,cg=0,cb=0;const T1=L.filter(q=>q[1]>R*.93).map(q=>q[0]);for(const q of L)if(q[2]>=0&&q[1]>R*.2&&q[1]<R*.6){n++;cr+=q[2];cg+=q[3];cb+=q[4]}
  const col=new T.Color(0xb9bec2);if(n>20){col.setRGB(cr/n,cg/n,cb/n);const m=Math.max(col.r,col.g,col.b,.02);if(m<.3)col.multiplyScalar(.3/m)}return {R,a,b,ta:Math.min(...T1),tb:Math.max(...T1),L,col}};
 const band=(R,w)=>{const g=new T.CylinderGeometry(R,R,w,40,1,true);g.rotateZ(Math.PI/2);const u=g.attributes.uv;for(let i=0;i<u.count;i++)u.setXY(i,u.getY(i),u.getX(i));return g};
 const plate=(R,s)=>{const g=new T.CircleGeometry(R,32);g.rotateY(s*Math.PI/2);return g};
 const put=(w,g,m,x)=>{const o=new T.Mesh(g,m);o.position.x=x;o.userData.wr=1;o.renderOrder=m.transparent?1:0;w.add(o);return o};
 // the car you drive: checked every frame, because the workshop can change the wheels
 const own=m=>{const L=[];for(const [h,w] of m.wh){let key='';w.traverse(o=>{if(o.isMesh&&!o.userData.wr)key+=o.geometry.id+','});if(w.userData.key!==key){w.userData.key=key;for(const o of [...w.children])if(o.userData.wr){o.geometry.dispose();w.remove(o)}
    const p=probe(w);if(!isFinite(p.ta)||p.R<.1)continue;const bw=(p.tb-p.ta)*(m.k.bike?.42:.84),tx=(p.ta+p.tb)/2;m.wblur??=disc(p.col,0);if(m.k.bike||bw>.05)put(w,band(p.R+(m.k.bike?.001:.0025),Math.max(.04,bw)),tread(),tx);
    const wx=v.setFromMatrixPosition(h.matrixWorld).clone();m.g.worldToLocal(wx);const sd=m.k.bike?[1,-1]:[Math.sign(h.position.x||wx.x)||1];w.userData.d=sd.map(s=>put(w,plate(p.R*(m.k.bike?.8:.7),s),m.wblur,m.k.bike?tx+s*(p.tb-p.ta)*.3:(s>0?Math.min(p.b,p.tb+.02):Math.max(p.a,p.ta-.02))+s*.004))}
   L.push(...(w.userData.d||[]))}return L};
 const spin=(m,c,dt)=>{const ds=own(m),q=(c.spin||c.burnout?16:c.v)/m.k.WR;
  // a camera cannot follow a fast wheel: turn it slower than the blur, never so far in one frame that it seems to stop or run backwards
  m.spin+=17*Math.tanh(q/17)*dt;const o=clamp((Math.abs(q)*m.k.WR-6)/20,0,1)*.96;if(m.wblur)m.wblur.opacity=o;for(const d of ds)d.visible=o>.02};
 // traffic and police: one pair of wheels is one mesh
 const pair=o=>{const w=o.userData;if(w.dr)return;w.dr=[];const K=o.geometry.userData;if(!K.dr){const p=probe(o),X=p.b,T1=p.L.filter(q=>q[1]>p.R*.93&&q[0]>0).map(q=>q[0]);if(!T1.length||p.R<.1){K.dr=[];return}const a=Math.min(...T1),b=Math.max(...T1);K.dr=[1,-1].flatMap(s=>[[band(p.R+.003,Math.max(.05,(b-a)*.84)),0,s*(a+b)/2],[plate(p.R*.7,s),1,s*(Math.min(X,b+.02)+.004)]])}
  for(const [g,t,x] of K.dr){const q=put(o,g,t?steps()[0]:tread(),x);q.userData.t=t;w.dr.push(q)}};
 const show=(o,v,near)=>{if(!near){if(o.userData.dr)for(const q of o.userData.dr)q.visible=false;return}pair(o);const a=Math.abs(v),i=a<7?-1:a<13?0:a<20?1:2;for(const q of o.userData.dr)if(q.userData.t){q.visible=i>=0;if(i>=0)q.material=steps()[i]}else q.visible=true};
 return {spin,show}})();
const place=(c,al,dt)=>{if(c.m.stub)return;const m=c.m,x=mix(c.px,c.x,al),z=mix(c.pz,c.z,al),h=c.ph+wrapA(c.h-c.ph)*al;c.rx=x;c.rz=z;c.rh=h;c.ry=(c.ry==null||Math.abs(c.ry-c.y)>2)?c.y:mix(c.ry,c.y,1-Math.exp(-25*dt));const k=c.idx,rel=h-TH[k],sk=HW.on||AR.on?0:SL[k];
 m.g.position.set(x,c.ry+.02,z);m.g.rotation.set(AR.on&&!c.i?-c.pt:HW.on&&!c.i?-(c.hp||0):-Math.atan(sk*Math.cos(rel)),h,-Math.atan(sk*Math.sin(rel)));if(AR.jung&&!c.i)JG.tilt(m.g,c,h);
 // body on springs
 const n=Math.min(4,Math.ceil(dt*120)||1);for(let q=0;q<n;q++){const e=dt/n;m.k.bike&&rideAnim(m,c,e);m.rv+=m.k.bike?((clamp(Math.atan(c.ay/9.81),-.7,.7)-m.roll)*60-m.rv*13)*e:((-c.ay*.0062*(m.k.rl||1)-m.roll)*150-m.rv*14)*e;m.roll+=m.rv*e;m.pv+=((-c.ax*.0036*(m.k.pl||1)-m.pit)*170-m.pv*15)*e;m.pit+=m.pv*e}
 const jit=c.off?Math.sin(clock*47)*.006*clamp(c.v/15,0,1):0;m.b.rotation.set(m.pit+jit,0,m.roll+jit);{const a=-(c.wa||0),z=m.k.AX[0],w=m.k.WR,L=m.k.AX[1]-z,sn=Math.sin(a),cs=Math.cos(a);m.b.rotation.x+=a;m.b.position.set(0,jit+w-w*cs+z*sn,z-w*sn-z*cs);for(const [h,,f] of m.wh)if(f&&!m.k.bike){h.position.y=w+.012-L*sn;h.position.z=z+L*cs}}
 WHL.spin(m,c,dt);m.wh.forEach(([a,w,f])=>{w.rotation.x=m.spin;a.rotation.y=f&&!m.k.bike?-c.steer*mix(.5,.12,clamp(c.v/45,0,1)):0});m.tail.emissiveIntensity=c.brk?7:1.300;FIRE.step(m,!!c.boost,!(!c.i&&state!=='menu'&&(HW.on?opt.hcam!==1&&opt.hcam!==3:opt.cam===1||opt.cam===2)),dt)};
const look=(dt)=>{puff.m.uniforms.H.value=FX.px*.9;const c=me,por=W<H;let fov;const ck=opt.cam===2&&state!=='menu';HW.view(c,ck);if(!ck)$('crack').setAttribute('hidden','');if(!ck)c.m.cab.visible=!(opt.cam===1&&state!=='menu');
 if(state==='menu'){orb+=still?0:dt*.12;const r=por?11:7;V.set(c.rx+Math.sin(orb)*r,c.ry+1.75,c.rz+Math.cos(orb)*r);cam.position.copy(V);V2.set(c.rx,c.ry+(por?-1.5:.5),c.rz);if(!por){const sx=Math.cos(orb),sz=-Math.sin(orb);V2.x-=sx*2.7;V2.z-=sz*2.7}cam.up.set(0,1,0);cam.lookAt(V2);fov=por?54:44}
 else{const sp=Math.hypot(c.vx,c.vz),vh=sp>4?Math.atan2(c.vx,c.vz):c.rh,tgt=c.spin?camH:c.v<-1?c.rh:c.rh+wrapA(vh-c.rh)*.45;camH=wrapA(camH+wrapA(tgt-camH)*(1-Math.exp(-7*dt)));shake=Math.max(c.boost&&!still?.28:0,shake-dt*2.4,still?0:hit);hit=0;const j=shake*shake*.11*opt.shk,jx=Math.sin(clock*71)*j,jy=Math.sin(clock*89+1)*j,sf=Math.sin(camH),cf=Math.cos(camH);camV=mix(camV,clamp(c.v/65,0,1),1-Math.exp(-3*dt));
  if(ck){HW.sit(c,por,dt)}else if(opt.cam===3){const w=camH+(still?0:Math.sin(clock*.13)*.35);cam.position.set(c.rx-Math.sin(w)*23,c.ry+21,c.rz-Math.cos(w)*23);V2.set(c.rx+sf*10,c.ry,c.rz+cf*10)}else if(opt.cam===1){const a=Math.sin(c.rh),b=Math.cos(c.rh);const bz=c.m.k.bc?.[1]||(c.m.k.real?.9:.55);cam.position.set(c.rx+a*bz,c.ry+(c.m.k.bc?.[0]||(c.m.k.real?1.2:1.16))+jy,c.rz+b*bz);V2.set(c.rx+a*20,c.ry+1.0+slo(c)*18,c.rz+b*20)}
  else{const cy=c.m.k.cy||0,D=(5.5+(c.m.k.cd||0))*[.82,1,1.28][opt.cdist]+camV*.9-clamp(c.ax,-10,8)*-.03;cam.position.set(c.rx-sf*D+cf*jx,c.ry+1.95+cy+jy-slo(c)*D*.75,c.rz-cf*D-sf*jx);V2.set(c.rx+sf*6,c.ry+.95+cy*.5+slo(c)*6,c.rz+cf*6)}
  if(AR.jung&&state!=='menu'&&!ck&&opt.cam!==1)JG.look(cam.position,V2,c);if(!ck)cam.lookAt(V2);fov=opt.fov+(opt.cam===1?62:56)+(still?0:camV*13+(bst=mix(bst,c.boost?9:0,1-Math.exp(-5*dt))))}
 if(state!=='menu'&&!opt.cam)cam.rotateX(por?-.2:-.05);if(opt.cam===1&&state!=='menu')cam.rotateX(c.wa*.7);if(por&&state!=='menu')fov=Math.min(84,2*Math.atan(Math.tan(fov*Math.PI/360)*Math.min(1.75,1.05/Math.sqrt(W/H)))*180/Math.PI);if(Math.abs(cam.fov-fov)>.01)cam.fov=fov;cam.updateProjectionMatrix();
 sky.position.copy(cam.position);const f=state==='menu'?0:22;V.set(c.rx+Math.sin(camH)*f,c.ry,c.rz+Math.cos(camH)*f);const tx=92/sun.shadow.mapSize.x*4;V.x=Math.round(V.x/tx)*tx;V.z=Math.round(V.z/tx)*tx;sun.target.position.copy(V);sun.position.copy(V).addScaledVector(SUN,130);if(beamC.visible)aim(beamC,c);AR.light()};
let emit=0;
const effects=dt=>{const c=me;tyre=mix(tyre,c.off||c.air?0:c.spin||c.burnout?1.15:clamp(c.slip/5+(c.brk&&c.v>12?.32:0)+(state==='race'&&c.v<9&&c.thr&&c.v>.3?.5:0),0,1.2),.2);
 const s=Math.sin(c.h),k=Math.cos(c.h),ra=c.k.AX[0],wx=w=>c.x+s*ra+k*w,wz=w=>c.z+k*ra-s*w;if(state==='race'&&tyre>.3&&!c.off){const tw=c.k.pv?c.k.TR:.82;skid.put(0,wx(tw),c.y+.045,wz(tw),c.h,clamp(tyre-.2,0,.55)*(opt.wet?.25:1));skid.put(1,wx(-tw),c.y+.045,wz(-tw),c.h,clamp(tyre-.2,0,.55)*(opt.wet?.25:1))}else skid.lift();
 emit+=dt*(c.spin||c.burnout?85:40);while(emit>1){emit--;if(state!=='race')continue;const w=rnd()<.5?.82:-.82;if(c.off&&c.v>5)puff.add(wx(w),c.y+.2,wz(w),c.vx*.3,.9,c.vz*.3,.5,.8,opt.wet?[.3,.26,.2]:[.55,.46,.32],.4);else if(tyre>.55&&(!opt.wet||c.spin||c.burnout))puff.add(wx(w),c.y+.2,wz(w),c.vx*.25+rnd()-.5,.7,c.vz*.25+rnd()-.5,.6,c.spin||c.burnout?1.9:1.1,[.84,.84,.84],.28*tyre);
  if(opt.wet)for(const q of cars)if(q.v>14&&rnd()<.4&&(q.x-c.x)**2+(q.z-c.z)**2<6400){const a=Math.sin(q.h),b=Math.cos(q.h),e=rnd()*1.6-.8;puff.add(q.x-a*2.1+b*e,q.y+.25,q.z-b*2.1-a*e,a*q.v*.45,1.3,b*q.v*.45,.55,.6,[.72,.77,.8],.17)}}
 puff.step(dt);DMG.step(dt,()=>me.y);DMG.tick(dt);if(state==='race')for(const q of cars)if(q.dm&&q.dm.front>=55&&!(q.i&&opt.mode)){const a=Math.sin(q.h),b=Math.cos(q.h);DMG.smoke(q,{x:q.x+a*1.500,y:q.y+.95,z:q.z+b*1.500},{x:a*q.v,z:b*q.v},dt)}};
// HUD
const mg=$('map').getContext('2d'),mb=P.reduce((a,p)=>[Math.min(a[0],p.x),Math.max(a[1],p.x),Math.min(a[2],p.z),Math.max(a[3],p.z)],[1e9,-1e9,1e9,-1e9]),ms=200/Math.max(mb[1]-mb[0],mb[3]-mb[2]),mx=(x,z)=>[112-(x-(mb[0]+mb[1])/2)*ms,112-(z-(mb[2]+mb[3])/2)*ms];
const mapBg=cv(224,224,g=>{for(const [w,c] of [[12,'#07222ab0'],[5,'#fff']]){g.strokeStyle=c;g.lineWidth=w;g.lineJoin='round';g.beginPath();for(let i=0;i<=N;i+=6)g.lineTo(...mx(P[I(i)].x,P[I(i)].z));g.closePath();g.stroke()}});
let act=scene;let hudT=0;const txt=(e,t)=>{if(e._t!==t)e.textContent=e._t=t},posB=document.createElement('span'),posS=document.createElement('small');$('pos').append(posB,posS);const lapEl=[0,1,2].map(()=>$('laps').appendChild(document.createElement('div')));
const wheelBack=dt=>{if(es()==='wheel'&&whA){if(!whOn){whA-=Math.sign(whA)*Math.min(Math.abs(whA),clamp(Math.abs(whA)*9,40,1300)*dt);if(Math.abs(whA)<.4)whA=0}read()}const tg=es()==='wheel'&&whA?whA:clamp(me.steer||0,-1,1)*mix(240,105,clamp(Math.abs(me.v)/42,0,1));whS=whOn?whA:mix(whS,tg,1-Math.exp(-16*dt));$('wheel').firstChild.style.transform='rotate('+whS.toFixed(1)+'deg)'};
const hud=dt=>{wheelBack(dt);const ar=AR.on;msgT-=dt;if(msgT<=0)txt($('msg'),'');else $('msg')._t=null;tacho();$('aN').style.strokeDasharray=(me.nos*100).toFixed(1)+' 200';hudT-=dt;if(hudT>0)return;hudT=.08;
 const r=rank(),p=r.indexOf(me);txt(posB,ar?Math.round(AR.run().score).toLocaleString('en'):opt.mode?'Free':String(p+1));txt(posS,opt.mode?'':'/6');txt($('kmh'),String(Math.round(Math.abs(me.v)*SU())));txt($('gear'),UN()+'  '+(me.v<-.5?'R':me.k.ev?'D':me.gear));txt($('giN'),String(me.v<-.5?'R':me.k.ev?'D':me.gear));$('bN').style.setProperty('--n',(me.nos*100).toFixed(0)+'%');
 txt($('tag'),state!=='race'||me.fin||msgT>0?'':me.boost?'Nitro':me.spin?'Spin':me.burnout?'Burnout':me.wa>.09?'Wheelie: nitro charging':me.drift?'Drift: nitro charging':me.draft?'Slipstream: nitro charging':'');
 if(ar&&AR.jung){const q=AR.run();txt(posB,String(Math.round(me.y)));txt(posS,' m');{const w=q.pl;txt(lapEl[0],w&&w.c?JG.W.names[w.c-1]:I18N.tr('Open sea'));txt(lapEl[1],w&&w.city?(w.d<1?w.city.n:w.city.n+'  '+(w.d/1000).toFixed(1)+' km'):(q.d/1000).toFixed(1)+' km');txt(lapEl[2],I18N.tr('Countries')+' '+(q.seen||1)+' / '+JG.W.names.length)}if(me.air>.3)txt($('tag'),'In the air '+me.air.toFixed(1)+' s');return}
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
 bus=A.createGain();bus.connect(S.vX);wet=A.createGain();const cv2=A.createConvolver(),L=A.sampleRate*1.300|0,ir=A.createBuffer(2,L,A.sampleRate);for(let c=0;c<2;c++){const d=ir.getChannelData(c);let lp=0;for(let i=0;i<L;i++){const t=i/A.sampleRate;lp+=((Math.random()*2-1)-lp)*(.5-.32*Math.min(1,t));d[i]=lp*Math.exp(-5.200*t)*(t<.012?0:1)*.5}for(const [t,g] of [[.031,.5],[.058,.36],[.097,.27],[.151,.18]])d[(t+c*.006)*A.sampleRate|0]+=g}cv2.buffer=ir;wet.connect(cv2);cv2.connect(S.m);return true};
// a looping voice: source(s) -> air filter -> level -> pan -> street and echo
const voice=(ly,g,o={})=>{const n=A.currentTime,air=A.createBiquadFilter(),out=A.createGain(),p=pan(),ec=A.createGain();air.type='lowpass';air.frequency.value=o.far?5000:11000;ec.gain.value=o.echo??.28;out.gain.setValueAtTime(g,n);
 const ss=ly.map(([k,r,v])=>{const s=A.createBufferSource(),q=A.createGain(),z=B[k];s.buffer=z.b;s.loop=true;s.loopStart=z.s;s.loopEnd=z.e;s.playbackRate.value=r;q.gain.value=v;s.connect(q);q.connect(air);s.start(n,o.rand?z.s+Math.random()*(z.e-z.s):0);return [s,r]});air.connect(out);out.connect(p);p.connect(o.to?S[o.to]:bus);ec.gain.value*=opt[o.to||'vX']/100;p.connect(ec);ec.connect(wet);
 return {ss,air,out,set(v,x,k,f){const t=A.currentTime;out.gain.setTargetAtTime(v,t,.045);if(p.pan&&x!=null)p.pan.setTargetAtTime(clamp(x,-1,1),t,.05);if(k)for(const [s,r] of ss)s.playbackRate.setTargetAtTime(r*k,t,.05);if(f)air.frequency.setTargetAtTime(f,t,.06)},stop(){const t=A.currentTime;out.gain.cancelScheduledValues(t);out.gain.setTargetAtTime(0,t,.022);for(const [s] of ss)s.stop(t+.2);setTimeout(()=>{p.disconnect();ec.disconnect()},1800)}}};
const press=on=>{HORN.on=!!on;if(!A||!on===!mine)return;if(on){if(!ready())return;const h=opt.horn;tuneT=0;mine=voice(h===1?[['h1',1.060,1],['h5',1,.45]]:h===2?[['h1',.5,1],['h1',.63,.85],['h2',.6,.5]]:h===3?[['h1',1,1]]:KIT[opt.car].hn||HORN[opt.car],.62,{echo:.22,to:'vH'})}else{mine.stop();mine=null}};
const honk=(c,len)=>{if(!opt.snd||c.hn||(c.hk||0)>0||!A||!ready())return;c.hk=2.500+Math.random()*4;c.ht=len;const k=.96+Math.random()*.08;c.hn=voice(TRAF[c.t].map(([a,r,v])=>[a,r*k,v]),0,{far:1,echo:.4,to:'vH'})};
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
const siren=(d,x,close,rv=0)=>{if(!A)return;if(d==null){if(si){si.w.stop();si.y.stop();si=null}return}if(!ready())return;if(!si)si={w:voice([['wail',1,1]],0,{far:1,echo:.45,to:'vH'}),y:voice([['yelp',1,1]],0,{far:1,echo:.4,to:'vH'}),m:0,t:0};si.t-=1/60;if(si.t<0&&!!close!==!!si.m){si.m=close?1:0;si.t=2.500}
 const g=.5*Math.min(1,(24/Math.max(d,9))**1.050),k=1-clamp(rv/340,-.2,.2)*1.300,f=1800+9000/(1+d*.035);si.w.set(si.m?0:g,x/12,k,f);si.y.set(si.m?g:0,x/12,k,f)};
// the player's engine note, under the synthesised layer
let eng=null,ownV=null;const engine=(on,rpm,load,ev)=>{if(!A||!ready())return;{const k=KIT[opt.car];if(ownV&&ownV.k!==k.n){ownV.v.stop();ownV=null}if(k.own){ownV??={k:k.n,v:voice([[k.fam,1,1],...(k.hv?[[k.fam,.502,.5]]:[])],0,{echo:.04,rand:1,to:'vE'})};ownV.v.set(on?(.3+.32*load)*(.7+.3*rpm):0,0,k.hv?k.pit*(.52+rpm*.72):k.pit*(.62+rpm*1.05),1100+rpm*5200+load*2200);on=0}}if(!eng)eng={a:voice([['e1',1,1]],0,{echo:.03,rand:1,to:'vE'}),b:voice([['e5',1,1]],0,{echo:.03,rand:1,to:'vE'})};const v=on&&!ev?1:0,h=sm(.3,.75,rpm);eng.a.set(v*(.26+.2*load)*(1-h*.7),0,(.62+rpm*1.500)*KIT[opt.car].snd**.5,1200+rpm*7000);eng.b.set(v*(.16+.3*load)*h,0,(.55+rpm*1.050)*KIT[opt.car].snd**.5,1500+rpm*8000)};
const play=(k,g,r=1)=>{if(!A||!ready())return;const x=A.createBufferSource(),q=A.createGain(),e=A.createGain();x.buffer=B[k].b;x.playbackRate.value=r*(.93+Math.random()*.14);q.gain.value=g;e.gain.value=.5;x.connect(q);q.connect(bus);q.connect(e);e.connect(wet);x.start()};
let air=null;const weather2=(sp,rn,on)=>{if(!A||!ready())return;if(!air)air={w:voice([['wind',1,1]],0,{echo:0,rand:1}),r:voice([['rain',1,1]],0,{echo:0,rand:1})};air.w.set(on?Math.min(.55,(sp/70)**1.8*.6):0,0,.8+sp*.009,700+sp*70);air.r.set(on&&rn?.42:0,0,1,9000)};
return {play,weather2,press,honk,hush,near,siren,engine,ready,B,get on(){return !!mine}}})();

const slo=c=>AR.on?0:SL[c.idx];
// headlights: 0 off, 1 low, 2 high
const aim=(b,c)=>{const l=c.lt||0;b.intensity=l===2?5200:l?2000:0;b.angle=l===2?.36:.46;const s=Math.sin(c.rh??c.h),k=Math.cos(c.rh??c.h),y=c.ry||0;const xl=2.2+(c.m?.k.xl||c.k?.xl||0);b.position.set(c.rx+s*xl,y+.8,c.rz+k*xl);b.target.position.set(c.rx+s*40,y+(l===2?.2:-.6),c.rz+k*40)};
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
const hurt=(c,zone,amt,o)=>{const d=c.dm||(c.dm=fresh()),b0=d[zone];if(c===me)amt*=[1,.5,0][opt.dmg];if(amt<1.500)return [];d[zone]=Math.min(100,b0+amt);const side=zone==='left'?1:zone==='right'?-1:0,along=clamp(o.at||0,o.z0+.4,o.z1-.4),p=side?new T.Vector3(side*o.w,.65,along):new T.Vector3(clamp(o.at||0,-o.w,o.w),.62,zone==='front'?o.z1:o.z0),dir=new T.Vector3(-side,-.05,side?0:zone==='front'?-1:1);
 dent(o.mesh,p,dir,clamp(amt/70,.08,1));const w=o.world(p.clone()),got=[];for(const [lim,name] of PARTS[zone])if(b0<lim&&d[zone]>=lim){got.push(name);d.list.push(name);if(!o.bike&&/bumper|Boot|Bonnet|door/.test(name))fling(true,w,o.v,/door|Boot|Bonnet/.test(name)?o.paint:null);if(/Headl/.test(name)&&o.head){o.head.userData.gone=true;o.head.visible=false}if(/Tail/.test(name)&&o.tail){o.tail.userData.gone=true;o.tail.visible=false}}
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
const rig=c=>{const m=c.m,k=m.k,e=m.ext;return {bike:k.bike,mesh:k.bike?[]:[...e.slice(0,4),e[6],e[7],e[8],m.hood],head:e[4],tail:e[5],paint:m.paint,w:spl(k.BT,0)[1],z0:k.BT[0][0],z1:k.BT[k.BT.length-1][0],world:p=>{m.g.updateMatrixWorld();return m.g.localToWorld(p)},v:HW.on?{x:0,z:c.v}:{x:Math.sin(c.h)*c.v,z:Math.cos(c.h)*c.v}}};
const hitCar=(c,zone,amt,at)=>{const g=hurt(c,zone,amt,{...rig(c),at});if(amt>3&&(zone==='front'||zone==='rear'))reseat(c.m,c.dm[zone]);if(c.i===0)tell('',g);else if(g.length)tell(c.name,g);if(!c.i){draw();const f=c.dm.front;$('crack').toggleAttribute('hidden',f<55||!(HW.on?opt.hcam===0:opt.cam===2));$('crack').style.opacity=f<100?.4:.8}return g};
const fix=c=>{if(c.m.stub)return;c.dm=fresh();if(c.m){mend([...c.m.ext,c.m.hood]);reseat(c.m,0);for(const o of c.m.ext){o.userData.gone=false;o.visible=true}}};
const reset=()=>{cars.forEach(fix);feed.length=0;for(const b of bits)b.o.visible=false;$('crack').setAttribute('hidden','');draw()};
return {fresh,total,hurt,hitCar,mend,fix,reset,step,smoke,tell,tick,report,draw,dent,bits}})();

/* ---------- stunt arena: open ground, ramps and things to smash ---------- */
const AR0=(()=>{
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
 for(let i=0;i<4;i++){const k=[5,2,6,4][i],m=makeCar(k,['#8d9498','#6b7f4a','#b0563a','#4a6b8a'][i],[31,8,64,19][i],1);m.g.position.set(0,.02,57.500+i*2.35);m.g.rotation.y=Math.PI/2;S.add(m.g);solids.push({x:0,z:57.500+i*2.35,s:1,c:0,w:1,l:2.3,h:1.150})}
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
/* ---------- jungle: open forest, hills, a river with fish, ruts, torn grass and trees that can be knocked over ---------- */
const JG=(()=>{
const S=new T.Scene(),CEL=4,EDGE=1e9,WL=-.45;
let built=false,q=1,H=null,found=new Set(),run={d:0,peaks:0},mm=null,mmc=null,flags=[],flock=null,ridges=[],K=null,veg0=null,wT=0;
const R2=s=>()=>((s=(s*16807)%2147483647)/2147483647);
const sm=(a,b,v)=>{const t=clamp((v-a)/(b-a),0,1);return t*t*(3-2*t)};
const hsh=(x,z)=>{const s=Math.sin(x*127.1+z*311.7)*43758.5453;return s-Math.floor(s)};
const vn=(x,z)=>{const i=Math.floor(x),j=Math.floor(z),fx=x-i,fz=z-j,u=fx*fx*(3-2*fx),w=fz*fz*(3-2*fz),a=hsh(i,j),b=hsh(i+1,j),c=hsh(i,j+1),d=hsh(i+1,j+1);return a+(b-a)*u+(c-a)*w+(a-b-c+d)*u*w};
/* ---------- the Earth: real countries, cities, rivers and a road net; 1 degree of the map is 1 km of the game ---------- */
const O={x:0,z:0},mod=(a,n)=>((a%n)+n)%n;let WD=null;
const loadWorld=()=>{if(WD)return Promise.resolve(WD);const w=window.WORLD;const im=u=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>{const c=document.createElement('canvas');c.width=i.width;c.height=i.height;const g=c.getContext('2d',{willReadFrequently:true});g.drawImage(i,0,0);ok([c,i.width,i.height,g])};i.onerror=no;i.src=u});
 return Promise.all([im(w.map),im(w.bio)]).then(([m,b])=>{const [mc,W2,H2,mg]=m,id=new Uint8Array(W2*H2),ld=new Uint8Array(W2*H2);for(let y=0;y<H2;y+=64){const h=Math.min(64,H2-y),d=mg.getImageData(0,y,W2,h).data;for(let i=0;i<W2*h;i++){id[y*W2+i]=d[i*4];ld[y*W2+i]=d[i*4+1]}}
  const [,bw,bh,bg]=b,bd=bg.getImageData(0,0,bw,bh).data,bio=new Uint8Array(bw*bh*3);for(let i=0;i<bw*bh;i++){bio[i*3]=bd[i*4];bio[i*3+1]=bd[i*4+1];bio[i*3+2]=bd[i*4+2]}
  const city=w.city.map((c,i)=>({i,n:c[0],x:c[1]*10,z:-c[2]*10,c:c[3],cap:c[4],pop:c[5]})),cg=new Map(),put=(M,k,v)=>{const l=M.get(k);l?l.push(v):M.set(k,[v])};
  for(const c of city)put(cg,Math.floor(c.x/1000)*1e4+Math.floor(c.z/1000),c);
  /* roads: curved from the end of one main street to the end of another */
  const E=[],node=new Map(),sg=new Map();const SX=[];const addE=(e)=>{e.i=E.length;E.push(e);let L=0;e.L=[0];for(let i=2;i<e.P.length;i+=2){const x0=e.P[i-2],z0=e.P[i-1],x1=e.P[i],z1=e.P[i+1];L+=Math.hypot(x1-x0,z1-z0);e.L.push(L);const s=[x0,z0,x1,z1,e.i,i/2-1],T0=600;for(let a=Math.floor((Math.min(x0,x1)-20)/T0);a<=Math.floor((Math.max(x0,x1)+20)/T0);a++)for(let b2=Math.floor((Math.min(z0,z1)-20)/T0);b2<=Math.floor((Math.max(z0,z1)+20)/T0);b2++)put(sg,a*1e4+b2,s)}put(node,e.na,[e,1]);put(node,e.nb,[e,-1])};
  for(const c of city)addE({st:1,a:c,b:c,na:c.i*2,nb:c.i*2+1,P:[c.x,c.z-310,c.x,c.z,c.x,c.z+310]});
  for(let i=0;i<w.road.length;i+=2){const a=city[w.road[i]],b2=city[w.road[i+1]],s=b2.z>=a.z?1:-1,A=[a.x,a.z+s*310],B=[b2.x,b2.z-s*310],d=Math.hypot(B[0]-A[0],B[1]-A[1]),k=Math.min(d*.42,900),flip=(B[1]-A[1])*s<260,A1=[A[0],A[1]+s*130],B1=[B[0],B[1]-s*130],P=[A[0],A[1]],n=Math.max(8,Math.round(d/45));
   for(let j=0;j<=n;j++){const t=j/n,u=1-t,q=[A1[0],A1[1],A1[0],A1[1]+s*k,B1[0],B1[1]-s*k,B1[0],B1[1]],f=o=>u*u*u*q[o]+3*u*u*t*q[o+2]+3*u*t*t*q[o+4]+t*t*t*q[o+6],w0=Math.sin(t*Math.PI)**2*Math.min(90,d*.03)*Math.sin(t*d/420+i);const dx=(B[0]-A[0])/d,dz=(B[1]-A[1])/d;P.push(f(0)-dz*w0,f(1)+dx*w0)}
   P.push(B[0],B[1]);addE({a,b:b2,na:a.i*2+(s>0?1:0),nb:b2.i*2+(s>0?0:1),P})}
  const vg=new Map();for(const [nm,rk,o] of w.river){let x=o[0]*10,z=-o[1]*10;const hw=rk<=2?21:rk<=4?16:rk<=6?12:9;for(let i=2;i<o.length;i+=2){const x1=x+o[i]*10,z1=z-o[i+1]*10,s=[x,z,x1,z1,hw,nm],T0=600;for(let a=Math.floor((Math.min(x,x1)-60)/T0);a<=Math.floor((Math.max(x,x1)+60)/T0);a++)for(let b2=Math.floor((Math.min(z,z1)-60)/T0);b2<=Math.floor((Math.max(z,z1)+60)/T0);b2++){if((x1-x)**2+(z1-z)**2>4e6){const cx=(a+.5)*T0,cz=(b2+.5)*T0;if(segD(cx,cz,s)>700)continue}put(vg,a*1e4+b2,s)}x=x1;z=z1}}
  return WD={w,id,ld,W:W2,H:H2,bio,bw,bh,city,cg,E,node,sg,vg,names:w.names,img:mc,vis:new Set(opt.wc||[])}})};
const segD=(x,z,s)=>{const dx=s[2]-s[0],dz=s[3]-s[1],t=clamp(((x-s[0])*dx+(z-s[1])*dz)/(dx*dx+dz*dz||1),0,1);return Math.hypot(x-s[0]-dx*t,z-s[1]-dz*t)};
const cityNear=(X,Z,r)=>{const o=[],n=Math.ceil(r/1000);for(let a=-n;a<=n;a++)for(let b=-n;b<=n;b++){const l=WD.cg.get((Math.floor(X/1000)+a)*1e4+Math.floor(Z/1000)+b);if(l)for(const c of l)if(Math.hypot(c.x-X,c.z-Z)<r)o.push(c)}return o};
/* bilinear reads of the world pictures */
const landAt=(X,Z)=>{const S8=8,u=(X/1000+180)*S8-.5,v=(84+Z/1000)*S8-.5,i=Math.floor(u),j=clamp(Math.floor(v),0,WD.H-2),f=u-i,g=clamp(v-j,0,1),a=mod(i,WD.W),b=mod(i+1,WD.W),d=WD.ld,k=j*WD.W,l=k+WD.W;return ((d[k+a]*(1-f)+d[k+b]*f)*(1-g)+(d[l+a]*(1-f)+d[l+b]*f)*g)/248};
const BO=[0,0,0];const bioAt=(X,Z)=>{const u=(X/1000+180)*2-.5,v=(84+Z/1000)*2-.5,i=Math.floor(u),j=clamp(Math.floor(v),0,WD.bh-2),f=u-i,g=clamp(v-j,0,1),a=mod(i,WD.bw),b=mod(i+1,WD.bw),d=WD.bio,k=j*WD.bw,l=k+WD.bw;for(let c=0;c<3;c++)BO[c]=((d[(k+a)*3+c]*(1-f)+d[(k+b)*3+c]*f)*(1-g)+(d[(l+a)*3+c]*(1-f)+d[(l+b)*3+c]*f)*g)/252;return BO};
const cidAt=(X,Z)=>{const x=X+(vn(X/110,Z/110)-.5)*130,z=Z+(vn(X/110+40,Z/110)-.5)*130,i=mod(Math.floor((x/1000+180)*8),WD.W),j=clamp(Math.floor((84+z/1000)*8),0,WD.H-1);return WD.id[j*WD.W+i]};
/* everything that can touch one 120 m square of land */
const CT=new Map();const ctx=(I,J)=>{const k=I*1e5+J;let c=CT.get(k);if(c)return c;if(CT.size>900){let n=300;for(const q0 of CT.keys()){CT.delete(q0);if(!--n)break}}
 const X=(I+.5)*120,Z=(J+.5)*120,R=[],V=[],seen=new Set();for(let a=Math.floor((X-540)/600);a<=Math.floor((X+540)/600);a++)for(let b=Math.floor((Z-540)/600);b<=Math.floor((Z+540)/600);b++){for(const s of WD.sg.get(a*1e4+b)||[])if(!seen.has(s)){seen.add(s);if(segD(X,Z,s)<540)R.push(s)}for(const s of WD.vg.get(a*1e4+b)||[])if(!seen.has(s)){seen.add(s);if(segD(X,Z,s)<260)V.push(s)}}
 c={R,V,C:cityNear(X,Z,1150)};for(const o of c.C)o.cl??=Math.max(1.3,1.1+vn(o.x/260,o.z/260)*4.5);CT.set(k,c);return c};
const cityD=(X,Z,c)=>Math.max(Math.abs(X-c.x)-136,Z>c.z?Z-c.z-424:c.z-Z-320);
const roadD=(X,Z,R)=>{let m=1e9,e=null;for(const s of R){const d=segD(X,Z,s);if(d<m){m=d;e=s}}roadD.s=e;return m};
const rwid=(Z,c)=>c?mix(8.9,5.6,sm(330,450,Math.abs(Z-c.z))):5.6;
const rivG=(X,Z,V)=>{if(!V.length)return 1e9;const x=X+(vn(X/170,Z/170)-.5)*120+(vn(X/47,Z/47)-.5)*22,z=Z+(vn(X/170+31,Z/170)-.5)*120+(vn(X/47+9,Z/47)-.5)*22,lk=1+2.3*sm(.7,.9,vn(X/330+5,Z/330));let m=1e9;for(const s of V){const d=segD(x,z,s)-s[4]*lk;if(d<m)m=d}return m};
const TG=460,twob=(k,v,a)=>(vn(v/210+k*7.31+a,k*3.17+a)-.5)*250;
const trailG=(X,Z)=>{let m=99;for(let a=-1;a<=1;a++){const k=Math.round(X/TG)+a,l=Math.round(Z/TG)+a;m=Math.min(m,Math.abs(X-k*TG-twob(k,Z,0)),Math.abs(Z-l*TG-twob(l,X,50)))}return 1-sm(2.6,5.2,m)};
/* hills stand on a loose net of points, higher where the real world has mountains */
const HT=430,hillAt=(a,b)=>{const h1=hsh(a*1.7+3,b*2.3),h2=hsh(a*3.1,b*1.3+9),x=(a+.2+.6*hsh(a,b))*HT,z=(b+.2+.6*hsh(b+5,a))*HT,B=bioAt(x,z),r=170+150*h1,k=.3+.9*B[1]+(B[0]>.5?-.12:0);return {x,z,r,h:h2<.2?0:(.3+.7*h2)*.23*r*k,k:a+','+b}};
const HC=new Map();const hills=(a,b)=>{const k=a*1e5+b;let h=HC.get(k);if(!h){if(HC.size>4000)HC.clear();HC.set(k,h=hillAt(a,b))}return h};
const lowG=(X,Z)=>1.1+vn(X/260,Z/260)*4.5;
const relief=(X,Z,mk,mM,B)=>{let top=0,sum=0;const a=Math.floor(X/HT),b=Math.floor(Z/HT);if(mk>0)for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){const h=hills(a+i,b+j);if(!h.h)continue;const dx=X-h.x,dz=Z-h.z,d0=dx*dx+dz*dz;if(d0>h.r*h.r*1.6)continue;const an=Math.atan2(dx,dz),d=Math.sqrt(d0)*(1+(vn(Math.cos(an)*2.2+h.x*.13,Math.sin(an)*2.2+h.z*.13)-.5)*.36);if(d<h.r){const v=h.h*.5*(1+Math.cos(Math.PI*d/h.r));sum+=v;top=Math.max(top,v)}}
 let y=(top+(sum-top)*.2)*mk;if(B[1]>.12&&mM>0){const n=vn(X/620+3,Z/620),n2=vn(X/240,Z/240+7);y+=mM*B[1]*(sm(.25,.95,n)*150+n2*26)}
 if(B[0]>.3&&mk>0)y+=mk*sm(.3,.8,B[0])*((1-Math.abs(2*vn(X/84+Z/300,Z/150)-1))*6.5+(1-Math.abs(2*vn(X/31+Z/90,Z/60)-1))*1.6);return y};
const shp=(X,Z,c)=>{let dc=1e9,C0=null;for(const o of c.C){const d=cityD(X,Z,o);if(d<dc){dc=d;C0=o}}if(dc<=0)return C0.cl;const rd=c.R.length?roadD(X,Z,c.R):1e9,B=bioAt(X,Z),d1=B[0],lf=landAt(X,Z)+(vn(X/90,Z/90)-.5)*.14,lo=lowG(X,Z),mk=Math.min(sm(15,150,rd),sm(12,240,dc));
 let y=lo+relief(X,Z,mk,Math.min(sm(22,430,rd),sm(30,560,dc)),B)+((vn(X/38,Z/38)-.5)*1.6+(vn(X/13,Z/13)-.5)*.4)*sm(9,24,rd)*sm(2,30,dc)+(vn(X/60+7,Z/60+2)-.5)*5*mk*(1-d1);
 y=Math.max(y,.35);if(lf<.66)y=mix(-6.5,Math.min(y,mix(.5,y,sm(.52,.66,lf))),sm(.36,.54,lf));
 const rv=rivG(X,Z,c.V);if(rv<62&&y>-2){y=Math.min(y,mix(.25+vn(X/9,Z/9)*.5,y,sm(10,62,rv)));if(rv<13){const ford=rv>-14&&rd>40?trailG(X,Z):0,bed=mix(-1.75,-2.7,sm(-8,-34,rv))+(vn(X/7,Z/7)-.5)*.35;y=mix(mix(bed,-.82,ford),y,sm(4.5+vn(X/16,Z/16)*3,12.5,rv))}}
 if(rd<40){const w=rwid(Z,C0&&dc<200?C0:null),rl=mix(C0?C0.cl:lo,Math.max(lo,1.1),sm(0,150,dc));y=mix(rl,y,sm(w+1.4,w+(y<rl?8:15),rd))}
 return dc<70?mix(C0.cl,y,sm(0,70,dc)):y};
const worldY=(X,Z)=>shp(X,Z,ctx(Math.floor(X/120),Math.floor(Z/120)));

/* ---------- the land round the car: 10 x 10 squares that are made anew in front as they fall behind ---------- */
const CN=10,CW=120,GN=300,NT=150;let slots=[],PAV=null,TRK=null,spD=null,splat=null,bioT=null,bioD=null,hTx=null,mmP=null,gmat=null;const SM=()=>q?60:40;
const slotOf=(I,J)=>slots[mod(J,CN)*CN+mod(I,CN)];
const height=(x,z)=>{const X=x+O.x,Z=z+O.z,gx=X/CEL,gz=Z/CEL,i=Math.floor(gx),j=Math.floor(gz),sl=slots.length&&slotOf(Math.floor(i/30),Math.floor(j/30));if(!sl)return 0;if(!sl.ok||sl.I!==Math.floor(i/30)||sl.J!==Math.floor(j/30))return worldY(X,Z);const fx=gx-i,fz=gz-j,a0=mod(i,GN),b0=mod(j,GN),a1=(a0+1)%GN,b1=(b0+1)%GN,a=H[b0*GN+a0],b=H[b0*GN+a1],c=H[b1*GN+a0],d=H[b1*GN+a1];return fx+fz<=1?a+(b-a)*fx+(c-a)*fz:d+(c-d)*(1-fx)+(b-d)*(1-fz)};
const slopeAt=(x,z)=>Math.hypot(height(x+3,z)-height(x-3,z),height(x,z+3)-height(x,z-3))/6;
const spI=(x,z)=>{const n=SM()*CN;return mod(Math.floor((z+O.z)/1200*n),n)*n+mod(Math.floor((x+O.x)/1200*n),n)};
const trailAt=(x,z)=>TRK[spI(x,z)]/255,pavedAt=(x,z)=>PAV[spI(x,z)]>0;
const densG=(X,Z)=>sm(.16,.5,vn(X/62+3,Z/62+8));
let pendT=0,picOK=false,shoot=null;const loadT=(u,srgb,rep=true)=>{pendT++;const d=()=>{pendT--},t=new T.TextureLoader().load(u,d,undefined,d);if(srgb)t.colorSpace=T.SRGBColorSpace;if(rep)t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=q?8:2;return t};
const U={jt:{value:0},rutT:{value:null},rutC:{value:new T.Vector2()},hT:{value:null},spl:{value:null},bT:{value:null},oo:{value:new T.Vector2()},eye:{value:new T.Vector3()},carP:{value:new T.Vector4()},sunV:{value:new T.Vector3()},carB:{value:new T.Vector4()},lit:{value:1}};
const RW=64;

/* ---------- ground ---------- */
let WT=null;const waveT=()=>{if(WT)return WT;const c=256,nm=cv(c,c,g=>{const im=g.createImageData(c,c),r=R2(7),W=Array.from({length:26},()=>{const a=r()*6.283,k=2+Math.floor(r()*13);return [Math.round(Math.cos(a)*k),Math.round(Math.sin(a)*k),r()*6.283,1/Math.pow(k,.75)]});for(let y=0;y<c;y++)for(let x=0;x<c;x++){let dx=0,dy=0;for(const [a,b,p,w] of W){const t=(a*x+b*y)/c*6.283+p,s=Math.cos(t)*w;dx+=a*s;dy+=b*s}const o=(y*c+x)*4;im.data[o]=128+clamp(dx*9,-127,127);im.data[o+1]=128+clamp(dy*9,-127,127);im.data[o+2]=255;im.data[o+3]=255}g.putImageData(im,0,0)});return WT=tex(nm,1,1,false)};
/* fallen leaves, drawn so that the picture repeats without a seam */
const litterTex=()=>{const n=q?1024:512,t=tex(cv(n,n,g=>{const r=R2(23);g.fillStyle='#4a3b29';g.fillRect(0,0,n,n);for(let i=0;i<5000;i++){g.fillStyle=`rgba(${r()<.5?'24,18,11':'104,84,58'},.25)`;const w=n*(.002+r()*.006);g.fillRect(r()*n,r()*n,w,w)}
 const C=[[112,82,46],[134,101,58],[88,62,36],[150,122,72],[70,52,33],[96,92,50],[120,72,40],[160,138,92]];for(let i=0;i<1900;i++){const x=r()*n,y=r()*n,a=r()*6.283,l=n*(.016+r()*.026),w=l*(.3+r()*.26),c=C[r()*C.length|0],k=(.42+.62*i/1900)*(.8+r()*.4),bend2=(r()-.5)*w;for(const ox of [-n,0,n])for(const oy of [-n,0,n]){if(x+ox<-l*2||x+ox>n+l*2||y+oy<-l*2||y+oy>n+l*2)continue;g.save();g.translate(x+ox,y+oy);g.rotate(a);const p=()=>{g.beginPath();g.moveTo(-l,0);g.quadraticCurveTo(-l*.1,-w+bend2,l,0);g.quadraticCurveTo(-l*.1,w+bend2,-l,0);g.closePath()};g.fillStyle='rgba(8,5,2,.42)';g.translate(l*.07,l*.09);p();g.fill();g.translate(-l*.07,-l*.09);const gd=g.createLinearGradient(0,-w,0,w);gd.addColorStop(0,`rgb(${c.map(v=>v*k*1.15|0)})`);gd.addColorStop(.5,`rgb(${c.map(v=>v*k*.8|0)})`);gd.addColorStop(1,`rgb(${c.map(v=>v*k|0)})`);g.fillStyle=gd;p();g.fill();g.strokeStyle=`rgba(${c.map(v=>v*k*.5|0)},.8)`;g.lineWidth=n/900;g.beginPath();g.moveTo(-l*1.15,0);g.quadraticCurveTo(0,bend2*.5,l*.9,0);g.stroke();g.restore()}}}));t.anisotropy=q?8:2;return t};
const upT=(t,data,n,i,j)=>{const s=new T.DataTexture(data,n,n,T.RGBAFormat);R.copyTextureToTexture(new T.Vector2(i*n,j*n),s,t)};
let farM=null,farG=null,FAR_OK=new Float32Array(100),roadM=null,IDX=null;
const ground=()=>{H=new Float32Array(GN*GN);const n=SM()*CN;spD=new Uint8Array(n*n*4);PAV=new Uint8Array(n*n);TRK=new Uint8Array(n*n);bioD=new Uint8Array(100*100*4);slots=Array.from({length:CN*CN},(_,k)=>({k,I:null,J:null,ok:false,T:[],cl:null,mesh:null,ex:null,hs:[]}));
 const dt=(d,w,fm,ty,fl)=>{const t=new T.DataTexture(d,w,w,fm,ty);t.minFilter=t.magFilter=fl;t.wrapS=t.wrapT=T.RepeatWrapping;t.needsUpdate=true;return t};
 hTx=U.hT.value=dt(H,GN,T.RedFormat,T.FloatType,T.NearestFilter);splat=U.spl.value=dt(spD,n,T.RGBAFormat,T.UnsignedByteType,T.LinearFilter);bioT=U.bT.value=dt(bioD,100,T.RGBAFormat,T.UnsignedByteType,T.LinearFilter);
 mmP=cv(200,200,()=>{});
 const gm=gmat=new T.MeshStandardMaterial({color:0xffffff,roughness:1,envMapIntensity:.3}),gr=loadT(K.gr,true),di=loadT(K.di,true),dn=loadT(K.dn,false),ro=window.PHT?.rock?loadT(PHT.rock,true):di;
 gm.onBeforeCompile=sh=>{for(const k of ['rutT','rutC','spl','jt','bT'])sh.uniforms[k]=U[k];Object.assign(sh.uniforms,{tG:{value:gr},tD:{value:di},tN:{value:dn},tR:{value:ro},tW:{value:waveT()},tL:{value:litterTex()}});
  sh.vertexShader='varying vec3 vW;varying vec3 vNw;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvW=(modelMatrix*vec4(position,1.)).xyz;vNw=normal;');
  sh.fragmentShader=`varying vec3 vW;varying vec3 vNw;uniform sampler2D rutT,spl,tG,tD,tN,tR,tL,tW;uniform sampler2D bT;uniform vec2 rutC;uniform float jt;
vec4 gR=vec4(0.);
float rh(vec2 p){vec4 r=texture2D(rutT,p/${RW}.);return r.b*.55-r.r;}
`+sh.fragmentShader.replace('#include <map_fragment>',`
vec4 sp=texture2D(spl,vW.xz/1200.);float far=smoothstep(18.,90.,-vViewPosition.z*-1.);
vec2 p1=vW.xz*.31,p2=vW.zx*.083+.37;
vec3 g1=vec3(1.06,.98,.9)*mix(texture2D(tG,p1).rgb,texture2D(tG,p2).rgb,.35+.4*far)*vec3(1.35,1.42,1.05);
vec3 d1=mix(texture2D(tD,p1*1.15).rgb,texture2D(tD,p2).rgb,.3+.4*far);
vec3 r1=mix(texture2D(tR,vW.xz*.16+vW.y*.11).rgb,texture2D(tR,vW.zy*.05).rgb,.35);
float mac=texture2D(tD,vW.xz*.011).g*1.2+texture2D(tG,vW.zx*.0043).g*1.4;
float e=dot(d1,vec3(.6))-.16;
float gw=smoothstep(.28,.62,sp.r+e*.9),tw=smoothstep(.3,.62,sp.g+e*.5);
{float dl=dot(d1,vec3(.35,.5,.15));d1=mix(d1,dl*vec3(1.22,1.,.74),.72)*1.12;}
vec4 bio=texture2D(bT,vW.xz/1200.);vec3 tn=bio.rgb*3.1875;d1*=tn;r1*=mix(vec3(1.),tn,.35);g1*=mix(vec3(1.),vec3(2.3,1.55,.8),bio.a);
vec3 lt=mix(texture2D(tL,vW.xz*.42).rgb,texture2D(tL,vW.zx*.137+.3).rgb,.25+.45*far);vec3 lit=mix(d1*vec3(1.,1.02,.8),lt*vec3(1.05,1.,.92),smoothstep(.12,.5,sp.a+mac*.45-.18));
vec3 c=mix(lit,g1,gw);c=mix(c,d1*vec3(2.0,1.78,1.5),tw);c=mix(c,r1*.8,smoothstep(.3,.7,sp.b+e*.6));
c*=mix(.82,1.18,clamp(mac,0.,1.))*(1.-.2*sp.a*(1.-tw*.5));
float wet=1.-smoothstep(-.42,.12,vW.y),und=1.-smoothstep(-1.1,-.5,vW.y);c=mix(c,d1*vec3(2.5,2.25,1.75),und*.8);c*=mix(1.,.62,wet);
{vec2 q1=vW.xz*.16+jt*vec2(.013,.009),q2=vW.zx*.19-jt*vec2(.011,.015);float ca=1.-abs(texture2D(tW,q1).x+texture2D(tW,q2).y-1.)*3.2;c*=1.+und*(pow(max(ca,0.),5.)*1.5-.12);}
vec2 rd=abs(vW.xz-rutC);float ri=1.-smoothstep(24.,30.,max(rd.x,rd.y));
gR=texture2D(rutT,vW.xz/${RW}.)*ri;
c=mix(c,d1*vec3(1.25,.95,.72),clamp(gR.g*.75,0.,1.));
c=mix(c,d1*vec3(1.9,1.45,1.05),clamp(gR.b*1.1,0.,1.));
c=mix(c,d1*vec3(.62,.47,.36),clamp(gR.r*1.15,0.,1.));
diffuseColor.rgb*=c;`).replace('#include <normal_fragment_maps>',`
{float nf=1.-smoothstep(12.,70.,length(vViewPosition));vec3 t1=texture2D(tN,vW.xz*.42).xyz*2.-1.,t2=texture2D(tN,vW.zx*.09).xyz*2.-1.;
vec2 dh=-(t1.xy*nf*.85+t2.yx*.35);
if(ri>.01){float te=${RW}./${q?1024:512}.;float hx=rh(vW.xz+vec2(te,0.))-rh(vW.xz-vec2(te,0.)),hz=rh(vW.xz+vec2(0.,te))-rh(vW.xz-vec2(0.,te));dh+=vec2(hx,hz)*.13/(2.*te)*ri*1.15;}
normal=normalize(normal+mat3(viewMatrix)*vec3(-dh.x,0.,-dh.y));}`).replace('#include <roughnessmap_fragment>','float roughnessFactor=roughness*mix(1.,.45,(1.-smoothstep(-.42,.1,vW.y)));roughnessFactor=mix(roughnessFactor,.72,clamp(gR.r,0.,1.));')};

 {const w=31,I=[];for(let j=0;j<30;j++)for(let i=0;i<30;i++){const a=j*w+i,b=a+1,c=a+w,d=c+1;I.push(a,c,b,b,c,d)}IDX=new T.BufferAttribute(new Uint16Array(I),1)}
 for(const s of slots){const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(new Float32Array(961*3),3));g.setAttribute('normal',new T.BufferAttribute(new Float32Array(961*3),3));g.setIndex(IDX);g.boundingSphere=new T.Sphere(new T.Vector3(60,0,60),260);s.mesh=new T.Mesh(g,gm);s.mesh.receiveShadow=true;s.mesh.visible=false;S.add(s.mesh)}
 roadM=new T.MeshStandardMaterial({map:roadTex(),roughness:.88,envMapIntensity:.35,polygonOffset:true,polygonOffsetFactor:-1,polygonOffsetUnits:-2});
 /* the distance: a coarse picture of the land beyond the detailed squares */
 {const n=FN*2+1,g=new T.PlaneGeometry(1,1,FN*2,FN*2);g.setAttribute('position',new T.BufferAttribute(new Float32Array(n*n*3),3));g.setAttribute('color',new T.BufferAttribute(new Float32Array(n*n*3),3));farG=g;const m=new T.MeshLambertMaterial({vertexColors:true});m.onBeforeCompile=sh=>{sh.uniforms.ok={value:FAR_OK};sh.uniforms.oo=U.oo;sh.vertexShader='varying vec3 vW;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvW=(modelMatrix*vec4(position,1.)).xyz;');sh.fragmentShader='varying vec3 vW;uniform float ok[100];uniform vec2 oo;\n'+sh.fragmentShader.replace('#include <map_fragment>','vec2 cc=floor(vW.xz/120.);vec2 dd=cc-oo;if(dd.x>=-5.&&dd.x<5.&&dd.y>=-5.&&dd.y<5.){ivec2 ii=ivec2(mod(cc,10.));if(ok[ii.y*10+ii.x]>.5)discard;}')};farM=new T.Mesh(g,m);farM.frustumCulled=false;S.add(farM)}};
const roadTex=()=>{const t=tex(cv(256,512,(g,w,h)=>{g.fillStyle='#3d3e40';g.fillRect(0,0,w,h);const r=R2(61);for(let i=0;i<15000;i++){const v=38+r()*62|0;g.fillStyle=`rgba(${v},${v},${v+2},.5)`;g.fillRect(r()*w,r()*h,1+r()*1.6,1+r()*1.6)}g.globalAlpha=.16;for(const x of [.2,.36,.64,.8]){const l=g.createLinearGradient(x*w-16,0,x*w+16,0);l.addColorStop(0,'#0000');l.addColorStop(.5,'#000');l.addColorStop(1,'#0000');g.fillStyle=l;g.fillRect(x*w-16,0,32,h)}g.globalAlpha=1;g.strokeStyle='rgba(16,16,17,.6)';for(let i=0;i<7;i++){g.lineWidth=1;g.beginPath();let x=r()*w,y=r()*h;g.moveTo(x,y);for(let k=0;k<7;k++){x+=r()*30-15;y+=r()*34;g.lineTo(x,y)}g.stroke()}g.fillStyle='rgba(226,226,218,.88)';g.fillRect(w*.045,0,6,h);g.fillRect(w*.955-6,0,6,h);g.fillRect(w/2-3,0,6,h*.5)}));t.anisotropy=8;return t};
const FN=24,FS=110;let farC=null,farJob=null;
const farStep=(X,Z,all)=>{const ci=Math.round(X/FS/2)*2,cj=Math.round(Z/FS/2)*2;if(!farJob&&(!farC||farC[0]!==ci||farC[1]!==cj))farJob={ci,cj,r:0,P:new Float32Array(farG.attributes.position.array.length),C:new Float32Array(farG.attributes.color.array.length)};if(!farJob)return;const n=FN*2+1,J=farJob;let left=all?n:2;
 while(left--&&J.r<n){const j=J.r++;for(let i=0;i<n;i++){const X1=(J.ci+i-FN)*FS,Z1=(J.cj+j-FN)*FS,k=(j*n+i)*3,B=bioAt(X1,Z1),d=B[0],tr=B[2],lf=landAt(X1,Z1);let y=lowG(X1,Z1)+relief(X1,Z1,1,1,B);if(lf<.6)y=mix(-6,y,sm(.4,.6,lf));const f=tr>.45&&y>.5?sm(.3,.6,densG(X1,Z1)*.6+tr*.4):0;J.P[k]=X1;J.P[k+1]=y+f*6-1.5;J.P[k+2]=Z1;const v=.8+vn(X1/90,Z1/90)*.4;J.C[k]=mix(mix(.115,.36,d),.035,f)*v;J.C[k+1]=mix(mix(.135,.27,d),.062,f)*v;J.C[k+2]=mix(mix(.052,.155,d),.024,f)*v}}
 if(J.r>=n){farC=[J.ci,J.cj];const p=farG.attributes.position,X0=J.ci*FS,Z0=J.cj*FS;for(let i=0;i<p.count;i++){p.array[i*3]=J.P[i*3]-X0;p.array[i*3+1]=J.P[i*3+1];p.array[i*3+2]=J.P[i*3+2]-Z0}p.needsUpdate=true;farG.attributes.color.array.set(J.C);farG.attributes.color.needsUpdate=true;farG.computeVertexNormals();farM.position.set(X0-O.x,0,Z0-O.z);farJob=null}};
const nm=new T.Vector3();
/* one square: ground, what grows on it, its roads, houses and signs. Works in small steps so that no frame waits for it */
function* make(s,I,J){s.ok=false;FAR_OK[s.k]=0;s.mesh.visible=false;wipe(s);s.I=I;s.J=J;const c=ctx(I,J),X0=I*CW,Z0=J*CW,W=33,h=new Float32Array(W*W);
 for(let j=0;j<W;j++){for(let i=0;i<W;i++)h[j*W+i]=shp(X0+(i-1)*CEL,Z0+(j-1)*CEL,c);if(j%3===2)yield}
 const p=s.mesh.geometry.attributes.position,nn=s.mesh.geometry.attributes.normal,gi=mod(I*30,GN),gj=mod(J*30,GN);for(let j=0;j<31;j++)for(let i=0;i<31;i++){const o=(j+1)*W+i+1,k=j*31+i;H[((gj+j)%GN)*GN+(gi+i)%GN]=h[o];const sunk=c.C.length&&c.C.some(q0=>{const x=X0+i*CEL,z=Z0+j*CEL;return Math.abs(x-q0.x)<132&&z>q0.z-300&&z<q0.z+300})?.16:0;p.setXYZ(k,i*CEL,h[o]-sunk,j*CEL);nm.set(h[o-1]-h[o+1],2*CEL,h[o-W]-h[o+W]).normalize();nn.setXYZ(k,nm.x,nm.y,nm.z)}p.needsUpdate=nn.needsUpdate=true;yield;
 const hl=(x,z)=>{const gx=clamp((x-X0)/CEL+1,0,W-1.001),gz=clamp((z-Z0)/CEL+1,0,W-1.001),i=gx|0,j=gz|0,f=gx-i,g=gz-j,a=h[j*W+i],b=h[j*W+i+1],d=h[(j+1)*W+i],e=h[(j+1)*W+i+1];return f+g<=1?a+(b-a)*f+(d-a)*g:e+(d-e)*(1-f)+(b-e)*(1-g)};
 const lat=-(Z0+60)/1000,near=c.R.filter(r=>segD(X0+60,Z0+60,r)<115),cy=c.C.find(o=>cityD(X0+60,Z0+60,o)<100)||null,n=SM(),st=CW/n,sub=new Uint8Array(n*n*4),sI=mod(I,CN),sJ=mod(J,CN),NN=n*CN;
 /* the lines of the dirt tracks, worked out once for each row and column */
 const tz=[],tx=[],ka=Math.round((X0+60)/TG),la=Math.round((Z0+60)/TG);for(let i=0;i<n;i++){const z=Z0+(i+.5)*st,x=X0+(i+.5)*st;tz.push([-1,0,1].map(a=>(ka+a)*TG+twob(ka+a,z,0)));tx.push([-1,0,1].map(a=>(la+a)*TG+twob(la+a,x,50)))}
 const bs=new Uint8Array(400),red=lat<-10&&X0>110000||lat<8&&lat>-25&&X0>8000&&X0<45000;for(let j=0;j<10;j++)for(let i=0;i<10;i++){const B=bioAt(X0+(i+.5)*12,Z0+(j+.5)*12),d=sm(.15,.75,B[0]),m=B[1]*.5,o=(j*10+i)*4,tn=red?[2.5,1.3,.78]:[2.75,2.2,1.42],b0=red?[1.5,1,.75]:[1,1,1];for(let a=0;a<3;a++)bs[o+a]=clamp(mix(mix(b0[a],[1.35,1.3,1.22][a],m),tn[a],d)*80,0,255);bs[o+3]=255*clamp(Math.max(d*1.1,sm(.5,.15,B[2])*.75,Math.abs(lat)>60?.3:0),0,1)}yield;
 const T2=[bioAt(X0+60,Z0+60)[0],BO[1],BO[2]],des=T2[0],mt=T2[1],tr=T2[2];
 for(let j=0;j<n;j++){for(let i=0;i<n;i++){const x=X0+(i+.5)*st,z=Z0+(j+.5)*st,y=hl(x,z),k=(j*n+i)*4;let t=0;for(let a=0;a<3;a++)t=Math.max(t,1-sm(2.6,5.2,Math.min(Math.abs(x-tz[j][a]),Math.abs(z-tx[i][a]))));let pv=0,e=0,rd=1e9;if(near.length){rd=roadD(x,z,near);const w=rwid(z,cy);pv=rd<w?1:0;e=1-sm(w+.8,w+3.6,rd)}const dc=cy?cityD(x,z,cy):99;if(dc<1)t=1;t=Math.max(t*(dc<8?0:1),e,dc<1?.9:0);
   const m=vn(x/8,z/8),sl=Math.hypot(hl(x+3,z)-hl(x-3,z),hl(x,z+3)-hl(x,z-3))/6,dn=densG(x,z)*tr*(rd>12?1:.2)*(dc>5?1:0),rock=sm(.5,.72,sl+(m-.5)*.18)*.9,wet=1-sm(-.3,.55,y),soil=sm(.42,.72,vn(x/27+9,z/27+4)*.6+m*.35+dn*.2);
   sub[k]=255*clamp((1-soil*.62)*(1-t)*(1-rock)*(1-wet)*(1-sm(.25,.7,des)),0,1);sub[k+1]=255*clamp(t*(.75+m*.4),0,1);sub[k+2]=255*rock*(1-des*.6);sub[k+3]=255*dn;if(pv||rd<rwid(z,cy)+1.2){sub[k]=0;sub[k+1]=255}const o=(sJ*n+j)*NN+sI*n+i;TRK[o]=255*t;PAV[o]=pv||dc<1?1:0}if(j%4===3)yield}
 for(let j=0;j<n;j++)spD.set(sub.subarray(j*n*4,(j+1)*n*4),((sJ*n+j)*NN+sI*n)*4);for(let j=0;j<10;j++)bioD.set(bs.subarray(j*40,(j+1)*40),((sJ*10+j)*100+sI*10)*4);
 if(gpu){upT(splat,sub,n,sI,sJ);upT(bioT,bs,10,sI,sJ)}else splat.needsUpdate=bioT.needsUpdate=true;hTx.needsUpdate=true;yield;
 {const g=mmP.getContext('2d'),im=g.createImageData(20,20);for(let j=0;j<20;j++)for(let i=0;i<20;i++){const x=X0+i*6+3,z=Z0+j*6+3,y=hl(x,z),l=.9+clamp((hl(x-5,z-5)-hl(x+5,z+5))*.07,-.3,.35),q0=((j*n/20|0)*n+(i*n/20|0))*4,w=y<WL,dk=sub[q0+3]/255;let a=w?[86,150,182]:[mix(118,214,des)-dk*52,mix(142,192,des)-dk*42,mix(82,142,des)-dk*30];if(!w&&TRK[spI(x-O.x,z-O.z)]>120)a=[204,176,132];for(let e=0;e<3;e++)im.data[(j*20+i)*4+e]=a[e]*(w?1:l);im.data[(j*20+i)*4+3]=255}g.putImageData(im,sI*20,sJ*20)}
 /* trees */
 s.T=[];s.cl=Array.from({length:64},()=>[]);const r=R2(((I*7919+J*104729)%2147483000+2147483000)%2147483000+1),step=q?10:12,pine=Math.abs(lat)>50||mt>.45&&Math.abs(lat)>20&&lat<90,trop=Math.abs(lat)<27,ia=impG.attributes.ia,ib=impG.attributes.ib;let cnt=0;const L9=s.k*NT;
 const put=o=>{s.cl[clamp((o.z-Z0)/CS|0,0,7)*8+clamp((o.x-X0)/CS|0,0,7)].push(o)};s.put=put;
 const add=(x,z,k,sc,rot,c)=>{if(cnt>=NT)return;const o={i:L9+cnt,x,y:hl(x,z)-.12,z,k,s:sc,rot,c,r:KD[k].r*sc,up:true};o.g=[c*(.95+hsh(cnt,I)*.16),c,c*(.86+hsh(J,cnt)*.2)];cnt++;s.T.push(o);put(o);ia.setXYZW(o.i,x-O.x,o.y,z-O.z,sc);ib.setXYZ(o.i,k,c,rot>3.14?1:-1)};
 const free=(x,z)=>{const y=hl(x,z);if(y<.02)return -9;let t=0;const j=clamp((z-Z0)/st|0,0,n-1),i=clamp((x-X0)/st|0,0,n-1);if(sub[(j*n+i)*4+1]>30||PAV[(sJ*n+j)*NN+sI*n+i])return -9;if(near.length&&roadD(x,z,near)<13)return -9;if(cy&&cityD(x,z,cy)<6)return -9;return y};
 for(let gz=step/2;gz<CW;gz+=step){for(let gx=step/2;gx<CW;gx+=step){const x=X0+gx+(r()-.5)*step*.86,z=Z0+gz+(r()-.5)*step*.86,a=r(),b=r(),e=r(),k0=r(),y=free(x,z);if(y<-5)continue;const wl=y<2.2;let pr=(.16+densG(x,z)*.9)*sm(.12,.62,tr)+.05*tr;if(tr<.42)pr=pr*.45+.018;if(des>.5)pr=wl&&trop?.12:.006;if(a>pr)continue;const sl=Math.hypot(hl(x+3,z)-hl(x-3,z),hl(x,z+3)-hl(x,z-3))/6;if(sl>.66)continue;
   let k;if(des>.5)k=7;else if(pine)k=k0<.8?5:k0<.9?4:6;else if(trop)k=k0<.17?0:k0<.4?1:k0<.55?2:k0<.7?3:k0<.86?4:6;else k=k0<.14?0:k0<.36?1:k0<.6?2:k0<.84?3:mt>.3?5:6;if(trop&&wl&&b<.4)k=7;add(x,z,k,(k===7?1:.78)+e*.44,b*6.283,.8+k0*.34)}yield}
 for(let i=0;i<(q?12:5)*sm(.1,.5,tr);i++){const x=X0+r()*CW,z=Z0+r()*CW,a=r(),b=r(),y=free(x,z);if(y<-5)continue;add(x,z,trop&&b<.25?7:6,.55+a*.5,b*6.283,.85+a*.3)}
 for(let i=cnt;i<NT;i++)ia.setW(L9+i,0);ia.addUpdateRange(L9*4,NT*4);ib.addUpdateRange(L9*3,NT*3);ia.needsUpdate=ib.needsUpdate=true;
 /* boulders */
 {const nR=NR;for(let i=0;i<nR;i++){const x=X0+r()*CW,z=Z0+r()*CW,a=r(),rr=[r()*.5,r()*6,r()*.5],y=hl(x,z);let z0=0;const rv=c.V.length?rivG(x,z,c.V):99;z0=rv<16?.18+a*a*.7:.2+a*a*a*(1.1+mt);const bad=sub[(clamp((z-Z0)/st|0,0,n-1)*n+clamp((x-X0)/st|0,0,n-1))*4+1]>25||near.length&&roadD(x,z,near)<12||cy&&cityD(x,z,cy)<4||rv>16&&r()>.35+mt*.5,k=s.k*nR+i,o={x,y:y+z0*.05,z,s:bad?0:z0,rx:rr[0],ry:rr[1],rz:rr[2]};rockI.setMatrixAt(k,M4.compose(P3.set(x-O.x,o.y,z-O.z),QT.setFromEuler(EU.set(...rr)),S3.setScalar(o.s)));RK[k]=o;if(o.s>.62)put({x,z,y,r:o.s*.72,up:false,rock:true,a:o,n:k})}rockI.instanceMatrix.needsUpdate=true}yield;
 yield* build2(s,c,near,cy,hl,r,X0,Z0,des,lat);
 s.mesh.position.set(X0-O.x,0,Z0-O.z);s.mesh.visible=true;s.ok=true;FAR_OK[s.k]=1;lastN=[1e9,1e9]}
let gpu=false,jobs=[];
const stream=(ms,rad=5)=>{const cI=Math.floor((me.x+O.x)/CW+.5),cJ=Math.floor((me.z+O.z)/CW+.5);U.oo.value.set(cI-O.x/CW,cJ-O.z/CW);const t0=performance.now();
 for(;;){if(jobs.length){const j=jobs[0];if(j.I<cI-5||j.I>=cI+5||j.J<cJ-5||j.J>=cJ+5){j.s.I=null;jobs.length=0;continue}if(j.g.next().done)jobs.length=0}else{let b=1e9,w=null;for(let a=-rad;a<rad;a++)for(let e=-rad;e<rad;e++){const I=cI+a,J=cJ+e,s=slotOf(I,J);if(s.I===I&&s.J===J&&s.ok)continue;const d=Math.hypot((I+.5)*CW-me.x-O.x,(J+.5)*CW-me.z-O.z);if(d<b){b=d;w=[s,I,J]}}if(!w)return true;jobs[0]={s:w[0],I:w[1],J:w[2],g:make(...w)};if(b<150)ms=Math.max(ms,14)}
  if(performance.now()-t0>ms)return false}};
const getCell=(gi,gj)=>{const I=Math.floor(gi/8),J=Math.floor(gj/8),s=slotOf(I,J);return s&&s.cl&&s.I===I&&s.J===J?s.cl[mod(gj,8)*8+mod(gi,8)]:null};
const wipe=s=>{if(s.ex){S.remove(s.ex);s.ex.traverse(o=>{if(o.userData.own){o.geometry.dispose();if(o.userData.own>1){o.material.map?.dispose();o.material.dispose()}}});s.ex=null}if(s.hs.length){s.hs=[];hsDirty=true}s.T=[]};
/* ---------- made by people: roads, bridges, villages, signs, border gates, schools ---------- */
let hsDirty=false,HS=null;const HD=[['flat',0],['twostorey',0],['verandah',0],['cottage',0],['chalet',0]];
const board=(l,w,h,bg='#0c6b45')=>{const t=tex(cv(512,Math.round(512*h/w),(g,W2,H2)=>{g.fillStyle=bg;g.fillRect(0,0,W2,H2);g.strokeStyle='#fff';g.lineWidth=7;g.strokeRect(9,9,W2-18,H2-18);g.fillStyle='#fff';g.textAlign='center';g.textBaseline='middle';const n=l.length;l.forEach((s,i)=>{let f=(i?.62:.8)*H2/n*.82;g.font=`${i?600:800} ${f}px Saira,"Noto Sans Bengali","Noto Sans Devanagari",sans-serif`;const m=g.measureText(s).width;if(m>W2-46){f*=(W2-46)/m;g.font=`${i?600:800} ${f}px Saira,sans-serif`}g.fillText(s,W2/2,H2*(i+.5)/n+4)})}));const m=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshStandardMaterial({map:t,roughness:.6,emissive:0xffffff,emissiveMap:t,emissiveIntensity:opt.night?.55:.12}));m.userData.own=2;return m};
function* build2(s,c,near,cy,hl,r,X0,Z0,des,lat){const g=new T.Group(),inC=(x,z)=>x>=X0&&x<X0+CW&&z>=Z0&&z<Z0+CW,P=[],Uv=[],Ix=[],par=[],ox=X0,oz=Z0,box2=(w,h,d,col,x,y,z,ry=0)=>par.push([box(w,h,d),col,x-ox,y,z-oz,0,ry,0]);
 const hit=(x,z,w,l,ry)=>{const o={bx:1,x,z,w:w/2,l:l/2,s:Math.sin(ry),c:Math.cos(ry),r:0,up:false,rock:true},R3=Math.max(w,l)/2;for(let a=-R3;a<=R3+7;a+=7.4)for(let b=-R3;b<=R3+7;b+=7.4){const px=x+Math.min(a,R3),pz=z+Math.min(b,R3);if(inC(px,pz)){const q2=s.cl[clamp((pz-Z0)/CS|0,0,7)*8+clamp((px-X0)/CS|0,0,7)];if(!q2.includes(o))q2.push(o)}}};
 for(const q0 of near){const e=WD.E[q0[4]],i=q0[5],mx=(q0[0]+q0[2])/2,mz=(q0[1]+q0[3])/2;if(!inC(mx,mz))continue;const Q=e.P,nP=Q.length/2,T3=k=>{const a=Math.max(0,k-1),b=Math.min(nP-1,k+1),dx=Q[b*2]-Q[a*2],dz=Q[b*2+1]-Q[a*2+1],l=Math.hypot(dx,dz)||1;return [dx/l,dz/l]},t0=T3(i),t1=T3(i+1),len=e.L[i+1]-e.L[i],m=Math.max(1,Math.round(len/5)),dx=(q0[2]-q0[0])/len,dz=(q0[3]-q0[1])/len;
   const wy=(x,z)=>x>=X0-3&&x<X0+123&&z>=Z0-3&&z<Z0+123?hl(x,z):shp(x,z,ctx(Math.floor(x/120),Math.floor(z/120)));
   const cO=e.st?e.a:Math.abs(mz-e.a.z)<460&&Math.abs(mx-e.a.x)<200?e.a:Math.abs(mz-e.b.z)<460&&Math.abs(mx-e.b.x)<200?e.b:null,b0=P.length/3,oth=near.filter(o=>o[4]!==e.i);let br=0;
   for(let k=0;k<=m;k++){const f=k/m,x=mix(q0[0],q0[2],f),z=mix(q0[1],q0[3],f);let tx=mix(t0[0],t1[0],f),tz=mix(t0[1],t1[1],f);const l=Math.hypot(tx,tz);tx/=l;tz/=l;const w=rwid(z,cO);for(let a=0;a<5;a++){const o=(a/2-1)*w,px=x+tz*o,pz=z-tx*o;P.push(px-ox,wy(px,pz)+.05+(e.i%5)*.006,pz-oz);Uv.push(a/4,(e.L[i]+len*f)/11)}if(k<m)for(let a=0;a<4;a++){const o=b0+k*5+a;Ix.push(o,o+5,o+1,o+1,o+5,o+6)}
    if(c.V.length&&!e.st&&rivG(x,z,c.V)<7){br++;for(const sd of [-1,1]){const px=x+tz*sd*(w+.35),pz=z-tx*sd*(w+.35);if(roadD(px,pz,oth)<rwid(pz,cO)+.2)continue;const y=wy(x,z),ry=Math.atan2(tx,tz);box2(.32,1.05,.32,'#c9c5b8',px,y+.45,pz,ry);box2(.18,.16,len/m+.3,'#d9d5c8',px,y+.95,pz,ry);box2(.14,.12,len/m+.3,'#d9d5c8',px,y+.55,pz,ry);box2(.7,3.2,len/m+.4,'#9b968a',px,y-1.75,pz,ry);hit(px,pz,.5,len/m+.4,ry)}}}
   if(e.st){yield;continue}
   /* a village on some stretches: houses that face the road */
   const vl=Math.floor(e.L[i]/420),lv=hsh(e.i*3.1,vl*7.7),end=Math.min(e.L[i],e.L[nP-1]-e.L[i+1]);if(lv<.42&&end>260&&des<.85)for(const sd of [-1,1]){if(r()<.25)continue;const f=r(),off=15+r()*5,x=mix(q0[0],q0[2],f)+dz*sd*off,z=mix(q0[1],q0[3],f)-dx*sd*off;if(!inC(x,z))continue;const y=hl(x,z);if(y<.4||c.V.length&&rivG(x,z,c.V)<9||roadD(x,z,near)<13)continue;if(Math.max(Math.abs(hl(x+5,z)-y),Math.abs(hl(x,z+5)-y),Math.abs(hl(x-5,z)-y),Math.abs(hl(x,z-5)-y))>1.6)continue;const k=Math.abs(lat)>38?(r()<.6?3:4):[0,1,2][r()*3|0],ry=Math.atan2(-dz*sd,dx*sd),D=HS[k];s.hs.push([k,x,y-.25,z,ry,.95+r()*.12,r()*6|0]);hit(x+Math.sin(ry)*D.cz+Math.cos(ry)*D.cx,z+Math.cos(ry)*D.cz-Math.sin(ry)*D.cx,D.w,D.d,ry);hsDirty=true;for(const o of s.T)if(Math.hypot(o.x-x,o.z-z)<8.5&&o.up){o.up=false;impG.attributes.ia.setW(o.i,0)}}
   /* direction boards near the towns, a gate at every border */
   const side=WD.E.rh?1:-1;for(const [at,o,far] of [[250,e.b,1],[e.L[nP-1]-250,e.a,0]])if(at>=e.L[i]&&at<e.L[i+1]&&e.L[nP-1]>700){const f=(at-e.L[i])/len,x=mix(q0[0],q0[2],f),z=mix(q0[1],q0[3],f),sg=far?1:-1,lx=dz*sg,lz=-dx*sg,px=x+lx*side*-8.2,pz=z+lz*side*-8.2;if(roadD(px,pz,oth)<6.6)continue;const y=hl(clamp(px,X0,X0+119),clamp(pz,Z0,Z0+119)),b=board([o.n,(e.L[nP-1]/1000).toFixed(1)+' km'],4.6,1.9);b.position.set(px-ox,y+3.6,pz-oz);b.rotation.y=Math.atan2(-dx*sg,-dz*sg);g.add(b);for(const u of [-1.7,1.7])box2(.14,4.6,.14,'#8b9196',px+lx*u-dx*sg*-.06,y+2.2,pz+lz*u-dz*sg*-.06);hit(px,pz,.6,.6,0)}
   const c0=cidAt(q0[0],q0[1]),c1=cidAt(q0[2],q0[3]);if(c0&&c1&&c0!==c1&&end>120){const x=mx,z=mz,y=hl(x,z),ry=Math.atan2(dx,dz),nx=dz,nz=-dx;for(const u of [-7.4,7.4]){box2(1.1,6.4,1.1,'#d8d2c2',x+nx*u,y+3,z+nz*u,ry);hit(x+nx*u,z+nz*u,1.3,1.3,ry);box2(1.5,.5,1.5,'#a33b2c',x+nx*u,y+6.3,z+nz*u,ry)}box2(16,1.5,.5,'#e9e4d6',x,y+6.9,z,ry);for(const [sg,n1] of [[-1,c1],[1,c0]]){const b=board(['Welcome to '+WD.names[n1-1]],12,1.25,'#173a5e');b.position.set(x+dx*sg*.3-ox,y+6.9,z+dz*sg*.3-oz);b.rotation.y=ry+(sg>0?0:Math.PI);g.add(b)}for(const u of [-11,11]){box2(3.2,2.8,3.6,'#e6dfca',x+nx*u,y+1.3,z+nz*u,ry);box2(3.8,.25,4.2,'#7c3a2c',x+nx*u,y+2.85,z+nz*u,ry);box2(3.3,.9,1.4,'#3a4a55',x+nx*u,y+1.7,z+nz*u,ry);hit(x+nx*u,z+nz*u,3.4,3.8,ry)}for(const u of [-1,1])for(let k=0;k<5;k++)box2(.14,1.05,.14,k%2?'#d23b2a':'#f2efe6',x+nx*u*6.3,y+1.5+k*1.02,z+nz*u*6.3,ry)}
   yield}
 /* entering a town */
 for(const o of c.C)for(const sg of [-1,1]){const z=o.z+(sg>0?470:-380),x=o.x+(WD.E.rh?1:-1)*sg*-8.6;if(!inC(x,z))continue;const y=hl(x,z),b=board([o.n,WD.names[o.c-1]],5,2.1,'#1d4f8c');b.position.set(x-ox,y+2.9,z-oz);b.rotation.y=sg>0?0:Math.PI;g.add(b);for(const u of [-1.9,1.9])box2(.16,4,.16,'#8b9196',x+u,y+1.9,z-sg*.08)}
 if(P.length){const q3=new T.BufferGeometry();q3.setAttribute('position',new T.Float32BufferAttribute(P,3));q3.setAttribute('uv',new T.Float32BufferAttribute(Uv,2));q3.setIndex(Ix);q3.computeVertexNormals();const m=new T.Mesh(q3,roadM);m.receiveShadow=true;m.userData.own=1;g.add(m)}
 if(par.length){const m=new T.Mesh(join(par),mV);m.castShadow=q>0;m.receiveShadow=true;m.userData.own=1;g.add(m)}
 if(g.children.length){g.position.set(ox-O.x,0,oz-O.z);g.userData.X=ox;g.userData.Z=oz;S.add(g);s.ex=g}}
const houses=()=>{HS=HD.map(([d,v])=>{const D=__kit.HB2.get(d,v);D.g.computeBoundingBox();const b=D.g.boundingBox,cap=q?46:24,I2=[[D.g,__kit.HB2.wall],[D.g1,__kit.HB2.glass]].filter(a=>a[0]).map(([geo,m],j)=>{const o=new T.InstancedMesh(geo,m,cap);o.count=0;o.castShadow=!j&&q>0;o.receiveShadow=true;o.frustumCulled=false;if(!j)o.instanceColor=new T.InstancedBufferAttribute(new Float32Array(cap*3).fill(1),3);S.add(o);return o});return {I:I2,cap,w:Math.min(12,b.max.x-b.min.x),d:Math.min(12,b.max.z-b.min.z),cx:(b.max.x+b.min.x)/2,cz:(b.max.z+b.min.z)/2}})};
const HCOL=[[1,1,1],[1,.93,.84],[.9,.96,1],[1,.9,.86],[.94,1,.92],[1,.97,.8]];
const layHouses=()=>{hsDirty=false;const n=HS.map(()=>0);for(const s of slots)if(s.ok)for(const [k,x,y,z,ry,sc,c] of s.hs){const D=HS[k];if(n[k]>=D.cap)continue;M4.compose(P3.set(x-O.x,y,z-O.z),QT.setFromEuler(EU.set(0,ry,0)),S3.setScalar(sc));for(const o of D.I){o.setMatrixAt(n[k],M4);if(o.instanceColor)o.instanceColor.setXYZ(n[k],...HCOL[c])}n[k]++}HS.forEach((D,k)=>D.I.forEach(o=>{o.count=n[k];o.instanceMatrix.needsUpdate=true;if(o.instanceColor)o.instanceColor.needsUpdate=true}))};
/* the middle of a town: the game's own streets of Mumbai, Dhaka, Dubai, London, New York, Cairo, Kyoto and Provence, by country */
const KM={dubai:'United Arab Emirates|Saudi Arabia|Qatar|Kuwait|Bahrain|Oman|Singapore',cairo:'Egypt|Sudan|Libya|Algeria|Tunisia|Morocco|Jordan|Syria|Iraq|Yemen|Iran|Afghanistan|Pakistan|Palestine|Lebanon|Mauritania|Western Sahara|Uzbekistan|Turkmenistan|Tajikistan|Chad|Niger|Mali|Djibouti|Somalia',mumbai:'India|Nepal|Bhutan|Sri Lanka|Myanmar|Maldives',dhaka:'Bangladesh',kyoto:'Japan|China|Taiwan|Republic of Korea|South Korea|North Korea|Dem. Rep. Korea|Mongolia|Vietnam|Hong Kong',newyork:'United States|United States of America|Canada|Australia',london:'United Kingdom|Ireland|Germany|Netherlands|Belgium|Denmark|Sweden|Norway|Finland|Poland|Estonia|Latvia|Lithuania|Russian Federation|Russia|Ukraine|Belarus|Czech Republic|Czechia|Slovakia|Austria|Switzerland|New Zealand|South Africa|Iceland|Luxembourg',provence:'France|Spain|Portugal|Italy|Greece|Albania|Croatia|Slovenia|Bosnia and Herzegovina|Serbia|Montenegro|North Macedonia|Kosovo|Bulgaria|Romania|Hungary|Turkey|Cyprus|Malta|Israel|Georgia|Armenia|Mexico|Brazil|Argentina|Chile|Peru|Colombia|Venezuela|Bolivia|Ecuador|Uruguay|Paraguay|Cuba|Guatemala|Honduras|Nicaragua|El Salvador|Costa Rica|Panama|Dominican Republic'},K2C={};for(const k in KM)for(const n of KM[k].split('|'))K2C[n]=k;
const kitOf=c=>{const n=WD.names[c.c-1]||'';if(n==='India'&&c.x>86000&&c.x<92500&&c.z<-21400&&c.z>-27200)return 'dhaka';const k=K2C[n]||'city';return k==='provence'&&(c.pop>1500||c.cap&&c.pop>900)?(c.x>-30000?'london':'newyork'):k==='city'&&c.pop>2500?'newyork':k};
const KITS=new Map();let kitC=null,kitG=null,school=null,kitT=0;
/* which places of a street a car cannot enter: cut all walls and posts at bonnet height */
const solidMap=g=>{const W3=200,H3=420,m=new Uint8Array(W3*H3),v=[new T.Vector3(),new T.Vector3(),new T.Vector3()],Y=.95,line=(x0,z0,x1,z1)=>{const n=Math.max(1,Math.ceil(Math.hypot(x1-x0,z1-z0)/1.1));for(let i=0;i<=n;i++){const x=mix(x0,x1,i/n),z=mix(z0,z1,i/n);if(Math.abs(x)<9.6)continue;const a=Math.floor(x/1.5+100),b=Math.floor(z/1.5);if(a>=0&&a<W3&&b>=0&&b<H3)m[b*W3+a]=1}},E4=new T.Matrix4(),W4=new T.Matrix4();g.updateMatrixWorld(true);const inv=g.matrixWorld.clone().invert();
 g.traverse(o=>{if(!o.isMesh||o.material?.transparent&&!o.material.map)return;const p=o.geometry.attributes.position,ix=o.geometry.index,n=(ix?ix.count:p.count)/3;if(n<4)return;const base=new T.Matrix4().multiplyMatrices(inv,o.matrixWorld);const cut=(M,out)=>{for(let i=0;i<n;i++){for(let k=0;k<3;k++)v[k].fromBufferAttribute(p,ix?ix.getX(i*3+k):i*3+k).applyMatrix4(M);let q0=null;for(let k=0;k<3;k++){const a=v[k],b=v[(k+1)%3];if((a.y-Y)*(b.y-Y)<0){const f=(Y-a.y)/(b.y-a.y),x=mix(a.x,b.x,f),z=mix(a.z,b.z,f);if(q0){out(q0[0],q0[1],x,z);break}q0=[x,z]}}}};
  if(o.isInstancedMesh){if(!o.count)return;o.getMatrixAt(0,E4);W4.multiplyMatrices(base,E4);const L=[],i0=W4.clone().invert();cut(W4,(a,b,c2,d)=>L.push(a,b,c2,d));if(!L.length||L.length>6000)return;for(let k=0;k<o.count;k++){o.getMatrixAt(k,E4);W4.multiplyMatrices(base,E4).multiply(i0);const e=W4.elements,X=(x,z)=>e[0]*x+e[4]*Y+e[8]*z+e[12],Z=(x,z)=>e[2]*x+e[6]*Y+e[10]*z+e[14];for(let i=0;i<L.length;i+=4)line(X(L[i],L[i+1]),Z(L[i],L[i+1]),X(L[i+2],L[i+3]),Z(L[i+2],L[i+3]))}}else cut(base,line)});return m};
const town=()=>{const X=me.x+O.x,Z=me.z+O.z,l=cityNear(X,Z,1050).sort((a,b)=>Math.hypot(a.x-X,a.z-Z)-Math.hypot(b.x-X,b.z-Z)),c=l[0]||null;if(c===kitC)return;if(kitG)S.remove(kitG.g);kitG=null;kitC=c;if(school)school.visible=false;if(!c)return;ctx(Math.floor(c.x/120),Math.floor(c.z/120));const kn=kitOf(c),k=kn==='cairo'&&WD.names[c.c-1]!=='Egypt'?'cairo-':kn;let e=KITS.get(k);if(!e){if(KITS.size>=(q>1?4:q?3:2)){const f=KITS.keys().next().value;KITS.get(f).g.traverse(o=>{if(o.isInstancedMesh)o.dispose()});KITS.delete(f)}const g=__kit.build(kn);if(k==='cairo-')for(const o of [...g.children])if(o.geometry&&(o.geometry.type==='ConeGeometry'||o.geometry.type==='CylinderGeometry'&&o.geometry.parameters.radialSegments===4))g.remove(o);g.traverse(o=>{if(o.isMesh&&(!q||o.isInstancedMesh&&o.count>400))o.castShadow=false});e={g,m:solidMap(g)};KITS.set(k,e)}kitG=e;__kit.apply(kn);e.g.position.set(c.x-O.x,c.cl-.02,c.z-300-O.z);S.add(e.g);
 if(!school){school=mkSchool();S.add(school)}school.visible=true;school.position.set(c.x-O.x,c.cl,c.z-O.z)};
const SB=[];const mkSchool=()=>{const L=[],B=(w,h,d,col,x,y,z,ry=0)=>L.push([box(w,h,d),col,x,y,z,0,ry,0]),Q=(x,z,w,l)=>SB.push({x,z,w:w/2,l:l/2}),g=new T.Group();
 /* school yard: 14..108 east of the road, 326..416 south of the centre */
 B(93,.06,89,'#b9a37e',61,.02,371);B(44,.05,62,'#9a8a63',38,.06,378);for(const [x,z,w,l] of [[61,326.5,94,.4],[61,415.5,94,.4],[107.8,371,.4,89],[14.2,343,.4,33],[14.2,395,.4,41]]){B(w,2,l,'#d9c9a4',x,1,z);B(w+.1,.18,l+.1,'#a5482f',x,2.08,z);Q(x,z,w+.2,l+.2)}for(const z of [360,374]){B(.9,3.4,.9,'#a5482f',14.2,1.7,z);Q(14.2,z,1,1)}B(.5,1.3,15.6,'#f1ead6',14.2,4.1,367);
 const wing=(x0,z0,n,ax)=>{for(let i=0;i<n;i++)for(let f=0;f<2;f++){const u=i*7,y=f*3.6,at=(a,b)=>ax?[x0+b,z0+u+a]:[x0+u+a,z0+b],bb=(w,h,d,col,a,yy,b)=>{const [x,z]=at(a,b);ax?B(d,h,w,col,x,yy,z):B(w,h,d,col,x,yy,z)};
   bb(7,3.3,7,'#e8d3a2',3.5,y+1.75,4.5);bb(7,.28,10.4,'#c9b98f',3.5,y+3.5,3.1);bb(1.1,2.2,.12,'#6d3b22',1.2,y+1.2,.96);for(const a of [3.4,5.6]){bb(1.35,1.3,.1,'#33505c',a,y+1.9,.95);bb(1.5,.09,.2,'#f4ecd6',a,y+1.2,.9);bb(.06,1.3,.14,'#f4ecd6',a,y+1.9,.92)}bb(.38,3.4,.38,'#b5532f',.2,y+1.75,-1.8);bb(7,.75,.12,'#b5532f',3.5,y+(f?.6:3.05),-1.85)}
  const w=n*7;ax?Q(x0+3.1,z0+w/2,10.4,w):Q(x0+w/2,z0+3.1,w,10.4)};
 wing(64,330,5,0);wing(94,344,8,1);B(37,.9,.25,'#b5532f',81.5,7.6,328.2);
 const sgn=board(['Government High School','Estd. 1957'],13,2.2,'#7a1f1a');sgn.position.set(80,5.55,327.9+.0);sgn.rotation.y=Math.PI;const s2=board(['Government High School'],14,1.15,'#7a1f1a');s2.position.set(13.9,4.15,367);s2.rotation.y=-Math.PI/2;const s3=board(['Government High School'],12,1.5,'#7a1f1a');s3.position.set(93.6,8.3,372);s3.rotation.y=-Math.PI/2;B(.3,1.7,12.4,'#e8d3a2',93.9,8.3,372);
 B(8,.6,5,'#c9b98f',80,.3,352);B(.12,9,.12,'#dfe3e6',74,4.5,350);for(const z of [351,405]){for(const u of [-3,3])B(.12,2.4,.12,'#fff',38+u,1.2,z);B(6.1,.12,.12,'#fff',38,2.4,z)}for(let i=0;i<5;i++){B(2.2,.1,.5,'#7b5533',88,.5,384+i*4);B(.1,.5,.4,'#444',87.1,.25,384+i*4);B(.1,.5,.4,'#444',88.9,.25,384+i*4)}
 for(let i=0;i<6;i++){B(.06,1.05,.06,'#444',22+i*1.1,.5,331);B(1.7,.05,.06,i%2?'#2c5fa8':'#b0302a',22+i*1.1,.75,331.2,1.57)}
 /* west side: a fuel station and a playing field */
 B(60,.06,62,'#8d8f90',-45,.02,362);B(17,.5,11,'#d9402f',-32,5.2,352);B(17.1,.28,11.1,'#fff',-32,4.86,352);for(const x of [-38,-26]){B(.5,5,.5,'#e7e9ea',x,2.5,352);Q(x,352,1.6,2.6);B(1.2,.25,2.6,'#e2e0d8',x,.12,352);for(const u of [-.75,.75]){B(.7,1.7,.5,'#d9402f',x,1,352+u);B(.5,.4,.52,'#1b2226',x,1.45,352+u)}}B(12,3.8,8,'#eceae2',-60,1.9,352);B(12.6,.4,8.6,'#d9402f',-60,3.9,352);B(9,2.1,.1,'#2b4450',-60,1.6,347.95);B(.1,2.1,5,'#2b4450',-53.95,1.6,352);Q(-60,352,12.4,8.4);const s4=board(['Fuel','Open 24 hours'],3,2.2,'#d9402f');s4.position.set(-16,4.4,340);s4.rotation.y=0;const s5=board(['Fuel','Open 24 hours'],3,2.2,'#d9402f');s5.position.set(-16,4.4,339.9);s5.rotation.y=Math.PI;B(.2,4,.2,'#888',-16,2,340);
 for(const [x,z,w,l] of [[-60,400,86,.25]]){B(w,.9,l,'#e9e4d6',x,.45,z);Q(x,z,w,.5)}
 const m=new T.Mesh(join(L),mV);m.castShadow=q>0;m.receiveShadow=true;g.add(m,sgn,s2,s3,s4,s5);return g};

/* ---------- ruts: a picture of the ground round the car that wheels press into ---------- */
const RUT=(()=>{let rt=null,sc=null,cm=null,mC=null,mS=null,gC=null,gS=null,own=null;const CELL=4,NCL=RW/CELL,hash=new Map(),st=[];let pend=[];const MAXQ=900;
 const VS='attribute vec2 quv;attribute vec4 k;varying vec2 u;varying vec4 vk;void main(){u=quv;vk=k;gl_Position=vec4(position.xy,0.,1.);}';
 const mk=()=>{const g=new T.BufferGeometry(),ix=[];for(let i=0;i<MAXQ;i++)ix.push(i*4,i*4+1,i*4+2,i*4,i*4+2,i*4+3);g.setIndex(ix);for(const [n,s] of [['position',3],['quv',2],['k',4]]){const a=new T.BufferAttribute(new Float32Array(MAXQ*4*s),s);a.setUsage(T.DynamicDrawUsage);g.setAttribute(n,a)}return g};
 const init=()=>{const n=q?1024:512;rt=new T.WebGLRenderTarget(n,n,{depthBuffer:false,minFilter:T.LinearFilter,magFilter:T.LinearFilter,wrapS:T.RepeatWrapping,wrapT:T.RepeatWrapping});U.rutT.value=rt.texture;own=new Int32Array(NCL*NCL*2).fill(1e8);hash.clear();st.length=0;pend=[];sc=new T.Scene();cm=new T.Camera();
  gC=mk();gS=mk();mC=new T.Mesh(gC,new T.ShaderMaterial({vertexShader:VS,fragmentShader:'void main(){gl_FragColor=vec4(0.);}',depthTest:false,depthWrite:false,side:T.DoubleSide}));
  mS=new T.Mesh(gS,new T.ShaderMaterial({vertexShader:VS,fragmentShader:`varying vec2 u;varying vec4 vk;float n(float x){return fract(sin(x*91.7)*437.5);}
void main(){vec4 o=vec4(0.);float d=vk.x,w=vk.y;
 if(vk.z<.5){float a=abs(u.x)*w,s=u.x*w;float r=smoothstep(.155,.10,a);float lug=smoothstep(.25,.6,abs(fract(u.y*3.1+sign(s)*a*2.2)-.5)*2.);float rib=smoothstep(.012,.03,abs(a-.045));
  float j=floor(u.y*7.),jn=mix(n(j+sign(s)*3.),n(j+1.+sign(s)*3.),fract(u.y*7.));
  o.r=r*d*(.55+.45*lug*rib);o.b=smoothstep(.12,.17,a)*smoothstep(.17+.17*jn+.03,.16,a)*d*(.45+.75*jn);o.g=smoothstep(.36,.2,a)*min(1.,d*1.35);}
 else if(vk.z<1.5){o.g=.5*smoothstep(1.,.8,abs(u.x));}
 else{float a=length(u),an=atan(u.y,u.x);float e=.62+.12*sin(an*5.+vk.w)+.07*sin(an*11.+vk.w*3.);o.r=smoothstep(e,e*.45,a)*d;o.b=smoothstep(e*.92,e*1.05,a)*smoothstep(1.,e*1.1,a)*d;o.g=smoothstep(1.,.75,a);}
 gl_FragColor=vec4(o.rgb,1.);}`,depthTest:false,depthWrite:false,transparent:true,blending:T.CustomBlending,blendEquation:T.MaxEquation,blendSrc:T.OneFactor,blendDst:T.OneFactor,side:T.DoubleSide}));
  mC.frustumCulled=mS.frustumCulled=false;mS.renderOrder=1;sc.add(mC,mS);const o=R.getRenderTarget(),c=R.getClearColor(new T.Color()),a=R.getClearAlpha();R.setRenderTarget(rt);R.setClearColor(0,0);R.clear();R.setRenderTarget(o);R.setClearColor(c,a)};
 const quad=(g,n,pts,uv,k)=>{const p=g.attributes.position,u=g.attributes.quv,kk=g.attributes.k;for(let i=0;i<4;i++){p.setXYZ(n*4+i,pts[i*2],pts[i*2+1],0);u.setXY(n*4+i,uv[i*2],uv[i*2+1]);kk.setXYZW(n*4+i,k[0],k[1],k[2],k[3])}};
 const key=(i,j)=>i*1e5+j;
 const add=(x0,z0,x1,z1,w,d,type=0,len=0)=>{x0+=O.x;x1+=O.x;z0+=O.z;z1+=O.z;const id=st.push([x0,z0,x1,z1,w,d,type,len])-1,m=w+.05;for(let i=Math.floor((Math.min(x0,x1)-m)/CELL);i<=Math.floor((Math.max(x0,x1)+m)/CELL);i++)for(let j=Math.floor((Math.min(z0,z1)-m)/CELL);j<=Math.floor((Math.max(z0,z1)+m)/CELL);j++){const k=key(i,j);(hash.get(k)||hash.set(k,[]).get(k)).push(id)}pend.push(id);if(st.length>60000){hash.clear();st.length=0;pend=[]}};
 const flush=(x,z)=>{if(!rt)return;x+=O.x;z+=O.z;const ci=Math.floor(x/CELL),cj=Math.floor(z/CELL),RX=(ci+.5)*CELL,RZ=(cj+.5)*CELL;U.rutC.value.set(RX-O.x,RZ-O.z);let nc=0;const want=new Set(pend);pend=[];
  for(let a=0;a<NCL;a++)for(let b=0;b<NCL;b++){const i=ci-NCL/2+((a-ci+NCL/2)%NCL+NCL)%NCL,j=cj-NCL/2+((b-cj+NCL/2)%NCL+NCL)%NCL,o=(b*NCL+a)*2;if(own[o]!==i||own[o+1]!==j){own[o]=i;own[o+1]=j;const l=a/NCL*2-1,t=b/NCL*2-1,s=2/NCL;quad(gC,nc++,[l,t,l+s,t,l+s,t+s,l,t+s],[0,0,0,0,0,0,0,0],[0,0,0,0]);const L=hash.get(key(i,j));if(L)for(const id of L)want.add(id)}}
  let ns=0;for(const id of want){const e=st[id];if(!e)continue;if(ns>=MAXQ-4){pend.push(id);continue}const [x0,z0,x1,z1,w,d,type,len]=e,cx=(x0+x1)/2,cz=(z0+z1)/2;if(Math.abs(cx-RX)>RW/2+1||Math.abs(cz-RZ)>RW/2+1)continue;let dx=x1-x0,dz=z1-z0,l=Math.hypot(dx,dz)||1;dx/=l;dz/=l;const r=type===2,ex=r?w:.04,nx=-dz*w,nz=dx*w,P=[x0-dx*ex+nx,z0-dz*ex+nz,x0-dx*ex-nx,z0-dz*ex-nz,x1+dx*ex-nx,z1+dz*ex-nz,x1+dx*ex+nx,z1+dz*ex+nz],uv=r?[1,-1,-1,-1,-1,1,1,1]:[1,len,-1,len,-1,len+l,1,len+l];
   const bx=Math.floor(cx/RW)*RW,bz=Math.floor(cz/RW)*RW,m=w+l;for(const ox of [0,cx-bx<m?-RW:cx-bx>RW-m?RW:null])for(const oz of [0,cz-bz<m?-RW:cz-bz>RW-m?RW:null]){if(ox===null||oz===null||ns>=MAXQ)continue;quad(gS,ns++,P.map((v,i)=>((v-(i%2?bz+oz:bx+ox))/RW)*2-1),uv,[d,w,type,cx%6])}}
  if(!nc&&!ns)return;for(const [g,n] of [[gC,nc],[gS,ns]]){g.setDrawRange(0,n*6);for(const k in g.attributes)g.attributes[k].needsUpdate=true}
  const o=R.getRenderTarget(),ac=R.autoClear;R.autoClear=false;R.setRenderTarget(rt);R.render(sc,cm);R.setRenderTarget(o);R.autoClear=ac};
 return {init,add,flush,n:()=>st.length}})();

/* ---------- trees ---------- */
let KD=[],near=[],lastN=[1e9,1e9],impG=null,down=[];const CS=15;
const L0D=()=>[17,27,42][q],L1D=()=>[50,85,135][q],FAR=()=>[330,500,545][q];
const dith='if(length(vViewPosition)<4.2){float dd=fract(52.9829189*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));if(dd>smoothstep(1.2,4.2,length(vViewPosition)))discard;}';
const kinds=()=>{const {Tree,TreePreset}=EZT,bark=(c,n,rep)=>{const f=u=>{const t=loadT(u,u===c);t.repeat.set(1,rep);return t};const m=new T.MeshStandardMaterial({map:f(c),normalMap:q?f(n):null,roughness:1,envMapIntensity:.3,vertexColors:true});m.onBeforeCompile=sh=>{sh.fragmentShader=sh.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n'+dith)};return windy(m,0)};
 const leaf=(u,tint,cut=.42)=>{const m=new T.MeshStandardMaterial({map:loadT(u,true,false),color:tint,alphaTest:cut,side:T.DoubleSide,roughness:.75,envMapIntensity:.35,vertexColors:true});m.onBeforeCompile=sh=>{sh.uniforms.sunV=U.sunV;sh.uniforms.lit=U.lit;sh.fragmentShader='uniform vec3 sunV;uniform float lit;\n'+sh.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n'+dith).replace('#include <normal_fragment_begin>',T.ShaderChunk.normal_fragment_begin.replace('normal *= faceDirection;','')).replace('#include <emissivemap_fragment>',`#include <emissivemap_fragment>
{float bk=pow(max(0.,dot(normalize(-vViewPosition),-sunV)*-1.),3.);totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.1,1.25,.45)*(.10+.75*bk)*lit;}`)};return windy(m,1)};
 const B={o:bark(K.bo,K.bon,.1),w:bark(K.bw,K.bwn,.14),p:bark(K.bp,K.bpn,.25)},L={oak:leaf(K.oak,0xb9cf98),ash:leaf(K.ash,0xa9c793),ash2:leaf(K.ash,0xc6d79a),pine:leaf(K.pine,0xa7bd8c,.32)};
 const D0=[{sectionStride:3,segmentFactor:.6,leafStride:3,leafScale:1.65},{sectionStride:2,segmentFactor:.75,leafStride:2,leafScale:1.38},{sectionStride:1,segmentFactor:1,leafStride:1,leafScale:1.05}][q],D1=[{sectionStride:5,segmentFactor:.34,leafStride:9,leafScale:2.7},{sectionStride:4,segmentFactor:.4,leafStride:6,leafScale:2.3},{sectionStride:3,segmentFactor:.5,leafStride:4,leafScale:1.9}][q];
 const paint=(g,s,leafy,R0,top)=>{g.scale(s,s,s);g.computeBoundingBox();const p=g.attributes.position,c=new Float32Array(p.count*3),n=g.attributes.normal,cy=top*.62;for(let i=0;i<p.count;i++){const x=p.getX(i),y=p.getY(i),z=p.getZ(i);if(leafy){const d=Math.hypot(x/R0,(y-cy)/(top*.42),z/R0),v=clamp(.34+d*.72,.36,1.12)*(.93+.14*hsh(Math.round(i/4),3));c[i*3]=v*(1+.05*d);c[i*3+1]=v;c[i*3+2]=v*.9;let a=x/R0,b=(y-cy)/(top*.42)*.8+.35,e=z/R0,l=Math.hypot(a,b,e)||1;n.setXYZ(i,mix(n.getX(i),a/l,.75),mix(n.getY(i),b/l,.75),mix(n.getZ(i),e/l,.75))}else{const v=mix(.5,1,sm(0,2.5,y))*mix(1,.62,sm(top*.35,top*.8,y));c[i*3]=c[i*3+1]=c[i*3+2]=v}}g.setAttribute('color',new T.BufferAttribute(c,3));return g};
 /* roots that widen into the soil */
 const flare=(g,r)=>{const p=g.attributes.position;for(let i=0;i<p.count;i++){const y=p.getY(i);if(y<r*3.2&&Math.hypot(p.getX(i),p.getZ(i))<r*2.4){const a=Math.atan2(p.getZ(i),p.getX(i)),k=1+Math.pow(1-clamp(y/(r*3.2),0,1),2.4)*(.75+.45*Math.sin(a*5+1));p.setXYZ(i,p.getX(i)*k,y-(y<.05?.35:0),p.getZ(i)*k)}}};
 const make=(name,preset,s,bk,lf,ed)=>{const t=new Tree();t.options.copy?t.loadPreset(preset):t.loadPreset(preset);ed?.(t.options);t.skeleton=null;const f=(d,j)=>{const g=t.createGeometry(d);g.leaves.computeBoundingBox();const bb=g.leaves.boundingBox,R0=Math.max(bb.max.x,-bb.min.x,bb.max.z,-bb.min.z)*s,top=bb.max.y*s,r=t.options.branch.radius[0]*s;paint(g.branches,s,0,R0,top);if(r>.12)flare(g.branches,r);paint(g.leaves,s,1,R0,top);return {g:[g.branches,g.leaves],R0,top,r}};const a=f(D0),b=f(D1);return {name,L:[a.g,b.g],m:[bk,lf],R0:a.R0,top:a.top,r:a.r}};
 const st=o=>{o.bark.textured=true};
 KD=[make('giant','Oak Large',.215,B.o,L.oak),make('ash','Ash Large',.2,B.w,L.ash,o=>{o.branch.length[0]=54}),make('ashM','Ash Medium',.19,B.o,L.ash2),make('oakM','Oak Medium',.2,B.w,L.oak),make('slim','Aspen Large',.185,B.w,L.ash,o=>{o.branch.radius[0]=Math.max(1.3,o.branch.radius[0])}),make('pine','Pine Large',.27,B.p,L.pine),make('sap','Ash Small',.13,B.w,L.ash2)];
 const v=veg,pg=[v.palm[0],v.palm[1]];KD.push({name:'palm',L:[pg,pg],m:[mK,v.mF],R0:3.6,top:7.8,r:.2,raw:1});
 const cap=[[14,46],[26,110],[46,240]][q];for(const k of KD)k.I=[0,1].map(l=>k.L[l].map((g,j)=>{const o=new T.InstancedMesh(g,k.m[j],cap[l]);o.count=0;o.castShadow=l===0||q>0;o.receiveShadow=j===0||q>1;o.frustumCulled=false;o.instanceMatrix.setUsage(T.DynamicDrawUsage);if(j===1){o.instanceColor=new T.InstancedBufferAttribute(new Float32Array(cap[l]*3).fill(1),3);o.instanceColor.setUsage(T.DynamicDrawUsage)}S.add(o);return o}))};
/* pictures of the trees for the far forest */
const pictures=()=>{const P=q?256:192,n=KD.length,c=cv(P*n,P,()=>{}),dim=[];const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;t.generateMipmaps=true;KD.forEach(k=>dim.push(k.R0*2.12,k.top*1.04));picOK=false;
 shoot=()=>{picOK=true;const g=c.getContext('2d',{willReadFrequently:true}),rt=new T.WebGLRenderTarget(P,P,{samples:4}),sc=new T.Scene(),px=new Uint8Array(P*P*4);const l=new T.DirectionalLight(0xfff0d8,2.9);l.position.set(-.7,1,.6);sc.add(l,new T.HemisphereLight(0xcfe2ff,0x3c4a26,1.25));
 const old=R.getClearColor(new T.Color()),oa=R.getClearAlpha(),ort=R.getRenderTarget(),om=R.shadowMap.enabled;R.shadowMap.enabled=false;R.setClearColor(0x2c3a1c,0);
 KD.forEach((k,i)=>{const ms=k.L[0].map((geo,j)=>{const m=new T.InstancedMesh(geo,k.m[j],1);m.setMatrixAt(0,new T.Matrix4());m.frustumCulled=false;return m});ms.forEach(m=>sc.add(m));const w=k.R0*2.12,h=k.top*1.04,cm=new T.OrthographicCamera(-w/2,w/2,h-.1,-.1,1,300);cm.position.set(0,0,120);
  R.setRenderTarget(rt);R.clear();R.render(sc,cm);R.readRenderTargetPixels(rt,0,0,P,P,px);const im=g.createImageData(P,P);let sr=0,sg=0,sb=0,sn=0;for(let a=0;a<P*P;a++)if(px[a*4+3]>200){sr+=px[a*4];sg+=px[a*4+1];sb+=px[a*4+2];sn++}sr/=sn||1;sg/=sn||1;sb/=sn||1;
  for(let y=0;y<P;y++)for(let x=0;x<P;x++){const a=((P-1-y)*P+x)*4,b=(y*P+x)*4,al=px[a+3]/255,F=(v,m)=>255*Math.pow(clamp((al>.02?mix(m,v/Math.max(al,.3),al>.5?1:0):m)/255,0,1),1/2.2);im.data[b]=F(px[a],sr);im.data[b+1]=F(px[a+1],sg);im.data[b+2]=F(px[a+2],sb);im.data[b+3]=Math.max(3,px[a+3])}g.putImageData(im,i*P,0);ms.forEach(m=>sc.remove(m))});
 R.setRenderTarget(ort);R.setClearColor(old,oa);R.shadowMap.enabled=om;rt.dispose();t.needsUpdate=true};
 impG=new T.InstancedBufferGeometry();impG.setAttribute('position',new T.Float32BufferAttribute([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3));impG.setAttribute('uv',new T.Float32BufferAttribute([0,0,1,0,1,1,0,1],2));impG.setIndex([0,1,2,0,2,3]);const NI=NT*CN*CN,a=new Float32Array(NI*4),b=new Float32Array(NI*3);impG.setAttribute('ia',new T.InstancedBufferAttribute(a,4));impG.setAttribute('ib',new T.InstancedBufferAttribute(b,3));impG.attributes.ia.setUsage(T.DynamicDrawUsage);impG.instanceCount=NI;
 const m=new T.MeshBasicMaterial({map:t,alphaTest:.38,side:T.DoubleSide});m.onBeforeCompile=sh=>{Object.assign(sh.uniforms,{eye:U.eye,jt:U.jt,lit:U.lit,dim:{value:dim}});sh.vertexShader=`attribute vec4 ia;attribute vec3 ib;uniform vec3 eye;uniform float jt;uniform float dim[${n*2}];varying float vC;varying float vF;\n`+sh.vertexShader.replace('#include <uv_vertex>',`#include <uv_vertex>
int ki=int(ib.x+.5);vMapUv=vec2((ib.x+(ib.z>0.?uv.x:1.-uv.x)*.99+.005)/${n}.,uv.y);`).replace('#include <begin_vertex>',`vec2 dv=ia.xz-eye.xz;float dl=length(dv);float on=step(${L1D()}.,dl)*step(dl,${FAR()}.)*step(.01,ia.w);dv/=max(dl,.01);
vec3 transformed=ia.xyz+vec3(-dv.y,0.,dv.x)*position.x*dim[ki*2]*ia.w*on+vec3(0.,position.y*dim[ki*2+1]*ia.w*on,0.);transformed.x+=sin(jt*1.1+ia.x*.05+ia.z*.03)*.25*position.y*on;vC=ib.y*(.7+.42*position.y);vF=smoothstep(0.,.35,position.y);`);
  sh.fragmentShader='uniform float lit;varying float vC;varying float vF;\n'+sh.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\ndiffuseColor.rgb*=vC*lit*mix(.55,1.,vF)*1.12;')};
 const o=new T.Mesh(impG,m);o.frustumCulled=false;S.add(o)};
const M4=new T.Matrix4(),QT=new T.Quaternion(),EU=new T.Euler(),P3=new T.Vector3(),S3=new T.Vector3(),CL=new T.Color(),FW=new T.Vector3();
const setOne=(o,l,n)=>{const k=KD[o.k];M4.compose(P3.set(o.x-O.x,o.y,o.z-O.z),QT.setFromEuler(EU.set(0,o.rot,0)),S3.setScalar(o.s));for(let j=0;j<2;j++){const m=k.I[l][j];m.setMatrixAt(n,M4);if(j)m.instanceColor.setXYZ(n,o.g[0],o.g[1],o.g[2])}};
const forest=(force)=>{const ex=cam.position.x+O.x,ez=cam.position.z+O.z,D1=L1D(),D0=L0D();if(force||Math.hypot(ex-lastN[0],ez-lastN[1])>3){lastN=[ex,ez];near=[];const n=Math.ceil((D1+4)/CS),ci=Math.floor(ex/CS),cj=Math.floor(ez/CS);for(let a=-n;a<=n;a++)for(let b=-n;b<=n;b++){const l=getCell(ci+a,cj+b);if(l)for(const o of l)if(o.up&&Math.hypot(o.x-ex,o.z-ez)<D1+4)near.push(o)}near.sort((a,b)=>(a.x-ex)**2+(a.z-ez)**2-(b.x-ex)**2-(b.z-ez)**2)}
 cam.getWorldDirection(FW);const fl=Math.hypot(FW.x,FW.z)||1,fx=FW.x/fl,fz=FW.z/fl,cs=Math.cos(Math.min(1.45,(cam.fov*Math.max(1,cam.aspect)*.5+16)*Math.PI/180)),all=q&&opt.cam===2&&state!=='menu',ct=KD.map(()=>[0,0]);
 for(const o of near){if(!o.up)continue;const dx=o.x-ex,dz=o.z-ez,d=Math.hypot(dx,dz);if(d>=D1)continue;if(!all&&d>16&&(dx*fx+dz*fz)/d<cs)continue;const k=KD[o.k];let l=d<D0?0:1;if(ct[o.k][l]>=k.I[l][0].instanceMatrix.count){if(l||ct[o.k][1]>=k.I[1][0].instanceMatrix.count)continue;l=1}setOne(o,l,ct[o.k][l]++)}
 KD.forEach((k,i)=>{for(let l=0;l<2;l++)for(let j=0;j<2;j++){const m=k.I[l][j];m.count=ct[i][l];m.visible=m.count>0;m.instanceMatrix.needsUpdate=true;if(j)m.instanceColor.needsUpdate=true}})};

/* ---------- grass, saplings and ferns: placed and bent on the graphics chip ---------- */
const GH=`
uniform sampler2D hT,spl,rutT,bT;uniform vec3 eye;uniform vec4 carP;uniform vec2 rutC;uniform float jt;
float tH(ivec2 i){return texelFetch(hT,((i%300)+300)%300,0).r;}
float gH(vec2 p){vec2 g=p/${CEL}.;ivec2 i=ivec2(floor(g));vec2 f=fract(g);float a=tH(i),b=tH(i+ivec2(1,0)),c=tH(i+ivec2(0,1)),d=tH(i+ivec2(1,1));return f.x+f.y<=1.?a+(b-a)*f.x+(c-a)*f.y:d+(c-d)*(1.-f.x)+(b-d)*(1.-f.y);}
float h1(vec2 p){return fract(sin(dot(p,vec2(12.9898,78.233)))*43758.5453);}
`;
const grassTex=()=>cv(512,512,(g,w,h)=>{const r=R2(41);g.clearRect(0,0,w,h);for(let i=0;i<150;i++){const t=i/150,x=w*(.5+(r()-.5)*.62),L=h*(.35+r()*.6)*(1-.25*Math.abs(x/w-.5)*2),b=(x/w-.5)*w*.9+(r()-.5)*w*.42,wd=3+r()*5.5,v=.55+t*.5,dry=r()<.16,c=dry?[150,132,74]:[86+r()*36,108+r()*32,46+r()*18];const X=x+b,Y=h-L,cx=x+b*.18,cy=h-L*.72,nx=wd;const gd=g.createLinearGradient(0,h,0,Y);gd.addColorStop(0,`rgb(${c.map(a=>a*.3*v|0)})`);gd.addColorStop(.45,`rgb(${c.map(a=>a*.85*v|0)})`);gd.addColorStop(1,`rgb(${c.map(a=>Math.min(255,a*1.25*v)|0)})`);g.fillStyle=gd;g.beginPath();g.moveTo(x-nx,h);g.quadraticCurveTo(cx-nx*.9,cy,X,Y);g.quadraticCurveTo(cx+nx*.9,cy,x+nx,h);g.closePath();g.fill();g.strokeStyle='rgba(20,34,8,.28)';g.lineWidth=.8;g.stroke()}});
const cover=()=>{const RG=[48,75,96][q];
 const mk=(n,quads,map,opt2)=>{const P=[],Uv=[],I=[];for(const [a,tilt,w,h,y0] of quads){const b=P.length/3,ca=Math.cos(a),sa=Math.sin(a);for(const [u,v] of [[0,0],[1,0],[0,.5],[1,.5],[0,1],[1,1]]){const x=(u-.5)*w,o=Math.sin(tilt)*v*h,y=(y0||0)+Math.cos(tilt)*v*h-(tilt>.5?v*v*h*.28:0);P.push(ca*x+sa*o,y,-sa*x+ca*o);Uv.push(u,v)}I.push(b,b+1,b+2,b+1,b+3,b+2,b+2,b+3,b+4,b+3,b+5,b+4)}
  const g=new T.InstancedBufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(Uv,2));g.setAttribute('normal',new T.Float32BufferAttribute(P.map((_,i)=>i%3===1?1:0),3));g.setIndex(I);const r=R2(opt2.seed),a=new Float32Array(n*4);for(let i=0;i<n;i++)a.set([r()*RG,r()*RG,r()*6.283,r()],i*4);g.setAttribute('ia',new T.InstancedBufferAttribute(a,4));g.instanceCount=n;
  const m=new T.MeshStandardMaterial({map,alphaTest:opt2.cut||.4,side:T.DoubleSide,roughness:.9,envMapIntensity:.25,color:opt2.col});m.onBeforeCompile=sh=>{for(const k of ['hT','spl','rutT','eye','carP','rutC','jt','sunV','lit','bT'])sh.uniforms[k]=U[k];
   sh.vertexShader='attribute vec4 ia;varying vec3 vT;'+GH+sh.vertexShader.replace('#include <begin_vertex>',`
vec2 b=ia.xy+${RG}.*floor((eye.xz-ia.xy)/${RG}.+.5);vec4 sp=texture2D(spl,b/1200.);float dry=texture2D(bT,b/1200.).a;float y=gH(b);float d=length(b-eye.xz);float k=h1(floor(b*3.)+ia.zw);
float dn=${opt2.dens};float sc=step(k,dn)*step(.015,dn)*(1.-smoothstep(${(RG*.36).toFixed(2)},${(RG*.5).toFixed(2)},d))*step(${opt2.min||-.2},y);
vec2 rd=abs(b-rutC);float rin=step(max(rd.x,rd.y),${(RW/2-2).toFixed(1)});float cut=max(texture2D(rutT,b/${RW}.).g,max(texture2D(rutT,(b+vec2(.13,.0))/${RW}.).g,texture2D(rutT,(b+vec2(0.,.13))/${RW}.).g))*rin;
sc*=(1.-smoothstep(.62,.8,cut))*mix(1.,.42,smoothstep(.2,.5,cut));sc*=${opt2.size}*(.62+.75*ia.w);
float cs=cos(ia.z),sn=sin(ia.z);vec3 transformed=vec3(cs*position.x+sn*position.z,position.y,-sn*position.x+cs*position.z)*sc;float hh=position.y*sc;
float gu=.6+.4*sin(jt*.6+b.x*.05+b.y*.04);transformed.xz+=hh*hh*${opt2.wind||.35}*gu*vec2(.35+.5*sin(jt*2.1+b.x*.5+b.y*.3),.25*sin(jt*1.7+b.y*.6));
vec2 cd=b-carP.xy;float cl=length(cd);float pu=(1.-smoothstep(.9,2.3,cl))*carP.w;transformed.xz+=cd/max(cl,.1)*hh*pu*.9;transformed.y*=1.-pu*.55;
transformed+=vec3(b.x,y-.03,b.y);vT=mix(vec3(.8,.92,.72),vec3(1.18,1.05,.8),h1(floor(b*.7)))*mix(1.,.84,sp.a)*(.42+.58*uv.y)*mix(vec3(1.),vec3(1.75,1.25,.7),dry);`);
   sh.fragmentShader='varying vec3 vT;uniform vec3 sunV;uniform float lit;\n'+sh.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\ndiffuseColor.rgb*=vT;').replace('#include <normal_fragment_begin>',T.ShaderChunk.normal_fragment_begin.replace('normal *= faceDirection;','')).replace('#include <emissivemap_fragment>','#include <emissivemap_fragment>\n{float bk=pow(max(0.,dot(normalize(-vViewPosition),sunV)),3.);totalEmissiveRadiance+=diffuseColor.rgb*vec3(1.,1.15,.4)*(.05+.6*bk)*lit;}')};m.customProgramCacheKey=()=>'jgc'+opt2.seed+q;
  const o=new T.Mesh(g,m);o.frustumCulled=false;o.receiveShadow=true;S.add(o)};
 const gt=tex(grassTex());gt.wrapS=gt.wrapT=T.ClampToEdgeWrapping;
 mk([3600,13000,26000][q],[[0,0,1.5,.95],[1.05,.12,1.5,.95],[2.1,-.12,1.5,.95]],gt,{seed:11,col:0xe6dfb0,dens:'clamp(sp.r*1.25-.12,0.,1.)*(1.-sp.g)*(1.-sp.b)',size:'.62'});
 mk([420,1400,2800][q],Array.from({length:7},(_,i)=>[i*.9,.75+.18*(i%3),.62,.95,.02]),loadT(K.ash,true,false),{seed:12,col:0x9dbb84,dens:'(.05+.62*sp.a)*(1.-dry)*(1.-smoothstep(.05,.3,sp.g))*(1.-sp.b)',size:'.8',wind:.22,min:'.05'});
 mk([380,1250,2500][q],Array.from({length:9},(_,i)=>[i*.7,1.02+.12*(i%2),.5,1.05,.04]),loadT(K.pine,true,false),{seed:13,col:0x93b070,cut:.3,dens:'(.03+.62*sp.a)*(1.-dry)*(1.-smoothstep(.05,.3,sp.g))*(1.-sp.b)',size:'.8',wind:.18,min:'.05'});
 mk([160,520,1100][q],Array.from({length:6},(_,i)=>[i*1.05,.5+.22*(i%3),.9,1.15,.0]),loadT(K.oak,true,false),{seed:14,col:0x9fb98a,dens:'(.02+.5*sp.a)*(1.-dry)*(1.-smoothstep(.02,.2,sp.g))*(1.-sp.b)',size:'.85',wind:.2,min:'.1'})};
const rocks=()=>{const geo=new T.IcosahedronGeometry(1,q?4:3),p=geo.attributes.position,v=new T.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const k=.72+vn(v.x*1.7+5,v.y*1.7+v.z*1.3)*.5+(vn(v.x*5+2,v.z*5+v.y*4)-.5)*.16;p.setXYZ(i,v.x*k,v.y*k*.72,v.z*k)}geo.computeVertexNormals();const m=new T.MeshStandardMaterial({map:window.PHT?.rock?loadT(PHT.rock,true):null,color:0xaaa596,roughness:.96,envMapIntensity:.3});
 m.onBeforeCompile=sh=>{sh.vertexShader='varying float mU;varying vec3 mP;\n'+sh.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nmU=normalize(mat3(instanceMatrix)*normal).y;mP=(instanceMatrix*vec4(position,1.)).xyz;');sh.fragmentShader='varying float mU;varying vec3 mP;\n'+sh.fragmentShader.replace('#include <map_fragment>','vec3 rc=texture2D(map,mP.xz*.45+mP.y*.3).rgb;float ms=smoothstep(.35,.85,mU+(rc.g-.35)*1.1);diffuseColor.rgb*=mix(rc,vec3(.075,.105,.028)*(1.+rc.g*2.),ms*.85);diffuseColor.rgb*=mix(1.,.45,1.-smoothstep(-.4,.15,mP.y));')};
 rockI=new T.InstancedMesh(geo,m,NR*CN*CN);for(let i=0;i<NR*CN*CN;i++)rockI.setMatrixAt(i,M4.makeScale(0,0,0));RK=new Array(NR*CN*CN).fill(null);rockI.castShadow=q>0;rockI.receiveShadow=true;rockI.frustumCulled=false;S.add(rockI);
 /* a boulder gives way slowly when it is pushed for long */
 shove=(t,dx,dz)=>{t.x+=dx;t.z+=dz;const a=t.a;a.x=t.x;a.z=t.z;a.y=height(t.x-O.x,t.z-O.z)+a.s*.05;a.rx+=.02;rockI.setMatrixAt(t.n,M4.compose(P3.set(a.x-O.x,a.y,a.z-O.z),QT.setFromEuler(EU.set(a.rx,a.ry,a.rz)),S3.setScalar(a.s)));rockI.instanceMatrix.needsUpdate=true}};
const NR=9;let rockI=null,RK=[];
let shove=null;

/* ---------- water ---------- */
let wat=null,rings=[],ringM=null;
const water=()=>{
 const m=new T.ShaderMaterial({transparent:true,depthWrite:false,fog:true,uniforms:{...T.UniformsUtils.clone(T.UniformsLib.fog),nT:{value:waveT()},sky:{value:new T.Color(.55,.68,.78)},sunC:{value:new T.Color(1,.85,.62)}},vertexShader:`varying vec3 vP;varying float fogDepth2;
#include <fog_pars_vertex>
void main(){vec4 w=modelMatrix*vec4(position,1.);vP=w.xyz;vec4 mvPosition=viewMatrix*w;gl_Position=projectionMatrix*mvPosition;
#include <fog_vertex>
}`,fragmentShader:`uniform sampler2D nT,hT;uniform float jt,lit;uniform vec3 sky,sunC,sunW,eye;uniform vec4 carB;varying vec3 vP;
#include <common>
#include <fog_pars_fragment>
uniform vec2 oo;float tH(ivec2 i){return texelFetch(hT,((i%300)+300)%300,0).r;}
float hh(vec2 p){vec2 cc=floor(p/120.)-oo;if(cc.x<-5.||cc.x>=5.||cc.y<-5.||cc.y>=5.)return -4.;vec2 g=p/${CEL}.;ivec2 i=ivec2(floor(g));vec2 f=fract(g);float a=tH(i),b=tH(i+ivec2(1,0)),c=tH(i+ivec2(0,1)),d=tH(i+ivec2(1,1));return f.x+f.y<=1.?a+(b-a)*f.x+(c-a)*f.y:d+(c-d)*(1.-f.x)+(b-d)*(1.-f.y);}
void main(){float dep=vP.y-hh(vP.xz);if(dep<-.02)discard;vec2 cb=vP.xz-carB.xy;if(abs(cb.x*carB.w-cb.y*carB.z)<.88&&abs(cb.x*carB.z+cb.y*carB.w)<2.05)discard;vec3 V=eye-vP;float dl=length(V);V/=dl;float nf=1./(1.+dl*.018);
vec2 a=texture2D(nT,vP.xz*.11+jt*vec2(.03,.018)).xy*2.-1.,b=texture2D(nT,vP.zx*.043-jt*vec2(.014,.02)).xy*2.-1.,c=texture2D(nT,vP.xz*.37+jt*vec2(-.05,.07)).xy*2.-1.;
vec3 n=normalize(vec3((a+b*1.3+c*.5)*.11*nf,1.).xzy);float f=.03+.97*pow(1.-max(dot(n,V),0.),5.);vec3 r=reflect(-V,n);
vec3 rf=mix(vec3(.045,.062,.036),vec3(.12,.15,.095),smoothstep(.0,.16,r.y));rf=mix(rf,sky,smoothstep(.08,.5,r.y+a.x*.04));
float s=pow(max(dot(r,sunW),0.),420.)*6.+pow(max(dot(r,sunW),0.),60.)*.08;
float cl=1.-exp(-dep*.5);vec3 body=mix(vec3(.13,.15,.10),vec3(.045,.085,.075),cl);
float al=mix(.03,.42,cl)*mix(1.25,.62,clamp(V.y*1.25,0.,1.));float foam=smoothstep(.16,.0,dep)*smoothstep(.35,.75,texture2D(nT,vP.xz*.6+jt*.04).x+.25*sin(jt*1.2+vP.x*.6));
vec3 col=mix(body,rf,clamp(f*1.05,0.,1.))+sunC*s;al=max(al,clamp(f*1.3+s,0.,1.));col=mix(col,vec3(.62,.63,.55),foam*.55);al=max(al,foam*.5)*smoothstep(-.02,.05,dep);
gl_FragColor=vec4(col*lit,al);
#include <tonemapping_fragment>
#include <colorspace_fragment>
#include <fog_fragment>
}`});Object.assign(m.uniforms,{oo:U.oo,hT:U.hT,jt:U.jt,lit:U.lit,eye:U.eye,carB:U.carB,sunW:{value:SUN}});
 const g=new T.PlaneGeometry(5000,5000);g.rotateX(-Math.PI/2);wat=new T.Mesh(g,m);wat.position.y=WL;wat.renderOrder=2;S.add(wat);
 const rg=new T.PlaneGeometry(2,2);rg.rotateX(-Math.PI/2);ringM=new T.InstancedMesh(rg,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{lit:U.lit},vertexShader:'varying vec2 u;varying float a;void main(){u=uv*2.-1.;a=instanceColor.r;gl_Position=projectionMatrix*modelViewMatrix*instanceMatrix*vec4(position,1.);}'.replace('varying vec2','attribute vec3 instanceColor2;varying vec2').replace('instanceColor.r','instanceColor2.r'),fragmentShader:'uniform float lit;varying vec2 u;varying float a;void main(){float r=length(u);float k=smoothstep(.86,.93,r)*smoothstep(1.,.95,r)+.6*smoothstep(.62,.69,r)*smoothstep(.77,.71,r)+.35*smoothstep(.36,.43,r)*smoothstep(.5,.45,r);gl_FragColor=vec4(vec3(.85,.93,.95)*lit,k*a*.17);}'}),40);ringM.geometry.setAttribute('instanceColor2',new T.InstancedBufferAttribute(new Float32Array(120),3));ringM.frustumCulled=false;ringM.renderOrder=3;S.add(ringM);rings=Array.from({length:40},()=>({t:9,x:0,z:0,s:1}))};
let ri=0;const ring=(x,z,s=1)=>{Object.assign(rings[ri++%40],{t:0,x,z,s})};
const splash=(x,y,z,k)=>{ring(x,z,k);for(let i=0;i<26*k;i++)puff.add(x+rnd()*.4-.2,y+.05,z+rnd()*.4-.2,(rnd()-.5)*2.4*k,1.2+rnd()*2.8*k,(rnd()-.5)*2.4*k,.02+rnd()*.035,.5+rnd()*.4,[.86,.93,.95],.55,9)};
const ripple=dt=>{const a=ringM.geometry.attributes.instanceColor2;rings.forEach((r,i)=>{r.t+=dt;const l=clamp(r.t/1.7,0,1);M4.makeScale(l<1?.15+l*1.9*r.s:0,1,l<1?.15+l*1.9*r.s:0).setPosition(r.x,WL+.015,r.z);ringM.setMatrixAt(i,M4);a.setX(i,(1-l)**1.5)});ringM.instanceMatrix.needsUpdate=true;a.needsUpdate=true};
const depthAt=(x,z)=>WL-height(x,z);

/* ---------- things thrown up by the car: soil, torn grass, leaves ---------- */
const BIT=(()=>{let C=null,G=null,ci=0,gi=0;const c=[],g=[];
 const init=()=>{const nc=[140,260,420][q],ng=[90,190,320][q];c.length=g.length=0;ci=gi=0;const geo=new T.IcosahedronGeometry(1,1),p=geo.attributes.position;for(let i=0;i<p.count;i++){const k=.62+hsh(Math.round(p.getX(i)*50),Math.round(p.getY(i)*50+p.getZ(i)*31))*.62;p.setXYZ(i,p.getX(i)*k,p.getY(i)*k*.7,p.getZ(i)*k)}geo.computeVertexNormals();
  C=new T.InstancedMesh(geo,new T.MeshStandardMaterial({map:loadT(K.di,true),color:0xffffff,roughness:1,envMapIntensity:.2}),nc);const bl=new T.BufferGeometry();bl.setAttribute('position',new T.Float32BufferAttribute([-.018,0,0,.018,0,0,-.014,0,.12,.014,.0,.12,0,.05,.26],3));bl.setIndex([0,1,2,1,3,2,2,3,4]);bl.computeVertexNormals();G=new T.InstancedMesh(bl,new T.MeshStandardMaterial({color:0xffffff,roughness:.9,side:T.DoubleSide}),ng);
  for(const [m,l,n] of [[C,c,nc],[G,g,ng]]){m.frustumCulled=false;m.castShadow=m===C&&q>0;m.receiveShadow=true;for(let i=0;i<n;i++){l.push({t:0,on:0,x:0,y:-50,z:0,vx:0,vy:0,vz:0,a:0,b:0,wa:0,wb:0,s:0});m.setMatrixAt(i,M4.makeScale(0,0,0));m.setColorAt(i,CL.set(0x555555))}S.add(m)}};
 const put=(m,l,i,x,y,z,vx,vy,vz,s,col)=>{Object.assign(l[i],{on:1,t:0,x,y,z,vx,vy,vz,a:rnd()*6,b:rnd()*6,wa:rnd()*14-7,wb:rnd()*14-7,s});m.setColorAt(i,CL.setRGB(...col));m.instanceColor.needsUpdate=true};
 return {init,clod:(x,y,z,vx,vy,vz,s)=>{const k=.7+rnd()*.5;put(C,c,ci=(ci+1)%c.length,x,y,z,vx,vy,vz,s,[.72*k,.74*k,.7*k])},blade:(x,y,z,vx,vy,vz,s=1,lf)=>{const k=.7+rnd()*.6;put(G,g,gi=(gi+1)%g.length,x,y,z,vx,vy,vz,s,lf?[.11*k,.2*k,.045*k]:[.17*k,.24*k,.06*k])},
  step:dt=>{for(const [m,l,air] of [[C,c,0],[G,g,1]]){let any=false;l.forEach((o,i)=>{if(!o.on)return;any=true;o.t+=dt;o.vy-=(air?4.2:9.8)*dt;if(air){const f=Math.exp(-1.9*dt);o.vx*=f;o.vz*=f;o.vy=Math.max(o.vy,-1.9)}o.x+=o.vx*dt;o.y+=o.vy*dt;o.z+=o.vz*dt;o.a+=o.wa*dt;o.b+=o.wb*dt;const h=height(o.x,o.z);if(o.y<h+o.s*.3){if(h<WL){o.on=0;o.s=0;if(!air&&rnd()<.3)ring(o.x,o.z,.4)}else if(!air&&o.vy<-1.6){o.y=h+o.s*.3;o.vy*=-.28;o.vx*=.5;o.vz*=.5}else{o.y=h+(air?.02:o.s*.25);if(air)o.a=o.b=.1*(i%5);o.on=0}}m.setMatrixAt(i,M4.compose(P3.set(o.x,o.y,o.z),QT.setFromEuler(EU.set(o.a,i,o.b)),S3.setScalar(o.s)))});if(any)m.instanceMatrix.needsUpdate=true}}}})();

/* ---------- fish ---------- */
const FISH=(()=>{
 /* a real barramundi (bhetki): measured body, scales, gill plate and fin rays. Three natural tones. */
 let G0=null,TX=null;const TONE=[[1.75,1.7,1.6],[2.15,1.75,1.1],[1.5,1.56,1.58]],FORM=[[1,1],[.92,.9],[1.08,1.06]];
 const geo=()=>{if(G0)return G0;const k=window.JFISH,un=(t,A)=>{const s=atob(t),u=new Uint8Array(s.length);for(let i=0;i<s.length;i++)u[i]=s.charCodeAt(i);return new A(u.buffer)},g=new T.BufferGeometry(),at=(t,n,d)=>new T.BufferAttribute(Float32Array.from(un(t,Int16Array),v=>v/d),n);g.setAttribute('position',at(k.p,3,30000));g.setAttribute('normal',at(k.n,3,32000));g.setAttribute('uv',at(k.u,2,32000));g.setIndex(new T.BufferAttribute(un(k.i,Uint16Array),1));return G0=g};
 const maps=()=>TX??=['c','b','m'].map((n,i)=>{const t=loadT(JFISH[n],!i,false);t.flipY=false;t.anisotropy=8;return t});
 const school=(n,scene,t0)=>{const [c,b,m0]=maps();return [0,1,2].map(k=>{const m=new T.MeshStandardMaterial({map:c,normalMap:b,roughnessMap:m0,roughness:.62,metalness:.12,envMapIntensity:1.1,side:T.DoubleSide,color:new T.Color(...TONE[k])});
   /* fa: stroke of the tail, its strength, and how far the body is curved into a turn */
   m.onBeforeCompile=sh=>{sh.vertexShader='attribute vec3 fa;\nfloat fz(float z){float l=clamp((.45-z)/.9,0.,1.);return fa.y*(.012+.085*l*l)*sin(fa.x-l*4.6)+fa.z*(l-.35)*(l-.35)*.42;}\n'+sh.vertexShader.replace('#include <beginnormal_vertex>','#include <beginnormal_vertex>\n{float dz=(fz(position.z+.02)-fz(position.z-.02))/.04;objectNormal=normalize(vec3(objectNormal.x,objectNormal.y,objectNormal.z-objectNormal.x*dz));}').replace('#include <begin_vertex>','#include <begin_vertex>\ntransformed.x+=fz(position.z);')};
   const g=geo().clone();g.scale(FORM[k][0],FORM[k][1],1);g.setAttribute('fa',new T.InstancedBufferAttribute(new Float32Array(n*3),3));const o=new T.InstancedMesh(g,m,n);o.count=0;o.frustumCulled=false;scene.add(o);return o})};
 let ms=null,F=[];const E=new T.Euler(0,0,0,'YXZ');
 const spot=(x,z,r)=>{for(let i=0;i<14;i++){const a=rnd()*6.283,d=r*(.25+.75*Math.sqrt(rnd())),X=x+Math.sin(a)*d,Z=z+Math.cos(a)*d;if(depthAt(X,Z)>.55)return [X,Z]}return null};
 const init=()=>{const n=[16,34,60][q];ms=school(n,S,U.jt);F=Array.from({length:n},(_,i)=>({k:[0,0,1,2,2][i%5],s:.42+rnd()*rnd()*.8,q:rnd()*6,on:false,x:0,y:-9,z:0,h:0,v:0,tv:.5,w:0,jp:0,vy:0,p:0,t:rnd()*3,g:i/6|0}))};
 const step=dt=>{const cx=me.x,cz=me.z,ct=[0,0,0];let lead=null;for(const f of F){f.t-=dt;const dc=Math.hypot(f.x-cx,f.z-cz);
   if(!f.on||dc>75){f.on=false;if(f.t<0){f.t=.4+rnd();const s=lead&&lead.g===f.g&&lead.on?[lead.x+rnd()*2-1,lead.z+rnd()*2-1]:spot(cx,cz,60);if(s&&depthAt(...s)>.5){f.on=true;f.x=s[0];f.z=s[1];f.y=WL-.3;f.h=rnd()*6.283;f.v=.5;f.t=2+rnd()*9}}if(!f.on)continue}
   if(!lead||lead.g!==f.g)lead=f;
   if(f.jp){f.vy-=9.81*dt;f.y+=f.vy*dt;f.x+=Math.sin(f.h)*f.v*dt;f.z+=Math.cos(f.h)*f.v*dt;f.p=Math.atan2(f.vy,f.v);if(f.y<WL&&f.vy<0){f.jp=0;splash(f.x,WL,f.z,1+f.s*.6);if(dc<30)thud(.06);f.y=WL-.1;f.t=5+rnd()*14}}
   else{const dep=depthAt(f.x,f.z),L=1.3+f.v*.5,ah=depthAt(f.x+Math.sin(f.h)*L,f.z+Math.cos(f.h)*L);let tw=(vn(f.x*.35+f.g*9,wT*.25)-.5)*1.7;f.tv=.35+vn(wT*.3,f.g*5+f.k)*.8;
    if(lead!==f&&lead.on&&!lead.jp){const dx=lead.x-f.x,dz=lead.z-f.z,d=Math.hypot(dx,dz);if(d<14&&d>1)tw+=wrapA(Math.atan2(dx,dz)-f.h)*.7}
    if(dc<4.5){tw=wrapA(Math.atan2(f.x-cx,f.z-cz)-f.h)*4;f.tv=3.4}
    if(ah<.5){const l=depthAt(f.x+Math.sin(f.h+1)*L,f.z+Math.cos(f.h+1)*L),r=depthAt(f.x+Math.sin(f.h-1)*L,f.z+Math.cos(f.h-1)*L);tw=(l>r?1:-1)*3.4;f.tv=Math.min(f.tv,.8)}
    f.w=mix(f.w,tw,1-Math.exp(-5*dt));f.h=wrapA(f.h+f.w*dt);f.v=mix(f.v,f.tv,1-Math.exp(-2.5*dt));const nx=f.x+Math.sin(f.h)*f.v*dt,nz=f.z+Math.cos(f.h)*f.v*dt;if(depthAt(nx,nz)>.3){f.x=nx;f.z=nz}else f.h=wrapA(f.h+2.5*dt);
    const ty=WL-clamp(dep*(.12+.22*vn(f.g*3+1,wT*.12)),.12,.6);f.p=clamp((ty-f.y)*.6,-.35,.35);f.y=mix(f.y,ty,1-Math.exp(-1.4*dt));
    if(f.t<0&&dep>.8&&f.s>.5){f.jp=1;f.v=1.6+rnd()*1.4;f.vy=3.3+rnd()*2.1;f.y=WL;splash(f.x,WL,f.z,.7+f.s*.4)}else if(f.y>WL-.2&&rnd()<dt*.12)ring(f.x,f.z,.45)}
   const o=ms[f.k],i=ct[f.k]++;M4.compose(P3.set(f.x,f.y,f.z),QT.setFromEuler(E.set(-f.p,f.h,f.jp?Math.sin(wT*9)*.35:-f.w*.12)),S3.setScalar(f.s));o.setMatrixAt(i,M4);f.q+=dt*(f.jp?21:(3.2+f.v*5.2)/Math.sqrt(f.s));o.geometry.attributes.fa.setXYZ(i,f.q,f.jp?1.5:clamp(.45+f.v*.45,.4,1.5),f.jp?Math.sin(f.q*.5)*.5:clamp(-f.w*.4,-.8,.8))}
  ms.forEach((o,k)=>{o.count=ct[k];o.instanceMatrix.needsUpdate=true;o.geometry.attributes.fa.needsUpdate=true})};
 /* bigger fish that leap out of the sea beside the coast roads */
 let sm3=null,L=[],lt=0;const sea=(grp,g,x0,y0,fw)=>{if(!window.JFISH)return;if(!sm3){sm3=school(9,grp,U.jt);L=Array.from({length:9},(_,i)=>({on:false,t:i*.5,k:i%3}))}const now=clock,dt=clamp(now-lt,0,.05);lt=now;U.jt.value=now;if(x0==null){for(const o of sm3)o.visible=false;return}const c=[0,0,0];
  for(const f of L){f.t-=dt;if(!f.on){if(f.t<0){f.on=true;f.s=1.5+rnd()*1.3;f.x=x0-rnd()*26;f.z=g+25+rnd()*110;f.h=(rnd()<.5?.3:2.7)+rnd()*.4;f.v=5+rnd()*3;f.vy=6+rnd()*2.4;f.y=y0-.3;if(fw)for(let i=0;i<9;i++)puff.add(f.x+rnd()-.5,y0+.1,f.z+rnd()-.5,rnd()*3-1.5,2+rnd()*3,rnd()*3-1.5,.22,.7,[.9,.95,.97],.6,9)}continue}
   f.vy-=9.81*dt;f.y+=f.vy*dt;f.x+=Math.sin(f.h)*f.v*dt*.35;f.z+=Math.cos(f.h)*f.v*dt;if(f.y<y0-.5&&f.vy<0){f.on=false;f.t=.8+rnd()*3.5;if(fw)for(let i=0;i<14;i++)puff.add(f.x+rnd()-.5,y0+.1,f.z+rnd()-.5,rnd()*4-2,2.5+rnd()*3.5,rnd()*4-2,.25,.8,[.9,.95,.97],.6,9);continue}
   const i=c[f.k]++;M4.compose(P3.set(f.x,f.y,f.z),QT.setFromEuler(E.set(-Math.atan2(f.vy,f.v),f.h,Math.sin(now*7+f.x)*.25)),S3.setScalar(f.s));sm3[f.k].setMatrixAt(i,M4);sm3[f.k].geometry.attributes.fa.setXYZ(i,now*17+f.s*9,1.5,Math.sin(now*9+f.s*5)*.5)}
  sm3.forEach((o,k)=>{o.visible=true;o.count=c[k];o.instanceMatrix.needsUpdate=true;o.geometry.attributes.fa.needsUpdate=true})};
 return {init,step,sea,seaN:()=>L.filter(f=>f.on).length,geo,school,list:()=>F}})();

/* ---------- light through the leaves, dust, falling leaves, birds, flags ---------- */
let motes=null,leaves=null,shafts=null;const LV=[];
const air=()=>{const n=[350,800,1300][q],p=new Float32Array(n*3),r=R2(33);for(let i=0;i<n;i++){p[i*3]=r()*40;p[i*3+1]=r()*9;p[i*3+2]=r()*40}const g=new T.BufferGeometry();g.setAttribute('position',new T.BufferAttribute(p,3));const dot=tex(cv(32,32,c=>{const gr=c.createRadialGradient(16,16,0,16,16,16);gr.addColorStop(0,'rgba(255,244,214,1)');gr.addColorStop(1,'rgba(255,244,214,0)');c.fillStyle=gr;c.fillRect(0,0,32,32)}));const m=new T.PointsMaterial({map:dot,size:.05,transparent:true,opacity:.5,depthWrite:false});
 m.onBeforeCompile=sh=>{sh.uniforms.t=U.jt;sh.uniforms.eye=U.eye;sh.vertexShader='uniform float t;uniform vec3 eye;\n'+sh.vertexShader.replace('#include <begin_vertex>','vec3 transformed=position;transformed.x+=t*.45+sin(t*.7+position.z)*.6;transformed.z+=t*.2+cos(t*.6+position.x)*.6;transformed.y+=sin(t*.9+position.x*2.)*.35;transformed.xz=mod(transformed.xz-eye.xz,40.)-20.+eye.xz;transformed.y+=eye.y-3.5;')};m.customProgramCacheKey=()=>'jgmote';motes=new T.Points(g,m);motes.frustumCulled=false;S.add(motes);
 const lg=new T.BufferGeometry();lg.setAttribute('position',new T.Float32BufferAttribute([0,0,.09,.045,.012,0,0,0,-.09,-.045,.012,0],3));lg.setIndex([0,1,2,0,2,3]);lg.computeVertexNormals();const nl=[40,90,150][q];leaves=new T.InstancedMesh(lg,new T.MeshLambertMaterial({color:0xffffff,side:T.DoubleSide}),nl);leaves.frustumCulled=false;const C=[0x6f8a35,0x9d8a3a,0x6a5026,0x4d6a28];LV.length=0;for(let i=0;i<nl;i++){leaves.setColorAt(i,CL.set(C[i%4]));LV.push({x:r()*36,y:r()*10,z:r()*36,p:r()*6.28,v:.5+r()*.6})}S.add(leaves);
 /* soft beams of sun between the trunks */
 if(q){const b=new T.InstancedBufferGeometry();b.setAttribute('position',new T.Float32BufferAttribute([-.5,0,0,.5,0,0,.5,1,0,-.5,1,0],3));b.setAttribute('uv',new T.Float32BufferAttribute([0,0,1,0,1,1,0,1],2));b.setIndex([0,1,2,0,2,3]);const n=q>1?46:26,a=new Float32Array(n*4);for(let i=0;i<n;i++)a.set([r()*90,r()*90,.8+r()*2.2,r()],i*4);b.setAttribute('ia',new T.InstancedBufferAttribute(a,4));b.instanceCount=n;
  const sm2=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,side:T.DoubleSide,uniforms:{eye:U.eye,jt:U.jt,lit:U.lit,hT:U.hT,spl:U.spl,sunW:{value:SUN}},vertexShader:`attribute vec4 ia;uniform vec3 eye,sunW;uniform float jt;uniform sampler2D spl;varying vec2 u;varying float k;uniform sampler2D hT;
void main(){u=uv;vec2 b=ia.xy+90.*floor((eye.xz-ia.xy)/90.+.5);float y=texelFetch(hT,((ivec2(floor(b/${CEL}.))%300)+300)%300,0).r;vec3 p0=vec3(b.x,y,b.y),s=normalize(sunW);vec3 V=normalize(eye-p0);vec3 sd=normalize(cross(s,V));vec3 p=p0+s*position.y*(15.+ia.w*8.)+sd*position.x*ia.z*(.55+.6*position.y);
 float d=length(b-eye.xz);k=smoothstep(7.,16.,d)*smoothstep(45.,30.,d)*texture2D(spl,b/1200.).a*(.55+.45*sin(jt*.35+ia.w*20.));gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,fragmentShader:'uniform float lit;varying vec2 u;varying float k;void main(){float a=pow(sin(u.x*3.14159),2.)*smoothstep(0.,.25,u.y)*smoothstep(1.,.5,u.y);gl_FragColor=vec4(vec3(1.,.9,.66)*a*k*.045*lit,1.);}'});shafts=new T.Mesh(b,sm2);shafts.frustumCulled=false;shafts.renderOrder=4;S.add(shafts)}};
const BM=new T.Matrix4(),BQ=new T.Quaternion(),BE=new T.Euler(),BP=new T.Vector3(),B1=new T.Vector3(1,1,1);
const breeze=dt=>{const ex=cam.position.x,ez=cam.position.z,wrap=(v,e)=>((v-e)%36+36)%36-18+e;LV.forEach((l,i)=>{l.y-=l.v*dt;const x=wrap(l.x+wT*.7+Math.sin(wT*1.3+l.p)*.9,ex),z=wrap(l.z+wT*.3+Math.cos(wT*1.1+l.p)*.9,ez),g=height(x,z);if(l.y<0)l.y+=10;leaves.setMatrixAt(i,BM.compose(BP.set(x,g+l.y,z),BQ.setFromEuler(BE.set(wT*2.2+l.p,l.p+wT,Math.sin(wT*3+l.p))),B1))});leaves.instanceMatrix.needsUpdate=true};
const scenery=()=>{ridges=[];{const n=240,P=[],I=[];for(let i=0;i<=n;i++){const a=i/n*6.283,h=330*(.35+vn(Math.cos(a)*3+9,Math.sin(a)*3)*.8+vn(Math.cos(a)*9,Math.sin(a)*9+9)*.25);P.push(Math.sin(a)*2700,-30,Math.cos(a)*2700,Math.sin(a)*2700,h,Math.cos(a)*2700);if(i<n){const b=i*2;I.push(b,b+1,b+2,b+1,b+3,b+2)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setIndex(I);const o=new T.Mesh(g,new T.MeshBasicMaterial({color:0x6d8686,fog:false,side:T.DoubleSide}));o.frustumCulled=false;o.userData.c=0x7d9496;ridges.push(o);S.add(o)}
 const pole=cyl(.06,.08,6,6),cloth=new T.PlaneGeometry(2,1.2,6,1);cloth.translate(1,0,0);flags=Array.from({length:9},(_,i)=>{const g=new T.Group(),p=new T.Mesh(pole,mat({color:0xd9d4c8,roughness:.6}));p.position.y=3;p.castShadow=true;const f=new T.Mesh(cloth,mat({color:0xc4251b,roughness:.8,side:T.DoubleSide}));f.position.y=5.3;g.add(p,f);g.visible=false;S.add(g);return {g,f,i,k:null}});
 {const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute([0,0,.25,1.1,0,-.2,0,0,-.15,0,0,.25,0,0,-.15,-1.1,0,-.2],3));flock=new T.InstancedMesh(g,new T.MeshBasicMaterial({color:0x14161a,side:T.DoubleSide}),24);flock.frustumCulled=false;S.add(flock)}};
const build=()=>{built=true;q=clamp(opt.q|0,0,2);K=window.JKIT;S.clear();down=[];const sk=new T.Mesh(sky.geometry,skyM);sk.frustumCulled=false;sk.renderOrder=-1;S.add(sk);S.userData.sky=sk;S.fog=new T.Fog(0xb9c4c1,70,[950,1700,2300][q]);
 gpu=false;kitC=null;kitG=null;school=null;HS=null;jobs.length=0;farC=farJob=null;ground();RUT.init();kinds();pictures();cover();rocks();water();BIT.init();FISH.init();air();scenery();houses();TF.init();for(const c of TF.list())S.add(c.m.g);R.initTexture(splat);R.initTexture(bioT);gpu=true;
 const su=new T.DirectionalLight(0xffe2b8,3.6),he=new T.HemisphereLight(0xbfd8ee,0x4a5232,.8),bm=new T.SpotLight(0xfff0d2,0,190,.42,.75,1.7);su.castShadow=true;su.shadow.mapSize.set([1024,2048,2048][q],[1024,2048,2048][q]);{const c=su.shadow.camera,w=[26,34,44][q];c.left=c.bottom=-w;c.right=c.top=w;c.near=10;c.far=260;su.shadow.bias=-.0005;su.shadow.normalBias=.06}S.add(su,su.target,he,bm,bm.target);Object.assign(S.userData,{su,he,bm});mmap()};
/* ---------- other cars on the roads ---------- */
const TF=(()=>{const L=[];let made=false;const COL9=['#d9dcdd','#2f4a63','#8a1f1c','#c9a13a','#3c3f42','#6b7f4a','#e6e2d6'];
 const init=()=>{if(made)return;made=true;[6,5,2,4,6,5,2].slice(0,[3,5,7][q]).forEach((k,i)=>{try{const m=makeCar(k,COL9[i],[31,8,64,19,55,72,12][i],true);m.g.visible=false;m.g.traverse(o=>{if(o.isMesh&&q<2)o.castShadow=o.castShadow&&i<3});L.push({m,on:false,t:i*.4,x:0,z:0,h:0,v:0,s:0,e:null,d:1})}catch(e){}})};
 const at=(e,s,o)=>{let i=1;const l=e.L;let a=0,b=l.length-1;while(b-a>1){i=(a+b)>>1;if(l[i]<=s)a=i;else b=i}const f=clamp((s-l[a])/(l[b]-l[a]||1),0,1),P=e.P;o.x=mix(P[a*2],P[b*2],f);o.z=mix(P[a*2+1],P[b*2+1],f);const L2=Math.hypot(P[b*2]-P[a*2],P[b*2+1]-P[a*2+1])||1;o.dx=(P[b*2]-P[a*2])/L2;o.dz=(P[b*2+1]-P[a*2+1])/L2;return o},T1={};
 const place=c=>{at(c.e,c.s,T1);const dx=T1.dx*c.d,dz=T1.dz*c.d,sd=(WD.E.rh?1:-1)*-((c.e.st?3.4:2.7)+(c.sh||0));const hx=dz*-sd*-1,hz=dx*sd*-1;return [T1.x+hx,T1.z+hz,Math.atan2(dx,dz)]};
 const step=dt=>{if(!L.length)return;const X=me.x+O.x,Z=me.z+O.z;for(const c of L){if(!c.on){c.t-=dt;if(c.t>0)continue;c.t=.7;const R=ctx(Math.floor(X/120),Math.floor(Z/120)).R;if(!R.length)continue;const s=R[rnd()*R.length|0],e=WD.E[s[4]],d=Math.hypot((s[0]+s[2])/2-X,(s[1]+s[3])/2-Z);if(d<130||d>430)continue;if(L.some(o=>o.on&&o.e===e&&Math.abs(o.s-e.L[s[5]])<45))continue;Object.assign(c,{on:true,e,s:e.L[s[5]]+3,d:rnd()<.5?1:-1,v:12,stop:0});const [x,z,h]=place(c);c.x=x;c.z=z;c.h=h;c.m.g.visible=true;S.add(c.m.g)}
   const fx=Math.sin(c.h),fz=Math.cos(c.h),len=c.e.L[c.e.L.length-1];let tv=c.e.st?10:19;if(c.s*c.d>(c.d>0?len-60:-60))tv=9;const see=(x,z,v)=>{const a=(x-c.x)*fx+(z-c.z)*fz,b=Math.abs((x-c.x)*fz-(z-c.z)*fx);if(a>0&&a<7+c.v*1.3&&b<2.3)tv=Math.min(tv,Math.max(0,a<7?0:v*.9))};see(X,Z,Math.max(0,me.vx*fx+me.vz*fz));for(const o of L)if(o!==c&&o.on)see(o.x,o.z,Math.max(0,o.v*(Math.sin(o.h)*fx+Math.cos(o.h)*fz)));/* pulls over for someone who comes the wrong way or leans on it */
   {const a=(X-c.x)*fx+(Z-c.z)*fz,b=Math.abs((X-c.x)*fz-(Z-c.z)*fx),on2=a>-3&&a<34&&b<2.6&&Math.cos(me.h-c.h)<.3||c.tc>.6;c.sh=mix(c.sh||0,on2?(c.e.st?3.2:3.4):0,1-Math.exp(-(on2?2.6:.7)*dt));c.tc=Math.max(0,(c.tc||0)-dt*.35);if(on2&&tv<4&&a>4)tv=4}if(c.stop>0){c.stop-=dt;tv=0}
   c.v+=clamp(tv-c.v,-9*dt,3*dt);c.s+=c.d*c.v*dt;if(c.s>len||c.s<0){const nd=c.d>0?c.e.nb:c.e.na,l=(WD.node.get(nd)||[]).filter(a=>a[0]!==c.e);if(!l.length){c.d*=-1;c.s=clamp(c.s,0,len)}else{const st=l.find(a=>a[0].st),[e,d]=st&&rnd()<.6?st:l[rnd()*l.length|0];c.e=e;c.d=d;c.s=d>0?.1:e.L[e.L.length-1]-.1}}
   const [x,z,h]=place(c),k=1-Math.exp(-6*dt);c.x+=Math.sin(c.h)*c.v*dt;c.z+=Math.cos(c.h)*c.v*dt;c.x=mix(c.x,x,k);c.z=mix(c.z,z,k);c.h=wrapA(c.h+wrapA(h-c.h)*k);const D=Math.hypot(c.x-X,c.z-Z);if(D>520){c.on=false;c.m.g.visible=false;c.t=.5;continue}
   const lx=c.x-O.x,lz=c.z-O.z,y=height(lx,lz),f=height(lx+fx*1.4,lz+fz*1.4),b=height(lx-fx*1.4,lz-fz*1.4);c.m.g.position.set(lx,y+.05,lz);c.m.g.rotation.set(-Math.atan2(f-b,2.8),c.h,0,'YXZ');for(const [a,w] of c.m.wh)w.rotation.x+=c.v*dt/c.m.k.WR}};
 /* touching another car */
 const touch=(c,s,k)=>{const X=c.x+O.x,Z=c.z+O.z;for(const o of L){if(!o.on||Math.hypot(o.x-X,o.z-Z)>7||Math.abs(o.m.g.position.y-c.y)>2)continue;const fx=Math.sin(o.h),fz=Math.cos(o.h);for(const lz of [1.4,0,-1.4]){const px=X+s*lz,pz=Z+k*lz,dx=px-o.x,dz=pz-o.z,a=clamp(dx*fx+dz*fz,-1.5,1.5),nx=dx-fx*a,nz=dz-fz*a,d=Math.hypot(nx,nz);if(d<1.75&&d>1e-3){const p=-((c.vx-fx*o.v)*nx+(c.vz-fz*o.v)*nz)/d;push(c,nx/d,nz/d,1.75-d,s,k);o.tc=Math.min(3,(o.tc||0)+.02);if(o.tc>2.6){o.x-=nx/d*.03;o.z-=nz/d*.03}if(p>2){o.stop=2.5;o.v*=.4}}}}};
 return {init,step,touch,list:()=>L,reset:()=>{for(const c of L){c.on=false;c.m.g.visible=false;c.t=rnd()}},shift(){}}})();
/* ---------- the round map in the corner and the map of the whole Earth ---------- */
const mmap=()=>{if(mmc)return;mmc=document.createElement('canvas');mmc.id='jmap';mmc.width=mmc.height=220;mmc.setAttribute('role','button');mmc.setAttribute('aria-label','World map');document.body.appendChild(mmc);mmc.addEventListener('pointerdown',e=>{e.stopPropagation();e.preventDefault();MAP.open()})};
const drawMap=()=>{const g=mmc.getContext('2d'),X=me.x+O.x,Z=me.z+O.z,k=.42;g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,220,220);g.save();g.beginPath();g.arc(110,110,106,0,7);g.clip();g.fillStyle='#5f8f55';g.fillRect(0,0,220,220);g.translate(110,110);g.rotate(me.h-Math.PI);g.scale(k,k);
 {const t=mod(X,1200),u=mod(Z,1200);g.save();g.translate(-t,-u);g.scale(6,6);for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++)g.drawImage(mmP,a*200,b*200);g.restore()}
 const c=ctx(Math.floor(X/120),Math.floor(Z/120));g.lineCap='round';for(const [w,col] of [[15,'#6d5b39'],[10,'#ffe08a']]){g.strokeStyle=col;g.lineWidth=w;g.beginPath();for(const s of c.R){g.moveTo(s[0]-X,s[1]-Z);g.lineTo(s[2]-X,s[3]-Z)}g.stroke()}
 for(const o of c.C){g.fillStyle='rgba(120,126,134,.92)';g.fillRect(o.x-X-120,o.z-Z-300,240,600);g.fillStyle='#ffe08a';g.fillRect(o.x-X-8,o.z-Z-300,16,600);g.fillStyle='#d9a066';g.fillRect(o.x-X+14,o.z-Z+326,94,90)}
 for(const t of TF.list())if(t.on){g.fillStyle='#fff';g.beginPath();g.arc(t.x-X,t.z-Z,7,0,7);g.fill()}g.restore();
 for(const o of c.C){const dx=o.x-X,dz=o.z-Z,a=me.h-Math.PI,x=(dx*Math.cos(a)-dz*Math.sin(a))*k,y=(dx*Math.sin(a)+dz*Math.cos(a))*k,d=Math.hypot(x,y),f=d>84?84/d:1;g.font='700 17px Saira,sans-serif';g.textAlign='center';g.lineWidth=4;g.strokeStyle='rgba(0,0,0,.75)';g.strokeText(o.n,110+x*f,116+y*f);g.fillStyle='#fff';g.fillText(o.n,110+x*f,116+y*f)}
 g.strokeStyle='rgba(255,255,255,.85)';g.lineWidth=4;g.beginPath();g.arc(110,110,106,0,7);g.stroke();g.fillStyle='#2f7dff';g.strokeStyle='#fff';g.lineWidth=3;g.beginPath();g.moveTo(110,94);g.lineTo(121,122);g.lineTo(110,116);g.lineTo(99,122);g.closePath();g.fill();g.stroke()};
const MAP=(()=>{let el=null,cv0=null,g=null,base=null,cx=0,cz=0,z=1,sel=null,on=false,raf=0,W0=0,H0=0,dpr=1;const tr=s=>I18N.tr(s);
 /* the picture of all countries: soft colours, darker borders, blue sea */
 const paint=()=>{const {W:w,H:h,id,ld}=WD,c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d'),P=[[214,232,196],[245,222,179],[232,205,214],[205,220,236],[244,236,186],[214,205,232],[200,230,222],[240,210,190]];for(let y=0;y<h;y+=64){const n=Math.min(64,h-y),im=x.createImageData(w,n),d=im.data;for(let j=0;j<n;j++)for(let i=0;i<w;i++){const k=(y+j)*w+i,o=(j*w+i)*4,v=id[k],l=ld[k]>124&&v;let c3=l?P[(v*5+(v>>3))%8]:[152,199,226];if(l){const a=id[k+1],b=id[k+w];if(a&&a!==v&&i<w-1||b&&b!==v)c3=[122,104,120]}else if(ld[k]>40)c3=[176,214,234];d[o]=c3[0];d[o+1]=c3[1];d[o+2]=c3[2];d[o+3]=255}x.putImageData(im,0,y)}return c};
 const sx=x=>(x/1000-cx)*z+W0/2,sy=v=>(v/1000-cz)*z+H0/2;
 const draw=()=>{raf=0;if(!on)return;const s=z/8;g.setTransform(dpr,0,0,dpr,0,0);g.fillStyle='#98c7e2';g.fillRect(0,0,W0,H0);g.imageSmoothingEnabled=z<26;for(const o of [-360,0,360])g.drawImage(base,sx((o-180)*1000),sy(-84000),WD.W*s,WD.H*s);
  const x0=(cx-W0/2/z)*1000,x1=(cx+W0/2/z)*1000,z0=(cz-H0/2/z)*1000,z1=(cz+H0/2/z)*1000;
  if(z>9){g.lineCap=g.lineJoin='round';g.strokeStyle='#6fb1d6';for(const [nm,rk,o] of WD.w.river){let x=o[0]*10,y=-o[1]*10;if(z<18&&rk>4)continue;g.lineWidth=Math.max(1,(rk<3?.05:.032)*z);g.beginPath();g.moveTo(sx(x),sy(y));let any=false;for(let i=2;i<o.length;i+=2){x+=o[i]*10;y-=o[i+1]*10;if(x>x0&&x<x1&&y>z0&&y<z1)any=true;g.lineTo(sx(x),sy(y))}if(any)g.stroke()}
   for(const [w,col] of [[Math.max(2.4,z*.035),'#c98f3c'],[Math.max(1.2,z*.022),'#ffe08a']]){if(z<14&&col==='#ffe08a')continue;g.strokeStyle=col;g.lineWidth=z<14?1:w;g.beginPath();for(const e of WD.E){if(Math.max(e.a.x,e.b.x)<x0-500||Math.min(e.a.x,e.b.x)>x1+500||Math.max(e.a.z,e.b.z)<z0-900||Math.min(e.a.z,e.b.z)>z1+900)continue;const st=z>40?2:z>20?6:18,P=e.P;g.moveTo(sx(P[0]),sy(P[1]));for(let i=2;i<P.length-2;i+=st)g.lineTo(sx(P[i]),sy(P[i+1]));g.lineTo(sx(P[P.length-2]),sy(P[P.length-1]))}g.stroke()}}
  const used=[],fit=(x,y,w,h)=>{for(const u of used)if(Math.abs(u[0]-x)<(u[2]+w)/2&&Math.abs(u[1]-y)<(u[3]+h)/2)return false;used.push([x,y,w,h]);return true};g.textAlign='center';g.textBaseline='middle';
  const label=(t,x,y,f,col,wt=700)=>{g.font=`${wt} ${f}px Saira,"Noto Sans Bengali",sans-serif`;const w=g.measureText(t).width+8;if(!fit(x,y,w,f+5))return false;g.lineWidth=3;g.strokeStyle='rgba(255,255,255,.9)';g.strokeText(t,x,y);g.fillStyle=col;g.fillText(t,x,y);return true};
  if(z<70)WD.w.label.map((l,i)=>[l,i]).sort((a,b)=>b[0][2]-a[0][2]).forEach(([l,i])=>{const x=sx(l[0]*10),y=sy(-l[1]*10);if(l[2]*z*z<900||x<-60||x>W0+60||y<0||y>H0)return;label(WD.names[i],x,y,clamp(Math.sqrt(l[2])*z*.012,11,22),'#4a3d5c',800)});
  if(z>7)for(const c of WD.city){const x=sx(c.x),y=sy(c.z);if(x<-20||x>W0+20||y<-20||y>H0+20)continue;if(z<16&&!c.cap&&c.pop<3000)continue;if(z<26&&!c.cap&&c.pop<700)continue;g.beginPath();g.arc(x,y,c.cap?4.5:3.2,0,7);g.fillStyle=c.cap?'#c4251b':'#26323a';g.fill();g.lineWidth=1.5;g.strokeStyle='#fff';g.stroke();label(c.n,x,y-11,c.cap?13:12,'#1d262c',600)}
  if(sel){const x=sx(sel.x),y=sy(sel.z);g.fillStyle='#e8412c';g.strokeStyle='#fff';g.lineWidth=2;g.beginPath();g.arc(x,y-20,9,Math.PI*.85,Math.PI*2.15);g.lineTo(x,y);g.closePath();g.fill();g.stroke();g.fillStyle='#fff';g.beginPath();g.arc(x,y-20,3.4,0,7);g.fill()}
  {const x=sx(me.x+O.x),y=sy(me.z+O.z);g.save();g.translate(x,y);g.fillStyle='rgba(47,125,255,.22)';g.beginPath();g.arc(0,0,20,0,7);g.fill();g.rotate(Math.PI-me.h);g.fillStyle='#2f7dff';g.strokeStyle='#fff';g.lineWidth=2.5;g.beginPath();g.moveTo(0,-13);g.lineTo(9,10);g.lineTo(0,5);g.lineTo(-9,10);g.closePath();g.fill();g.stroke();g.restore()}};
 const ask=()=>{raf||=requestAnimationFrame(draw)},lim=()=>{z=clamp(z,Math.max(W0/360,2.2),220);cz=clamp(cz,-84,58);if(cx>180)cx-=360;if(cx<-180)cx+=360};
 const pick=(c)=>{sel=c;const b=el.querySelector('.wmc');b.hidden=!c;if(c){el.querySelector('.wmn').textContent=c.n;el.querySelector('.wmk').textContent=WD.names[c.c-1]+'  ·  '+Math.round(Math.hypot(c.x-me.x-O.x,c.z-me.z-O.z)/100)/10+' km';
  const nf=k=>k>=1e6?(k/1e6).toFixed(2)+' B':k>=1000?(k/1000).toFixed(1)+' M':k>0?k+' K':'\u2013',I=WD.w.info[c.c-1]||[0,''],own=WD.city.filter(o=>o.c===c.c),cp=own.find(o=>o.cap),L=[['City population',nf(c.pop)],['Capital',cp?cp.n:'\u2013'],['Country population',nf(I[0])],['Continent',tr(I[1])],['Cities on the map',own.length],['Visited',tr(WD.vis.has(c.c)?'Yes':'Not yet')]];el.querySelector('.wmd').replaceChildren(...L.map(([a,v])=>{const d=document.createElement('div'),s=document.createElement('span'),w=document.createElement('b');s.textContent=tr(a);w.textContent=v;d.append(s,w);return d}))}ask()};
 const find=t=>{t=t.trim().toLowerCase();if(!t)return null;const N=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');t=N(t);let c=WD.city.find(o=>N(o.n)===t);if(!c){const i=WD.names.findIndex(n=>N(n)===t),k=i<0?WD.names.findIndex(n=>N(n).startsWith(t)):i;if(k>=0)c=WD.city.filter(o=>o.c===k+1).sort((a,b)=>b.cap-a.cap||b.pop-a.pop)[0]}return c||WD.city.find(o=>N(o.n).startsWith(t))||null};
 const make=()=>{el=document.createElement('div');el.id='wmap';el.hidden=true;el.innerHTML='<canvas></canvas><div class="wmt"><input type="search" enterkeyhint="search" list="wml" autocomplete="off"><datalist id="wml"></datalist><button type="button" class="wmx" aria-label="Close"><svg viewBox="0 0 24 24"><path d="M5 5l14 14M19 5L5 19" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" fill="none"/></svg></button></div><div class="wmz"><button type="button" data-z="1.7">+</button><button type="button" data-z=".59">\u2212</button><button type="button" data-z="0" aria-label="My place"><svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="4" fill="currentColor"/><path d="M12 2v4M12 18v4M2 12h4M18 12h4" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/></svg></button></div><div class="wmc" hidden><div><b class="wmn"></b><span class="wmk"></span></div><button type="button" class="wmg"></button><div class="wmd"></div></div><p class="wmo">Natural Earth</p>';document.body.appendChild(el);cv0=el.firstChild;g=cv0.getContext('2d');
  el.querySelector('#wml').innerHTML=[...WD.names,...WD.city.filter(c=>c.pop>400||c.cap).map(c=>c.n)].map(n=>`<option value="${n.replace(/"/g,'')}">`).join('');const inp9=el.querySelector('input');inp9.addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter')inp9.blur()});inp9.addEventListener('keyup',e=>e.stopPropagation());inp9.addEventListener('change',()=>{const c=find(inp9.value);if(!c){toast(tr('Place not found'));return}cx=c.x/1000;cz=c.z/1000;z=Math.max(z,34);lim();pick(c)});
  el.querySelector('.wmx').onclick=close;el.querySelector('.wmg').onclick=()=>{const c=sel;close();if(c)goTo(c)};for(const b of el.querySelectorAll('[data-z]'))b.onclick=()=>{const f=+b.dataset.z;if(f)z*=f;else{cx=(me.x+O.x)/1000;cz=(me.z+O.z)/1000;z=Math.max(z,40)}lim();ask()};
  const pt=new Map();let mv=0,d0=0;cv0.addEventListener('pointerdown',e=>{cv0.setPointerCapture?.(e.pointerId);pt.set(e.pointerId,[e.clientX,e.clientY]);if(pt.size===1)mv=0;d0=0});cv0.addEventListener('pointermove',e=>{const p=pt.get(e.pointerId);if(!p)return;const dx=e.clientX-p[0],dy=e.clientY-p[1];p[0]=e.clientX;p[1]=e.clientY;mv+=Math.abs(dx)+Math.abs(dy);cx-=dx/z/pt.size;cz-=dy/z/pt.size;if(pt.size===2){const [a,b]=[...pt.values()],d=Math.hypot(a[0]-b[0],a[1]-b[1]);if(d0){const mx=(a[0]+b[0])/2-W0/2,my=(a[1]+b[1])/2-H0/2,z1=clamp(z*d/d0,Math.max(W0/360,2.2),220);cx+=mx/z-mx/z1;cz+=my/z-my/z1;z=z1}d0=d}lim();ask()});
  const up=e=>{const had=pt.delete(e.pointerId);if(!had||pt.size||mv>9||e.type==='pointercancel')return;const X=(cx+(e.clientX-W0/2)/z)*1000,Z=(cz+(e.clientY-H0/2)/z)*1000;let b=1e9,c=null;for(const o of WD.city){const d=Math.hypot(o.x-X,o.z-Z)*(o.cap?.8:1);if(d<b){b=d;c=o}}const k=cidAt(X,Z);if(k&&(!c||b/1000*z>34)){const l=WD.city.filter(o=>o.c===k).sort((a,q9)=>Math.hypot(a.x-X,a.z-Z)-Math.hypot(q9.x-X,q9.z-Z))[0];c=l||c}else if(b/1000*z>60)c=null;pick(c)};cv0.addEventListener('pointerup',up);cv0.addEventListener('pointercancel',up);cv0.addEventListener('wheel',e=>{e.preventDefault();const f=Math.exp(-e.deltaY*.0015),mx=e.clientX-W0/2,my=e.clientY-H0/2,z1=clamp(z*f,Math.max(W0/360,2.2),220);cx+=mx/z-mx/z1;cz+=my/z-my/z1;z=z1;lim();ask()},{passive:false});addEventListener('resize',()=>on&&size2())};
 const size2=()=>{W0=innerWidth;H0=innerHeight;dpr=Math.min(2,devicePixelRatio||1);cv0.width=W0*dpr;cv0.height=H0*dpr;lim();ask()};
 let was=false;const open=()=>{if(on||!WD)return;if(!el)make();base??=paint();el.querySelector('input').placeholder=tr('Search a country or city');el.querySelector('.wmg').textContent=tr('Go there');on=true;was=paused;paused=true;clear();el.hidden=false;cx=(me.x+O.x)/1000;cz=(me.z+O.z)/1000;z=innerWidth<innerHeight?20:26;pick(null);size2()};
 const close=()=>{if(!on)return;on=false;el.hidden=true;paused=was;last=performance.now()};
 return {open,close,find,get on(){return on},draw,view:(x,y,k)=>{cx=x;cz=-y;z=k;lim();draw()}}})();
/* ---------- moving about the Earth ---------- */
const rebase=()=>{let dx=0,dz=0;if(Math.abs(me.x)>2600)dx=Math.round(me.x/4800)*4800;if(Math.abs(me.z)>2600)dz=Math.round(me.z/4800)*4800;const wrapX=me.x+O.x>180000?-360000:me.x+O.x<-180000?360000:0;if(!dx&&!dz&&!wrapX)return;O.x+=dx;O.z+=dz;if(wrapX){O.x+=wrapX;for(const s of slots){s.I=null;s.ok=false}FAR_OK.fill(0);jobs.length=0;farC=null}
 for(const k of ['x','px','rx'])me[k]-=dx;for(const k of ['z','pz','rz'])me[k]-=dz;cam.position.x-=dx;cam.position.z-=dz;for(const o of down){o.g.position.x-=dx;o.g.position.z-=dz}for(const l of [FISH.list(),rings])for(const f of l){f.x-=dx;f.z-=dz}LW.length=0;bodyL=null;px0=null;
 for(const s of slots){if(s.ex)s.ex.position.set(s.ex.userData.X-O.x,0,s.ex.userData.Z-O.z);if(s.ok)s.mesh.position.set(s.I*CW-O.x,0,s.J*CW-O.z)}const ia=impG.attributes.ia;for(let i=0;i<ia.count;i++){ia.array[i*4]-=dx;ia.array[i*4+2]-=dz}ia.clearUpdateRanges();ia.needsUpdate=true;for(let i=0;i<RK.length;i++){const a=RK[i];if(a)rockI.setMatrixAt(i,M4.compose(P3.set(a.x-O.x,a.y,a.z-O.z),QT.setFromEuler(EU.set(a.rx,a.ry,a.rz)),S3.setScalar(a.s)))}rockI.instanceMatrix.needsUpdate=true;farM.position.x-=dx;farM.position.z-=dz;if(kitG)kitG.g.position.set(kitC.x-O.x,kitC.cl-.02,kitC.z-300-O.z);if(school&&kitC)school.position.set(kitC.x-O.x,kitC.cl,kitC.z-O.z);hsDirty=true;lastN=[1e9,1e9]};
const placeAt=(X,Z,h)=>{O.x=Math.round(X/4800)*4800;O.z=Math.round(Z/4800)*4800;for(const s of slots){s.ok=false;s.I=null;s.mesh.visible=false;wipe(s)}FAR_OK.fill(0);jobs.length=0;farC=farJob=null;for(const o of down.splice(0))S.remove(o.g);LW.length=0;bodyL=null;kitC=null;if(kitG){S.remove(kitG.g);kitG=null}if(school)school.visible=false;TF.reset();const x=X-O.x,z=Z-O.z;Object.assign(me,{x,z,px:x,pz:z,h,ph:h,vx:0,vz:0,v:0,r:0,vy:0,air:0,pt:0,rl:0,wa:0,wt:0,steer:0,gear:1,d:0,idx:0});px0=null;farStep(X,Z,true);while(!stream(1e9,3));town();me.y=me.py=me.ry=height(x,z);camH=h;cam.position.set(x-Math.sin(h)*7,me.y+3,z-Math.cos(h)*7);lastN=[1e9,1e9];const pl=where();run.c=pl.c;run.pl=pl};
const where=()=>{const X=me.x+O.x,Z=me.z+O.z;let b=1e9,c=null;for(const r of [2500,8000]){for(const o of cityNear(X,Z,r)){const d=Math.max(0,cityD(X,Z,o));if(d<b){b=d;c=o}}if(c)break}const id=cidAt(X,Z);return {c:c&&b<60?c.c:id||(c&&b<500?c.c:0),city:c,d:b}};
/* the first place: on the road through the forest, a short drive from Kolkata */
const home=()=>{const k=WD.city.find(c=>c.n==='Kolkata')||WD.city[0],l=WD.E.filter(e=>!e.st&&(e.a===k||e.b===k)&&Math.min(e.a.x,e.b.x)<k.x-300).sort((a,b)=>b.L[b.L.length-1]-a.L[a.L.length-1])[0]||WD.E.find(e=>!e.st&&(e.a===k||e.b===k)),L=l.L[l.L.length-1],at=l.a===k?Math.min(1050,L*.6):Math.max(L-1050,L*.4);let i=1;while(l.L[i]<at)i++;const P=l.P,x=P[i*2],z=P[i*2+1],s=l.a===k?-1:1;return [x,z,Math.atan2((P[i*2]-P[i*2-2])*s,(P[i*2+1]-P[i*2-1])*s)]};
const goTo=c=>{const v=$('veil');v.hidden=false;const t=v.querySelector('b');const old=t?.textContent;if(t)t.textContent=c.n;requestAnimationFrame(()=>requestAnimationFrame(()=>{placeAt(c.x+(WD.E.rh?1:-1)*-3,c.z-430,0);opt.wp=[Math.round(c.x),Math.round(c.z-430),0];save();v.hidden=true;if(t)t.textContent=old;last=performance.now();say(c.n+', '+WD.names[c.c-1],2.5)}))};
const start=()=>{if(!built||q!==clamp(opt.q|0,0,2))build();act=S;S.add(me.m.g,puff.o,skid.o);skid.o.visible=false;S.environment=scene.environment;const u=S.userData;u.su.color.copy(sun.color);u.su.intensity=sun.intensity*1.05;u.he.color.copy(hemi.color);u.he.groundColor.set(0x5a6440);u.he.intensity=opt.night?hemi.intensity*1.05:hemi.intensity*2.2+.7;S.fog.color.copy(scene.fog.color);u.bm.visible=!!opt.night;U.lit.value=opt.night?.13:opt.wet?.72:1;for(const o of ridges)o.material.color.copy(S.fog.color).lerp(CL.set(o.userData.c),.45).multiplyScalar(opt.night?.08:1);motes.visible=!opt.wet;if(shafts)shafts.visible=!opt.night&&!opt.wet;
 LW.length=0;found=new Set();run={d:0,peaks:0,trees:0};WD.E.rh=__kit.E1.rh();const wp=opt.wp&&Number.isFinite(opt.wp[0])?opt.wp:home();placeAt(...wp);me.nos=.7;mmc.hidden=false;document.body.dataset.ar=1;document.body.dataset.jg=1};
const stop=()=>{MAP.close();if(built){opt.wp=[Math.round(me.x+O.x),Math.round(me.z+O.z),+me.h.toFixed(2)];save()}if(mmc)mmc.hidden=true;delete document.body.dataset.jg;me.rl=0;windK.value=1;skid.o.visible=true};

/* ---------- driving ---------- */
const push=(c,nx,nz,ov,s,k,soft)=>{c.x+=nx*ov;c.z+=nz*ov;const v=c.vx*nx+c.vz*nz;if(v<0){c.vx-=nx*v*(soft?1:1.2);c.vz-=nz*v*(soft?1:1.2);const lf=nx*s+nz*k,p=-v;if(p>7&&c.hitT<=0&&!soft)DMG.hitCar(c,Math.abs(lf)>.6?(lf<0?'front':'rear'):(nx*k-nz*s>0?'right':'left'),Math.min(22,(p-6)*.8),0);if(p>1.2&&!soft)bump(c,p*.7,c.x-nx,c.z-nz)}};
/* a tree torn out with its roots: it jumps out of the ground, then topples the way the car was going */
const fell=(t,c,dx,dz,p)=>{t.up=false;impG.attributes.ia.addUpdateRange(t.i*4,4);run.trees++;impG.attributes.ia.setW(t.i,0);impG.attributes.ia.needsUpdate=true;const k=KD[t.k],g=new T.Group(),pv=new T.Group();k.L[k.raw?0:Math.min(1,q?0:1)].forEach((geo,j)=>{const m=new T.InstancedMesh(geo,k.m[j],1);m.setMatrixAt(0,M4.identity());if(j)m.setColorAt(0,CL.setRGB(...t.g));m.castShadow=true;m.receiveShadow=true;m.frustumCulled=false;pv.add(m)});
 /* root ball */if(!RB)RB=rootBall();const rb=new T.Mesh(RB[0],RB[1]);const rr=Math.max(.35,k.r*2.1);rb.scale.setScalar(rr);rb.castShadow=true;pv.add(rb);pv.rotation.y=t.rot;g.add(pv);g.scale.setScalar(t.s);t={...t,x:t.x-O.x,z:t.z-O.z};g.position.set(t.x,t.y,t.z);S.add(g);
 const l=Math.hypot(dx,dz)||1;const o={t,g,ax:new T.Vector3(dz/l,0,-dx/l),dx:dx/l,dz:dz/l,a:.02,w:Math.min(1.5,.25+p*.055),y:0,vy:Math.min(4.6,1.5+p*.13),vx:dx/l*Math.min(3,p*.16),vz:dz/l*Math.min(3,p*.16),end:1.52,rest:0,H:k.top*t.s,r:Math.max(.12,k.r*t.s),rr:rr*t.s,b:0};down.push(o);while(down.length>(q?9:5)){const f=down.shift();S.remove(f.g)}
 RUT.add(t.x-.01,t.z,t.x+.01,t.z,Math.min(2.2,rr*t.s*1.45),1,2);const n=Math.round(10+o.rr*22);for(let i=0;i<n;i++){const a=rnd()*6.283,d=rnd()*o.rr;BIT.clod(t.x+Math.sin(a)*d,t.y+.2,t.z+Math.cos(a)*d,o.dx*p*.18+Math.sin(a)*(1+rnd()*2.5),2+rnd()*4.5,o.dz*p*.18+Math.cos(a)*(1+rnd()*2.5),.035+rnd()*rnd()*.13)}
 for(let i=0;i<(q?70:30);i++){const a=rnd()*6.283,d=rnd()*k.R0*t.s*.7;BIT.blade(t.x+Math.sin(a)*d,t.y+o.H*(.35+rnd()*.5),t.z+Math.cos(a)*d,rnd()*3-1.5,rnd()*1.5,rnd()*3-1.5,.9+rnd()*.7,1)}
 for(let i=0;i<12;i++)puff.add(t.x+rnd()*2-1,t.y+.3,t.z+rnd()*2-1,rnd()*3-1.5,1+rnd(),rnd()*3-1.5,.6,1.5,[.36,.27,.18],.4);thud(Math.min(1,.45+p*.03));buzz(70);crack()};
let RB=null;const rootBall=()=>{const g=new T.SphereGeometry(1,22,14),p=g.attributes.position,v=new T.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i);const k=.62+vn(v.x*2.4+4,v.y*2.4+v.z*2)*.5+vn(v.x*7+4,v.y*7+v.z*6)*.24;p.setXYZ(i,v.x*k,v.y*k*.62-.3,v.z*k)}const L=[[g,'#9c9a90',0,0,0]];const r=R2(3);for(let i=0;i<30;i++){const a=i/30*18.85+r()*.3,b=.2+r()*.7,c=new T.CylinderGeometry(.018,.085,1.1+r()*.6,5,2);c.translate(0,.55,0);c.rotateX(1.7+b*.5);c.rotateY(a);c.translate(Math.sin(a)*.5,-.3-r()*.3,Math.cos(a)*.5);L.push([c,'#a08a70',0,0,0])}for(const l of L)l[0].computeVertexNormals();return [join(L),new T.MeshStandardMaterial({map:(t=>(t.repeat.set(2,1.5),t))(loadT(K.di,true)),vertexColors:true,roughness:1,envMapIntensity:.2})]};
/* wood breaking */
const crack=()=>{try{const C=window.game?.A;if(!C||C.state!=='running'||opt.snd===0)return;const n=C.sampleRate*.7|0,b=C.createBuffer(1,n,C.sampleRate),d=b.getChannelData(0);let e=0;for(let i=0;i<n;i++){if(Math.random()<.004*(1-i/n))e=1;e*=.993;d[i]=(Math.random()*2-1)*e*(1-i/n)}const s=C.createBufferSource(),f=C.createBiquadFilter(),g=C.createGain();f.type='bandpass';f.frequency.value=900;f.Q.value=.6;g.gain.value=.55*(opt.vol??1);s.buffer=b;s.connect(f);f.connect(g);g.connect(C.destination);s.start()}catch(e){}};
const falling=dt=>{for(const o of down){if(o.rest>1.5)continue;const h=height(o.g.position.x,o.g.position.z);o.vy-=9.81*dt;o.y+=o.vy*dt;o.g.position.x+=o.vx*dt;o.g.position.z+=o.vz*dt;const base=h-.12;if(o.y<0&&o.vy<0){o.y=0;o.vy*=-.2;o.vx*=.75;o.vz*=.75}
  /* the crown stops on the ground, whatever the slope */const fx=o.g.position.x+o.dx*o.H*.75,fz=o.g.position.z+o.dz*o.H*.75;o.end=clamp(Math.PI/2-Math.atan2(height(fx,fz)-h+o.H*.025,o.H*.75),.9,2.1);
  o.w+=Math.sin(o.a)*9.81*1.5/o.H*2*dt;o.a+=o.w*dt;if(o.a>o.end){o.a=o.end;if(o.w>.35){if(!o.b){o.b=1;thud(.7);shake=Math.max(shake,.25*clamp(1-Math.hypot(o.g.position.x-me.x,o.g.position.z-me.z)/40,0,1));for(let i=0;i<(q?40:16);i++){const d=o.H*(.35+rnd()*.6),x=o.g.position.x+o.dx*d+rnd()*4-2,z=o.g.position.z+o.dz*d+rnd()*4-2;BIT.blade(x,height(x,z)+.6+rnd()*1.5,z,rnd()*4-2,1+rnd()*2,rnd()*4-2,.9+rnd()*.6,1);if(i%3===0)puff.add(x,height(x,z)+.3,z,rnd()*2-1,.6,rnd()*2-1,.8,1.6,[.45,.36,.24],.3)}}o.w*=-.16}else{o.w=0;o.rest+=dt}}
  o.g.position.y=base+o.y+Math.sin(Math.min(o.a,1.57))*o.r*.8;o.g.quaternion.setFromAxisAngle(o.ax,o.a)}};
const boxHit=(c,t,lz,s,k,rad)=>{const dx=c.x+O.x+s*lz-t.x,dz=c.z+O.z+k*lz-t.z,l=dx*t.s+dz*t.c,w=dx*t.c-dz*t.s,cl=clamp(l,-t.l,t.l),cw=clamp(w,-t.w,t.w),el=l-cl,ew=w-cw,d=Math.hypot(el,ew);if(d<rad&&d>1e-4){const a=el/d,b=ew/d;push(c,a*t.s+b*t.c,a*t.c-b*t.s,rad-d,s,k)}else if(d<=1e-4){const a=t.w-Math.abs(w),b=t.l-Math.abs(l);if(a<b){const g=Math.sign(w)||1;push(c,t.c*g,-t.s*g,a+rad,s,k)}else{const g=Math.sign(l)||1;push(c,t.s*g,t.c*g,b+rad,s,k)}}};
let tuck=0;const SBX={s:0,c:1};const streets=(c,s,k,half,rad)=>{if(!kitG)return;const X=c.x+O.x-kitC.x,Z=c.z+O.z-kitC.z;if(Math.abs(X)>160||Z<-340||Z>440)return;const m=kitG.m;/* a car wedged between stalls is eased back to the street */if(tuck>200&&Z<304){c.x-=Math.sign(X)*.03;if(Math.abs(X)<7.6)tuck=0;return}let hitN=0;for(const lz of [half,0,-half]){const x=X+s*lz,z=Z+k*lz;if(z>300){for(const b of SB){const w=x-b.x,l=z-b.z;if(Math.abs(w)<b.w+rad&&Math.abs(l)<b.l+rad){SBX.x=b.x+kitC.x;SBX.z=b.z+kitC.z;SBX.w=b.w;SBX.l=b.l;boxHit(c,SBX,lz,s,k,rad)}}continue}
  const a=Math.floor(x/1.5+100),b=Math.floor((z+300)/1.5);for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){const A=a+i,B2=b+j;if(A<0||A>=200||B2<0||B2>=420||!m[B2*200+A])continue;const dx=x-(A-99.5)*1.5,dz=z+300-(B2+.5)*1.5,d=Math.hypot(dx,dz),R1=rad+.55;if(d<R1&&d>1e-3){hitN++;push(c,dx/d,dz/d,(R1-d)*.8,s,k)}}}tuck=hitN&&Math.hypot(c.vx,c.vz)<1.2&&(c.thr>.2||c.brk||inp.b||inp.g)?tuck+3:Math.max(0,tuck-1)};
const solid=c=>{const s=Math.sin(c.h),k=Math.cos(c.h),bike=c.m?.k.bike,half=bike?.7:1.4,rad=bike?.35:.86;
 for(const lz of [half,0,-half]){const x=c.x+O.x+s*lz,z=c.z+O.z+k*lz,gx=Math.floor(x/CS),gz=Math.floor(z/CS);for(let a=-1;a<=1;a++)for(let b=-1;b<=1;b++){const l=getCell(gx+a,gz+b);if(l)for(const t of l){if(!t.up&&!t.rock)continue;if(t.bx){if(!a&&!b||1)boxHit(c,t,lz,s,k,rad);continue}const dx=c.x+O.x+s*lz-t.x,dz=c.z+O.z+k*lz-t.z,d=Math.hypot(dx,dz),m=rad+t.r*.85;if(d>=m||d<1e-4)continue;const nx=dx/d,nz=dz/d,p=-(c.vx*nx+c.vz*nz),sp=Math.hypot(c.vx,c.vz);
   if(!t.rock&&(t.pu=c.thr>.3||inp.b&&Math.abs(c.v)<1||p>.5?(t.pu||0)+1:0)>90||!t.rock&&p>1.6+t.r*9){const f=1-clamp(.05+t.r*.62,.07,.46);t.pu=0;fell(t,c,mix(-nx,c.vx/(sp||1),.6),mix(-nz,c.vz/(sp||1),.6),Math.max(p,3));c.vx*=f;c.vz*=f;c.m.pv+=.8+p*.05;hit=Math.max(hit,Math.min(.8,.15+t.r));if(p>24&&t.r>.4&&c.hitT<=0)DMG.hitCar(c,'front',Math.min(8,(p-22)*.4),0)}else{if(t.rock&&(t.pu=c.thr>.3||inp.b&&Math.abs(c.v)<1?(t.pu||0)+1:0)>70&&t.a)shove(t,-nx*(m-d+.012),-nz*(m-d+.012));else push(c,nx,nz,m-d,s,k)}}}}
 /* trunks on the ground are shoved along */
 for(const o of down){if(o.a<.9)continue;const px=o.g.position.x,pz=o.g.position.z,t=clamp((c.x-px)*o.dx+(c.z-pz)*o.dz,0,o.H*.5),dx=c.x-px-o.dx*t,dz=c.z-pz-o.dz*t,d=Math.hypot(dx,dz),m=1.05+o.r;if(d<m&&d>1e-3){const nx=dx/d,nz=dz/d,p=-(c.vx*nx+c.vz*nz),ov=m-d;o.g.position.x-=nx*ov*.8;o.g.position.z-=nz*ov*.8;o.rest=Math.min(o.rest,1);if(p>0){const f=clamp(o.r*.9,.05,.4);c.vx+=nx*p*f*.25;c.vz+=nz*p*f*.25}push(c,nx,nz,ov*.2,s,k,1)}}
 streets(c,s,k,half,rad);TF.touch(c,s,k)};
const fly=(c,dt)=>{if(!c.air)return false;LW.length=0;c.air+=dt;c.vy-=9.81*dt;c.x+=c.vx*dt;c.z+=c.vz*dt;c.y+=c.vy*dt;c.h=wrapA(c.h-c.r*dt*.5);c.pt=mix(c.pt,clamp(Math.atan2(c.vy,Math.hypot(c.vx,c.vz)+4),-.4,.5),1-Math.exp(-1.8*dt));c.rl=mix(c.rl||0,0,1-Math.exp(-2*dt));c.slip=0;c.drift=false;c.stunt=true;c.spin=c.burnout=false;tank(c,false,dt);
 const g=height(c.x,c.z);if(c.y<=g){const sl=(height(c.x+c.vx*.1,c.z+c.vz*.1)-g)/.1,p=Math.max(0,sl-c.vy);c.y=g;if(c.air>.25){hit=Math.max(hit,Math.min(1,p/10));thud(Math.min(1,.2+p/12));buzz(40);c.m.pv+=p*.2;if(p>10)DMG.hitCar(c,'front',(p-10)*5,0);for(let i=0;i<16;i++)BIT.clod(c.x+rnd()*2-1,c.y+.1,c.z+rnd()*3-1.5,c.vx*.4+rnd()*3-1.5,1.5+rnd()*2.5,c.vz*.4+rnd()*3-1.5,.03+rnd()*.06);for(let i=0;i<10;i++)puff.add(c.x+rnd()*2-1,c.y+.15,c.z+rnd()*3-1.5,c.vx*.4,.7,c.vz*.4,.5,.9,[.45,.36,.25],.4)}c.air=0;c.vy=sl}solid(c);return true};
/* every wheel presses its own line, throws soil and cuts the grass */
const LW=[];let cd=0,gd=0,bodyL=null,dist=0;
const wheels=(c,g,sp,s,k,dt)=>{const AX=c.m?.k.AX||[-1.3,1.3],bike=c.m?.k.bike,hw=bike?0:clamp((c.m?.k.tw||1.56)/2,.55,1.15),slip=clamp(Math.abs(c.slip||0)*2+(c.spin||c.burnout||c.drift?1:0),0,1),t=trailAt(c.x,c.z);dist+=sp*dt;
 let n=0;for(const z of bike?AX:[AX[0],AX[1]])for(const sd of bike?[0]:[-1,1]){const i=n++,x=c.x+s*z+k*sd*hw,zz=c.z+k*z-s*sd*hw,o=LW[i],hy=height(x,zz);if(!o||Math.hypot(x-o[0],zz-o[1])>3){LW[i]=[x,zz,dist];continue}const d=Math.hypot(x-o[0],zz-o[1]);if(d<.3)continue;if(hy>WL+.06&&!pavedAt(x,zz)){const soft=mix(1,.6,t)*(opt.wet?1.15:1);RUT.add(o[0],o[1],x,zz,(bike?.28:.36)*(1+slip*.25),Math.min(1,(.62+slip*.5)*soft),0,o[2])}LW[i]=[x,zz,dist]}
 if(!bike){if(!bodyL||Math.hypot(c.x-bodyL[0],c.z-bodyL[1])>3)bodyL=[c.x,c.z];else if(Math.hypot(c.x-bodyL[0],c.z-bodyL[1])>.8){if(g>WL&&!pavedAt(c.x,c.z))RUT.add(bodyL[0],bodyL[1],c.x,c.z,hw+.12,.5,1);bodyL=[c.x,c.z]}}
 if(g<=WL||sp<1.5&&!slip||pavedAt(c.x,c.z))return;const dry=!opt.wet,gs=spD[spI(c.x,c.z)*4]/255*(1-t);
 const from=()=>{const sd=rnd()<.5?-1:1,z=AX[0]-.25;return [c.x+s*z+k*sd*hw,c.z+k*z-s*sd*hw]};
 cd+=dt*(Math.min(34,sp*.9)+slip*55)*(q?1:.5)*mix(1,.75,t);while(cd>1){cd--;const [x,z]=from(),v=(.18+rnd()*.35)*(sp+slip*9);BIT.clod(x+rnd()*.2-.1,height(x,z)+.08,z+rnd()*.2-.1,c.vx*.55-s*v+rnd()*1.6-.8,.8+rnd()*(1.4+Math.min(3,sp*.09+slip*2)),c.vz*.55-k*v+rnd()*1.6-.8,.012+rnd()*rnd()*(.045+slip*.05))}
 gd+=dt*gs*(Math.min(46,sp*2.2)+slip*40)*(q?1:.5);while(gd>1){gd--;const [x,z]=from(),v=(.1+rnd()*.3)*sp;BIT.blade(x+rnd()*.3-.15,height(x,z)+.12,z+rnd()*.3-.15,c.vx*.5-s*v+rnd()*2.4-1.2,1.2+rnd()*2.6,c.vz*.5-k*v+rnd()*2.4-1.2,.7+rnd()*.8)}
 dustT+=dt*Math.min(34,sp*(t>.4?1.4:.45)+slip*14);while(dustT>1){dustT--;const [x,z]=from();puff.add(x,height(x,z)+.15,z,c.vx*.25+rnd()-.5,.35+rnd()*.6,c.vz*.25+rnd()-.5,.35+Math.min(.5,sp*.012),1.3+rnd(),dry?[.52,.41,.28]:[.24,.19,.14],t>.4?.32:.15)}};
let dustT=0;
const post=(c,dt)=>{let g=height(c.x,c.z);if(pavedAt(c.x,c.z))g+=.09;const wd=WL-g;/* deep water carries the car */if(wd>.62)g=WL-.62-Math.min(.25,(wd-.62)*.3);const pred=c.y+c.vy*dt-4.9*dt*dt,sp=Math.hypot(c.vx,c.vz);if(sp>14&&pred-g>.035){c.air=.001}else{const vy=clamp((g-c.y)/dt,-30,30);c.vy=mix(c.vy,vy,1-Math.exp(-30*dt));c.y=g}
 const s=Math.sin(c.h),k=Math.cos(c.h),hf=(x,z)=>Math.max(height(x,z),WL-.8),f=hf(c.x+s*1.3,c.z+k*1.3),b=hf(c.x-s*1.3,c.z-k*1.3),lf=hf(c.x+k*.85,c.z-s*.85),rt=hf(c.x-k*.85,c.z+s*.85),ee=1-Math.exp(-12*dt);c.pt=mix(c.pt,Math.atan2(f-b,2.6),ee);c.rl=mix(c.rl||0,Math.atan2(lf-rt,1.7),ee);
 /* engines pull a little harder uphill, so no hill stops the car */
 if(!c.air&&c.pt>.1&&c.thr>.2&&c.v<11){const a=Math.min(5.5,c.pt*13)*dt;c.vx+=s*a;c.vz+=k*a}
 if(wd>.06&&!c.air){const dr=Math.exp(-(.35+Math.min(wd,.8)*.9)*Math.min(1,sp*.16)*dt);c.vx*=dr;c.vz*=dr;wk+=dt*Math.min(30,sp*2.2);while(wk>1){wk--;const sd=rnd()<.5?-1:1,z=(rnd()-.3)*2.4,x=c.x+s*z+k*sd*.9,zz=c.z+k*z-s*sd*.9;puff.add(x,WL+.1,zz,c.vx*.35+k*sd*(1+sp*.12),1.2+rnd()*Math.min(4,sp*.28),c.vz*.35-s*sd*(1+sp*.12),.12+rnd()*.16,.55+rnd()*.4,[.78,.86,.86],.42,8)}if(sp>1&&(rk+=dt*5)>1){rk=0;ring(c.x-s,c.z-k,1.6)}}
 if(!c.air)wheels(c,g,sp,s,k,dt);solid(c)};
let wk=0,rk=0,px0=null,pz0=0,mmT=0;
const tick=dt=>{if(px0!==null){const d=Math.hypot(me.x-px0,me.z-pz0);if(d<8)run.d+=d}px0=me.x;pz0=me.z;falling(dt);TF.step(dt);town1-=dt;if(town1<0){town1=.4;town();const p=where(),X=me.x+O.x,Z=me.z+O.z;if(p.c&&run.c&&p.c!==run.c){const n=WD.names[p.c-1],nw=!WD.vis.has(p.c);WD.vis.add(p.c);if(nw){opt.wc=[...WD.vis];opt.coins+=100;save()}say(I18N.tr('Welcome to')+' '+n+(nw?'  +100':''),3)}else if(p.city&&p.d<1&&run.pl&&run.pl.city===p.city&&run.pl.d>=1)say(p.city.n,2.2);if(p.c){run.c=p.c;if(!WD.vis.has(p.c)){WD.vis.add(p.c);opt.wc=[...WD.vis];save()}}run.pl=p;run.seen=WD.vis.size;
  const a=Math.floor(X/HT),b=Math.floor(Z/HT);let n=0;for(let i=-1;i<=1;i++)for(let j=-1;j<=1;j++){const h=hills(a+i,b+j),f=flags[n++],y=h.h>14?worldY(h.x,h.z):0;f.g.visible=y>12;f.on=y>12;f.h=h;if(f.on)f.g.position.set(h.x+3-O.x,worldY(h.x+3,h.z+3),h.z+3-O.z)}}
 for(const f of flags)if(f.on&&!found.has(f.h.k)&&Math.hypot(me.x+O.x-f.h.x,me.z+O.z-f.h.z)<14){found.add(f.h.k);run.peaks=found.size;opt.coins+=100;save();say('Hill top reached  +100 coins',2.5);thud(.3)}rebase()};
let town1=0;const roll=()=>{};
const up=new T.Vector3(),fw=new T.Vector3(),rtv=new T.Vector3(),mt=new T.Matrix4();
const tilt=(g,c,h)=>{const pt=c.pt||0,rl=c.rl||0;fw.set(Math.sin(h)*Math.cos(pt),Math.sin(pt),Math.cos(h)*Math.cos(pt));rtv.set(Math.cos(h)*Math.cos(rl),Math.sin(rl),-Math.sin(h)*Math.cos(rl));up.crossVectors(fw,rtv).normalize();rtv.crossVectors(up,fw).normalize();g.quaternion.setFromRotationMatrix(mt.makeBasis(rtv,up,fw))};
const look=(p,at,c)=>{const gy=height(p.x,p.z)+1.15;if(p.y<gy)p.y=gy;for(const f of [.33,.66]){const x=mix(p.x,c.rx,f),z=mix(p.z,c.rz,f),need=height(x,z)+.7,y=mix(p.y,c.ry+1,f);if(y<need)p.y+=(need-y)/(1-f)}p.y=Math.max(p.y,WL+.6);at.y+=Math.sin(clamp(c.pt||0,-.5,.5))*3.5};
let lc=null;const light=()=>{if(!built||act!==S)return;const u=S.userData,dt=clamp(clock-(lc??clock),0,.05);lc=clock;wT+=dt;U.jt.value=wT;U.eye.value.copy(cam.position);const sp=Math.hypot(me.vx,me.vz);U.carP.value.set(me.rx,me.rz,sp,me.air?0:1);{const bk=me.m?.k.bike;U.carB.value.set(bk?1e5:me.rx,me.rz,Math.sin(me.rh),Math.cos(me.rh))}cam.updateMatrixWorld();U.sunV.value.copy(SUN).transformDirection(cam.matrixWorldInverse);
 u.sky.position.copy(cam.position);V.set(Math.round(me.rx),me.ry,Math.round(me.rz));if(state!=='menu'){V.x+=Math.sin(me.rh)*[10,14,18][q];V.z+=Math.cos(me.rh)*[10,14,18][q]}u.su.target.position.copy(V);u.su.position.copy(V).addScaledVector(SUN,130);aim(u.bm,me);windK.value=1.7;
 if(!picOK&&!pendT)shoot();{const X=me.x+O.x,Z=me.z+O.z,sp2=Math.hypot(me.vx,me.vz);stream(state==='count'?9:Math.min(9,2.5+sp2*.06));farStep(X,Z);if(hsDirty)layHouses();wat.position.x=Math.round(me.x/40)*40;wat.position.z=Math.round(me.z/40)*40;const m=bioAt(X,Z)[1];ridges[0].position.set(cam.position.x,0,cam.position.z);ridges[0].scale.y=mix(ridges[0].scale.y,.02+m*1.1,.02)}RUT.flush(me.x,me.z);forest();BIT.step(dt);FISH.step(dt);ripple(dt);breeze(dt);
 const p=flags[0].f.geometry.attributes.position;for(let i=0;i<p.count;i++){const x=p.getX(i);p.setZ(i,Math.sin(wT*6-x*3)*.12*x)}p.needsUpdate=true;for(const f of flags)f.f.rotation.y=Math.sin(wT*.6)*.4;
 for(let i=0;i<24;i++){const g=i/8|0,a=wT*.09*(g%2?-1:1)+i*.37+g*2.1,rr=55+g*40+(i%8)*3,cx=me.x+[0,170,-150][g],cz=me.z+[60,150,-190][g],y=me.y+[40,70,58][g]+Math.sin(wT+i)*2;flock.setMatrixAt(i,BM.compose(BP.set(cx+Math.sin(a)*rr,y,cz+Math.cos(a)*rr),BQ.setFromEuler(BE.set(0,a+(g%2?-1.571:1.571),0)),B1))}flock.instanceMatrix.needsUpdate=true;
 if(state!=='menu'&&++mmT%3===0)drawMap()};
return {S,start,stop,fly,post,roll,tick,light,tilt,look,MAP,TF,O,placeAt,goTo,where,stream,height,load:loadWorld,get W(){return WD},ctx,worldY,cidAt,town,get kit(){return kitG},get slots(){return slots},run:()=>run,get trees(){return slots.flatMap(s=>s.T).map(t=>({...t,x:t.x-O.x,z:t.z-O.z}))},get down(){return down},RUT,FISH,WL,flags:()=>flags,solids:[]}})();
/* the open-world mode is either the stunt arena or the jungle */
const AR=(()=>{let cur=null;const o={ramps:AR0.ramps,
 get jung(){return cur===JG},get on(){return !!cur},get S(){return cur===JG?JG.S:AR0.S},get solids(){return AR0.solids},get jg(){return JG},
 run:()=>cur===JG?JG.run():AR0.run(),
 start(){o.stop();if(opt.ow==='jungle'&&JG.W){JG.start();cur=JG}else{AR0.start();cur=AR0}},
 stop(){if(!cur)return;if(cur===JG)JG.stop();cur=null;AR0.stop();if(act===JG.S){act=scene;scene.add(me.m.g,puff.o,skid.o);delete document.body.dataset.ar;me.air=0;me.pt=0}}};
 for(const k of ['fly','post','roll','tick','light','height'])o[k]=(...a)=>(cur===JG?JG:AR0)[k](...a);return o})();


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
const lampMul=(m,k=15)=>{const o=m.onBeforeCompile;m.onBeforeCompile=q=>{o(q);q.fragmentShader=q.fragmentShader.replace('#include <colorspace_fragment>','#include <colorspace_fragment>\ngl_FragColor.rgb=diffuseColor.rgb*diffuseColor.a*'+k.toFixed(1)+';')};m.customProgramCacheKey=()=>'lampMul'+k;return m};
const dark=t=>t.stars?t:{...t,top:'#050a1a',hor:'#223049',gr:'#0b0e14',sunC:'#9fb4dc',si:1.250,hi:2.900,hemi:['#6478a4','#4a4640'],fog:'#19212f',f:[70,620],exp:1.250,hill:'#0f1724',stars:1,cl:.3,ground:t.ground.map(v=>v*.85)};
/* sky */
const U={top:{value:new T.Color()},hor:{value:new T.Color()},gr:{value:new T.Color()},sc:{value:new T.Color()},sun:{value:new T.Vector3()},st:{value:0},cl:{value:1},ul:{value:0},hq:{value:1}};
const skM=new T.ShaderMaterial({uniforms:U,side:T.BackSide,depthWrite:false,fog:false,vertexShader:'varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:`varying vec3 d;uniform vec3 top,hor,gr,sc,sun;uniform float st,cl,ul,hq;
float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}
float fb(vec2 p){float a=0.,s=.5;for(int i=0;i<5;i++){a+=s*n(p);p=p*2.07+3.1;s*=.5;}return a;}
void main(){vec3 v=normalize(d);float y=max(v.y,0.),s=max(dot(v,sun),0.);vec3 c=mix(hor,top,pow(y,.5));c+=sc*(1.-st*.8)*(.3*pow(s,5.)+.55*pow(s,70.));
vec2 q=v.xz/(y+.14);float k=smoothstep(.46,.8,fb(q*1.2))*smoothstep(.02,.18,y)*cl;if(hq>0.&&k>0.){float f1=fb(q*1.2),f2=fb(q*1.2+sun.xz/(sun.y+.35)*.16),lt=clamp(.62+(f1-f2)*3.4,0.,1.),ed=1.-smoothstep(0.,.55,k);vec3 dkc=mix(hor,top,.35)*.72,ltc=mix(sc,vec3(1.),.45)*1.18;c=mix(c,mix(dkc,ltc,lt)+sc*ed*pow(s,6.)*.55,min(1.,k*1.05));}else c=mix(c,mix(sc,hor,.35)*(1.05-.3*fb(q*2.4+4.)),k*.8);if(ul>0.){float az=pow(max(dot(normalize(v.xz+1e-4),normalize(sun.xz)),0.),1.6),lo=smoothstep(.62,.03,y),bd=smoothstep(.12,.62,fb(q*2.4+vec2(1.7,4.)+sun.xz*.35));vec3 un=mix(vec3(.62,.2,.26),sc*vec3(1.25,.82,.5),az*lo);c=mix(c,un*(.35+1.1*bd)+vec3(.05,.05,.1),ul*k*.82*(.3+.7*lo));c+=ul*sc*vec3(.5,.22,.1)*az*exp(-y*9.);}
c+=sc*12.*smoothstep(.9991,.9996,s)*(1.-k)*(1.-st*.75);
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
roadNoise(mR);{const o1=mR.onBeforeCompile;mR.onBeforeCompile=q=>{o1(q);WETB.road(q)}}groundNoise(mG);strip(EDGE+.6,-EDGE-.6,0,0,20,[3,3],mR,8);strip(700,EDGE+.4,-3,-.03,20,[4,4],mG,8);const right=strip(-EDGE-.4,-700,-.03,-3,20,[4,4],mG,8);
const rails=[EDGE+.35,-EDGE-.35].map(x=>strip(x,x,.86,.44,10,[1,1,1],mRl));{for(const o of strips.slice(-2)){const t=o.geometry.attributes.uv;for(let i=0;i<t.count;i++){const v=t.getX(i);t.setXY(i,.5,v)}}}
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
  const dk=opt.dusk&&!opt.night?.22:1;U.top.value.lerp(new T.Color(nt?0x0b0f15:0x5b6670),.85*dk);U.hor.value.lerp(grey,.8*dk);U.sc.value.multiplyScalar(dk<1?.75:.2);U.cl.value=dk<1?1.25:1;
  S.fog.color.lerp(grey,.85*dk);S.fog.near*=.35;S.fog.far*=.62;sun.intensity*=dk<1?.6:.28;hemi.intensity*=1.15;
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
/* ---------- Team E1: country maps. Mumbai and Dhaka streets. Everything here is drawn by code: one picture
   sheet per city (shop fronts, hand-painted boards, windows, awnings) and one merged street per 600 m.
   All shop names are invented. ---------- */
const E1=(()=>{
 let R1=77;const r=()=>{R1=(R1*16807)%2147483647;return R1/2147483647},ri=(a,b)=>a+(b-a)*r(),pk=l=>l[Math.floor(r()*l.length)];
 const F="'Noto Sans Devanagari','Noto Sans Bengali','Nirmala UI','Kohinoor Devanagari','Kohinoor Bangla',Saira,sans-serif";
 const TXT={
  mumbai:{shops:['kirana','saree','mobile','shutter','sweets','medical','half','tea'],
   signs:[['चंद्रतारा किराणा','Chandratara General Stores','#b3261e','#ffd84a'],['झिलमिल साड़ी सेंटर','Jhilmil Sarees & Suits','#7a1450','#ffe9b8'],['नवरंग मोबाइल','NAVRANG MOBILE · Repair','#0c4a9a','#ffffff'],['लोहगाव हार्डवेअर','Lohgaon Hardware & Paints','#1c5c37','#ffe36b'],['मधुछाया मिठाई','Madhuchhaya Sweets','#e8a417','#7a1010'],['स्वस्थरंग मेडिकल','Swastharang Medical','#f3f5f2','#0a7a3c'],['कपडा गल्ली टेलर्स','Kapda Galli Tailors','#23314f','#f6c04b'],['टपरी चहा','TAPRI CHAHA · Nashta','#5a2a12','#ffdca0'],['बोंबील बुक डेपो','Bombil Book Depot','#0f6f7c','#fff4cf'],['पावसाळी छत्री मार्ट','Umbrella Mart','#c74a12','#fff'],['गुलमोहर ज्वेलर्स','Gulmohar Jewellers','#4a0d18','#f0c860'],['समुद्र लॉज','SAMUDRA LODGE','#e9e2cf','#8a1c1c']],
   blades:[['L','O','D','G','E'],['चहा','नाश्ता','थाली'],['STD','XEROX','PRINT'],['साडी','सूट','शर्ट']],bill:['पावसाची मजा, गरम चहा','PHOOLCHHAP CHAI','#0d5f55','#ffcf5a'],
   wall:['#d9c39a','#c9a27c','#9db7ae','#d8d2c2','#b9c3c9','#caa0a0','#c7b27a','#a9b38f','#d6ad86'],awn:[['#1f5fa8','#e9eef2'],['#b0302a','#f0e6d2'],['#1e7a4a','#e8e4c9']]},
  dhaka:{shops:['mobile','saree','shutter','kirana','tea','half','medical','sweets'],
   signs:[['রূপসাগর বস্ত্রালয়','Rupsagar Bostraloy','#8a1240','#ffe9a8'],['ঝিলিক মোবাইল','JHILIK MOBILE','#0a3f8f','#ffffff'],['শালিক স্টোর','Shalik Store','#0d6b3a','#fff06a'],['মিঠাইবাড়ি','Mithaibari Sweets','#c51f1f','#ffe45a'],['আরোগ্যলতা ফার্মেসি','Arogyalota Pharmacy','#f2f6f3','#0b7d45'],['দোয়েলছাপ টেইলার্স','Doyelchhap Tailors','#1b2b55','#ffd35a'],['চায়ের আড্ডাঘর','Tea & Snacks','#4b2410','#ffe0ad'],['পদ্মপাতা রেস্তোরাঁ','PADMAPATA RESTAURANT','#d9560f','#fff8dd'],['কাঠবিড়ালি হার্ডওয়্যার','Kathbirali Hardware','#205f6b','#fff'],['বর্ষা ছাতা ঘর','Borsha Umbrella House','#5b2a86','#ffe'],['নকশিপাড়া বই ঘর','Nokshipara Books','#0a5a5a','#ffe9b0'],['কোচিং সেন্টার ৩য় তলা','Coaching Centre · 3rd floor','#f5ecc8','#a01818']],
   blades:[['হোটেল','ভাত','মাছ'],['ফটো','কপি','প্রিন্ট'],['চা','কফি','বিস্কুট'],['লন্ড্রি','৬০','মিনিট']],bill:['বৃষ্টি দিনে এক কাপ চা','SHALUKPATA TEA','#0a4f7a','#ffe06a'],
   wall:['#b9b4a8','#a7a49b','#c8c2b0','#9fa8a6','#bfae95','#b3b9b0','#c4b8b0','#8f958f'],awn:[['#1d4f9a','#d7dde2'],['#c9702a','#efe3c8'],['#2b6b4c','#dcd9bf']]}};
 const CE={}; // cells in a 2048 sheet: [x,y,w,h]
 for(let i=0;i<8;i++)CE['s'+i]=[i%4*512,(i>>2)*448,512,448];for(let i=0;i<12;i++)CE['n'+i]=[i%4*512,896+(i>>2)*128,512,128];for(let i=0;i<4;i++){CE['b'+i]=[i*512,1280,512,384];CE['v'+i]=[512+i*96,1664,96,384]}
 for(let i=0;i<3;i++)CE['a'+i]=[896+i*128,1664,128,256];Object.assign(CE,{plain:[0,1664,512,384],rail:[1280,1664,256,128],ac:[1280,1792,128,96],tin:[1408,1792,128,96],fruit:[896,1920,192,128],flower:[1088,1920,192,128],art:[1280,1888,256,160],bill:[1536,1664,512,256],goods:[1536,1920,256,128],crate:[1792,1920,128,128],white:[1930,1930,60,60],pave:[1992,1928,48,112]});
 const sheet=k=>{R1=k.length*97+11;const D=TXT[k],N=opt.q>=1?2048:1024,mk=n=>{const c=document.createElement('canvas');c.width=c.height=n;const g=c.getContext('2d');g.scale(n/2048,n/2048);return [c,g]},[A,g]=mk(N),[B,e]=mk(N/2);
  g.fillStyle='#fff';g.fillRect(0,0,2048,2048);e.fillStyle='#000';e.fillRect(0,0,2048,2048);
  const at=(q,c,f)=>{q.save();q.translate(c[0],c[1]);q.beginPath();q.rect(0,0,c[2],c[3]);q.clip();f(q,c[2],c[3]);q.restore()},both=(c,f)=>{at(g,c,f);at(e,c,f)};
  const dirt=(q,w,h,n,a)=>{for(let i=0;i<n;i++){const x=r()*w,l=h*(.2+r()*.8),y=r()*h*.35,s=q.createLinearGradient(0,y,0,y+l);s.addColorStop(0,`rgba(40,34,26,${a*r()})`);s.addColorStop(1,'rgba(40,34,26,0)');q.fillStyle=s;q.fillRect(x,y,2+r()*16,l)}for(let i=0;i<n*5;i++){q.fillStyle=`rgba(${r()<.5?'30,26,20':'255,250,240'},${.05*r()})`;q.fillRect(r()*w,r()*h,3+r()*26,2+r()*12)}};
  // shops
  const items=(q,x,y,w,h,cols,sx,sy)=>{for(let j=y;j<y+h-sy+1;j+=sy)for(let i=x;i<x+w-sx*.5;i+=sx){const hh=sy*(.55+r()*.4);q.fillStyle=pk(cols);q.fillRect(i+1,j+sy-hh,sx-2,hh);q.fillStyle='rgba(255,255,255,.28)';q.fillRect(i+2,j+sy-hh+2,sx*.3,hh*.4)}};
  const CO=['#d63a2a','#f0b421','#2d7fc4','#3aa05a','#f2efe4','#8b3fa0','#e8772a','#25304a','#e45a8a'];
  D.shops.forEach((t,i)=>{const c=CE['s'+i];both(c,(q,w,h)=>{const E=q===e,S0=R1;let bg=q.createLinearGradient(0,0,0,h);
   const cold=t==='mobile'||t==='medical',col=cold?['#dfeef5','#8fb0c0']:['#e8c88c','#7b5a34'];
   if(E)q.globalAlpha=.72;bg.addColorStop(0,col[0]);bg.addColorStop(1,col[1]);q.fillStyle=bg;q.fillRect(0,0,w,h);
   if(t==='shutter'||t==='half'){const H=t==='half'?h*.42:h;if(t==='half'){items(q,30,h*.45,w-60,h*.3,CO,26,42);q.fillStyle='#6b4a2c';q.fillRect(40,h*.76,w-80,h*.24)}
     q.globalAlpha=1;for(let y=0;y<H;y+=12){const s=q.createLinearGradient(0,y,0,y+12);const b=E?['#000','#000','#000']:['#8fa0a6','#c4d0d3','#56646b'];s.addColorStop(0,b[0]);s.addColorStop(.4,b[1]);s.addColorStop(1,b[2]);q.fillStyle=s;q.fillRect(18,y,w-36,12)}
     if(!E){q.fillStyle='rgba(20,60,110,.75)';q.font=`700 64px ${F}`;q.textAlign='center';q.fillText(k==='dhaka'?'দোকান ভাড়া':'दुकान नं. '+(3+i),w/2,H*.55);q.fillStyle='#3a3f42';q.fillRect(w/2-14,H-30,28,22);dirt(q,w,H,26,.5)}}
   else{ // shelves full of goods
    const cs=t==='saree'?['#c2185b','#f2a51c','#5e2b97','#0f8a6a','#d8402b','#f3d9b0','#1c4fa0','#e87fa8']:t==='medical'?['#fff','#cfe6f5','#e8f3e8','#f2d0cf','#9cc5de']:t==='sweets'?['#f0a63a','#f7dc9b','#c9571e','#fff3d6','#8a4b20','#e6c23c']:CO;
    items(q,24,56,w-48,h*.42,cs,t==='saree'?44:t==='mobile'?22:28,t==='saree'?30:46);
    q.strokeStyle='rgba(60,40,20,.75)';q.lineWidth=5;for(let y=56+46;y<56+h*.42;y+=t==='saree'?30:46){q.beginPath();q.moveTo(20,y);q.lineTo(w-20,y);q.stroke()}
    q.fillStyle='rgba(0,0,0,.35)';q.fillRect(24,h*.56,w-48,h*.08);
    q.fillStyle=t==='medical'?'#e8efec':t==='mobile'?'#c7d6de':'#7a4d2a';q.fillRect(36,h*.66,w*.62,h*.34);items(q,46,h*.7,w*.6-20,h*.14,cs,30,h*.07);
    q.fillStyle='rgba(180,215,225,.35)';q.fillRect(40,h*.68,w*.6,h*.18);
    if(t==='saree')for(let x=30;x<w-40;x+=48){const s=q.createLinearGradient(x,0,x+44,0),cc=pk(cs);s.addColorStop(0,cc);s.addColorStop(.5,'#fff2');s.addColorStop(1,cc);q.fillStyle=cc;q.fillRect(x,20,44,h*.5+r()*60);q.fillStyle=s;q.fillRect(x,20,44,h*.5);q.fillStyle='#f2cf6a';q.fillRect(x,h*.5,44,8)}
    if(t==='kirana')for(let x=20;x<w;x+=22){for(let y=10;y<120+r()*70;y+=17){q.fillStyle=pk(CO);q.fillRect(x,y,15,14)}}
    if(t==='tea'){q.fillStyle='#d9dee0';q.fillRect(60,h*.55,60,60);q.fillRect(140,h*.58,46,48);q.fillStyle='rgba(255,255,255,.3)';q.fillRect(50,h*.42,90,60)}
    q.globalAlpha=1;q.fillStyle='#fdfff4';q.fillRect(60,14,w*.32,9);q.fillRect(w*.56,14,w*.32,9);
    if(!E){const s=q.createLinearGradient(0,h*.6,0,h);s.addColorStop(0,'rgba(0,0,0,0)');s.addColorStop(1,'rgba(10,6,2,.55)');q.fillStyle=s;q.fillRect(0,0,w,h)}}
   q.globalAlpha=1;q.fillStyle=E?'#000':'#6e675c';q.fillRect(0,0,18,h);q.fillRect(w-18,0,18,h);q.fillRect(0,0,w,8);if(!E){q.fillStyle='#8b8478';q.fillRect(0,h-16,w,16);q.fillStyle='rgba(0,0,0,.4)';q.fillRect(18,8,7,h);q.fillRect(18,8,w-36,10)}})});
  // hand-painted boards
  D.signs.forEach((d,i)=>{const lit=i%3!==0;both(CE['n'+i],(q,w,h)=>{const E=q===e;q.globalAlpha=E?(lit?.9:.28):1;const s=q.createLinearGradient(0,0,0,h);s.addColorStop(0,d[2]);s.addColorStop(1,d[2]);q.fillStyle=s;q.fillRect(0,0,w,h);if(!E){q.fillStyle='rgba(255,255,255,.1)';q.fillRect(0,0,w,h*.4)}q.strokeStyle=d[3];q.lineWidth=5;q.strokeRect(7,7,w-14,h-14);q.lineWidth=1.5;q.strokeRect(14,14,w-28,h-28);
    q.textAlign='center';q.textBaseline='middle';let f=66;do{q.font=`700 ${f}px ${F}`;f-=3}while(q.measureText(d[0]).width>w-60);if(!E){q.fillStyle='rgba(0,0,0,.55)';q.fillText(d[0],w/2+3,h*.42+4)}q.fillStyle=d[3];q.fillText(d[0],w/2,h*.42);q.font=`600 27px ${F}`;q.fillText(d[1],w/2,h*.8);
    if(!E)dirt(q,w,h,9,.35)})});
  D.blades.forEach((d,i)=>both(CE['v'+i],(q,w,h)=>{const E=q===e,c=['#c4161c','#0b5d39','#123e8c','#7b1f6b'][i],nc=['#ff4a5a','#59ffb0','#6fc3ff','#ff7bdc'][i];q.fillStyle=E?'#000':c;q.fillRect(0,0,w,h);if(E){q.globalAlpha=.45;q.fillStyle=c;q.fillRect(0,0,w,h);q.globalAlpha=1}q.strokeStyle=E?nc:'#f4e7b8';q.lineWidth=5;q.strokeRect(6,6,w-12,h-12);q.textAlign='center';q.textBaseline='middle';q.fillStyle=E?'#fff':'#fff6d8';d.forEach((t,j)=>{let f=58;do{q.font=`700 ${f}px ${F}`;f-=2}while(q.measureText(t).width>w-18);q.fillText(t,w/2,h*(j+.5)/d.length)})}));
  // upper floors: window with grille, louvred shutters, balcony door, window with washing
  for(let i=0;i<4;i++)both(CE['b'+i],(q,w,h)=>{const E=q===e;if(!E){q.fillStyle='#efe9dd';q.fillRect(0,0,w,h);dirt(q,w,h,22,.34);q.fillStyle='rgba(0,0,0,.22)';q.fillRect(0,0,w,9)}
   const win=(x,y,W,H,lit)=>{if(E){if(!lit)return;const s=q.createLinearGradient(0,y,0,y+H);s.addColorStop(0,'#ffcf8a');s.addColorStop(1,'#9a6227');q.fillStyle=s;q.fillRect(x,y,W,H);q.fillStyle='rgba(150,60,40,.6)';q.fillRect(x,y,W*.28,H);q.fillStyle='#000';q.fillRect(x+W/2-3,y,6,H);return}
    q.fillStyle='rgba(0,0,0,.3)';q.fillRect(x-12,y-14,W+28,H+30);q.fillStyle='#d8d0c0';q.fillRect(x-12,y-12,W+24,H+24);const s=q.createLinearGradient(0,y,0,y+H);s.addColorStop(0,'#1b2329');s.addColorStop(1,'#39464d');q.fillStyle=s;q.fillRect(x,y,W,H);q.fillStyle=pk(['#b8693a88','#6f8f9a88','#c9b27a88']);q.fillRect(x,y,W*.28,H);q.fillStyle='#e6e0d2';q.fillRect(x+W/2-4,y,8,H);q.fillRect(x,y+H*.32,W,6);q.strokeStyle='rgba(205,205,195,.9)';q.lineWidth=3;for(let j=1;j<6;j++){q.beginPath();q.moveTo(x,y+H*j/6);q.lineTo(x+W,y+H*j/6);q.stroke()}for(let j=1;j<7;j++){q.beginPath();q.moveTo(x+W*j/7,y);q.lineTo(x+W*j/7,y+H);q.stroke()}q.fillStyle='rgba(0,0,0,.35)';q.fillRect(x,y,W,12)};
   if(i===0)win(120,84,272,212,1);
   if(i===1)for(const x of [70,290]){if(E)continue;q.fillStyle='#cfc7b6';q.fillRect(x-10,70,176,236);const cc=k==='dhaka'?'#5b4430':'#2f6b62';for(const dx of [0,80]){q.fillStyle=cc;q.fillRect(x+dx,80,74,216);for(let y=90;y<286;y+=11){q.fillStyle='rgba(0,0,0,.35)';q.fillRect(x+dx+8,y,58,4);q.fillStyle='rgba(255,255,255,.12)';q.fillRect(x+dx+8,y+4,58,2)}}}
   if(i===2){if(!E){q.fillStyle='#cfc7b6';q.fillRect(66,54,150,330);q.fillStyle='#3d2a1c';q.fillRect(78,66,126,318);q.fillStyle='#5c4029';q.fillRect(88,80,48,130);q.fillRect(146,80,48,130);q.fillRect(88,226,48,140);q.fillRect(146,226,48,140)}else{q.fillStyle='#c98a45';q.fillRect(78,66,60,318)}win(272,84,180,200,1)}
   if(i===3){win(60,90,180,190,0);win(300,90,150,190,0);if(!E){q.strokeStyle='#333';q.lineWidth=2;q.beginPath();q.moveTo(40,300);q.lineTo(480,306);q.stroke();for(let x=56;x<450;x+=46){q.fillStyle=pk(CO);const l=38+r()*36;q.fillRect(x,302,36,l);q.fillStyle='rgba(0,0,0,.18)';q.fillRect(x+24,302,8,l)}}}
   if(!E){q.fillStyle='#8f887b';q.fillRect(0,h-20,w,20);q.fillStyle='rgba(0,0,0,.35)';q.fillRect(0,h-4,w,4);q.strokeStyle='rgba(70,66,60,.9)';q.lineWidth=7;q.beginPath();q.moveTo(22,0);q.lineTo(22,h);q.stroke()}});
  at(g,CE.plain,(q,w,h)=>{q.fillStyle='#e9e3d6';q.fillRect(0,0,w,h);dirt(q,w,h,46,.42);q.strokeStyle='rgba(50,44,36,.5)';for(let j=0;j<5;j++){q.lineWidth=1+r();let x=r()*w,y=0;q.beginPath();q.moveTo(x,y);while(y<h){x+=(r()-.5)*36;y+=14+r()*30;q.lineTo(x,y)}q.stroke()}for(let j=0;j<3;j++){q.fillStyle='rgba(120,70,50,.35)';const x=r()*w,y=h*.5+r()*h*.4;for(let a=0;a<9;a++)q.fillRect(x+a%3*24+(a/3|0)%2*12,y+(a/3|0)*13,22,11)}});
  D.awn.forEach((c,i)=>at(g,CE['a'+i],(q,w,h)=>{for(let x=0;x<w;x+=16){q.fillStyle=c[x/16%2];q.fillRect(x,0,16,h)}dirt(q,w,h,12,.4)}));
  at(g,CE.rail,(q,w,h)=>{q.fillStyle='#1d2224';q.fillRect(0,0,w,h);q.strokeStyle='#8f9a98';q.lineWidth=5;q.strokeRect(2,2,w-4,h-4);for(let x=10;x<w;x+=20){q.beginPath();q.moveTo(x,0);q.lineTo(x,h);q.stroke()}q.lineWidth=3;for(let x=20;x<w;x+=40){q.beginPath();q.arc(x,h/2,15,0,7);q.stroke()}});
  at(g,CE.ac,(q,w,h)=>{q.fillStyle='#d9d8cf';q.fillRect(0,0,w,h);q.fillStyle='#4a4e4e';q.beginPath();q.arc(w*.38,h/2,h*.4,0,7);q.fill();q.strokeStyle='#b9bab2';q.lineWidth=2;for(let a=4;a<h*.4;a+=6){q.beginPath();q.arc(w*.38,h/2,a,0,7);q.stroke()}q.fillStyle='#a7a89f';for(let y=14;y<h-10;y+=8)q.fillRect(w*.74,y,w*.2,3);dirt(q,w,h,6,.5)});
  at(g,CE.tin,(q,w,h)=>{for(let x=0;x<w;x+=10){q.fillStyle='#7d6a58';q.fillRect(x,0,10,h);q.fillStyle='#a3978a';q.fillRect(x,0,4,h)}dirt(q,w,h,12,.6)});
  const heap=(c,cs,n,s)=>at(g,c,(q,w,h)=>{q.fillStyle='#3a2a1a';q.fillRect(0,0,w,h);for(let i=0;i<n;i++){const x=r()*w,y=r()*h,cc=cs[Math.floor(x/w*cs.length)];q.fillStyle=cc;q.beginPath();q.arc(x,y,s,0,7);q.fill();q.fillStyle='rgba(255,255,255,.3)';q.beginPath();q.arc(x-s*.3,y-s*.3,s*.35,0,7);q.fill();q.strokeStyle='rgba(0,0,0,.25)';q.beginPath();q.arc(x,y,s,0,7);q.stroke()}});
  heap(CE.fruit,['#e8912a','#d3331f','#e9c52f','#4f9a35'],420,9);heap(CE.flower,['#f0961b','#f5c518','#c0263a','#f3efe0'],700,7);
  at(g,CE.art,(q,w,h)=>{q.fillStyle='#b3202c';q.fillRect(0,0,w,h);q.strokeStyle='#ffd34d';q.lineWidth=8;q.strokeRect(6,6,w-12,h-12);for(const [x,c] of [[60,'#2aa7c9'],[w-60,'#38b26a']]){for(let a=0;a<8;a++){q.fillStyle=a%2?c:'#ffe58a';q.beginPath();q.ellipse(x+Math.cos(a*.785)*24,h/2+Math.sin(a*.785)*24,18,9,a*.785,0,7);q.fill()}q.fillStyle='#e8447a';q.beginPath();q.arc(x,h/2,13,0,7);q.fill()}q.fillStyle='#fff3c0';q.font=`700 40px ${F}`;q.textAlign='center';q.fillText(k==='dhaka'?'পাখি':'शुभ',w/2,h/2+14)});
  both(CE.bill,(q,w,h)=>{const E=q===e,d=D.bill;q.globalAlpha=E?.8:1;const s=q.createLinearGradient(0,0,w,h);s.addColorStop(0,d[2]);s.addColorStop(1,'#07222c');q.fillStyle=s;q.fillRect(0,0,w,h);q.fillStyle=d[3];q.textAlign='left';q.font=`800 46px Saira,${F}`;q.fillText(d[1],26,92);q.font=`600 34px ${F}`;q.fillStyle='#fff';q.fillText(d[0],26,150);q.fillStyle='#f3ead9';q.beginPath();q.roundRect(w-118,h*.44,76,84,[6,6,22,22]);q.fill();q.lineWidth=9;q.strokeStyle='#f3ead9';q.beginPath();q.arc(w-38,h*.6,18,-1.4,1.4);q.stroke();q.fillStyle='#8a4a1e';q.beginPath();q.ellipse(w-80,h*.45,36,9,0,0,7);q.fill();q.strokeStyle='rgba(255,255,255,.5)';q.lineWidth=5;for(const x of [-98,-80,-62]){q.beginPath();q.moveTo(w+x,h*.36);q.bezierCurveTo(w+x-14,h*.28,w+x+14,h*.2,w+x,h*.1);q.stroke()}});
  at(g,CE.goods,(q,w,h)=>{q.fillStyle='#4a3524';q.fillRect(0,0,w,h);items(q,4,4,w-8,h-8,CO,20,30)});at(g,CE.crate,(q,w,h)=>{q.fillStyle='#2a1c10';q.fillRect(0,0,w,h);for(let y=6;y<h;y+=30){q.fillStyle='#a57a48';q.fillRect(0,y,w,22);q.fillStyle='rgba(0,0,0,.18)';q.fillRect(0,y+17,w,5)}q.fillStyle='#8a6238';q.fillRect(4,0,16,h);q.fillRect(w-20,0,16,h)});
  g.fillStyle='#fff';g.fillRect(1920,1920,72,128);at(g,CE.pave,(q,w,h)=>{q.fillStyle='#8d8b84';q.fillRect(0,0,w,h)});
  // relief from the picture itself: joints, slats and frames catch the light
  let nm=null;if(opt.q>=1){const n=1024,c=cv(n,n,q=>q.drawImage(A,0,0,n,n)),q=c.getContext('2d'),d=q.getImageData(0,0,n,n),a=d.data,l=new Float32Array(n*n);for(let i=0;i<n*n;i++)l[i]=(a[i*4]+a[i*4+1]+a[i*4+2])/765;for(let y=0;y<n;y++)for(let x=0;x<n;x++){const i=y*n+x,dx=l[y*n+Math.min(n-1,x+1)]-l[y*n+Math.max(0,x-1)],dy=l[Math.min(n-1,y+1)*n+x]-l[Math.max(0,y-1)*n+x],f=y>896*n/2048&&y<1280*n/2048?0:1.5,z=1/Math.hypot(dx*f,dy*f,1);a[i*4]=127.5-dx*f*z*127.5;a[i*4+1]=127.5+dy*f*z*127.5;a[i*4+2]=127.5+z*127.5}q.putImageData(d,0,0);nm=tex(c,1,1,false)}
  const m=mat({map:tex(A),emissiveMap:tex(B),emissive:0xffffff,emissiveIntensity:.3,vertexColors:true,roughness:.86,envMapIntensity:.55,...(nm?{normalMap:nm,normalScale:new T.Vector2(.8,.8)}:{})});return m};
 const MS={},ms=k=>MS[k]||(MS[k]=sheet(k));
 /* geometry builder: everything of one street goes into one mesh */
 const W1=[1,1,1],hx=c=>{const k=new T.Color(c);return [k.r,k.g,k.b]};
 const maker=()=>{const p=[],n=[],u=[],c=[],ix=[];
  const Q=(a,U,V,cell,col=W1)=>{const b=p.length/3,q=CE[cell]||cell;p.push(...a,a[0]+U[0],a[1]+U[1],a[2]+U[2],a[0]+U[0]+V[0],a[1]+U[1]+V[1],a[2]+U[2]+V[2],a[0]+V[0],a[1]+V[1],a[2]+V[2]);let x=U[1]*V[2]-U[2]*V[1],y=U[2]*V[0]-U[0]*V[2],z=U[0]*V[1]-U[1]*V[0];const l=Math.hypot(x,y,z)||1;x/=l;y/=l;z/=l;const e=1.5,x0=(q[0]+e)/2048,x1=(q[0]+q[2]-e)/2048,y0=1-(q[1]+q[3]-e)/2048,y1=1-(q[1]+e)/2048;u.push(x0,y0,x1,y0,x1,y1,x0,y1);for(let i=0;i<4;i++){n.push(x,y,z);c.push(...col)}ix.push(b,b+1,b+2,b,b+2,b+3)};
  // box from lo to hi; f = cell of the sides, ft = cell of the top
  const B=(x0,y0,z0,x1,y1,z1,f='white',col=W1,ft=f,no='')=>{const X=x1-x0,Y=y1-y0,Z=z1-z0;if(!no.includes('X'))Q([x1,y0,z1],[0,0,-Z],[0,Y,0],f,col);if(!no.includes('x'))Q([x0,y0,z0],[0,0,Z],[0,Y,0],f,col);if(!no.includes('Z'))Q([x0,y0,z1],[X,0,0],[0,Y,0],f,col);if(!no.includes('z'))Q([x1,y0,z0],[-X,0,0],[0,Y,0],f,col);if(!no.includes('t'))Q([x0,y1,z1],[X,0,0],[0,0,-Z],ft,col);if(!no.includes('b'))Q([x0,y0,z0],[X,0,0],[0,0,Z],f,col)};
  return {Q,B,get n(){return ix.length/3},geo(){const g=new T.BufferGeometry();for(const [k,a,s] of [['position',p,3],['normal',n,3],['uv',u,2],['color',c,3]])g.setAttribute(k,new T.Float32BufferAttribute(a,s));g.setIndex(ix);return g}}};
 const flat=(o,g,m,cast=1)=>{const q=new T.Mesh(g,m);q.castShadow=!!cast;q.receiveShadow=true;q.frustumCulled=false;o.add(q);return q};
 /* one building; s=side (+1 screen left), X=front line, z0..z0+w */
 let lastS=0,lastN=0;const block=(G,D,k,s,X,z0,w,fl,pools)=>{const n=Math.max(2,Math.round(w/4.1)),bw=w/n,d=9,wc=hx(pk(D.wall)).map(v=>v*.62+.3),dk=wc.map(v=>v*.72),h0=3.9,fh=3.15,H=h0+fl*fh;
  // front(x out, z along the wall in reading direction, y) helper
  const zs=s>0?z0:z0+w,f=(out,a,y,wd,ht,cell,c)=>G.Q([s*(X-out),y,zs+s*a],[0,0,s*wd],[0,ht,0],cell,c);
  const slab=(out0,a,y,wd,t,c,bot=1)=>{ // a ledge that sticks out of the wall
   f(out0,a,y,wd,t,'plain',c);G.Q([s*(X-out0),y+t,zs+s*a],[0,0,s*wd],[s*out0,0,0],'plain',c);if(bot)G.Q([s*X,y,zs+s*a],[0,0,s*wd],[-s*out0,0,0],'plain',c.map(v=>v*.5));G.Q(s>0?[X,y,zs+s*a]:[-(X-out0),y,zs+s*(a+wd)],[-out0,0,0],[0,t,0],'plain',c)};
  for(let i=0;i<n;i++){const a=i*bw,sh=(lastS=(lastS+1+Math.floor(r()*6))%8),sg=(lastN=(lastN+1+Math.floor(r()*9))%12),D2=D.signs[sg];f(0,a,.1,bw,3,'s'+sh);
   const sz=bw-.12,y=3.02;f(.32,a+.06,y,sz,.98,'n'+sg);G.Q([s*(X-.32),y+.98,zs+s*(a+.06)],[0,0,s*sz],[s*.32,0,0],'white',[.3,.3,.3]);if(s>0)G.Q([X,y,zs+a+.06],[-.32,0,0],[0,.98,0],'white',hx(D2[2]));else G.Q([-(X-.32),y,zs-a-.06-sz],[-.32,0,0],[0,.98,0],'white',hx(D2[2]));
   if(sg%3!==0)pools.push({x:s*(X-3.4),z:zs+s*(a+bw/2),c:hx(D2[2]).map((v,j)=>v*.6+[.4,.3,.18][j]),s:1});
   if(r()<.5){const aw='a'+Math.floor(r()*3),o=1.25+r()*.6,y0=2.98,dr=.5,b=a+.1,wd=bw-.2,cc=W1;G.Q([s*(X-.1-o),y0-dr,zs+s*b],[0,0,s*wd],[s*o,dr,0],aw,cc);G.Q([s*(X-.1),y0,zs+s*b],[0,0,s*wd],[-s*o,-dr,0],aw,[.42,.4,.38]);f(.1+o,b,y0-dr-.22,wd,.22,aw,cc)}
   if(r()<.35){const c0=pk(['fruit','goods','flower','crate']),o=.75;const lo=s>0?[X-o,0]:[-X,0],a0=zs+s*(a+.5),a1=a0+s*(bw*.55);G.B(Math.min(s*(X-o),s*X),.16,Math.min(a0,a1),Math.max(s*(X-o),s*X),.72+r()*.3,Math.max(a0,a1),'crate',W1,c0,'b')}}
  const balc=Array.from({length:n},()=>r()<(k==='dhaka'?.34:.42)),open=r()<.5;
  for(let j=0;j<fl;j++){const y=h0+j*fh;for(let i=0;i<n;i++){const a=i*bw,bl=balc[i]&&!(j===0&&r()<.25);f(0,a,y,bw,fh,'b'+(bl?2:Math.floor(r()*4)),wc);
    if(bl){const o=1.05,b=a+.15,wd=bw-.3,rc=pk([wc,dk,[.42,.5,.5]]);slab(o,b,y-.1,wd,.16,wc);f(o,b,y+.06,wd,.92,open?'rail':'plain',open?W1:rc);G.Q(s>0?[X,y+.06,zs+b]:[-(X-o),y+.06,zs-b-wd],[-o,0,0],[0,.92,0],open?'rail':'plain',open?W1:rc);G.Q([s*(X-o),y+.98,zs+s*b],[0,0,s*wd],[s*.1,0,0],'plain',dk);
     if(r()<.3)f(o+.02,b+.2,y+.12,wd*.86,.78,'n'+Math.floor(r()*12));if(r()<.35)f(o-.25,b+.2+r(),y+.95,.5,.4,'flower',[.4,.9,.4])}
    else{slab(.5,a+.55,y+2.5,bw-1.1,.1,dk);if(r()<.38){const q=s*(X-.02),z1=zs+s*(a+.7+r()*(bw-1.8)),yy=y+.1+r()*.35;G.B(Math.min(q,q-s*.38),yy,Math.min(z1,z1+s*.85),Math.max(q,q-s*.38),yy+.6,Math.max(z1,z1+s*.85),'ac',W1,'white')}}}
   slab(.16,0,y+fh-.16,w,.16,dk,0)}
  // side walls, parapet, back
  for(const [z,q] of [[z0,1],[z0+w,-1]])for(let j=0;j<=fl;j++){const y=j?h0+(j-1)*fh:0,h=j?fh:h0,x0=q*s>0?X+d:X;G.Q([s*x0,y,z],[q*s>0?-s*d:s*d,0,0],[0,h,0],j&&r()<.4?'b0':'plain',wc.map(v=>v*.86))}
  G.B(Math.min(s*X,s*(X+d)),H,z0,Math.max(s*X,s*(X+d)),H+.75,z0+w,'plain',wc,'plain','b');return H+.75};
 /* one-off props, joined once and then instanced */
 const P={};const prop=(k,f)=>P[k]||(P[k]=f());
 const tank=()=>prop('tank',()=>join([[cyl(.62,.66,1.15,14),'#17191a',0,.95,0],[cyl(.3,.62,.22,14),'#17191a',0,1.63,0],[cyl(.68,.68,.05,14),'#2a2d2e',0,.8,0],[cyl(.68,.68,.05,14),'#2a2d2e',0,1.2,0],[box(1.3,.35,1.3),'#8c867a',0,.17,0]]));
 const wheelS=(x,y,z,rr,t=.045)=>[new T.TorusGeometry(rr,t,4,14),'#141516',x,y,z,0,Math.PI/2,0];
 const scooter=()=>prop('scoot',()=>{const w=z=>[[new T.TorusGeometry(.2,.065,4,11),'#141516',0,.265,z,0,Math.PI/2,0],[cyl(.13,.13,.07,6),'#a9afb2',0,.265,z,0,0,Math.PI/2]];const cap=(a,b)=>new T.CapsuleGeometry(a,b,2,5);return join([...w(.62),...w(-.58),[cap(.17,.55),'#fff',0,.56,-.42,Math.PI/2,0,0,1,1,1.1],[cap(.13,.42),'#1a1b1d',0,.79,-.33,Math.PI/2,0,0,1.15,1,.6],[box(.3,.05,.5),'#2a2c2e',0,.33,.12],[cap(.15,.42),'#fff',0,.62,.42,-.28,0,0,1.15,1,.45],[cap(.12,.1),'#fff',0,.42,.62,Math.PI/2-.2,0,0,.7,1,1],[cyl(.025,.025,.6,4),'#777',0,.8,.45,-.28,0,0],[cap(.09,.12),'#fff',0,1.02,.42,0,0,Math.PI/2,1,1,1],[cyl(.018,.018,.62,4),'#22282b',0,1.04,.38,0,0,Math.PI/2],[new T.SphereGeometry(.075,6,4),'#e6ecee',0,.99,.51],[box(.12,.06,.03),'#b3160f',0,.62,-.9],[box(.15,.1,.01),'#e9e9e2',0,.45,-.86],[cyl(.012,.012,.22,3),'#333',.24,1.12,.4],[cyl(.012,.012,.22,3),'#333',-.24,1.12,.4],[new T.SphereGeometry(.05,5,3),'#30363a',.27,1.24,.4,0,0,0,1,1.2,.4],[new T.SphereGeometry(.05,5,3),'#30363a',-.27,1.24,.4,0,0,0,1,1.2,.4]])});
 const cart=()=>prop('cart',()=>{const sp=[];for(const x of [-.62,.62]){sp.push(wheelS(x,.42,0,.4));for(let a=0;a<4;a++)sp.push([cyl(.012,.012,.78,4),'#6d5a3c',x,.42,0,a*.785,0,0])}return join([...sp,[box(1.15,.06,2.1),'#8a6238',0,.82,0],[box(.06,.12,2.9),'#6e4b29',.55,.78,.3],[box(.06,.12,2.9),'#6e4b29',-.55,.78,.3],[cyl(.025,.025,1.2,6),'#555',0,.42,0,0,0,Math.PI/2],[box(.05,.8,.05),'#6e4b29',.5,.4,1.3],[box(.05,.8,.05),'#6e4b29',-.5,.4,1.3],...[-1,1].flatMap(a=>[-1,1].map(b=>[cyl(.02,.02,1.25,5),'#7a7f80',a*.52,1.45,b*.95]))])});
 const load=()=>prop('load',()=>{const G=maker();G.B(-.56,.85,-1.02,.56,1.02,1.02,'crate',W1,'fruit','b');G.Q([-.75,2.02,1.2],[1.5,0,0],[0,.28,-1.2],'a0');G.Q([.75,2.02,-1.2],[-1.5,0,0],[0,.28,1.2],'a0');G.Q([.75,1.86,-1.2],[-1.5,0,0],[0,.17,0],'a1');G.Q([.75,2.02,1.2],[-1.5,0,0],[0,.28,-1.2],'a0',[.4,.4,.4]);G.Q([-.75,2.02,-1.2],[1.5,0,0],[0,.28,1.2],'a0',[.4,.4,.4]);return G.geo()});
 const stall=()=>prop('stall',()=>{const G=maker();G.B(-.85,.05,-1.1,.85,.95,1.1,'tin',W1,'goods','b');G.B(-.6,.95,-.9,-.1,1.25,-.4,'white',[.75,.78,.8]);G.B(-.6,.95,.1,-.05,1.18,.6,'fruit',W1);for(const a of [-1,1])for(const b of [-1,1])G.B(a*.9-.03,0,b*1.2-.03,a*.9+.03,2.35,b*1.2+.03,'white',[.3,.33,.33],'white','tb');G.Q([-1.25,2.2,1.5],[2.5,0,0],[0,.5,-1.5],'a1');G.Q([1.25,2.2,-1.5],[-2.5,0,0],[0,.5,1.5],'a1');G.Q([1.25,2.2,1.5],[-2.5,0,0],[0,.5,-1.5],'a1',[.35,.35,.35]);G.Q([-1.25,2.2,-1.5],[2.5,0,0],[0,.5,1.5],'a1',[.35,.35,.35]);G.Q([1.2,1.85,-1.5],[-2.4,0,0],[0,.4,0],'n7');G.Q([-1.25,1.85,-1.4],[0,0,2.8],[0,.4,0],'n7');G.Q([1.25,1.85,1.4],[0,0,-2.8],[0,.4,0],'n6');return G.geo()});
 // cycle rickshaw: frame and wheels, then the painted body with its folding hood
 const rick=()=>prop('rick',()=>{const sp=(x,z,t=0)=>[wheelS(x,.36,z,.335,.022),...[0,1,2,3].map(a=>[cyl(.006,.006,.66,4),'#b9bec0',x,.36,z,a*.785,0,0]),[cyl(.03,.03,.1,8),'#9aa0a2',x,.36,z,0,0,Math.PI/2]],tb=(a,b,rd,c)=>{const p=new T.Vector3(...a),w=new T.Vector3(...b),g=cyl(rd,rd,p.distanceTo(w),6);g.applyQuaternion(new T.Quaternion().setFromUnitVectors(new T.Vector3(0,1,0),w.clone().sub(p).normalize()));const m=p.add(w).multiplyScalar(.5);return [g,c,m.x,m.y,m.z]};return join([...sp(0,1.25),...sp(.46,-.45),...sp(-.46,-.45),tb([0,.36,1.25],[0,.98,1.05],.018,'#1d3f8a'),tb([0,.85,1.08],[0,.42,.35],.018,'#1d3f8a'),tb([0,.42,.35],[0,.95,.3],.018,'#1d3f8a'),tb([0,.9,1.06],[0,.86,.32],.016,'#1d3f8a'),tb([0,.42,.35],[0,.38,-.45],.02,'#1d3f8a'),tb([-.27,1.02,1.0],[.27,1.02,1.0],.014,'#c9ced0'),[box(.17,.06,.28),'#111',0,.98,.28],tb([-.5,.36,-.45],[.5,.36,-.45],.02,'#777'),[cyl(.09,.09,.02,10),'#aaa',.05,.42,.35,0,0,Math.PI/2]])});
 const hood=()=>prop('hood',()=>{const G=maker();G.B(-.42,.55,-.75,.42,.72,-.1,'art',W1,'white','b');G.B(-.42,.72,-.62,.42,.86,-.12,'white',[.7,.06,.09]);G.Q([.42,.7,-.78],[-.84,0,0],[0,.62,-.08],'art');G.Q([-.42,.7,-.7],[.84,0,0],[0,.6,-.06],'white',[.7,.06,.09]);G.Q([.42,.36,-.8],[-.84,0,0],[0,.32,.02],'art');for(const s of [1,-1])for(const q of [s])G.Q([s*.43,.55,s>0?-.1:-.78],[0,0,s>0?-.68:.68],[0,.42,0],'art');
  const n=7,cs=[[.75,.1,.12],[.1,.35,.65],[.9,.65,.1],[.08,.45,.25]];for(let i=0;i<n;i++){const a=-.35+i/n*2.0,b=-.35+(i+1)/n*2.0,P0=t=>[-.72+Math.sin(t)*.0-Math.cos(t)*.12+Math.max(0,Math.sin(t))*.35,1.28+Math.sin(t)*.52],[z0,y0]=P0(a),[z1,y1]=P0(b);G.Q([.45,y0,z0],[-.9,0,0],[0,y1-y0,z1-z0],'white',cs[i%4]);G.Q([-.45,y0,z0],[.9,0,0],[0,y1-y0,z1-z0],'white',cs[i%4].map(v=>v*.4))}return G.geo()});
 const poleG=()=>prop('pole',()=>join([[cyl(.09,.13,8.2,8),'#84827a',0,4.1,0],[box(1.7,.1,.1),'#4a4d4c',0,7.7,0],[box(1.2,.1,.1),'#4a4d4c',0,7.1,0],...[-.75,-.35,.35,.75].map(x=>[cyl(.04,.05,.14,6),'#c9c4b8',x,7.83,0]),[box(.42,.6,.35),'#6d7472',.2,5.2,-.2]]));
 // people: pictures of standing and walking adults, front and back
 // sheets of 16 pictures by 8 steps: 8 people, front and back, through one recorded walk. The drawing is done in the vertex shader, so a full street costs one draw call
 const PU={wT:{value:0},wC:{value:new T.Vector3()},wN:{value:0}},mPs={};
 const walkV=q=>{bendV(q);Object.assign(q.uniforms,PU);q.vertexShader='attribute vec4 wk;attribute vec3 wq;uniform float wT,wN;uniform vec3 wC;\n'+q.vertexShader.replace('#include <uv_vertex>',`#include <uv_vertex>
vec3 wP=(modelMatrix*vec4(position,1.)).xyz;float wR=max(wk.z,.01),wS=wT*wk.x+wk.y*wR*2.,wM=mod(wS,wR*2.),wO=wk.x>0.?(wM<wR?wM:2.*wR-wM):0.;wP.z+=wO;
float wB=wk.x>0.?(wM<wR?1.:0.):wq.z,wA=step(wP.z,wC.z);wB=abs(wB-wA);
float wF=wk.x>0.?floor(mod(wT*wk.x/1.27*6.667+wk.y*8.,8.)):0.;
#ifdef USE_MAP
vMapUv=vec2((wq.x*2.+wB+uv.x)/16.,1.-(wF+1.-uv.y)/8.);
#endif
`).replace('#include <begin_vertex>',`#include <begin_vertex>
{vec2 wD=wP.xz-wC.xz;float wL=max(length(wD),.5);vec2 wX=vec2(wD.y,-wD.x)/wL;transformed.xz+=wX*(.5-uv.x)*wq.y*.5;transformed.y+=uv.y*wq.y;transformed.z+=wO;if(length(wD)<wN)transformed=vec3(0.,-90.,0.);}`)};
 let ld=null;const loadW=()=>ld??=window.STREET?Promise.resolve():lib('walkers.js');setTimeout(()=>MEM>2&&loadW().catch(()=>{ld=null}),12000);
 const people=k=>{if(mPs[k])return mPs[k];const m=mat({color:0xffffff,roughness:1,side:T.DoubleSide,alphaTest:.45,envMapIntensity:.6,vertexColors:true}),d=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,alphaTest:.45,side:T.DoubleSide});m.onBeforeCompile=walkV;d.onBeforeCompile=q=>{walkV(q)};m.visible=false;m.userData.d=d;
  loadW().then(()=>{const im=new Image();im.onload=()=>{const t=new T.Texture(im);t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;t.needsUpdate=true;m.map=d.map=t;m.visible=true;m.needsUpdate=d.needsUpdate=true};im.src=STREET[k]}).catch(()=>{});return mPs[k]=m};
 // l: {x,y,z,s,b back to the camera,st standing,rg metres walked before turning,p which person}
 const crowd=(o,l,k='a',ps=[0,1,2,3,4,5,6,7])=>{if(!l.length)return;const p=[],n=[],u=[],c=[],w=[],e=[],ix=[];for(const a of l){const b=p.length/3,t=.86+r()*.2,W=[a.st?0:1.05+r()*.45,r(),a.rg||5+r()*9],E=[a.p??ps[Math.floor(r()*ps.length)],1.86*(a.s||1),a.b?1:0];for(const [U,V] of [[0,0],[1,0],[1,1],[0,1]]){p.push(a.x,a.y,a.z);n.push(0,.35,-.94);c.push(t,t,t);u.push(U,V);w.push(...W,0);e.push(...E)}ix.push(b,b+1,b+2,b,b+2,b+3)}const g=new T.BufferGeometry();for(const [q,a,s] of [['position',p,3],['normal',n,3],['uv',u,2],['color',c,3],['wk',w,4],['wq',e,3]])g.setAttribute(q,new T.Float32BufferAttribute(a,s));g.setIndex(ix);const q=flat(o,g,people(k));q.userData.cw=l.map((a,i)=>({x:a.x,y:a.y,z:a.z,v:w[i*16],ph:w[i*16+1],rg:Math.max(w[i*16+2],.01),p:e[i*12],s:a.s||1,b:e[i*12+2],k}));q.customDepthMaterial=q.material.userData.d;return q};

 // the thirteen street people in 3D. Bones for every frame of the walk and of standing still live in a small texture, so each person type is one draw call
 const PED=(()=>{const NM={a:['M15','F06','M02','F03','M17','F05','M10','F09'],b:['F01','M02','F11','M17','F14','M10','M19','F10']},full=k=>(k[0]==='F'?'Female':'Male')+'_Adult_'+k.slice(1),CAP=40,KD={};let st=0,LS=null,hk=null,E1c=[];
  const inj=(q,U)=>{Object.assign(q.uniforms,U);q.vertexShader='uniform sampler2D bT;uniform vec2 bW;attribute vec4 sI,sW;attribute vec3 aF;mat4 pM;\nmat4 bn(float b,float f){int x=int(b)*3,y=int(f);vec4 A=texelFetch(bT,ivec2(x,y),0),B=texelFetch(bT,ivec2(x+1,y),0),C=texelFetch(bT,ivec2(x+2,y),0);return mat4(A.x,B.x,C.x,0.,A.y,B.y,C.y,0.,A.z,B.z,C.z,0.,A.w,B.w,C.w,1.);}\nmat4 bf(float f){return bn(sI.x,f)*sW.x+bn(sI.y,f)*sW.y+bn(sI.z,f)*sW.z;}\n'+q.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\n transformed=(pM*vec4(position,1.)).xyz;');
   const pre=' {float n=aF.y>.5?bW.y:bW.x,o=aF.y>.5?bW.x:0.,f=fract(aF.x)*n,a=floor(f);pM=bf(o+a)*(1.-f+a)+bf(o+mod(a+1.,n))*(f-a);}\n';q.vertexShader=q.vertexShader.includes('#include <beginnormal_vertex>')?q.vertexShader.replace('#include <beginnormal_vertex>',pre+'vec3 objectNormal=mat3(pM)*normal;'):q.vertexShader.replace('void main() {','void main() {\n'+pre)};
  const kind=n=>{if(KD[n])return KD[n];const D=PEDS.p[n],A=(s,C)=>bkArr(s,C),g=new T.BufferGeometry(),p=A(D.p,Int16Array),N=p.length/3,sw=A(D.sw,Uint8Array),w=new Float32Array(sw.length);for(let i=0;i<sw.length;i+=4){const t=sw[i]+sw[i+1]+sw[i+2]||1;for(let j=0;j<3;j++)w[i+j]=sw[i+j]/t}
   const at=(k,a,s,z)=>g.setAttribute(k,new T.BufferAttribute(a,s,z));at('position',Float32Array.from(p,v=>v/10000),3);const nr=A(D.n,Int8Array);for(let i=0;i<nr.length;i+=3)if(!(nr[i]||nr[i+1]||nr[i+2]))nr[i+1]=127;at('normal',nr,3,true);at('uv',Float32Array.from(A(D.u,Int16Array),v=>v/32000),2);at('sI',Float32Array.from(A(D.si,Uint8Array)),4);at('sW',w,4);g.setIndex(new T.BufferAttribute(A(D.i,Uint16Array),1));
   const aF=new T.InstancedBufferAttribute(new Float32Array(CAP*3),3);g.setAttribute('aF',aF);const f=A(D.f,Int16Array),bt=new T.DataTexture(Float32Array.from(f,(v,i)=>v/(i%4===3?8000:16000)),D.nb*3,PEDS.W+PEDS.I,T.RGBAFormat,T.FloatType);bt.needsUpdate=true;const U={bT:{value:bt},bW:{value:new T.Vector2(PEDS.W,PEDS.I)}};
   const im=new Image(),t=new T.Texture(im);im.onload=()=>{t.needsUpdate=true;KD[n].ok=1};im.src=D.tex;t.flipY=false;t.colorSpace=T.SRGBColorSpace;t.anisotropy=4;const m=mat({map:t,roughness:.82,alphaTest:.42,side:T.DoubleSide,envMapIntensity:.6}),dm=new T.MeshDepthMaterial({depthPacking:T.RGBADepthPacking,map:t,alphaTest:.42,side:T.DoubleSide});
   m.onBeforeCompile=q=>{bendV(q);inj(q,U)};m.customProgramCacheKey=()=>'ped';dm.onBeforeCompile=q=>{bendV(q);inj(q,U)};dm.customProgramCacheKey=()=>'pedD';const M=new T.InstancedMesh(g,m,CAP);M.customDepthMaterial=dm;M.count=0;M.frustumCulled=false;M.receiveShadow=true;M.instanceMatrix.setUsage(T.DynamicDrawUsage);aF.setUsage(T.DynamicDrawUsage);return KD[n]={M,aF,dur:D.dur,ok:0}};
  const O=new T.Object3D(),wp=new T.Vector3();
  return {step(c,scn){if(opt.q<1&&opt.res!=1&&matchMedia('(pointer:coarse)').matches&&(navigator.deviceMemory||4)<=3){PU.wN.value=0;return}
   if(!st){if(hk!==chunks){}st=1;(MEM>2?wait(6000).then(()=>extra('PEDS','peds.js')):new Promise(()=>{})).then(()=>{st=window.PEDS?2:3})}if(st!==2)return;
   if(hk!==chunks){hk=chunks;LS=[];for(const h of chunks)h.traverse(o=>{if(o.userData.cw){LS.push(o);for(const a of o.userData.cw)kind(full(NM[a.k][a.p]))}})}
   for(const n in KD)KD[n].M.count=0;const lim=[12,24,CAP-4][opt.q]||12,R=[34,48,64][opt.q]||34,W=PU.wT.value,C=PU.wC.value,L=[];
   for(const o of LS){if(!o.visible||!o.parent)continue;const e=o.matrixWorld.elements,oz=e[14],ox=e[12];if(oz-C.z>R+4||oz+CH<C.z-R)continue;for(const a of o.userData.cw){const z0=oz+a.z-C.z;if(z0>R||z0<-R-a.rg)continue;let f=a.b?1:0,wo=0,m=0;if(a.v){const S=W*a.v+a.ph*a.rg*2;m=((S%(a.rg*2))+a.rg*2)%(a.rg*2);f=m<a.rg?1:0;wo=f?m:2*a.rg-m}const x=ox+a.x,z=oz+a.z+wo,d=Math.hypot(x-C.x,z-C.z);if(d<R)L.push([d,a,x,e[13]+a.y,z,f,m])}}
   if(LS.length&&L.some(q=>!KD[full(NM[q[1].k][q[1].p])].ok)){PU.wN.value=0;return}
   L.sort((a,b)=>a[0]-b[0]);PU.wN.value=L.length>lim?L[lim][0]-.01:R;const n=Math.min(lim,L.length);
   for(let i=0;i<n;i++){const [d,a,x,y,z,f,m]=L[i],K=KD[full(NM[a.k][a.p])];let r=f?0:Math.PI;if(a.v){const t=(f?a.rg-m:2*a.rg-m);if(t<.6)r+=(1-t/.6)*Math.PI}else r+=(a.ph-.5)*1.3;// turns round on the spot at the end of the path
    O.position.set(x,y,z);O.rotation.y=r;O.scale.setScalar(a.s*(.97+a.ph*.05));O.updateMatrix();const c2=K.M.count++;K.M.setMatrixAt(c2,O.matrix);K.aF.setXYZ(c2,a.v?W*a.v/1.27/K.dur[0]+a.ph:W/K.dur[1]*(.8+a.ph*.3)+a.ph*7,a.v?0:1,0)}
   for(const k in KD){const M=KD[k].M;if(M.count){if(M.parent!==scn)scn.add(M);M.visible=true;M.castShadow=opt.q>0;M.instanceMatrix.needsUpdate=true;KD[k].aF.needsUpdate=true}else M.visible=false}},get n(){return Object.values(KD).reduce((s,k)=>s+k.M.count,0)}}})();
 window.__ped=PED;
 // cables: thin lines that hang between the poles
 let mW1=null;const cables=(o,l)=>{const p=[];for(const [a,b,sg] of l){let q=a;for(let i=1;i<=7;i++){const t=i/7,z=[0,1,2].map(j=>a[j]+(b[j]-a[j])*t);z[1]-=sg*4*t*(1-t);p.push(...q,...z);q=z}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));mW1??=bendy(new T.LineBasicMaterial({color:0x1b1d1e}));const q=new T.LineSegments(g,mW1);q.frustumCulled=false;o.add(q)};
 let gS=null,mAutoY=null;
 const signPool=(o,l)=>{gS??=bendy(new T.MeshBasicMaterial({map:glowT,transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:0}));const g=new T.PlaneGeometry(9,6.5);g.rotateX(-Math.PI/2);const q=inst(g,gS,l.map(a=>({x:a.x,y:.2,z:a.z,c:new T.Color(...a.c)})),0);q.userData.noMir=1;q.renderOrder=1;o.add(q)};
 // Mumbai autos are black below and yellow on top
 const autoMat=k0=>{if(mAutoY)return mAutoY;if(!k0?.map)return k0;mAutoY=k0.clone();mAutoY.onBeforeCompile=k0.onBeforeCompile;const fill=()=>{const im=k0.map.image;if(!im?.width||im.complete===false){setTimeout(fill,200);return}const c=cv(im.width,im.height,(g,w,h)=>{g.drawImage(im,0,0);const d=g.getImageData(0,0,w,h),a=d.data;for(let i=0;i<a.length;i+=4){const R=a[i],G=a[i+1],B=a[i+2],mx=Math.max(R,G,B),mn=Math.min(R,G,B),s=mx?(mx-mn)/mx:0;if(s>.3&&G>=R*.95&&G>B){const w=clamp((mx-78)/44,0,1),q=w*w*(3-2*w),y=Math.min(1,.45+mx/130),b=mx/165;a[i]=y*238*(1-q)+b*44*q;a[i+1]=y*170*(1-q)+b*45*q;a[i+2]=y*16*(1-q)+b*48*q}}g.putImageData(d,0,0)}),t=tex(c);t.flipY=k0.map.flipY;t.wrapS=k0.map.wrapS;t.wrapT=k0.map.wrapT;t.repeat.copy(k0.map.repeat);t.offset.copy(k0.map.offset);t.anisotropy=8;mAutoY.map=t};fill();return mAutoY};
 const parked=(o,l,k)=>{const v=l.length&&vehKind('auto-rickshaw');if(!v)return;const m=k==='mumbai'?autoMat(v.mat):v.mat;if(!v.paint.attributes.position)return;const a=l.map(a=>({x:a.x,y:a.y||0,z:a.z,r:a.r,s:1}));const g=new T.Group();g.add(inst(v.paint,m,a));if(v.tail)g.add(inst(v.tail,(P.mt??=mat({color:0x5a0d08,roughness:.4})),a,0));o.add(g);o.userData.au=g};
 const lamps=(o,la,h0=1)=>{o.add(inst(lampG,mV,la));o.add(inst(headG,window.LAMPH??=new T.MeshBasicMaterial({color:0xffe0a8}),la,0));const pl=new T.PlaneGeometry(17,26);pl.rotateX(-Math.PI/2);const g=inst(pl,CITYA.glowM??=lampMul(bendy(new T.MeshBasicMaterial({map:glowT,transparent:true,blending:T.CustomBlending,blendEquation:T.AddEquation,blendSrc:T.DstColorFactor,blendDst:T.OneFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor,depthWrite:false,opacity:.26}))),la.map(a=>({x:a.x>0?4.5:-4.5,y:.03,z:a.z})),0);g.userData.noMir=1;o.add(g);if(window.WETB)o.add(WETB.lampBeams(la))};
 const zebra=(G,z)=>{for(let x=-8;x<8.1;x+=1.15)for(let j=0;j<2;j++)G.Q([x+.3,.018,z+j*1.6],[-.6,0,0],[0,0,1.6],'white',[.8,.8,.77]);for(let x=-7.4;x<7.4;x+=3.7)G.Q([x+3.7,.018,z-2.2],[-3.7,0,0],[0,0,.35],'white',[.8,.8,.77])};
 const far=(o,l)=>{const bg=box(1,1,1);bg.translate(0,.5,0);{const u=bg.attributes.uv;for(let i=8;i<12;i++)u.setXY(i,0,0)}o.add(inst(bg,CITYA.m,l,0),inst(bg,CITYA.roofM,CITYA.roof(l),0))};
 /* the street itself */
 const street=(k,i)=>{const D=TXT[k],M=ms(k),o=new T.Group(),G=maker(),pools=[],pe=[],tr=[],pal=[],au=[],sc=[],ca=[],st=[],rk=[],tk=[],po=[],wi=[],fr=[],dh=k==='dhaka';R1=i*7919+k.length*313+5;
  const sea=!dh&&i===1,fly=dh&&i===1,X=dh?13.4:14;
  for(const s of [1,-1]){const cut=s<0&&sea;if(cut)continue;let z=0;while(z<CH-6){let w=Math.min(CH-z,ri(8,17));if(CH-z-w<7)w=CH-z;const lane=r()<(dh?.05:.09)&&z>20&&z<CH-30;if(lane){z+=5.5;continue}
     const fz=fly&&s<0&&z<560&&z+w>40,X1=fz?X+15:X+r()*.5,fl=dh?3+Math.floor(r()**1.3*5):2+Math.floor(r()**1.5*4);const h=block(G,D,k,s,X1,z,w-(r()<.3?.5:0),fl,pools);if(r()<.75)tk.push({x:s*(X1+2.2),y:h-.75,z:z+w*ri(.25,.75)});if(r()<.12&&!fz){const y=h+.3,q=s>0?1:-1;G.Q([s*(X1+.6)+5.2,y,z+w/2],[-9.4,0,0],[0,4.7,0],'bill');for(const e of [-3,3])G.B(s*(X1+.6)+.5+e-.08,h-.8,z+w/2+.05,s*(X1+.6)+.5+e+.08,y+4.4,z+w/2+.2,'white',[.25,.27,.28])}
     // boards that stick out over the footpath
     for(let j=0;j<w/6;j++)if(r()<.62&&fl>1){const c='v'+Math.floor(r()*4),y=4.3+r()*2.6,zz=z+1+r()*(w-2),wd=.85,ht=3.1;const x0=s*(X1-.15)-(s>0?0:-0);G.Q([s>0?x0:x0+wd,y,zz],[-wd,0,0],[0,ht,0],c);G.Q([s>0?x0-wd:x0,y,zz+.14],[wd,0,0],[0,ht,0],c);if(j<1)pools.push({x:s*(X1-3),z:zz,c:[[1,.25,.25],[.3,1,.6],[.4,.7,1],[1,.4,.85]][+c[1]],s:1})}
     z+=w}
   // second row behind, in the haze
  }
  far(o,Array.from({length:40},(_,j)=>{const s=j%2?1:-1;if(sea&&s<0)return null;return {x:s*ri(46,120),z:j*15+r()*8,sx:ri(12,20),sz:ri(12,18),sy:dh?ri(16,38):ri(14,70),s:1}}).filter(Boolean));
  // footpath and what stands on it
  for(const s of [1,-1]){const pr=s<0&&sea,fz=fly&&s<0;let z=3+(s<0?3:0),n=0;while(z<CH-4){const x=s*10.55,a=r();n++;
    if(!pr&&n%4===1&&!fz){tr.push({x:s*(11.1+r()*.5),y:.1,z,r:r()*6,s:dh?1.05+r()*.25:1.32+r()*.35});z+=5}
    else if(pr&&n%3===1){pal.push({x:s*(11+r()*.4),y:.1,z,r:r()*6,s:1+r()*.35});z+=5}
    else if(a<(dh?.07:.12)&&!pr){for(let j=0;j<1+r()*2.4;j++){au.push({x:s*(10.35+r()*.2),y:.18,z,r:(r()-.5)*.12});z+=3.6}}
    else if(a<(dh?.55:0)&&!pr){for(let j=0;j<2+r()*3;j++){rk.push({x:s*(10.3+r()*.5),y:.18,z,r:(r()-.5)*.5});z+=2.5}}
    else if(a<(dh?.62:.36)){for(let j=0;j<2+r()*4;j++){sc.push({x:s*(10.3+r()*.25),y:.18,z,r:s*(1.0+r()*.25),c:hx(pk(['#c22a22','#1f4f8f','#e8e6e0','#2a2d30','#c9a227','#5d7f73']))});z+=.95}z+=1}
    else if(a<.6){ca.push({x:s*10.6,y:.18,z:z+1,r:(r()-.5)*.3});pe.push({x:s*11.6,y:.18,z:z+1.4,st:1});z+=4.4}
    else if(a<.78){st.push({x:s*10.75,y:.18,z:z+1.3,r:0});for(let j=0;j<3;j++)pe.push({x:s*(10.1+r()*1.7),y:.18,z:z+3+r()*1.2,st:1,b:r()<.5});pe.push({x:s*11.9,y:.18,z:z+1.4,st:1});z+=5.2}
    else{for(let j=0;j<2+r()*3;j++)pe.push({x:s*ri(9.9,11.6),y:.18,z:z+r()*3,st:r()<.5,rg:3,b:r()<.5});z+=4}}
   for(let j=0;j<(pr?70:46);j++)pe.push({x:s*ri(12,pr?15.6:13),y:.18,z:r()*CH,s:.93+r()*.12,r:(r()-.5)*.5,b:r()<.5})}
  // poles on the screen-left side, crossing wires and rows of small flags
  for(let z=12;z<=CH+1;z+=dh?24:33.0){const q=Math.min(z,CH);if(z<CH)po.push({x:9.75,z,r:0,y:.1});const z1=z-(dh?24:33);for(const x of [-.75,-.35,.35,.75])wi.push([[9.75+x,7.95,Math.max(0,z1)],[9.75+x,7.95,q],.5+r()*.5]);if(dh)for(let j=0;j<4;j++)wi.push([[9.6,6.2-j*.12,Math.max(0,z1)],[9.6,6.2-j*.12,q],.8+r()*.9])}
  for(let z=30;z<CH;z+=dh?38:75){if(sea)break;const y=7.4+r();wi.push([[X,y,z],[-X,y+.4,z+r()*4],1]);if(!dh||r()<.5)for(let j=1;j<34;j++){const t=j/34,x=X-2*X*t,yy=y-4*t*(1-t);G.Q([x+.17,yy-.38,z+3],[-.34,0,0],[0,.38,0],'white',[[.85,.4,.05],[.9,.88,.8],[.06,.42,.12],[.75,.08,.12],[.9,.7,.08]][j%5]);if(j===1)wi.push([[X,y,z+3],[-X,y,z+3],1])}}
  zebra(G,150);zebra(G,450);
  const la=[];for(let z=10;z<CH;z+=40){la.push({x:EDGE+.9,z});if(!fly)la.push({x:-EDGE-.9,z:z+20,r:Math.PI})}
  if(sea){ // promenade: tiles, sea wall, benches, water and the far side of the bay
   for(let z=0;z<CH;z+=20){G.Q([-9.2,.19,z],[-7.6,0,0],[0,0,20],'plain',[.75,.72,.68]);G.B(-17.3,-1.4,z,-16.6,.95,z+20,'plain',[.8,.78,.74],'plain','bzZ');if(z%40===0){G.B(-15.9,.18,z+4,-15.3,.62,z+6.4,'plain',[.62,.6,.57])}for(let j=0;j<9;j++){const x=-18.2-r()*2.6,q=z+r()*20,h=.5+r()*.7;G.B(x-.6,-1.3,q-.5,x+.6,-1.3+h,q+.6,'plain',[.45,.44,.42])}}
   const w=new T.PlaneGeometry(900,CH,24,60);w.rotateX(-Math.PI/2);const wm=P.sea??=(m=>(waterize(m,0),m))(mat({color:0x24565c,normalMap:tWave,roughness:.16}));const q=flat(o,w,wm,0);q.position.set(-17-450,-.95,CH/2);q.userData.noMir=1;
   far(o,Array.from({length:46},(_,j)=>({x:-ri(300,430),z:j*13+r()*8,sx:ri(14,24),sz:ri(12,20),sy:ri(18,95),s:1})))}
  if(!sea)for(const s of [1,-1])for(let z=0;z<CH;z+=30)G.Q(s>0?[120,-.02,z]:[-13,-.02,z],[s>0?-107:-107,0,0],[0,0,30],'plain',[.4,.38,.35]);
  if(fly){const y=z=>{const q=t=>{t=clamp(t,0,1);return t*t*(3-2*t)};return 7.6*Math.min(q((z-30)/120),q((570-z)/120))+.15},cx=-18.4,hw=4.4,cc=[.72,.72,.7];
   for(let z=30;z<570;z+=10){const a=y(z),b=y(z+10),d=b-a;G.Q([cx+hw,a,z],[-2*hw,0,0],[0,d,10],'plain',[.3,.3,.31]);G.Q([cx-hw,a-.9,z],[2*hw,0,0],[0,d,10],'plain',[.42,.42,.41]);for(const s of [1,-1]){const x=cx+s*hw;G.Q(s>0?[x,a-.9,z+10+0]:[x,a-.9,z],[0,s>0?0:d,s>0?-10:10],[0,1.85,0],'plain',cc);G.Q(s>0?[x-.2,a,z]:[x+.2,a,z+10],[0,0,s>0?10:-10],[0,.95,0],'plain',cc);G.Q([x+(s>0?0:.2),a+.95,z],[-.2,0,0],[0,d,10],'plain',cc)}}
   for(let z=80;z<530;z+=30){const h=y(z)-.9;if(h<2.2)continue;G.B(cx-.8,0,z-.8,cx+.8,h-1,z+.8,'plain',cc);G.B(cx-3.6,h-1.05,z-.9,cx+3.6,h,z+.9,'plain',cc);G.Q([cx+.81,.3,z+.8],[0,0,-1.6],[0,1.3,0],'art');G.Q([cx+.6,1.5,z-.81],[-1.2,0,0],[0,.55,0],'n'+Math.floor(r()*12))}
   for(let z=100;z<500;z+=6.2)if(r()<.75){st.push({x:cx+2.6,y:.02,z,r:0});pe.push({x:cx+4.2,y:.02,z:z+r()*2,st:1,b:r()<.5})}}
  flat(o,G.geo(),M);
  if(tr.length){o.add(inst(veg.oak[0],mK,tr));const l=inst(veg.oak[1],veg.mL,tr.map(a=>({...a,c:tone()})));o.add(l)}if(pal.length)o.add(inst(veg.palm[0],mK,pal),inst(veg.palm[1],veg.mF,pal));
  o.add(inst(tank(),mV,tk));o.add(inst(poleG(),mV,po));cables(o,wi);
  // small things are kept in 100 m pieces and drawn only near the player
  o.userData.sec=[];for(let j=0;j<CH/100;j++){const q=new T.Group(),z0=j*100+50;q.position.z=z0;const w=l=>l.filter(a=>Math.min(CH/100-1,Math.floor(a.z/100))===j).map(a=>({...a,z:a.z-z0})),S1=w(sc),C1=w(ca),T1=w(st),K1=w(rk);
   if(S1.length)q.add(inst(scooter(),P.ms??=mat({vertexColors:true,roughness:.4,metalness:.15}),S1.map(a=>({...a,c:new T.Color(...a.c)}))));if(C1.length)q.add(inst(cart(),mV,C1),inst(load(),M,C1));if(T1.length)q.add(inst(stall(),M,T1));if(K1.length)q.add(inst(rick(),mV,K1),inst(hood(),M,K1));parked(q,w(au),k);o.add(q);o.userData.sec.push(q)}
  crowd(o,pe,'a',dh?[0,1,2,4,5,0,1,6]:[0,1,2,3,4,5,6,7]);lamps(o,la);signPool(o,pools.filter((_,j)=>j%2===0));o.userData.tri=G.n;return o};
 // kerb and footpath strips replace the guard rails on city streets
 let kr=null;const kerbs=on=>{if(!kr&&on){const kt=(a,b)=>tex(cv(16,64,(g,w,h)=>{g.fillStyle=a;g.fillRect(0,0,w,h/2);g.fillStyle=b;g.fillRect(0,h/2,w,h/2);R1=9;for(let i=0;i<120;i++){g.fillStyle=`rgba(40,36,30,${r()*.3})`;g.fillRect(r()*w,r()*h,2+r()*5,1+r()*4)}}));
   const pv=tex(cv(256,256,(g,w,h)=>{g.fillStyle='#77736b';g.fillRect(0,0,w,h);R1=5;for(let y=0;y<8;y++)for(let x=-1;x<4;x++){const v=128+r()*44;g.fillStyle=`rgb(${v+10*(r()<.2)},${v-4},${v-14})`;g.fillRect(x*64+(y%2)*32+2,y*32+2,60,28);if(r()<.3){g.fillStyle='rgba(30,26,20,.18)';g.fillRect(x*64+(y%2)*32+2+r()*30,y*32+4,20+r()*20,16)}}for(let i=0;i<60;i++){g.fillStyle='rgba(60,20,14,.28)';g.beginPath();g.arc(r()*w,r()*h,1+r()*3,0,7);g.fill()}}));
   const m1=mat({map:kt('#c9a21e','#191a1b'),roughness:.8,side:T.DoubleSide}),m2=mat({map:pv,roughness:.85,envMapIntensity:.5});kr={m1,m2,ty:m1.map,tw:kt('#d8d6cf','#191a1b'),l:[]};const a=EDGE+.42;for(const x of [a,-a])kr.l.push(strip(x,x,.2,-.02,10,[1,2,1],m1));kr.l.push(strip(a+.28,a,.2,.2,10,[1,2,1],m1),strip(-a,-a-.28,.2,.2,10,[1,2,1],m1),strip(15.2,a+.28,.19,.19,20,[2.6,2.6],m2,2),strip(-a-.28,-15.2,.19,.19,20,[2.6,2.6],m2,2));for(const o of kr.l.slice(0,2)){const t=o.geometry.attributes.uv;for(let i=0;i<t.count;i++)t.setX(i,.5)}}if(kr)for(const o of kr.l)o.visible=!!on};

 const vs=new T.Vector3();
 return {street,ms,MS,kerbs,CE,maker,
  crowd,near(c,d=0){PU.wT.value=(PU.wT.value+d)%3600;PU.wC.value.setFromMatrixPosition(c.matrixWorld);PED.step(c,S);for(const h of chunks)if(h.userData.sec)for(const q of h.userData.sec){const z=vs.setFromMatrixPosition(q.matrixWorld).applyMatrix4(c.matrixWorldInverse).z;q.visible=z<110&&z>(opt.q<1?-150:-250);if(q.userData.au)q.userData.au.visible=z>(opt.q<1?-110:-190)}},
  rh:()=>!(TH3[opt.loc]?.left??!['us','ae'].includes(opt.country)),
  sk:()=>(opt.night?1:0)+(opt.dusk&&!opt.night?'d':''),
  // called at the end of setLoc
  apply(n,t){const th=TH3[n],nt=t.stars?1:0;kerbs(th.kerb);for(const x of rails)x.visible=!th.kerb;if(kr&&th.kerb)kr.m1.map=th.kerb===2?kr.tw:kr.ty;for(const k in MS)MS[k].emissiveIntensity=nt?(opt.q>=1?(opt.dusk&&!opt.night?1.5:2.1):1.15):.3;if(gS)gS.opacity=nt?(opt.wet?.5:.3)*(opt.dusk&&!opt.night?.6:1):0;if(mAutoY||n==='mumbai')for(const c of fleet)if(c.t===6&&c.k.mat){const m=c.body?.[0]||c.g.children[0];m.userData.m0??=m.material;m.material=n==='mumbai'?autoMat(m.userData.m0):m.userData.m0}if(window.WETB)WETB.apply(n,t)},
  // choose the next vehicle by the map's own mix (weights by type: sedan, hatch, SUV, electric, truck, bus, auto)
  pick(f){const w0=TH3[opt.loc]?.mix,w=w0&&('auto-rickshaw' in w0?w0.num??={0:w0['green-sedan-car'],1:w0['beige-hatchback-car'],2:w0['black-suv'],3:w0['white-electric-car'],4:w0['indian-decorated-truck'],5:opt.loc==='dubai'?.2:0,6:0}:w0);if(!w)return f[Math.floor(rnd()*f.length)];const n={};for(const c of f)n[c.t]=(n[c.t]||0)+1;let s=0;for(const t in n)s+=w[t]||0;if(!s)return f[Math.floor(rnd()*f.length)];let x=rnd()*s;for(const t in n){x-=w[t]||0;if(x<=0){const l=f.filter(c=>c.t==t);return l[Math.floor(rnd()*l.length)]}}return f[0]}}})();
TH3.mumbai={top:'#6a93b4',hor:'#e2d8c3',gr:'#6d675c',sunC:'#ffe6bf',sun:[.5,.74,-.42],si:3.3,hi:1.45,hemi:['#dcdcd6','#7a6c58'],fog:'#cfc6b4',f:[90,620],exp:.95,hill:'#a9a598',ground:[.5,.46,.4],stars:0,cl:.8,left:true,flat:1,kerb:1,sea:1,mix:{0:3,1:5,2:2,3:1,4:1.4,5:2.4,6:6},signs:[['Samudra Marg','1 km'],['Bazaar Peth','Exit 7, 2 km'],['Aaru City','Keep left']]};
TH3.dhaka={top:'#7f9db0',hor:'#d5d6cd',gr:'#63645e',sunC:'#fff0d4',sun:[-.45,.72,-.45],si:2.9,hi:1.65,hemi:['#d8dedd','#6f6a5e'],fog:'#c2c5bd',f:[70,520],exp:.95,hill:'#9aa09a',ground:[.42,.42,.4],stars:0,cl:.95,left:true,flat:1,kerb:2,mix:{0:3,1:3,2:2,3:.6,4:1.6,5:3,6:8},signs:[['Shalik Bazar','1 km'],['Padma Avenue','Exit 7, 2 km'],['River Port','Keep left']]};
/* ---------- Team E1: the wet street. A real mirror picture for the wet road (High, Ultra), rings and
   splashes of rain, light beams of lamps and headlights in haze. All of it runs on the game clock. ---------- */
const WETB=(()=>{
 const u={e1m:{value:null},e1o:{value:0},e1v:{value:new T.Vector2(1,1)}},cm=new T.PerspectiveCamera(),MY=new T.Matrix4().makeScale(1,-1,1),FXM=new T.Matrix4().makeScale(-1,1,1);cm.matrixAutoUpdate=false;cm.matrixWorldAutoUpdate=false;
 let rt=null,fr=0,hide=null,hk=null;
 const road=q=>{Object.assign(q.uniforms,u);q.fragmentShader='uniform sampler2D e1m;uniform float e1o;uniform vec2 e1v;\n'+q.fragmentShader.replace('#include <opaque_fragment>',`
if(e1o>.5&&a2w>.01){float ed=length(vViewPosition);vec2 rp=vec2(0.);
 if(ed<45.){for(int k=0;k<2;k++){float fk=float(k);vec2 p=vA2.xz*(1.6+fk)+fk*7.3,c=floor(p),f=fract(p)-.5;float h0=a2h(c+fk*31.),t=fract(a2t*(1.1+h0*.5)+h0*9.);vec2 d=f-(vec2(a2h(c+3.1),a2h(c+8.7))-.5)*.4;float l=length(d),rr=t*.4;rp+=d/max(l,.02)*sin((l-rr)*50.)*smoothstep(.075,.0,abs(l-rr))*(1.-t);}rp*=smoothstep(45.,14.,ed)*a2w;}
 vec3 upv=normalize((viewMatrix*vec4(0.,1.,0.,0.)).xyz);float ca=clamp(dot(normalize(vViewPosition),upv),0.,1.),fr=.02+.98*pow(1.-ca,5.);
 vec2 su=gl_FragCoord.xy/e1v;su.x=1.-su.x;float rg=1.-a2p,gn=a2n(vA2.xz*vec2(11.,2.5))-.5;vec3 rf=vec3(0.);
 for(int i=0;i<4;i++){float j=(float(i)+a2h(gl_FragCoord.xy*.37+float(i)*5.1))*.25-.5;rf+=min(texture2D(e1m,clamp(su+rp*vec2(.016,.03)+vec2(gn*.014,j*.11)*rg,.003,.997),rg*1.6).rgb,vec3(14.));}
 rf*=.25;float k=clamp(.17+fr*2.7,0.,.93)*mix(.62,1.,a2p)*smoothstep(.0,.7,a2w);
 outgoingLight=mix(outgoingLight,rf,k);outgoingLight+=(rf*.5+.03)*max(0.,rp.x*.5-rp.y*.7)*(.35+.65*a2p);}
#include <opaque_fragment>`)};
 const on=()=>opt.wet&&opt.q>=1&&FX.on&&act===S;
 const size=(w,h)=>{const k=opt.q>=2?.5:.38,a=Math.max(64,w*k|0),b=Math.max(32,h*k|0);if(rt&&rt.width===a&&rt.height===b)return;rt?.dispose();rt=new T.WebGLRenderTarget(a,b,{type:T.HalfFloatType,generateMipmaps:true,minFilter:T.LinearMipmapLinearFilter,magFilter:T.LinearFilter});fr=0};
 // called just before the picture of the world is drawn; a,b = its size in pixels
 const mirror=(sc,cam,a,b)=>{const ok=on()&&sc===S;u.e1o.value=ok?1:0;if(sc===S&&opt.wet)mR.envMapIntensity=ok?.4:1.25;if(!ok){if(rt&&!opt.wet){rt.dispose();rt=null;u.e1m.value=null}return}
  u.e1v.value.set(a,b);size(a,b);if(opt.q<2&&fr++%2&&u.e1m.value)return;
  cam.updateMatrixWorld();cm.matrixWorld.multiplyMatrices(MY,cam.matrixWorld);cm.matrixWorldInverse.copy(cm.matrixWorld).invert();cm.projectionMatrix.multiplyMatrices(FXM,cam.projectionMatrix);cm.projectionMatrixInverse.copy(cm.projectionMatrix).invert();cm.near=cam.near;cm.far=cam.far;cm.layers.mask=cam.layers.mask;
  if(hk!==chunks){hk=chunks;hide=[...strips,sea,flakes,RAINA.o,sp,beams,puff.o,skid.o];for(const c of chunks)c.traverse(o=>{if(o.userData.noMir)hide.push(o)})}
  const was=hide.map(o=>o.visible);for(const o of hide)o.visible=false;const au=R.shadowMap.autoUpdate;R.shadowMap.autoUpdate=false;const h0=hdr.value;hdr.value=1;R.setRenderTarget(rt);R.render(sc,cm);hdr.value=h0;R.shadowMap.autoUpdate=au;hide.forEach((o,i)=>o.visible=was[i]);u.e1m.value=rt.texture};
 // drops that hit the ground
 const N=260,sg=new T.BufferGeometry();{const p=[];for(let i=0;i<N*3;i++)p.push(Math.random());sg.setAttribute('position',new T.Float32BufferAttribute(p,3))}
 const su={t:{value:0},o:{value:new T.Vector3()},H:{value:400},a:{value:.5}};
 const sp=new T.Points(sg,new T.ShaderMaterial({uniforms:su,transparent:true,depthWrite:false,vertexShader:`uniform float t,H;uniform vec3 o;varying float l;float h(float n){return fract(sin(n*12.9898)*43758.5453);}void main(){float q=t/.26+position.z*9.,n=floor(q);l=fract(q);vec3 p=vec3(o.x+(h(n+position.x*91.)-.5)*22.,.05,o.z+(h(n*1.7+position.y*57.)-.12)*34.);vec4 m=viewMatrix*vec4(p,1.);gl_PointSize=min((.07+.11*l)*H/max(1.,-m.z),40.);m.y+=(.04+.05*l);gl_Position=projectionMatrix*m;}`,
  fragmentShader:`uniform float a;varying float l;void main(){vec2 p=gl_PointCoord*2.-1.;float r=length(vec2(p.x,(p.y-.55)*2.6)),c=smoothstep(.16,.0,abs(r-(.2+.65*l)))*.55,j=smoothstep(.1,.0,abs(p.x))*smoothstep(.6-1.1*sin(l*3.14),.6,p.y)*step(p.y,.6);gl_FragColor=vec4(.86,.9,.94,(c+j)*a*(1.-l));}`}));sp.frustumCulled=false;sp.visible=false;sp.renderOrder=4;
 // soft beams, drawn as pictures with faded edges
 const bt=(f)=>{const t=new T.CanvasTexture(cv(64,128,(g,w,h)=>{const d=g.createImageData(w,h);for(let y=0;y<h;y++)for(let x=0;x<w;x++){const v=f(y/(h-1),Math.abs(x/(w-1)*2-1)),i=(y*w+x)*4;d.data[i]=d.data[i+1]=d.data[i+2]=255*clamp(v,0,1);d.data[i+3]=255}g.putImageData(d,0,0)}));return t},cone=a=>(y,x)=>{const w=a+(1-a)*y,e=1-smooth(.15,1,x/w);return e*(Math.pow(1-y,1.5)*.9+.07*(1-y))/(.35+w)},smooth=(a,b,x)=>{const t=clamp((x-a)/(b-a),0,1);return t*t*(3-2*t)};
 let lm=null;const lampM=()=>lm||(lm=bendy(new T.MeshBasicMaterial({map:bt(cone(.09)),color:0xffd9a0,transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,opacity:0})));
 const lampBeams=la=>{const g=new T.PlaneGeometry(7.5,8.2);g.translate(0,4.2,0);const o=inst(g,lampM(),la.map(a=>({x:a.x>0?a.x-2.1:a.x+2.1,y:0,z:a.z})),0);o.receiveShadow=false;o.renderOrder=3;return o};
 const hm=bendy(new T.MeshBasicMaterial({map:bt(cone(.2)),color:0xdfe9ff,transparent:true,blending:T.AdditiveBlending,depthWrite:false,side:T.DoubleSide,opacity:.3})),hg=new T.PlaneGeometry(5.6,17,1,6);hg.rotateX(Math.PI/2);hg.rotateY(Math.PI);{const p=hg.attributes.position,t=hg.attributes.uv;for(let i=0;i<p.count;i++){const a=(p.getZ(i)+8.5)/17;t.setY(i,1-a);p.setZ(i,a*17);p.setY(i,-.18*a)}}
 const beams=new T.InstancedMesh(hg,hm,26);beams.frustumCulled=false;beams.count=0;beams.renderOrder=3;const M=new T.Matrix4();
 const step=(d,cam)=>{E1.near(cam,d);if(!sp.parent){S.add(sp,beams)}su.t.value+=d;su.H.value=FX.px;su.o.value.set(cam.position.x,0,cam.position.z+2);sp.visible=!!opt.wet&&opt.q>=0;su.a.value=opt.night?.35:.5;
  const nt=opt.night||opt.dusk||TH3[opt.loc]?.stars;beams.visible=!!nt&&(opt.q>=1);if(beams.visible){let n=0;hm.opacity=opt.wet?.3:.12;const put=(x,z,dir,L)=>{if(n>=26)return;M.makeRotationY(dir<0?Math.PI:0);M.setPosition(x,.72,z+dir*L/2);beams.setMatrixAt(n++,M)};if(me.lt&&(opt.hcam!==0))put(-me.u,me.s,1,4.2);for(const c of fleet)if(c.on&&c.g.visible&&!c.wreck&&Math.abs(c.z-me.s)<190)put(-c.u,c.z,c.dir||1,c.k.L);beams.count=n;beams.instanceMatrix.needsUpdate=true}
  // shutter blur for the final picture (Ultra)
  A2.mb=opt.q>=2&&!paused?Math.max(0,me.v)*.0095:0;const cd=Math.abs(cam.position.z-me.s);A2.mbz=opt.hcam===0?2.4:cd+2.9};
 return {road,mirror,step,lampBeams,u,get rt(){return rt},apply(n,t){hk=null;const nt=!!t.stars;lampM().opacity=nt?(opt.wet?.34:.13)*(opt.dusk&&!opt.night?.6:1):0;lampM().visible=nt&&(opt.q>=1||!!opt.wet)}}})();
let i9=1;const BUILD={
 village(){const g=new T.Group(),pd=new T.PlaneGeometry(1,1);pd.rotateX(-Math.PI/2);const f=[],w=[],chim=[];
  // paddy fields stay on the far side; the near side (towards the sea side of the map) is a lake shore
  for(let z=0;z<CH;z+=30)for(let k=0;k<4;k++){const x=27+k*27,y=-.12-k*.12;if(rnd()<.14)w.push({x,z:z+15,y:y+.03,sx:24,sz:27,s:1});else f.push({x,z:z+15,y:y+.04,sx:24.500,sz:27.500,s:1,c:new T.Color().setHSL(.2+rnd()*.08,.62,.3+rnd()*.16)})}
  for(let z=0;z<CH;z+=30)f.push({x:-25,z:z+15,y:-.08,sx:24,sz:30.5,s:1,c:new T.Color().setHSL(.23+rnd()*.05,.45,.3+rnd()*.08)});
  g.add(FARM.farm(f,i9++),inst(pd,mat({color:0x5b7f86,roughness:.08,metalness:.2}),w,0));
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
   const k0=kinds[0];if(pc.length){g.add(inst(k0.full||k0.paint,mat({color:0xffffff,roughness:.35,metalness:.3,envMapIntensity:1.1}),pc));g.add(inst(k0.rest,mRest,pc.map(({c,...a})=>a)));for(const [ge,m] of (k0.more||[]).concat([[k0.head,mHd],[k0.tail,mT0]]))g.add(inst(ge,m,pc.map(({c,...a})=>a),0));const snowR=box(1.45,.14,1.9);snowR.translate(0,(k0.H||1.4)+.06,-.15);g.add(inst(snowR,mat({color:0xf4f8fb,roughness:.9}),pc.map(({c,...a})=>a)))}}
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
  const cac=(()=>{const G=[],rib=(path,r,taper)=>{const seg=26,rad=40,cur=new T.CatmullRomCurve3(path.map(a=>new T.Vector3(...a))),F=cur.computeFrenetFrames(seg,false),P=[],C=[],I=[],v=new T.Vector3(),c=new T.Color('#6f8f52');
   for(let i=0;i<=seg;i++){const t=i/seg,o=cur.getPointAt(t),end=t>.86?Math.sqrt(Math.max(0,1-((t-.86)/.14)**2)):1;for(let j=0;j<=rad;j++){const a=j/rad*Math.PI*2,fl=j%4<2?1:.86,q=r*(1-taper*t)*fl*Math.max(.04,end);v.copy(F.normals[i]).multiplyScalar(Math.cos(a)*q).addScaledVector(F.binormals[i],Math.sin(a)*q).add(o);P.push(v.x,v.y,v.z);const k=(j%4<2?1.12:.7)*(.85+.3*t);C.push(c.r*k,c.g*k,c.b*k)}}
   for(let i=0;i<seg;i++)for(let j=0;j<rad;j++){const a=i*(rad+1)+j,b=a+rad+1;I.push(a,a+1,b,a+1,b+1,b)}
   const g0=new T.BufferGeometry();g0.setAttribute('position',new T.Float32BufferAttribute(P,3));g0.setAttribute('color',new T.Float32BufferAttribute(C,3));g0.setIndex(I);g0.computeVertexNormals();G.push(g0.toNonIndexed())};
  rib([[0,0,0],[.02,1.3,0],[-.02,2.6,.02],[0,4,0]],.27,.12);rib([[.15,1.6,0],[.62,1.75,0],[.86,2.15,.03],[.86,3.05,.05]],.16,.1);rib([[-.15,2.2,0],[-.58,2.35,-.02],[-.74,2.7,-.04],[-.72,3.3,-.04]],.14,.1);
  const o=new T.BufferGeometry();for(const n of ['position','normal','color']){o.setAttribute(n,new T.Float32BufferAttribute(G.flatMap(q=>Array.from(q.attributes[n].array)),3))}return o})();
  g.add(inst(cac,mV,spread(46,12.500,90,(x,z)=>({x,z,y:-.2,r:rnd()*6,s:.8+rnd()*.8}))));g.add(inst(veg.tuft,veg.mT,spread(170,10,45,(x,z)=>({x,z,y:-.1,r:rnd()*6,s:.35+rnd()*.5,sx:.8,c:new T.Color(1,.82,.5)})),0));
  g.add(inst(join([[cyl(.12,.17,8.500,7),'#5b4433',0,4,0],[box(2.4,.14,.14),'#5b4433',0,7.4,0]]),mV,Array.from({length:12},(_,i)=>({x:16,z:i*50+10}))));return g},
 city(){const g=new T.Group(),bg=box(1,1,1);bg.translate(0,.5,0);{const u=bg.attributes.uv;for(let i=8;i<12;i++)u.setXY(i,0,0)}
  const bm=CITYA.m,l=[];for(let z=0;z<CH;z+=22)for(const s of [1,-1]){const h=16+rnd()**2*62;l.push({x:s*(24+rnd()*6),z:z+rnd()*4,sx:16+rnd()*5,sz:15+rnd()*4,sy:h,s:1});if(rnd()<.7)l.push({x:s*(50+rnd()*22),z:z+rnd()*8,sx:20,sz:18,sy:30+rnd()*70,s:1})}g.add(inst(bg,bm,l),inst(bg,CITYA.roofM,CITYA.roof(l)));g.userData.towers=l;
  const la=[];for(let z=10;z<CH;z+=40){la.push({x:EDGE+.9,z},{x:-EDGE-.9,z:z+20,r:Math.PI})}g.add(inst(lampG,mV,la));g.add(inst(headG,window.LAMPH??=new T.MeshBasicMaterial({color:0xffe0a8}),la,0));const pl=new T.PlaneGeometry(17,26);pl.rotateX(-Math.PI/2);const o=inst(pl,CITYA.glowM??=lampMul(bendy(new T.MeshBasicMaterial({map:glowT,transparent:true,blending:T.CustomBlending,blendEquation:T.AddEquation,blendSrc:T.DstColorFactor,blendDst:T.OneFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor,depthWrite:false,opacity:.26}))),la.map(a=>({x:a.x>0?4.500:-4.500,y:.03,z:a.z})),0);g.add(o);
  g.add(inst(veg.oak[0],mK,la.map(a=>({x:Math.sign(a.x)*12.500,z:a.z+9,s:.8}))),inst(veg.oak[1],veg.mL,la.map(a=>({x:Math.sign(a.x)*12.500,z:a.z+9,s:.8}))));
  const nb=['AARU CARGAME','KESTREL GT','MONARCH S','COMET 68'];nb.forEach((t,i)=>{const f=tex(cv(512,160,(c,w,h)=>{c.fillStyle=['#ff4a2e','#0d6f86','#e9ecea','#f2b400'][i];c.fillRect(0,0,w,h);c.fillStyle=i>1?'#0b2229':'#fff';c.font='italic 800 62px Saira,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(t,w/2,h/2+4)})),m=new T.Mesh(new T.PlaneGeometry(10,3.100),bendy(new T.MeshBasicMaterial({map:f})));const s=i%2?1:-1;m.position.set(s*14.500,7.500,i*150+70);m.rotation.y=Math.PI+s*.35;m.frustumCulled=false;g.add(m)});return g}};
/* ---------- farm land with real crops, wild grass, and city street fronts ---------- */
const FARM=(()=>{let R0=7;const r=()=>{R0=(R0*16807)%2147483647;return R0/2147483647};
 const canvas=(w,h,f,rep)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;if(rep)t.wrapS=t.wrapT=T.RepeatWrapping;return t};
 // the ground of a plot: soil or water with rows of seedlings
 const soil=(base,dots,rows,water)=>canvas(256,256,(g,w,h)=>{g.fillStyle=base;g.fillRect(0,0,w,h);
  for(let i=0;i<2600;i++){g.fillStyle=r()<.5?'rgba(0,0,0,.10)':'rgba(255,240,200,.08)';g.fillRect(r()*w,r()*h,1+r()*4,1+r()*3)}
  for(let x=0;x<rows;x++){const cx=(x+.5)*w/rows;g.fillStyle=water?'rgba(150,185,195,.25)':'rgba(0,0,0,.22)';g.fillRect(cx-w/rows*.5,0,w/rows*.28,h);
   for(let y=0;y<h;y+=3){g.strokeStyle=dots[Math.floor(r()*dots.length)];g.lineWidth=1.6;g.beginPath();const px=cx+r()*5-2.5;g.moveTo(px,y+4);g.lineTo(px+r()*6-3,y-2-r()*3);g.stroke()}}});
 const blades=(cols,head)=>canvas(128,128,(g,w,h)=>{for(let i=0;i<70;i++){const x=14+r()*100,top=14+r()*50,lean=r()*34-17;g.strokeStyle=cols[Math.floor(r()*cols.length)];g.lineWidth=1.5+r()*2.2;g.beginPath();g.moveTo(x,h);g.quadraticCurveTo(x+lean*.2,(h+top)/2,x+lean,top);g.stroke();
   if(head&&r()<.55){g.fillStyle=head[Math.floor(r()*head.length)];for(let j=0;j<6;j++){g.beginPath();g.arc(x+lean+r()*8-4,top+r()*10-4,1.6+r()*2,0,7);g.fill()}}}});
 const card=(()=>{const P=[],U=[],N=[];for(let k=0;k<3;k++){const a=k*Math.PI/3,x=Math.cos(a)*.5,z=Math.sin(a)*.5;for(const [u,v] of [[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){P.push((u-.5)*2*x,v,(u-.5)*2*z);U.push(u,v);N.push(0,1,0)}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));return g})();
 let M=null;const mats=()=>{if(M)return M;const P=m=>mat({map:m,roughness:1}),B=m=>windy(mat({map:m,alphaTest:.4,side:T.DoubleSide,roughness:1}),2);
  const G=['#3f7d1e','#5d9a2a','#7cb236','#2f6318'],Y=['#b9942f','#d6b24a','#8f7a28','#c9a53c'];
  M={ground:[P(soil('#4c5a2a',G,14)),P(soil('#7a6128',Y,12)),P(soil('#56611f',['#6d8f22','#c9b41c','#e0c81f'],10)),P(soil('#6b4a2e',['#4a3020','#8a6a44'],11)),mat({map:soil('#587e86',G,9,1),roughness:.18,metalness:.15})],
   crop:[B(blades(G)),B(blades(Y,['#d9b85a','#c49a38'])),B(blades(['#4f7d22','#6a9a2c'],['#f2d31b','#ffe23a','#e6bd10']))],
   wild:B(blades(['#56702a','#76913a','#96a24c','#a8914e','#47601f'])),mud:mat({color:0x57422c,roughness:1})};return M};
 const P1=()=>{const g=new T.PlaneGeometry(1,1);g.rotateX(-Math.PI/2);return g};
 const tint=()=>new T.Color().setHSL(.14+r()*.14,.2,.78+r()*.2);
 // plots: list of {x,z,y,sx,sz}; crops grow on the ones near the road
 const farm=(list,seed)=>{R0=seed*977+13;const m=mats(),g=new T.Group(),by=[[],[],[],[],[]],cr=[[],[],[]],bund=[],pd=P1();
  for(const a of list){const t=[0,0,0,1,1,2,2,3,4][Math.floor(r()*9)];by[t].push({x:a.x,z:a.z,y:a.y,sx:a.sx,sz:a.sz,s:1,c:tint()});
   for(const s of [-1,1]){bund.push({x:a.x+s*(a.sx/2+.5),z:a.z,y:a.y,sx:.7,sy:.22+r()*.1,sz:a.sz+1.6,s:1},{x:a.x,z:a.z+s*(a.sz/2+.7),y:a.y,sx:a.sx,sy:.2,sz:.7,s:1})}
   if(a.x>0&&a.x<60&&t<3)for(let i=0,I=opt.q<1?6:9,J=opt.q<1?10:16;i<I;i++)for(let j=0;j<J;j++)cr[t].push({x:a.x+((i+.5)/I-.5)*a.sx+r()*.9-.45,z:a.z+((j+.5)/J-.5)*a.sz+r()*.7-.35,y:a.y,r:r()*6,sx:1.3+r()*.8,sy:(t===0?.55:.8)+r()*.35,sz:1.3+r()*.8,s:1,c:tint()})}
  by.forEach((l,t)=>{if(l.length)g.add(inst(pd,m.ground[t],l,0))});cr.forEach((l,t)=>{if(l.length)g.add(inst(card,m.crop[t],l,0))});
  const bd=new T.CylinderGeometry(.5,.72,1,4,1,false,Math.PI/4);bd.scale(1.4142,1,1.4142);bd.translate(0,.3,0);g.add(inst(bd,m.mud,bund,0));return g};
 // loose clumps of long grass in patches, so open ground is not a flat sheet
 const wild=(n,x0,x1,y,seed,len)=>{R0=seed*613+5;const l=[];for(let k=0,N=opt.q<1?n>>1:n;k<N;k++){const s=r()<.5?1:-1,x=x0+(x1-x0)*r()**1.4,z=r()*len,c=tint(),h=.3+r()*.5;for(let i=0;i<5;i++)l.push({x:s*(x+r()*3-1.5),z:z+r()*3-1.5,y,r:r()*6,sx:.8+r()*.8,sy:h*(.7+r()*.6),sz:.8+r()*.8,s:1,c})}return inst(card,mats().wild,l,0)};
 // shop fronts for the foot of the towers
 let S=null;const shops=()=>{if(S)return S;const names=['AARU CAFE','BOOK HOUSE','CITY PHARMACY','SAGAR SWEETS','MOTO SPARES','FRESH MART','CHAI CORNER','LENS & FRAME'],cols=['#a82d22','#155e75','#2f6b34','#b7791f','#4b3a78','#22303a'];
  return S=[0,1].map(v=>mat({map:canvas(1024,128,(g,w,h)=>{g.fillStyle='#8d8981';g.fillRect(0,0,w,h);for(let i=0;i<5;i++){const x=i*w/5,c=cols[(i*2+v*3)%6];g.fillStyle='#2b2f33';g.fillRect(x+8,44,w/5-16,84);
    const l=g.createLinearGradient(0,48,0,120);l.addColorStop(0,'#c9dbe3');l.addColorStop(.5,'#587380');l.addColorStop(1,'#2e3e46');g.fillStyle=l;g.fillRect(x+14,50,w/5-28,74);g.fillStyle='#2b2f33';for(let q=1;q<4;q++)g.fillRect(x+14+q*(w/5-28)/4,50,3,74);
    // lit shelves of goods, and a glass door
    g.fillStyle='rgba(255,214,150,.22)';g.fillRect(x+14,50,w/5-28,74);for(const sy of [78,98,117]){g.fillStyle='rgba(40,30,22,.75)';g.fillRect(x+16,sy,w/5-62,2.5);for(let q=x+18;q<x+w/5-52;){const bw=4+r()*5,bh=7+r()*9;g.fillStyle=['#8a5a3c','#b08d57','#6d7f86','#9c4f46','#cfc6b4'][Math.floor(r()*5)];g.fillRect(q,sy-bh,bw,bh);q+=bw+1.5}}
    g.fillStyle='rgba(30,45,55,.8)';g.fillRect(x+w/5-44,56,28,68);g.strokeStyle='#c9ced2';g.lineWidth=2;g.strokeRect(x+w/5-44,56,28,68);g.fillStyle='#c9ced2';g.fillRect(x+w/5-40,90,3,12);
    g.strokeStyle='rgba(255,255,255,.18)';g.lineWidth=6;g.beginPath();g.moveTo(x+24,122);g.lineTo(x+66,52);g.stroke();
    g.fillStyle=c;g.fillRect(x+6,6,w/5-12,30);g.fillStyle='#fff';g.font='700 19px Saira,sans-serif';g.textAlign='center';g.textBaseline='middle';g.fillText(names[(i+v*4)%8],x+w/10,22);
    for(let q=0;q<10;q++){g.fillStyle=q%2?'#f1ede4':c;g.fillRect(x+8+q*(w/5-16)/10,38,(w/5-16)/10+1,13)}}}),roughness:.55})).map(m=>{m.emissive.set(0xffffff);m.emissiveMap=m.map;m.emissiveIntensity=.2;return m}) };
 const city=(list,seed)=>{R0=seed*331+9;const g=new T.Group(),S2=shops(),front=[[],[]],awn=[],bg=box(1,1,1);bg.translate(0,.5,0);
  for(const a of list){if(Math.abs(a.x)>40)continue;const s=Math.sign(a.x),x=a.x-s*(a.sx/2+.06),v=r()<.5?0:1;front[v].push({x,z:a.z,y:0,r:-s*Math.PI/2,sx:a.sz,sy:4.2,sz:1,s:1});awn.push({x:x-s*.6,z:a.z,y:4.15,sx:1.3,sy:.18,sz:a.sz,s:1,c:new T.Color(['#8c2a20','#1d5566','#315c34','#8a6520','#43365f'][Math.floor(r()*5)])})}
  const pl=new T.PlaneGeometry(1,1);pl.translate(0,.5,0);front.forEach((l,v)=>{if(l.length)g.add(inst(pl,S2[v],l,0))});g.add(inst(bg,mat({color:0xffffff,roughness:.7}),awn,0));return g};
 // upper storeys set back from the street, so the skyline is not a row of plain boxes
 const tiers=(list,seed)=>{R0=seed*71+3;const out=[],masts=[];for(const a of list){if(r()>.6)continue;const s=Math.sign(a.x),k=.45+r()*.3,h=a.sy*(.16+r()*.3),y=a.sy;out.push({x:a.x+s*a.sx*(1-k)/2,z:a.z+(r()-.5)*a.sz*(1-k),y,sx:a.sx*k,sz:a.sz*(k+.1),sy:h,s:1});if(r()<.4)masts.push({x:a.x+s*a.sx*(1-k)/2,z:a.z,y:y+h,sx:.25,sy:4+r()*9,sz:.25,s:1})}return [out,masts]};
 return {farm,wild,city,tiers,r}})();
let FN=0;
{const v=BUILD.village,c=BUILD.coast,ct=BUILD.city;
 BUILD.village=i=>{const g=v(i);g.add(FARM.wild(190,11,60,-.2,++FN,CH));return g};
 BUILD.coast=i=>{const g=c(i);const land=FARM.wild(230,12,40,-.12,++FN,CH);g.add(land);const plots=[];for(let z=0;z<CH;z+=30)for(let k=0;k<3;k++)plots.push({x:104+k*27,z:z+15,y:-.3,sx:24,sz:27});g.add(FARM.farm(plots,FN));return g};
 BUILD.city=i=>{const g=ct(i),L=g.userData.towers;if(L){const n=++FN,[up,masts]=FARM.tiers(L,n),bg=box(1,1,1);bg.translate(0,.5,0);{const u=bg.attributes.uv;for(let j=8;j<12;j++)u.setXY(j,0,0)}g.add(inst(bg,CITYA.m,up),inst(bg,mat({color:0x3a4046,roughness:.5,metalness:.6}),masts,0),FARM.city(L,n))}return g}}
BUILD.mumbai=i=>E1.street('mumbai',i||0);BUILD.dhaka=i=>E1.street('dhaka',i||0);
const dusk=t=>t.stars?t:{...t,top:'#33456f',hor:'#ff9c5e',gr:'#4a3b36',sunC:'#ffa964',sun:[.5,.15,.85],si:2.5,hi:1.05,hemi:['#a99ab8','#5e4a3e'],fog:'#c08a72',f:[t.f[0]*.8,t.f[1]*.9],exp:1,hill:'#5f4a55',stars:.001,cl:1.15,ul:1};
/* ---------- Team E2: Dubai, London and New York ----------
   Every wall, shopfront, sign and piece of street furniture of a city samples one painted atlas
   (colour, height, roughness and night light), so each building design is one mesh, drawn instanced.
   All names and designs are invented for this game. */
const E2=(()=>{
 const V3=T.Vector3,hiQ=()=>opt.q>0;let sd=7;const rr=()=>{sd=(sd*16807)%2147483647;return sd/2147483647},pick=a=>a[Math.floor(rr()*a.length)],ri=(a,b)=>a+rr()*(b-a);
 const sh=(c,k)=>{const q=new T.Color(c).convertLinearToSRGB();return `rgb(${clamp(q.r*k,0,1)*255|0},${clamp(q.g*k,0,1)*255|0},${clamp(q.b*k,0,1)*255|0})`};
 // ---- painter: draws colour, night light, height and roughness at the same time, in a 2048 x 2048 space
 const painter=()=>{const Z=hiQ()?1:.5,mk=k=>{const c=document.createElement('canvas');c.width=c.height=2048*k;const g=c.getContext('2d',{willReadFrequently:k<1});g.scale(k,k);return [c,g]};
  const [cc,C]=mk(Z),[ce,E]=mk(.5),[ch,H]=mk(hiQ()?.5:.25),[cr,R1]=mk(.5);
  C.fillStyle='#888';E.fillStyle='#000';H.fillStyle='#808080';R1.fillStyle='rgb(0,225,0)';for(const g of [C,E,H,R1])g.fillRect(0,0,2048,2048);
  const P={C,E,H,R:R1,
   r(x,y,w,h,c,{e,z,ro,me}={}){if(c){C.fillStyle=c;C.fillRect(x,y,w,h)}E.fillStyle=e||'#000';E.fillRect(x,y,w,h);if(z!=null){H.fillStyle=`rgb(${z},${z},${z})`;H.fillRect(x,y,w,h)}if(ro!=null){R1.fillStyle=`rgb(0,${ro*255|0},${(me||0)*255|0})`;R1.fillRect(x,y,w,h)}},
   grad(x,y,w,h,a,b,o){P.r(x,y,w,h,a,o);const l=C.createLinearGradient(0,y,0,y+h);l.addColorStop(0,a);l.addColorStop(1,b);C.fillStyle=l;C.fillRect(x,y,w,h)},
   dirt(x,y,w,h,n,k=.07){for(let i=0;i<n;i++){C.fillStyle=`rgba(${rr()<.65?'20,18,15':'235,228,215'},${k*rr()})`;C.fillRect(x+rr()*w,y+rr()*h,2+rr()*10,6+rr()*46)}},
   text(t,x,y,f,c,{e,al='center',max,dir}={}){for(const [g,q] of [[C,c],[E,e]]){if(!q)continue;g.save();g.font=f;g.textAlign=al;g.textBaseline='middle';if(dir)g.direction=dir;g.fillStyle=q;g.fillText(t,x,y,max);g.restore()}},
   // bricks in running bond, each a little different
   brick(x,y,w,h,base,mortar,bw=12,bh=4.3){P.r(x,y,w,h,mortar,{z:96,ro:.95});let row=0;for(let b=y;b<y+h-.5;b+=bh,row++)for(let a=x-(row%2?bw/2:0);a<x+w;a+=bw){const l=Math.max(x,a),q=Math.min(x+w,a+bw-1.1);if(q<=l)continue;const k=.8+rr()*.36+(rr()<.05?-.22:0);C.fillStyle=sh(base,k);C.fillRect(l,b,q-l,bh-1);const z=132+rr()*24|0;H.fillStyle=`rgb(${z},${z},${z})`;H.fillRect(l,b,q-l,bh-1)}P.dirt(x,y,w,h,w*h/1800)},
   // cut stone or stucco blocks
   stone(x,y,w,h,base,bw=64,bh=26,j=2,v=.1){P.r(x,y,w,h,sh(base,.62),{z:92,ro:.9});let row=0;for(let b=y;b<y+h-.5;b+=bh,row++)for(let a=x-(row%2?bw/2:0);a<x+w;a+=bw){const l=Math.max(x,a),q=Math.min(x+w,a+bw-j),d=Math.min(y+h,b+bh-j);if(q<=l||d<=b)continue;C.fillStyle=sh(base,1-v+rr()*v*2);C.fillRect(l,b,q-l,d-b);const z=140+rr()*12|0;H.fillStyle=`rgb(${z},${z},${z})`;H.fillRect(l,b,q-l,d-b)}P.dirt(x,y,w,h,w*h/1400)},
   // a window set back into the wall: shadowed reveal, frame, reflecting glass, blinds or curtains, lit at night
   win(x,y,w,h,{fr='#ece8df',gl=['#1b252c','#5f7686'],cols=2,rows=2,lit=.4,sill='#cfc8ba',lint,rv=5,cur=.5}={}){if(lint)P.r(x-rv-5,y-rv-13,w+rv*2+10,12,lint,{z:205,ro:.8});P.r(x-rv,y-rv,w+rv*2,h+rv*2,'#2a2725',{z:26,ro:.9});P.r(x,y,w,h,fr,{z:62,ro:.5});
    const t=3.2,cw2=(w-t*(cols+1))/cols,rh=(h-t*(rows+1))/rows,on=rr()<lit,wm=rr(),L=wm<.65?[255,190,112]:wm<.88?[255,226,178]:[176,206,255],kk=.55+rr()*.45,cu=rr()<cur?rr()*.4:0,bl=rr()<.35?rr()*.7:0;
    for(let i=0;i<cols;i++)for(let j=0;j<rows;j++){const a=x+t+i*(cw2+t),b=y+t+j*(rh+t);P.grad(a,b,cw2,rh,j?sh(gl[0],1.1):gl[1],gl[0],{e:on?`rgb(${L.map(v=>v*kk*(j?.8:1)|0)})`:'#010203',z:40,ro:.07,me:.55})}
    if(bl){C.fillStyle='rgba(222,214,196,.72)';C.fillRect(x+t,y+t,w-2*t,(h-2*t)*bl);R1.fillStyle='rgb(0,120,60)';R1.fillRect(x+t,y+t,w-2*t,(h-2*t)*bl);if(on){E.fillStyle='rgba(255,214,150,.25)';E.fillRect(x+t,y+t,w-2*t,(h-2*t)*bl)}}
    if(cu)for(const s of [0,1]){C.fillStyle='rgba(205,196,180,.6)';C.fillRect(s?x+w-t-w*cu*.5:x+t,y+t,w*cu*.5,h-2*t)}
    C.fillStyle='rgba(0,0,0,.42)';C.fillRect(x,y,w,5);C.fillRect(x,y,4,h);if(sill)P.r(x-rv-3,y+h+rv-1,w+rv*2+6,7,sill,{z:215,ro:.8})}};
  P.done=o=>{const F=(c,s)=>{const t=new T.CanvasTexture(c);t.anisotropy=hiQ()?8:4;if(s)t.colorSpace=T.SRGBColorSpace;return t};let nm=null;
   if(hiQ()){const n=ch.width,d=H.getImageData(0,0,n,n).data,out=new Uint8ClampedArray(n*n*4);for(let y=0;y<n;y++)for(let x=0;x<n;x++){const i=(y*n+x)*4,a=d[(y*n+Math.max(0,x-1))*4],b=d[(y*n+Math.min(n-1,x+1))*4],c=d[(Math.max(0,y-1)*n+x)*4],e=d[(Math.min(n-1,y+1)*n+x)*4],dx=(a-b)/90,dy=(e-c)/90,l=1/Math.sqrt(dx*dx+dy*dy+1);out[i]=(dx*l*.5+.5)*255;out[i+1]=(dy*l*.5+.5)*255;out[i+2]=(l*.5+.5)*255;out[i+3]=255}const q=document.createElement('canvas');q.width=q.height=n;q.getContext('2d').putImageData(new ImageData(out,n,n),0,0);nm=F(q)}
   const rm=F(cr);return mat({map:F(cc,1),emissiveMap:F(ce,1),emissive:0xffffff,emissiveIntensity:.1,roughnessMap:rm,metalnessMap:rm,roughness:1,metalness:1,vertexColors:true,envMapIntensity:.9,...(nm?{normalMap:nm,normalScale:new T.Vector2(.9,.9)}:{}),...o})};
  return P};
 // ---- mesh builder: quads and boxes that point into the atlas. SW holds one plain patch per material (iron, paint, stone, lamp glass)
 const SWN=['iron','white','stone','wood','lamp','red','green','amber','black','steel','slate','concrete','rust','leaf','cream','glass'],SWC=['#191b1d','#e6e3da','#b3aa9a','#5a3a24','#ffe2ab','#a3221b','#1d4a36','#ff9a1e','#0c0d0e','#8b949a','#474d55','#a5a29b','#5d3f31','#3e5a26','#d9cdb2','#26343d'];
 const swatches=(P,X,Y)=>SWC.forEach((c,i)=>P.r(X+(i%8)*64,Y+(i>>3)*64,64,64,c,{e:{4:'#ffe2ab',5:'#ff2a16',6:'#2dff8a',7:'#ff9a1e'}[i]&&i===4?'#ffe0a4':i===7?'#ff9a1e':null,z:128,ro:[.45,.6,.9,.7,.3,.45,.45,.3,.6,.3,.7,.95,.7,.9,.7,.05][i],me:[.5,0,0,0,0,.1,.1,0,0,.9,0,0,.3,0,0,.6][i]}));
 const Mesh=(sx0,sy0)=>{const p=[],n=[],u=[],c=[],B={
   sw:k=>{const i=SWN.indexOf(k),x=sx0+(i%8)*64+32,y=sy0+(i>>3)*64+32;return [x-9,y-9,x+9,y+9]},
   uv:k=>typeof k==='string'?B.sw(k):k,
   // corners seen from outside: bottom left, bottom right, top right, top left. uv = [x0, y0, x1, y1] in atlas pixels, y down
   q(a,b,cc,d,k,t=1,nn){const w=B.uv(k),N=nn||new V3().crossVectors(new V3().subVectors(new V3(...b),new V3(...a)),new V3().subVectors(new V3(...d),new V3(...a))).normalize().toArray(),U=[[w[0],w[3]],[w[2],w[3]],[w[2],w[1]],[w[0],w[1]]].map(([x,y])=>[x/2048,1-y/2048]),A=[a,b,cc,d],T4=Array.isArray(t)?t:[t,t,t];for(const i of [0,1,2,0,2,3]){p.push(...A[i]);n.push(...N);u.push(...U[i]);c.push(...T4)}return B},
   // axis box; k is one uv or {f,b,l,r,t}: front +z, back, left -x, right +x, top
   box(x0,x1,y0,y1,z0,z1,k,t=1,o={}){const g=f=>k&&k.constructor===Object?k[f]??k.d:k;const f=o.skip||'';
    if(!f.includes('f')&&g('f'))B.q([x0,y0,z1],[x1,y0,z1],[x1,y1,z1],[x0,y1,z1],g('f'),t);if(!f.includes('b')&&g('b'))B.q([x1,y0,z0],[x0,y0,z0],[x0,y1,z0],[x1,y1,z0],g('b'),t);
    if(!f.includes('l')&&g('l'))B.q([x0,y0,z0],[x0,y0,z1],[x0,y1,z1],[x0,y1,z0],g('l'),t);if(!f.includes('r')&&g('r'))B.q([x1,y0,z1],[x1,y0,z0],[x1,y1,z0],[x1,y1,z1],g('r'),t);
    if(!f.includes('t')&&g('t'))B.q([x0,y1,z1],[x1,y1,z1],[x1,y1,z0],[x0,y1,z0],g('t'),t);if(o.under&&g('u')!==null)B.q([x0,y0,z0],[x1,y0,z0],[x1,y0,z1],[x0,y0,z1],g('u')??g('t'),t);return B},
   // any three.js shape in one plain material
   geo(g0,k,x=0,y=0,z=0,rx=0,ry=0,rz=0,t=1){const g=g0.index?g0.toNonIndexed():g0,m=new T.Matrix4().compose(new V3(x,y,z),new T.Quaternion().setFromEuler(new T.Euler(rx,ry,rz)),new V3(1,1,1)),nm=new T.Matrix3().getNormalMatrix(m),w=B.uv(k),v=new V3(),A=g.attributes;for(let i=0;i<A.position.count;i++){v.fromBufferAttribute(A.position,i).applyMatrix4(m);p.push(v.x,v.y,v.z);v.fromBufferAttribute(A.normal,i).applyMatrix3(nm).normalize();n.push(v.x,v.y,v.z);u.push((w[0]+w[2])/4096,1-(w[1]+w[3])/4096);c.push(t,t,t)}return B},
   bar(a,b,r,k,t=1){const A=new V3(...a),D=new V3(...b).sub(A),l=D.length(),q=new T.Quaternion().setFromUnitVectors(new V3(0,1,0),D.clone().normalize()),e=new T.Euler().setFromQuaternion(q);A.addScaledVector(D,.5);return B.geo(new T.CylinderGeometry(r,r,l,5,1,true),k,A.x,A.y,A.z,e.x,e.y,e.z,t)},
   done(){const g=new T.BufferGeometry();for(const [k,a,z] of [['position',p,3],['normal',n,3],['uv',u,2],['color',c,3]])g.setAttribute(k,new T.Float32BufferAttribute(a,z));g.userData.tris=p.length/9;return g}};return B};
 // ---- instancing in cells of 200 m, so what is behind you is not drawn; plain boxes cast the shadows
 const cells=(g,geo,m,list,shadow)=>{const by={};for(const a of list)(by[Math.floor(a.z/200)]??=[]).push(a);for(const k in by){const o=inst(geo,m,by[k],0);o.computeBoundingSphere();o.boundingSphere.radius+=70;o.frustumCulled=true;g.add(o)}
  if(shadow){const [w,h,d]=shadow,b=box(w,h,d);b.translate(0,h/2,-d/2-.2);const o=inst(b,shM,list,1);o.receiveShadow=false;g.add(o)}};
 const shM=bendy(new T.MeshBasicMaterial({colorWrite:false,depthWrite:false}));
 // ---- ground
 const paveT=()=>tex(cv(256,256,(g)=>{g.fillStyle='#8b8a86';g.fillRect(0,0,256,256);for(let y=0;y<4;y++)for(let x=0;x<4;x++){const v=128+rr()*34|0;g.fillStyle=`rgb(${v},${v-1},${v-5})`;g.fillRect(x*64+1.5+(y%2?32:0),y*64+1.5,61,61);if(y%2&&x===3)g.fillRect(-30.5,y*64+1.5,61,61)}for(let i=0;i<900;i++){g.fillStyle=`rgba(${rr()<.5?'0,0,0':'255,255,255'},${rr()*.09})`;g.fillRect(rr()*256,rr()*256,1+rr()*3,1+rr()*3)}}));
 let GM=null;const ground=()=>GM??={pave:mat({map:paveT(),roughness:.9}),kerb:mat({color:0x9b978f,roughness:.85}),tar:mat({map:tRoad,color:0x55565a,roughness:.9}),dark:mat({color:0x4b4a48,roughness:1}),wa:(m=>{waterize(m,0);return m})(mat({color:0x1d3a40,roughness:.1,metalness:.1,normalMap:tWave})),
  white:mat({color:0xd9d7cf,roughness:.7,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2}),yel:mat({color:0xd9a21c,roughness:.7,polygonOffset:true,polygonOffsetFactor:-2,polygonOffsetUnits:-2})};
 // flat rectangles on the ground merged into one mesh: [x0,x1,z0,z1,y]; uv in metres / s
 const flat=(g,l,m,s=4,seg=12)=>{const p=[],n=[],u=[];for(const [x0,x1,z0,z1,y] of l){const k=Math.max(1,Math.ceil((z1-z0)/seg));for(let i=0;i<k;i++){const a=z0+(z1-z0)*i/k,b=z0+(z1-z0)*(i+1)/k;for(const [x,z] of [[x0,a],[x0,b],[x1,b],[x0,a],[x1,b],[x1,a]]){p.push(x,y,z);n.push(0,1,0);u.push(x/s,z/s)}}}const q=new T.BufferGeometry();for(const [k,a,z] of [['position',p,3],['normal',n,3],['uv',u,2]])q.setAttribute(k,new T.Float32BufferAttribute(a,z));const o=new T.Mesh(q,m);o.receiveShadow=true;o.frustumCulled=false;g.add(o);return o};
 const kerbs=(g,l)=>{const p=[],n=[],u=[];const Q=(A,N)=>{for(const i of [0,1,2,0,2,3]){p.push(...A[i]);n.push(...N);u.push(0,0)}};for(const [x,z0,z1,s] of l)for(let a=z0;a<z1-.01;a+=12){const b=Math.min(z1,a+12),f=x,k=x+s*.28,h=.13;
   s>0?Q([[f,0,b],[f,0,a],[f,h,a],[f,h,b]].reverse(),[-1,0,0]):Q([[f,0,a],[f,0,b],[f,h,b],[f,h,a]].reverse(),[1,0,0]);const l0=Math.min(f,k),l1=Math.max(f,k);Q([[l0,h,a],[l0,h,b],[l1,h,b],[l1,h,a]],[0,1,0])}
  const q=new T.BufferGeometry();for(const [k,a,z] of [['position',p,3],['normal',n,3],['uv',u,2]])q.setAttribute(k,new T.Float32BufferAttribute(a,z));const m=ground().kerb;m.side=T.DoubleSide;const o=new T.Mesh(q,m);o.receiveShadow=true;o.frustumCulled=false;g.add(o)};
 // ---- light on the ground at night: soft coloured pools, stretched towards you when the road is wet
 let poolM=null;const pools=(g,l)=>{poolM??=lampMul(bendy(new T.MeshBasicMaterial({map:new T.CanvasTexture(cv(64,64,g=>{const l=g.createRadialGradient(32,32,0,32,32,32);l.addColorStop(0,'rgba(255,255,255,.8)');l.addColorStop(.4,'rgba(255,255,255,.3)');l.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=l;g.fillRect(0,0,64,64)})),transparent:true,blending:T.AdditiveBlending,depthWrite:false,opacity:.3,blending:T.CustomBlending,blendEquation:T.AddEquation,blendSrc:T.DstColorFactor,blendDst:T.OneFactor,blendSrcAlpha:T.ZeroFactor,blendDstAlpha:T.OneFactor})),8.);
  const pl=new T.PlaneGeometry(1,1);pl.rotateX(-Math.PI/2);const o=new T.InstancedMesh(pl,poolM,l.length),M=new T.Matrix4(),q=new T.Quaternion();l.forEach(([x,z,w,d,c],i)=>{M.compose(new V3(x,.045,z),q,new V3(w,1,d));o.setMatrixAt(i,M);o.setColorAt(i,new T.Color(c))});o.frustumCulled=false;o.renderOrder=1;o.userData.pool=1;g.add(o);PO.push(o)};
 const PO=[],MV=[];
 // simple car for the other carriageway
 let carG=null;const farCar=()=>carG??=(()=>{const prof=[[-2.1,.35],[2.15,.35],[2.2,.75],[1.25,.95],[.55,1.42],[-.95,1.45],[-1.75,1.0],[-2.15,.92]],s=new T.Shape();prof.forEach(([a,b],i)=>i?s.lineTo(a,b):s.moveTo(a,b));const b=new T.ExtrudeGeometry(s,{depth:1.7,bevelEnabled:true,bevelSize:.06,bevelThickness:.08,bevelSegments:1,steps:1});b.translate(0,0,-.85);b.rotateY(-Math.PI/2);const w=[];for(const z of [1.35,-1.35])for(const x of [.82,-.82])w.push([cyl(.33,.33,.22,12),'#141414',x,.33,z,0,0,Math.PI/2]);
  return join([[b,'#ffffff'],[box(1.5,.36,.05),'#10161b',0,1.18,.93,-.95],[box(1.5,.36,.05),'#10161b',0,1.2,-1.36,.98],[box(1.88,.3,1.25),'#10161b',0,1.2,-.15],...w,[box(.42,.13,.05),'#fff6da',.62,.72,2.22],[box(.42,.13,.05),'#fff6da',-.62,.72,2.22],[box(.42,.13,.05),'#ff2a16',.62,.8,-2.2],[box(.42,.13,.05),'#ff2a16',-.62,.8,-2.2]])})();
 // freeze a chunk: the shared green sign is not added to these cities, they bring their own
 const seal=g=>{g.add=()=>g;return g};
 const MATS=[];const reg=m=>{MATS.push(m);return m};
 let T0=0;
 const API={rr,pick,ri,sh,painter,swatches,Mesh,cells,flat,kerbs,pools,ground,farCar,seal,reg,MV,shM,hiQ,seed:n=>{sd=n},n:{},
  tick(d){T0+=d;for(const f of MV)f(T0)},
  apply(n,night,wet){const t=TH3[n]||{},own=!!t.e2;mG.visible=t.e2!=='own';mRl.visible=!t.norail;if(own){hills.visible=!t.nohill;if(t.ymid){mid1.visible=false;mid2.visible=true}}E2[n]?.night?.(night);for(const m of MATS){m.emissiveIntensity=night?(opt.q>=1?m.userData.ni||1.5:1):m.userData.di??.07;m.envMapIntensity=night?.55:m.userData.env||.9}
   for(const o of PO)o.visible=!!night||!!wet&&0;if(poolM)poolM.opacity=wet?.4:.42;if(GM){GM.pave.roughness=wet?.28:.9;GM.tar.roughness=wet?.25:.9;const k=wet?.62:1;GM.pave.color.setRGB(k,k,k);GM.kerb.color.set(0x9b978f).multiplyScalar(k)}}};
 return API})();
/* ---- Dubai: sand haze, a second carriageway behind a palm median, a metro viaduct and rows of glass towers ---- */
E2.dubai=(()=>{const {rr,pick,ri,sh}=E2;let K=null,cnt=0;
 const skin=(gl,slab,mode)=>{const Q=E2.hiQ()?1:.5,mk=k=>{const c=document.createElement('canvas');c.width=c.height=1024*k;const g=c.getContext('2d');g.scale(k,k);return [c,g]},[a,C]=mk(Q),[b,E]=mk(.5),[d,R1]=mk(.5);
  C.fillStyle=gl[0];C.fillRect(0,0,1024,1024);E.fillStyle='#000';E.fillRect(0,0,1024,1024);R1.fillStyle='rgb(0,18,205)';R1.fillRect(0,0,1024,1024);
  for(let y=0;y<16;y++){const busy=rr()<.5?.5:.16;for(let x=0;x<16;x++){const k=.82+rr()*.36,l=C.createLinearGradient(0,y*64,0,y*64+64);l.addColorStop(0,sh(gl[1],k));l.addColorStop(1,sh(gl[0],k));C.fillStyle=l;C.fillRect(x*64,y*64,64,64);if(rr()<.12){C.fillStyle='rgba(225,220,205,.35)';C.fillRect(x*64,y*64,64,14+rr()*34)}
    if(rr()<busy){const w=rr(),L=w<.5?[255,205,140]:w<.85?[255,236,205]:[190,220,255],q=.35+rr()*.65;E.fillStyle=`rgb(${L.map(v=>v*q|0)})`;E.fillRect(x*64+3,y*64+12,58,44)}}}
  const line=(x,y,w,h,c)=>{C.fillStyle=c;C.fillRect(x,y,w,h);E.fillStyle='#000';E.fillRect(x,y,w,h);R1.fillStyle='rgb(0,120,40)';R1.fillRect(x,y,w,h)};
  for(let y=0;y<16;y++){line(0,y*64,1024,mode===1?5:13,slab);C.fillStyle='rgba(0,0,0,.3)';C.fillRect(0,y*64+(mode===1?5:13),1024,5)}for(let x=0;x<16;x++){line(x*64,0,mode===1?12:3,1024,mode===1?slab:sh(slab,.7))}
  const F=(c,s)=>tex(c,1,1,!!s),m=E2.reg(mat({map:F(a,1),emissiveMap:F(b,1),emissive:0xffffff,emissiveIntensity:.05,roughnessMap:F(d),metalnessMap:F(d),roughness:1,metalness:1,envMapIntensity:1.25}));m.userData={ni:1.15,di:.03,env:1.25};return m};
 // a tower is a section swept upwards; f(t) gives its size, turn and offset at height t
 const loft=(H,N,shape,f,{smooth=1,step=8,y0=0}={})=>{const p=[],n=[],u=[],rows=Math.max(2,Math.ceil(H/step)),pt=(i,j)=>{const t=j/rows,o=f(t),a=i/N*6.28318,[x,z]=shape(a),X=x*o.sx,Z=z*(o.sz??o.sx),c=Math.cos(o.r||0),s=Math.sin(o.r||0);return new T.Vector3(X*c-Z*s+(o.x||0),y0+H*t*(1)+(o.y?o.y(x,z)*t:0),X*s+Z*c+(o.z||0))};
  let per=[0];for(let i=0;i<N;i++)per.push(per[i]+pt(i,0).distanceTo(pt(i+1,0)));const nr=(i,j)=>{const a=pt(i-1,j),b=pt(i+1,j),c=pt(i,Math.max(0,j-1)),d=pt(i,Math.min(rows,j+1));return d.sub(c).cross(b.sub(a)).normalize()};
  for(let j=0;j<rows;j++)for(let i=0;i<N;i++){const A=pt(i,j),B=pt(i+1,j),C=pt(i+1,j+1),D=pt(i,j+1),fn=D.clone().sub(A).cross(B.clone().sub(A)).normalize(),V=[[D,i,j+1],[B,i+1,j],[A,i,j],[D,i,j+1],[C,i+1,j+1],[B,i+1,j]];for(const [v,a,b] of V){p.push(v.x,v.y,v.z);const q=smooth?nr(a,b):fn;n.push(q.x,q.y,q.z);u.push(per[a]/24,v.y/64)}}
  const top=[...Array(N)].map((_,i)=>pt(i,rows)),c=top.reduce((a,b)=>a.add(b),new T.Vector3()).multiplyScalar(1/N);for(let i=0;i<N;i++)for(const v of [c,top[(i+1)%N],top[i]]){p.push(v.x,v.y,v.z);n.push(0,1,0);u.push(.01,.002)}
  const g=new T.BufferGeometry();for(const [k,a,z] of [['position',p,3],['normal',n,3],['uv',u,2]])g.setAttribute(k,new T.Float32BufferAttribute(a,z));g.userData.pt=(a,t)=>pt(a*N,t*rows);return g};
 const sq=e=>a=>{const c=Math.cos(a),s=Math.sin(a),k=(Math.abs(c)**e+Math.abs(s)**e)**(-1/e);return [c*k,s*k]},ell=a=>[Math.cos(a),Math.sin(a)];
 const box4=a=>{const c=Math.cos(a+.7854),s=Math.sin(a+.7854),k=1/Math.max(Math.abs(c),Math.abs(s));return [c*k,s*k]};
 const glue=l=>{const o=new T.BufferGeometry();for(const [k,z] of [['position',3],['normal',3],['uv',2]])o.setAttribute(k,new T.Float32BufferAttribute(l.flatMap(g=>Array.from(g.attributes[k].array)),z));return o};
 const atlas=()=>{const P=E2.painter();
  // 0: podium shop windows, four fronts of 512 x 256 (8 x 4 m); invented names
  const S=[['المرسى','AL MARSA CAFE','#0e3d3a','#f4e6c2'],['نخلة','NAKHLA SWEETS','#6a1f3c','#ffe9d0'],['صحراء','SAHRA TEXTILES','#143a63','#e8f3ff'],['لؤلؤة','LULUA GEMS','#1b1b1e','#ffd98a']];
  S.forEach(([ar,en,bg,fg],i)=>{const X=(i%4)*512,Y=0;P.stone(X,Y,512,256,'#cbbd9f',128,64,2,.05);P.r(X+20,Y+58,472,198,'#141a1d',{z:30,ro:.2});
   for(let k=0;k<4;k++){const x=X+26+k*117;P.grad(x,Y+64,110,186,'#40565e','#1c2528',{e:'#ffd9a0',z:44,ro:.05,me:.4});for(let q=0;q<5;q++){P.C.fillStyle=sh(pick(['#d8b27a','#b7534a','#4b86a0','#e8dcc2','#6f8f5a']),.6+rr()*.5);const w=12+rr()*16,h=20+rr()*56;P.C.fillRect(x+6+q*20,Y+246-h,w,h);P.E.fillStyle='rgba(120,70,30,.55)';P.E.fillRect(x+6+q*20,Y+246-h,w,h)}P.E.fillStyle='rgba(0,0,0,.25)';P.E.fillRect(x,Y+64,110,40)}
   P.r(X+20,Y+8,472,44,bg,{z:200,ro:.5});P.text(ar,X+150,Y+31,'700 34px Saira,system-ui,sans-serif',fg,{e:fg,dir:'rtl',max:170});P.text(en,X+350,Y+31,'700 27px Saira,sans-serif',fg,{e:fg,max:250})});
  // 256..768: pointed-arch arcade panel and plain stone, and a fine sun-screen
  P.stone(0,256,512,512,'#d6c8a8',128,64,2,.05);for(let k=0;k<3;k++)for(let j=0;j<2;j++){const x=30+k*160,y=300+j*250;for(const g of [P.C,P.H,P.E,P.R]){g.save();g.beginPath();g.moveTo(x,y+200);g.lineTo(x,y+60);g.quadraticCurveTo(x+4,y+18,x+66,y-14);g.quadraticCurveTo(x+128,y+18,x+132,y+60);g.lineTo(x+132,y+200);g.closePath();g.clip()}P.grad(x,y-20,132,220,'#54707a','#1a2529',{e:rr()<.6?'#ffcf8c':'#000',z:30,ro:.06,me:.5});for(let q=1;q<4;q++)P.r(x+q*33-2,y-20,4,220,'#a88b54',{z:80,ro:.4,me:.6});P.r(x,y+60,132,4,'#a88b54',{z:80,ro:.4,me:.6});for(const g of [P.C,P.H,P.E,P.R])g.restore()}
  P.r(512,256,512,512,'#e4dcc8',{z:190,ro:.7});for(let y=0;y<8;y++)for(let x=0;x<8;x++){const X=544+x*64,Y=288+y*64;for(const g of [P.C,P.H,P.E]){g.save();g.translate(X,Y);g.beginPath();for(let q=0;q<8;q++){const a=q*.7854,r=q%2?13:27;g.lineTo(Math.cos(a)*r,Math.sin(a)*r)}g.closePath()}P.C.fillStyle='#27343a';P.C.fill();P.H.fillStyle='#202020';P.H.fill();P.E.fillStyle='#7a5226';P.E.fill();for(const g of [P.C,P.H,P.E])g.restore()}
  // concrete with formwork joints
  P.stone(1024,256,512,512,'#c2bcb0',256,128,2,.04);
  // road signs: white on blue, Arabic above English
  const sg=(x,y,ar,en,ar2,en2)=>{P.r(x,y,512,170,'#0a4f9c',{e:'#0b3a70',z:128,ro:.35});for(const g of [P.C]){g.strokeStyle='#fff';g.lineWidth=5;g.strokeRect(x+9,y+9,494,152)}const f='#fff',e='#8b9cc0';P.text(ar,x+480,y+46,'700 42px system-ui,sans-serif',f,{e,al:'right',dir:'rtl',max:260});P.text(en,x+30,y+48,'700 40px Saira,sans-serif',f,{e,al:'left',max:240});P.text(ar2,x+480,y+118,'600 36px system-ui,sans-serif',f,{e,al:'right',dir:'rtl',max:240});P.text(en2,x+30,y+120,'600 34px Saira,sans-serif',f,{e,al:'left',max:240})};
  sg(1536,256,'وسط المدينة','Downtown','المخرج ٧','Exit 7');sg(1536,426,'المرسى','Marina','٤ كم','4 km');sg(1536,596,'المطار','Airport','٢٢ كم','22 km');
  // metro train side: 512 x 128
  P.r(0,768,1024,128,'#dfe4e6',{z:150,ro:.25,me:.3});P.r(0,870,1024,14,'#1a7f8e',{z:150,ro:.3});for(let i=0;i<14;i++){const d=i%4===3;P.r(14+i*73,d?782:790,58,d?96:52,'#1a2a30',{e:'#f3ecd8',z:120,ro:.05,me:.5})}
  // billboards, 512 x 256, all invented
  const bb=(x,y,bg,a,b,c)=>{P.grad(x,y,512,256,bg[0],bg[1],{e:bg[2],ro:.5,z:128});P.text(a,x+256,y+96,'italic 800 66px Saira,sans-serif',c,{e:c,max:470});P.text(b,x+256,y+176,'600 34px Saira,sans-serif',c,{e:c,max:470})};
  bb(0,896,['#f08a24','#b3361c','#8a3a10'],'MIRAJ COLA','Cold as midnight',"#fff6e0");bb(512,896,['#12304f','#0a5f74','#0a3a50'],'DUNE AIR','Fly over the sand','#ffffff');bb(1024,896,['#efe6d2','#d8b771','#8a7448'],'QAMAR WATCHES','Made for the moon','#3a2410');bb(1536,768,['#2a0f3f','#a01c66','#5a1440'],'NOOR FESTIVAL','Lights on the creek','#ffe3f4');
  E2.swatches(P,1536,1280);const m=E2.reg(P.done());m.userData={ni:1.7,di:.12,env:.8};return m};
 const build=()=>{E2.seed(911);const m=atlas(),B=()=>E2.Mesh(1536,1280),A=E2.hiQ()?1:.6;
  const G1=skin(['#1d4a66','#7fb2cb'],'#dfe5e6',0),G2=skin(['#5a4426','#c9a26a'],'#e3d3b0',1),G3=skin(['#141e26','#4d6a7c'],'#7c8890',0);
  const N=Math.round(28*A)*2;const D=[];
  const reg=(g,mt,neon,r)=>D.push({g,m:mt,neon,r});
  // vertical and ring light strips that follow a tower
  const strips=(g,as,ts,col)=>{const p=[],c=[],C=new T.Color(col);const seg=(a,b,w)=>{const d=new T.Vector3().subVectors(b,a),o=new T.Vector3(a.x,0,a.z).normalize(),s=new T.Vector3().crossVectors(d,o).normalize().multiplyScalar(w);for(const v of [a.clone().add(s),a.clone().sub(s),b.clone().add(s),b.clone().add(s),a.clone().sub(s),b.clone().sub(s)]){v.addScaledVector(o,.35);p.push(v.x,v.y,v.z);c.push(C.r,C.g,C.b)}};
   for(const a of as)for(let j=0;j<12;j++)seg(g.userData.pt(a,j/12),g.userData.pt(a,(j+1)/12),.28);for(const t of ts)for(let i=0;i<32;i++)seg(g.userData.pt(i/32,t),g.userData.pt((i+1)/32,t),.5);
   const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(p,3));q.setAttribute('color',new T.Float32BufferAttribute(c,3));return q};
  let g=loft(205,N,sq(5),t=>({sx:14.5*(1-.22*t),r:t*1.35}),{step:7});reg(g,G1,strips(g,[.125,.375,.625,.875],[1],'#8fe2ff'),17);
  g=loft(168,N,ell,t=>({sx:17*(1-.35*t*t),sz:11*(1-.5*t*t),y:x=>x*22}),{step:12});reg(g,G2,strips(g,[],[.33,.66,1],'#ffc46a'),17);
  {const a=loft(150,4,box4,t=>({sx:9,sz:12,x:-6}),{smooth:0,step:150}),b=loft(196,4,box4,t=>({sx:8,sz:9,x:7,z:-2}),{smooth:0,step:196}),c=loft(104,4,box4,t=>({sx:7,sz:15,x:2,z:4}),{smooth:0,step:104}),s=loft(34,8,ell,t=>({sx:.9*(1-t)+.08,x:7,z:-2}),{y0:196,step:17}),q=glue([a,b,c,s]);q.userData.pt=b.userData.pt;reg(q,G3,strips(q,[0,.25,.5,.75],[1],'#ffffff'),19)}
  g=loft(132,N,sq(3),t=>({sx:15+1.8*Math.sin(t*19),sz:12+1.8*Math.sin(t*19+1)}),{step:3.5});reg(g,G1,strips(g,[],[1],'#79ffd6'),18);
  {const a=loft(150,N,ell,t=>({sx:12.5}),{step:75}),b=loft(9,N,ell,t=>({sx:12.5+3.2*Math.sin(t*1.57)}),{y0:150,step:3});g=glue([a,b]);g.userData.pt=a.userData.pt;reg(g,G2,strips(g,[],[.5,1],'#ff9ad5'),16)}
  g=loft(184,6,ell,t=>({sx:12+7*Math.sin(Math.PI*Math.min(1,t*1.12)),r:.3}),{smooth:0,step:46});reg(g,G3,strips(g,[0,1/6,1/3,.5,2/3,5/6],[],'#5aa8ff'),18);
  const neonM=bendy(new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide,fog:true}));
  // podiums: arcade and shops with real columns, canopy and recessed glass; 24 m long, front on +z
  const pod=v=>{const b=B(),W=12;for(let i=0;i<3;i++){const x=-W+i*8,c=(i+v)%4;b.q([x+.4,.3,-1.4],[x+7.6,.3,-1.4],[x+7.6,3.5,-1.4],[x+.4,3.5,-1.4],[c*512+20,60,c*512+492,254]);b.box(x+.3,x+7.7,3.5,4.5,-1.4,.15,{f:[c*512+20,8,c*512+492,52],d:'cream',u:'stone'},1,{under:1})}
   for(let i=0;i<4;i++){const x=-W+i*8;b.box(x-.45,x+.45,0,4.6,-.6,.35,[1040,270,1130,740]);b.box(x-.6,x+.6,0,.5,-.7,.5,'stone')}
   b.box(-W,W,0,.3,-16,.6,'concrete');b.box(-W-.3,W+.3,4.5,5.1,-16,2.2,{f:'cream',d:'cream',t:'concrete',u:'white'},1,{under:1});for(let i=0;i<9;i++)b.box(-W+1.5+i*2.6,-W+2+i*2.6,4.44,4.5,1.2,1.7,'lamp',1,{under:1});
   const u=v%2?[0,256,512,768]:[512,256,1024,768];for(let i=0;i<3;i++)b.q([-W+i*8,5.1,0],[-W+i*8+8,5.1,0],[-W+i*8+8,13.1,0],[-W+i*8,13.1,0],u);for(const s of [0,1]){const x=s?W:-W;s?b.q([x,0,0],[x,0,-16],[x,13.1,-16],[x,13.1,0],u):b.q([x,0,-16],[x,0,0],[x,13.1,0],[x,13.1,-16],u)}b.box(-W-.3,W+.3,13.1,14,-16,.3,{d:'cream',t:'concrete'});return b.done()};
  // the metro: pier, 30 m of deck, and a five-car train
  const via=()=>{const b=B(),c=[1030,262,1530,760];b.geo(cyl(1,1.15,7.6,14),'concrete',0,3.8,0);b.box(-3.6,3.6,7.4,8.2,-1.1,1.1,c);b.box(-2.2,2.2,6.8,7.4,-1,1,c);for(const [x0,x1,y0,y1] of [[-3.2,3.2,8.2,9.3]])for(let i=0;i<3;i++)b.box(x0,x1,y0,y1,-15+i*10,-5+i*10,{l:c,r:c,t:'concrete',d:null,u:c},1,{under:1});for(const s of [1,-1])for(let i=0;i<3;i++)b.box(s*4.3-.12,s*4.3+.12,9,10.2,-15+i*10,-5+i*10,{l:'cream',r:'cream',t:'cream',d:null,u:'cream'});for(const s of [1,-1])b.box(Math.min(s*3.1,s*4.4),Math.max(s*3.1,s*4.4),9,9.3,-15,15,{d:'cream',f:null,b:null,u:'concrete'},1,{under:1});return b.done()};
  const train=()=>{const b=B();for(let i=0;i<5;i++){const z=i*17,u=[0,768,1024,896];b.box(-1.4,1.4,9.8,13,z,z+16.4,{l:u,r:[1024,768,0,896],t:'white',f:i===4?'glass':'steel',b:i?'steel':'glass',u:'black'},1,{under:1})}return b.done()};
  // gantry over the road, readable from behind the car; a lamp mast for the median; an overpass
  const gantry=v=>{const b=B();for(const x of [-10.2,10.2]){b.box(x-.22,x+.22,0,7.7,-.22,.22,'steel');b.box(x-.45,x+.45,0,.7,-.45,.45,'concrete')}for(const y of [6.1,7.6])b.box(-10.2,10.2,y-.09,y+.09,-.09,.09,'steel',1,{under:1});for(let i=0;i<12;i++)b.bar([-10.2+i*1.7,i%2?6.1:7.6,0],[-8.5+i*1.7,i%2?7.6:6.1,0],.05,'steel');[[-5.1,v],[4.9,v+1]].forEach(([x,k])=>{const y=256+(k%3)*170;b.box(x-3.9,x+3.9,5.6,8.2,-.32,-.2,{b:[1537,y+1,2047,y+169],d:'steel'});b.box(x-3.7,x+3.7,5.35,5.45,-1.1,-.9,'lamp',1,{under:1})});return b.done()};
  const mast=()=>{const b=B();b.geo(cyl(.08,.2,11,8),'steel',0,5.5,0);for(const s of [1,-1]){b.bar([0,10.6,0],[s*3.4,11.4,0],.07,'steel');b.box(s*3.6-.6,s*3.6+.6,11.3,11.45,-.2,.2,{d:'steel',u:'lamp'},1,{under:1})}return b.done()};
  const over=()=>{const b=B(),c=[1030,262,1530,760];for(let i=0;i<9;i++)b.box(-72+i*16,-56+i*16,6.7,8,-6,6,{f:c,b:c,t:'black',u:c,d:null},1,{under:1});for(let i=0;i<9;i++)for(const z of [-6,5.8])b.box(-72+i*16,-56+i*16,8,9,z,z+.2,'cream');for(const x of [-60,-36,-11.6,11.6,34,60])for(const z of [-3.5,3.5]){b.geo(cyl(.7,.7,6.7,12),'concrete',x,3.35,z);}for(const x of [-60,-36,-11.6,11.6,34,60])b.box(x-1,x+1,5.9,6.7,-5.4,5.4,c,1,{under:1});for(let i=-5;i<=5;i++)b.box(i*1.6-.3,i*1.6+.3,6.62,6.7,-5.4,-5.2,'lamp',1,{under:1});return b.done()};
  const bill=v=>{const b=B(),u=[[0,896,512,1152],[512,896,1024,1152],[1024,896,1536,1152],[1536,768,2048,1024]][v];b.geo(cyl(.4,.5,9,10),'steel',0,4.5,0);b.box(-7,7,9,16,-.4,.4,{b:u,f:u,d:'steel'},1,{under:1});for(let i=-2;i<=2;i++)b.box(i*2.8-.3,i*2.8+.3,8.7,8.9,-1.6,-1.2,'lamp');return b.done()};
  return {m,D,neonM,pod:[0,1,2,3].map(pod),via:via(),train:train(),gan:[0,1,2].map(gantry),mast:mast(),over:over(),bill:[0,1,2,3].map(bill)}};
 return {
  night(n){if(K)K.neonM.color.setScalar(n?(opt.q>=1?3:1.2):.55)},
  build(){K??=build();const g=new T.Group(),ci=cnt++%3,G=E2.ground();E2.seed(4001+ci*77);const {m,D}=K;
   // shoulder, median with lawn, the opposite carriageway, promenade in front of the towers
   E2.flat(g,[[14.6,31.6,0,CH,.03]],G.tar,6);E2.flat(g,[[9.3,10.4,0,CH,.1],[13.6,14.6,0,CH,.1],[-15.4,-9.3,0,CH,.1],[36,44,0,CH,.06],[-44,-28,0,CH,.06]],G.pave,3);E2.kerbs(g,[[9.25,0,CH,1],[-9.25,0,CH,-1]]);
   const lm=G.lawn??=mat({map:tGr,color:0xb9c08a,roughness:1});E2.flat(g,[[10.4,13.6,0,CH,.12],[32,36,0,CH,.05],[-27,-15.4,0,CH,.05]],lm,4);
   const mk=[];for(let z=0;z<CH;z+=12)for(const x of [18.6,22.6,26.6])mk.push([x-.07,x+.07,z,z+4.5,.05]);for(const x of [15.1,31.1])mk.push([x-.08,x+.08,0,CH,.05]);E2.flat(g,mk,G.white,4,50);
   // towers: a row each side on podiums, and a paler row behind
   const T1={},P1={},put=(k,a)=>(T1[k]??=[]).push(a);let last=-1;
   for(const s of [1,-1])for(let z=24;z<CH;z+=s>0?50:60){let k;do k=Math.floor(rr()*6);while(k===last);last=k;const x=s*(s>0?66:62)+s*rr()*6,sc=.72+rr()*.5;put(k,{x,z,r:rr()*6,s:1,sx:1,sy:sc,c:new T.Color().setHSL(.1,.08*rr(),.86+rr()*.14)});const v=Math.floor(rr()*4);(P1[v]??=[]).push({x:s*(s>0?46:44.5),z,r:-s*Math.PI/2},{x:s*(s>0?46:44.5),z:z+24.6,r:-s*Math.PI/2});if(rr()<.8)put(Math.floor(rr()*6),{x:s*(125+rr()*70),z:z+rr()*30,r:rr()*6,s:1,sx:1.15,sy:.7+rr()*.75})}
   for(const k in T1){g.add(inst(D[k].g,D[k].m,T1[k],0));g.add(inst(D[k].neon,K.neonM,bare(T1[k]),0))}for(const k in P1)E2.cells(g,K.pod[k],m,P1[k]);
   // metro on the right: piers every 30 m and a train that comes towards you
   E2.cells(g,K.via,m,Array.from({length:20},(_,i)=>({x:-21,z:15+i*30})),[7,9.3,28]);const tr=new T.Mesh(K.train,m);tr.frustumCulled=false;g.add(tr);E2.MV.push(t=>{const q=(200-ci*600-t*17)%1800;tr.position.set(-21,0,((q+1800)%1800)-600);tr.visible=tr.position.z>-90&&tr.position.z<600});
   // cars on the other side, moving towards you
   const cars=[];for(const [x,d] of [[16.6,0],[20.6,20],[24.6,45],[28.8,10]])for(let z=d;z<CH;z+=95+Math.floor(rr()*4)*12)cars.push({x,z,r:Math.PI,c:new T.Color(['#e9ecec','#1b1e22','#c9ced1','#7c1a1a','#28415c','#d8c9a4'][(z*7+x*3|0)%6])});const cg=inst(E2.farCar(),mV,cars,0);const carO=[0];g.add(cg);E2.MV.push(t=>{cg.position.z=-((t*27)%CH)});const cg2=inst(E2.farCar(),mV,cars,0);if(ci===2){cg2.position.z=CH;g.add(cg2);E2.MV.push(t=>{cg2.position.z=CH-((t*27)%CH)})}
   // palms, masts, signs, bridge
   const pa=[];for(let z=6;z<CH;z+=14)pa.push({x:12+ri(-.3,.3),z,y:.05,r:rr()*6,s:.95+rr()*.25});for(let z=10;z<CH;z+=22){pa.push({x:-12.6,z,y:.05,r:rr()*6,s:.85+rr()*.2});pa.push({x:34,z:z+8,y:0,r:rr()*6,s:.9+rr()*.3})}g.add(inst(veg.palm[0],mK,pa),inst(veg.palm[1],veg.mF,pa));
   g.add(inst(veg.bush[1],veg.mL,Array.from({length:60},(_,i)=>({x:i%2?12+ri(-1,1):-16.5+ri(-1,1),z:i*10+rr()*6,y:.05,r:rr()*6,s:.5+rr()*.35})),0));
   const ma=[];for(let z=20;z<CH;z+=40)ma.push({x:9.9,z});E2.cells(g,K.mast,m,ma);g.add(inst(K.gan[ci],m,[{x:0,z:300}],0));if(ci!==1)g.add(inst(K.over,m,[{x:0,z:470}],1));g.add(inst(K.bill[ci],m,[{x:36.5,z:120,r:.35},{x:-31,z:395,r:-.3}],0),inst(K.bill[(ci+2)%4],m,[{x:36.5,z:520,r:.35}],0));
   const pl=[];for(const a of ma)pl.push([4.5,a.z,16,24,'#ffd49a'],[20,a.z,16,24,'#ffd49a']);for(const s of [1,-1])for(let z=30;z<CH;z+=30)pl.push([s*39,z,16,26,'#ffb870']);E2.pools(g,pl);
   const pe=[];for(const s of [1,-1])for(let z=4;z<CH-14;z+=9+rr()*16)pe.push({x:s>0?14.1:-(11+rr()*3.6),y:.1,z,s:.95+rr()*.1,b:rr()<.5,rg:6+rr()*7,st:rr()<.15});E1.crowd(g,pe,'b',[6,7,6,5,1,6,7,3]);return E2.seal(g)}}})();
/* ---- London: brick and stucco terraces, shops and pubs with invented names, plane trees, zebra crossings and a river stretch ---- */
E2.london=(()=>{const {rr,pick,ri,sh}=E2;let K=null,cnt=0;const F4=3.3;
 const SH=[['MARLOW & PIKE','BOOKSELLERS','#16324a','#f0dfb0'],['HETTIE’S BAKERY','BREAD · CAKES · TEA','#e8d9c0','#5a2c1c'],['TILLBROOK','CHEMIST','#1d4d3a','#ffffff'],['PENNYWHISTLE','TOYS & GAMES','#a32b2b','#ffe9b5'],['OAK & THIMBLE','TAILORS','#22252b','#d8c08a'],['THE LEAF ROOM','PLANTS · FLOWERS','#54705a','#f7f3e4'],['GOOD EGG CAFE','ALL DAY BREAKFAST','#e0a92e','#2a2015'],['WREN STREET','WINES','#4a1c33','#f5dfd0']];
 const atlas=()=>{const P=E2.painter();
  const pan=(x,f,o)=>{f(x);for(let r=0;r<4;r++)for(let i=0;i<3;i++)P.win(x+i*170.67+50,r*128+34,70,r===3?82:78,{lit:.42,...o})};
  pan(0,x=>P.brick(x,0,512,512,'#a58a5e','#8f8777'),{lint:'#c9b48a',fr:'#efece4'});
  pan(512,x=>{P.brick(x,0,512,512,'#8c3f2d','#7c6f66');for(let r=0;r<4;r++){P.r(x,r*128+120,512,9,'#d8ccb2',{z:205,ro:.8});P.r(x,r*128+70,512,5,'#d2c5aa',{z:180,ro:.8})}},{lint:'#ddd0b6',fr:'#f2efe8'});
  pan(1024,x=>{P.r(x,0,512,512,'#ddd4bf',{z:128,ro:.75});P.dirt(x,0,512,512,160,.09);for(let r=0;r<4;r++)P.r(x,r*128+122,512,7,'#ebe4d3',{z:200,ro:.7})},{lint:'#f0eadb',fr:'#ffffff',sill:'#efe9da'});
  pan(1536,x=>P.stone(x,0,512,512,'#8f8c84',86,32),{lint:'#a8a59c',fr:'#d9d6cc',rows:3});
  SH.forEach(([a,b,bg,fg],i)=>{const X=(i%4)*512,Y=512+(i>>2)*256;P.r(X,Y,512,256,sh(bg,.9),{z:150,ro:.45});P.r(X+14,Y+6,484,52,bg,{z:190,ro:.4});P.text(a,X+256,Y+27,'700 35px Georgia,"Times New Roman",serif',fg,{e:sh(fg,.55),max:450});P.text(b,X+256,Y+49,'600 13px Saira,sans-serif',fg,{e:sh(fg,.4),max:300});
   P.r(X+14,Y+64,484,192,sh(bg,.75),{z:120,ro:.45});for(let q=0;q<3;q++){const x=[22,186,372][q],w=[156,156,118][q],d=q===1?0:0;P.grad(X+x,Y+72,w,q===2?178:142,'#46565c','#1d2629',{e:'#ffcf8a',z:60,ro:.05,me:.35});
     if(q<2){const cl=[['#8a5a3a','#b7a070','#40607a','#7a2f2a'],['#d9a55c','#e8cf9a','#b06a34','#f2e6cc'],['#e9efe9','#4f9a7a','#d8d8d8','#6aa0b5'],['#d8402b','#e6b23a','#2a6fb0','#5ba05b'],['#2f3440','#6b6257','#8b8a86','#3a2c2c'],['#4f7a3a','#6f9a4a','#c85a7a','#e6d26a'],['#d9a55c','#b3452f','#efe6d0','#7a9a4a'],['#3a1420','#234a2c','#7a2036','#caa25a']][i];for(let s=0;s<3;s++){P.r(X+x+4,Y+72+46+s*44,w-8,3,'#6b563e',{e:'#6a4a26',ro:.6});for(let k=0;k<12;k++){const h=12+rr()*24,c=sh(pick(cl),.75+rr()*.5);P.C.fillStyle=c;P.C.fillRect(X+x+7+k*(w-14)/12,Y+72+46+s*44-h,(w-14)/12-2,h);P.E.fillStyle=sh(c,.75);P.E.fillRect(X+x+7+k*(w-14)/12,Y+72+46+s*44-h,(w-14)/12-2,h)}}}
     else{P.r(X+x+8,Y+80,w-16,120,null,{e:'#e8b878'});P.r(X+x,Y+204,w,46,sh(bg,.8),{z:130});P.r(X+x+w-20,Y+178,5,26,'#c8a659',{ro:.3,me:.9})}}
    P.r(X+14,Y+218,344,38,sh(bg,.85),{z:165,ro:.45});for(let k=0;k<4;k++)P.r(X+26+k*84,Y+226,66,22,sh(bg,.7),{z:135,ro:.45})});
  // two pubs
  [['THE COPPER FINCH','#14352c','#e6c878'],['OLD LANTERN','#3a1015','#f0d8a0']].forEach(([n,bg,fg],i)=>{const X=i*512,Y=1024;P.r(X,Y,512,256,bg,{z:140,ro:.25});P.r(X+6,Y+8,500,46,sh(bg,1.25),{z:195,ro:.25});P.text(n,X+256,Y+32,'700 36px Georgia,"Times New Roman",serif',fg,{e:sh(fg,.75),max:460});for(let k=0;k<4;k++){const x=X+18+k*124;if(k===2){P.r(x+8,Y+66,92,190,'#4a2c18',{z:90,ro:.4});for(const s of [0,1])P.grad(x+14+s*42,Y+74,38,84,'#7a5a2c','#5a3c1a',{e:'#ffb860',z:60,ro:.08});P.r(x+16,Y+170,76,70,'#3a2212',{z:110,ro:.4});continue}P.r(x,Y+66,108,130,'#c9a659',{z:170,ro:.35});for(let a=0;a<3;a++)for(let b=0;b<3;b++)P.grad(x+5+a*34,Y+71+b*42,30,38,b?'#5b4a2c':'#7d8f6a',b?'#3c2f1c':'#54683f',{e:b?'#ffae52':'#c8a050',z:60,ro:.06,me:.2});P.r(x,Y+204,108,48,sh(bg,1.3),{z:165,ro:.22});P.r(x+10,Y+212,88,32,sh(bg,.85),{z:135,ro:.22})}});
  // terrace ground floor: door on the left, sash window on the right (6 m x 3.6 m), on three walls
  const door=(X,Y,wall,c,W=256)=>{wall(X,Y,W,256);P.r(X+20,Y+24,84,232,'#efeadd',{z:190,ro:.6});P.r(X+30,Y+62,64,194,c,{z:120,ro:.18});P.grad(X+30,Y+34,64,24,'#7d8d92','#3a474c',{e:'#ffcf8a',z:60,ro:.06,me:.4});for(let a=0;a<2;a++)for(let b=0;b<3;b++)P.r(X+36+a*28,Y+70+b*62,24,50,sh(c,.75),{z:96,ro:.2});P.r(X+59,Y+140,7,7,'#d8b25a',{z:220,ro:.2,me:1});P.r(X+52,Y+164,22,5,'#caa24c',{ro:.2,me:1});P.win(X+146,Y+58,84,130,{lint:'#e6dfcf',lit:.6,fr:'#f2efe8'})};
  const bk=(c,m)=>(x,y,w,h)=>P.brick(x,y,w,h,c,m,13,5);
  door(1024,1024,bk('#a58a5e','#8f8777'),'#1c3a5c');door(1280,1024,bk('#8c3f2d','#7c6f66'),'#234a34');door(1536,1024,(x,y,w,h)=>P.stone(x,y,w,h,'#d6ccb6',256,30,3,.04),'#141618');door(1792,1024,(x,y,w,h)=>P.stone(x,y,w,h,'#8f8c84',128,34),'#6a1f1f');
  P.brick(0,1280,512,256,'#97805a','#857d6e');P.r(512,1280,512,256,'#3c4148',{z:90,ro:.75});for(let y=0;y<16;y++)for(let x=0;x<21;x++){const v=.75+rr()*.5;P.C.fillStyle=sh('#59616b',v);P.C.fillRect(512+x*25-(y%2?12:0)+1,1280+y*16+1,23,15);P.H.fillStyle='#a0a0a0';P.H.fillRect(512+x*25-(y%2?12:0)+1,1280+y*16+3,23,12)}
  P.stone(1024,1280,512,256,'#a39e92',96,42,3,.13);
  // road signs, one green primary route sign and two white local ones; a poster board; two pub signs
  const g0=(X,Y,bg,fg,L,num)=>{P.r(X,Y,512,256,bg,{e:sh(bg,.5),ro:.35,z:128});P.C.strokeStyle=fg;P.C.lineWidth=7;P.C.strokeRect(X+9,Y+9,494,238);L.forEach((t,i)=>P.text(t,X+34,Y+64+i*66,'600 50px Saira,sans-serif',fg,{e:sh(fg,.5),al:'left',max:330}));P.text(num,X+478,Y+64,'700 48px Saira,sans-serif','#f3cf3e',{e:'#7a6a20',al:'right'})};
  g0(0,1536,'#0f5c3a','#ffffff',['The City','Kingsmere','Old Wharf'],'A 947');g0(512,1536,'#0f5c3a','#ffffff',['Riverside','Tanner Green','Eastmoor'],'A 921');g0(1024,1536,'#0f5c3a','#ffffff',['Ashcombe','North Cross','Airport'],'A 947');
  P.grad(1536,1536,512,256,'#e8e2d0','#c7bfa6',{e:'#6a6656',ro:.5,z:128});P.text('RAIN OR SHINE',1792,1625,'800 58px Saira,sans-serif','#1c3a5c',{e:'#10202f',max:460});P.text('Pluvio umbrellas',1792,1705,'600 34px Saira,sans-serif','#a32b2b',{e:'#40100f'});
  [['THE','COPPER','FINCH','#14352c','#e6c878'],['','OLD','LANTERN','#3a1015','#f0d8a0']].forEach(([a,b,c,bg,fg],i)=>{const X=i*192,Y=1792;P.r(X,Y,192,256,bg,{e:sh(bg,.7),z:128,ro:.35});P.C.strokeStyle=fg;P.C.lineWidth=6;P.C.strokeRect(X+8,Y+8,176,240);[a,b,c].forEach((t,k)=>P.text(t,X+96,Y+150+k*34,'700 29px Georgia,serif',fg,{e:sh(fg,.6),max:160}));P.C.fillStyle=fg;P.C.beginPath();if(i)P.C.rect(X+72,Y+44,48,70);else{P.C.ellipse(X+92,Y+80,38,24,-.3,0,7);P.C.ellipse(X+128,Y+58,14,14,0,0,7)}P.C.fill()});
  E2.swatches(P,1536,1280);const m=E2.reg(P.done());m.userData={ni:1.05,di:.16,env:.8};return m};
 const build=()=>{E2.seed(333);const m=atlas(),B=()=>E2.Mesh(1536,1280),BK=[4,1284,508,1532],SL=[516,1284,1020,1532],ST=[1028,1284,1532,1532],D=[];
  const wallC=['stone','red','cream','concrete'];
  // side and back walls, pitched slate roof with dormers, chimney stack with pots
  const shell=(b,W,H,dp,{roof=1,dorm=1,pan=0,ch=1,par='stone'}={})=>{const u=pan===2?'cream':pan===3?ST:BK;b.q([W,0,0],[W,0,-dp],[W,H,-dp],[W,H,0],u);b.q([0,0,-dp],[0,0,0],[0,H,0],[0,H,-dp],u);b.box(-.05,W+.05,H-.35,H+.25,-.3,.28,par,1,{under:1,skip:'b'});b.box(0,W,H+.25,H+.75,-.3,.02,u);
   if(roof){const r=2.7,zz=-dp/2;b.q([0,H+.3,-.3],[W,H+.3,-.3],[W,H+r,zz],[0,H+r,zz],[SL[0],SL[1],SL[0]+W*56,SL[3]]);b.q([W,H+.3,-dp],[0,H+.3,-dp],[0,H+r,zz],[W,H+r,zz],[SL[0],SL[1],SL[0]+W*56,SL[3]]);for(const x of [0,W])x?b.q([x,H,0],[x,H,-dp],[x,H+r,zz],[x,H+r,zz],u):b.q([x,H,-dp],[x,H,0],[x,H+r,zz],[x,H+r,zz],u);
    if(dorm)for(let k=0;k<Math.round(W/3);k++){const x=W/Math.round(W/3)*(k+.5);b.box(x-.65,x+.65,H+.7,H+2.05,-2.6,-1,{f:[pan*512+38,20,pan*512+132,124],d:'slate',t:'slate'});b.box(x-.75,x+.75,H+2.05,H+2.17,-2.7,-.85,'slate')}}
   else b.q([0,H+.3,-.3],[W,H+.3,-.3],[W,H+.3,-dp],[0,H+.3,-dp],'slate');
   if(ch){const z=-dp/2;b.box(-.35,.35,H,H+4,z-1,z+1,BK);b.box(-.45,.45,H+4,H+4.2,z-1.1,z+1.1,'stone');for(let k=0;k<4;k++)b.geo(new T.CylinderGeometry(.11,.14,.6,7,1,true),'rust',0,H+4.5,z-.7+k*.47)}};
  const rail=(b,x0,x1,y,z,h=.95,st=.22)=>{b.box(x0,x1,y+h,y+h+.05,z-.03,z+.03,'iron');b.box(x0,x1,y+.08,y+.12,z-.02,z+.02,'iron');for(let x=x0;x<=x1+.01;x+=st)b.q([x-.015,y,z],[x+.015,y,z],[x+.015,y+h+.1,z],[x-.015,y+h+.1,z],'iron')};
  const house=(pan,v)=>{const b=B(),W=6,n=2,fl=2+v%2,g=3.7,H=g+fl*F4;b.q([0,0,0],[W,0,0],[W,g,0],[0,g,0],[1024+pan*256,1024,1024+pan*256+256,1280]);b.q([0,g,0],[W,g,0],[W,H,0],[0,H,0],[pan*512,0,pan*512+341,fl*128]);
   // bay window over two floors, on the window side
   const x0=3.1,x1=5.7,z=.95,t=g+F4-.3,c=pan===2?'cream':pan===3?'concrete':'white',w=(y)=>[pan*512+42,y,pan*512+128,y+100];b.box(x0+.45,x1-.45,0,t,.05,z,{f:null,d:null,t:null});for(const [a,bb,k] of [[[x0,0],[x0+.6,z],0],[[x0+.6,z],[x1-.6,z],1],[[x1-.6,z],[x1,0],2]]){const q=(y0,y1,u)=>b.q([a[0],y0,a[1]],[bb[0],y0,bb[1]],[bb[0],y1,bb[1]],[a[0],y1,a[1]],u);q(0,.85,c);q(.85,3,w(26));q(3,g+.55,c);q(g+.55,g+2.6,w(154));q(g+2.6,t,c)}
   for(const y of [.8,3,g+.5,g+2.6])b.box(x0+.5,x1-.5,y,y+.12,.3,z+.08,'stone',1,{under:1});b.q([x0,t,0],[x1,t,0],[x1-.6,t+.5,0],[x0+.6,t+.5,0],'slate');b.q([x0+.6,t,z],[x1-.6,t,z],[x1-.8,t+.6,.02],[x0+.8,t+.6,.02],SL);
   // porch, steps, front railings
   b.box(.3,2.6,3,3.28,0,1,c,1,{under:1});for(const x of [.42,2.48])b.geo(new T.CylinderGeometry(.13,.15,3,9,1,true),c,x,1.5,.85);b.box(.45,2.45,0,.16,0,1.5,'stone');b.box(.55,2.35,.16,.32,0,1.1,'stone');b.box(1.35,1.55,2.55,2.85,.5,.7,'lamp',1,{under:1});rail(b,2.7,5.95,0,1.5);
   shell(b,W,H,9,{pan,par:c});return {g:b.done(),W,H,m}};
  const front=(b,x0,W,uv,col,g,aw)=>{const [X,Y]=uv,z=-.75,s=512/W;b.box(x0,x0+.28,0,g,-.8,.12,col);b.box(x0+W-.28,x0+W,0,g,-.8,.12,col);b.q([x0+.28,.12,z],[x0+W-.28,.12,z],[x0+W-.28,g-.85,z],[x0+.28,g-.85,z],[X+16,Y+64,X+496,Y+254]);b.box(x0,x0+W,g-.85,g-.05,z,.25,{f:[X+6,Y+5,X+506,Y+58],d:col,u:'black'},1,{under:1});b.box(x0-.05,x0+W+.05,g-.05,g+.12,-.4,.42,'white',1,{under:1});b.box(x0,x0+W,0,.12,-.8,.1,'stone');b.q([x0+.28,.12,-.8],[x0+W-.28,.12,-.8],[x0+W-.28,.12,.1],[x0+.28,.12,.1],'stone');
   if(aw){const n=12;for(let i=0;i<n;i++){const a=x0+.3+i*(W-.6)/n,c=a+(W-.6)/n,k=i%2?'white':aw;b.q([a,g-1.15,1.55],[c,g-1.15,1.55],[c,g-.55,.25],[a,g-.55,.25],k);b.q([a,g-1.36,1.55],[c,g-1.36,1.55],[c,g-1.15,1.55],[a,g-1.15,1.55],k)}b.q([x0+.3,g-.56,.25],[x0+W-.3,g-.56,.25],[x0+W-.3,g-1.16,1.55],[x0+.3,g-1.16,1.55],'cream',.6)}for(const x of [x0+W*.2,x0+W*.5,x0+W*.8]){b.bar([x,g+.05,.25],[x,g+.2,.75],.02,'iron');b.box(x-.1,x+.1,g+.08,g+.2,.68,.88,'lamp',1,{under:1})}};
  const shop=(i,pan,fl,aw)=>{const b=B(),W=6,g=3.9,H=g+fl*F4;front(b,0,W,[(i%4)*512,512+(i>>2)*256],['black','cream','green','red','black','green','amber','iron'][i]==='amber'?'wood':['black','cream','green','red','black','green','amber','iron'][i],g,aw);b.q([0,g,0],[W,g,0],[W,H,0],[0,H,0],[pan*512+171*(i%2),0,pan*512+341+171*(i%2),fl*128]);shell(b,W,H,9,{pan,ch:i%2,par:pan===2?'cream':'stone'});return {g:b.done(),W,H,m}};
  const pub=i=>{const b=B(),W=9,g=4.1,H=g+2*F4;front(b,0,W,[i*512,1024],i?'red':'green',g);b.q([0,g,0],[W,g,0],[W,H,0],[0,H,0],[i?512:0,0,(i?512:0)+512,256]);
   b.box(-.05,.05,g+1.2,g+1.28,0,1.5,'iron');b.box(-.03+.02,.05,g-.35,g+1.1,.35,1.4,{l:[i*192,1792,i*192+192,2048],r:[i*192,1792,i*192+192,2048],d:'iron'});for(let k=0;k<5;k++){const x=.9+k*1.8;b.geo(new T.IcosahedronGeometry(.36,1),'leaf',x,g-1.15,.75);for(let q=0;q<7;q++)b.geo(new T.IcosahedronGeometry(.08,0),q%2?'red':'white',x+Math.cos(q)*.34,g-1.05+Math.sin(q*2)*.2,.75+Math.abs(Math.sin(q))*.33)}
   for(const x of [1.8,7.2]){b.box(x-.14,x+.14,g+.3,g+.75,.35,.63,'lamp',1,{under:1});b.box(x-.18,x+.18,g+.75,g+.85,.3,.68,'iron')}b.box(6.4,8.2,.42,.5,1.2,1.7,'wood');for(const x of [6.5,8.05])b.box(x,x+.08,0,.42,1.2,1.7,'wood');shell(b,W,H,10,{pan:i?1:0});return {g:b.done(),W,H,m}};
  const mans=pan=>{const b=B(),W=9,g=4,fl=4,H=g+fl*F4;const px=1024+pan*256;b.q([0,0,0],[4.5,0,0],[4.5,g,0],[0,g,0],[px,1024,px+256,1280]);b.q([4.5,0,0],[9,0,0],[9,g,0],[4.5,g,0],[px+118,1030,px+254,1278]);b.q([0,g,0],[W,g,0],[W,H,0],[0,H,0],[pan*512,0,pan*512+512,512]);const c=pan===2?'white':'concrete';b.box(0,W,g-.15,g+.1,0,1.15,c,1,{under:1});rail(b,.1,W-.1,g+.1,1.1,.9,.3);for(let i=0;i<4;i++)b.box(.1+i*2.9,.4+i*2.9,g+.1,H-.4,0,.14,c);b.box(-.1,W+.1,H-F4-.15,H-F4+.15,0,.3,c,1,{under:1});b.box(.25,2.4,3.2,3.5,0,1.4,c,1,{under:1});for(const x of [.42,2.2])b.geo(new T.CylinderGeometry(.16,.19,3.2,10,1,true),c,x,1.6,1.2);b.box(.4,2.3,0,.18,0,1.7,'stone');shell(b,W,H,12,{pan,par:c});return {g:b.done(),W,H,m}};
  D.push(house(0,0),house(1,1),house(2,1),shop(0,0,2),shop(1,1,2,'red'),shop(2,2,3),shop(3,1,3),shop(4,3,3),shop(5,0,3,'green'),shop(6,2,2,'red'),shop(7,0,2),pub(0),pub(1),mans(2),mans(3));
  const lamp=()=>{const b=B();b.geo(cyl(.05,.09,4.6,8),'iron',0,2.3,0);b.geo(cyl(.16,.2,.7,8),'iron',0,.35,0);b.geo(cyl(.2,.13,.5,6),'lamp',0,4.9,0);b.geo(new T.ConeGeometry(.27,.28,6),'iron',0,5.27,0);b.box(-.4,.4,4.35,4.4,-.025,.025,'iron');return b.done()};
  const beacon=()=>{const b=B();for(let i=0;i<7;i++)b.geo(cyl(.05,.05,.4,8),i%2?'white':'black',0,.2+i*.4,0);b.geo(new T.SphereGeometry(.2,12,8),'amber',0,2.98,0);return b.done()};
  const guard=()=>{const b=B();rail(b,-1,1,.13,0,.95,.14);for(const x of [-1,1])b.box(x-.03,x+.03,0,1.15,-.03,.03,'iron');return b.done()};
  const board=v=>{const b=B();for(const x of [-1.5,1.5])b.box(x-.06,x+.06,0,5,-.06,.06,'steel');b.box(-2.2,2.2,2.8,5,-.14,-.08,{b:[v*512,1536,v*512+512,1792],d:'steel'});return b.done()};
  const poster=()=>{const b=B();b.box(-2.2,2.2,.9,3.1,-.12,.12,{b:[1536,1536,2048,1792],f:[1536,1536,2048,1792],d:'iron'});for(const x of [-2,2])b.box(x-.07,x+.07,0,.9,-.07,.07,'iron');return b.done()};
  const wall=()=>{const b=B();for(let i=0;i<3;i++)b.box(-.3,.3,-6,1,i*8,i*8+8,ST);b.box(-.42,.42,1,1.16,0,24,'stone',1,{under:1});for(const z of [0,12]){b.box(-.5,.5,-6,1.5,z-.5,z+.5,ST);b.box(-.6,.6,1.5,1.65,z-.6,z+.6,'stone')}b.geo(cyl(.06,.12,2.8,8),'iron',0,3,0);b.geo(new T.SphereGeometry(.26,12,9),'lamp',0,4.6,0);return b.done()};
  const bridge=()=>{const b=B();for(let i=0;i<6;i++){const x=-15-i*29;b.box(x-29,x,3.2,5.2,-5,5,{f:ST,b:ST,t:'black',u:'stone',d:null},1,{under:1});b.box(x-3,x+1,-7,3.2,-6,6,ST);for(const z of [5,-5])for(let k=0;k<8;k++){const a=k/8*Math.PI,c=(k+1)/8*Math.PI,X=q=>x-15.5+Math.cos(q)*12.5,Y=q=>-4+Math.sin(q)*6.8;const p=[[X(c),Y(c),z],[X(a),Y(a),z],[X(a),3.3,z],[X(c),3.3,z]];z>0?b.q(...p,'stone'):b.q(p[1],p[0],p[3],p[2],'stone')}}return b.done()};
  const boat=()=>{const b=B();b.box(-2.4,2.4,0,1.3,-13,13,{d:'green',t:'wood'});b.box(-2,2,1.3,3.3,-10,6,{l:[0,64,512,120],r:[0,64,512,120],d:'white',t:'white'});b.box(-1.5,1.5,1.3,4.4,7,10,{d:'white',f:'glass',t:'red'});return b.done()};
  return {m,D,lamp:lamp(),beacon:beacon(),guard:guard(),board:[0,1,2].map(board),poster:poster(),wall:wall(),bridge:bridge(),boat:boat()}};
 return {build(){K??=build();const g=new T.Group(),ci=cnt++%3,G=E2.ground(),riv=ci===1;E2.seed(7001+ci*131);const {m,D}=K,X=14.8;
   const R0=riv?[]:[[-15,-9.3,0,CH,.12]];E2.flat(g,[[9.3,15,0,CH,.12],...R0,...(riv?[[-14.8,-9.3,0,CH,.12]]:[])],G.pave,3);E2.flat(g,[[15,130,0,CH,.02],...(riv?[]:[[-130,-15,0,CH,.02]])],G.dark,8,60);E2.kerbs(g,[[9.25,0,CH,1],[-9.25,0,CH,-1]]);
   // a side street on each side
   const SZ=[216,228],tar=[[9.2,130,SZ[0],SZ[1],.13]];if(!riv)tar.push([-130,-9.2,SZ[0]+190,SZ[1]+190,.13]);E2.flat(g,tar,G.tar,6);
   const by=D.map(()=>[]),chim=[],tone=()=>new T.Color().setHSL(.09,.1*rr(),.88+rr()*.12);
   const row=(s,x,gap)=>{let z=0,run=0,mode=0,last=-1;while(z<CH-.1){if(gap&&z>=gap[0]-6&&z<gap[1]){z=gap[1];continue}if(run--<=0){run=3+Math.floor(rr()*4);mode=pick([0,1,1,1,2])}let k=mode===0?pick([0,1,2]):mode===1?pick([3,4,5,6,7,8,9,10,11,12]):pick([13,14]);if(k===last&&mode===1)k=3+(k-2)%8;last=k;const left=(gap&&z<gap[0]?gap[0]:CH)-z;if(D[k].W>left+.05){if(left<5.9)break;k=pick([3,5,7]);}
      // the front is local +z; its x axis runs along the street
      const W=D[k].W;by[k].push(s>0?{x,z,r:-Math.PI/2,c:tone()}:{x:-x,z:z+W,r:Math.PI/2,c:tone()});if(rr()<.12)chim.push([s*(x+4.5),D[k].H+5,s>0?z:z+W]);z+=W}};
   row(1,X,SZ);if(!riv)row(-1,X,[SZ[0]+190,SZ[1]+190]);
   by.forEach((l,i)=>l.length&&E2.cells(g,D[i].g,m,l,[2*D[i].W-.6,D[i].H,8]));
   // what you see down the side streets
   const bk=[];for(let k=0;k<5;k++){bk.push({x:62,z:SZ[0]-18+k*9,r:-Math.PI/2});if(!riv)bk.push({x:-62,z:SZ[0]+172+k*9+9,r:Math.PI/2})}g.add(inst(D[13].g,m,bk,0));
   if(riv){// the river: embankment wall with lamps, water, a stone bridge, a boat and the far bank
    E2.cells(g,K.wall,m,Array.from({length:25},(_,i)=>({x:-15,z:i*24})));const w=new T.Mesh(new T.PlaneGeometry(190,CH),G.wa);w.rotation.x=-Math.PI/2;w.position.set(-110,-5,CH/2);w.frustumCulled=false;g.add(w);
    g.add(inst(K.bridge,m,[{x:0,z:430}],0),inst(K.boat,m,[{x:-52,z:180,y:-5.2,r:.1},{x:-90,z:330,y:-5.2,r:3}],0));const fb={};for(let z=0;z<CH;z+=9)(fb[pick([13,14,12,6])]??=[]).push({x:-205,z:z+9,r:Math.PI/2,y:-1,s:1,sx:1,sy:.9+rr()*.9,sz:1,c:tone()});for(const k in fb)g.add(inst(D[k].g,m,fb[k],0));E2.flat(g,[[-330,-203,0,CH,-1]],G.dark,8,60)}
   // plane trees, lamps, guard rails, crossings
   const tr=[],la=[],gr=[],be=[],yl=[],wh=[];for(let z=9;z<CH;z+=21)for(const s of [1,-1]){if(Math.abs(z-150)<9||(s>0?z>SZ[0]-6&&z<SZ[1]+6:!riv&&z>SZ[0]+184&&z<SZ[1]+196))continue;tr.push({x:s*11.1,z:z+(s>0?0:9),y:.1,r:rr()*6,s:.95+rr()*.25,sy:1.1+rr()*.3,c:new T.Color().setHSL(.2,.12,.72+rr()*.2)})}
   for(let z=18;z<CH;z+=30)for(const s of [1,-1])if(!(riv&&s<0))la.push({x:s*10,z:z+(s>0?0:15),y:.12});
   for(const zc of ci===2?[150,480]:[150])for(let i=0;i<14;i++)wh.push([-8.7+i*1.27,-8.7+i*1.27+.64,zc-1.6,zc+1.6,.022]);
   for(const zc of ci===2?[150,480]:[150])for(const s of [1,-1]){be.push({x:s*9.7,z:zc-2.2,y:.12},{x:s*9.7,z:zc+2.2,y:.12});for(let q=0;q<5;q++)for(const d of [1,-1])gr.push({x:s*9.5,z:zc+d*(5+q*2),r:Math.PI/2});for(let q=0;q<8;q++)for(const [a,b2] of [[-5.4,1],[1.8,1]])0}
   for(const x of [8.35,8.6])for(const s of [1,-1])yl.push([s*x-.045,s*x+.045,0,CH,.02]);E2.flat(g,wh,G.white);E2.flat(g,yl,G.yel,4,50);
   g.add(inst(veg.oak[0],mK,tr,0),inst(veg.oak[1],veg.mL,tr,1));E2.cells(g,K.lamp,m,la);g.add(inst(K.beacon,m,be,0),inst(K.guard,m,gr,0),inst(K.board[ci],m,[{x:11.2,z:300,y:.1},{x:11.2,z:560,y:.1}],0),inst(K.poster,m,[{x:12.6,z:96,y:.1,r:.5},{x:riv?12.6:-12.6,z:395,y:.1,r:-.4}],0));
   const pl=la.map(a=>[a.x>0?6.5:-6.5,a.z,13,15,'#ffc27a']);for(const s of [1,-1])for(let z=12;z<CH;z+=24)if(!(riv&&s<0))pl.push([s*10.5,z,9,20,pick(['#ff9a4a','#ffd9a0','#ffb060'])]);for(const a of be)pl.push([a.x*.9,a.z,8,8,'#ff8a1a']);if(riv)for(let z=0;z<CH;z+=24)pl.push([-11,z,12,16,'#ffd9a0']);E2.pools(g,pl);
   if(!g.userData.chim)g.userData.chim=chim.slice(0,8);const pe=[];for(const s of [1,-1])for(let z=3;z<CH-14;z+=4+rr()*8){const rd=s>0?216:riv?1e9:406;if(z>rd-15&&z<rd+14)continue;pe.push({x:s*(11.9+rr()*2),y:.12,z,s:.95+rr()*.1,b:rr()<.5,rg:6+rr()*7,st:rr()<.12})}E1.crowd(g,pe,'b',[0,1,2,3,4,5]);return E2.seal(g)}}})();
/* ---- New York: brick walk-ups with fire escapes, stepped stone towers, water tanks, avenue crossings, steam, invented ads and a steel bridge ---- */
E2.newyork=(()=>{const {rr,pick,ri,sh}=E2;let K=null,cnt=0;const F4=3.3;
 const SH=[['BRINDLE ST. DELI','SANDWICHES · SODA · OPEN LATE','#1f5a34','#ffe9a8'],['NINE TREES COFFEE','ROASTED HERE','#2b2320','#f0dcc0'],['KOVACH HARDWARE','TOOLS · KEYS · PAINT','#a8321f','#fff2d0'],['LUNA NOODLE BAR','HAND PULLED','#141b33','#ffb0d8'],['PARLOR RECORDS','NEW & USED VINYL','#d79a22','#1c1408'],['SUDS LAUNDROMAT','WASH · DRY · FOLD','#2a6f9c','#ffffff'],['BIG GUS PIZZA','BY THE SLICE','#8f1f1f','#ffffff'],['PETAL & STEM','FLOWERS','#4c6a55','#f7f3e4']];
 const ADS=[['ZIPLINE','SODA','LIME. LOUD.','#0b6b3a','#d8ff4a'],['NIGHT OWL','MATTRESS','SLEEP IN.','#1b1f4a','#ffd76a'],['ROCKET','SOCKS','RUN WARMER','#d8381f','#ffffff'],['THE LAST','FERRY','A NEW MUSICAL','#141014','#ff5a7a']];
 const atlas=()=>{const P=E2.painter();
  const pan=(x,f,o,w=74)=>{f(x);for(let r=0;r<4;r++)for(let i=0;i<4;i++)P.win(x+i*128+(128-w)/2,r*128+34,w,76,{lit:.5,...o})};
  pan(0,x=>{P.brick(x,0,512,512,'#83392a','#6a5a52');for(let r=0;r<4;r++)P.r(x,r*128+121,512,6,'#6e2d22',{z:190,ro:.85})},{lint:'#b9a78c',fr:'#2a2a2c'},66);
  pan(512,x=>P.brick(x,0,512,512,'#b0885c','#96866f'),{lint:'#cdb795',fr:'#e4ded0'},66);
  pan(1024,x=>P.stone(x,0,512,512,'#bfb5a0',128,32,3,.06),{lint:'#d2c9b5',fr:'#3a3a3a'},62);
  // stone skyscraper skin: continuous piers, recessed windows with dark spandrels
  P.stone(1536,0,512,512,'#c9bda4',64,64,2,.05);for(let i=0;i<8;i++){const x=1536+i*64+14;P.r(x,0,36,512,'#5f5a52',{z:70,ro:.6});for(let r=0;r<8;r++){const l=rr()<.5;P.grad(x+3,r*64+6,30,38,'#5b6f7a','#26333a',{e:l?pick(['#ffdf9f','#ffcf80','#fff0cc']):'#0a0d12',z:40,ro:.08,me:.4});P.r(x+17,r*64+6,2,38,'#2b2b2b',{z:80})}}
  SH.forEach(([a,b,bg,fg],i)=>{const X=(i%4)*512,Y=512+(i>>2)*256;P.r(X,Y,512,256,'#23262a',{z:120,ro:.5});P.r(X+6,Y+4,500,60,bg,{e:sh(bg,.75),z:200,ro:.4});P.text(a,X+256,Y+27,'800 37px Saira,sans-serif',fg,{e:fg,max:470});P.text(b,X+256,Y+53,'600 14px Saira,sans-serif',fg,{e:sh(fg,.7),max:330});
   for(let q=0;q<3;q++){const x=[14,196,372][q],w=[172,166,126][q],door=q===2;P.r(X+x-4,Y+68,w+8,188,'#8f959a',{z:150,ro:.35,me:.7});P.grad(X+x,Y+72,w,door?178:140,'#4a5a60','#1b2326',{e:'#ffdca6',z:60,ro:.05,me:.35});
    if(door){P.r(X+x+8,Y+80,w-16,162,null,{e:'#e6c088'});P.r(X+x+w/2-2,Y+72,4,178,'#8f959a',{z:140,me:.7});P.r(X+x+w/2-16,Y+158,10,34,'#d0d4d8',{me:1,ro:.2});P.r(X+x+w/2+6,Y+158,10,34,'#d0d4d8',{me:1,ro:.2});continue}
    const cl=[['#d84028','#e8b83a','#4a9a4a','#e6e0d0'],['#6b4a30','#c89a68','#e8d8c0','#3a2a20'],['#c0392b','#8a8f94','#e0b030','#3a5a7a'],['#d85a90','#5a6ad8','#f0e0c0','#c03050'],['#c83a3a','#3a6ac8','#e0c040','#30a080'],['#e8edf0','#b8c4cc','#d8e2e8','#9ab0bc'],['#d89a48','#c0392b','#f0d8a0','#8a4a28'],['#d85a7a','#e8c84a','#6a9a4a','#f0e0e8']][i];
    if(i===5){for(let k=0;k<3;k++){const cx=X+x+28+k*(w-56)/2;P.r(cx-24,Y+122,48,80,'#dfe5e8',{e:'#b8c4cc',ro:.3});P.C.fillStyle='#35424a';P.C.beginPath();P.C.arc(cx,Y+162,16,0,7);P.C.fill()}}
    else for(let s=0;s<3;s++){P.r(X+x+4,Y+112+s*44,w-8,3,'#777',{e:'#6a5a3a'});for(let k=0;k<13;k++){const h=10+rr()*24,c=sh(pick(cl),.75+rr()*.5),xx=X+x+7+k*(w-14)/13;P.C.fillStyle=c;P.C.fillRect(xx,Y+112+s*44-h,(w-14)/13-2,h);P.E.fillStyle=sh(c,.75);P.E.fillRect(xx,Y+112+s*44-h,(w-14)/13-2,h)}}
    if(q===0){P.C.strokeStyle=P.E.strokeStyle=['#ff5a3a','#ffd070','#ffe050','#ff4ab0','#5affd0','#70d0ff','#ff4a30','#ff90b0'][i];P.C.lineWidth=P.E.lineWidth=3;for(const c of [P.C,P.E])c.strokeRect(X+x+34,Y+78,w-68,26);P.text(['OPEN','HOT','KEYS','LUNA','VINYL','WASH','PIZZA','ROSES'][i],X+x+w/2,Y+92,'700 20px Saira,sans-serif',P.C.strokeStyle,{e:P.C.strokeStyle})}
    P.r(X+x,Y+216,w,38,sh(bg,.7),{z:165,ro:.5})}});
  // walk-up ground floors (door up the stoop and two windows), lobby fronts for the towers
  [[(X,Y)=>P.brick(X,Y,512,256,'#83392a','#6a5a52'),'#3a2418'],[(X,Y)=>P.stone(X,Y,512,256,'#8d6a52',128,42,3,.06),'#1f2c26']].forEach(([f,c],i)=>{const X=i*512,Y=1024;f(X,Y);P.r(X+26,Y+8,134,190,'#b9a78c',{z:205,ro:.7});P.r(X+42,Y+28,102,170,c,{z:110,ro:.25});P.r(X+92,Y+28,3,170,'#111');for(const s of [0,1])P.grad(X+50+s*48,Y+40,38,88,'#6a5a44','#3a3024',{e:'#ffcf8a',z:60,ro:.06});for(let k=0;k<3;k++)P.win(X+196+k*106,Y+36,74,112,{lint:'#b9a78c',lit:.6,fr:'#2a2a2c'});for(let k=0;k<3;k++)P.win(X+196+k*106,Y+206,74,40,{lit:.4,fr:'#2a2a2c',rows:1})});
  P.stone(1024,1024,1024,256,'#a89c86',128,64,3,.05);for(let k=0;k<4;k++){const x=1024+k*256+34;P.r(x,1038,188,242,'#7a5c2c',{z:150,ro:.3,me:.8});for(let a=0;a<4;a++){P.grad(x+8+a*44,1046,40,60,'#b89a5a','#7a5c30',{e:'#ffd88a',z:60,ro:.08});P.grad(x+8+a*44,1112,40,164,'#5a5240','#2c2820',{e:'#ffc870',z:60,ro:.06,me:.3})}}
  // plain walls, tar roof, bridge steel, street signs, ads
  P.brick(0,1280,512,256,'#76392c','#64564e');P.brick(512,1280,512,256,'#a08058','#8a7b66');P.stone(1024,1280,512,256,'#b3a992',128,42,3,.05);
  ADS.forEach(([a,b,c,bg,fg],i)=>{const X=i*512,Y=1536;P.grad(X,Y,512,256,sh(bg,1.25),sh(bg,.8),{e:sh(bg,.8),ro:.5});for(let k=0;k<9;k++){P.C.fillStyle=P.E.fillStyle=fg;for(const C of [P.C,P.E]){C.globalAlpha=.13;C.beginPath();if(i===0)C.arc(X+410+Math.sin(k*3)*60,Y+130+Math.cos(k*5)*90,10+k*4,0,7);else if(i===1)C.arc(X+430,Y+70,14+k*8,0,7);else C.rect(X+330+k*22,Y,9,256);C.fill();C.globalAlpha=1}}P.text(a,X+34,Y+66,'900 74px Saira,sans-serif',fg,{e:fg,al:'left',max:400});P.text(b,X+34,Y+140,'900 74px Saira,sans-serif','#ffffff',{e:'#ffffff',al:'left',max:400});P.text(c,X+36,Y+212,'700 34px Saira,sans-serif',fg,{e:fg,al:'left',max:420})});
  const sg=(X,Y,w,h,bg,t,f)=>{P.r(X,Y,w,h,bg,{e:sh(bg,.6),ro:.35});P.C.strokeStyle='#fff';P.C.lineWidth=5;P.C.strokeRect(X+6,Y+6,w-12,h-12);t.forEach((q,i)=>P.text(q,X+w/2,Y+h*(i+.55)/t.length,f,'#fff',{e:'#9aa',max:w-40}))};
  sg(0,1792,512,64,'#0d5a36',['HARLOW AVE'],'700 42px Saira,sans-serif');sg(0,1856,512,64,'#0d5a36',['E MERCER ST'],'700 42px Saira,sans-serif');sg(512,1792,512,256,'#0d5a36',['Gantry Bridge','Uptown · Harlow Ave'],'700 58px Saira,sans-serif');sg(1024,1792,512,256,'#0d5a36',['Midtown','Mercer St   1/2 mile'],'700 54px Saira,sans-serif');
  E2.swatches(P,1536,1280);const m=E2.reg(P.done());m.userData={ni:1.05,di:.18,env:.8};return m};
 const build=()=>{E2.seed(911);const m=atlas(),B=()=>E2.Mesh(1536,1280),W0=[[4,1284,508,1532],[516,1284,1020,1532],[1028,1284,1532,1532],[1028,1284,1532,1532]],D=[];
  const cren=['wood','cream','stone','stone'];
  const body=(b,W,H,dp,p,c='stone')=>{const u=W0[p];b.q([W,0,0],[W,0,-dp],[W,H,-dp],[W,H,0],u);b.q([0,0,-dp],[0,0,0],[0,H,0],[0,H,-dp],u);b.q([0,H,-.2],[W,H,-.2],[W,H,-dp],[0,H,-dp],'black');b.box(-.06,W+.06,H-.9,H-.55,0,.35,c,1,{under:1});b.box(-.1,W+.1,H-.2,H+.35,-.3,.6,c,1,{under:1});for(let x=.35;x<W;x+=.7)b.box(x-.1,x+.1,H-.6,H-.2,0,.45,c);b.box(0,W,H,H+.9,-dp,-dp+.25,u);for(const x of [0,W-.25])b.box(x,x+.25,H,H+.8,-dp,0,u)};
  const tank=(b,x,y,z,s=1)=>{for(const a of [-1,1])for(const c of [-1,1])b.box(x+a*.9*s-.08,x+a*.9*s+.08,y,y+2.4*s,z+c*.9*s-.08,z+c*.9*s+.08,'iron');b.box(x-1.2*s,x+1.2*s,y+2.4*s,y+2.55*s,z-1.2*s,z+1.2*s,'iron');b.geo(new T.CylinderGeometry(1.35*s,1.45*s,3*s,16),'wood',x,y+4.05*s,z);for(let k=0;k<4;k++)b.geo(new T.CylinderGeometry(1.44*s,1.46*s,.06,16,1,true),'iron',x,y+(2.9+k*.75)*s,z);b.geo(new T.ConeGeometry(1.6*s,1.1*s,16),'slate',x,y+6.1*s,z)};
  const flatf=(b,p,x0,x1,y0,n)=>b.q([x0,y0,0],[x1,y0,0],[x1,y0+n*F4,0],[x0,y0+n*F4,0],[p*512,0,p*512+(x1-x0)*51.2,Math.min(4,n)*128]);
  // iron fire escape: slotted landings, rails, slanted ladders
  const fire=(b,x0,x1,g,fl)=>{for(let f=0;f<fl;f++){const y=g+f*F4+.12,z0=.05,z1=1.15;for(let k=0;k<6;k++)b.box(x0,x1,y,y+.04,z0+k*.19,z0+k*.19+.1,'iron',1,{under:1});for(const x of [x0,x1])b.box(x-.03,x+.03,y,y+1,z1-.05,z1,'iron');for(const h of [.5,1]){b.box(x0,x1,y+h-.03,y+h,z1-.04,z1,'iron');for(const x of [x0,x1])b.box(x-.02,x+.02,y+h-.03,y+h,0,z1,'iron')}for(let x=x0;x<x1;x+=.3)b.q([x-.014,y,z1],[x+.014,y,z1],[x+.014,y+1,z1],[x-.014,y+1,z1],'iron');for(const x of [x0+.1,x1-.1])b.bar([x,y,z1-.1],[x,y-.9,0],.025,'iron');
    if(f<fl-1){const d=f%2,a=d?x1-.4:x0+.4,c=d?x0+.7:x1-.7;for(const z of [.45,.85])b.bar([a,y,z],[c,y+F4,z],.03,'iron');for(let s=1;s<10;s++)b.box(a+(c-a)*s/10-.1,a+(c-a)*s/10+.1,y+F4*s/10,y+F4*s/10+.03,.45,.85,'iron',1,{under:1})}}
   b.box(x0+.3,x0+.34,g-1.6,g+.1,1,1.04,'iron');b.box(x0+.7,x0+.74,g-1.6,g+.1,1,1.04,'iron');for(let s=0;s<5;s++)b.box(x0+.3,x0+.74,g-1.5+s*.32,g-1.47+s*.32,1,1.04,'iron')};
  const uvS=i=>[(i%4)*512,512+(i>>2)*256];
  const front=(b,x0,W,i,g,aw)=>{const [X,Y]=uvS(i),z=-.55;for(const x of [x0,x0+W-.25])b.box(x,x+.25,0,g,-.6,.1,'iron');b.q([x0+.25,.1,z],[x0+W-.25,.1,z],[x0+W-.25,g-.95,z],[x0+.25,g-.95,z],[X+6,Y+68,X+506,Y+255]);b.box(x0,x0+W,g-.98,g-.05,z,.3,{f:[X+6,Y+4,X+506,Y+64],d:'steel',u:'black'},1,{under:1});b.box(x0,x0+W,0,.1,-.6,.05,'concrete');
   if(aw){const y=g-1.05,n=10,w=(W-.5)/n;for(let k=0;k<n;k++){const a=x0+.25+k*w,c=a+w,s=k%2?'cream':aw;b.q([a,y-.75,1.5],[c,y-.75,1.5],[c,y,.3],[a,y,.3],s);b.q([a,y-1,1.5],[c,y-1,1.5],[c,y-.75,1.5],[a,y-.75,1.5],s)}b.q([x0+W-.25,y-.76,1.5],[x0+.25,y-.76,1.5],[x0+.25,y-.02,.3],[x0+W-.25,y-.02,.3],aw,.5)}else for(let k=0;k<3;k++){const x=x0+W*(k+.5)/3;b.bar([x,g-.05,.3],[x,g+.12,.8],.02,'iron');b.box(x-.12,x+.12,g+.02,g+.14,.72,.95,'lamp',1,{under:1})}};
  const walk=(p,fl,i,aw,o={})=>{const b=B(),W=7.5,g=4.1,H=g+fl*F4,dp=11;if(i<0){const X=(p?512:0);b.q([0,0,0],[W,0,0],[W,g,0],[0,g,0],[X,1024,X+512,1280]);for(let s=0;s<5;s++)b.box(.5,2.2,s*.18,(s+1)*.18,0,1.9-s*.34,'stone');for(const x of [.45,2.25]){b.bar([x,.9,1.9],[x,1.9,.1],.03,'iron');for(let s=0;s<5;s++)b.box(x-.02,x+.02,s*.18,1+s*.2,1.75-s*.36,1.79-s*.36,'iron')}b.box(.3,2.4,3.35,3.6,0,.5,'stone',1,{under:1});for(let x=2.7;x<W;x+=.2)b.q([x-.015,0,1.2],[x+.015,0,1.2],[x+.015,1,1.2],[x-.015,1,1.2],'iron');b.box(2.6,W,.95,1,1.18,1.22,'iron');for(let k=0;k<2;k++)b.geo(new T.CylinderGeometry(.27,.24,.75,10),'steel',5.3+k*.75,.38,.6)}else front(b,0,W,i,g,aw);
   flatf(b,p,0,W,g,fl);for(let f=0;f<fl;f++)for(let k=0;k<4;k++){const x=W*(k+.5)/4;if(rr()<.16)b.box(x-.33,x+.33,g+f*F4+.72,g+f*F4+1.2,0,.42,'steel',1,{under:1})}
   body(b,W,H,dp,p,cren[p]);if(!o.nofire)fire(b,p===1?1.7:2,p===1?5.8:5.5,g,fl);if(o.tank)tank(b,W*.6,H,-6);b.box(1,2.8,H,H+2.4,-8,-5,W0[p]);b.geo(new T.CylinderGeometry(.22,.22,1.3,8),'steel',5.5,H+.65,-3);return {g:b.done(),W,H,m,dp}};
  // setback stone tower
  const tower=(W,st,lob,crown)=>{const b=B(),g=6,dp=18;b.q([0,0,0],[W,0,0],[W,g,0],[0,g,0],[1024+lob*256,1024,1024+lob*256+Math.min(3,Math.round(W/7))*256,1280].map((v,i)=>i===2?Math.min(v,2048):v));b.box(W/2-2.4,W/2+2.4,3.7,4.05,0,2.6,'black',1,{under:1});b.box(W/2-2.2,W/2+2.2,3.66,3.7,.2,2.4,'lamp',1,{under:1});for(const x of [W/2-2.2,W/2+2.2])b.bar([x,4,2.5],[x,6,.05],.03,'iron');b.box(-.05,W+.05,g-.3,g+.25,0,.4,'stone',1,{under:1});
   let y=g,x0=0,x1=W,z0=0,z1=-dp;for(const [h,ins] of st){x0+=ins;x1-=ins;z0-=ins;z1+=ins;const w=x1-x0,d=z0-z1;for(let q=0;q<h;q+=8){const hh=Math.min(8,h-q),Y=y+q,sk=a=>{const c=Math.min(8,Math.max(1,Math.round(a/3.6)));return [1536,0,1536+c*64,Math.round(hh/8*4)*64*1]};b.q([x0,Y,z0],[x1,Y,z0],[x1,Y+hh,z0],[x0,Y+hh,z0],sk(w));b.q([x1,Y,z0],[x1,Y,z1],[x1,Y+hh,z1],[x1,Y+hh,z0],sk(d));b.q([x0,Y,z1],[x0,Y,z0],[x0,Y+hh,z0],[x0,Y+hh,z1],sk(d));b.q([x1,Y,z1],[x0,Y,z1],[x0,Y+hh,z1],[x1,Y+hh,z1],sk(w))}y+=h;b.box(x0-.15,x1+.15,y-.4,y+.8,z1-.15,z0+.15,'stone');b.q([x0,y+.81,z0],[x1,y+.81,z0],[x1,y+.81,z1],[x0,y+.81,z1],'black')}
   const cx=(x0+x1)/2,cz=(z0+z1)/2;if(crown===0){b.box(cx-2.4,cx+2.4,y,y+4,cz-2.4,cz+2.4,W0[2]);b.geo(new T.ConeGeometry(3.6,7,4,1).rotateY(Math.PI/4),'green',cx,y+7.5,cz);b.geo(new T.CylinderGeometry(.06,.14,6,6),'steel',cx,y+13.6,cz)}else if(crown===1){tank(b,cx-1.8,y+.8,cz,1.5);b.box(cx+1.2,cx+4,y,y+3.4,cz-2,cz+2,W0[2])}else{b.box(cx-3,cx+3,y,y+3,cz-3,cz+3,W0[2]);b.box(cx-2,cx+2,y+3,y+6,cz-2,cz+2,'stone');for(const a of [-1,1])b.box(cx+a*1.7-.15,cx+a*1.7+.15,y+3,y+6.2,cz+2,cz+2.12,'lamp')}
   return {g:b.done(),W,H:y,m,dp}};
  D.push(walk(0,4,0,'green'),walk(1,4,1,0,{tank:1}),walk(0,3,2,'red'),walk(0,4,3,0),walk(1,3,4,'amber'==='x'?0:'black'),walk(1,4,5,0),walk(0,4,6,'red',{tank:1}),walk(2,4,7,'green',{nofire:1}),walk(0,4,-1,0),walk(1,4,-1,0),
   tower(14,[[24,0],[20,1.6],[14,1.6]],0,0),tower(18,[[30,0],[26,2.2],[18,2]],0,2),tower(12,[[40,0],[10,1.2]],1,1),tower(15,[[18,0],[34,1.4],[12,1.8]],1,1));
  const NT=10;
  // far, plain blocks for the skyline behind
  const far=()=>{const b=B();let y=0,i=0;for(const h of [26,18]){for(let q=0;q<h;q+=8.8){const hh=Math.min(8.8,h-q),z=i,u=[1536,0,1984,256];b.q([z,y+q,-z],[14-z,y+q,-z],[14-z,y+q+hh,-z],[z,y+q+hh,-z],u);b.q([14-z,y+q,-z],[14-z,y+q,-14+z],[14-z,y+q+hh,-14+z],[14-z,y+q+hh,-z],u);b.q([z,y+q,-14+z],[z,y+q,-z],[z,y+q+hh,-z],[z,y+q+hh,-14+z],u)}y+=h;b.q([i,y,-i],[14-i,y,-i],[14-i,y,-14+i],[i,y,-14+i],'black');i=2}return b.done()};
  // traffic light on an arm over the road, with street name signs; faces the driver (-z)
  const light=()=>{const b=B();b.geo(cyl(.1,.15,6.6,10),'green',0,3.3,0);b.geo(cyl(.26,.3,.6,10),'green',0,.3,0);b.bar([0,6.1,0],[-6.6,6.7,0],.07,'green');b.bar([0,5.1,0],[-2.6,6.3,0],.03,'green');for(const [x,y] of [[-3.1,5.25],[-6.2,5.55]]){b.box(x-.2,x+.2,y,y+1.15,-.2,.16,'amber');for(let k=0;k<3;k++){b.geo(new T.CylinderGeometry(.13,.13,.04,12).rotateX(Math.PI/2),'black',x,y+.2+k*.37,-.22);b.box(x-.15,x+.15,y+.34+k*.37,y+.36+k*.37,-.4,-.2,'black',1,{under:1})}}b.box(-1.9,-.2,4.2,4.5,-.03,.03,{b:[0,1792,512,1856],f:[0,1792,512,1856],d:'green'});b.box(-.03,.03,3.7,4,-1.7,-.1,{l:[0,1856,512,1920],r:[0,1856,512,1920],d:'green'});return b.done()};
  const lamp=()=>{const b=B();b.geo(cyl(.08,.14,8,8),'steel',0,4,0);b.bar([0,7.8,0],[-2.2,8.5,0],.05,'steel');b.box(-3,-2,8.42,8.55,-.16,.16,'steel');b.box(-2.95,-2.05,8.38,8.42,-.13,.13,'lamp',1,{under:1});return b.done()};
  const bits=()=>{const b=B();b.geo(cyl(.16,.19,.6,10),'red',0,.3,0);b.geo(new T.SphereGeometry(.17,10,6),'red',0,.62,0);b.box(-.3,.3,.35,.5,-.08,.08,'red');b.box(.4,1.1,0,1.05,2,2.6,'red');b.box(.45,1.05,.6,.95,1.98,2,'glass');b.box(.35,1.05,0,1.1,3,3.6,'steel');b.geo(cyl(.28,.24,.85,10),'iron',.5,.42,5);return b.done()};
  const bill=v=>{const b=B();b.box(-5,5,2,7,-.35,0,{b:[v*512,1536,v*512+512,1792],d:'black'});b.box(-5.2,5.2,1.7,2,-.9,.2,'iron');for(const x of [-4,0,4]){b.box(x-.12,x+.12,0,2,-.2,.04,'iron');b.bar([x,.1,3],[x,6,0],.08,'iron');b.bar([x,2,-.8],[x,2.6,-1.5],.03,'iron');b.box(x-.3,x+.3,2.55,2.7,-1.65,-1.4,'lamp')}return b.done()};
  const sign=v=>{const b=B();b.geo(cyl(.14,.18,7.4,8),'steel',0,3.7,0);b.bar([0,7,0],[-7,7,0],.09,'steel');b.box(-7.2,-2.4,5.4,7.8,-.16,-.1,{b:[512+v*512,1792,1024+v*512,2048],d:'steel'});return b.done()};
  // one 30 m bay of the truss bridge, made for both sides
  const truss=()=>{const b=B(),c='green';for(const s of [-1,1]){const x=s*11.6,bx=(y0,y1,z0,z1,w=.3)=>b.box(x-w,x+w,y0,y1,z0,z1,c,1,{under:1});bx(-.9,.2,0,30,.35);bx(9,9.7,0,30,.35);for(const z of [0,10,20])bx(.2,9,z-.22,z+.22,.26);for(let k=0;k<3;k++){const a=k*10,d=k%2;b.bar([x,d?9:.2,a],[x,d?.2:9,a+10],.17,c);b.bar([x,d?.2:9,a+3],[x,d?4:5.2,a+5],.07,c);for(const y of [.2,9])b.box(x-.38,x+.38,y-.5,y+.9,a-.8,a+.8,c)}for(let k=0;k<15;k++)b.box(s*9.6-.03,s*9.6+.03,.1,1.2,k*2-.03,k*2+.03,'steel');for(const y of [.55,1.15])b.box(s*9.6-.04,s*9.6+.04,y,y+.09,0,30,'steel')}
   for(const z of [0,15]){b.box(-11.6,11.6,9.1,9.6,z-.2,z+.2,c,1,{under:1});b.box(-11.6,11.6,8.1,8.25,z-.1,z+.1,c,1,{under:1});for(let k=0;k<8;k++)b.bar([-11.6+k*2.9,k%2?8.2:9.2,z],[-8.7+k*2.9,k%2?9.2:8.2,z],.05,c);for(const s of [-1,1])b.bar([s*11.6,6.4,z],[s*9.2,8.2,z],.08,c)}b.bar([-11.6,9.5,0],[11.6,9.5,15],.08,c);b.bar([11.6,9.5,15],[-11.6,9.5,30],.08,c);for(const s of [-1,1]){b.bar([s*8.9,9,0],[s*8.9,8.4,0],.03,'iron');b.box(s*7-.5,s*7+.5,8,8.1,-.2,.2,'lamp',1,{under:1})}b.box(-12,12,-1.6,-.05,0,30,'steel',.6,{under:1});return b.done()};
  const pier=()=>{const b=B();b.box(-14,14,-16,-1.6,-3,3,W0[2]);b.box(-15,15,-16,-12,-4,4,W0[2]);for(const s of [-1,1]){b.box(s*13.5-1.6,s*13.5+1.6,-2,15,-2.4,2.4,W0[2]);b.box(s*13.5-1.9,s*13.5+1.9,15,15.8,-2.7,2.7,'stone');b.geo(new T.SphereGeometry(.5,10,8),'lamp',s*13.5,16.4,0)}return b.done()};
  return {m,D,NT,far:far(),light:light(),lamp:lamp(),bits:bits(),bill:[0,1,2,3].map(bill),sign:[0,1].map(sign),truss:truss(),pier:pier(),car:E2.farCar?.()}};
 return {build(){K??=build();const g=new T.Group(),ci=cnt++%3,br=ci===2,G=E2.ground();E2.seed(4100+ci*77);const {m,D,NT}=K,X=14.4,A=br?[]:[150,450],B0=90,B1=510;
   const seg=br?[[0,B0],[B1,CH]]:[[0,142],[158,442],[458,CH]],fl=[],dk=[],kb=[];for(const [a,b] of seg)for(const s of [1,-1]){fl.push(s>0?[9.3,15,a,b,.14]:[-15,-9.3,a,b,.14]);dk.push(s>0?[15,170,a,b,.02]:[-170,-15,a,b,.02]);kb.push([s*9.25,a,b,s])}
   E2.flat(g,fl,G.pave,3);E2.flat(g,dk,G.dark,8,60);E2.kerbs(g,kb);if(!br)E2.flat(g,A.flatMap(z=>[[9.1,170,z-8.2,z+8.2,.015],[-170,-9.1,z-8.2,z+8.2,.015]]),G.tar,6);
   const by=D.map(()=>[]),tone=()=>new T.Color().setHSL(.07,.12*rr(),.84+rr()*.16),bills=[[],[],[],[]],fa=[];
   for(const [a,b] of seg)for(const s of [1,-1]){let z=a,last=-1;while(b-z>7.4){let k=rr()<(ci===1?.34:.16)?NT+Math.floor(rr()*4):Math.floor(rr()*NT);if(k===last)k=k>=NT?NT+(k-NT+1)%4:(k+1)%NT;if(D[k].W>b-z)k=Math.floor(rr()*8);last=k;const W=D[k].W;by[k].push(s>0?{x:X,z,r:-Math.PI/2,c:tone()}:{x:-X,z:z+W,r:Math.PI/2,c:tone()});if(k<8&&rr()<.13)bills[Math.floor(rr()*4)].push({x:s*(X+5.4),y:D[k].H,z:z+W/2,r:s*-.35});z+=W}
     for(let q=a+4;q<b-14;q+=19+rr()*8)fa.push({x:s*(34+rr()*10),z:s>0?q:q+14,r:s*-Math.PI/2,s:1,sx:1,sy:.7+rr()*1.3,sz:1,c:tone()});}
   by.forEach((l,i)=>l.length&&E2.cells(g,D[i].g,m,l,[D[i].W-.4,D[i].H*2,D[i].dp*.9]));
   // cross streets: rows of buildings on both sides so the canyon goes on
   for(const zc of A)for(const s of [1,-1])for(let k=0;k<5;k++)for(const d of [1,-1])fa.push({x:s*(34+k*15)+(d>0?14:0),z:zc+d*8.8,r:d>0?Math.PI:0,s:1,sx:1,sy:.45+rr()*.9,sz:1,c:tone()});
   g.add(inst(K.far,m,fa,0));K.bill.forEach((q,i)=>bills[i].length&&g.add(inst(q,m,bills[i],0)));
   const la=[],bi=[],yl=[],wh=[],pl=[],li=[],tr=[],in_=z=>seg.some(([a,b])=>z>a+3&&z<b-3);
   for(const x of [-.12,.12])yl.push([x*1-.055,x+.055,0,CH,.021]);E2.flat(g,yl,G.yel,4,50);
   for(const zc of A){for(let i=0;i<13;i++)for(const d of [-1,1])wh.push([-8.5+i*1.33,-8.5+i*1.33+.6,zc+d*10.4-1.5,zc+d*10.4+1.5,.022]);wh.push([-8.6,-.3,zc-13.2,zc-12.8,.022]);li.push({x:-9.9,z:zc+9.6,r:Math.PI,y:.14},{x:9.9,z:zc+9.6,y:.14});pl.push([0,zc,18,18,'#7f8a78'])}if(wh.length)E2.flat(g,wh,G.white);
   for(let z=20;z<CH;z+=30)for(const s of [1,-1]){const q=z+(s>0?0:15);if(!in_(q))continue;la.push({x:s*9.8,z:q,y:.14,r:s>0?0:Math.PI});pl.push([s*6,q,15,17,'#ffd6a0']);if(rr()<.6)bi.push({x:s*10.3,z:q+7,y:.14,r:s>0?0:Math.PI});tr.push({x:s*10.9,z:q+13,y:.1,r:rr()*6,s:.62+rr()*.15,sy:.85,c:new T.Color().setHSL(.18,.15,.75+rr()*.2)})}
   for(const [a,b] of seg)for(let z=a+9;z<b;z+=18)for(const s of [1,-1])pl.push([s*11,z,8,17,pick(['#ffc880','#ffe2b8','#ff8ab8','#9ad0ff','#ffb060'])]);
   E2.cells(g,K.lamp,m,la);g.add(inst(K.bits,m,bi,0));if(li.length)g.add(inst(K.light,m,li,0),inst(K.lens??=(()=>{const a=[-3.1,-6.2].flatMap((x,i)=>[0,1,2].map(k=>new T.CircleGeometry(.125,14).rotateY(Math.PI).translate(x,[5.45,5.75][i]+k*.37,-.25))),q=new T.BufferGeometry(),P=a.flatMap(t=>[...t.toNonIndexed().attributes.position.array]);q.setAttribute('position',new T.Float32BufferAttribute(P,3));q.setAttribute('lk',new T.Float32BufferAttribute(a.flatMap((t,j)=>Array(t.index.count).fill(j%3)),1));return q})(),K.lensM??=(()=>{const lm=bendy(new T.MeshBasicMaterial({color:0xffffff})),o=lm.onBeforeCompile;lm.onBeforeCompile=(q,r)=>{o?.call(lm,q,r);q.vertexShader='attribute float lk;varying float vLk,vLd;\n'+q.vertexShader.replace('#include <fog_vertex>','#include <fog_vertex>\nvLk=lk;vLd=-mvPosition.z;');q.fragmentShader='varying float vLk,vLd;\n'+q.fragmentShader.replace('#include <color_fragment>','#include <color_fragment>\nfloat ls=vLd>170.?2.:vLd>115.?1.:0.;vec3 lc=vLk>1.5?vec3(2.4,.12,.08):vLk>.5?vec3(2.2,1.05,.05):vec3(.1,2.2,.75);diffuseColor.rgb=abs(vLk-ls)<.5?lc:lc*.04;')};lm.customProgramCacheKey=()=>'mcTraffic';return lm})(),li,0));const tq=tr.filter(t=>in_(t.z));if(tq.length)g.add(inst(veg.oak[0],mK,tq,0),inst(veg.oak[1],veg.mL,tq,0));g.add(inst(K.sign[br?0:1],m,[{x:10.6,z:br?40:300,y:.1}],0));
   const chim=A.flatMap(z=>[[-3.4,.1,z+3],[6.2,.1,z-60]]);
   if(br){// the bridge: 14 steel bays between stone piers over dark water, with a skyline on both banks
    E2.cells(g,K.truss,m,Array.from({length:14},(_,i)=>({x:0,z:B0+i*30})));g.add(inst(K.pier,m,[{x:0,z:B0},{x:0,z:B0+140},{x:0,z:B0+280},{x:0,z:B1}],0));const w=new T.Mesh(new T.PlaneGeometry(900,B1-B0),G.wa);w.rotation.x=-Math.PI/2;w.position.set(0,-14,(B0+B1)/2);w.frustumCulled=false;g.add(w);
    const sk=[];for(const s of [1,-1])for(let k=0;k<16;k++)sk.push({x:s*(215+rr()*60),z:B0+k*27,y:-13,r:s*-Math.PI/2,s:1,sx:1.4,sy:1+rr()*2.2,sz:1.4,c:tone()});for(const s of [1,-1])for(const z of [B0,B1])for(let k=0;k<9;k++)sk.push({x:s*(50+k*18),z:z===B0?B0-2:B1+16,y:-14,r:0,s:1,sx:1,sy:.8+rr()*1.4,sz:1,c:tone()});g.add(inst(K.far,m,sk,0));for(let z=B0;z<B1;z+=15)for(const s of [1,-1])pl.push([s*7,z,10,13,'#ffdfae'])}
   E2.pools(g,pl);g.userData.chim=chim;const pe=[];for(const [a,b] of seg)for(const s of [1,-1])for(let z=a+3;z<b-16;z+=3.2+rr()*7)pe.push({x:s*(11.7+rr()*2.3),y:.14,z,s:.95+rr()*.1,b:rr()<.5,rg:6+rr()*7,st:rr()<.12});E1.crowd(g,pe,'b',[0,1,2,3,4,5]);return E2.seal(g)}}})();
TH3.dubai={top:'#3f78ae',hor:'#e6d3b4',gr:'#b59b74',sunC:'#ffe2b4',sun:[.5,.5,-.55],si:3.5,hi:1.35,hemi:['#d8e2ea','#b09670'],fog:'#dccbb0',f:[110,880],exp:.9,hill:'#cdb592',ground:[1.32,1.06,.76],stars:0,cl:.35,e2:'sand',nohill:1,norail:0,left:false,mix:{'green-sedan-car':2,'beige-hatchback-car':1,'black-suv':4,'white-electric-car':4,'indian-decorated-truck':.4,'indian-state-transport-bus':.5,'auto-rickshaw':0}};BUILD.dubai=()=>E2.dubai.build();TH3.london={top:'#6f8397',hor:'#c3cad0',gr:'#6b6e6a',sunC:'#f3ece0',sun:[-.5,.6,-.45],si:1.9,hi:1.75,hemi:['#d2dbe4','#6d6c66'],fog:'#b4bcc3',f:[90,640],exp:.95,hill:'#8d99a2',ground:[.42,.44,.46],stars:0,cl:1.6,e2:'own',nohill:1,norail:1,left:true,mix:{'green-sedan-car':3,'beige-hatchback-car':4,'black-suv':2,'white-electric-car':2,'indian-decorated-truck':0,'indian-state-transport-bus':1,'auto-rickshaw':0}};BUILD.london=()=>E2.london.build();TH3.newyork={top:'#3a6ea6',hor:'#cfd6da',gr:'#63666a',sunC:'#ffe9cd',sun:[.45,.7,-.45],si:3.1,hi:1.7,hemi:['#d2deea','#74706a'],fog:'#bcc5cb',f:[130,800],exp:.92,hill:'#8d99a2',ground:[.42,.44,.46],stars:0,cl:.7,e2:'own',nohill:1,norail:1,ymid:1,left:false,mix:{'green-sedan-car':3,'beige-hatchback-car':1,'black-suv':4,'white-electric-car':3,'indian-decorated-truck':0,'indian-state-transport-bus':1,'auto-rickshaw':0}};BUILD.newyork=()=>E2.newyork.build();
/* ---------- three more countries: Egypt, Japan and the south of France. Built here; shop names are invented. ---------- */
const E3=(()=>{let R0=11;const r=()=>{R0=(R0*16807)%2147483647;return R0/2147483647},ri=(a,b)=>a+(b-a)*r(),pk=l=>l[Math.floor(r()*l.length)];
 const paint=(w,h,f,o={})=>{const c=cv(w,h,f),t=new T.CanvasTexture(c);t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;if(o.rep)t.wrapS=t.wrapT=T.RepeatWrapping;return t};
 // photographs of real walls, roofs and rock (Poly Haven, CC0)
 const IM={},WAIT=[];let left_=0,ph0=0;const phInit=()=>{if(ph0||!window.PHT)return;ph0=1;for(const k in window.PHT){left_++;const im=IM[k]=new Image();im.onload=()=>{if(--left_===0)WAIT.splice(0).forEach(f=>f())};im.src=PHT[k]}};
 const loaded=f=>left_?WAIT.push(f):f();
 const photo=(k,rx=1,ry=rx)=>{phInit();const t=new T.Texture(IM[k]);t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.set(rx,ry);t.anisotropy=8;loaded(()=>{t.needsUpdate=true});return t};
 const speck=(g,w,h,n,a=.10)=>{for(let i=0;i<n;i++){g.fillStyle=r()<.5?`rgba(30,20,10,${a})`:`rgba(255,245,225,${a})`;g.fillRect(r()*w,r()*h,1+r()*3,1+r()*3)}};
 const courses=(base,joint,rows,cols,var_=.12)=>paint(512,512,(g,w,h)=>{g.fillStyle=base;g.fillRect(0,0,w,h);const rh=h/rows;for(let y=0;y<rows;y++){let x=-r()*w/cols;while(x<w){const bw=w/cols*(.7+r()*.6);g.fillStyle=r()<.5?`rgba(60,35,10,${r()*var_})`:`rgba(255,240,205,${r()*var_})`;g.fillRect(x,y*rh,bw,rh);g.fillStyle=joint;g.fillRect(x,y*rh,2,rh);x+=bw}g.fillStyle=joint;g.fillRect(0,y*rh,w,2);g.fillStyle='rgba(255,245,215,.18)';g.fillRect(0,y*rh+2,w,2)}speck(g,w,h,5000)},{rep:1});
 const tiles=(a,b)=>paint(256,256,(g,w,h)=>{g.fillStyle=a;g.fillRect(0,0,w,h);for(let x=0;x<w;x+=16){const q=g.createLinearGradient(x,0,x+16,0);q.addColorStop(0,'rgba(0,0,0,.42)');q.addColorStop(.45,'rgba(255,255,255,.14)');q.addColorStop(1,'rgba(0,0,0,.35)');g.fillStyle=q;g.fillRect(x,0,16,h)}for(let y=0;y<h;y+=22){g.fillStyle=b;g.fillRect(0,y,w,3)}speck(g,w,h,1400,.14)},{rep:1});
 // one painted house front: two floors, windows with frames and shutters, a door, and a shop board
 const front=(o)=>{const sd=R0;let cx=null;const t=paint(1024,768,g=>{cx=g;face(g,o)});loaded(()=>{const k=R0;R0=sd;face(cx,o);R0=k;t.needsUpdate=true});return t};
 const face=(g,o)=>{const w=512,h=384;g.save();g.setTransform(2,0,0,2,0,0);g.fillStyle=o.wall;g.fillRect(0,0,w,h);
  if(o.ph&&IM[o.ph[0]]?.naturalWidth){const S=o.ph[1];for(let y=h-S;y>-S;y-=S)for(let x=0;x<w;x+=S)g.drawImage(IM[o.ph[0]],x,y,S+.5,S+.5);g.globalCompositeOperation='multiply';g.fillStyle=o.ph[2];g.fillRect(0,0,w,h);g.globalCompositeOperation='source-over'}
  // rain streaks and shade under the eaves
  for(let i=0;i<26;i++){const x=r()*w,l=40+r()*150,q=g.createLinearGradient(0,0,0,l);q.addColorStop(0,`rgba(40,30,20,${.05+r()*.13})`);q.addColorStop(1,'rgba(40,30,20,0)');g.fillStyle=q;g.fillRect(x,0,3+r()*12,l)}{const q=g.createLinearGradient(0,0,0,46);q.addColorStop(0,'rgba(0,0,0,.42)');q.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=q;g.fillRect(0,0,w,46)}
  const dirt=g.createLinearGradient(0,h-60,0,h);dirt.addColorStop(0,'rgba(90,65,40,0)');dirt.addColorStop(1,'rgba(90,65,40,.38)');g.fillStyle=dirt;g.fillRect(0,h-60,w,60);
  if(o.timber){g.fillStyle=o.timber;for(const x of [0,w/3,w*2/3,w-12])g.fillRect(x,0,12,h);for(const y of [0,170,h-14])g.fillRect(0,y,w,12)}
  const win=(x,y,ww,wh)=>{g.fillStyle='rgba(0,0,0,.3)';g.fillRect(x-6,y+wh,ww+12,9);g.fillStyle=o.frame;g.fillRect(x-7,y-7,ww+14,wh+14);const q=g.createLinearGradient(x,y,x+ww,y+wh);q.addColorStop(0,'#5d7684');q.addColorStop(.5,'#1d2a31');q.addColorStop(1,'#33454f');g.fillStyle=q;g.fillRect(x,y,ww,wh);{const v=g.createLinearGradient(0,y,0,y+wh*.35);v.addColorStop(0,'rgba(0,0,0,.6)');v.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=v;g.fillRect(x,y,ww,wh*.35);g.fillStyle='rgba(225,215,195,.32)';g.fillRect(x+3,y+4,ww*.2,wh-6);g.fillRect(x+ww*.8-3,y+4,ww*.2,wh-6);g.strokeStyle='rgba(200,225,240,.25)';g.lineWidth=5;g.beginPath();g.moveTo(x+ww*.35,y+wh);g.lineTo(x+ww*.75,y);g.stroke()}
   g.fillStyle=o.frame;if(o.lattice){for(let i=1;i<4;i++)g.fillRect(x+i*ww/4-2,y,3,wh);for(let i=1;i<3;i++)g.fillRect(x,y+i*wh/3-2,ww,3)}else{g.fillRect(x+ww/2-2,y,4,wh);g.fillRect(x,y+wh*.4,ww,4)}
   if(o.shutter){g.fillStyle=o.shutter;for(const sx of [x-34,x+ww+9]){g.fillRect(sx,y-5,25,wh+10);g.fillStyle='rgba(0,0,0,.28)';for(let k=y;k<y+wh;k+=9)g.fillRect(sx+3,k,19,3);g.fillStyle=o.shutter}}
   if(o.arch){g.fillStyle=o.frame;g.beginPath();g.arc(x+ww/2,y,ww/2+7,Math.PI,0);g.fill();g.fillStyle='#24333b';g.beginPath();g.arc(x+ww/2,y,ww/2,Math.PI,0);g.fill()}};
  for(const x of [52,224,396])win(x,58,64,86);
  if(o.sign){g.fillStyle=o.sign[2];g.fillRect(16,178,w-32,52);g.fillStyle=o.sign[3];g.textAlign='center';g.textBaseline='middle';g.font=`800 30px Saira,"Noto Sans Arabic","Noto Sans JP",sans-serif`;g.fillText(o.sign[0],w/2,196,w-60);g.font='600 15px Saira,sans-serif';g.fillText(o.sign[1],w/2,219,w-60);
   for(let x=16;x<w-16;x+=34){g.fillStyle=(x/34|0)%2?o.sign[2]:'#eee6d6';g.beginPath();g.moveTo(x,232);g.lineTo(x+34,232);g.lineTo(x+40,258);g.lineTo(x-6,258);g.fill()}}
  g.fillStyle=o.frame;g.fillRect(214,266,84,118);g.fillStyle=o.door;g.fillRect(221,273,70,111);g.fillStyle='rgba(0,0,0,.3)';g.fillRect(254,273,4,111);g.fillStyle='#d8c58a';g.fillRect(246,328,5,12);g.fillRect(262,328,5,12);win(58,282,86,66);win(372,282,86,66);g.restore()};
 // a hip roof of unit size: eaves 1 x 1 at y 0, ridge at y 1
 const hip=(()=>{const a=[-.56,0,-.56],b=[.56,0,-.56],c=[.56,0,.56],d=[-.56,0,.56],e=[0,1,-.22],f=[0,1,.22],P=[],U=[];const tri=(p,q,s,uv)=>{P.push(...p,...q,...s);U.push(...uv)};
  tri(d,c,f,[0,0,3,0,1.5,2]);tri(b,a,e,[0,0,3,0,1.5,2]);tri(c,b,e,[0,0,3,0,2.2,2]);tri(c,e,f,[0,0,2.2,2,.8,2]);tri(a,d,f,[0,0,3,0,2.2,2]);tri(a,f,e,[0,0,2.2,2,.8,2]);
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.computeVertexNormals();return g})();
 const unit=(()=>{const g=new T.BoxGeometry(1,1,1);g.translate(0,.5,0);return g})();
 // a sloping cloth awning: wall side high, street side low, with a hanging front edge
 const awnG=(()=>{const g=new T.BufferGeometry(),P=[],U=[];const q=(a,b,c,d,u)=>{P.push(...a,...b,...c,...a,...c,...d);U.push(u[0],u[1],u[2],u[1],u[2],u[3],u[0],u[1],u[2],u[3],u[0],u[3])};
  q([.5,1,-.5],[.5,1,.5],[-.5,.3,.5],[-.5,.3,-.5],[0,1,1,.25]);q([-.5,.3,-.5],[-.5,.3,.5],[-.5,0,.5],[-.5,0,-.5],[0,.25,1,0]);g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.computeVertexNormals();return g})();
 // real leaf-card trees (vinish.dev, CC BY): oak for shade trees and cherry, a flowering shrub
 const TI={},tiInit=()=>{for(const a in window.TR2||{})for(const b in TR2[a]){const im=new Image();im.src=TR2[a][b].tex;TI[a+b]=im}};
 let TR=null;const trees2=()=>{if(TR)return TR;tiInit();const D=window.TR2,gz=d=>{const g=bkGeo(d);g.scale(d.q,d.q,d.q);return g},tx=d=>{const im=Object.entries(TI).find(e=>TR2.oak[e[0].slice(3)]===d&&e[0].startsWith('oak')||TR2.shrub[e[0].slice(5)]===d&&e[0].startsWith('shrub'))[1],t=new T.Texture(im);if(im.complete)t.needsUpdate=true;else im.addEventListener('load',()=>{t.needsUpdate=true});t.flipY=false;t.colorSpace=T.SRGBColorSpace;t.wrapS=t.wrapT=T.RepeatWrapping;t.repeat.setScalar(d.k);t.anisotropy=4;return t},
   round=g=>{g.computeBoundingSphere();const c=g.boundingSphere.center,p=g.attributes.position,n=new Float32Array(p.count*3),v=new T.Vector3();for(let i=0;i<p.count;i++){v.fromBufferAttribute(p,i).sub(c);v.y=v.y*1.1+c.y*.35;v.normalize();n.set([v.x,v.y,v.z],i*3)}g.setAttribute('normal',new T.BufferAttribute(n,3));return g},
   lf0=(d,o={})=>mat({map:tx(d),alphaTest:.45,side:T.DoubleSide,roughness:.9,...o});
  let lf=lf0;const pink=lf(D.oak.leaf,{emissive:0x2a1018}),dk=lf(D.oak.leaf);for(const [m,c] of [[pink,'vec3(1.,.74,.83)*(.35+l*2.2)'],[dk,'vec3(.2,.34,.14)*(.25+l*1.8)']]){const f=m.onBeforeCompile;m.onBeforeCompile=(q,R)=>{f&&f(q,R);q.fragmentShader=q.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\n{float l=dot(diffuseColor.rgb,vec3(.3,.59,.11));diffuseColor.rgb='+c+';}')};m.customProgramCacheKey=()=>'tr2'+c}
  const lf2=lf;lf=(d,o)=>windy(lf2(d,o),1);windy(pink,1);windy(dk,1);return TR={oak:[gz(D.oak.wood),round(gz(D.oak.leaf))],bark:windy(mat({map:tx(D.oak.wood),roughness:1}),0),leaf:lf(D.oak.leaf),pink,dk,shrub:[round(gz(D.shrub.leaf)),round(gz(D.shrub.flower))],sl:lf(D.shrub.leaf),sf:lf(D.shrub.flower)}};
 const plant=(g,l,m)=>{const t=trees2();g.add(inst(t.oak[0],t.bark,l.map(({c,...a})=>a)),inst(t.oak[1],t[m],l))};
 const shrubs=(g,l)=>{const t=trees2();g.add(inst(t.shrub[0],t.sl,l,0),inst(t.shrub[1],t.sf,l,0))};
 const plain=(c,ro=.9)=>mat({color:c,roughness:ro});
 let K=null;const kit=()=>{if(K)return K;const M=(map,ro=.92)=>mat({map,roughness:ro,side:T.DoubleSide});
  const F=list=>list.map(o=>M(front(o)));
  const eg={ph:['sand_blocks',170,'#f3e2c4'],wall:'#cfae7c',frame:'#6d4c2c',door:'#3f5a62',arch:1},jp={ph:['plaster',200,'#fff8ea'],wall:'#e9e4d8',frame:'#3b2c21',door:'#4a3424',timber:'#3b2c21',lattice:1},fr={ph:['stonewall',150,'#fff0d8'],wall:'#cbb591',frame:'#e8e0cf',door:'#5a4632',shutter:'#6c8aa0'};
  K={cairo:{fr:F([{...eg,sign:['مقهى النخيل','PALM CAFE','#1f5f66','#f5e6c0']},{...eg,ph:['plaster',200,'#e2b98a'],wall:'#c59a68',shutter:'#3f7a68'},{...eg,wall:'#d8bf94',sign:['بقالة الواحة','OASIS GROCERY','#8a3a22','#ffe9b0']},{...eg,ph:['brick',120,'#ffd9ae'],wall:'#b98f62'}]),roof:null,side:[M(photo('sand_blocks',2,1.6)),M(photo('plaster',2,1.5))].map((m,i)=>(i&&m.color.set('#dfbb8c'),m))},
     kyoto:{fr:F([{...jp,sign:['さくら茶屋','SAKURA TEA HOUSE','#7a2430','#fbe9d0']},jp,{...jp,wall:'#c9b79a',sign:['山の麺','MOUNTAIN NOODLES','#1d2f4f','#f3efe2']},{...jp,wall:'#d8d2c4'}]),roof:(()=>{const m=M(photo('slate',1.4,1.4),.6);m.color.set('#8d96a2');return m})(),side:[M(photo('plaster',2,1.5)),M(photo('plaster',2,1.5))].map((m,i)=>(i&&m.color.set('#b9a283'),m))},
     provence:{fr:F([{...fr,sign:['BOULANGERIE DU MAS','PAIN AU LEVAIN','#2f4a5e','#f2e6c8']},fr,{...fr,ph:['plaster',200,'#f0cf9c'],wall:'#d9b98a',shutter:'#7d8f5a'},{...fr,wall:'#c9a27c',shutter:'#8a4a3a',sign:['CAVE LES OLIVIERS','VIN ET HUILE','#5a2030','#f0e0c0']}]),roof:M(photo('roof',1.3,1.3)),side:[M(photo('stonewall',2.6,1.9)),M(photo('stonewall',2.6,1.9))]},
     stone:mat({map:photo('sand_blocks',1,3),roughness:1,flatShading:true}),red:plain('#b5301f',.55),dark:plain('#2b2420',.8),trunk:plain('#5a4334',1),jroof:(()=>{const m=M(photo('slate',1.4,1.4),.55);m.color.set('#7a838e');return m})(),rock:mat({map:photo('rock',1),roughness:.95,flatShading:true,side:T.DoubleSide}),wood:plain('#8a2a1e',.6),
     cyp:mat({color:0x26401f,roughness:1}),sak:mat({map:paint(256,256,(g,w,h)=>{for(let i=0;i<950;i++){const a=r()*6.283,d=Math.sqrt(r())*118,x=128+Math.cos(a)*d,y=128+Math.sin(a)*d*.9;g.fillStyle=pk(['#f7c8d8','#f0a9c2','#fbdfe8','#e98fb0','#fff0f4']);for(let p=0;p<5;p++){const b=p*1.2566+i;g.beginPath();g.ellipse(x+Math.cos(b)*3.2,y+Math.sin(b)*3.2,3.4,2.1,b,0,7);g.fill()}}}),alphaTest:.45,side:T.DoubleSide,roughness:1,emissive:0x180a10}),
     lav:mat({map:paint(128,128,(g,w,h)=>{for(let i=0;i<90;i++){const x=10+r()*108,top=8+r()*55,l=r()*24-12;g.strokeStyle=pk(['#5f7a45','#718a52','#4f6a3a']);g.lineWidth=2;g.beginPath();g.moveTo(64+l,h);g.lineTo(x,top+30);g.stroke();g.fillStyle=pk(['#7a5cc0','#8e70d0','#634aa8','#a68ae0']);for(let j=0;j<9;j++){g.beginPath();g.ellipse(x+r()*6-3,top+j*4,3.2,2.6,0,0,7);g.fill()}}}),alphaTest:.5,side:T.DoubleSide,roughness:1,emissive:0x140c22}),
     soil:plain('#8d6a48',1)};
  return K};
 // cards crossed three ways, for blossom clumps and lavender bushes
 const cross=(()=>{const P=[],U=[],N=[];for(let k=0;k<3;k++){const a=k*Math.PI/3,x=Math.cos(a)*.5,z=Math.sin(a)*.5;for(const [u,v] of [[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){P.push((u-.5)*2*x,v-.5,(u-.5)*2*z);U.push(u,v);N.push(0,1,0)}}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));return g})();
 let CYG=null;const cypG=()=>{if(CYG)return CYG;const P=[],U=[],N=[];for(let i=0;i<230;i++){const t=(i+r())/230,y=t*2,rad=.95*Math.pow(Math.sin(Math.PI*Math.min(1,t*.86+.14)),.7)*(1-t*.35),a=i*2.4+r(),q=rad*(.72+r()*.28),cx=Math.cos(a)*q,cz=Math.sin(a)*q,w=.34+r()*.22,h=.2+r()*.09,ta=a+Math.PI/2+(r()-.5)*.9,tx=Math.cos(ta)*w,tz=Math.sin(ta)*w,lx=Math.cos(a)*.1,lz=Math.sin(a)*.1;
   for(const [u,v] of [[-1,-1],[1,-1],[1,1],[-1,-1],[1,1],[-1,1]]){P.push(cx+u*tx-(v>0?lx:-lx),y+v*h,cz+u*tz-(v>0?lz:-lz));U.push(u*.5+.5,v*.5+.5);N.push(Math.cos(a)*.9,.45,Math.sin(a)*.9)}}
  const g=CYG=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U.map(x=>x/window.TR2.oak.leaf.k),2));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));return g};
 const houses=(g,k,list)=>{const S=kit()[k],by=S.fr.map(()=>[]),roofs=[],trim=[];for(const h of list){const i=Math.floor(r()*S.fr.length);by[i].push(h);
   if(S.roof)roofs.push({x:h.x,z:h.z,y:h.sy,sx:h.sx*1.04,sz:h.sz*1.04,sy:1.5+r()*.7});else{const s=Math.sign(h.x);trim.push({x:h.x,z:h.z,y:h.sy,sx:h.sx+.3,sz:h.sz+.3,sy:.22});if(r()<.6)trim.push({x:h.x+s*.8,z:h.z+ri(-1.5,1.5),y:h.sy,sx:h.sx*.5,sz:h.sz*.4,sy:1.6+r()*1.2})}}
  // the painted front faces the road; the other walls are plain
  by.forEach((l,i)=>{if(!l.length)return;const a=S.side[i%2];for(const s of [1,-1]){const q=l.filter(h=>Math.sign(h.x)===s);if(!q.length)continue;g.add(inst(unit,s>0?[a,S.fr[i],a,a,a,a]:[S.fr[i],a,a,a,a,a],q))}});
  const sill=[],awn=[[],[]];for(const h of list){const s=Math.sign(h.x),fx=h.x-s*h.sx/2;for(const u of [84,256,428]){const z=h.z+(u/512-.5)*h.sz,y=(1-150/384)*h.sy;sill.push({x:fx-s*.1,z,y,sx:.3,sy:.1,sz:h.sz*.16},{x:fx-s*.06,z,y:(1-52/384)*h.sy,sx:.2,sy:.12,sz:h.sz*.155})}
   sill.push({x:fx-s*.35,z:h.z,y:-.02,sx:.8,sy:.16,sz:h.sz*.2});if(k!=='provence'&&r()<.55)awn[r()<.5?0:1].push({x:fx-s*.62,z:h.z,y:(1-236/384)*h.sy,r:s>0?0:Math.PI,sx:1.3,sy:.7,sz:h.sz*.88})}
  g.add(inst(unit,S.sill??=plain(k==='kyoto'?'#4a3a2c':'#d9cdb4',.85),sill));awn.forEach((l,i)=>{if(l.length)g.add(inst(awnG,S['aw'+i]??=mat({map:paint(256,64,(g,w,h)=>{for(let x=0;x<w;x+=32){g.fillStyle=(x/32)%2?'#efe8da':(k==='kyoto'?['#2b3f63','#6e2a2f']:['#2f6a62','#9a4a2a'])[i];g.fillRect(x,0,32,h)}speck(g,w,h,700,.08)}),roughness:.95,side:T.DoubleSide}),l))});
  if(roofs.length)g.add(inst(hip,S.roof,roofs));if(trim.length)g.add(inst(unit,S.side[1],trim))};
 const row=(step,gap,xs)=>{const l=[];for(let z=9;z<CH-8;z+=step+r()*gap)for(const s of [1,-1]){if(r()<.22)continue;const sx=ri(6,8),sz=ri(7.5,10),sy=ri(5,6.6);l.push({x:s*(xs+sx/2+r()*3),z:z+r()*4,sx,sy,sz})}return l};
 const clear=(hs,x,z,d=5.5)=>!hs.some(h=>Math.abs(h.x-x)<h.sx/2+1.5&&Math.abs(h.z-z)<h.sz/2+d-3);
 const palms=(g,l)=>{g.add(inst(veg.palm[0],mK,l.map(({c,...a})=>a)),inst(veg.palm[1],veg.mF,l))};
 const build={
  cairo(i){const g=new T.Group(),S=kit(),hs=row(15,9,17);houses(g,'cairo',hs);
   const pal=[];for(let z=6;z<CH;z+=12+r()*16)for(const s of [1,-1]){const x=s*(13.5+r()*2.5);if(r()<.65)pal.push({x,z,y:-.3,r:r()*6,s:.8+r()*.4,c:new T.Color().setHSL(.2,.3,.6+r()*.2)})}for(let k=0;k<30;k++){const x=(r()<.5?1:-1)*ri(30,85),z=r()*CH;pal.push({x,z,y:-.3,r:r()*6,s:.8+r()*.6,c:new T.Color().setHSL(.2,.3,.6+r()*.2)})}palms(g,pal);{const l=[];for(let n=0;n<34;n++)l.push({x:(r()<.5?1:-1)*ri(11.8,13.2),z:r()*CH,y:-.3,r:r()*6,s:ri(.45,.75)});shrubs(g,l)}
   const sand=mat({color:0xc9a064,roughness:1}),dg=new T.SphereGeometry(1,18,8,0,6.2832,0,1.5708),du=[];for(let k=0;k<16;k++)du.push({x:(r()<.5?1:-1)*ri(130,230),z:r()*CH,y:-.6,sx:ri(14,30),sy:ri(1.5,5),sz:ri(20,40),r:r()*3});g.add(inst(dg,sand,du,0));
   const pg=new T.ConeGeometry(1,1,4,1,true);pg.rotateY(Math.PI/4);pg.translate(0,.5,0);{const u=pg.attributes.uv;for(let k=0;k<u.count;k++)u.setXY(k,u.getX(k)*16,u.getY(k)*4)}
   const s=i%2?1:-1,py=[{x:s*82,z:CH*.45,sx:58,sz:58,sy:50},{x:s*150,z:CH*.8,sx:46,sz:46,sy:40}];g.add(inst(pg,S.stone,py.map(p=>({...p,y:-1})),0));
   const ob=new T.CylinderGeometry(.42,.7,9,4);ob.rotateY(Math.PI/4);ob.translate(0,4.5,0);const tip=new T.ConeGeometry(.42,.9,4);tip.rotateY(Math.PI/4);tip.translate(0,9.45,0);const o=[{x:-s*13.8,z:CH*.62,y:-.2}];g.add(inst(ob,S.stone,o),inst(tip,mat({color:0xd9b45a,roughness:.3,metalness:.8}),o));return g},
  kyoto(i){const g=new T.Group(),S=kit(),hs=row(19,14,18);houses(g,'kyoto',hs);
   const trunk=new T.CylinderGeometry(.13,.24,2.6,7);trunk.translate(0,1.3,0);const br=new T.CylinderGeometry(.05,.11,1.8,5);br.translate(0,.9,0);br.rotateZ(.75);br.translate(0,2,0);
   const tr=[],fl=[],ck=[],sh=[];for(let z=5;z<CH;z+=9+r()*7)for(const s of [1,-1]){if(r()<.2)continue;const x=s*(13.4+r()*2),k=.85+r()*.45;if(!clear(hs,x,z,4))continue;ck.push({x,z,y:-.3,r:r()*6,s:k*.62})}
   for(let n=0;n<60;n++){const x=(r()<.5?1:-1)*ri(30,95),z=r()*CH;ck.push({x,z,y:-.3,r:r()*6,s:ri(.55,.95)})}for(let n=0;n<34;n++)sh.push({x:(r()<.5?1:-1)*ri(11.8,13),z:r()*CH,y:-.3,r:r()*6,s:ri(.5,.8)});plant(g,ck,'pink');shrubs(g,sh);
   // a torii gate beside the road and a five-storey pagoda further off
   const s=i%2?1:-1,post=new T.CylinderGeometry(.24,.3,6,12);post.translate(0,3,0);const tz=CH*.3,tx=s*15.5;g.add(inst(post,S.red,[{x:tx-2.1,z:tz},{x:tx+2.1,z:tz}]),inst(unit,S.red,[{x:tx,z:tz,y:4.6,sx:5,sy:.3,sz:.28},{x:tx,z:tz,y:5.85,sx:6.1,sy:.32,sz:.36}]),inst(unit,S.dark,[{x:tx,z:tz,y:6.17,sx:6.6,sy:.24,sz:.5}]));
   const px=-s*44,pz=CH*.7,body=[],eave=[];for(let f=0;f<5;f++){const w=7-f*.8,y=f*3.3;body.push({x:px,z:pz,y,sx:w*.7,sy:2.5,sz:w*.7});eave.push({x:px,z:pz,y:y+2.4,sx:w*1.15,sy:1.15,sz:w*1.15})}g.add(inst(unit,S.wood,body),inst(hip,S.jroof,eave),inst(unit,S.dark,[{x:px,z:pz,y:17.4,sx:.22,sy:4,sz:.22}]));
   const plots=[];for(let z=0;z<CH;z+=30)for(let k=0;k<3;k++){if(Math.abs(z+15-pz)>24)plots.push({x:52+k*27,z:z+15,y:-.3,sx:24,sz:27});plots.push({x:-60-k*27,z:z+15,y:-.3,sx:24,sz:27})}g.add(FARM.farm(plots,70+i));return g},
  provence(i){const g=new T.Group(),S=kit(),hs=[];for(let z=40;z<CH-20;z+=55+r()*70){const s=r()<.5?1:-1,x=s*(19+r()*8);hs.push({x,z,sx:ri(7,9),sy:ri(5,6.4),sz:ri(10,14)});if(r()<.6)hs.push({x:x+s*2,z:z+ri(11,14),sx:6,sy:ri(3.4,4.2),sz:7})}houses(g,'provence',hs);
   // lavender in long rows running away from the road, on bare reddish soil
   const lv=[],bed=[];for(const s of [1,-1])for(let z=2;z<CH;z+=2.6){let x=17;while(x<64){if(clear(hs,s*x,z,7))lv.push({x:s*(x+r()*.4),z:z+r()*.3,y:.28,r:r()*6,sx:ri(1.5,1.9),sy:ri(.75,1),sz:ri(1.5,1.9)});x+=1.6}}
   for(const s of [1,-1])for(let z=0;z<CH;z+=30)bed.push({x:s*41,z:z+15,y:-.3,sx:49,sy:.06,sz:30});g.add(inst(unit,S.soil,bed,0),inst(cross,S.lav,lv,0));
   const cg=cypG();
   const cy=[];for(let z=4;z<CH;z+=8+r()*5)for(const s of [1,-1]){const x=s*(13.6+r()*.8);if(clear(hs,x,z,4)&&r()<.7)cy.push({x,z,y:-.2,sx:.7+r()*.2,sy:2.6+r()*1.2,sz:.7+r()*.2})}g.add(inst(cg,trees2().dk,cy.map(q=>({...q,sx:q.sx*1.05,sz:q.sz*1.05}))));
   const oak=[];for(let n=0;n<40;n++)oak.push({x:(r()<.5?1:-1)*ri(70,150),z:r()*CH,y:-.4,r:r()*6,s:ri(.9,1.5),c:new T.Color().setHSL(.23,.3,.5+r()*.2)});plant(g,oak.map(({c,...a})=>({...a,s:a.s*.8})),'leaf');{const l=[];for(let n=0;n<26;n++)l.push({x:(r()<.5?1:-1)*ri(12,14),z:r()*CH,y:-.3,r:r()*6,s:ri(.5,.85)});shrubs(g,l)}
   // one old windmill on the rise
   if(i%2===0){const wx=44,wz=CH*.5,tw=new T.CylinderGeometry(2.1,2.9,8,16);tw.translate(0,4,0);const cap=new T.ConeGeometry(2.4,2.2,16);cap.translate(0,9.1,0);g.add(inst(tw,plain('#d8cdb5'),[{x:wx,z:wz,y:-.3}]),inst(cap,S.dark,[{x:wx,z:wz,y:-.3}]));const sail=[];for(let k=0;k<4;k++){const q=new T.Mesh(new T.BoxGeometry(.9,6,.08),mat({color:0x8a7355,roughness:1}));q.geometry.translate(0,3.3,0);q.rotation.z=k*Math.PI/2+.35;q.position.set(wx,8,wz-2.75);bendy(q.material);g.add(q)}}
   return g}};
 // Mount Fuji, far behind the hills; it stays the same distance away
 let FJ=null;const fuji=()=>{if(FJ)return FJ;const prof=[];for(let k=0;k<=40;k++){const t=k/40;prof.push(new T.Vector2(330*Math.pow(1-t,1.75)+24*(1-t*.2),t*175))}const g=new T.LatheGeometry(prof,96),p=g.attributes.position,C=[],rock=new T.Color('#5f7196'),snow=new T.Color('#eef3fa'),haze=new T.Color('#b9cbe0'),c=new T.Color();
  for(let k=0;k<p.count;k++){const x=p.getX(k),y=p.getY(k),z=p.getZ(k),a=Math.atan2(z,x),edge=112+14*Math.sin(a*9)+9*Math.sin(a*23+1)+5*Math.sin(a*41);c.copy(y>edge?snow:rock).lerp(haze,clamp(.62-y/250,0,.6));C.push(c.r,c.g,c.b)}g.setAttribute('color',new T.Float32BufferAttribute(C,3));
  FJ=new T.Group();const m=new T.Mesh(g,new T.MeshBasicMaterial({vertexColors:true,fog:false}));m.position.set(-140,-12,820);FJ.add(m);FJ.visible=false;return FJ};
 // ---- the fire mountain: burning rock, rivers of lava beside the road, a crater that throws fire and smoke
 const LT={value:0};
 const lava=(o={})=>{const m=new T.MeshBasicMaterial({side:T.DoubleSide,toneMapped:false,fog:true,...o});m.onBeforeCompile=q=>{bendV(q);q.uniforms.lt=LT;q.vertexShader='varying vec2 vLv;\n'+q.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvLv=vec2(uv.x,uv.y);');
  q.fragmentShader='uniform float lt;varying vec2 vLv;\n'+NZ+q.fragmentShader.replace('#include <color_fragment>','vec2 lp=vLv*vec2(5.,150.);float n1=a2f(lp*.8+vec2(0.,-lt*.35)),n2=a2f(lp*2.6+vec2(n1*3.,-lt*.5));float ed=1.-abs(vLv.x*2.-1.),h=smoothstep(.30,.68,n1*.62+n2*.42+ed*.16-.08);vec3 cr=vec3(.035,.022,.02)*(.5+n2),ht=mix(vec3(1.3,.13,.01),vec3(3.2,1.25,.18),smoothstep(.45,1.,h));diffuseColor.rgb=mix(cr,ht,h);diffuseColor.a=1.;if(ed<.10+.22*n2)discard;')};m.customProgramCacheKey=()=>'lava1';return m};
 const fireM=(far,smoke)=>{const m=new T.ShaderMaterial({transparent:true,depthWrite:false,side:T.DoubleSide,blending:smoke?T.NormalBlending:T.AdditiveBlending,toneMapped:false,uniforms:{lt:LT,bend:typeof bend!=='undefined'?bend:{value:new T.Vector2()}},
  vertexShader:'varying vec2 vU;varying float vS;uniform vec2 bend;void main(){vU=uv;vec4 p=vec4(position,1.);vS=0.;\n#ifdef USE_INSTANCING\np=instanceMatrix*p;vS=instanceMatrix[3][2]*.37;\n#endif\nvec4 mv=modelViewMatrix*p;'+(far?'':'float bz=max(0.,-mv.z-4.);mv.xy+=bend*bz*bz;')+'gl_Position=projectionMatrix*mv;}',
  fragmentShader:'varying vec2 vU;varying float vS;uniform float lt;\n'+NZ+(smoke?'void main(){vec2 p=vU;float w=.10+p.y*.34;p.x-=.5+p.y*p.y*.16;float n=a2f(vec2(p.x*7.,p.y*5.-lt*.16)),m=a2f(vec2(p.x*17.+n*2.,p.y*12.-lt*.28));float d=1.-smoothstep(w*.35,w,abs(p.x)+(n-.5)*.24);float a=d*smoothstep(.0,.07,p.y)*(1.-smoothstep(.55,1.,p.y+n*.22))*(.55+m*.6);vec3 c=mix(vec3(.075,.065,.065),vec3(.34,.29,.27),m*.9+p.x*.8);c+=vec3(1.5,.42,.07)*pow(1.-p.y,9.)*(.4+m);gl_FragColor=vec4(pow(max(c,0.),vec3(1.)),clamp(a,0.,.93));\n#include <colorspace_fragment>\n}':
   'void main(){vec2 p=vU;p.x=(p.x-.5)*2.;float t=lt*1.5+vS;float n=a2f(vec2(p.x*2.6+vS,p.y*3.-t*1.5)),k=a2f(vec2(p.x*6.+n*2.,p.y*7.-t*2.6));p.x+=(n-.5)*.75*p.y;float w=mix(.62,.05,pow(p.y,.8));float f=1.-smoothstep(w*.2,w,abs(p.x));f*=smoothstep(0.,.05,p.y)*(1.-smoothstep(.35+n*.6,.62+n*.7,p.y));f=clamp(f*(.45+k*1.35),0.,1.);vec3 c=mix(vec3(1.4,.16,.015),vec3(2.6,1.15,.22),smoothstep(.25,.85,f));gl_FragColor=vec4(c*f,1.);\n#include <colorspace_fragment>\n}')});return m};
 const ground=(z,x)=>{const a=z/CH*6.2832;return Math.sin(a*3+x*.11)*1.2+Math.sin(a*7+x*.23)*.7+Math.sin(a*13-x*.31)*.4};
 const river=(z,s)=>s*(20.5+3.2*Math.sin(z/CH*6.2832*2+s)+1.5*Math.sin(z/CH*6.2832*5));
 build.volcano=i=>{const g=new T.Group(),S=kit(),L=lava();
  for(const s of [1,-1]){const pg=new T.PlaneGeometry(150,CH,60,150);pg.rotateX(-Math.PI/2);pg.translate(s*(75+11.6),0,CH/2);const p=pg.attributes.position,u=pg.attributes.uv;for(let k=0;k<p.count;k++){const x=p.getX(k),z=p.getZ(k),d=Math.abs(x)-11.6,rv=Math.abs(x-river(z,s)),e=Math.min(1,d/16);let y=-.06+Math.max(0,ground(z,x)+1.1)*e*.55+Math.max(0,d-45)*.10*(1+.5*Math.sin(z/CH*6.2832*4+x*.05));if(rv<9)y=mix(-.12,y,Math.min(1,Math.max(0,(rv-3.6)/5.4)));p.setY(k,y);u.setXY(k,x/9,z/9)}pg.computeVertexNormals();const q=new T.Mesh(pg,S.ash??=mat({map:photo('rock',1),roughness:.95,color:0xe6d6d0}));q.receiveShadow=true;q.frustumCulled=false;g.add(q);
   // the river itself
   const n=150,P=[],U=[],I=[];for(let k=0;k<=n;k++){const z=k/n*CH,c=river(z,s);P.push(c-4.6,.06,z,c+4.6,.06,z);U.push(0,k/n,1,k/n);if(k<n){const a=k*2;I.push(a,a+2,a+1,a+1,a+2,a+3)}}const lg=new T.BufferGeometry();lg.setAttribute('position',new T.Float32BufferAttribute(P,3));lg.setAttribute('uv',new T.Float32BufferAttribute(U,2));lg.setIndex(I);const lm=new T.Mesh(lg,L);lm.frustumCulled=false;g.add(lm)}
  // broken basalt
  const bk=[0,1,2].map(n=>{const b=new T.IcosahedronGeometry(1,2),p=b.attributes.position,v=new T.Vector3();for(let k=0;k<p.count;k++){v.fromBufferAttribute(p,k);const h=Math.sin(v.x*4.1+n*2)*Math.cos(v.y*3.7+n)*.2+Math.sin(v.z*7.3+v.x*5+n)*.11;v.multiplyScalar(1+h);p.setXYZ(k,v.x,v.y*.72,v.z)}b.computeVertexNormals();return b});
  for(const b of bk){const l=[];for(let k=0;k<46;k++){const s=r()<.5?1:-1,z=r()*CH;let x=s*(12.6+Math.pow(r(),2)*80);if(Math.abs(x-river(z,s))<5.5)x=river(z,s)+s*6;const q=r()<.75?ri(.35,1.3):ri(1.8,4.2);if(Math.abs(x)-q<11.6)x=s*(12+q);l.push({x,z,y:-.2,r:r()*6,sx:q*ri(.8,1.3),sy:q*ri(.6,1.2),sz:q})}g.add(inst(b,S.rock,l))}
  // burnt trees and flames along the lava
  const dead=[];for(let k=0;k<26;k++){const s=r()<.5?1:-1,z=r()*CH,x=s*ri(14,20);dead.push({x,z,y:-.3,r:r()*6,s:ri(.35,.7)})}g.add(inst(trees2().oak[0],S.char??=mat({color:0x17110f,roughness:1}),dead));
  const fg=(()=>{const P=[],U=[];for(let k=0;k<2;k++){const a=k*Math.PI/2+.4,x=Math.cos(a)*.5,z=Math.sin(a)*.5;for(const [u,v] of [[0,0],[1,0],[1,1],[0,0],[1,1],[0,1]]){P.push((u-.5)*2*x,v,(u-.5)*2*z);U.push(u,v)}}const q=new T.BufferGeometry();q.setAttribute('position',new T.Float32BufferAttribute(P,3));q.setAttribute('uv',new T.Float32BufferAttribute(U,2));return q})();
  const fl=[];for(let k=0;k<34;k++){const s=r()<.5?1:-1,z=r()*CH,q=ri(1.6,4.6);fl.push({x:river(z,s)+ri(-3,3),z,y:-.1,r:r()*3,sx:q*.75,sy:q*1.5,sz:q*.75})}const fm=inst(fg,S.fire??=fireM(0),fl,0);fm.receiveShadow=false;fm.renderOrder=5;g.add(fm);return g};
 // the mountain itself keeps its distance, like the hills
 let VO=null;const volcano=()=>{if(VO)return VO;VO=new T.Group();const H=210,prof=[];for(let k=0;k<=70;k++){const t=k/70;prof.push(t<.93?new T.Vector2(330*Math.pow(1-t/.93,1.65)+36,t/.93*H):new T.Vector2(36-26*(t-.93)/.07,H-34*(t-.93)/.07))}
  const g=new T.LatheGeometry(prof,180),p=g.attributes.position;for(let k=0;k<p.count;k++){const x=p.getX(k),y=p.getY(k),z=p.getZ(k),a=Math.atan2(z,x),q=1+(.05*Math.sin(a*9+y*.02)+.035*Math.sin(a*21+y*.05)+.02*Math.sin(a*47-y*.09))*Math.min(1,y/40+.4);p.setXYZ(k,x*q,y+Math.sin(a*5)*5*(y/H)+Math.sin(a*13)*3*(y/H),z*q)}g.computeVertexNormals();
  const tx=photo('rock',1),m=new T.MeshBasicMaterial({map:tx,fog:false,side:T.DoubleSide});m.onBeforeCompile=q=>{q.uniforms.lt=LT;q.uniforms.hz=VO.userData.hz;q.uniforms.li=VO.userData.li;q.vertexShader='varying vec3 vP,vN2;\n'+q.vertexShader.replace('#include <begin_vertex>','#include <begin_vertex>\nvP=position;vN2=normal;');
   q.fragmentShader='uniform float lt,li;uniform vec3 hz;varying vec3 vP,vN2;\n'+NZ+q.fragmentShader.replace('#include <map_fragment>',`float an=atan(vP.z,vP.x);vec3 tc=texture2D(map,vec2(an*14.,vP.y*.045)).rgb*.6+texture2D(map,vec2(an*5.+vP.y*.01,vP.y*.017)).rgb*.6;float sh=.35+.75*clamp(dot(normalize(vN2),normalize(vec3(-.55,.5,-.65))),0.,1.);vec3 c=tc*vec3(.82,.78,.8)*sh*li;c=mix(hz,c,clamp(.30+vP.y/150.,.3,.9));
    float w=a2f(vec2(an*3.,vP.y*.018+3.))-.5;float s1=abs(sin(an*3.5+w*2.4+.6)),s2=abs(sin(an*5.+w*3.+2.1));float wd=.02+.07*smoothstep(60.,210.,vP.y);float st=max(1.-smoothstep(wd*.4,wd,s1),(1.-smoothstep(wd*.3,wd*.7,s2))*step(95.,vP.y));st*=smoothstep(18.,70.,vP.y);float fl=a2f(vec2(an*40.,vP.y*.16+lt*.55));st*=.45+fl;
    float gl=exp(-min(s1,1.)*9.)*smoothstep(40.,170.,vP.y)*.35+smoothstep(178.,212.,vP.y)*.55;c+=vec3(1.1,.23,.04)*gl*(.75+.25*sin(lt*2.3+an*3.));c=mix(c,mix(vec3(1.7,.22,.02),vec3(3.4,1.5,.3),fl),clamp(st*1.3,0.,1.));diffuseColor=vec4(c,1.);`)};
  VO.userData={hz:{value:new T.Color('#94786a')},li:{value:1}};const M=new T.Mesh(g,m);M.frustumCulled=false;VO.add(M);
  const pl=(w,h,mt,x,y,o)=>{const e=new T.PlaneGeometry(w,h);e.translate(0,h/2,0);const q=new T.Mesh(e,mt);q.position.set(x,y,-6);q.rotation.y=Math.PI;q.renderOrder=o;q.frustumCulled=false;VO.add(q);return q};
  pl(360,330,fireM(1,1),0,H-22,1);pl(110,150,fireM(1),0,H-30,2);pl(64,210,fireM(1),8,H-34,2);
  // lava bombs thrown out of the crater
  const n=110,bg=new T.BufferGeometry(),sd=new Float32Array(n*3);for(let k=0;k<n*3;k++)sd[k]=r();bg.setAttribute('position',new T.BufferAttribute(sd,3));const bm=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:T.AdditiveBlending,uniforms:{lt:LT},vertexShader:'uniform float lt;varying float vA;void main(){float T=3.4+position.z*2.,t=fract(lt/T+position.x*7.3)*T;float a=position.y*6.2832,v=16.+position.x*22.;vec3 p=vec3(cos(a)*v*t,'+(H-20)+'.+(62.+position.z*52.)*t-19.*t*t,sin(a)*v*t);vA=1.-t/T;vec4 m=modelViewMatrix*vec4(p,1.);gl_Position=projectionMatrix*m;gl_PointSize=clamp(2600./-m.z*(.5+position.x),1.5,9.);}',fragmentShader:'varying float vA;void main(){float d=length(gl_PointCoord-.5);if(d>.5)discard;gl_FragColor=vec4(mix(vec3(1.,.15,.02),vec3(1.6,.9,.3),vA)*(1.-d*1.6),1.);}'});const pt=new T.Points(bg,bm);pt.frustumCulled=false;pt.renderOrder=3;VO.add(pt);
  VO.visible=false;return VO};
 return {build,fuji,volcano,LT}})();
BUILD.cairo=i=>E3.build.cairo(i||0);BUILD.kyoto=i=>E3.build.kyoto(i||0);BUILD.provence=i=>E3.build.provence(i||0);BUILD.volcano=i=>E3.build.volcano(i||0);
TH3.cairo={top:'#2f6fb4',hor:'#ead9b4',gr:'#c0a06c',sunC:'#fff0cf',sun:[.45,.68,-.5],si:3.5,hi:1.25,hemi:['#d6e4f0','#b89668'],fog:'#e0cea8',f:[130,900],exp:.9,hill:'#cbb088',ground:[1.3,1.02,.68],stars:0,cl:.25,left:false,mix:{0:4,1:4,2:3,3:2,4:.8,5:.8,6:.6},signs:[['Cairo','القاهرة · 12 km'],['Giza Pyramids','الأهرام · Exit 3'],['Nile Road','Keep right']]};
TH3.kyoto={top:'#4f86c6',hor:'#dfe8f2',gr:'#6f7a55',sunC:'#fff1e2',sun:[-.45,.66,-.45],si:3.2,hi:1.35,hemi:['#d8e6f4','#6e7450'],fog:'#d3deea',f:[150,900],exp:.92,hill:'#7d93a6',ground:[.4,.54,.2],stars:0,cl:.75,left:true,mix:{0:4,1:5,2:3,3:4,4:.6,5:.6},signs:[['Kyoto','京都 · 18 km'],['Sakura Valley','Exit 4, 1 km'],['Fuji Road','Keep left']]};
TH3.provence={top:'#2f77c0',hor:'#d9e6ea',gr:'#8a7a50',sunC:'#ffedc8',sun:[-.55,.55,-.45],si:3.6,hi:1.1,hemi:['#cfe2f4','#7a6a48'],fog:'#cdd9da',f:[170,900],exp:.9,hill:'#8d9c8a',ground:[.62,.55,.3],stars:0,cl:.5,left:false,mix:{0:5,1:5,2:3,3:3,4:.6,5:.6},signs:[['Avignon','24 km'],['Route de la Lavande','Sortie 7'],['Village du Mas','Keep right']]};
TH3.volcano={top:'#3b4258',hor:'#d08a5c',gr:'#2b2523',sunC:'#ffb888',sun:[-.55,.42,-.5],si:2.9,hi:.95,hemi:['#c2a89c','#3c2c26'],fog:'#94786a',f:[130,950],exp:.95,hill:'#4d403c',ground:[.2,.17,.15],stars:0,cl:.7,left:false,mix:{0:4,1:3,2:5,3:2,4:1,5:.4},signs:[['Fire Mountain','6 km'],['Lava Fields','Exit 2'],['Ash Road','Keep right']]};

const cache={};let chunks=[],loc='';
let expo=1;
/* What lies behind the camera or beyond the fog is not sent to the graphics chip. Rows of trees, lamps and stalls
   are packed again a few times a second, near ones first, so the shadow pass can stop after those. */
const CULL=(()=>{let L=[],at=0,G=[];const f=new T.Vector3(),v=new T.Vector3();
 const prep=ch=>{L=[];G=ch;at=0;for(const g of ch)g.traverse(o=>{if(!o.isInstancedMesh||o.userData.nocull)return;const cu=o.userData.cu;if(cu){if(cu.ver===o.instanceMatrix.version)L.push(o);return}if(o.count<5||Object.values(o.geometry.attributes).some(a=>a.isInstancedBufferAttribute))return;const b=o.geometry.boundingSphere||(o.geometry.computeBoundingSphere(),o.geometry.boundingSphere),n=o.count,A=o.instanceMatrix.array;let s=0;for(let i=0;i<n;i+=Math.max(1,n>>5))s=Math.max(s,Math.hypot(A[i*16],A[i*16+1],A[i*16+2]),Math.hypot(A[i*16+4],A[i*16+5],A[i*16+6]));
   o.userData.cu={full:A.slice(0,n*16),col:o.instanceColor?o.instanceColor.array.slice(0,n*3):null,n,r:(b.radius+b.center.length())*s,ver:o.instanceMatrix.version,near:n};o.onBeforeShadow=()=>{o.count=o.userData.cu.near};o.onAfterShadow=()=>{o.count=o.userData.cu.now??n};L.push(o)})};
 const pack=(o,far,back)=>{const c=o.userData.cu;if(c.ver!==o.instanceMatrix.version){c.dead=1;return}o.updateWorldMatrix(true,false);const M=o.matrixWorld.elements,A=o.instanceMatrix.array,F=c.full,C=c.col,K=o.instanceColor?.array;let w=0;
  const px=cam.position.x,pz=cam.position.z,sh=46+c.r;const put=i=>{const a=i*16,b=w*16;for(let k=0;k<16;k++)A[b+k]=F[a+k];if(C){K[w*3]=C[i*3];K[w*3+1]=C[i*3+1];K[w*3+2]=C[i*3+2]}w++};const rest=[];
  for(let i=0;i<c.n;i++){const a=i*16,x=M[0]*F[a+12]+M[8]*F[a+14]+M[12]-px,z=M[2]*F[a+12]+M[10]*F[a+14]+M[14]-pz,d=x*f.x+z*f.z;if(d>far+c.r||d<-back-c.r)continue;if(x*x+z*z<sh*sh)put(i);else rest.push(i)}
  c.near=w;for(const i of rest)put(i);o.count=c.now=w;o.instanceMatrix.needsUpdate=true;c.ver=o.instanceMatrix.version;if(C)o.instanceColor.needsUpdate=true};
 let far=700,q=-1;const step=()=>{if(!L.length)return;cam.getWorldDirection(f);f.y=0;f.normalize();far=S.fog.far*1.03+45+me.v*.3;const back=opt.hcam===0||me.dr?150:36;
  for(const g of G){g.updateWorldMatrix(true,false);v.set(0,0,CH/2).applyMatrix4(g.matrixWorld);const d=(v.x-cam.position.x)*f.x+(v.z-cam.position.z)*f.z,h=CH/2*Math.max(.35,Math.abs(f.z))+20;g.visible=d-h<far&&d+h>-back}
  // a part of the list each frame
  const n=Math.ceil(L.length/clamp(14-Math.abs(me.v)*.09,3,14));for(let i=0;i<n;i++){const o=L[at++%L.length];if(o.userData.cu.dead)continue;let p=o.parent;while(p&&p.visible!==false&&p!==S)p=p.parent;if(p===S)pack(o,far,back)}};
 const all=()=>{WG.updateMatrixWorld(true);cam.updateMatrixWorld();cam.getWorldDirection(f);f.y=0;f.normalize();for(const o of L)if(!o.userData.cu.dead)pack(o,S.fog.far*1.03+45,150)};
 return {prep,step,all}})();
/* far traffic: one light body in the car's colour and one for everything else, made from the real model */
const FAR=(()=>{const px=new Map(),mP=new Map();let mR=null;const pic=m=>{if(!m)return null;if(px.has(m))return px.get(m);let d=null;const im=m.image;try{if(im&&im.width){const c=document.createElement('canvas');c.width=c.height=64;const g=c.getContext('2d',{willReadFrequently:true});if(m.flipY){g.translate(0,64);g.scale(1,-1)}g.drawImage(im,0,0,64,64);d=g.getImageData(0,0,64,64).data}}catch(e){}px.set(m,d);return d};
 const thin=(list,cell)=>{const P=[],C=[],N=[],I=[],K=new Map(),seen=new Set(),cnt=[],a=new T.Vector3();
  for(const [g,m,own,off] of list){const p=g?.attributes?.position;if(!p?.count)continue;const n=g.attributes.normal,c=g.attributes.color,u=g.attributes.uv,t=pic(m.map),k0=own?{r:1,g:1,b:1}:m.color||{r:1,g:1,b:1},gl=m.transparent&&!m.map,ix=g.index?.array,cntI=ix?ix.length:p.count,ids=[0,0,0];
   for(let i=0;i<cntI;i+=3){for(let q=0;q<3;q++){const j=ix?ix[i+q]:i+q,x=p.getX(j),y=p.getY(j)+(off?.[0]||0),z=p.getZ(j)+(off?.[1]||0),key=Math.round(x/cell)*1048576+Math.round(y/cell)*1024+Math.round(z/cell)+(gl?.5:0);let id=K.get(key);if(id===undefined){id=P.length/3;K.set(key,id);P.push(x,y,z);N.push(n?n.getX(j):0,n?n.getY(j):1,n?n.getZ(j):0);cnt.push(1);let r=k0.r,G=k0.g,b=k0.b;if(m.vertexColors&&c){r*=c.getX(j);G*=c.getY(j);b*=c.getZ(j)}if(t&&u){const X=((u.getX(j)%1+1)%1*63)|0,Y=((u.getY(j)%1+1)%1*63)|0,o=((m.map.flipY?63-Y:Y)*64+X)*4;r*=(t[o]/255)**2.2;G*=(t[o+1]/255)**2.2;b*=(t[o+2]/255)**2.2}if(gl){r=.02;G=.026;b=.03}C.push(r,G,b)}else if(cnt[id]<9){const w=cnt[id]++;P[id*3]=(P[id*3]*w+x)/(w+1);P[id*3+1]=(P[id*3+1]*w+y)/(w+1);P[id*3+2]=(P[id*3+2]*w+z)/(w+1)}ids[q]=id}
    const [A,B,D]=ids;if(A===B||B===D||A===D)continue;const s=[A,B,D].sort((x,y)=>x-y),h=s[0]*4e9+s[1]*65536+s[2];if(seen.has(h))continue;seen.add(h);I.push(A,B,D)}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('normal',new T.Float32BufferAttribute(N,3));g.setAttribute('color',new T.Float32BufferAttribute(C,3));g.setIndex(I);return g};
 const build=k=>k.far??=(()=>{const m=k.mats?k.mats[0]:k.mat||mPaint[0],cl=k.H>2.6?.17:.125,own=!!k.mats||!k.mat,w=(k.whl||[]).map(q=>[q.g,k.mat||mRest,0,[q.y,q.z]]);return {p:thin([[k.paint,m,own]],cl),r:thin([[k.rest,mRest],[k.head,{color:{r:.75,g:.78,b:.8}}],[k.tail,{color:{r:.5,g:.02,b:.02}}],...(k.more||[]),...w],cl)}})();
 const mat=c=>{const h=c.getHexString();if(!mP.has(h))mP.set(h,bendy(new T.MeshStandardMaterial({color:c.clone(),vertexColors:true,roughness:.35,metalness:.25,side:T.DoubleSide,envMapIntensity:1})));return mP.get(h)};
 const set=(c,on)=>{if(c.lod===on)return;c.lod=on;if(on&&!c.farG){const f=build(c.k),q=c.farG=new T.Group();mR??=mat(new T.Color(1,1,1));q.add(new T.Mesh(f.p,c.k.mats||!c.k.mat?mat((c.body[0].material.color||mR.color)):mR),new T.Mesh(f.r,mR));c.g.add(q)}
  c.farG&&(c.farG.visible=on);for(const o of c.g.children)if(o!==c.farG&&o!==c.pool)o.traverse(x=>x.layers.set(on?1:0))};
 return {set,build}})();
const setLoc=n=>{loc=n+E1.sk();const t=opt.night?dark(TH3[n]):opt.dusk?dusk(TH3[n]):TH3[n];U.ul.value=t.ul||0;U.hq.value=opt.q&&!t.stars?1:0;expo=t.exp;flakes.visible=n==='snow';mR.color.set(n==='snow'?0x7b8086:0x55565a).multiplyScalar(RK);{const gz=n==='coast'||n==='village',K2=gz?GK:[1,1,1];mG.map=gz?tGr:tGrass;for(const c of fleet)if(c.pool)c.pool.visible=!!t.stars;mHd.emissiveIntensity=t.stars?5:1.200;for(const k of ['top','hor','gr'])U[k].value.set(t[k]);U.sc.value.set(t.sunC);U.sun.value.set(...t.sun).normalize();U.st.value=t.stars;U.cl.value=t.cl;hillM.color.set(t.hill);sun.color.set(t.sunC);sun.intensity=t.si;hemi.intensity=t.hi;hemi.color.set(t.hemi[0]);hemi.groundColor.set(t.hemi[1]);S.fog.color.set(t.fog);[S.fog.near,S.fog.far]=t.f;if(!opt.q){const w=WEAK?.62:.8;S.fog.far*=w;S.fog.near*=w}mG.color.setRGB(...t.ground.map((v,i)=>v*K2[i]))}sea.visible=n==='coast';right.visible=n!=='coast'||true;beam.visible=!!t.stars;cl.night(t.stars?1:.25);hills.visible=n!=='snow'&&!TH3[n].flat;alps.visible=n==='snow';alps.userData.m.color.set(t.stars?0x27304a:0xffffff);HB2.night(!!t.stars);CITYA.night(t.stars?1:0);if(CITYA.glowM)CITYA.glowM.opacity=t.stars?.26:0;if(window.LAMPH)LAMPH.color.setRGB(1,.86,.62).multiplyScalar(t.stars&&opt.q>=1?7:1);if(t.stars&&opt.q>=1)CITYA.m.emissiveIntensity=1.7;mHd.emissiveIntensity=t.stars?(opt.q>=1?9:5):1.2;
 if(!cache[n]){seed=n.length*991+3;cache[n]=[0,1,2].map(i=>{const g=BUILD[n](i);g.add((()=>{const s=sign(...(TH3[n].signs?.[i]||[['Aaru City','Harbour Road','Airport'][i],['24 km','Exit 7, 2 km','Keep left'][i]]));s.position.z=300;return s})());return g})}
 chunks.forEach(c=>WG.remove(c));chunks=cache[n];chunks.forEach(c=>WG.add(c));const ek='env'+E1.sk();if(!cache[n][ek]){const q=new T.Scene();q.add(new T.Mesh(dome.geometry,skM));cache[n][ek]=pm.fromScene(q,0,1,4000).texture}S.environment=cache[n][ek];if(CITYA.glowM)CITYA.glowM.opacity=t.stars?(t.ul?.16:.26):0;E1.apply(n,t)};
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
// bake a drivable vehicle into as few meshes as possible
const mTG=mat({color:0x0b1317,roughness:.05,metalness:.65,envMapIntensity:1.35,side:T.DoubleSide});
const bakeKind=(ki,car)=>{pvPrep(ki);const v=car?makePC(ki,'#d9dcdc',1,!opt.q||!PCM.D[PC[ki].m].hi):makePV(ki,COLS[0]);scene.remove(v.g);v.g.position.set(0,0,0);v.g.rotation.set(0,0,0);v.g.updateMatrixWorld(true);
 const G=new Map(),put=(key,geo,mx,tint)=>{const q=geo.index?geo.toNonIndexed():geo.clone();q.applyMatrix4(mx);let L=G.get(key);if(!L)G.set(key,L=[]);L.push([q,tint])},box3=new T.Box3();
 v.g.traverse(o=>{if(!o.isMesh||!o.visible||o===v.hood||o===v.fl||o.material===mBlob||!o.geometry.attributes.position?.count)return;if(car&&(o.userData.pilot||o.material===pM.inner))return;const m=Array.isArray(o.material)?o.material[0]:o.material;box3.expandByObject(o);
  const e=m.emissive,lit=e&&m.emissiveIntensity>.3&&e.r>.05,key=o.material===v.paint?'paint':lit?(e.g<e.r*.45?'tail':'head'):m.transparent&&m.opacity<.8&&!m.map?'glass':m.map||m.transparent||m.userData.own||o.material===pM.wheel?m:'rest';put(key,o.geometry,o.matrixWorld,key==='rest'?m:null)});
 const merge=(L,bake)=>{const out=new T.BufferGeometry();if(!L)return out;const n=L.reduce((a,[q])=>a+q.attributes.position.count,0),has=a=>L.some(([q])=>q.attributes[a]);
  for(const [a,size,def] of [['position',3,0],['normal',3,0],['uv',2,0],['color',3,1]]){if(a==='color'&&!bake&&!has(a))continue;if(a==='uv'&&!has(a))continue;const A=new Float32Array(n*size).fill(def);let at=0;
   for(const [q,m] of L){const s=q.attributes[a],c=q.attributes.position.count;for(let i=0;i<c;i++){if(s){A[at]=s.getX(i);A[at+1]=s.getY(i);if(size>2)A[at+2]=s.getZ(i)}if(a==='color'&&bake){const u=m.vertexColors&&s;A[at]=(u?A[at]:1)*m.color.r;A[at+1]=(u?A[at+1]:1)*m.color.g;A[at+2]=(u?A[at+2]:1)*m.color.b}at+=size}}
   out.setAttribute(a,new T.BufferAttribute(A,size))}return out};
 const paint=merge(G.get('paint')),rest=merge(G.get('rest'),true),head=merge(G.get('head')),tail=merge(G.get('tail')),more=[];
 for(const [key,L] of G)if(key==='glass')more.push([merge(L),mTG]);else if(typeof key!=='string')more.push([merge(L),key]);
 const S3=box3.getSize(new T.Vector3()),k={paint,rest,head,tail,more,L:S3.z,W:Math.min(S3.x,car?2.2:2.7),H:box3.max.y,bz:[box3.min.z+.12,box3.max.z-.2],by:.72,bx:car?.8:S3.x*.38};
 if(car){const map=v.paint.map;k.mats=['#d9dcdc','#23282b','#8d2020','#23507f','#b7bcbf','#c98a1c','#3d5a47','#eceae2'].map(c=>{const m=paintMat(c,map);m.side=T.DoubleSide;return m})}else k.mat=v.paint;return k};
const trafficKinds=list=>{[[14,1],[15,1],[13,1],[16,1],[12,0],[11,0],[10,0]].forEach(([ki,car],t)=>{const k=KIT[ki];if(!k||(car?!(PCM&&k.pc!=null):!k.pv))return;try{list[t]=bakeKind(ki,car)}catch(e){console.warn('traffic',ki,e)}})};
const makeFleet=()=>{kinds=[];trafficKinds(kinds);const VNAMES=['green-sedan-car','beige-hatchback-car','black-suv','white-electric-car','indian-decorated-truck','indian-state-transport-bus','auto-rickshaw'];VNAMES.forEach((n,i)=>{if(!kinds[i])kinds[i]=vehKind(n)||[()=>fromKit(5),()=>fromKit(2),()=>fromKit(6),()=>fromKit(4),truck,bus,auto3][i]()});kinds.forEach(k=>{k.bl=[1,-1].map(s=>join(k.bz.map(z=>[box(.16,.12,.08),'#fff',-s*k.bx,k.by,z])))});const mixk=[0,0,0,0,1,1,1,2,2,2,3,3,4,4,4,5,5,6,6,6,0,1,6,6,6,5];
 fleet=mixk.map((t,i)=>{const k=kinds[t],g=new T.Group(),M=(a,m,c=1)=>{const o=new T.Mesh(a,m);o.castShadow=!!c;g.add(o);return o};M(k.paint,k.mats?k.mats[(i*5+t)%k.mats.length]:k.mat||(t===6?mAuto:mPaint[(i*5+t)%8]));M(k.rest,mRest);const more=(k.more||[]).map(a=>M(a[0],a[1],!a[1].transparent));const tail=M(k.tail,mT0,0);M(k.head,mHd,0);const bl=k.bl.map(b=>{const o=M(b,mBl,0);o.visible=false;return o});const body=[g.children[0],g.children[1],...more],head=g.getObjectByProperty('geometry',k.head);const sh=new T.Mesh(new T.PlaneGeometry(k.W*1.45,k.L*1.2),mBlob);sh.rotation.x=-Math.PI/2;sh.position.y=.03;g.add(sh);const pool=new T.Mesh(poolG,poolM);pool.position.set(0,.04,k.L/2+7);pool.visible=false;g.add(pool);g.visible=false;S.add(g);return {pool,t,k,g,tail,bl,body,head,label:['Sedan','Hatchback','SUV','Electric car','Truck','Bus','Auto rickshaw'][t],on:false}});makeCops()};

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
const callCop=(z,u,block)=>{const c=COPS.find(q=>!q.on);if(!c)return null;clean(c);Object.assign(c,{on:true,lane:0,to:0,dir:1,z,u,lu:0,v:block?0:Math.min(me.v+4,66),v0:0,rel:z-me.s,sig:0,think:99,brk:0,done:true,block:!!block,yaw:0,ram:3+rnd()*3,sl:null,zx:0,zt:2});c.g.visible=true;return c};
const heatUp=n=>{const a=Math.floor(pol.heat);pol.heat=clamp(pol.heat+n,0,5);if(!a&&pol.heat>=1){say('Police are after you',1.800);pol.far=0;pol.next=0}};
const topV=()=>{const v=me.k?.pv?vTop(me.k):Math.cbrt((me.k?.P||0)/(me.k?.D||1));return isFinite(v)&&v>8?v:62};const police=dt=>{if(run.caught)return;const act2=COPS.filter(c=>c.on&&!c.wreck),chase=act2.filter(c=>!c.block);if(pol.heat>=1&&!run.dead){pol.next-=dt;const want=Math.min(4,Math.floor(pol.heat));if(chase.length<want&&pol.next<0){const l=LANE.map((u,i)=>[u,i]).filter(([u])=>!fleet.some(q=>q.on&&Math.abs(q.u-u)<2.300&&Math.abs(q.z-me.s+58)<9));if(l.length){callCop(me.s-58,l[Math.floor(rnd()*l.length)][0]);pol.next=3.500}}
  if(pol.heat>=3&&!COPS.some(c=>c.block&&c.on)&&me.s>(pol.bl||0)&&!opt.way){pol.bl=me.s+1500+rnd()*900;const gap=Math.floor(rnd()*4),z=me.s+520;for(const l of [0,1,2,3])if(l!==gap&&l!==(gap+1)%4){const c=callCop(z+(l%2?2.500:0),LANE[l],true);if(c)c.yaw=Math.PI/2*(rnd()<.5?1:-1)}for(const q of fleet)if(q.on&&!q.pol&&Math.abs(q.z-z)<50){q.on=false;q.g.visible=false}}
  const d=Math.min(999,...chase.map(c=>Math.abs(c.z-me.s)));if(d<12+(me.k.xl||0)&&D3.spd()<(me.k.hv?4.5:Math.min(9,topV()*.3)))pol.bust+=dt/(me.k.hv?4:2.600);else pol.bust=Math.max(0,pol.bust-dt*.7);if(pol.bust>=1&&!run.caught){run.dead=true;run.busted=true;run.t=0;$('hBust').firstChild.style.width='100%';say('Busted',2.500);thud(.5)}
  if(chase.length&&d>190)pol.far+=dt;else pol.far=Math.max(0,pol.far-dt*2);if(pol.far>6){const b=40+Math.floor(pol.heat)*30;run.coins+=b;run.score+=b*12;run.esc++;say('Escaped  +'+b+' coins',2);for(const c of COPS){c.on=false;c.g.visible=false}pol.heat=opt.mode===3?Math.max(2,Math.floor(pol.heat)-1):0;pol.far=0;pol.next=opt.mode===3?9:0}
  if(opt.mode===3){heatUp(dt/38);run.score+=dt*30*Math.floor(pol.heat)}}
 for(const c of COPS){if(!c.on)continue;const fl=Math.sin(clock*22+c.idx)>0;{const t=(clock*2.300+c.idx*.31)%1,a=t<.5,q=(t*12|0)%2===0;c.li[0].material=a&&q?mRed:mRedO;c.li[1].material=!a&&q?mBlu:mBluO;c.li[2].material=(clock*7|0)%3===0?mWht:mWhtO;c.gl[0].visible=a&&q;c.gl[1].visible=!a&&q;c.head.material=(clock*4+c.idx|0)%2?mHd:mHdHi}if(c.z<me.s-420||c.z>me.s+900||c.wreck&&c.z<me.s-95){c.on=false;c.g.visible=false}}
 const nr=act2.map(c=>[Math.hypot(c.z-me.s,c.u-me.u),c.u-me.u,(c.v-me.v)*Math.sign(c.z-me.s)]).sort((a,b)=>a[0]-b[0])[0];SFX.siren(nr&&!paused&&!run.shown?nr[0]:null,nr?nr[1]:0,nr&&nr[0]<16,nr?nr[2]:0)};
const cop=(c,dt)=>{c.cool=Math.max(0,(c.cool||0)-dt);if(c.ut){if(!(ch&&ch.car===c))D3.uturn(c,dt);return}if(c.block){c.g.position.set(-c.u,0,c.z);c.g.rotation.y=c.yaw;return}const k=COPS.filter(q=>q.on&&!q.block&&!q.wreck).indexOf(c),gap=me.s-c.z,H2=pol.heat;c.ram-=dt;
 // first follows and nudges, second pulls alongside, third gets in front and brakes
 // a place is given once and kept: no swapping, no circling
 if(c.sl==null){const u=COPS.filter(q=>q!==c&&q.on&&!q.wreck).map(q=>q.sl);c.sl=[0,1,2,3].find(n=>!u.includes(n))??0}
 const wv=!run.dead&&!run.caught&&me.v>14&&pol.bust<.2;c.zt=(c.zt||0)-dt;if(c.zt<0){c.zt=3+rnd()*4;c.zx=rnd()<.6?0:(rnd()*2-1)}
 const slow=c.sw=run.dead||me.v<Math.min(c.sw?12:9,topV()*.35),role=slow?(c.sl?3:0):me.k.hv?[0,1,3,3][c.sl]:[0,1,H2>=3?2:3,3][c.sl],xl=me.k.xl||0,xw=Math.max(0,me.k.xw||0),tz=[-5.600-xl,-.6,8.500+xl,-9-xl][role],side=c.sl%2?1:-1;let tu=role===0?me.u+(run.dead?1.500*side:0):role===1?me.u+side*(c.ram<0?1.200+xw:2.700+xw):role===2?me.u:me.u+side*(2.4+xw);if(c.ram<-1.200)c.ram=4+rnd()*4-H2*.3;
 if(wv&&c.ram>=0)tu+=(c.zx||0)*(Math.abs(gap)>12?1.1:.4);const e=gap+tz+(role===0&&c.ram<0?3:0);
 // medium speed: about 230 km/h, a little more when you are badly wanted
 const back=me.v<-.6&&gap>-4&&gap<30;let tv=back?clamp(me.v+clamp(e*.3,-3,3),-7,0):clamp(me.v+clamp(e*.3,-6,13),0,Math.min(62+H2*3,topV()*(1+.03*H2)));
 for(const q of fleet){if(!q.on||q===c)continue;const g=q.z-c.z;if(g>0&&g<16+c.v*.75&&Math.abs(q.u-c.u)<2.350){const s=q.u>c.u?-1:1,a=q.u+s*2.750;tu=Math.abs(a)<EDGE-1.100?a:q.u-s*2.750;if(g<8+(c.v-q.v)*.55)tv=Math.min(tv,q.v)}}
 const a=clamp((tv-c.v)*1.300,-9,7);c.brk=a<-2?.3:Math.max(0,c.brk-dt);c.v=Math.max(back||c.v<-.05?-7:0,c.v+a*dt);c.z+=c.v*dt;tu=clamp(tu,-EDGE+1.100,EDGE-1.100);{const l0=c.lu,w=mix(c.lu,clamp((tu-c.u)*.55,-1,1)*Math.min(4.2,c.v*.2),1-Math.exp(-4*dt));c.lu+=clamp(w-l0,-9*dt,9*dt);c.ln=mix(c.ln||0,clamp(-(c.lu-l0)/dt*.0052,-.085,.085),1-Math.exp(-7*dt))}c.u+=c.lu*dt;
 for(const q of fleet){if(!q.on||q===c)continue;const dz=q.z-c.z,du=q.u-c.u;if(Math.abs(dz)<(q.k.L+c.k.L)/2&&Math.abs(du)<(q.k.W+c.k.W)/2){const rel=Math.abs(c.v-q.v);if(rel>7&&!(c.cool>0)&&!q.wreck){c.cool=1;hitT(c,Math.abs(dz)>3?(dz>0?'front':'rear'):(du>0?'right':'left'),rel*1.300,-Math.sign(du),0);hitT(q,other(q,dz,Math.abs(dz)>3?0:du),rel*1.500,Math.sign(du)*2,rnd()-.5)}c.v=mix(c.v,q.v,.4);const px=(q.k.W+c.k.W)/2-Math.abs(du),pz=(q.k.L+c.k.L)/2-Math.abs(dz),nu=c.u-Math.sign(du||1)*Math.min(px+.05,5*dt);if(px<pz&&Math.abs(nu)<EDGE-1)c.u=nu;else{c.z-=Math.sign(dz||1)*Math.min(pz+.05,9*dt);if(dz>0)c.v=Math.min(c.v,q.v)}}}
 c.tail.material=c.brk>0?mT1:mT0;c.g.position.set(-c.u,0,c.z);c.g.rotation.y=-Math.atan2(c.lu*1.25,Math.max(8,c.v))};
/* ---------- cockpit ---------- */
const cock=new T.Group(),cl={};
{const gT=(()=>{const t=tex(cv(256,256,(g,w,h)=>{grain(g,w,h,96,160);g.globalAlpha=.25;for(let i=0;i<900;i++){g.fillStyle=Math.random()<.5?'#000':'#fff';g.beginPath();g.arc(Math.random()*w,Math.random()*h,.6+Math.random()*1.6,0,7);g.fill()}}),7,7,false);return t})(),mD=mat({color:0x2f3438,roughness:.86,envMapIntensity:.55,bumpMap:gT,bumpScale:1.2,roughnessMap:gT,emissive:0x141d22,emissiveIntensity:0}),mD2=mat({color:0x16191c,roughness:.7,envMapIntensity:.55,bumpMap:gT,bumpScale:1,emissive:0x0c1216,emissiveIntensity:0}),mAl=mat({color:0x8e959a,roughness:.32,metalness:.85}),mL=mat({color:0x1e2225,roughness:.62,envMapIntensity:.6,bumpMap:gT,bumpScale:1.6,emissive:0x10181c,emissiveIntensity:0}),mP=mat({color:0x6b1a15,roughness:.55,bumpMap:gT,bumpScale:1.4});cl.accent=mP;cl.night=v=>{for(const m of [mD,mD2,mL])m.emissiveIntensity=v};
 const A=(g,m,x=0,y=0,z=0,rx=0,ry=0,rz=0,par=cock)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);par.add(o);return o};
 const sweep=(prof,w,bow,m)=>{const n=24,M=prof.length,p=[],ix=[];for(let i=0;i<=n;i++){const x=-w+2*w*i/n,b=(x/w)**2;for(const [z,y] of prof)p.push(x,y+.012*b,z-bow*b)}for(let i=0;i<n;i++)for(let j=0;j<M-1;j++){const a=i*M+j;ix.push(a,a+M,a+1,a+1,a+M,a+M+1)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setIndex(ix);g.computeVertexNormals();m.side=T.DoubleSide;return A(g,m)};
 sweep([[.60,-.9],[.585,-.44],[.60,-.375]],.84,.05,mD2);sweep([[.60,-.375],[.592,-.36],[.598,-.345]],.84,.05,mP);sweep([[.60,-.345],[.612,-.262],[.65,-.222],[.74,-.2],[.95,-.19],[1.35,-.2]],.84,.05,mD);
 const E=-.36;cl.E=E;
 // instrument hood and live cluster
 {const g=new T.CylinderGeometry(.205,.215,.17,28,1,true,-Math.PI/2,Math.PI);g.rotateX(Math.PI/2);g.scale(1,.56,1);mD2.side=T.DoubleSide;A(g,mD2,E,-.232,.64);const bk=new T.CircleGeometry(.2,28,0,Math.PI);bk.scale(1,.56,1);A(bk,mD2,E,-.232,.70,0,Math.PI)}
 cl.cv=cv(512,208,()=>{});cl.tx=new T.CanvasTexture(cl.cv);cl.tx.colorSpace=T.SRGBColorSpace;A(new T.PlaneGeometry(.345,.14),new T.MeshBasicMaterial({map:cl.tx,toneMapped:false}),E,-.21,.588,-.2,Math.PI);
 // centre screen: cars around you
 cl.rv=cv(384,232,()=>{});cl.rt=new T.CanvasTexture(cl.rv);cl.rt.colorSpace=T.SRGBColorSpace;cl.vrt=new T.WebGLRenderTarget(640,386,{type:T.HalfFloatType,samples:4});{const g=new T.Group();A(box(.66,.176,.014),mD2,-.205,-.206,.603,-.2);g.position.set(.018,-.198,.574);g.rotation.set(-.2,Math.PI+.1,0);cock.add(g);cl.scrG=g;A(box(.288,.169,.016),mD2,0,0,-.01,0,0,0,g);A(new T.PlaneGeometry(.272,.153),cl.scr=new T.MeshBasicMaterial({map:cl.vrt.texture}),0,0,.001,0,0,0,g)}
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
 {const g=new T.Group();g.position.set(-.13,.118,.5);g.rotation.set(.1,Math.PI+.3,0);cock.add(g);A(box(.262,.078,.018),mD2,0,0,-.011,0,0,0,g);cl.mir=g;cl.mirG=A(fl(.248,.064),mm,0,0,0,0,0,0,g);A(cyl(.008,.008,.12,8),mD2,0,.08,-.02,0,0,0,g)}
 for(const s of [1,-1]){const g=new T.Group();g.position.set(s*1.0,-.13,.66);g.rotation.set(0,Math.PI+(s>0?.55:-.12),0);cock.add(g);A(box(.2,.12,.05),mD2,0,0,-.028,0,0,0,g);A(fl(.185,.105),mm,0,0,-.002,0,0,0,g)}}
// steering wheels: round sport, flat-bottomed, thin classic, big off-road, yoke; each with the maker's own emblem
const SW={'Tuktuki':{t:'round',r:.18,rim:.012,c:'#1f9a4a'},'Sagar Bus':{t:'big',r:.222,rim:.0145,c:'#b3222f'},'Raja HD':{t:'big',r:.226,rim:.0165,c:'#c98f1a'},'Himal X':{t:'four',r:.19,rim:.017,c:'#5a6a74'},'Shimul':{t:'round',r:.185,rim:.0155,c:'#39454c'},'Tota':{t:'round',r:.18,rim:.016,c:'#1f6b38'},'Jhilik E':{t:'flat',r:.178,rim:.017,c:'#1fb5a8'},'Kestrel GT':{t:'round',r:.182,rim:.0165,c:'#7a1410'},'Zephyr X':{t:'flat',r:.17,rim:.018,c:'#1f7f98',mark:1},'Ridge RS':{t:'round',r:.175,rim:.0185,c:'#1f6b38',mark:1,dish:.03},'Bison V8':{t:'classic',r:.195,rim:.013,c:'#8a5a2b',wood:1},'Ion E':{t:'yoke',r:.18,rim:.0175,c:'#1fb5a8'},'Monarch S':{t:'four',r:.19,rim:.0165,c:'#6a4b8a'},'Yak 4x4':{t:'big',r:.212,rim:.019,c:'#b98a2a'},'Comet 68':{t:'classic',r:.17,rim:.015,c:'#15181a',holes:1,dish:.04},'Aurora One':{t:'flat',r:.178,rim:.017,c:'#6b1a15',mark:1},'Varuna S6':{t:'flat',r:.184,rim:.0175,c:'#1c6f92'}};
let swK=null;const swM={},emT={},swQ=k=>{const q=SW[k.n]||SW['Kestrel GT'];return q.f??=(q.f=1,q.r=Math.max(q.r,q.t==='classic'?.186:.188),q.rim=q.t==='classic'?q.rim:Math.max(q.rim,.0168),q.dish=q.t==='classic'?q.dish||.012:.02,1),q};
const cockWheel=k=>{if(swK===k.n)return;swK=k.n;const q=swQ(k),w=cl.w;for(const o of [...w.children]){o.removeFromParent();o.geometry?.dispose()}
 swM.l??=mat({color:0x1b1e21,roughness:.6,envMapIntensity:.6});swM.d??=mat({color:0x15181b,roughness:.7,envMapIntensity:.5});swM.a??=mat({color:0xaab1b6,roughness:.28,metalness:.85});swM.w??=mat({color:0x6d3a18,roughness:.32,envMapIntensity:.9});const ac=swM[q.c]??=mat({color:new T.Color(q.c),roughness:.5});
 const A=(g,m,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);w.add(o);return o},R0=q.r,d=-(q.dish||.012);
 // every wheel is a full circle: a padded leather rim, metal-edged spokes, a soft airbag cover in the middle
 const pad=PADS.has(k.n),D2=Math.PI/180,Lp=[],Mp=[],Gp=[],accent=q.c,t0=q.t==='flat'||q.t==='yoke'?'twin':q.t,cls=q.t==='classic';
 {const n=112,m=14,p=[],nn=[],ix=[];for(let i=0;i<=n;i++){const a=i/n*Math.PI*2,da=Math.min(Math.abs(wrapA(a-1.18)),Math.abs(wrapA(a+1.18))),th=q.rim*(cls?1:1+.13*Math.exp(-((da/.42)**4))),c=Math.sin(a),h=Math.cos(a);for(let j=0;j<=m;j++){const b=j/m*Math.PI*2,u=Math.cos(b),z=Math.sin(b);p.push(c*(R0+u*th),h*(R0+u*th),z*th*1.06);nn.push(c*u,h*u,z);if(i<n&&j<m){const o=i*(m+1)+j;ix.push(o,o+1,o+m+1,o+1,o+m+2,o+m+1)}}}
  const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(p,3));g.setAttribute('normal',new T.Float32BufferAttribute(nn,3));g.setAttribute('uv',new T.Float32BufferAttribute(p.length/3*2,2));g.setIndex(ix);
  if(q.wood)A(g,swM.w);else{Lp.push([g,'#24282b']);for(let i=0;i<84;i++){const a=i/84*Math.PI*2,rr=R0-q.rim*.74;Lp.push([box(.0078,.0014,.0014),accent,Math.sin(a)*rr,Math.cos(a)*rr,q.rim*.82,0,0,-a+(i%2?.16:-.16)])}
   for(const a of [38,-38,102,-102])Lp.push([new T.TorusGeometry(q.rim*1.075,.0009,6,20),'#0d0f11',Math.sin(a*D2)*R0,Math.cos(a*D2)*R0,0,Math.PI/2,0,0])}}
 if(q.mark)Lp.push([box(.018,q.rim*2.14,q.rim*2.2),accent,0,R0,0]);
 const ext=(pts,dp,bv,hole)=>{const sh=new T.Shape();pts.forEach((v,i)=>{if(!i)sh.moveTo(v[0],v[1]);else if(v.length===4)sh.quadraticCurveTo(v[2],v[3],v[0],v[1]);else sh.lineTo(v[0],v[1])});return new T.ExtrudeGeometry(sh,{depth:dp,bevelEnabled:true,bevelThickness:bv,bevelSize:bv,bevelSegments:3,curveSegments:8})};
 // a spoke that widens toward the hub and into the rim
 const spoke=(a,w0,w1,w2,gr=0)=>{const r0=.03,r1=R0-.012,mid=(r0+r1)*.56,S=k2=>[[-w0-k2,r0],[-w1-k2,mid,-w1-k2,r0+.03],[-w2-k2,r1,-w1-k2,r1-.02],[w2+k2,r1],[w1+k2,mid,w1+k2,r1-.02],[w0+k2,r0,w1+k2,r0+.03]];Lp.push([ext(S(0),.007,.002),'#1b1f22',0,0,d-.001,0,0,-a]);Mp.push([ext(S(.0022),.004,.0012),'#c3cacf',0,0,d-.0025,0,0,-a])};
 if(cls){for(const a of [90,-90,180]){const o=A(box(.03,R0-.04,.007),swM.a,Math.sin(a*D2)*(R0/2),Math.cos(a*D2)*(R0/2),d*.45,0,0,-a*D2);for(let i=0;i<3;i++){const t=.07+i*.034;A(cyl(.0085,.0085,.0095,14),swM.d,Math.sin(a*D2)*t,Math.cos(a*D2)*t,d*.45,Math.PI/2)}}}
 else{for(const s of [1,-1])spoke(s*(t0==='big'?84:93)*D2,.034,t0==='big'?.026:.02,.03);
  if(t0==='big'||t0==='four')for(const s of [1,-1])spoke(s*152*D2,.018,.0115,.018);
  else if(t0==='twin')for(const s of [1,-1])spoke(s*168*D2,.012,.0075,.012);
  else spoke(Math.PI,.026,.015,.024)}
 // airbag cover: a soft shield with a metal ring round the badge
 const hr=cls?.036:t0==='big'?.074:.062;
 if(cls){const hub=new T.SphereGeometry(hr,28,14);hub.scale(1,1,.42);A(hub,swM.d,0,0,d*.3)}
 else{const a=hr*1.16,b=hr*.92,c=hr*.62;Lp.push([ext([[-a,c*.7],[-a*.72,b,-a,b],[a*.72,b],[a,c*.7,a,b],[a*.8,-b*.55],[a*.36,-b*1.12,a*.7,-b*1.1],[-a*.36,-b*1.12],[-a*.8,-b*.55,-a*.7,-b*1.1]],.014,.006),'#1f2427',0,0,d+.004]);
  Lp.push([new T.SphereGeometry(hr*.9,28,12,0,Math.PI*2,0,Math.PI/2),'#1f2427',0,0,d+.021,Math.PI/2,0,0,1.02,.16,.86]);Mp.push([new T.TorusGeometry(.0245,.0016,8,36),'#d5dbdf',0,0,d+.0305]);
  // thumb controls on both sides, gloss black with small lit keys and a metal roller
  for(const s of [1,-1]){const x=s*(hr*1.16+.034);Gp.push([ext([[-.02,.004],[-.012,.017,-.02,.017],[.014,.013],[.02,.004,.02,.012],[.018,-.011],[.01,-.017,.018,-.017],[-.013,-.017],[-.02,-.01,-.02,-.017]],.003,.0015),'#0b0d0f',x,-.003,d+.009]);
   for(let i=0;i<4;i++)Gp.push([box(.0105,.0085,.002),i===1?accent:'#363d42',x+(i%2?.0065:-.0065),i>1?-.0125:.006,d+.0145]);Mp.push([cyl(.0034,.0034,.014,12),'#c3cacf',x,-.0035,d+.0145,0,0,Math.PI/2])}}
 const e=emT[k.n]??=new T.CanvasTexture(cv(128,128,g=>emblem(g,k.n,64,64,62)));e.colorSpace=T.SRGBColorSpace;const em=swM['e'+k.n]??=mat({map:e,transparent:true,roughness:.3,metalness:.3});A(new T.PlaneGeometry(.044,.044),em,0,0,cls?d*.3+hr*.42+.0012:d+.0318);
 if(k.ng>5&&!k.ev&&!pad)for(const s of [1,-1])Mp.push([ext([[-.009,-.04],[-.009,.045],[.012,.052,0,.054],[.009,-.036]],.003,.001),'#8d969c',s*(R0-.05),.045,-.034,0,0,s*-.16,s,1,1]);
 swM.J??=mat({vertexColors:true,roughness:.56,envMapIntensity:.85});swM.JM??=mat({vertexColors:true,roughness:.27,metalness:.82,side:T.DoubleSide});swM.JG??=mat({vertexColors:true,roughness:.2,envMapIntensity:.9});
 for(const [l,m] of [[Lp,swM.J],[Mp,swM.JM],[Gp,swM.JG]])if(l.length)A(join(l),m);
 // the gear paddles of a supercar: two long curved blades behind the wheel, standing out past the rim, pulled with the fingers
 w.userData.pads=null;if(pad&&!k.ev)w.userData.pads=[1,-1].map(s=>{const m=swM['pd'+s]??=mat({color:0x2a3036,metalness:.75,roughness:.3,emissive:0x39c6ff,emissiveIntensity:0}),at=(r,a)=>[s*Math.sin(a*D2)*r,Math.cos(a*D2)*r],band=(r0,r1,a0,a1)=>{const P=[];for(let i=0;i<=14;i++)P.push(at(r1,a0+(a1-a0)*i/14));P.push(at((r0+r1)/2,a1+2.5));for(let i=14;i>=0;i--)P.push(at(r0,a0+(a1-a0)*i/14));P.push(at((r0+r1)/2,a0-2.5));return P};
  const o=A(ext(band(R0-.058,R0+.027,44,122),.008,.0025),m,0,0,-.046),add=(g,mt,x=0,y=0,z=0)=>{const q=new T.Mesh(g,mt);q.position.set(x,y,z);o.add(q);return q},edge=swM.pedge??=mat({color:0xd3d9dd,metalness:.9,roughness:.22}),ink=swM.pink??=mat({color:0xf4f8fa,roughness:.4,emissive:0xffffff,emissiveIntensity:.35});
  add(ext(band(R0+.019,R0+.031,47,119),.012,.0012),edge,0,0,-.002);
  for(const a of [50,109]){const [x,y]=at(R0-.037,a);add(box(.019,.0048,.003),ink,x,y,.0125);if(s>0)add(box(.0048,.019,.003),ink,x,y,.0125)}
  return {o,m,s,t:0,c:at(R0-.02,104)}})};

// cockpits of the big and the small: a wide cab with a big flat wheel, and an open cab with a handlebar
const PVC=(()=>{const base=new Map();let own=null,was=null;const isM=o=>o.isGroup&&o.children.some(q=>q.material===cl.mm),clu=()=>cock.children.find(q=>q.material?.map===cl.tx);
const build=k=>{const g=new T.Group(),E=cl.E,P=[],bus=k.pv==='indian-state-transport-bus',c=Math.abs(k.eye[0]);
 if(k.bar){P.push(...[1,-1].flatMap(s=>[[box(.05,.95,.05),'#e0ac10',s*.6,.02,.72,-.28,0,s*.05]]),[box(1.24,.05,.06),'#e0ac10',0,.36,.6],[box(1.2,.05,.07),'#e0ac10',0,-.34,.83],[box(1.22,.55,.04),'#12813a',0,-.62,.8],[box(1.1,.03,.16),'#15181a',0,-.34,.74],[box(1.3,.035,1.3),'#17191c',0,.43,-.05],
   [cyl(.028,.034,.5,12),'#2a2e31',0,-.62,.5,-.3],[box(.1,.09,.05),'#e8e4da',.3,-.27,.74,0,0,0],[box(.075,.035,.004),'#c8281c',.3,-.25,.713],...[[-.05,'#ff7a1a'],[0,'#ffd84a'],[.05,'#ff7a1a'],[.1,'#ffd84a'],[-.1,'#ffd84a']].map(([x,q])=>[new T.SphereGeometry(.022,10,8),q,x,.31-Math.abs(x)*.12,.57]))}
 else{const w=k.W/2-.06,red=bus?'#7d1620':'#8c2a14';
  P.push([box(w*2,.4,.36),'#24282b',c,-.74,.78],[box(w*2,.035,.4),'#2f3438',c,-.535,.76],[box(w*2,.02,.012),red,c,-.56,.558],...[1,-1].map(s=>[box(.09,1.3,.12),red,c+s*w,-.05,.98,-.06,0,0]),[box(.045,1.05,.05),'#15181a',c,.0,1.02,-.06],[box(w*2+.1,.17,.2),red,c,.5,.92],[box(w*2,.05,1.6),'#cfd0c8',c,.6,.1],[box(w*2,.05,.08),'#15181a',c,-.5,1.02],
   [box(.06,.62,1.7),red,c-w,-.72,.1],[box(.07,.04,1.7),'#15181a',c-w,-.4,.1],[box(.05,.8,.06),red,c-w,.12,-.35],[box(.5,.13,.02),'#15181a',.05,.375,.86,.2],[box(.36,.03,.36),'#1b1e20',c,-.5,.62],[cyl(.014,.018,.5,10),'#15181a',.36,-.62,.36,-.35],[new T.SphereGeometry(.035,14,10),red,.36,-.38,.27],
   ...[0,1,2,3,4,5].map(i=>[box(.03,.05,.012),i===2?'#c8281c':'#d9dde0',.32+i*.055,-.62,.594]));
  if(!bus){// tassels and marigolds along the windscreen
   for(let i=0;i<23;i++){const x=c+(i/22*2-1)*(w-.1);P.push([new T.SphereGeometry(.03,10,8),['#ff7a1a','#ffd84a','#e0245e'][i%3],x,.385,.85],[new T.ConeGeometry(.018,.09,6),['#ffd84a','#e0245e','#1f9a4a'][i%3],x,.325,.85])}}
  else P.push([box(.5,.09,.05),'#0b0d0e',c,.42,.86])}
 const o=new T.Mesh(join(P),mat({vertexColors:true,roughness:.62,envMapIntensity:.6,side:T.DoubleSide}));o.userData.pvc=1;g.add(o);g.position.x=E;return g};
const bar=w=>{for(const o of [...w.children]){o.removeFromParent();o.geometry?.dispose()}const A=(g,m,x=0,y=0,z=0,rx=0,ry=0,rz=0)=>{const o=new T.Mesh(g,m);o.position.set(x,y,z);o.rotation.set(rx,ry,rz);w.add(o)};
 A(cyl(.0125,.0125,.5,12),swM.a,0,0,0,0,0,Math.PI/2);A(box(.13,.07,.05),swM.d,0,.01,-.01);for(const s of [1,-1]){A(cyl(.019,.019,.13,14),swM.l,s*.285,0,0,0,0,Math.PI/2);A(cyl(.024,.024,.012,14),swM.d,s*.218,0,0,0,0,Math.PI/2);A(cyl(.0055,.0055,.15,8),swM.a,s*.27,.042,.004,0,0,Math.PI/2+s*.14);A(box(.05,.035,.04),swM.d,s*.2,.012,.006)}A(cyl(.03,.03,.02,20),swM.a,0,.0,.02,Math.PI/2)};
return k=>{if(was===k.n)return;was=k.n;if(!base.size)for(const o of cock.children)if(o!==HND.rig?.root&&o!==HND.lever&&o!==WIP.g)base.set(o,{v:o.visible,p:o.position.clone(),r:o.rotation.clone(),s:o.scale.clone()});if(own){own.removeFromParent();own.children[0].geometry.dispose();own=null}
 for(const [o,b] of base){o.visible=true;o.position.copy(b.p);o.rotation.copy(b.r);o.scale.copy(b.s)}cl.w.scale.setScalar(1);if(!k.eye)return;
 own=build(k);cock.add(own);const E=cl.E,col=cl.w.parent,D=clu(),c=Math.abs(k.eye[0]);let m=0;
 for(const o of base.keys()){if(o===col){if(k.bar){o.position.set(E,-.272,.56);o.rotation.x=.9;o.children[0].visible=false}else{o.position.set(E,-.385,.48);o.rotation.x=.8;o.children[0].visible=true}continue}if(o===D){if(k.bar){o.position.set(E,-.215,.74);o.scale.setScalar(.62)}else o.position.y=-.315,o.position.z=.66;continue}
  if(isM(o)){const b=base.get(o),s=Math.sign(b.p.x)||1;if(Math.abs(b.p.x)<.5){if(k.bar)o.position.set(E+.0,.25,.56);else o.visible=false;continue}o.position.set(E+(k.bar?s*.8:s>0?2*c+.62:-.62),k.bar?-.02:-.02,k.bar?.8:1.0);if(!k.bar)o.scale.set(1.15,2.2,1);continue}
  o.visible=false}
 if(!col.children[0].visible)base.forEach((b,o)=>{});if(k.bar)bar(cl.w)}})();

const rcam=new T.PerspectiveCamera(20,3.4,.5,4000);
const rr=(g,x,y,w,h,r)=>{g.beginPath();g.roundRect(x,y,w,h,r);g.fill()};
const drawCluster=()=>{const g=cl.cv.getContext('2d'),k=me.m.k,v=Math.round(Math.abs(me.v)*SU()),x=tachMax(k),f=clamp(rpm*k.red/x,0,1),rz=k.ev?1:k.red/x*.93,hot=!k.ev&&rpm>.94,F=(w,z)=>g.font=w+' '+z+'px Saira,sans-serif';
 const bg=g.createLinearGradient(0,0,0,208);bg.addColorStop(0,'#0b1218');bg.addColorStop(1,'#030608');g.fillStyle=bg;g.fillRect(0,0,512,208);
 // rev bar across the top, turning red near the limit
 for(let i=0;i<40;i++){const a=i/40,l=a<f,rd=a>=rz,h=14+a*16;g.fillStyle=l?(rd||hot?'#ff3b28':a>rz*.8?'#ffc43d':'#39c6ff'):(rd?'#4a1712':'#1b2a33');g.fillRect(14+i*12.2,42-h,9,h)}
 g.textBaseline='alphabetic';g.textAlign='center';g.fillStyle='#fff';F(800,88);g.fillText(v,256,136);g.fillStyle='#8fa6b2';F(600,17);g.fillText(UN(),256,158);
 g.fillStyle=hot?'#ff3b28':'#39c6ff';F(800,58);g.fillText(me.v<-.3?'R':k.ev?'D':me.gear,90,122);g.fillStyle='#8fa6b2';F(600,15);g.fillText(k.ev?'ELECTRIC':opt.gbx==1?'MANUAL':'AUTO',90,146);
 g.textAlign='right';g.fillStyle='#fff';F(700,26);g.fillText(k.ev?Math.round(rpm*100)+' %':Math.round(rpm*k.red/50)*50,452,92);g.fillStyle='#8fa6b2';F(600,14);g.fillText(k.ev?'power':'rpm',498,92);
 const bar=(y,lab,q,c)=>{g.textAlign='left';g.fillStyle='#8fa6b2';F(600,14);g.fillText(lab,366,y);g.fillStyle='#1b2a33';g.fillRect(430,y-11,68,11);g.fillStyle=c;g.fillRect(430,y-11,68*clamp(q,0,1),11)};bar(118,'Throttle',me.thr?1:0,'#5fd67a');bar(138,'Brake',me.brk?1:0,'#ff4a2e');bar(158,'Nitro',me.nos,'#39c6ff');
 g.fillStyle='#16222a';g.fillRect(14,172,484,1.5);const d=new Date();g.textAlign='left';g.fillStyle='#dfe8ec';F(600,17);g.fillText(String(d.getHours()).padStart(2,'0')+':'+String(d.getMinutes()).padStart(2,'0'),16,196);g.textAlign='center';g.fillText(k.n,256,196);g.textAlign='right';g.fillText(HW.on?(Math.max(0,me.s)/1000).toFixed(1)+' km':'',498,196);
 if(me.lt){g.fillStyle=me.lt===2?'#4d8dff':'#5fd67a';g.beginPath();g.arc(158,104,9,Math.PI/2,Math.PI*1.5);g.fill();for(let i=0;i<4;i++)g.fillRect(163,96+i*5,12,2.5)}if(cl.tvP){g.fillStyle='#050a0e';g.fillRect(0,44,512,164);g.textAlign='center';g.fillStyle='#fff';F(800,66);g.fillText(v,328,126);g.fillStyle='#8fa6b2';F(600,17);g.fillText(UN(),328,152);g.fillStyle=hot?'#ff3b28':'#39c6ff';F(800,58);g.fillText(me.v<-.3?'R':k.ev?'D':me.gear,424,122);g.fillStyle='#8fa6b2';F(600,14);g.fillText(k.ev?'EV':opt.gbx==1?'MANUAL':'AUTO',424,146);g.fillStyle='#1b2a33';g.fillRect(280,176,170,9);g.fillStyle='#39c6ff';g.fillRect(280,176,170*clamp(me.nos,0,1),9)}cl.tx.needsUpdate=true};
const drawRadar=()=>{const g=cl.rv.getContext('2d');g.fillStyle='#071318';g.fillRect(0,0,384,232);g.fillStyle='#16282f';g.fillRect(24,0,150,232);g.setLineDash([14,12]);g.strokeStyle='#6f868d';g.lineWidth=2;for(const u of [-3.6,0,3.6]){g.beginPath();g.moveTo(99+u*9,0);g.lineTo(99+u*9,232);g.stroke()}g.setLineDash([]);for(const c of fleet)if(c.on){const y=186-(c.z-me.s)*1.35;if(y<-20||y>250)continue;g.fillStyle=c.pol?(Math.sin(clock*12)>0?'#ff3b28':'#3f7bff'):c.dir<0?'#ff6a4d':'#c9d6d9';rr(g,99+c.u*9-c.k.W*4.5,y-c.k.L*2,c.k.W*9,c.k.L*4,3)}g.fillStyle='#5fe0ff';rr(g,99+me.u*9-9,177,18,19,4);
 g.textAlign='left';g.textBaseline='alphabetic';const t=(l,v,y)=>{g.fillStyle='#8fa6ad';g.font='600 18px Saira,sans-serif';g.fillText(l,200,y);g.fillStyle='#fff';g.font='700 32px Saira,sans-serif';g.fillText(v,200,y+31)};t('Distance',(Math.max(0,me.s)/1000).toFixed(2)+' km',34);t('Overtakes',run.over,106);t('Coins',run.coins|0,178);cl.rt.needsUpdate=true};

const NAV=(()=>{const Q=[];let end=0,X=0,Y=0,Hd=0,trail=[],dest=0,at=3000,t=0,seed=7;const rr=()=>(seed=(seed*16807)%2147483647)/2147483647;
 const KM=[3000,7000,12000],places=()=>{const l=(TH3[opt.loc]?.signs||[]).slice(0,3).map(a=>String(a[0]));return l.length===3?l:['Aaru City','Harbour Road','Airport']};
 // the bends of the road are planned ahead, so the map shows the road that is really coming
 const grow=s=>{while(end<s+3200){const L=260+rr()*420;Q.push([end,end+L,rr()<.3?0:(rr()-.5)*.0042]);end+=L}};
 const reset=()=>{Q.length=0;seed=1+Math.floor(Math.random()*1e9);end=350;Q.push([-1e9,350,0]);X=Y=Hd=0;trail=[];dest=0;at=KM[0];grow(0)};
 const next=s=>{grow(s);while(Q.length>1&&Q[0][1]<=s)Q.shift();return [Q[0][1],Q[0][2]]};
 const turned=s=>{Q.length=0;Q.push([-1e9,s+350,0]);end=s+350;grow(s);Hd+=Math.PI};
 const pick=i=>{dest=i;at=me.s+KM[i];ui()};
 const move=(ds,k)=>{X+=Math.sin(Hd)*ds;Y+=Math.cos(Hd)*ds;Hd+=k*ds;const l=trail[trail.length-1];if(!l||Math.hypot(X-l[0],Y-l[1])>14){trail.push([X,Y]);if(trail.length>60)trail.shift()}};
 const ahead=()=>{const p=[[X,Y,Hd,me.s]];let x=X,y=Y,h=Hd,s=me.s,k=cur;for(let i=0;i<110&&s<at;i++){const q=Q.find(a=>a[1]>s),w=q?q[2]:0;k=mix(k,w,.35);h+=k*24;x+=Math.sin(h)*24;y+=Math.cos(h)*24;s+=24;p.push([x,y,h,s])}return p};
 const guide=()=>{const left=at-me.s,q=Q.find(a=>a[0]>me.s+20&&Math.abs(a[2])>.0007),d=q?q[0]-me.s:1e9;if(left<450)return {k:'pin',t:'Arriving soon',d:left};if(d<900)return {k:q[2]>0?'r':'l',t:q[2]>0?'Bend right':'Bend left',d};return {k:'s',t:'Go straight',d:Math.min(left,q?d:left)}};
 const dist=m=>m<950?Math.max(0,Math.round(m/10)*10)+' m':(m/1000).toFixed(1)+' km',mins=()=>Math.max(1,Math.ceil((at-me.s)/Math.max(me.v,16)/60))+' min';
 const ICON={s:'M12 20V5M6 11l6-6 6 6',r:'M6 20v-7q0-4 4-4h8M13 4l5 5-5 5',l:'M18 20v-7q0-4-4-4H6M11 4 6 9l5 5',pin:'M12 21s7-6.500 7-12a7 7 0 0 0-14 0c0 5.500 7 12 7 12zM12 11.500a2.500 2.500 0 1 0 0-5 2.500 2.500 0 0 0 0 5'};
 // the moving map: heading up, the real road ahead in blue, side streets in grey
 const map=(g,w,h,o={})=>{const sc=o.sc||.34,cx=w/2,cy=h*.76,lw=o.lw||1;g.save();g.beginPath();g.rect(0,0,w,h);g.clip();g.fillStyle='#101a21';g.fillRect(0,0,w,h);const c=Math.cos(Hd),s=Math.sin(Hd),P=p=>{const dx=p[0]-X,dy=p[1]-Y;return [cx+(dx*c-dy*s)*sc,cy-(dx*s+dy*c)*sc]},A=ahead();
  g.lineCap=g.lineJoin='round';g.strokeStyle='#33434d';g.lineWidth=5*lw;
  // side streets sit at fixed points of the road, so they pass by as you drive
  for(const p of A){const n=Math.floor(p[3]/24);if(n%7)continue;const z=Math.abs(Math.sin(n*12.9898)*43758.5)%1,L=140+z*420,a=p[2]+Math.PI/2+(z-.5)*.5;for(const d of z<.35?[1]:z<.7?[-1]:[1,-1]){const e=[p[0]+Math.sin(a)*L*d,p[1]+Math.cos(a)*L*d];g.beginPath();g.moveTo(...P(p));g.lineTo(...P(e));g.stroke();if(z>.5){const q=[(p[0]+e[0])/2,(p[1]+e[1])/2],b=a+1.57;g.beginPath();g.moveTo(...P(q));g.lineTo(...P([q[0]+Math.sin(b)*170,q[1]+Math.cos(b)*170]));g.stroke()}}}
  const line=(l,col,wd)=>{g.strokeStyle=col;g.lineWidth=wd*lw;g.beginPath();l.forEach((p,i)=>{const q=P(p);i?g.lineTo(...q):g.moveTo(...q)});g.stroke()};
  if(trail.length>1)line([...trail,[X,Y]],'#4b5d68',11);line(A,'#0c3f8f',14);line(A,'#3d8bff',9);
  const e=A[A.length-1];if(e[3]>=at-30){const [x,y]=P(e);g.fillStyle='#ff4a2e';g.beginPath();g.arc(x,y-14,9,0,7);g.fill();g.beginPath();g.moveTo(x-7,y-9);g.lineTo(x,y+3);g.lineTo(x+7,y-9);g.fill();g.fillStyle='#fff';g.beginPath();g.arc(x,y-14,3.5,0,7);g.fill()}
  for(const f of fleet)if(f.on&&f.pol){const k=f.z-me.s;if(k<-60||k>500)continue;const [x,y]=P(A[clamp(Math.round(k/24),0,A.length-1)]);g.fillStyle=Math.sin(clock*12)>0?'#ff3b28':'#3f7bff';g.beginPath();g.arc(x,y,6,0,7);g.fill()}
  g.translate(cx,cy);g.scale(lw,lw);g.fillStyle='#fff';g.beginPath();g.moveTo(0,-15);g.lineTo(11,12);g.lineTo(0,6);g.lineTo(-11,12);g.closePath();g.fill();g.fillStyle='#3d8bff';g.beginPath();g.moveTo(0,-9);g.lineTo(6.5,7);g.lineTo(0,3);g.lineTo(-6.5,7);g.closePath();g.fill();g.restore()};
 const icon=(g,k,x,y,z,col)=>{g.save();g.translate(x,y);g.scale(z/24,z/24);g.strokeStyle=col;g.lineWidth=2.6;g.lineCap=g.lineJoin='round';g.stroke(new Path2D(ICON[k]));g.restore()};
 // the screen in the middle of the dashboard
 const dash=()=>{const g=cl.rv.getContext('2d'),G=guide();map(g,384,232);g.fillStyle='#0b5a3c';rr(g,6,6,172,58,8);const F=z=>g.font=z+' Saira,"Noto Sans Arabic","Noto Sans JP",sans-serif';icon(g,G.k,12,13,44,'#fff');g.textAlign='left';g.textBaseline='alphabetic';g.fillStyle='#fff';F('700 26px');g.fillText(dist(G.d),62,34);F('600 15px');g.fillText(G.t,62,54);
  g.fillStyle='#0a1116e8';g.fillRect(0,196,384,36);g.fillStyle='#fff';F('700 19px');g.fillText(places()[dest],10,220,170);g.textAlign='right';g.fillStyle='#7fe0a4';g.fillText(mins()+'   '+dist(at-me.s),374,220);
  if(STEREO.on){g.fillStyle='#0a1116d8';rr(g,206,6,172,30,8);g.fillStyle='#fff';F('600 14px');g.textAlign='left';g.fillText(STEREO.title||'',216,26,152)}cl.rt.needsUpdate=true};
 // the card on the driving screen, and the large map behind it
 let el,pan,cvs,lk='';const ui=()=>{if(!pan||pan.hidden)return;pan.querySelectorAll('[data-d]').forEach((b,i)=>{b.setAttribute('aria-pressed',i===dest);b.firstChild.textContent=places()[i];b.lastChild.textContent=(KM[i]/1000)+' km'})};
 const init=()=>{el=$('nav');pan=$('navP');cvs=$('navC');el.addEventListener('pointerdown',e=>{if(document.body.dataset.hudedit)return;e.stopPropagation();pan.hidden=!pan.hidden;$('muP').hidden=true;ui()});pan.addEventListener('pointerdown',e=>e.stopPropagation());pan.onclick=e=>{const b=e.target.closest('button');if(!b)return;if(b.dataset.d)pick(+b.dataset.d);else pan.hidden=true}};
 const tick2=d=>{if((t-=d)>0)return;t=.12;const show=HW.on&&!run.dead&&!run.busted;el.hidden=!show;if(!show){pan.hidden=true;return}
  if(me.s>=at){say('Arrived: '+places()[dest],2.6);run.coins=(run.coins||0)+50;dest=(dest+1)%3;at=me.s+KM[dest];ui()}
  const G=guide();if(lk!==G.k){lk=G.k;el.querySelector('path').setAttribute('d',ICON[G.k])}txt($('nvD'),dist(G.d));txt($('nvR'),G.t);txt($('nvT'),places()[dest]);txt($('nvK'),dist(at-me.s)+' · '+mins());if(!pan.hidden){const g=cvs.getContext('2d');map(g,cvs.width,cvs.height,{sc:.42,lw:1.5})}};
 return {reset,next,move,turned,dash,tick:tick2,init,get dest(){return dest},get left(){return at-me.s},pick,places,Q}})();window.__nav=NAV;
/* ---------- run ---------- */
let on=false,run={},cur=0,want=0,nextB=0,head=0,tick=0,cam0=0,slide0=0;
const H=c=>c.k.W/2;
const clean=c=>{if(c.fire)BURN.free(c);c.hot=0;if(c.lod)FAR.set(c,false);d1Clean(c);if(c.dm)DMG.mend(c.body);c.dm=null;c.rec=null;c.wreck=false;c.ut=null;c.cool=0;c.out=false;c.ask=0;c.fl=0;if(c.hn){c.hn.stop();c.hn=null}c.head.visible=c.tail.visible=true;c.head.userData.gone=c.tail.userData.gone=false;c.bl[0].visible=c.bl[1].visible=false};
const spawn=(c,first)=>{const two=opt.way;for(let tr=0;tr<6;tr++){let l=Math.floor(rnd()*4);if(c.t===6)l=TH3[opt.loc].mix?Math.floor(rnd()*2):0;else if(c.t===4||c.t===5)l=two?0:Math.floor(rnd()*2);const wr=D3.wrong(),rh=E1.rh();if(wr&&(c.t===6||c.t===4||c.t===5))l=3-l;const dir=wr||two&&l>1?-1:1;if(rh)l=3-l;const z=me.s+(first?55+rnd()*560:(dir<0?420:300)+rnd()*330);
  if(fleet.some(q=>q.on&&q!==c&&(Math.abs(q.z-z)<(q.lane===l?26+q.k.L:0))))continue;if(fleet.filter(q=>q.on&&q!==c&&(q.dir>0||wr)&&Math.abs(q.z-z)<20).length>(two?0:1))continue;
  Object.assign(c,{on:true,lane:l,to:l,dir,z,u:LANE[l],lu:0,v0:dir*(c.t===6?12+rnd()*2:two?18+rnd()*7:[17,20,24,28][wr!==rh?3-l:l]+rnd()*4-(c.t>3?3:0)),rel:z-me.s,sig:0,sigT:0,think:2+rnd()*6,brk:0,done:false});clean(c);c.v=c.v0;c.g.visible=true;return}};
const apart=()=>{const L=fleet.filter(c=>c.on),w=c=>c.block?c.k.L:c.k.W,l=c=>c.block?c.k.W:c.k.L;for(let k=0;k<2;k++)for(let i=0;i<L.length;i++)for(let j=i+1;j<L.length;j++){const a=L[i],b=L[j],dz=b.z-a.z,pz=(l(a)+l(b))/2-Math.abs(dz);if(pz<=0)continue;const du=b.u-a.u,px=(w(a)+w(b))/2-Math.abs(du);if(px<=0||a.block&&b.block)continue;
 // the one behind gives way, or a police car slides across
 const m=a.block?b:b.block?a:a.pol&&!b.pol?a:b.pol&&!a.pol?b:dz>0?a:b,o=m===a?b:a,su=Math.sign(m.u-o.u||1),nu=m.u+su*(px+.04);if(px<pz&&Math.abs(nu)<EDGE-1)m.u=m.pol&&!m.block?m.u+su*Math.min(px+.04,.09):nu;else m.z+=Math.sign(m.z-o.z||-1)*Math.min(pz+.04,m.pol&&!m.block?.15:99);m.g.position.x=-m.u;m.g.position.z=m.z}};
/* Speed breakers and road humps. Their place is fixed on the land (not on the car), so they are still there after
   you turn round. The road surface under a car has a height and a slope; when the road falls away faster than
   gravity pulls the car down, the car is in the air. */
const BUMP=(()=>{const W=EDGE-.05,TY=[{h:.15,L:3.2,k:.95},{h:.52,L:13,k:1}],pool=[];let made=0;
 const hs=k=>{const x=Math.sin(k*127.1+3.7)*43758.5453;return x-Math.floor(x)},at=k=>{const g=300+k*430+hs(k)*160;return Math.abs(g)<170?null:g},ty=k=>((k%3)+3)%3===2?1:0;
 const sg=()=>WG.rotation.y?-1:1,C=()=>-sg()*WG.position.z,near=g=>{const k=Math.round((g-380)/430);let b=null,d=1e9;for(let i=k-1;i<=k+1;i++){const a=at(i);if(a!=null&&Math.abs(a-g)<d){d=Math.abs(a-g);b=i}}return [b,d]};
 // height of the road at s, and its slope along s
 const prof=z=>{const G0=C()+sg()*z,[k,d]=near(G0);if(k==null)return [0,0];const t=TY[ty(k)],x=G0-at(k),H=t.L/2;if(d>=H)return [0,0,t];if(ty(k)){const R=3.6,q=(H-Math.abs(x))/R;if(q>=1)return [t.h,0,t];return [t.h*(.5-.5*Math.cos(Math.PI*q)),-Math.sign(x)*sg()*t.h*Math.PI/2/R*Math.sin(Math.PI*q),t]}
  const a=Math.PI*(x/H);return [t.h*(.5+.5*Math.cos(a)),-t.h*.5*Math.PI/H*Math.sin(a)*sg(),t]};
 const geo=T0=>{const n=T0?40:18,t=TY[T0],P=[],U=[],I=[],X=[[-W,0],[-W+.16,1],[W-.16,1],[W,0]];for(let i=0;i<=n;i++){const x=(i/n-.5)*t.L,H=t.L/2;let y;if(T0){const q=(H-Math.abs(x))/3.6;y=q>=1?t.h:t.h*(.5-.5*Math.cos(Math.PI*q))}else y=t.h*(.5+.5*Math.cos(Math.PI*x/H));for(const [a,f] of X){P.push(a,y*f+.022,x);U.push((a+W)/(2*W),i/n)}}
  for(let i=0;i<n;i++)for(let j=0;j<3;j++){const a=i*4+j,b=a+4;I.push(a,b,a+1,a+1,b,b+1)}const g=new T.BufferGeometry();g.setAttribute('position',new T.Float32BufferAttribute(P,3));g.setAttribute('uv',new T.Float32BufferAttribute(U,2));g.setIndex(I);g.computeVertexNormals();if(g.attributes.normal.getY(6)<0){g.setIndex(I.map((_,i)=>I[i-i%3+2-i%3]));g.computeVertexNormals()}return g};
 const dirt=(g,w,h,n)=>{for(let i=0;i<n;i++){const v=Math.random()<.5?0:150;g.fillStyle=`rgba(${v},${v},${v},${Math.random()*.16})`;g.fillRect(Math.random()*w,Math.random()*h,1+Math.random()*3,1+Math.random()*3)}for(const x of [.12,.21,.33,.42,.58,.67,.79,.88]){const q=g.createLinearGradient(w*(x-.02),0,w*(x+.02),0);q.addColorStop(0,'rgba(10,10,10,0)');q.addColorStop(.5,'rgba(10,10,10,.42)');q.addColorStop(1,'rgba(10,10,10,0)');g.fillStyle=q;g.fillRect(w*(x-.02),0,w*.04,h)}};
 const mats=()=>[tex(cv(2048,256,(g,w,h)=>{for(let i=0;i<28;i++){g.fillStyle=i%2?'#1b1c1d':'#d9a514';g.fillRect(i*w/28,0,w/28+1,h);g.fillStyle='#0008';g.fillRect(i*w/28,0,2,h);g.fillStyle='#0b0b0b';for(const y of [.3,.7]){g.beginPath();g.arc((i+.5)*w/28,h*y,5,0,7);g.fill()}}dirt(g,w,h,5200)})),
   tex(cv(2048,1024,(g,w,h)=>{g.fillStyle='#46474a';g.fillRect(0,0,w,h);for(let i=0;i<26000;i++){const v=40+Math.random()*70|0;g.fillStyle=`rgba(${v},${v},${v+2},.55)`;g.fillRect(Math.random()*w,Math.random()*h,2,2)}g.fillStyle='#dcdcd6';for(let i=0;i<16;i++)for(const s of [0,1]){const x=(i+.5)*w/16,a=w/16*.36,y0=s?h-14:14,y1=s?h*.75:h*.25;g.beginPath();g.moveTo(x-a,y0);g.lineTo(x+a,y0);g.lineTo(x,y1);g.fill()}dirt(g,w,h,9000)}))].map((t,i)=>{t.anisotropy=8;return mat({map:t,roughness:i?.93:.82,envMapIntensity:.5,side:T.DoubleSide})});
 const sign=()=>{const us=opt.country==='us',t=tex(cv(256,256,(g,w)=>{g.clearRect(0,0,w,w);g.lineJoin='round';if(us){g.translate(128,128);g.rotate(Math.PI/4);g.fillStyle='#111';g.fillRect(-84,-84,168,168);g.fillStyle='#f5c21a';g.fillRect(-78,-78,156,156);g.rotate(-Math.PI/4);g.translate(-128,-128)}else{g.beginPath();g.moveTo(128,18);g.lineTo(244,222);g.lineTo(12,222);g.closePath();g.fillStyle='#fff';g.fill();g.lineWidth=22;g.strokeStyle='#c4161c';g.stroke()}
   g.fillStyle='#111';g.beginPath();const y=us?158:190,x0=us?70:66;g.moveTo(x0,y);g.lineTo(x0+12,y);g.bezierCurveTo(106,y,106,y-42,128,y-42);g.bezierCurveTo(150,y-42,150,y,256-x0-12,y);g.lineTo(256-x0,y);g.lineTo(256-x0,y+12);g.lineTo(x0,y+12);g.fill()}));t.anisotropy=8;return mat({map:t,alphaTest:.5,roughness:.5,envMapIntensity:.6})};
 const make=()=>{made=1;const M=mats(),g=[geo(0),geo(1)],P=new T.PlaneGeometry(.95,.95),bk=mat({color:0x7d8488,roughness:.6,metalness:.5}),post=new T.CylinderGeometry(.035,.035,2.7,8),sm=sign();
  for(let i=0;i<4;i++){const G=new T.Group(),a=g.map((q,j)=>{const o=new T.Mesh(q,M[j]);o.receiveShadow=true;o.castShadow=false;o.frustumCulled=false;G.add(o);return o}),L=[];for(const x of [1,-1])for(const e of [1,-1])L.push({x:x*(EDGE+.95),z:e*34,r:e>0?0:Math.PI});
   G.add(inst(P,sm,L.map(q=>({...q,y:2.45})),0),inst(P,Object.assign(bk,{}),[],0),inst(post,bk,L.map(q=>({...q,z:q.z-Math.sign(q.z)*.05,y:1.35})),1));G.visible=false;G.userData.a=a;G.userData.sm=G.children[2];WG.add(G);pool.push(G)}};
 let cc='';const lay=()=>{if(!opt.bmp){for(const G of pool)G.visible=false;return}if(!made)make();if(cc!==opt.country){const m=sign();for(const G of pool)G.userData.sm.material=m;cc=opt.country}const g=C()+sg()*me.s,k0=Math.floor((g-300)/430)-1;for(let i=0;i<4;i++){const k=k0+i,G=pool[((k%4)+4)%4],a=at(k);G.visible=a!=null;if(a!=null){G.position.z=a;G.userData.a[0].visible=!ty(k);G.userData.a[1].visible=!!ty(k)}}};
 const touch=(c,p)=>{const j=c===me;if(!j){return}const T2=c.hT;hit=Math.max(hit,clamp(.12+p*.09,0,.75));thud(clamp(.2+p*.1,0,1));buzz(20+p*10);c.m.pv+=clamp(p*.28,0,1.6);if(T2>.3){const n=Math.round(T2*100)*10;run.score+=n;run.coins+=n/60;run.jump=Math.max(run.jump||0,T2);pop('Jump  '+T2.toFixed(1)+' s  +'+n,1.1)}
  for(let i=0;i<Math.min(14,4+p*2);i++)puff.add(-c.u+(rnd()-.5)*1.8,.15,c.s+(rnd()-.5)*3.5,(rnd()-.5)*2,.6+rnd(),c.v*.45,.45,.9,[.62,.6,.57],.3)};
 const ride=(c,z,v,dt,K)=>{if(!opt.bmp){c.hy=c.hv=c.hp=0;c.fl=false;return}const n=clamp(Math.ceil(Math.abs(v)*dt/.11),1,16),e=dt/n;let z0=z-v*dt;for(let i=0;i<n;i++){z0+=v*e;const [y,sl,t]=prof(z0);c.hv=(c.hv||0)-12.5*e;c.hy=(c.hy||0)+c.hv*e;const gv=clamp(sl*v*K*(t?.k||1),-9,6.4);if(c.hy<=y){if((c.hT||0)>.13)touch(c,gv-c.hv);c.hy=y;c.hv=gv;c.hT=0;c.fl=false}else{c.hT=(c.hT||0)+e;c.fl=c.hy-y>.05&&c.hT>.05}}
  const w=1.35+(c.k.xl||0),ps=c.fl?clamp(c.hv/Math.max(16,Math.abs(v)),-.13,.2)*Math.sign(v||1):(prof(z+w)[0]-prof(z-w)[0])/(2*w);c.hp=mix(c.hp||0,Math.atan(ps),1-Math.exp(-(c.fl?4:20)*dt));if(!c.fl&&Math.abs(c.hp)<.0004)c.hp=0};
 return {lay,prof,reset(){me.hy=me.hv=me.hp=me.hT=0;me.fl=false},next(z){const g=C()+sg()*z;for(let i=0;i<6;i++){const k=Math.floor((g-300)/430)+i*sg(),a=at(k);if(a!=null&&(a-g)*sg()>5)return [(a-g)*sg(),ty(k)]}return [999,0]},
  mine(dt){ride(me,me.s,me.dr?me.v:me.v,dt,1);const bl=me.m.blob??=me.m.g.children.find(o=>o.material===mBlob);const up=Math.max(0,me.hy-prof(me.s)[0]);if(bl)bl.position.y=.05-up;if(me.m.lampG)for(const o of me.m.lampG.children)if(o.userData.road){o.position.y=o.userData.road-up;o.material.opacity=(o.userData.road<.014?.85:1)*clamp(1-up*.45,.15,1)}},
  fleet(dt){for(const c of fleet){if(!c.on||c.wreck)continue;if(Math.abs(c.z-me.s)<170){ride(c,c.z,c.v||0,dt,c.pol?1:.42);c.g.position.y=c.hy;c.g.rotation.x=-c.hp;c.g.rotation.z=c.pol&&!run.caught&&!run.dead?c.ln||0:0}else if(c.hy||c.hp){c.hy=c.hp=c.hv=0;c.g.position.y=0;c.g.rotation.x=0}}}}})();
const BURN=(()=>{const pool=[];let char=null,rv=0;
 const free=q=>{const f=q.fire;q.fire=null;q.hot=0;if(!f)return;f.b.car=null;f.b.o.visible=false;f.b.o.removeFromParent();if(f.mats)q.body.forEach((o,i)=>{o.material=f.mats[i]})};
 const get=()=>{let b=pool.find(x=>!x.car);if(!b){if(pool.length<4)pool.push(b=FIRE.blaze());else{b=pool.reduce((a,x)=>x.t>a.t?x:a);free(b.car)}}return b};
 const light=q=>{const b=get();b.car=q;b.t=0;b.u.on.value=0;b.o.position.set(0,0,Math.max(0,q.k.L/2-2.1));b.o.scale.set(q.k.W/1.8,Math.max(1,q.k.H/1.5),1);q.g.add(b.o);b.o.visible=true;q.fire={b,t:0};if(q.lod)FAR.set(q,false);hitT(q,q.dir<0?'rear':'front',14,0,0);run.score+=300;pop('Burned  +300',1.1);if(q.pol)heatUp(.35)};
 const step=dt=>{FIRE.tick();const L=EXH[opt.car];
  if(L&&me.boost&&!run.dead&&!run.caught){const tail=me.s+L[0][2],um=me.u-L.reduce((a,e)=>a+e[0],0)/L.length;for(const q of fleet){if(!q.on||q.fire||q.block)continue;const d=tail-(q.z+q.k.L/2);if(d<-.8||d>4.5||Math.abs(q.u-um)>(q.k.W+1.3)/2)continue;q.hot=(q.hot||0)+dt*(1.7-d*.27);if(q.hot>.3&&Math.random()<dt*20)puff.add(-q.u+(rnd()-.5),.9,q.z+q.k.L/2-.4,(rnd()-.5)*.6,1.2,q.v*.6,.35,.9,[.2,.19,.18],.35);if(q.hot>1)light(q)}}
  for(const q of fleet){if(q.hot&&!q.fire)q.hot=Math.max(0,q.hot-dt*.12);const f=q.fire;if(!f)continue;if(!q.on){free(q);continue}f.t+=dt;f.b.t=f.t;f.b.u.on.value=clamp(f.t/.7,0,1)*(f.t>16?clamp(1-(f.t-16)/8,.0,1):1);f.b.u.len.value=1.35/(1+Math.abs(q.v)/45);
   if(f.t>1.3&&!q.wreck)hitT(q,q.dir<0?'rear':'front',30,(rnd()-.5)*2.4,(rnd()-.5)*.7);
   if(f.t>2&&!f.mats){f.mats=q.body.map(o=>o.material);char??=mat({color:0x0d0b0a,roughness:.96,metalness:.05,side:T.DoubleSide});for(const o of q.body)o.material=char}
   if(Math.abs(q.z-me.s)<200&&Math.random()<dt*15){const k=.05+rnd()*.05;puff.add(-q.u+(rnd()-.5)*.9,1.7,q.z+rnd()*1.4,(rnd()-.5)*.5,2+rnd(),q.v*.35,1.5+rnd(),2.3,[k,k,k],.5)}}};
 return {step,free,light}})();
const traffic=dt=>{traffic0(dt);apart();BUMP.fleet(dt)};
const traffic0=dt=>{police(dt);let n=0;const cap=Math.round([0,.5,1,1.6][opt.tra]*(opt.mode===3?.7:1)*(TH3[opt.loc].mix?1.3:1)*(Math.min(22,(opt.way?9:11)+me.s/450+(opt.diff||0)*2)));for(const c of fleet){if(c.pol)continue;if(c.on&&(c.z<me.s-95||c.z>me.s+980)){c.on=false;c.g.visible=false}if(c.on)n++}
 if(n<cap){const f=fleet.filter(c=>!c.on&&!c.pol);if(f.length&&rnd()<dt*5)spawn(E1.pick(f))}
 for(const c of fleet){if(!c.on)continue;c.cool=Math.max(0,(c.cool||0)-dt);if(c.dm){const w=c.g.localToWorld(V.set(0,.9,c.k.L/2-.5));DMG.smoke(c,w,{x:0,z:c.v},dt)}if(c.wreck){slide(c,dt);continue}if(c.pol){cop(c,dt);continue}if(c.limp){limpStep(c,dt);continue}let tv=c.v0*c.dir,gap=1e9,lead=0;const see=(u,z,v,L)=>{const g=(z-c.z)*c.dir-(L+c.k.L)/2;if(g>-1&&g<gap&&Math.abs(u-c.u)<1.9){gap=g;lead=v*c.dir}};for(const q of fleet)if(q!==c&&q.on&&q.dir===c.dir)see(q.u,q.z,q.v,q.k.L);see(me.u,me.s,me.v,4.5+2*(me.k.xl||0));
  const sp=c.v*c.dir;if(gap<8+sp*1.300)tv=Math.min(tv,Math.max(0,lead+(gap-6)*.45));const a=clamp((tv-sp)*1.500,-8,2);c.brk=a<-1.200?.35:Math.max(0,c.brk-dt);c.v+=a*c.dir*dt;c.z+=c.v*dt;
  {const g=(me.s-c.z)*c.dir,cl=Math.abs(me.u-c.u);if(c.dir>0){if(g>0&&g<18&&cl<1.900&&c.v>me.v+3)SFX.honk(c,.35+rnd()*.7);if(gap<16&&lead<4&&sp>3&&rnd()<dt*.8)SFX.honk(c,.6+rnd()*.8)}else if(g>0&&g<110&&cl<2.300&&me.v>8){SFX.honk(c,1.300);c.fl=1}
   // your horn or high beam asks the car ahead to move over; a siren behind does too
   c.ask=(c.ask||0);const beg=c.dir>0&&g<-3&&g>-48&&cl<2&&(SFX.on||me.flash>0);c.ask=beg?c.ask+dt:Math.max(0,c.ask-dt*.4);if(c.ask>.45&&!c.sig&&c.dir>0){c.ask=-1.500;const l=[c.lane-1,c.lane+1].filter(l=>l>=(opt.way&&E1.rh()?2:0)&&l<(opt.way&&!E1.rh()?2:4)&&clear2(c,l));if(l.length&&c.t!==4&&c.t!==5||l.length&&rnd()<.5){c.to=l[0];c.sig=Math.sign(c.to-c.lane);c.sigT=.35;c.think=5}else c.v0+=2.500}}
  {const n=Math.abs(c.z-me.s)<60;if(c.sh!==n){c.sh=n;c.g.children[0].castShadow=c.g.children[1].castShadow=n}FAR.set(c,!c.wreck&&!c.limp&&!c.dm&&Math.hypot(c.z-cam.position.z,0)>(opt.q>1?120:opt.q?85:48))}c.think-=dt;if(c.think<0&&!c.sig){c.think=3+rnd()*7;const s=rnd()<.5?1:-1,l=c.lane+s;if(c.t<4&&l>=0&&l<4&&(!opt.way||(c.dir>0!==E1.rh()?l<2:l>1))&&(gap<45||rnd()<.35)&&clear2(c,l)){c.sig=s;c.sigT=1.500;c.to=l}}
  if(c.sig){c.sigT-=dt;if(c.sigT<0){if(c.lane!==c.to&&!clear2(c,c.to)&&Math.abs(c.u-LANE[c.lane])<.3){c.sig=0;c.to=c.lane}else c.lane=c.to}}const d=LANE[c.lane]-c.u;c.lu=mix(c.lu,clamp(d*1.100,-1.700,1.700),1-Math.exp(-3*dt));c.u+=c.lu*dt;if(c.sig&&c.sigT<0&&Math.abs(d)<.15)c.sig=0;
  const b=c.sig&&(clock*2.6%1)<.55;c.bl[0].visible=!!b&&c.sig*c.dir>0;c.bl[1].visible=!!b&&c.sig*c.dir<0;c.tail.material=c.brk>0?mT1:mT0;c.g.position.set(-c.u,0,c.z);c.g.rotation.y=(c.dir<0?Math.PI:0)-Math.atan2(c.lu,Math.max(6,Math.abs(c.v)))*c.dir}};
const clear2=(c,l)=>![...fleet.filter(q=>q.on&&q!==c),{u:me.u,z:me.s,v:me.v,k:{L:4.5+2*(me.k.xl||0)}}].some(q=>Math.abs(q.u-LANE[l])<2.2&&(q.z-c.z)*c.dir>-14-Math.max(0,(q.v-c.v)*c.dir)*1.800&&(q.z-c.z)*c.dir<16);
const pop=(t,s)=>{say(t,s||1)};
// what a hit does to a traffic vehicle; hard hits send it spinning
let d1By=0;const hitT=(q,zone,amt,push,spin)=>{if(ch&&q===ch.car&&!d1By)amt=Math.min(amt,4);const k=q.k,o={mesh:q.body,tail:q.tail,head:q.head,paint:q.body[0].material,w:k.W/2,z0:-k.L/2,z1:k.L/2,world:p=>{q.g.updateMatrixWorld();return q.g.localToWorld(p)},v:{x:0,z:q.v}};DMG.tell(q.label,DMG.hurt(q,zone,amt,o));if(!run.hit.includes(q.rec||0)){q.rec={label:q.label,dm:q.dm};run.hit.push(q.rec)}q.brk=2;if(amt>26&&!q.wreck){q.wreck=true;q.sig=0;q.vu=push;q.w=spin;q.yaw=q.g.rotation.y}else if(q.wreck){q.vu+=push*.6;q.w+=spin*.5}d1Hit(q,zone,amt,push,spin)};
const other=(q,dz,side)=>side?((side>0)===(q.dir>0)?'left':'right'):(dz>0)===(q.dir>0)?'rear':'front';
const crash=(q,dz,du,side,rel)=>{const c=me,amt=rel*(side?1.900:2.700)*(q.t>3&&q.t<6?1.250:q.t===6?.6:1),sg=Math.sign(du)||1;if(c.hitT>0&&amt<30)return;c.hitT=.35;hit=Math.max(hit,Math.min(1,amt/45));thud(Math.min(1,.35+amt/60));if(amt>30)thud(.7);buzz(amt>40?[80,40,120]:45);
 if(opt.arrest&&(opt.mode===2||opt.mode===3)&&!run.dead&&!run.caught&&amt>5&&(q.pol?!side&&dz>0:side?c.lv*sg>.4:dz>0)){run.caught={label:q.pol?'police car':String(q.label||'car'),kmh:Math.max(10,Math.round(c.v*3.6)),police:!!q.pol};run.t=0;run.wait=0;chaseStart()}const mine=side?(sg>0?'right':'left'):dz>0?'front':'rear';const ps=q.pol&&side;d1By=1;DMG.hitCar(c,mine,ps?Math.min(2,amt*.1):amt/Math.pow(c.k.mass||1,.4),side?dz*.5:-du*.6);hitT(q,other(q,dz,side?sg:0),ps?clamp(amt*2,8,18):Math.pow(c.k.mass||1,.25)*amt*(q.t>3&&q.t<6?.6:1.100),sg*(1+rnd()*2+amt*.03),(rnd()-.5)*amt*.09-sg*amt*.02);d1By=0;run.mul=1;if(q.pol){heatUp(.35);if(amt>8)run.score+=amt*8}else if(opt.mode===3||amt>7)heatUp(pol.heat<1?1:.4);if(q.dm&&q.pol&&DMG.total(q.dm)>70&&!q.out){q.out=true;run.cops++;run.coins+=25;say('Police car out  +25',1.300)}SFX.honk(q,.9);
 if(!side){const m0=q.t>3&&q.t<6?.85:.6,m=m0/(m0+(1-m0)*(c.k.mass||1)),v=q.v;q.v=mix(q.v,c.v,1-m);c.v=dz>0?Math.max(0,mix(c.v,v,m)*.92):c.v+rel*.35;c.lv+=-sg*Math.min(4,amt*.05)}else c.v*=1-Math.min(.25,amt*.004);
 if(Math.max(c.dm.front,c.dm.rear,c.dm.left,c.dm.right)>=100){if(run.caught&&!run.busted){if(!run.limp)say('Badly damaged',1.5);run.limp=1;c.v*=.7}else{run.dead=true;if(!run.caught){run.t=0;run.why=1;say('Wrecked',2.2)}c.v*=.5}}else if(amt>18)say(amt>45?'Heavy crash':'Crash',1)};
// wrecks slide, spin, and take others with them
const slide=(c,dt)=>{c.v*=Math.exp(-.35*dt);c.v-=clamp(c.v,-7.500*dt,7.500*dt);c.vu*=Math.exp(-1.300*dt);c.w*=Math.exp(-1.100*dt);if(Math.abs(c.v)<1)c.w*=.9;c.z+=c.v*dt;c.u+=c.vu*dt;c.yaw+=c.w*dt;const lim=EDGE-c.k.W/2;if(Math.abs(c.u)>lim){c.u=Math.sign(c.u)*lim;if(Math.abs(c.vu)>1)hitT(c,(c.u>0)===(c.dir>0)?'right':'left',Math.abs(c.vu)*5,0,0);c.vu*=-.3}
 for(const q of fleet){if(q===c||!q.on)continue;const dz=q.z-c.z,du=q.u-c.u,L=(q.k.L+c.k.L)/2*.96,Wd=(q.k.W+c.k.W)/2*.95;if(Math.abs(dz)>L||Math.abs(du)>Wd)continue;const rel=Math.abs(q.v-c.v)+Math.abs(c.vu)*.7,sd=Wd-Math.abs(du)<(L-Math.abs(dz))*.5,s=Math.sign(du)||1;if(rel>3&&!(q.cool>0)){q.cool=.5;const a=rel*2.300;hitT(q,other(q,dz,sd?s:0),a,s*(1+rel*.08),(rnd()-.5)*rel*.12);hitT(c,sd?((s>0)===(c.dir>0)?'right':'left'):(dz>0)===(c.dir>0)?'front':'rear',a*.7,-s,0);run.pile++;if(Math.abs(c.z-me.s)<120)thud(Math.min(.8,rel/25))}
  const v=(q.v+c.v)/2;q.v=mix(q.v,v,.5);c.v=mix(c.v,v,.5);if(sd)q.u+=s*(Wd-Math.abs(du))*.5;else q.z+=Math.sign(dz)*(L-Math.abs(dz))*.5}
 c.g.position.set(-c.u,0,c.z);c.g.rotation.y=c.yaw;c.tail.material=mT1;c.bl[0].visible=c.bl[1].visible=(clock*2.6%1)<.5};
const auto=()=>{let best=0,bs=-1e9;for(let l=opt.way&&E1.rh()?2:0;l<(opt.way&&!E1.rh()?2:4);l++){let g=400;for(const q of fleet)if(q.on&&Math.abs(q.u-LANE[l])<2.3&&q.z>me.s-9)g=Math.min(g,q.dir>0?q.z-me.s:(q.z-me.s)*.3);const c=g-Math.abs(LANE[l]-me.u)*9;if(c>bs){bs=c;best=l}}let g=400,lv=99;for(const q of fleet)if(q.on&&Math.abs(q.u-me.u)<2.2&&q.z>me.s&&q.z-me.s<g){g=q.z-me.s;lv=q.v}inp.s=clamp((LANE[best]-me.u)*.5,-1,1);inp.an=1;const slow=me.v>lv+Math.max(0,(g-14)*.32);inp.b=slow?1:0;inp.g=slow||me.v>46?0:1};
const phys=dt=>{const c=me,k=c.k;if(run.dead){c.v=Math.max(0,Math.abs(c.v)-(run.flat?6:9)*dt);c.s+=c.v*dt;c.z=c.s;c.boost=false;return}
 let b=k.hv&&inp.h?1:inp.b;if(opt.abr&&!b&&!c.dr)for(const q of fleet){if(!q.on||Math.abs(q.u-c.u)>1.95)continue;const gp=q.z-c.s-(4.6+2*(k.xl||0)+q.k.L)/2,rv=c.v-q.v;if(gp>0&&rv>0&&gp<rv*rv/14+3+c.v*.12){b=1;break}}if(c.fl)b=0;const g=c.fl?0:opt.auto?(b?0:1):inp.g;
 if(opt.las&&!c.dr&&!pol.bust&&Math.abs(inp.s)<.05&&c.v>4){const L=LANE.reduce((a,l)=>Math.abs(l-c.u)<Math.abs(a-c.u)?l:a);c.las=1;c.steer+=clamp(clamp((L-c.u)*.3-c.lv*.12,-.45,.45)-c.steer,-9*dt,9*dt)}else c.las=0;c.thr=g;c.shift=Math.max(0,c.shift-dt);if(k.ev)c.gear=1;else if(opt.gbx==1||(c.padT-=dt)>0){if(c.v<1.5&&c.gear>1)c.gear=1}else if(c.v>k.GR[c.gear]*.97&&c.gear<k.ng){c.gear++;c.shift=k.sft}else if(c.gear>1&&c.v<k.GR[c.gear-1]*.68)c.gear--;
 if(inp.h&&!k.hv&&!c.dr&&c.v>4&&!run.busted)D3.start();c.draft=fleet.some(q=>q.on&&q.dir>0&&q.z-c.s>4&&q.z-c.s<22&&Math.abs(q.u-c.u)<1.300);c.drift=c.stunt=false;tank(c,inp.n,dt);let a=0;if((g||c.boost)&&c.shift<=0)a+=pull(c,c.v,1.35*k.mu);if(c.boost)a+=k.nb||NOS;if(b)a-=c.v>.4?1.35*G*.85*k.br*(k.bk||1):4.500;a-=Math.sign(c.v)*(dragOf(c,c.v)+.2+(g?0:1.100));c.stuck=c.v<1.500&&c.v>-.5&&!b?(c.stuck||0)+dt:0;const off=Math.abs(c.u)>7.700;if(off)a-=2;c.off=0;
 if(!c.dr){c.v=clamp(c.v+a*dt,b&&c.v<.6?-7:Math.min(0,c.v),Math.max(95,(k.v||0)/3.6*1.05));if(!b&&!g&&Math.abs(c.v)<.2)c.v=0;c.brk=!!b&&c.v>.5;c.ax=mix(c.ax,a,.12)}if(!c.las){const rt=k.bike?inp.an?6:3:inp.an?14:4.500;c.steer+=clamp(inp.s-c.steer,-rt*dt,rt*dt)};
 if(c.dr)D3.step(dt,b,g);else{const sn=opt.loc==='snow',lt=(c.steer+(c.dm.right-c.dm.left)*.0012)*Math.min(c.v*.3,8.200)*(k.sa||1)*(1+.25*(inp.x||0))*(sn?.8:1),am=(c.fl?.04:1)*G*1.02*k.mu*(sn?.55:1)*(b&&c.v>3?.72:1)*(c.dm.front>70?.88:1),dem=(lt-c.lv)*4.4,la=clamp(dem,-am,am);c.la=(c.la||0)+(la-(c.la||0))*Math.min(1,dt/.12);c.lv+=c.la*dt;c.ay=-c.la;c.u+=(c.lv-cur*c.v*c.v*.2)*dt;c.slip=c.brk&&c.v>12?2.2:c.v>8?clamp((Math.abs(dem)-am*.78)/am,0,1.4)*4.2:0;c.hx=(c.hx||0)*Math.exp(-5*dt)}const hf=c.dr?D3.half(c):null;
 const lim=EDGE-(hf?hf[0]+.13:1.050+(k.xw||0));if(Math.abs(c.u)>lim){const s=Math.sign(c.u),q=c.lv*s;c.u=s*lim;if(q>.4){hit=Math.max(hit,Math.min(.7,q/7));if(c.hitT<=0){thud(Math.min(1,q/7));buzz(40);c.hitT=.25;DMG.hitCar(c,s>0?'right':'left',q*2.200,0);if((c.dm.left>=100||c.dm.right>=100)&&!(run.caught&&!run.busted)){run.dead=true;run.t=0;say('Wrecked',2.2)}else if(c.dm.left>=100||c.dm.right>=100)run.limp=1}for(let i=0;i<6;i++)puff.add(-c.u-s*.95,.5+rnd()*.3,c.s+rnd()*3-1,(rnd()-.5)*3,1+rnd()*2,c.v*.6+rnd()*4,.06,.4,[1,.75,.35],1,9);c.v*=1-Math.min(.12,q*.018);run.mul=1}c.lv=-s*.8}c.hitT-=dt;c.s+=c.v*dt;c.h=c.dr?-c.dr.p:-Math.atan2(c.lv,Math.max(10,c.v))-(c.hx||0);
 for(const q of fleet){if(!q.on||c.fl&&c.hy-(q.hy||0)>(q.k.H||1.45)*.86)continue;const dz=q.z-c.s,du=q.u-c.u,L=((hf?hf[1]*2:4.4+2*(k.xl||0))+q.k.L)/2,Wd=(hf?hf[0]:.92+(k.xw||0))+H(q);if(Math.abs(dz)<L&&Math.abs(du)<Wd){const ox=Wd-Math.abs(du),rel=c.v-q.v;const side=ox<.75&&ox<(L-Math.abs(dz)),sg=Math.sign(du)||1;if(q.pol&&!side&&!q.block&&!q.wreck&&Math.abs(dz)<L*.8){q.u+=sg*Math.min(ox,3.5*dt);q.lu*=.8;continue}
   if(side){c.u-=sg*ox;const p=Math.abs(rel)*.14+Math.abs(c.lv-(q.lu||q.vu||0))*1.600;crash(q,dz,du,true,p);c.lv=-sg*1.600}
   else if(dz>0?rel>0:rel<0){crash(q,dz,du,false,Math.abs(rel));if(dz>0){c.s=q.pol?Math.max(q.z-L-.05,c.s-5*dt):q.z-L-.05;if(c.v>q.v)c.v=Math.max(0,q.v-.5)}else{const to=c.s-L-.05;q.z=q.pol?Math.max(to,q.z-9*dt):to;q.v=Math.min(q.v,c.v-.5)}}if(run.dead)return}
  if(!q.pol&&!q.done&&dz<-1&&q.rel>-1){q.done=true;const gap=Math.abs(du)-Wd;if(q.dir>0)run.over++;if(gap<.75&&rnd()<.6)SFX.honk(q,.4+rnd()*.7);if(gap<1.100&&Math.abs(c.v-q.v)>5&&c.v>20){run.close++;run.mul=Math.min(5,run.mul+1);run.mt=5;const pt=(q.dir<0?20:10)*run.mul;run.coins+=pt*.3;run.score+=pt*10;c.nos=Math.min(1,c.nos+.07);pop((q.dir<0?'Oncoming pass':'Close pass')+'  \u00d7'+run.mul,1);beep(660+run.mul*90,.12)}else if(q.dir>0){run.coins+=2;run.score+=20}}if(dz>1)q.done=false;q.rel=dz}
 {const w=me.m.g.localToWorld(V.set(0,.95,1.500+(me.k.xl||0)));DMG.smoke(c,w,{x:0,z:c.v},dt)}run.mt-=dt;if(run.mt<0)run.mul=1;run.top=Math.max(run.top,c.v);const f=c.v>27.8?1+(c.v-27.8)*.04:.4;run.score+=Math.max(0,c.v)*dt*f*(D3.wrong()?2:opt.way&&(E1.rh()?-c.u:c.u)>0?1.6:1);run.coins+=c.v*dt*f/45};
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
  chunks.forEach((c,i)=>{const b=(i-1)*CH,p=CH*3;c.position.z=mid?b+Math.round((g-CH/2-b)/p)*p:sg>0?b+Math.ceil((g-110-CH-b)/p)*p:b+Math.floor((g+110-b)/p)*p});sea.position.set(-840,-3.5,g+(mid?0:900*sg));const sf=opt.loc==='coast'?[-44,-3.5]:TH3[opt.loc]?.sea?[-22,-.95]:null;if(sf||world.f){world.f=1;JG.FISH.sea(WG,g,sf&&sf[0],sf&&sf[1],sg>0)}};
 const start=()=>{me.dr={p:Math.atan2(me.lv,Math.max(10,me.v)),r:0,pts:0,t:0,turn:0,off:0};me.hx=0};
 const bank=d=>{const n=Math.round(d.pts/10)*10;if(n>=80){const m=d.t>4?3:d.t>2?2:1;run.score+=n*m;run.coins+=n*m/60;run.drift=(run.drift||0)+n*m;run.bestDrift=Math.max(run.bestDrift||0,n*m);say('Drift  +'+n*m,1.3)}};
 const flip=()=>{const c=me,d=c.dr,z0=c.s,g=geoS();sg=-sg;C=g-sg*z0;const k=Math.sign(d.p)||1;d.p-=k*Math.PI;c.u=-c.u;c.v=-c.v;c.lv=-c.lv;c.la=0;cy=cy+k*Math.PI;cam0=-cam0;slide0=0;cur=want=0;nextB=c.s+350;NAV.turned(c.s);st.flips++;
  for(const q of fleet){if(!q.on)continue;q.z=2*z0-q.z;q.u=-q.u;q.v=-(q.v||0);q.lu=-(q.lu||0);q.rel=q.z-z0;if(q.vu)q.vu=-q.vu;if(q.yaw!=null)q.yaw+=Math.PI;
   if(q.pol){if(!q.block||ch&&ch.car===q){if(!q.wreck){q.ut={k:0,side:q.u>c.u?1:-1};q.yaw=0}}}
   else{q.v0=-(q.v0||0);q.dir=-q.dir;q.lane=3-q.lane;q.to=3-q.to;q.sig=-q.sig;q.done=q.rel<-1}
   q.g.position.set(-q.u,0,q.z);q.g.rotation.y+=Math.PI}
  if(ch){ch.k=-ch.k;if(ch.wait0)ch.car.ut=null;if(ch.film){ch.film=ch.officer=false;gun.visible=false;if(PPL){const {cop}=people();cop.g.visible=false;legs(cop,1)}}}
  puff.flip(z0);skid.flip(z0);sync();say(wrong()?'Wrong way!':'Turned round',1.6)};
 // a police car that you have just turned away from brakes, turns round and comes after you
 const uturn=(c,dt)=>{const o=c.ut;if(c.v<0){c.v=Math.min(0,c.v+9*dt);c.z+=c.v*dt;if(Math.abs(c.z-me.s)<16&&Math.abs(c.u-me.u)<2.6)c.u+=o.side*3.2*dt}if(c.v>-5)o.k=Math.min(1,o.k+dt/1.9);
  c.u=clamp(c.u+(o.k>0&&o.k<1?-Math.sign(c.u||1)*1.6*dt:0),-EDGE+1.4,EDGE-1.4);c.brk=.3;c.lu=0;c.g.position.set(-c.u,0,c.z);c.g.rotation.y=Math.PI*(1-sm(0,1,o.k))*o.side;if(o.k>=1&&c.v>-.1){c.ut=null;c.v=2;c.ram=2.5;c.g.rotation.y=0}};
 const half=c=>{const p=c.dr.p;const hw=.92+(c.k.xw||0),hl=2.2+(c.k.xl||0);return [Math.abs(Math.cos(p))*hw+Math.abs(Math.sin(p))*(hl-.05),Math.abs(Math.cos(p))*hl+Math.abs(Math.sin(p))*hw]};
 // one physics step while sliding; c.v and c.lv stay the velocity along and across the road
 const step=(dt,b,g)=>{const c=me,d=c.dr,k=c.k,hb=!!inp.h,s=c.steer,cs=Math.cos(d.p),sn=Math.sin(d.p),v=spd(),vl=c.v*cs+c.lv*sn,vr=-c.v*sn+c.lv*cs,be=v>.6?Math.atan2(vr,vl):0,gr=(opt.loc==='snow'?.55:opt.wet?.8:1)*k.mu,slow=1-sm(17,25,v),free=Math.abs(s)<.12;
  d.t+=dt;
  // yaw: the steering turns the nose, the tyres pull it back towards the way the car is moving
  let R,K,q=7;const xs=1+.3*(inp.x||0);if(hb){R=s*xs*mix(1.55,3.1,slow)*(k.dk||1);K=mix(13.5,.6,slow)}else{const m=sm(3,9,v);R=mix(s*clamp(vl*.35,-1,1.5)+s*.25,s*1.15,m);K=11*m}
  let tq=(R-d.r)*q+K*Math.sin(be);if(free&&!hb){const w=Math.max(.35,Math.min(1,v/5));tq+=(-clamp((d.p+clamp(c.u*.02,-.08,.08))*2.4,-2.3,2.3)*w-d.r)*5}
  d.r=clamp(d.r+tq*dt,-3.4,3.4);d.p+=d.r*dt;d.turn+=d.r*dt;
  // tyres: weak sideways when the rear is locked, engine or brakes along the car
  const mL=(hb?.5:.78)*G*gr,aR=-Math.sign(vr)*Math.min(mL*Math.tanh(Math.abs(vr)/1.4),Math.abs(vr)/dt);let aL=0;
  if(hb)aL=-Math.sign(vl)*Math.min(.3*G*gr,Math.abs(vl)/dt);else if(b)aL=-Math.sign(vl)*Math.min(.8*G*gr,Math.abs(vl)/dt);else if(g||c.boost)aL=Math.min(.68*G*gr,pull(c,v,1.35*k.mu))*(free&&vl>1&&Math.abs(d.p)>.45&&v<14?.35:1)+(vl<0?3:0)+(c.boost?k.nb||NOS:0);aL-=Math.sign(vl)*Math.min(dragOf(c,vl)+.2,Math.abs(vl)/dt);
  const wide=v>18?.55:1;c.v=clamp(c.v+(aL*cs-aR*sn)*dt,-95,Math.max(95,(k.v||0)/3.6*1.05));c.lv+=(aL*sn+aR*cs)*dt*wide;if(free&&!hb)c.lv*=Math.exp(-1.3*dt);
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

window.__kit={HB2,E1,E2,build:k=>{seed=k.length*991+3;return BUILD[k](0)},apply:k=>{const n=!!opt.night;E2.apply(k,n,!!opt.wet);E1.apply(k,{stars:n?1:0,ul:0});HB2.night(n);CITYA.night(n?1:0)}};
const start=()=>{on=true;act=S;D3.reset();if(!fleet.length){makeFleet();for(const k of kinds)FAR.build(k)}plates();dressCops();RSND.voice(VCC());A2.wet.value=opt.wet?1:0;if(!BUILD[opt.loc])opt.loc='coast';if(loc!==opt.loc+E1.sk()||RAINA.was!==opt.wet){RAINA.was=opt.wet;setLoc(opt.loc);CULL.prep(chunks);shore(opt.loc==='coast'||TH3[opt.loc].sea?1:opt.loc==='village'?2:0);RAINA.apply(S,U,sun,hemi,mR,mG)}mid1.visible=!opt.way;mid2.visible=!!opt.way;E2.apply(opt.loc,!!opt.night,!!opt.wet);S.add(me.m.g,puff.o,skid.o);skid.reset();seed=(Date.now()%2147480000)+1;Object.assign(me,{s:0,u:opt.way&&E1.rh()?1.8:-1.8,lv:0,v:Math.min(17,topV()*.55),r:0,ax:0,ay:0,steer:0,gear:2,shift:0,slip:0,nos:.6,wa:0,fin:null,boost:false,hitT:0,h:0,brk:0,spin:false,burnout:false,ry:0});run={score:0,coins:0,over:0,close:0,mul:1,mt:0,top:0,dead:false,t:0,hit:[],pile:0,cops:0,esc:0,time:0,n:opt.best.hw||0};cur=want=0;nextB=350;head=0;NAV.reset();fleet.forEach(c=>{c.on=false;c.g.visible=false;clean(c)});for(let i=0;i<Math.round((TH3[opt.loc].mix?14:10)*[0,.5,1,1.4][opt.tra]);i++)spawn(E1.pick(fleet.filter(c=>!c.pol)),1);chunks.forEach((c,i)=>c.position.z=(i-1)*CH);DMG.reset();BUMP.reset();R.toneMappingExposure=expo;me.lt=opt.hl===1||opt.hl===0&&(TH3[opt.loc].stars||opt.night||opt.dusk)?1:0;lamps();cutStop();chaseReset();driverIn(true);Object.assign(pol,{heat:0,bust:0,far:0,next:0,bl:900});for(const c of COPS){c.on=false;c.g.visible=false}if(opt.mode===3){heatUp(2);say('Outrun the police',1.800)}
 $('crack').setAttribute('hidden','');document.body.dataset.hw=1;cl.accent.color.set(COLS[opt.col]);say('Go!',1);CULL.all();warm()};
const hot={};const warm=()=>{const k=[opt.loc,opt.night,opt.dusk,opt.wet,opt.q,opt.hcam===0].join();if(hot[k]||!HOLD.live)return;hot[k]=1;HOLD.on=1;FX.bind();let end=0;const go=()=>{if(end)return;end=1;HOLD.on=0;$('veil').hidden=true};try{(R.compileAsync?R.compileAsync(S,cam):Promise.resolve()).then(go,go)}catch(e){go()}R.setRenderTarget(null);setTimeout(go,5000)};
const stop=()=>{cutStop();chaseReset();driverIn(true);on=false;act=scene;scene.add(me.m.g,puff.o,skid.o);skid.reset();D3.reset();bend.value.set(0,0);weather();$('heat').hidden=true;delete document.body.dataset.hw;$('crack').setAttribute('hidden','')};
const end=()=>{const c=Math.round(run.coins);opt.coins+=c;const rec=run.score>run.n;if(rec)opt.best.hw=Math.round(run.score);const pr=opt.mode===3&&run.time>(opt.best.po||0);if(pr)opt.best.po=run.time;save();SFX.siren(null);$('dT').textContent=Math.round(run.score).toLocaleString('en')+' points';$('dS').textContent=rec?'New high score':'High score '+(opt.best.hw||0).toLocaleString('en');if(run.busted)$('dT').textContent='Busted: '+$('dT').textContent;if(opt.mode===3)$('dS').textContent='Chase time '+fmt(run.time)+(pr?', a new record':'');rowsOut([['Distance',(Math.max(0,me.s)/1000).toFixed(2)+' km'],['Overtakes',run.over],['Close passes',run.close],['Top speed',Math.round(run.top*SU())+' '+UN()],['Vehicles hit',run.hit.length],...(run.drift?[['Drift points',Math.round(run.drift).toLocaleString('en')],['Best drift',Math.round(run.bestDrift).toLocaleString('en')]]:[]),['Police escaped',run.esc],['Police cars stopped',run.cops],['Coins earned','+'+c],...(run.busted?[['Arrested for',run.caught?'Hitting a '+run.caught.label.toLowerCase():'Running from police']]:[])]);DMG.report($('rep'),run.hit);$('done').scrollTop=0;$('done').hidden=false;$('hud').hidden=true};
// the windscreen in the rain. Every drop is worked out in the shader; the time since the blade passed decides what may stand there.
const WIP=(()=>{const A0=.05,A1=1.78,g=new T.Group();g.visible=false;const V=()=>new T.Vector3();
const u={t:{value:0},ph:{value:0},rs:{value:900},om:{value:4},run:{value:0},pv:{value:[new T.Vector3(),new T.Vector3()]},sky:{value:new T.Color()},gnd:{value:new T.Color()},hw:{value:new T.Vector2(.84,.62)},L:{value:1},wet:{value:0},gl:{value:0}};
const m=new T.ShaderMaterial({uniforms:u,transparent:true,depthWrite:false,side:T.DoubleSide,fog:false,defines:{FULL:WEAK?0:1},
 vertexShader:'varying vec2 p;void main(){p=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
 fragmentShader:`varying vec2 p;uniform float t,ph,rs,om,run,L,wet,gl;uniform vec3 pv[2];uniform vec3 sky,gnd;uniform vec2 hw;
 vec3 h3(vec2 q){vec3 a=fract(vec3(q.xyx)*vec3(.1031,.1030,.0973));a+=dot(a,a.yxz+33.33);return fract((a.xxy+a.yzz)*a.zyx);}
 // seconds since the nearer blade went over this point; line: how close the blade is behind it
 float since(out float rr){float best=rs/om+30.;rr=0.;for(int i=0;i<2;i++){if(pv[i].z<.01)continue;vec2 d=p-pv[i].xy;float r=length(d),a=atan(d.y,-d.x);if(r<pv[i].z*.17||r>pv[i].z||a<${A0.toFixed(3)}||a>${A1.toFixed(3)})continue;
   float f=acos(clamp(1.-2.*(a-${A0.toFixed(3)})/${(A1-A0).toFixed(3)},-1.,1.)),s=ph>=6.28318-f?ph-6.28318+f:ph>=f?ph-f:ph+f+rs;if(s/om<best){best=s/om;rr=r;}}return best;}
 vec4 acc=vec4(0.);
 void drop(vec2 d,float a){float r=dot(d,d);if(r>1.)return;float e=1.-smoothstep(.72,1.,r);vec3 c=mix(sky*1.12,gnd,smoothstep(-.45,.62,d.y+d.x*.12));c*=1.-.5*smoothstep(.35,1.,r);c+=(.55+gl)*smoothstep(.12,.0,dot(d-vec2(-.34,.4),d-vec2(-.34,.4)));float k=e*a;acc=vec4(mix(acc.rgb,c,k),acc.a+(1.-acc.a)*k);}
 // drops that land, stand and dry off or join: each cell has its own clock
 void beads(vec2 q,float sc,float sd,float w,float life,float dens,float al){vec2 c=q*sc,i=floor(c);vec3 h=h3(i+sd);float k=t/life/(.7+h.z*.6)+h.x*7.,n=floor(k),b=fract(k);h=h3(i+sd+n*17.31);if(h.z>dens)return;float age=min(b*life,w-h.y*1.6);if(age<0.)return;
  float gr=smoothstep(0.,.12,age)*(1.-smoothstep(.86,1.,b));vec2 o=.5+(h.xy-.5)*.52;float rad=(.12+.2*h.z*h.x+.05)*gr;if(rad<.01)return;vec2 d=(c-i-o)/rad;d.y*=.86;d.x*=1.+.12*sin(d.y*3.+h.x*9.);drop(d,al);}
 // drops that run over the glass and leave a wet trail; the wind of driving pushes them upward
 void rivers(vec2 q,float sc,float sd,float w,float al){float x=q.x*sc,i=floor(x);vec3 h=h3(vec2(i,sd));float y=q.y*2.6-run*(.55+h.x*.9)*2.6+h.y*13.,j=floor(y);vec3 k=h3(vec2(i+sd*3.,j));if(k.x>.55||w<k.y*2.2+.25)return;float f=fract(y),cx=.5+(k.z-.5)*.4+.1*sin(q.y*21.+h.x*30.)+.05*sin(q.y*47.+k.z*20.);
  vec2 d=vec2((x-i-cx)/.2,(f-.5)*sc/2.6/.24);drop(d,al);float up=run>0.?.0:1.,tr=up>.5?f-.5:.5-f;if(tr>0.&&tr<.5){float a=(1.-smoothstep(.0,.075,abs(x-i-cx)))*(1.-tr*2.)*.2;acc=vec4(mix(acc.rgb,sky,a),acc.a+(1.-acc.a)*a);}}
 void main(){float yy=p.y/L;if(yy<0.||yy>1.||abs(p.x)>mix(hw.x,hw.y,yy))discard;float rr,w=since(rr);
  float film=.075*smoothstep(.2,5.,w)*wet;acc=vec4(sky,film);
  // thin streaks just behind the rubber
  if(w<.7&&rr>0.){float n=h3(vec2(floor(rr*230.),floor(ph*.3))).x;acc=vec4(mix(acc.rgb,sky*1.1,.6),max(acc.a,(1.-w/.7)*(.05+.3*step(.72,n))*smoothstep(.04,.13,w)*wet));}
  beads(p+.31,64.,3.,w,3.2,.8,.72*wet);
  beads(p,25.,11.,w-.35,6.,.62,.88*wet);
  if(FULL==1){beads(p+.17,41.,29.,w-.1,4.4,.6,.8*wet);rivers(p,17.,5.,w,.85*wet);}
  if(acc.a<.012)discard;gl_FragColor=acc;}`});
const glass=new T.Mesh(new T.PlaneGeometry(1,1),m);glass.frustumCulled=false;glass.renderOrder=6;g.add(glass);
const arms=[0,1].map(()=>{const a=new T.Group();g.add(a);return a});let key='',P=null;
const build=k=>{key=k.n;const E=cl.E;
 if(k.bar)P={x:E,y0:-.3,z0:.86,y1:.35,z1:.63,w0:.6,w1:.58,pv:[[.24,.52]]};
 else if(k.eye){const w=k.W/2-.1,c=Math.abs(k.eye[0]);P={x:E+c,y0:-.47,z0:1.07,y1:.43,z1:1.01,w0:w,w1:w,pv:[[-c+.3,.78],[-c+.3+Math.min(.95,w*.9),.78]]}}
 else P={x:0,y0:-.225,z0:1.1,y1:.33,z1:.27,w0:.9,w1:.66,pv:[[-.07,.63],[.56,.6]]};
 const L=Math.hypot(P.y1-P.y0,P.z1-P.z0),y=V().set(0,(P.y1-P.y0)/L,(P.z1-P.z0)/L),x=V().set(1,0,0),z=V().crossVectors(x,y);g.position.set(P.x,P.y0,P.z0);g.quaternion.setFromRotationMatrix(new T.Matrix4().makeBasis(x,y,z));
 u.L.value=L;u.hw.value.set(P.w0,P.w1);glass.scale.set(1,1,1);glass.geometry.dispose();glass.geometry=new T.PlaneGeometry(P.w0*2,L);glass.geometry.translate(0,L/2,0);
 swM.J??=mat({vertexColors:true,roughness:.56,envMapIntensity:.85});arms.forEach((a,i)=>{for(const o of [...a.children]){a.remove(o);o.geometry.dispose()}const q=P.pv[i];a.visible=!!q;u.pv.value[i].set(q?q[0]:0,q?.015:0,q?q[1]:0);if(!q)return;const l=q[1];a.position.set(q[0],.015,.02);
  a.add(new T.Mesh(join([[cyl(.013,.015,.022,16),'#16191b',0,0,0,Math.PI/2],[box(l*.62,.010,.006),'#1d2124',l*.31,.002,.024],[box(.045,.02,.02),'#1d2124',l*.6,0,.014],[box(l*.83,.0095,.008),'#0a0b0c',l*.585,-.004,0]]),swM.J))})};
let run=false,ph=0,rest=1e3,said=0,side=0,snd=null;
const swish=(v,om)=>{if(!opt.snd||!A||!S.nb)return;try{if(!snd){snd={g:A.createGain(),f:A.createBiquadFilter(),n:A.createBufferSource(),h:A.createOscillator(),q:A.createGain()};snd.n.buffer=S.nb;snd.n.loop=true;snd.f.type='bandpass';snd.f.Q.value=.8;snd.g.gain.value=0;snd.q.gain.value=0;snd.n.connect(snd.f);snd.f.connect(snd.g);snd.g.connect(S.vX||S.m);snd.h.type='triangle';snd.h.frequency.value=86;snd.h.connect(snd.q);snd.q.connect(S.vX||S.m);snd.n.start();snd.h.start()}
 const t=A.currentTime;snd.g.gain.setTargetAtTime(v*.085*(opt.wet?1:1.7),t,.03);snd.f.frequency.setTargetAtTime(opt.wet?650+v*900:1500+v*1900,t,.04);snd.q.gain.setTargetAtTime(run?.012:0,t,.05);snd.h.frequency.setTargetAtTime(70+om*7,t,.05)}catch(e){}};
const NM=['Off','Slow','Fast','Auto'],btn=$('bWi');
const paint=()=>{document.body.dataset.wip=KIT[opt.car]?.bike?0:1;btn.classList.toggle('on',opt.wip>0);btn.lastElementChild.textContent=NM[opt.wip|0]};
const set=v=>{opt.wip=v;save();marks();paint();if(document.body.dataset.cock==='1')HND.start(1,'knob',{point:.8})};
btn.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(document.body.dataset.hudedit)return;set(((opt.wip|0)+1)%4)});addEventListener('keydown',e=>{if(e.code==='KeyO'&&!e.repeat&&state!=='menu')set(((opt.wip|0)+1)%4)});paint();setInterval(paint,700);
return {g,u,set,paint,tap(){const n=((opt.wip|0)+1)%4;set(n);say(I18N.tr('Wipers')+': '+I18N.tr(NM[n]),1.4)},get ph(){return ph},off(){swish(0,0)},
 step(k,dt){const wet=!!opt.wet;if(btn._w!==opt.wip){btn._w=opt.wip;paint()}
  g.visible=!k.bike;if(!g.visible)return;if(g.parent!==cock)cock.add(g);if(key!==k.n)build(k);
  const w=opt.wip|0,v=Math.abs(k===me.k?me.v:0),T1=w===2?.82:w===1?1.65:1.25,gap=w===3?wet?clamp(2.6-v*.045,.35,2.6):1e9:0;if(!run&&w&&(w!==3||wet)&&rest>=gap){run=true;ph=0}
  const om=Math.PI*2/T1;if(run){ph+=om*dt;if(ph>=Math.PI*2){ph=0;run=false;rest=0;if(w&&w!==3){run=true}}}else rest+=dt;
  u.t.value=(u.t.value+dt)%3600;u.ph.value=ph;u.om.value=om;u.rs.value=run&&rest===0?0:Math.min(rest,60)*om;u.run.value+=dt*clamp(-.1+v*.011,-.1,.42);u.wet.value=mix(u.wet.value,wet?1:0,1-Math.exp(-dt*1.5));glass.visible=u.wet.value>.02;
  const a=A0+(A1-A0)*(.5-.5*Math.cos(ph));for(const o of arms)o.rotation.z=Math.PI-a;swish(run?Math.abs(Math.sin(ph))**.7:0,om);
  const f=(act.fog||scene.fog)?.color;if(f){u.sky.value.copy(f).multiplyScalar(opt.night?1.6:1.12);u.gnd.value.copy(f).multiplyScalar(opt.night?.35:.3);u.gl.value=opt.night?.25:0}
  if(wet&&!w&&!opt.wipN&&state!=='menu'&&!opt.clean){opt.wipN=1;save();say('Rain: tap the windscreen for the wipers',3.2)}if(!wet)said=0}}})();
// driver's arms: real scanned hands closed around the rim. Two bones and a hand each side, solved from the wheel back to the shoulder.
// pulled with automatic gears, a paddle holds the chosen gear for a few seconds, then the box takes over again
const paddle=d=>{if(me.k.ev||state==='menu')return;const g=me.gear+d;if(g<1||g>me.k.ng||d<0&&Math.abs(me.v)>me.k.GR[g]*1.12)return;if(opt.gbx!=1)me.padT=6;me.gear=g;me.shift=me.k.sft};
const HORN={on:false},PADS=new Set(['Kestrel GT','Zephyr X','Aurora One','Trishul V10','Trishul S','Baaz R','Baaz R Track','Cheetah LT']);
const HND=(()=>{const rigs={},un=(s,C)=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new C(u.buffer)};
const V=()=>new T.Vector3(),Qn=()=>new T.Quaternion(),one=new T.Vector3(1,1,1),X=new T.Vector3(1,0,0),v1=V(),v2=V(),v3=V(),f=V(),p=V(),t=V(),ro=V(),n=V(),W_=V(),E_=V(),S_=V(),qH=Qn(),qF=Qn(),qU=Qn(),qa=Qn(),m4=new T.Matrix4();
const make=key=>{const D=window.HANDS[key],g=new T.BufferGeometry(),k=.01/500,A=(o,n2,a,c)=>o.setAttribute(n2,new T.BufferAttribute(a,c)),pos=Float32Array.from(un(D.p,Int16Array),v=>v*k),N=pos.length/3;
 A(g,'position',pos,3);A(g,'uv',Float32Array.from(un(D.u,Uint16Array),v=>v/65535),2);const w3=un(D.w,Uint8Array),si=new Uint16Array(N*4),sw=new Float32Array(N*4);for(let i=0;i<N;i++){const sum=w3[i*3]+w3[i*3+1]+w3[i*3+2]||1;for(let j=0;j<3;j++){si[i*4+j]=j;sw[i*4+j]=w3[i*3+j]/sum}}A(g,'skinIndex',si,4);A(g,'skinWeight',sw,4);
 g.setIndex(new T.BufferAttribute(un(D.i,Uint16Array),1));g.computeVertexNormals();{const a=g.attributes.normal,m=new Map(),q=pos;for(let i=0;i<N;i++){const h=Math.round(q[i*3]*2e4)+','+Math.round(q[i*3+1]*2e4)+','+Math.round(q[i*3+2]*2e4);(m.get(h)||m.set(h,[]).get(h)).push(i)}for(const l of m.values())if(l.length>1){v1.set(0,0,0);for(const i of l)v1.add(v2.fromBufferAttribute(a,i));v1.normalize();for(const i of l)a.setXYZ(i,v1.x,v1.y,v1.z)}}
 g.morphAttributes.position=[D.o,D.t].map(o=>new T.BufferAttribute(Float32Array.from(un(o,Int16Array),v=>v*k),3));g.morphTargetsRelative=true;
 let left=2;const tx2=(u,c)=>{const x=new T.TextureLoader().load(u,()=>{if(!--left)root.userData.ok=1});if(c)x.colorSpace=T.SRGBColorSpace;x.anisotropy=8;return x},mt=mat({map:tx2(D.c,1),normalMap:tx2(D.n),roughness:.74,metalness:0,envMapIntensity:.8,emissive:0xffffff,emissiveIntensity:.13});mt.emissiveMap=mt.map;mt.normalScale.set(.8,.8);
 const B=D.bones.map(a=>{const m=new T.Matrix4().fromArray(a);m.elements[12]*=.01;m.elements[13]*=.01;m.elements[14]*=.01;return m}),inv=[...B.map(m=>m.clone().invert()),new T.Matrix4()],d=B.map(m=>{const q=Qn();m.decompose(v1,q,v2);return q}),P0=B.map(m=>V().setFromMatrixPosition(m));
 const root=new T.Group(),S=[1,-1].map(s=>{const a=new T.Group(),bn=[0,1,2].map(()=>new T.Bone());a.scale.x=s;a.add(...bn);const o=new T.SkinnedMesh(g,mt);o.frustumCulled=false;o.receiveShadow=true;a.add(o);o.bind(new T.Skeleton(bn,inv),new T.Matrix4());root.add(a);return {s,a,bn,o,hold:null,lift:0,from:0,to:0,open:0,pt:0,task:null,w:0,tap:0,next:3+Math.random()*4,rest:0,rg:0}});
 return {root,S,L1:P0[0].distanceTo(P0[1]),L2:P0[1].length(),qF0:d[1],qU0:d[0].clone(),qFU:d[1].clone().invert().multiply(d[0]),C:new T.Vector3(...D.C).multiplyScalar(.01),tip:new T.Vector3(...D.tip).multiplyScalar(.01).add(new T.Vector3(.018,.004,0)),ax:new T.Vector3(...D.ax),fem:key==='woman'}};
let cur=null,wn=0,car=null;
// where the rim runs at an angle measured on the wheel itself (0 at the top)
const rim=(q,a,o)=>o.set(Math.sin(a)*q.r,Math.cos(a)*q.r);
const r2=new T.Vector2(),r3=new T.Vector2();
const HOME={big:1.02,classic:1.2};
const TUNE={beta:.1,sh:[.2,-.2,-.06],pole:[.75,-1,-.1],up:1.22};
const arm=(R,h,k,q,rot,dt,other)=>{const w=cl.w,col=w.parent,s=h.s;let P;
 if(k.bar){// handlebar: a fist over each grip, thumbs inward
  const c=Math.cos(rot*s),z=Math.sin(rot*s);v1.set(.285*c,.285*z*1,.0);t.set(-c,-z,0);n.set(0,0,1);f.set(0,-.35,-1).normalize();p.crossVectors(t,f).normalize();if(h.s>0&&h.tw>0){h.tw=Math.max(0,h.tw-dt/.45);const e=Math.sin(h.tw*Math.PI)*.5;f.set(0,-.35-e,-1).normalize();p.crossVectors(t,f).normalize()}h.open=0}
 else{const home=(HOME[q.t]??TUNE.up)+h.rest,sg=rot*s;if(h.hold==null||car!==k.n)h.hold=home;
  // the hand travels with the rim; when it has gone too far round, it lets go, comes back and takes a new hold
  let a=h.hold-sg;if(h.lift>0){h.lift=Math.max(0,h.lift-dt/.3);const u=1-h.lift,e=u*u*(3-2*u);a=mix(h.from,h.to,e);h.open=Math.sin(u*Math.PI);if(!h.lift){h.hold=a+sg;h.open=0}}else if(h.w>.99)h.hold=home+sg,a=home;
  else{h.open=0;const off=a-home;if((off>.8||off<-.55)&&!other.lift&&!other.task){h.lift=1;h.from=a;h.to=home+(off>0?-.3:.4);h.open=0}if(!h.lift&&(off>1.05||off<-.7)){a=home+(off>0?1.05:-.7);h.hold=a+sg}}
  // rim point: the shape turns with the wheel
  rim(q,a+sg,r2);const co=Math.cos(sg),si=Math.sin(sg),x=r2.x*co-r2.y*si,y=r2.x*si+r2.y*co;rim(q,a+sg-.06,r3);const x3=r3.x*co-r3.y*si,y3=r3.x*si+r3.y*co;
  v1.set(x,y,0);t.set(x3-x,y3-y,0).normalize();ro.set(t.y,-t.x,0);if(ro.dot(v1)<0)ro.negate();n.set(0,0,1);
  const b=TUNE.beta;f.copy(n).multiplyScalar(-Math.cos(b)).addScaledVector(ro,-Math.sin(b));p.copy(ro).multiplyScalar(-Math.cos(b)).addScaledVector(n,Math.sin(b));
  if(h.open)v1.addScaledVector(n,.055*h.open).addScaledVector(ro,.03*h.open)}
 // wheel plane -> the space of the arm (x to the driver's own side, y up, z forward)
 const c=Math.cos(col.rotation.x),z=Math.sin(col.rotation.x),tr=o=>{const y=o.y,m=-o.z;o.y=y*c-m*z;o.z=y*z+m*c;return o};tr(v1);tr(t);tr(f);tr(p);tr(n);const sc=w.scale.x;v1.multiplyScalar(sc).add(v2.set(0,col.position.y,col.position.z));
 v3.copy(t).negate();m4.makeBasis(f,p,v3);qH.setFromRotationMatrix(m4);
 W_.copy(R.C).applyQuaternion(qH).negate().add(v1);
 // small life of its own: breath, road, the pull of a bend
 const lx=(car===k.n?sway:0)*s*.02,lz=Math.sin(clock*1.7+s)*.0016;
 // a gesture: the hand leaves the rim, does its job and comes back to it
 let act2=0;if(h.w>0&&h.task){const q9=h.task,e=h.w*h.w*(3-2*h.w);target(q9,h,R,k,s);W2.lerpVectors(W_,W3,e);W2.addScaledVector(n,.05*Math.sin(e*Math.PI));W2.y+=.03*Math.sin(e*Math.PI);W_.copy(W2);qH.slerp(q3,e);act2=Math.sin(Math.min(1,h.w)*Math.PI);h.o.morphTargetInfluences[0]=clamp(mix(h.open,q9.open,e)+act2*.55*(1-q9.point),0,1);h.o.morphTargetInfluences[1]=q9.point*e}
 else{h.o.morphTargetInfluences[0]=Math.max(h.open,h.pad>0?.55*Math.sin((1-h.pad/.34)*Math.PI):0);h.o.morphTargetInfluences[1]=h.tap>0?.3*Math.max(0,Math.sin(h.tap*17)):0}
 S_.fromArray(TUNE.sh);if(R.fem)S_.x-=.03;S_.x+=lx;S_.y+=lz;S_.z+=(act2||h.w)*.05;v2.subVectors(W_,S_);let d=v2.length();const mx=(R.L1+R.L2)*.985;if(d>mx){S_.addScaledVector(v2,(d-mx)/d);v2.subVectors(W_,S_);d=mx}v2.divideScalar(d);
 const ca=clamp((R.L1*R.L1+d*d-R.L2*R.L2)/(2*R.L1*d),-1,1);v3.fromArray(TUNE.pole).addScaledVector(v2,-v3.dot(v2)).normalize();E_.copy(S_).addScaledVector(v2,R.L1*ca).addScaledVector(v3,R.L1*Math.sqrt(1-ca*ca));
 qF.copy(qH).multiply(R.qF0);v2.copy(X).applyQuaternion(qF);v3.subVectors(W_,E_).normalize();qF.premultiply(qa.setFromUnitVectors(v2,v3));
 qU.copy(qF).multiply(R.qFU);v2.copy(X).applyQuaternion(qU);v3.subVectors(E_,S_).normalize();qU.premultiply(qa.setFromUnitVectors(v2,v3));
 h.bn[0].position.copy(S_);h.bn[0].quaternion.copy(qU);h.bn[1].position.copy(E_);h.bn[1].quaternion.copy(qF);h.bn[2].position.copy(W_);h.bn[2].quaternion.copy(qH)};
// a floor lever with a stitched boot, on the driver's left
const LV=new T.Vector3(.238,-.33,.425);let lever=null,lvA=0,lvS=0,lvT=0;const mkLever=()=>{const G2=new T.Group(),P=[[box(.17,.05,.36),'#1b1f22',0,-.155,.02],[box(.15,.012,.3),'#2a2f33',0,-.128,.03],[box(.004,.014,.3),'#aab2b7',.077,-.127,.03],[box(.004,.014,.3),'#aab2b7',-.077,-.127,.03],[new T.TorusGeometry(.044,.004,8,28),'#c3cacf',0,-.12,0,Math.PI/2]];const base=new T.Mesh(join(P),swM.J);G2.add(base);
 const st=new T.Group();st.position.y=-.13;const S1=[[new T.CylinderGeometry(.012,.042,.06,20,1),'#22272b',0,.034,0],[cyl(.0062,.0062,.09,12),'#c9d0d4',0,.075,0]],K=[];K.push([new T.SphereGeometry(.0215,22,16),'#17191b',0,.13,0,0,0,0,1,1.12,1]);for(let i=0;i<3;i++)S1.push([new T.TorusGeometry(.036-i*.008,.0035,6,20),'#1a1e21',0,.012+i*.014,0,Math.PI/2]);
 st.add(new T.Mesh(join([S1[0],...S1.slice(2),...K]),swM.J),new T.Mesh(join([S1[1],[new T.TorusGeometry(.0195,.0016,8,24),'#d5dbdf',0,.118,0,Math.PI/2],[cyl(.0125,.0125,.002,20),'#d5dbdf',0,.1545,0]]),swM.JM));G2.add(st);G2.userData.st=st;return G2};
const W2=V(),W3=V(),q3=Qn(),mA=new T.Matrix4(),f3=V(),p3=V(),z3=V(),at3=V();let sway=0,gear0=null,mus='',lt0=0,idle=5,hb=0,press2=0,settle=.5;
const pose3=(fx,fy,fz,px,py,pz)=>{f3.set(fx,fy,fz).normalize();p3.set(px,py,pz);p3.addScaledVector(f3,-p3.dot(f3)).normalize();z3.crossVectors(f3,p3);mA.makeBasis(f3,p3,z3);q3.setFromRotationMatrix(mA)};
// where the hand has to be for a job, in the space of its own arm (x outward, y up, z forward)
const PALM=new T.Vector3(.078,.028,.004),target=(q9,h,R,k,s)=>{const col=cl.w.parent;if(q9.k==='gear'||q9.k==='brake'){pose3(-.12,-.3,1,-.1,-1,-.3);const st=lever.userData.st;at3.set(0,.13,0).applyEuler(st.rotation).add(st.position).add(LV);W3.copy(R.C).applyQuaternion(q3).negate().add(at3)}
 else if(q9.k==='horn'){const c=Math.cos(col.rotation.x),z=Math.sin(col.rotation.x);pose3(-.55,.75,.5,-.05,-.35,1);at3.set(.012,-z*-.0+.006,-.052+press2*.012);at3.y+=col.position.y+.018;at3.z+=col.position.z;W3.copy(PALM).applyQuaternion(q3).negate().add(at3)}
 else if(q9.k==='touch'){cock.updateMatrixWorld();cl.scrG.updateMatrixWorld();at3.set(q9.x,q9.y,.004-.02*(1-press2)*-1);cl.scrG.localToWorld(at3);h.a.worldToLocal(at3);pose3(.42*s,.12,1,-.35*s,-1,.1);W3.copy(R.tip).applyQuaternion(q3).negate().add(at3)}
 else if(q9.k==='mirror'){cock.updateMatrixWorld();at3.set(0,-.043,.012);cl.mir.localToWorld(at3);h.a.worldToLocal(at3);pose3(.05,.75,.65,-.35,-.45,.82);W3.copy(R.tip).applyQuaternion(q3).negate().add(at3)}
 else{// a knob on the dash beside the wheel
  at3.set(.285,-.235,.55-.02*(1-press2));pose3(.05,.1,1,-.3,-1,.1);W3.copy(R.tip).applyQuaternion(q3).negate().add(at3)}};
const start=(R,i,kind,o={})=>{const h=R.S[i];if(h.task||h.lift||R.S[1-i].task||R.S[1-i].lift)return false;h.task={k:kind,open:0,point:0,t:0,n:1,...o};return true};
// decides what the hands do: the gears, the horn, the music, the lamps, the handbrake, and small habits in between
const direct=(R,k,dt,rot)=>{const turn=Math.abs(rot),free=turn<1.15,L=R.S[0],r_=R.S[1],box1=!k.bar&&!k.ev&&!PADS.has(k.n),pads=cl.w.userData.pads;sway=mix(sway,clamp((me.steer||0)*Math.abs(me.v)/30,-1,1),1-Math.exp(-3*dt));
 if(!lever){lever=mkLever();cock.add(lever)}lever.visible=box1;lever.position.set(cl.E+LV.x,LV.y,LV.z);
 const g=me.gear;if(gear0===null)gear0=g;if(g!==gear0){const up=g>gear0;gear0=g;if(box1&&state!=='menu'&&free&&Math.abs(me.v)>1){if(L.task?.k==='gear'){L.task.n=1;L.task.t=0;L.task.up=up}else start(R,0,'gear',{up})}else if(k.bar)L.tw=1;else if(pads&&state!=='menu'){const i=up?0:1,h=up?r_:L;pads[i].t=h.pad=.34}}
 if(pads)for(const q of pads){q.t=Math.max(0,q.t-dt);const v=Math.sin(q.t/.34*Math.PI);q.o.position.z=-.046+v*.01;q.o.rotation.y=-q.s*v*.15;q.m.emissiveIntensity=v*.6}
 if(HORN.on&&free&&!L.task&&!r_.task)start(R,k.bar?0:0,'horn',{open:.75,stay:()=>HORN.on});
 const S9=window.__stereo,m=(S9?.on?1:0)+'|'+(S9?.title||'')+'|'+(TV.mode||0);if(mus!==m){if(mus&&free&&state!=='menu')start(R,0,'touch',{point:1,x:(Math.random()-.5)*.09,y:-.03+Math.random()*.03,n:2});mus=m}
 const l=me.lt||0;if(lt0!==l){lt0=l;if(free&&!k.bar)start(R,1,'knob',{point:.8})}
 if(inp.h&&box1&&!hb&&free){start(R,0,'brake',{stay:()=>inp.h&&Math.abs(cl.w.rotation.z)<1.9});hb=1}if(!inp.h)hb=0;
 // habits, only on a calm stretch
 if((idle-=dt)<0){idle=4+Math.random()*6;const h=R.S[Math.random()<.5?0:1],calm=turn<.12&&!L.task&&!r_.task&&!L.lift&&!r_.lift;if(calm&&!k.bar){const q=Math.random();if(q<.45)h.tap=.55+Math.random()*.5;else{const to=q<.72?(Math.random()-.5)*.3:q<.88?.62:0;h.lift=1;h.from=h.hold-rot*h.s;h.rest=to;h.to=h.from=h.hold-rot*h.s;h.to=(HOME[swQ(k).t]??TUNE.up)+to}}}
 if(turn>.35)L.rest=r_.rest=0;
 // after a bend the hands go back to their places, one after the other
 if(turn<.3&&!k.bar&&!L.task&&!r_.task&&!L.lift&&!r_.lift){const hm=HOME[swQ(k).t]??TUNE.up,h=R.S.map(h=>[Math.abs(h.hold-rot*h.s-hm-h.rest),h]).sort((a,b)=>b[0]-a[0])[0];if(h[0]>.3){if((settle-=dt)<0){settle=.35;const q=h[1];q.lift=1;q.from=q.hold-rot*q.s;q.to=hm+q.rest}}else settle=.5}else settle=.5;
 for(const h of R.S){if(h.tap>0)h.tap-=dt;if(h.pad>0)h.pad-=dt;const q=h.task;if(!q){h.w=0;continue}const done=q.t>.24*q.n&&!(q.stay&&q.stay())||turn>1.6&&q.k!=='brake';if(!done){h.w=Math.min(1,h.w+dt/.27);if(h.w>=1)q.t+=dt}else{h.w-=dt/.3;if(h.w<=0){h.w=0;h.task=null}}}
 const a=R.S.find(h=>h.task),q=a?.task;press2=mix(press2,q&&a.w>=1&&(q.k==='touch'||q.k==='knob'?Math.sin(q.t/.24*Math.PI)>0:true)?1:0,1-Math.exp(-28*dt));
 // the lever: forward for odd gears, back for even ones, across the gate as it goes
 const gi=clamp(me.gear||1,1,8),on=L.task?.k==='gear'&&L.w<1&&L.task.t<=0;if(!on&&!(L.task?.k==='gear'&&L.task.t<.05)){lvT=(gi%2?.2:-.2);lvS=((Math.ceil(gi/2)-2)*-.09)}if(L.task?.k==='brake'&&L.w>=1)lvT=-.34;const e=1-Math.exp(-16*dt);lvA=mix(lvA,lvT,e);const st=lever.userData.st;st.rotation.x=lvA;st.rotation.z=mix(st.rotation.z,lvS,e)};
// the touch area lies over the wheel as it stands on the screen
const G={x:0,y:0,rx:1,ry:1,on:false},gr=document.createElement('div');gr.id='grab';$('pads').prepend(gr);let gt=0;
const area=k=>{const R=(k.bar?.3:swQ(k).r)*cl.w.scale.x,w=cl.w,W=innerWidth,H=innerHeight;cam.updateMatrixWorld();w.parent.updateWorldMatrix(true,true);const pr=(x,y)=>{v1.set(x,y,0).applyMatrix4(w.parent.matrixWorld).project(cam);return [(v1.x+1)/2*W,(1-v1.y)/2*H]},c=pr(0,0),l=pr(-R,0),q=pr(R,0),u=pr(0,R);G.x=c[0];G.y=c[1];G.rx=Math.max(40,Math.abs(q[0]-l[0])/2);G.ry=k.bar?G.rx:Math.max(40,Math.abs(c[1]-u[1]));
 const st=gr.style,e=1.2;st.left=(G.x-G.rx*e).toFixed(0)+'px';st.top=(G.y-G.ry*e).toFixed(0)+'px';st.width=(G.rx*2*e).toFixed(0)+'px';st.height=(G.ry*2*e).toFixed(0)+'px'};
let tap=null;addEventListener('pointerdown',e=>{tap=null;if(!G.on||!cl.w.userData.pads||state==='menu'||!/^(view|pads|hud|grab)$/.test(e.target.id))return;const W=innerWidth,H=innerHeight;cl.w.updateWorldMatrix(true,false);
 for(const q of cl.w.userData.pads){let d=1e9;for(const a of [50,77,104]){const r=Math.hypot(...q.c);v1.set(q.s*Math.sin(a*Math.PI/180)*r,Math.cos(a*Math.PI/180)*r,-.04).applyMatrix4(cl.w.matrixWorld).project(cam);d=Math.min(d,Math.hypot((v1.x+1)/2*W-e.clientX,(1-v1.y)/2*H-e.clientY))}if(d<34&&(!tap||d<tap.d))tap={d,up:q.s>0,x:e.clientX,y:e.clientY,t:e.timeStamp,id:e.pointerId}}},true);
addEventListener('pointerup',e=>{const q=tap;if(!q||e.pointerId!==q.id)return;tap=null;if(e.timeStamp-q.t<450&&Math.hypot(e.clientX-q.x,e.clientY-q.y)<14)paddle(q.up?1:-1)},true);
// the rear-view mirror is set by hand: touch it, the driver takes hold of it, and a drag turns it
let mh=null,rel=0,mk='';const mbox=()=>{const g=cl.mir;if(!g||!g.visible||document.body.dataset.cock!=='1'||me.m.k.bar||state==='menu')return null;g.updateWorldMatrix(true,false);const P=[[-.131,.039],[.131,.039],[.131,-.039],[-.131,-.039]].map(([x,y])=>{v1.set(x,y,0).applyMatrix4(g.matrixWorld).project(cam);return [(v1.x+1)/2*innerWidth,(1-v1.y)/2*innerHeight]}),X=P.map(q=>q[0]),Y=P.map(q=>q[1]);return [Math.min(...X),Math.min(...Y),Math.max(...X),Math.max(...Y)]};
addEventListener('pointerdown',e=>{if(!/^(view|pads|hud|grab)$/.test(e.target.id))return;const b=mbox();if(!b||e.clientX<b[0]-14||e.clientX>b[2]+14||e.clientY<b[1]-10||e.clientY>b[3]+18)return;e.stopImmediatePropagation();e.preventDefault();mh={id:e.pointerId,x:e.clientX,y:e.clientY,mx:opt.mirX||0,my:opt.mirY||0};if(cur)start(cur,0,'mirror',{open:.55,point:1,stay:()=>!!mh||performance.now()<rel})},true);
addEventListener('pointermove',e=>{if(!mh||e.pointerId!==mh.id)return;opt.mirX=clamp(mh.mx+(e.clientX-mh.x)/900,-.1,.1);opt.mirY=clamp(mh.my+(e.clientY-mh.y)/600,-.1,.1)},true);
for(const n of ['pointerup','pointercancel'])addEventListener(n,e=>{if(mh&&e.pointerId===mh.id){mh=null;rel=performance.now()+450;save()}},true);
const e0=new T.Vector3(),e1=new T.Vector3(),seat=()=>{const g=cl.mir;if(!g||!g.visible||me.m.k.bar||document.body.dataset.cock!=='1'||state==='menu')return;const W=innerWidth,H=innerHeight,por=W<H,px=W*(por?.43:.34),py=por?H*.262:H*.105;
 cam.updateMatrixWorld();g.parent.updateWorldMatrix(true,false);cam.getWorldPosition(e0);e1.set(px/W*2-1,1-py/H*2,.5).unproject(cam);g.parent.worldToLocal(e0);g.parent.worldToLocal(e1);const q=(.5-e0.z)/(e1.z-e0.z);if(q>0){g.position.lerpVectors(e0,e1,q);g.scale.setScalar(por?.7:1)}};
const tilt=()=>{seat();const g=cl.mir,m=cl.mirG;if(!g||!m)return;const x=opt.mirX||0,y=opt.mirY||0,key=x+','+y;if(key===mk)return;mk=key;const u=m.geometry.attributes.uv,o=m.userData.uv??=u.array.slice();for(let i=0;i<u.count;i++)u.setXY(i,.5+(o[i*2]-.5)*.8+x,.5+(o[i*2+1]-.5)*.8+y);u.needsUpdate=true;g.rotation.set(.1-y*1.1,Math.PI+.3+x*1.4,0)};
return {mbox,tilt,G,TUNE,paddle:d=>paddle(d),get rig(){return cur},get lever(){return lever},start:(i,k,o)=>start(cur,i,k,o),
 step(k,dt){dt=clamp(dt||.016,.001,.05);tilt();if(!opt.mirN&&mbox()){opt.mirN=1;save();say('Touch the rear-view mirror to adjust it',2.6)}const key=opt.driver===2?'woman':'man',file=key==='woman'?'hand-f':'hand-m';if(!window.HANDS?.[key]){if(!wn){wn=1;need(file).catch(()=>{}).finally(()=>wn=0)}}else{const R=rigs[key]??=make(key);if(cur!==R){cur?.root.removeFromParent();cur=R}if(R.root.parent!==cock)cock.add(R.root);R.root.visible=!!R.root.userData.ok;R.root.position.set(cl.E,0,0);
   const q=swQ(k),rot=whS*Math.PI/180*(k.bar?.17:1);direct(R,k,dt,rot);R.S.forEach((h,i)=>arm(R,h,k,q,rot,dt,R.S[1-i]));car=k.n}
  if((gt-=dt)<=0){gt=.15;area(k)}},
 sync(){const on=document.body.dataset.cock==='1'&&es()==='wheel';if(on!==G.on){G.on=on;document.body.dataset.grab=on?1:0;gt=0;if(on&&!opt.grabN){opt.grabN=1;save();say('Turn the steering wheel with your finger',2.6)}}},
 // angle and distance of a finger about the hub, in rim radii
 at(e){const x=(e.clientX-G.x)/G.rx,y=(e.clientY-G.y)/G.ry;return [Math.atan2(y,x),Math.hypot(x,y)]}}})();
const q0=new T.Quaternion(),flip=new T.Quaternion().setFromEuler(new T.Euler(0,Math.PI,0)),eul=new T.Euler(0,0,0,'YXZ');
// seat the camera in any car; the same cockpit serves the circuit
const sit=(c,por,dt)=>{const k=c.m.k;if(k.bike){c.m.g.updateMatrixWorld(true);cam.position.set(0,1.46,-.12);c.m.b.localToWorld(cam.position);c.m.b.getWorldQuaternion(q0);cam.quaternion.copy(q0).multiply(flip).multiply(new T.Quaternion().setFromEuler(eul.set(por?-.24:-.17,0,0)));shake=Math.max(c.boost&&!still?.14:0,shake-dt*2.4,still?0:hit);hit=0;cam.position.y+=Math.sin(clock*83)*(shake*shake*.025*opt.shk+(still?0:clamp(c.v/90,0,1)*.0015));tick++;return}cockWheel(k);PVC(k);const R0=Math.max(...k.CT.map(a=>a[1])),ey=k.eye?k.eye[1]:R0-(k.pv?.3:.2),ez=k.eye?k.eye[2]:k.side[1]-.62,ex=k.eye?k.eye[0]-cl.E:0;if(cock.parent!==c.m.b)c.m.b.add(cock);cock.position.set(ex,ey,ez);c.m.g.updateMatrixWorld(true);cam.position.set(cl.E+ex,ey,ez);c.m.b.localToWorld(cam.position);c.m.b.getWorldQuaternion(q0);cam.quaternion.copy(q0).multiply(flip).multiply(new T.Quaternion().setFromEuler(eul.set(por?k.eye&&!k.bar?-.3:-.2:k.eye?k.bar?-.2:-.37:-.25,(por?.0:.02)-c.steer*.05,0)));
 shake=Math.max(c.boost&&!still?.14:0,shake-dt*2.4,still?0:hit);hit=0;const j=shake*shake*.025*opt.shk+(still?0:clamp(c.v/90,0,1)*.0012);cam.position.y+=Math.sin(clock*83)*j;cam.position.x+=Math.sin(clock*67)*j;cl.w.rotation.z=-whS*Math.PI/180*(k.bar?.17:1);if(!k.eye&&cl.w.parent.position.y<-.3){cl.w.parent.position.set(cl.E,-.286,.495);cl.w.parent.rotation.x=.3}if(k.eye)cl.w.scale.setScalar(por&&!k.bar?.8:1);HND.step(k,dt);WIP.step(k,dt);tick++;if(tick%4===0)drawCluster();if(!on){if(cl.scr.map!==cl.vrt.texture&&!cl.tv)cl.scr.map=cl.vrt.texture;if(tick%2===1&&!cl.tv)VIS.dash(cl.vrt);mirror(c,act)}};
// real mirrors: a small second view from the tail, every third frame
const mirror=(c,sc)=>{if(!opt.q||FX.s<.62||tick%(4-opt.q))return;hdr.value=1;const g=c.m.g,b=bend.value.x,sh=R.shadowMap.autoUpdate;rcam.position.set(0,1.35+(c.m.k.hv?.9:0),-1.900-(c.m.k.xl||0));g.localToWorld(rcam.position);V2.set(0,1.0,-30);g.localToWorld(V2);rcam.up.set(0,1,0);rcam.lookAt(V2);bend.value.x=-b;R.shadowMap.autoUpdate=false;g.visible=false;R.setRenderTarget(cl.mrt);R.render(sc,rcam);R.setRenderTarget(null);hdr.value=0;g.visible=true;R.shadowMap.autoUpdate=sh;bend.value.x=b};
const drawTrack=()=>{const g=cl.rv.getContext('2d');g.fillStyle='#071318';g.fillRect(0,0,384,232);g.drawImage($('map'),0,14,204,204);const t=(l,v,y)=>{g.textAlign='left';g.textBaseline='alphabetic';g.fillStyle='#8fa6ad';g.font='600 18px Saira,sans-serif';g.fillText(l,214,y);g.fillStyle='#fff';g.font='700 32px Saira,sans-serif';g.fillText(v,214,y+31)};t('Lap',fmt(state==='race'?(me.fin||raceT)-Math.max(0,me.lapT):0),34);t('Best',fmt(me.best),106);t('Position',opt.mode?'Free':(rank().indexOf(me)+1)+' of 6',178);cl.rt.needsUpdate=true};
const view=(c,ck)=>{const m=c.m;const tw=!!m.k.bike;for(const o of m.ext)o.visible=!!((!ck||tw&&!o.userData.pilot)&&!o.userData.gone);m.hood.visible=ck&&!tw;cock.visible=ck&&!tw;document.body.dataset.cock=ck&&!tw?1:0;HND.sync();if(!ck||tw)WIP.off()};
/* ---------- the arrest: the police car pulls up, the officer walks over, cuffs you and takes you away ---------- */
let cut=null;const Q=new T.Quaternion(),ZA=new T.Vector3(0,0,1);
const cuffGeo=new T.TorusGeometry(4.3,.75,8,20),cuffMat=mat({color:0xc9d0d6,metalness:.95,roughness:.22});
const smooth=(a,b,t)=>{const u=clamp((t-a)/(b-a),0,1);return u*u*(3-2*u)};
// the seated driver leaves the car once the person on the road appears
// ---------- who is on duty: country, and a man or a woman for each role ----------
const CC=()=>['in','bd','us','uk','ae'].includes(opt.country)?opt.country:'in',VCC=()=>{const v=opt.voice||'auto',l=opt.lang,c=CC();if(v==='hi'||v==='auto'&&l==='hi')return 'in';if(v==='bn'||v==='auto'&&l==='bn')return 'bn';if(v==='en')return c==='us'||c==='ae'?'us':'uk';return c==='ae'?'us':c==='bd'?'bn':c};
let CAST=null;const gender=v=>v===1?'m':v===2?'f':Math.random()<.5?'m':'f';
const castNow=()=>(window.__cast=CAST??={o:gender(+opt.officer),d:gender(+opt.driver)});
const voiceKeys=text=>{const fixed={'Police! Stop the engine.':'stop_engine','Step out of the car.':'step_out','Step off the bike.':'step_off','Keep your hands where I can see them.':'hands','Turn around. You are under arrest.':'turn','Walk to the police car.':'walk','Watch your head. Get in.':'head','We are going to the station.':'station','Police! Pull over!':'pull','Stop your car now, or we will shoot your tyres!':'shoot','You were running from the police.':'ran','That is why you are under arrest.':'why','You attacked a police vehicle. That is a serious offence.':'attack','That is over speeding and dangerous driving.':'speeding','That is careless and dangerous driving.':'careless'};if(fixed[text])return [fixed[text]];if(/^I am (really )?sorry/.test(text))return ['sorry_'+castNow().o];const m=text.match(/^You hit an? (.+) at (\d+) kilometres/);return m?['hit_'+m[1].replace(/ /g,'_'),'spd'+Math.max(20,Math.min(200,Math.round(m[2]/10)*10))]:null};
// subtitles stay in English; the voices speak the language of the country
const speak=(who,text)=>{if(!opt.snd)return;RSND.voice(VCC());const k=voiceKeys(text),c=castNow(),g=who?c.d:c.o;if(k&&RSND.say(k.map(x=>g+'_'+x)))return;if(!['us','uk'].includes(VCC())||!window.speechSynthesis)return;try{const u=new SpeechSynthesisUtterance(text);u.lang='en-US';u.volume=opt.vM*opt.vV/1e4;u.pitch=g==='f'?1.2:.8;speechSynthesis.cancel();speechSynthesis.speak(u)}catch(e){}};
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
const rideG={},seatDriver=m=>{const k=m.k;if(!k.bar||!PPL)return;const w=opt.driver===2?'woman':'man';if(m.rider===w)return;for(const o of m.b.children.filter(o=>o.userData.rider)){o.removeFromParent();m.ext=m.ext.filter(q=>q!==o)}m.rider=w;
 const L=rideG[w]??=(()=>{const p=PPL.make(w),t=new T.Vector3(),out=[];p.g.scale.setScalar(.93);p.g.position.set(0,0,k.seat[2]);p.pose('sit',0);p.aim('Bip01_Spine1','Bip01_Spine2',0,1,.32);seat(p,1,k.seat[1]+.13,()=>.33,.4);p.g.position.y=0;for(const n of ['L','R'])reach(p,n,new T.Vector3(n==='L'?.29:-.29,1.15,.42),1);for(const n of ['L','R'])p.aim(`Bip01_${n}_Hand`,`Bip01_${n}_Finger2`,0,-.55,1);for(const n of ['L','R'])p.by[`Bip01_${n}_Hand`].quaternion.multiply(new T.Quaternion().setFromAxisAngle(new T.Vector3(1,0,0),n==='L'?Math.PI*.8:-Math.PI*.8));for(const n of ['L','R'])for(const f of [1,2,3,4])for(const e of ['','1','2']){const o=p.by[`Bip01_${n}_Finger${f}${e}`];if(o)o.quaternion.multiply(Q.setFromAxisAngle(ZA,-.75))}p.aim('Bip01_Neck','Bip01_Head',0,1,.05);p.g.updateMatrixWorld(true);
  p.g.traverse(s=>{if(!s.isSkinnedMesh)return;s.skeleton.update();const g=s.geometry.clone(),a=g.attributes.position;for(let i=0;i<a.count;i++){t.fromBufferAttribute(s.geometry.attributes.position,i);s.applyBoneTransform(i,t);t.applyMatrix4(s.matrixWorld);a.setXYZ(i,t.x,t.y,t.z)}g.deleteAttribute('skinIndex');g.deleteAttribute('skinWeight');g.computeVertexNormals();g.boundingSphere=g.boundingBox=null;out.push([g,s.material,s.renderOrder])});p.g.removeFromParent();return out})();
 for(const [g,mt,ro] of L){const o=new T.Mesh(g,mt);o.castShadow=!mt.transparent;o.renderOrder=ro;o.userData.pilot=o.userData.rider=1;m.b.add(o);m.ext.push(o)}};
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
const fire=()=>{const c=ch,m=me.m;c.shots++;const rear=new T.Vector3(m.g.position.x-c.side*.9,.36,m.g.position.z+(me.k.pv?me.k.AX[0]:-1.35));
 const aimAt=c.shots<3?rear.clone().add(new T.Vector3(c.side*(c.shots===1?1.1:-.5),c.shots===1?-.34:.45,c.shots===1?1.8:-.2)):rear;
 const from=new T.Vector3(0,.02,.17).applyQuaternion(gun.quaternion).add(gun.position),d=aimAt.clone().sub(from),len=d.length();
 flash.position.copy(from);flash.scale.setScalar(.7+rnd()*.8);flash.rotation.set(rnd()*3,rnd()*3,0);flash.visible=true;c.flash=.07;
 tracer.position.copy(from).addScaledVector(d,.5);tracer.scale.set(1,1,len);tracer.lookAt(aimAt);tracer.visible=true;c.trace=.07;sfx('shot');spark(aimAt,c.shots<3?14:24,me.v*.7);
 if(c.shots===3)burst()};

// a police unit: chases from behind, or waits across the road ahead as a roadblock
const unit=(n,car,ahead)=>{Object.assign(car,{on:true,block:true,yaw:0,wreck:false});car.g.visible=true;const c=ch;c.car=car;c.unit=n;c.cv=ahead?0:me.v+8;c.wait0=ahead;c.hold=0;c.lost=0;c.officer=false;c.film=false;c.vmax=n===1?topV()*.9:Math.max(topV(),me.v*.97)*(n===2?1:1.07);c.shots=0;c.ram=-6;c.ramN=n===1?0:1;c.next=run.wait+(n===1?6:2.5);
 if(ahead){const L=LANE.reduce((b,u)=>Math.abs(u-me.u)<Math.abs(b-me.u)?u:b,LANE[0]);car.u=L;car.z=me.s+260;car.v=0;car.g.rotation.y=Math.PI/2*.85}else{car.u=me.u+c.k*(2.6+Math.max(0,me.k.xw||0));car.z=me.s-95;car.v=c.cv;car.g.rotation.y=0}};
const chaseStep=dt=>{const c=ch,car=c.car,w=run.wait,mx=-me.u;c.t+=dt;
 // a burst tyre or a wrecked car still drives, only slower
 const capTo=c.boxed?0:run.flat?Math.min(15.5,topV()*.6):run.limp?Math.min(23,topV()*.75):1e9;if(capTo<1e9){c.cap=Math.max(capTo,Math.min(c.cap??me.v,me.v)-7*dt);me.v=Math.min(me.v,c.cap)}
 if(c.free){if(run.flat){const s=run.flat,hub=new T.Vector3(mx+s*(me.k.pv?me.k.TR:.95),.08,me.s+(me.k.pv?me.k.AX[0]:-1.35));if(me.v>1){spark(hub,Math.ceil(me.v/9),me.v*.75,.5);if((c.scrape-=dt)<0){c.scrape=.09;sfx('scrape')}me.h=Math.sin(c.t*8.5)*.045*Math.min(1,me.v/18);me.u=clamp(me.u-s*me.v*.022*dt,-EDGE+1.1,EDGE-1.1);shake=Math.max(shake,Math.min(.45,me.v/60))}else me.h=0}
return}
 if(c.gone>0){c.gone-=dt;if(c.gone<=0){const nc=callCop(me.s-95,me.u+c.k*(2.6+Math.max(0,me.k.xw||0)))||car;unit(c.unit+1,nc,c.unit+1>=3);if(c.unit===2){csub('Police (radio): All units, stop that car!','Another police car is coming',3);speak(false,'Police! Pull over!')}else{csub('Police roadblock ahead!','Go around it, or stop',3)}} if(run.flat){const s=run.flat,hub=new T.Vector3(mx+s*(me.k.pv?me.k.TR:.95),.08,me.s+(me.k.pv?me.k.AX[0]:-1.35));if(me.v>1){spark(hub,Math.ceil(me.v/9),me.v*.75,.5);if((c.scrape-=dt)<0){c.scrape=.09;sfx('scrape')}me.h=Math.sin(c.t*8.5)*.045*Math.min(1,me.v/18);me.u=clamp(me.u-s*me.v*.022*dt,-EDGE+1.1,EDGE-1.1);shake=Math.max(shake,Math.min(.45,me.v/60))}else me.h=0}
return}
 if(car.wreck){car.wreck=false;car.yaw=0}if(car.ut){D3.uturn(car,dt);c.cv=2;c.film=c.officer=false;return}const gapz=me.s-car.z;if(car.wreck){c.film=c.officer=false;gun.visible=false;for(const p of Object.values(PPL?.cache||{})){legs(p,1);p.g.visible=false}c.ram=0;c.box=0;c.boxed=0;run.esc++;if(!car.out){car.out=true;run.cops++;run.coins+=40;run.score+=400}if(c.unit>=3){c.free=true;run.coins+=150;run.score+=1800;csub('Police car wrecked!','You got away, +150 coins',3.5);SFX.siren(null);pools(false)}else{c.gone=5;csub('Police car wrecked!','Another unit is coming',3)}return}
 c.ram=(c.ram||0)-dt;if(!c.wait0&&!run.flat&&!run.limp&&me.v>10&&gapz<15+(me.k.xl||0)&&gapz>-1&&(c.ramN||0)<2&&c.ram<-6&&w>1.6){c.ram=2.6;c.ramN=(c.ramN||0)+1;c.film=c.officer=false;gun.visible=false;for(const p of Object.values(PPL?.cache||{}))p.g.visible=false}if(c.ram>0&&me.v<9)c.ram=0;const rmg=c.ram>0;
 if(c.wait0){// roadblock: parked across the lane until you pass it, then it turns and chases
  car.g.position.set(-car.u,0,car.z);if(gapz>4){c.wait0=false;c.cv=Math.max(6,me.v*.5);car.g.rotation.y=0;csub('','The roadblock is after you',2)}}
 else{
 const lat=(rmg?(c.ram<1.1?1.4:2.8):(run.flat||run.limp)&&me.v<18?3.1:2.6)+Math.max(0,me.k.xw||0);let tu=me.u+c.k*lat;if(Math.abs(tu)>EDGE-1.1){c.k=-c.k;tu=me.u+c.k*lat}const gap=rmg?.3:(run.flat||run.limp)&&me.v<18?.8:(me.k.xl||0)+(c.film?8.2:11);car.u=mix(car.u,clamp(tu,-EDGE+1.1,EDGE-1.1),1-Math.exp(-2.2*dt));
 // the police car has its own engine: it can only go as fast as its top speed
 const want=Math.min(c.vmax,Math.max(0,me.v+clamp((me.s-gap-car.z)*1.2,-16,30)));c.cv+=clamp(want-c.cv,-11*dt,7.5*dt);car.v=c.cv;car.z+=c.cv*dt;
 if(Math.abs(car.u-me.u)<1.9+Math.max(0,me.k.xw||0)&&c.ram<-1&&gapz>0)car.z=Math.min(car.z,me.s-4.6-(me.k.xl||0));if(c.ram>-2&&car.z>me.s+1.2){car.z=me.s+1.2;c.cv=car.v=Math.min(c.cv,me.v+1)}else if(gapz<-5&&me.v<5)car.z-=5*dt;car.g.position.set(-car.u,0,car.z);car.g.rotation.y=0}
 c.side=Math.sign(-car.u-mx)||1;
 for(const q of fleet)if(q.on&&q!==car&&!q.block&&Math.abs(q.z-car.z)<6&&Math.abs(q.u-car.u)<2.3){q.on=false;q.g.visible=false}
 const near=!c.wait0&&!rmg&&gapz<16+(me.k.xl||0)&&gapz>2;
 if(near&&c.said<1&&me.v>3&&w>2.5){c.said=1;csub('Police: Stop your car now, or we will shoot your tyres!','',3.4);speak(false,'Stop your car now, or we will shoot your tyres!')}
 if(c.tb!==undefined)c.tb+=dt;
 // the camera and the officer only while the police car is close
 if(near&&w>3.5&&me.v>6&&PPL&&!run.flat){c.film=c.officer=true}else if(c.film&&(gapz>40||gapz<-6||c.wait0)){c.film=c.officer=false;gun.visible=false;const {cop}=people();cop.g.visible=false;legs(cop,1)}
 // the officer leans out of the window and aims
 if(c.officer&&!run.flat){const {cop}=people(),out=-c.side;if(cop.g.parent!==S)S.add(cop.g);cop.g.visible=true;const rear=new T.Vector3(mx-c.side*.9,.36,me.s+(me.k.pv?me.k.AX[0]:-1.35));
  cop.g.position.set(-car.u+out*.72,-.06,car.z+.3);legs(cop,.02);cop.g.rotation.y=Math.atan2(rear.x-cop.g.position.x,rear.z-cop.g.position.z);cop.pose('idle',c.t);
  const lean=new T.Vector3(out*.42,1,.22).applyAxisAngle(new T.Vector3(0,1,0),-cop.g.rotation.y);cop.aim('Bip01_Spine1','Bip01_Spine2',lean.x,lean.y,lean.z);
  const head=bone(cop,'Bip01_Head'),dir=rear.clone().sub(head).normalize(),kick=c.flash>0?.05:0,hand=head.clone().addScaledVector(dir,.5-kick);hand.y+=-.1+kick;
  reach(cop,'R',hand,1);reach(cop,'L',hand.clone().add(new T.Vector3(0,-.04,0)),1);
  gun.position.copy(bone(cop,'Bip01_R_Hand',.05)).addScaledVector(dir,.07);gun.lookAt(rear);gun.visible=true}
 if(!run.flat&&c.officer&&near&&me.v>5&&w>=c.next){c.next=w+.85;fire()}
 if(run.flat){const s=run.flat,hub=new T.Vector3(mx+s*(me.k.pv?me.k.TR:.95),.08,me.s+(me.k.pv?me.k.AX[0]:-1.35));if(me.v>1){spark(hub,Math.ceil(me.v/9),me.v*.75,.5);if((c.scrape-=dt)<0){c.scrape=.09;sfx('scrape')}me.h=Math.sin(c.t*8.5)*.045*Math.min(1,me.v/18);me.u=clamp(me.u-s*me.v*.022*dt,-EDGE+1.1,EDGE-1.1);shake=Math.max(shake,Math.min(.45,me.v/60))}else me.h=0}
 // caught: you stop and the police car is right there
 const close=Math.abs(gapz)<12.5+(me.k.xl||0)&&Math.abs(car.u-me.u)<4.5+Math.max(0,me.k.xw||0);
 // a slow, damaged car gets boxed in: the police car pulls alongside and forces it to stop
 if(close&&!c.wait0&&me.v<18&&(run.flat||run.limp)){c.box=(c.box||0)+dt;if(c.box>4&&!c.boxed){c.boxed=1;csub('Police boxed you in','',2.5)}}else c.box=Math.max(0,(c.box||0)-dt*.3);
 if(c.boxed&&me.v<.6)me.v=0;if(close&&D3.spd()<1.6)c.hold+=dt;else c.hold=Math.max(0,c.hold-dt*.5);
 if(c.hold>1.3){run.busted=true;run.t=0;me.v=0;me.h=0;c.film=c.officer=false;gun.visible=false;if(c.wait0||Math.abs(car.u-me.u)>2.6+Math.max(0,me.k.xw||0)){car.u=me.u+c.k*(2.6+Math.max(0,me.k.xw||0));car.z=me.s-8-(me.k.xl||0);car.g.position.set(-car.u,0,car.z);car.g.rotation.y=0}if(!PPL){run.shown=true;end()}return}
 // escaped: this police car is left far behind
 if(!c.wait0&&gapz>210*clamp(topV()/55,.4,1))c.lost+=dt;else c.lost=0;
 if(c.lost>2.5||(c.wait0&&gapz<-420)){car.on=false;car.g.visible=false;c.film=c.officer=false;gun.visible=false;run.esc++;
  if(c.unit>=3){c.free=true;const b=80+40*c.unit;run.coins+=b;run.score+=b*12;csub('You got away from the police!','+'+b+' coins',3.5);SFX.siren(null);pools(false)}
  else{c.gone=6;csub('You lost the police car','More police are coming',3)}}};
const chaseReset=()=>{run.limp=0;pools(false);csub('','',0);if(ch){for(const o of [gun,flash,tracer,sparks])o.removeFromParent();if(ch.wheel)ch.wheel.h.visible=true;for(const p of Object.values(PPL?.cache||{})){legs(p,1);p.g.removeFromParent()}ch=null}CAST=null;for(const d of junk)d.o.removeFromParent();junk.length=0;spL.fill(0);spP.fill(-50);me.m.b.rotation.set(0,0,0)};
const driverIn=on=>{const m=me.m;for(const o of m.b.children){if(m.k.real||m.k.pc!=null||m.k.pv||m.k.bike||m.k.sc){if(o.userData.pilot){o.userData.gone=!on;o.visible=on}}else if(m.k.g.cabin&&(o.geometry===m.k.g.cabin||o.geometry===m.k.g.cabinE))o.geometry=on?m.k.g.cabin:(m.k.g.cabinE??=cabin(m.k,1))}};
// the officer's peaked cap, for the model that comes without one
const capFor=(p,cc)=>{const col={in:0xa68a5c,bd:0x1e2c60,us:0x1f2b48,uk:0x14161a,ae:0x66744f}[cc],cloth=mat({color:col,roughness:.85}),dark=mat({color:0x17120e,roughness:.45}),g=new T.Group(),put=(geo,m,y,z=0)=>{const o=new T.Mesh(geo,m);o.position.set(0,y,z);o.castShadow=true;g.add(o);return o};
 {const crown=new T.LatheGeometry([[.0945,.016],[.0965,.026],[.112,.044],[.1205,.056],[.1215,.063],[.115,.069],[.08,.074],[0,.076]].map(a=>new T.Vector2(...a)),40),q=crown.attributes.position;for(let i=0;i<q.count;i++){const y=q.getY(i),z=q.getZ(i),w=clamp((y-.02)/.045,0,1);q.setY(i,y+w*(z*.3+Math.sin(q.getX(i)*95)*.0011))}crown.computeVertexNormals();cloth.side=T.DoubleSide;put(crown,cloth,0);
  put(new T.CylinderGeometry(.0955,.0955,.03,40,1,true),dark,.004).material.side=T.DoubleSide;const strap=new T.TorusGeometry(.0968,.0024,6,30,2.5);strap.rotateZ(Math.PI/2-1.25);strap.rotateX(Math.PI/2);strap.rotateY(-Math.PI/2);put(strap,mat({color:0xb08a3c,roughness:.45,metalness:.5}),.0,.001);
  const V2_=new T.RingGeometry(.09,.146,30,5,Math.PI/2-1.08,2.16),v=V2_.attributes.position;for(let i=0;i<v.count;i++){const x=v.getX(i),y=v.getY(i),r=Math.hypot(x,y),t=(r-.09)/.056,f=Math.max(0,1-Math.pow(Math.abs(Math.atan2(x,y))/1.08,2.4)),R=.0935+.05*t*f;v.setXYZ(i,x/r*R,-.010-t*f*.024-x*x*.5,y/r*R)}V2_.computeVertexNormals();const pk=mat({color:0x0b0b0c,roughness:.12,metalness:.2,envMapIntensity:1.3});pk.side=T.DoubleSide;put(V2_,pk,0);
  const gold=mat({color:0xd8b24a,metalness:.9,roughness:.28}),bd=new T.CylinderGeometry(.013,.011,.005,8);bd.rotateX(Math.PI/2);put(bd,gold,.03,.1035);const bs=new T.SphereGeometry(.005,8,6);put(bs,mat({color:0x8a1420,roughness:.3}),.03,.107)}
 p.g.updateMatrixWorld(true);const h=new T.Vector3();p.by.Bip01_Head.getWorldPosition(h);g.position.set(h.x,h.y+.146,h.z+.018);g.rotation.x=-.1;g.scale.set(1.01,1,1.12);p.g.add(g);g.updateMatrixWorld(true);p.by.Bip01_Head.attach(g)};
const people=()=>{const all=PPL.cache??={},c=castNow(),cc=CC(),ok=(c.o==='f'?'copf':'cop')+(cc==='in'?'':':'+cc),dk=(c.d==='f'?'woman':'man')+(me.m.k.bike&&window.RIDER?':suit':'');if(me.m.k.bike&&window.RIDER){const u=window.PEOPLE.uni??={};u['man:suit']??=[0,RIDER.suit.m];u['woman:suit']??=[0,RIDER.suit.f]}
 let cop=all[ok];if(!cop){cop=all[ok]=PPL.make(ok);if(c.o==='f')capFor(cop,cc)}
 let man=all[dk];if(!man){man=all[dk]=PPL.make(dk);man.cuffs=[];for(const n of ['L','R']){const m=new T.Mesh(cuffGeo,cuffMat);m.rotation.y=Math.PI/2;m.visible=false;man.by[`Bip01_${n}_Hand`].add(m);man.cuffs.push(m)}}
 return {cop,man}};
const cutStart=()=>{const PK=me.m.k,far=(PK.xl||0)>1.2,lift=PK.door?PK.seat[1]-.42:0;me.dr=null;me.hx=0;csub('','',0);if(ch){if(PPL?.cache)legs(people().cop,1);ch.film=false;ch.officer=false;gun.visible=flash.visible=tracer.visible=false}const cx=-me.u,cz=me.s,sx=cx>0?-1:1;
 const car=COPS.filter(c=>c.on&&!c.wreck).sort((a,b)=>Math.abs(a.z-cz)-Math.abs(b.z-cz))[0]||COPS[0];
 for(const c of COPS)if(c!==car){c.on=false;c.g.visible=false}for(const c of fleet)if(c!==car&&c.z>cz-70&&c.z<cz+220)c.g.visible=false;
 clean(car);car.on=true;car.g.visible=true;
 const {cop,man}=people();
 cop.g.visible=man.g.visible=false;S.add(cop.g,man.g);for(const r of man.cuffs)r.visible=false;
 if(!man.jaw){man.jaw=man.by.Bip01_MJaw;cop.jaw=cop.by.Bip01_MJaw;for(const q of [man,cop])if(q.jaw)q.q0=q.jaw.quaternion.clone()}
 me.v=0;me.lv=0;me.boost=false;me.h=0;me.m.g.rotation.set(0,0,0);me.m.g.position.set(cx,me.m.g.position.y,cz);
 const pz=cz-8.6-(PK.xl||0),px=cx+sx*.25;car.g.position.set(px,0,pz);car.g.rotation.set(0,0,0);
 // size of the player's car and where its driver sits
 me.m.g.updateMatrixWorld(true);const inv=me.m.g.matrixWorld.clone().invert(),bb=new T.Box3(),one=new T.Box3();let zs=-.1;
 me.m.b.traverse(o=>{if(!o.isMesh||!o.geometry.attributes.position)return;o.geometry.computeBoundingBox();one.copy(o.geometry.boundingBox).applyMatrix4(inv.clone().multiply(o.matrixWorld));if(o.userData.pilot)zs=clamp((one.min.z+one.max.z)/2,-.6,.6);else bb.union(one)});if(PK.seat)zs=PK.seat[2];else if(PK.pv)zs=PK.side[1]-.75;
 const W2=PK.pv?clamp(PK.W/2,.66,1.3):clamp(Math.min(bb.max.x,-bb.min.x),.75,1.15),H=clamp(bb.max.y,1,1.8);
 driverIn(false);if(run.flat)me.m.b.rotation.set(-.012,0,-run.flat*.04);
 const mine=PK.bar||PK.bike?{open(){},close(){},handle:()=>new T.Vector3(cx+sx*.45,1.15,cz+zs-.1)}:carve(me.m.g,sx,W2,H,[[zs-(far?.42:.55),zs+(far?.55:.62)]],PK.door?PK.door[0]:H*.24,PK.door?PK.door[1]:H*.93,o=>{for(let q=o;q&&q!==me.m.g;q=q.parent)if(q===me.m.b)return false;return true});
 let body=null;car.g.traverse(o=>{if(o.isMesh&&o.geometry.index&&(!body||o.geometry.index.count>body.geometry.index.count))body=o});
 body.geometry.computeBoundingBox();const cb=body.geometry.boundingBox,CW=Math.max(cb.max.x,-cb.min.x),CH=cb.max.y;
 const theirs=carve(car.g,sx,CW,CH,[[-1.0,-.06],[.06,.95]],CH*.24,CH*.84,o=>o!==body);
 cut={far,lift,open:!!PK.bar||!!PK.bike,t:0,cx,cz,sx,px,pz,zs,W2,H,CW,car,cop,man,mine,theirs,roof:new Map(),body,why:charge(),said:-1,talk:[0,0],ev:0,done:false};
 $('cut').hidden=false;$('heat').hidden=true;document.body.dataset.cut=1};
const rayDown=new T.Raycaster(),DOWN=new T.Vector3(0,-1,0);
const roofAt=(c,x,z)=>{const key=Math.round(x*10)+','+Math.round(z*10);let y=c.roof.get(key);if(y===undefined){rayDown.set(new T.Vector3(Math.round(x*10)/10,4,Math.round(z*10)/10),DOWN);const hit=rayDown.intersectObjects([me.m.b,c.body],true).find(h=>h.object.visible&&!h.object.userData.pilot);y=hit&&hit.point.y>.85?hit.point.y:99;c.roof.set(key,y)}return y};
const headRoom=(c,p)=>{if(me.m.k.bike&&p===c.man&&Math.abs(p.g.position.x-c.cx)<1)return -1;const h=bone(p,'Bip01_Head');let roof=99;for(const [dx,dz] of [[0,0],[.1,0],[-.1,0],[0,.1],[0,-.1]])roof=Math.min(roof,roofAt(c,h.x+dx,h.z+dz));return h.y+.19-(roof-.08)};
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
 const dr=[X(W2+.45),zs+cz-.75],back=[X(W2+1.35),zs+cz-.35],man0=[X(me.m.k.bike?.03:W2*.5),cz+zs],stood=[X(W2+.55),cz+zs-.3],man1=[X(W2+.7),cz+zs-1.2],talk=[X(W2+1.6),cz+zs-.65];
 const pf=[Y(CW+.5),pz+.1],cop0=[Y(CW*.5),pz+.5];
 const rearH=[Y(CW+.45),pz-1.05],rearO=[Y(CW+1.3),pz-.55],wait=[Y(CW+.55),pz-1.65],frontH=[Y(CW+.45),pz-.1],frontO=[Y(CW+1.25),pz+.35],seatR=[Y(CW*.5),pz-.55];
 const at=(p,q,y=0)=>p.g.position.set(q[0],y,q[1]);
 const go=(p,path,from,to)=>{const L=path.slice(1).map((b,i)=>Math.hypot(b[0]-path[i][0],b[1]-path[i][1])),sum=L.reduce((a,b)=>a+b,0)||1;let d=smooth(from,to,t)*sum;for(let i=0;i<L.length;i++){if(d<=L[i]||i===L.length-1){const u=L[i]?d/L[i]:1,q=lerp2(path[i],path[i+1],u);at(p,q);p.g.rotation.y=Math.atan2(path[i+1][0]-path[i][0],path[i+1][1]-path[i][1]);break}d-=L[i]}
  const moving=t>from+.1&&t<to-.1;p.pose(moving?'walk':'idle',moving?t*clamp(sum/(to-from)/p.speed,.6,1.5):t)};
 // floors: inside a car the feet stand on its floor, outside on the road
 const inCar=(x,z,w)=>Math.abs(x)<w&&z>-1.4&&z<1.4,floorAt=v=>!me.m.k.bike&&inCar(v.x-cx,v.z-(cz+zs),W2*.92)?.16:inCar(v.x-px,v.z-pz,CW*.9)&&t<F?.48:0;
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
 else if(t<A0)go(cop,[c.far?[X(2.9),cz+zs-7.2]:pf,c.far?[X(2.9),cz+zs-5]:[X(2.9),pz+4],[X(W2+1.2),cz+zs-1.5],dr],W1,A0-.1);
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
  if(t<E){go(man,[c.far?[X(2.6),pz+7]:man1,c.far?[X(2.7),pz+5]:[X(2.7),cz+zs-2.2],[Y(2.6),pz+2.4],wait],t2+.3,E-.2);if(t<t2+.3)man.g.rotation.y=turned}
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
 if(c.lift&&t<UP)man.g.position.y=c.lift*(1-smooth(OUT+.15,UP-.35,t));man.smooth(dt);if(!c.lift||t>UP)duck(c,man,dt);
 // ---- the officer's hands on the prisoner
 const hold=(w,head)=>{const f=man.g.rotation.y,near=(cop.g.position.x-man.g.position.x)*Math.cos(f)-(cop.g.position.z-man.g.position.z)*Math.sin(f)>0?'L':'R';
  const a=bone(man,`Bip01_${near}_UpperArm`).lerp(bone(man,`Bip01_${near}_Forearm`),.7);reach(cop,near==='L'?'R':'L',a,w);
  if(head>0)reach(cop,near,bone(man,'Bip01_Head',.14),head);else reach(cop,near,bone(man,`Bip01_${near}_Hand`,.04),w*.9)};
 if(t>=B+1&&t<t2){const w=smooth(B+1.2,B+1.7,t);for(const n of ['L','R'])reach(cop,n,bone(man,`Bip01_${n==='L'?'R':'L'}_Hand`,.02),w)}
 if(t>=t2&&t<E){const f=man.g.rotation.y,m=man.g.position,o=[m.x-Math.sin(f)*.36+Math.cos(f)*.34*sx,m.z-Math.cos(f)*.36-Math.sin(f)*.34*sx];const u=c.far?1:smooth(t2,t2+.5,t);at(cop,u<1?lerp2([man1[0]+sx*.48,man1[1]+.14],o,u):o);cop.g.rotation.y=f;const moving=t>t2+.3&&t<E-.3;cop.pose(moving?'walk':'idle',moving?t+.4:t);
  if(t>E-.55)at(cop,lerp2(o,rearH,smooth(E-.55,E,t)));else hold(1,0)}
 if(t>=E+.95&&t<SH){const m=man.g.position,u=smooth(E+.95,IN,t),o=[sx*Math.max(sx*(m.x+sx*.18),sx*Y(CW+.3)),m.z-.6];at(cop,lerp2(rearO,o,u));turnTo(cop,m.x,m.z);cop.pose(u>0&&u<1?'walk':'idle',t);
  const w=smooth(E+1.1,E+1.5,t)*(1-smooth(IN+1.2,IN+1.6,t));hold(w,smooth(IN-.1,IN+.4,t)*(1-smooth(IN+1.2,IN+1.6,t)))}
 if(c.wc>0)gaze(cop,c.hm,c.wc*(t>B+.9&&t<t2?.4:1));
 cop.smooth(dt);duck(c,cop,dt);
 for(const r of man.cuffs)r.visible=t>B+1.7&&man.g.visible;
 // ---- sounds, each at its moment
 const ev=[[O1,'open'],[W1+.2,'shut'],[A0+.1,c.open?'step':'open'],[CL+.65,c.open?'step':'shut'],[B+1.8,'cuff'],[B+2.3,'cuff'],[E+.1,'open'],[SH+.65,'shut'],[H1+.1,'open'],[H1+2.35,'shut']];while(c.ev<ev.length&&t>ev[c.ev][0])sfx(ev[c.ev++][1]);
 if((t>W1&&t<A0)||(t>t2+.3&&t<E)){const n=(t/.52)|0;if(n!==c.step){c.step=n;sfx('step')}}
 // ---- what is said
 const Of='Officer',D=(opt.pname||'').trim()||'Driver',lines=[[.3,Of,'Police! Stop the engine.'],[A0-.4,Of,me.m.k.bike?'Step off the bike.':'Step out of the car.'],[A+.4,Of,'Keep your hands where I can see them.'],[A+2.4,Of,c.why[0]],[A+7.65,Of,c.why[1]],[A+11.3,D,"I am sorry, officer."],[B+.6,Of,'Turn around. You are under arrest.'],[t2+.5,Of,'Walk to the police car.'],[E+1.2,Of,'Watch your head. Get in.'],[F-.6,Of,'We are going to the station.']];
 pools(true);if(c.subEnd&&t>c.subEnd&&t<F+1.2){$('cutT').textContent='';c.subEnd=0}
 for(let i=c.said+1;i<lines.length;i++)if(t>lines[i][0]){const [,who,text]=lines[i];c.said=i;$('cutT').textContent=who+': '+text;c.subEnd=t+Math.max(2.4,text.length*.075)+.7;c.talk[who===D?1:0]=t+Math.min(3,text.length*.062);speak(who===D,text)}
 if(t>F+1.2)$('cutT').textContent='Taken to the police station';
 [cop,man].forEach((p,i)=>{p.say=t<c.talk[i]?1:0;p.mood=i?1:-1;if(p.jaw)p.jaw.quaternion.copy(p.q0).multiply(Q.setFromAxisAngle(ZA,t<c.talk[i]?-.2*Math.abs(Math.sin(t*11+i))*(.5+.5*Math.sin(t*3.7)**2):0))});
 if(run_>0){SFX.siren(Math.hypot(cxp-cx,czp-cz)+4,cxp-cx,false,8)}else if(t>2.3&&!c.quiet){c.quiet=1;SFX.siren(null)}

 // ---- camera
 const por=W<H0(),far=por?1.45:1,hh=(a,b)=>Math.sin(t*a+b)*.6+Math.sin(t*a*2.7+b*1.7)*.4,look=(x,y,z,tx,ty,tz,fov)=>{cam.position.set(tx+(x-tx)*far+hh(.7,0)*.018,y+hh(.9,2)*.012,tz+(z-tz)*far+hh(.6,4)*.018);V2.set(tx+hh(.5,1)*.012,ty+hh(.8,3)*.01,tz+hh(.55,5)*.012);cam.up.set(0,1,0);cam.lookAt(V2);cam.fov=por?fov*1.25:fov;cam.updateProjectionMatrix();A2.focus=cam.position.distanceTo(V2);A2.focusT=A2.now;
  if(opt.q>=1){if(!A2.key){A2.key=new T.SpotLight(0xfff1e0,0,14,.7,1,1.6);A2.rim=new T.SpotLight(0xbcd4ff,0,12,.55,1,1.6);S.add(A2.key,A2.key.target,A2.rim,A2.rim.target)}
   const k=A2.key,m=A2.rim,dx=cam.position.x-V2.x,dz=cam.position.z-V2.z,L=Math.hypot(dx,dz)||1;k.position.set(V2.x+dx/L*3-dz/L*2.2,V2.y+3.2,V2.z+dz/L*3+dx/L*2.2);k.target.position.copy(V2);m.position.set(V2.x-dx/L*3.4+dz/L*1.2,V2.y+2.2,V2.z-dz/L*3.4-dx/L*1.2);m.target.position.copy(V2);k.target.updateMatrixWorld();m.target.updateMatrixWorld();
   k.intensity=opt.night?16:9;m.intensity=opt.night?18:8;A2.lit=A2.now}};
 const lim=v=>clamp(v,-EDGE-2.5,EDGE+2.5);
 if(t<O1)look(lim(X(3.6)),1.35,cz+4.5,px,.9,czp+2,44);
 else if(t<W1+(c.far?0:.4))look(lim(Y(4.4)),1.6,pz+3,Y(CW),.95,pz+.3,38);
 else if(t<A0-1.6){const p=cop.g.position;look(lim(p.x+sx*2.6),1.55,p.z+3,p.x,1.05,p.z,40)}
 else if(t<A)look(lim(X(W2+3)),1.75,cz+zs-3.6,X(W2+.35),.8,cz+zs-.1,38);
 else if(t<A+2.4)look(lim(X(4.3)),1.65,c.far||c.open?cz+zs-3:cz-3,X(W2+1),1.1,cz+zs-.9,36);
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
const limpStep=(c,dt)=>{const s=opt.way?Math.sign(LANE[c.dir>0!==E1.rh()?0:3]):Math.sign(c.u)||1,tu=s*(EDGE-c.k.W/2-.2),far=Math.abs(tu-c.u),sp=Math.abs(c.v),tv=far>.35?Math.max(5,Math.min(sp,10)):0,n=sp+clamp(tv-sp,-4.500*dt,2*dt);c.v=n<.15&&!tv?0:n*c.dir;c.z+=c.v*dt;c.lu=mix(c.lu,clamp((tu-c.u)*1.200,-2.200,2.200)*Math.min(1,n/4),1-Math.exp(-3*dt));c.u+=c.lu*dt;c.brk=.3;c.tail.material=mT1;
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
   if(!lock)o.rotation.x+=17*Math.tanh(q/17)*dt;WHL.show(o,lock?0:w.v,Math.abs(p.z-cam.position.z)<48);if(o.userData.front)o.rotation.y=w.st;o.castShadow=c.sh!==false}
  if((c.wreck||c.limp)&&c.dm&&c.dm.front<55&&Math.abs(c.z-me.s)<120&&Math.random()<dt*(c.wreck?12:6)){const g=c.g.localToWorld(d1M.set((Math.random()-.5)*.7,.95,c.k.L/2-.7)),k=.7+Math.random()*.15;puff.add(g.x,g.y,g.z,(Math.random()-.5)*.6,1+Math.random()*.6,(c.v||0)*.5,.5+Math.random()*.25,1.9,[k,k,k],.26)}
 }};
const frame=dt=>{puff.m.uniforms.H.value=FX.px*.9;clock+=dt;const d=paused?0:dt;if(d){RAINA.step(d,cam,me,fleet,puff);WETB.step(d,cam);CULL.step();bits(d);if(run.caught&&!run.busted){run.wait+=d;chaseStep(d)}}if(d&&run.busted&&PPL&&!run.shown){run.t+=d;if(!cut&&run.t>1)cutStart()}
 if(d&&!(cut||run.busted&&run.shown&&PPL)){if(autoTest)auto();const n=Math.max(1,Math.ceil(d*90));for(let i=0;i<n&&on;i++){phys(d/n);BUMP.mine(d/n);traffic(d/n)}BUMP.lay();BURN.step(d);if(!run.dead)run.time+=d;me.flash=Math.max(0,(me.flash||0)-d);
  if(me.s>nextB){[nextB,want]=NAV.next(me.s+1)}cur=mix(cur,want,1-Math.exp(-.7*d));head+=cur*me.v*d;NAV.move(me.v*d,cur);if(run.dead&&!run.shown&&!run.caught&&!(run.busted&&PPL)&&(run.t+=d)>2.600){run.shown=true;end()}}
 me.x=me.px=-me.u;me.z=me.pz=me.s;me.ph=me.h;me.y=me.hy||0;const show2=run.dead&&(run.t>.9||run.shown),ck=opt.hcam===0&&!show2&&!(ch&&ch.film)&&!run.busted&&!cut;view(me,ck);place(me,1,d);const por=W<H0();if(run.flat&&!cut)me.m.b.rotation.set(-.012,0,-run.flat*.04);
 if(ck)sit(me,por,d);else if(cut){$('crack').setAttribute('hidden','');cutStep(d)}else if(ch&&ch.film&&!run.busted){$('crack').setAttribute('hidden','');const k=ch.car,x=-k.u,mx=-me.u,s=Math.sign(mx-x)||1,far=por?1.35:1;chaseCam(k,x,mx,s,far,por)}else if(show2&&!(run.busted&&PPL)){$('crack').setAttribute('hidden','');const a=.55+(still?0:run.t*.11),D=(por?8.5:6.400)+(me.k.cd||0);cam.position.set(-me.u+Math.sin(a)*D,1.900+(me.k.cy||0)*.5,me.s+Math.cos(a)*D);V2.set(-me.u,.6,me.s+.4);cam.up.set(0,1,0);cam.lookAt(V2);if(!por){V2.set(2.1,0,0).applyQuaternion(cam.quaternion);cam.position.sub(V2)}else cam.rotateX(-.17)}else{shake=Math.max(me.boost&&!still?.28:0,shake-d*2.4,still?0:hit);hit=0;const j=shake*shake*.1*opt.shk;camV=mix(camV,clamp(me.v/70,0,1),1-Math.exp(-3*d));if(opt.hcam===3){const w=still?0:Math.sin(clock*.13)*.42;cam0=mix(cam0,me.u,1-Math.exp(-3*d));poolM.opacity=.16;cam.position.set(-cam0*.6+Math.sin(w)*24,20+camV*5,me.s-Math.cos(w)*21);V2.set(-cam0*.7,0,me.s+11+camV*7)}else if(opt.hcam===2){cam.position.set(-me.u,(me.k.bc?.[0]||1.25)+(me.hy||0)+Math.sin(clock*80)*j,me.s+(me.k.bc?.[1]||.6));V2.set(-me.u-me.lv*.25,1.0,me.s+22)}else{cam0=mix(cam0,me.u,1-Math.exp(-6*d));cam.position.set(-cam0+Math.sin(clock*71)*j,2.35+(me.k.cy||0)+(me.hy||0)*.4+Math.sin(clock*89)*j,me.s-(6.2+(me.k.cd||0))*[.82,1,1.28][opt.cdist]-camV*1.200);V2.set(-mix(cam0,me.u,.5),1.200+(me.k.cy||0)*.45+(me.hy||0)*.75,me.s+8)}D3.camera(d);cam.up.set(0,1,0);cam.lookAt(V2);if(por)cam.rotateX(-.16)}
 const f=opt.fov+56+(still?0:(bst=mix(bst,me.boost?9:0,1-Math.exp(-5*d)))+clamp(me.v/75,0,1)*(ck?6:10));cam.fov=por?Math.min(84,f*1.340):f;cam.updateProjectionMatrix();
 if(show2)bend.value.set(0,0);else bend.value.set(cur/2,Math.sin(me.s*.0021)*.00005).multiplyScalar(D3.bendK());D3.world();dome.position.copy(cam.position);dome.rotation.y=hills.rotation.y=head+D3.rot();hills.position.set(cam.position.x,0,cam.position.z),(()=>{const f=E3.fuji();if(!f.parent&&hills.parent)hills.parent.add(f);f.position.copy(hills.position);f.visible=opt.loc==='kyoto'&&!opt.wet;E3.LT.value=performance.now()/1000%3600;const v=E3.volcano(),near=opt.loc==='volcano',on=near||opt.loc==='coast'||opt.loc==='desert';if(!v.parent&&hills.parent)hills.parent.add(v);v.visible=on&&!opt.wet;if(on){const nt=!!TH3[opt.loc].stars||!!opt.night;v.position.set(cam.position.x+(near?170:330),near?-14:-30,cam.position.z+(near?760:900));v.userData.li.value=nt?.22:near?.95:1.15;v.userData.hz.value.set(nt?'#0b0d14':TH3[opt.loc].fog)}})();alps.position.copy(hills.position);alps.rotation.y=head+D3.rot();
 V.set(Math.round(-me.u*2)/2,0,Math.round((me.s+22)*2)/2);sun.target.position.copy(V);sun.position.copy(V).addScaledVector(D3.sun(U.sun.value),130);if(beam.visible){aim(beam,me)}
 wind.value=clock;tWave.offset.set(clock*.006,clock*.004);if(d){puff.step(d);DMG.step(d);DMG.tick(d)}tyre=mix(tyre,me.off||run.dead&&!run.flat?0:clamp(me.slip/5+(me.brk&&me.v>12?.32:0),0,1.2),1-Math.exp(-12*d));if(d){if(TH3[opt.loc].e2)E2.tick(d);B2smoke(d);D3.marks2(d)}d1Step(d);sound(d);SFX.near(d,fleet.filter(c=>c.on||c.hn).map(c=>({src:c,t:c.t,dx:c.u-me.u,dz:c.z-me.s,sp:c.v,rv:(c.v-me.v)*Math.sign(c.z-me.s)})));if(flakes.visible){const u=flakes.material.uniforms;u.t.value=clock;u.o.value.copy(cam.position);u.H.value=FX.px}hud2(d);NAV.tick(d);
 if(ck){if(!cl.tv){if(cl.scr.map!==cl.rt)cl.scr.map=cl.rt;if(tick%5===1)NAV.dash()}}
 if(ck)mirror(me,S)};
const H0=()=>innerHeight;let ht=0;
const hud2=dt=>{const hs=Math.floor(pol.heat);$('heat').hidden=hs<1;if(hs>0){[...$('hSt').children].forEach((e,i)=>e.classList.toggle('on',i<hs));$('hBust').firstChild.style.width=(pol.bust*100).toFixed(0)+'%'}msgT-=dt;if(msgT<=0)txt($('msg'),'');else $('msg')._t=null;wheelBack(dt);tacho();$('aN').style.strokeDasharray=(me.nos*100).toFixed(1)+' 200';ht-=dt;if(ht>0)return;ht=.07;txt(posB,Math.round(run.score||0).toLocaleString('en'));txt(posS,'');txt(lapEl[0],'Distance '+(Math.max(0,me.s)/1000).toFixed(2)+' km');txt(lapEl[1],Math.round(D3.spd()*SU())+' '+UN());txt(lapEl[2],'Coins '+Math.round(run.coins||0)+(run.mul>1?'   Combo \u00d7'+run.mul:''));txt($('kmh'),String(Math.round(D3.spd()*SU())));txt($('gear'),UN()+'  '+(me.k.ev?'D':me.gear));txt($('giN'),String(me.k.ev?'D':me.gear));$('bN').style.setProperty('--n',(me.nos*100).toFixed(0)+'%');txt($('tag'),run.dead||msgT>0?'':me.stuck>1.500?'Blocked: hold Brake to reverse':pol.bust>.05?'Being arrested: drive!':pol.far>.5?'Losing them':pol.heat>=1&&me.boost?'Nitro':me.dr&&me.dr.pts>40?'Drift '+Math.round(me.dr.pts/10)*10:me.boost?'Nitro':D3.wrong()?'Wrong way: score \u00d72':opt.way&&(E1.rh()?-me.u:me.u)>0?'Wrong side: score \u00d71.6':'')};
FX.pre=WETB.mirror;
return {wip:WIP,hnd:HND,BUMP,BURN,locs:()=>Object.keys(BUILD),E1,WETB,seatDriver,D3,plates:()=>{if(fleet.length)plates()},mats:{mRed,mBlu},pol,COPS,heatUp,S,start,stop,frame,sit,view,cock,cl,fleet:()=>fleet,run:()=>run,auto,shade(v){sun.castShadow=v},setSh(n){sun.shadow.mapSize.set(n,n);if(sun.shadow.map){sun.shadow.map.dispose();sun.shadow.map=null}},get on(){return on}}})();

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
 inset(){const show3=VIS.on()&&!AR.jung&&!(document.body.dataset.cock==='1'&&W>H);box2.hidden=!show3;if(!show3)return;const r=box2.getBoundingClientRect();if(r.width<8)return;update();const e=R.toneMappingExposure;R.toneMappingExposure=.95;vc.aspect=r.width/r.height;vc.updateProjectionMatrix();R.setRenderTarget(null);const bx=bend.value.x,by=bend.value.y;bend.value.y=0;R.setViewport(r.left,H-r.bottom,r.width,r.height);R.setScissor(r.left,H-r.bottom,r.width,r.height);R.setScissorTest(true);R.render(S,vc);R.setScissorTest(false);R.setViewport(0,0,W,H);R.toneMappingExposure=e;bend.value.y=by},
 // the same map on the dashboard screen
 dash(rt){update();vc.aspect=384/232;vc.updateProjectionMatrix();const by=bend.value.y;bend.value.y=0;hdr.value=1;R.setRenderTarget(rt);R.render(S,vc);R.setRenderTarget(null);hdr.value=0;bend.value.y=by}}})();


/* ---------- people: a police officer and a driver (Microsoft Rocketbox, MIT) ---------- */
let PPL=null;const mkPPL=(()=>{
const D=window.PEOPLE;if(!D)return null;
const un=(s,C)=>{const b=atob(s),u=new Uint8Array(b.length);for(let i=0;i<b.length;i++)u[i]=b.charCodeAt(i);return new C(u.buffer)};
const made={},FACE={jaw:.13,lid:1.15,eye:new T.Vector3(1,0,0)};
// High and Ultra: sharper colour, normal and roughness maps from people-hd.js
let hdS=0;const hd=()=>{if(hdS)return;hdS=1;if(MEM<4)return;extra('PEOPLE_HD','people-hd.js').then(()=>{hdS=window.PEOPLE_HD?2:3;if(hdS===2)for(const k in made)sharp(k)})};
const img=s=>new Promise((ok,no)=>{const i=new Image();i.onload=()=>ok(i);i.onerror=no;i.src=s});
// other countries' uniforms: the sharp picture takes the colours of the small one
const recol=async(hi,lv,li)=>{const [a,b,c]=await Promise.all([hi,lv,li].map(img)),W=a.width,rd=i=>cv(W,W,g=>{g.imageSmoothingQuality='high';g.drawImage(i,0,0,W,W)}).getContext('2d').getImageData(0,0,W,W),A=rd(a),B=rd(b).data,C=rd(c).data,D2=A.data;for(let i=0;i<D2.length;i+=4)for(let j=0;j<3;j++)D2[i+j]=Math.min(255,(D2[i+j]+6)*(B[i+j]+6)/(C[i+j]+6)-6);const o=cv(W,W,()=>{});o.getContext('2d').putImageData(A,0,0);return o};
const sharp=k=>{const base=k.split(':')[0],H=window.PEOPLE_HD?.[base],d=D[base],m=made[k];if(!H||!m||m.hd)return;m.hd=1;const uni=D.uni?.[k];
 m.mats.forEach(async(mt,i)=>{const h=H[i];if(!h||i===0&&/:suit/.test(k))return;const mk=(im,srgb)=>{const t=new T.Texture(im);if(srgb)t.colorSpace=T.SRGBColorSpace;t.anisotropy=8;t.needsUpdate=true;return t},lv=D.uni?.[k+'#'+i]??(uni&&uni[0]===i?uni[1]:null);try{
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
const make=k=>{const R_={},fem=/^(copf|woman)/.test(k),clip=n=>fem&&anims['f_'+n]||anims[n],{d,geos}=prep(k),bones=d.bones.map(b=>{const o=new T.Bone();o.name=b.n;o.position.fromArray(b.t);o.quaternion.fromArray(b.q);return o});d.bones.forEach((b,i)=>{if(b.p>=0)bones[b.p].add(bones[i])});
 const g=new T.Group(),body=new T.Group();body.scale.setScalar(.01);g.add(body);body.add(bones[0]);g.updateMatrixWorld(true);const sk=new T.Skeleton(bones);
 for(const [geo,m] of geos){const s=new T.SkinnedMesh(geo,m);s.castShadow=!m.transparent;if(m.transparent)s.renderOrder=3;s.frustumCulled=false;body.add(s);s.updateMatrixWorld(true);s.bind(sk,s.matrixWorld)}
 const by={};for(const b of bones)by[b.name]??=b;const use=names.map(n=>/_(M|L|R)(Jaw|Mouth|Masseter|Caninus|Nose|Upperlip|OuterEyebrow|Cheek|BottomLip|UpperLip|InnerEyebrow|MiddleEyebrow|Eye|EyeBlink|Tongue)/.test(n)?null:by[n]);
 // the body recordings carry another person's face: keep this face as it was modelled, and let it blink and speak
 const fb=['Bip01_MJaw','Bip01_LEyeBlinkTop','Bip01_REyeBlinkTop','Bip01_LEye','Bip01_REye'].map(n=>by[n]),fq=fb.map(b=>b?.quaternion.clone()),zx=new T.Vector3(0,0,1),lx=fb.map(b=>b?.position.x);let ft=rnd()*4,nb=1+rnd()*3,talk=0;
 const FB={};for(const n of ['LMouthCorner','RMouthCorner','MUpperLip','LUpperlip','RUpperlip','LInnerEyebrow','RInnerEyebrow','MMiddleEyebrow','LOuterEyebrow','ROuterEyebrow','LCheek','RCheek','LEyeBlinkBottom','REyeBlinkBottom','MBottomLip','LMouthBottom','RMouthBottom']){const b=by['Bip01_'+n];if(b)FB[n]=[b,b.position.clone()]}
 // how the mouth stands for a group of sounds: jaw, width, rounding, upper lip
 const VS=[[1,.25,0,.35],[.75,.55,0,.4],[.3,1,0,.5],[.5,0,1,.15],[.35,0,.8,.1],[0,.1,.2,-.25],[.1,.35,0,.6],[.28,.4,0,.35]];let vt=[0,0,0,0],vn=0,vv=[0,0,0,0],st2=0,br=0,ex=0,ey=0,en=1,etx=0,ety=0,hb0=null,hb1=null;const mv=(n,x,y,z)=>{const f=FB[n];if(f)f[0].position.set(f[1].x+x,f[1].y+y,f[1].z+z)};
 const face=dt=>{ft+=dt;const say=R_.say;talk=say==null?Math.max(0,talk-dt*3):mix(talk,say,1-Math.exp(-14*dt));if(ft>nb+.17)nb=ft+(rnd()<.18?.22:1.7+rnd()*3.4);const k=ft>nb?Math.sin((ft-nb)/.17*Math.PI):0;
  if((vn-=dt)<=0){vn=.075+rnd()*.085;const i=rnd()<.16?5:Math.floor(rnd()*VS.length);vt=VS[i];if(rnd()<.14)st2=1}st2=Math.max(0,st2-dt*3.2);const e=1-Math.exp(-24*dt);for(let i=0;i<4;i++)vv[i]=mix(vv[i],vt[i]*talk,e);
  if((en-=dt)<=0){en=.35+rnd()*1.7;etx=(rnd()-.5)*.13;ety=(rnd()-.5)*.05;if(rnd()<.12)etx*=2.2}const q=1-Math.exp(-38*dt);ex=mix(ex,etx,q);ey=mix(ey,ety,q);
  const [J,wd,ro,up]=vv,M=R_.mood||0,S1=st2*talk;br=mix(br,S1,1-Math.exp(-9*dt));const rot=(i,a)=>{if(fb[i])fb[i].quaternion.copy(fq[i]).multiply(q1.setFromAxisAngle(zx,a))};rot(0,J*FACE.jaw*1.12);
  for(const i of [1,2])if(fb[i])fb[i].position.x=lx[i]-k*FACE.lid+(M<0?-.08:.05);for(const i of [3,4])if(fb[i])fb[i].quaternion.setFromAxisAngle(FACE.eye,ex).multiply(fq[i]);
  for(const [n,s] of [['L',1],['R',-1]]){mv(n+'MouthCorner',(M>0?-.16:M<0?-.07:.03)-J*.1,ro*.2-wd*.08,s*(wd*.22-ro*.42));mv(n+'Upperlip',up*.13,ro*.14,-s*ro*.13);mv(n+'MouthBottom',0,-ro*.12,-s*ro*.14);mv(n+'InnerEyebrow',M<0?-.2+br*.24:M>0?.3+br*.2:br*.28,0,M<0?-s*.12:0);mv(n+'OuterEyebrow',M>0?-.1:br*.2,0,0);mv(n+'Cheek',wd*.07+k*.05,0,0);mv(n+'EyeBlinkBottom',k*.16+(M<0?.05:0),0,0)}
  mv('MUpperLip',up*.15,ro*.16,0);mv('MMiddleEyebrow',M<0?-.16+br*.2:M>0?.2:br*.22,0,0);mv('MBottomLip',0,-ro*.12,0);
  const H=by.Bip01_Head;if(H){hb0=(hb0||new T.Quaternion()).copy(H.quaternion);H.quaternion.multiply(q1.setFromAxisAngle(zx,-(br*.05+Math.sin(ft*.9)*.012+J*.012))).multiply(q1.setFromAxisAngle(FACE.eye,Math.sin(ft*.53)*.03+ex*.35));hb1=(hb1||new T.Quaternion()).copy(H.quaternion)}};
 // turn a bone so its child points along a direction given in the person's own space (x left, y up, z forward)
 const aim=(bn,child,x,y,z,w=1)=>{const b=by[bn],c=by[child];if(!b||!c)return;g.updateMatrixWorld(true);b.getWorldPosition(va);c.getWorldPosition(vb);vb.sub(va).normalize();g.getWorldQuaternion(qp);vc.set(x,y,z).normalize().applyQuaternion(qp);q1.setFromUnitVectors(vb,vc);q2.identity().slerp(q1,w);b.getWorldQuaternion(qa);qa.premultiply(q2);b.parent.getWorldQuaternion(qp);b.quaternion.copy(qp.invert().multiply(qa))};
 // recorded human motion; w blends it over what the body is already doing, once stops at the last frame
 const pose=(name,t,w=1,once=0)=>{const a=clip(name);if(w<=0)return;if(/talk|angry|excited/.test(name)&&w>.25)talk=Math.max(talk,Math.min(1,w*1.2));const f=once?Math.max(0,Math.min(a.n-1.001,t*a.fps)):((t*a.fps)%a.n+a.n)%a.n,i=Math.floor(f),j=(i+1)%a.n,u=f-i,N=names.length;for(let b=0;b<N;b++){const o=use[b];if(!o)continue;const p=(i*N+b)*4,r=(j*N+b)*4;if(!(a.q[p]||a.q[p+1]||a.q[p+2]||a.q[p+3]))continue;q1.set(a.q[p],a.q[p+1],a.q[p+2],a.q[p+3]).normalize();q2.set(a.q[r],a.q[r+1],a.q[r+2],a.q[r+3]).normalize();q1.slerp(q2,u);if(w<1)o.quaternion.slerp(q1,w);else o.quaternion.copy(q1)}
  if(by.Bip01)by.Bip01.position.y=mix(by.Bip01.position.y,mix(a.h[i*2],a.h[j*2],u)/100,w)};
 // ease from the last frame to this one, so that nothing ever snaps
 let prev=null;const smooth=dt=>{if(hb1&&by.Bip01_Head.quaternion.equals(hb1))by.Bip01_Head.quaternion.copy(hb0);if(!g.visible){prev=null;return}const k=1-Math.exp(-13*dt);if(!prev){prev={q:bones.map(o=>o.quaternion.clone()),y:by.Bip01.position.y,r:g.rotation.y};return}
  bones.forEach((o,i)=>{prev.q[i].slerp(o.quaternion,k);o.quaternion.copy(prev.q[i])});prev.y=mix(prev.y,by.Bip01.position.y,k);by.Bip01.position.y=prev.y;let d=g.rotation.y-prev.r;d=Math.atan2(Math.sin(d),Math.cos(d));prev.r+=d*k;g.rotation.y=prev.r;face(dt)};
 const L=(s,w)=>({arm:(x,y,z)=>aim(`Bip01_${s}_UpperArm`,`Bip01_${s}_Forearm`,x,y,z,w),fore:(x,y,z)=>aim(`Bip01_${s}_Forearm`,`Bip01_${s}_Hand`,x,y,z,w)});
 return Object.assign(R_,{g,by,pose,aim,smooth,side:L,speed:clip('walk').speed,fem})};
return {make,anims,hd,FACE}});

/* ---------- showroom: black hall, soft light panels, polished floor ---------- */
const GAR=(()=>{
const S=new T.Scene();S.background=new T.Color(0);let mir=null,env2=null,on=false,vel=0,a=.72,idle=0;
const gl=(w,h,x,y,z,rx,ry,k,par)=>{const o=new T.Mesh(new T.PlaneGeometry(w,h),new T.MeshBasicMaterial({color:new T.Color(k,k,k*1.030),side:T.DoubleSide}));o.position.set(x,y,z);o.rotation.set(rx,ry,0);par.add(o);return o};
const lit=(par,e)=>{for(const x of [-3.900,0,3.900])gl(1.100,13,x,5.200,0,Math.PI/2,0,(x?3.400:4.600)*e,par);gl(.12,16,-9.500,2.200,0,0,Math.PI/2,5*e,par);gl(.12,16,9.500,2.200,0,0,Math.PI/2,5*e,par)};
{const e=new T.Scene();e.add(new T.Mesh(new T.BoxGeometry(24,11,24),new T.MeshBasicMaterial({color:0x07080a,side:T.BackSide})));lit(e,1.500);gl(9,2.600,0,2.400,-11.500,0,0,1.300,e);gl(9,2.600,0,2.400,11.500,0,0,1.300,e);gl(2.200,3.600,-11.500,2.200,3,0,Math.PI/2,2.600,e);gl(2.200,3.600,11.500,2.200,-3,0,Math.PI/2,2.600,e);env2=pm.fromScene(e,.012,.1,60).texture}
S.environment=env2;const hall=new T.Group();S.add(hall);lit(hall,.55);
{const w=[];for(let i=0;i<26;i++){const t=i/26*Math.PI*2;w.push([box(3.050,7,.2),i%2?'#17191d':'#1e2126',Math.sin(t)*12.500,3.4,Math.cos(t)*12.500,0,t,0])}const o=new T.Mesh(join(w),mat({vertexColors:true,roughness:.45,envMapIntensity:.7}));hall.add(o);for(let i=0;i<26;i+=2){const t=(i+.5)/26*Math.PI*2;const l=gl(.05,5.600,Math.sin(t)*12.300,3.200,Math.cos(t)*12.300,0,t,1.700,hall);l.material.color.multiplyScalar(i%6?.35:1)}}
const fl=new T.Mesh(new T.CircleGeometry(13,64),mat({color:0x0d0e10,roughness:.46,metalness:0,envMapIntensity:.55}));fl.rotation.x=-Math.PI/2;fl.receiveShadow=true;fl.renderOrder=1;S.add(fl);
let ring;{const r=ring=new T.Mesh(new T.RingGeometry(3.350,3.385,96),new T.MeshBasicMaterial({color:new T.Color(2.4,.42,.22)}));r.rotation.x=-Math.PI/2;r.position.y=.004;r.renderOrder=2;S.add(r)}
const k1=new T.SpotLight(0xffffff,120,24,.62,.85,1.800);k1.position.set(3.5,7.500,4);k1.castShadow=true;k1.shadow.mapSize.set(1024,1024);k1.shadow.bias=-.0004;k1.shadow.normalBias=.03;const k2=new T.SpotLight(0xdfe8ff,60,24,.6,.9,1.800);k2.position.set(-5,6.500,-4);S.add(k1,k1.target,k2,k2.target);
const adopt=()=>{if(!on)return;const m=me.m;HW.seatDriver(m);if(mir)S.remove(mir);mir=null;S.add(m.g);m.g.visible=true;m.g.position.set(0,0,0);m.g.rotation.set(0,0,0);m.b.position.set(0,0,0);m.b.rotation.set(0,0,0);m.hood.visible=false;m.fl.visible=false;for(const o of m.ext)o.visible=true;m.cab.visible=true;m.wh.forEach(([h,w,f])=>{h.position.y=m.k.WR+.012+(h.userData.dy||0);h.position.z=m.k.AX[f?1:0];h.rotation.y=f&&!m.k.bike?.32:0});m.tail.emissiveIntensity=3.200;if(HW.cock.parent===m.b)HW.cock.visible=false;
 for(const o of [...S.children])if(o.userData.car&&o!==m.g)S.remove(o);m.g.userData.car=1};
const enter=()=>{on=true;act=S;R.toneMappingExposure=1;adopt();me.lt=1;lamps()};
const leave=()=>{if(!on)return;on=false;if(mir)S.remove(mir);mir=null;act=scene;scene.add(me.m.g);weather()};
const frame=dt=>{clock+=dt;idle+=dt;vel*=Math.exp(-3*dt);a+=vel*dt+(idle>2.500&&!still?dt*.13:0);const por=W<H,gs=me.m.k.gs||1,D=(por?11.6*Math.min(1.12,gs):8.900*gs),y=1.250+(gs-1)*(gs<1?.6:1.6);hall.scale.setScalar(Math.max(1,gs*1.02));fl.scale.setScalar(Math.max(1,gs));ring.scale.setScalar(gs>1.2?gs*1.05:1);k1.position.set(3.5*gs,7.5+(gs-1)*5,4*gs);k1.intensity=120*gs**1.7;k2.intensity=60*gs**1.6;cam.position.set(Math.sin(a)*D,y,Math.cos(a)*D);V2.set(0,por?-1.150*gs:.5+(gs-1)*(gs<1?-.5:1.6),0);if(!por){V2.x-=Math.cos(a)*3.100*gs;V2.z+=Math.sin(a)*3.100*gs}cam.up.set(0,1,0);cam.lookAt(V2);cam.fov=por?gs>1.2?72:50:40;cam.updateProjectionMatrix();SFX.near(dt,[]);sound(dt)};
let px=null;const vw=$('view');vw.addEventListener('pointerdown',e=>{if(on)px=e.clientX});addEventListener('pointermove',e=>{if(px==null||!on)return;const d=e.clientX-px;px=e.clientX;a-=d*.0085;vel=-d*.35;idle=0});for(const n of ['pointerup','pointercancel'])addEventListener(n,()=>px=null);
return {set ang(v){a=v;idle=0;vel=0},S,enter,leave,adopt,frame,get on(){return on}}})();

/* ---------- loop ---------- */
const STEP=1/120;let last=0,bank=0,slow=0,fast=0,paused=false;
const others=()=>{const a=Math.sin(me.h),b=Math.cos(me.h);return cars.slice(1).map(c=>{const x=c.x-me.x,z=c.z-me.z,dz=x*a+z*b,dx=-x*b+z*a,d=Math.hypot(x,z)||1,e=Math.sin(c.h)*c.v-me.vx,f=Math.cos(c.h)*c.v-me.vz;return {src:c,t:c.m.k.ev?3:0,dx,dz,sp:c.v,rv:(e*x+f*z)/d}})};
const frame=dt=>{if(state==='menu'&&GAR.on){GAR.frame(dt);return}if(HW.on){HW.frame(dt);return}clock+=dt;if(!paused&&(state==='race'||state==='count')){bank+=dt;while(bank>=STEP){step(STEP);bank-=STEP}}
 const d=paused?0:dt;cars.forEach(c=>place(c,state==='menu'?1:bank/STEP,d));if(!paused){effects(d);if(overT>0&&(overT-=d)<=0){results();$('done').hidden=false;$('hud').hidden=true}else if(me.fin&&!$('done').hidden&&(frame.r=(frame.r||0)+d)>.5){frame.r=0;results()}}
 look(d);sound(d);SFX.near(d,state==='race'&&!opt.mode?others():[]);if(state!=='menu')hud(d);wind.value=clock;tWave.offset.set(clock*.006,clock*.004);rainM.uniforms.t.value=clock;rainM.uniforms.o.value.copy(cam.position);rainM.uniforms.w.value.set(me.vx,0,me.vz)};
let run=true;
const HOLD={on:0,live:0};
let busyT=0;{const busy=e=>{if(state==='menu'&&e.target!==R.domElement)busyT=performance.now()+240};for(const n of ['scroll','touchmove','wheel'])addEventListener(n,busy,{capture:true,passive:true})}
const loop=t=>{if(!run){HOLD.live=0;return}requestAnimationFrame(loop);HOLD.live=1;if(HOLD.on||state==='menu'&&performance.now()<busyT){last=t;return}const raw=(t-last)/1000;last=t;
 // a frame that is only a hair early or late is shown as a steady one
 let dt=clamp(raw,0,.1);const k=Math.round(dt/gov.ref);if(k>0&&k<4&&Math.abs(dt-k*gov.ref)<.0032)dt=k*gov.ref;frame(dt);TV.step(dt);BIRDS.step(dt,act,!opt.night&&!opt.wet&&!still&&state!=='menu');A2.now+=dt;if(A2.key&&A2.now-A2.lit>.3)A2.key.intensity=A2.rim.intensity=0;A2.t.value+=dt;A2.wet.value=mix(A2.wet.value,opt.wet?1:0,1-Math.exp(-dt*.6));A2.q.value=opt.q;A2.night=opt.night?1:opt.dusk&&opt.mode>1&&opt.mode<4?.5:0;FX.render(act,cam);(/hMap/.test(document.body.dataset.h||'')&&!document.getElementById('hedit')||VIS.inset());gov.tick(raw)};

/* ---------- controls: tilt, thumb slide, buttons, keyboard ---------- */
const key={},pad={};let slideX=0,tiltDeg=null,tilt0=0,tiltSeen=0,whA=0,whOn=false;
const es=()=>opt.steer==='tilt'&&!tiltSeen?'wheel':opt.steer;
const curveIn=x=>Math.sign(x)*Math.abs(x)**1.25;
// degrees of lean needed for full lock: 44 at sensitivity 1, 12 at 10
const tiltTo=(deg)=>{const lock=mix(44,12,(sensOf()-1)/9),d=deg-tilt0,a=Math.max(0,Math.abs(d)-opt.dz);return clamp(curveIn(a/lock)*Math.sign(d||1)*(opt.inv?-1:1),-1,1)};
// wheel: turn it 160 degrees for full lock at sensitivity 1, 45 at 10
const sensOf=()=>me.m?.k.bike?opt.bsn??4:opt.sens,lockA=()=>mix(160,45,(sensOf()-1)/9);
const wheelLock=()=>lockA()*mix(1.7,1,clamp((Math.hypot(me.v,HW.on?me.lv||0:0)-4)/22,0,1));let whS=0;
const shiftGear=d=>{if(opt.gbx!=1||me.k.ev||state==='menu')return;const g=me.gear+d;if(g<1||g>me.k.ng||d<0&&Math.abs(me.v)>me.k.GR[g]*1.12)return;me.gear=g;me.shift=me.k.sft};
const read=()=>{inp.x=0;const L=key.ArrowLeft||key.KeyA||pad.bL,Q=key.ArrowRight||key.KeyD||pad.bR;inp.an=0;inp.s=(Q?1:0)-(L?1:0);
 if(!inp.s&&opt.steer==='slide'&&slideX){inp.s=slideX;inp.an=1}else if(!inp.s&&es()==='wheel'&&whA){const wl=wheelLock();inp.s=clamp(curveIn(whA/wl),-1,1);inp.x=clamp((Math.abs(whA)-wl)/Math.max(60,450-wl),0,1);inp.an=1}else if(!inp.s&&opt.steer==='tilt'&&tiltDeg!=null){inp.s=tiltTo(tiltDeg);inp.an=1}
 inp.g=key.ArrowUp||key.KeyW||pad.bG?1:0;inp.b=key.ArrowDown||key.KeyS||pad.bB?1:0;inp.h=key.Space||pad.bH||DRF.on?1:0;inp.w=key.KeyX||pad.bW?1:0;inp.n=key.ShiftLeft||key.ShiftRight||key.KeyN||pad.bN?1:0};
const knob=()=>{const e=document.querySelector('#slide i'),w=e.parentNode.clientWidth/2-30;e.style.transform='translateX('+(slideX*w).toFixed(1)+'px)'};
const clear=()=>{for(const k in key)key[k]=0;for(const k in pad)pad[k]=0;slideX=0;whA=0;whOn=false;SFX.press(0);knob();document.querySelectorAll('.pad').forEach(e=>e.classList.remove('on'));read()};
addEventListener('keydown',e=>{if(/^(Arrow|Space)/.test(e.code)&&state!=='menu'&&!paused&&$('done').hidden)e.preventDefault();if(!e.repeat){if(e.code==='KeyC')camSw();if(e.code==='KeyL')lightSw();if(e.code==='KeyH'&&state!=='menu')SFX.press(1);if(e.code==='KeyR')resetCar();if(e.code==='KeyE')shiftGear(1);if(e.code==='KeyQ')shiftGear(-1);if(e.code==='Escape'||e.code==='KeyP')pause(!paused);if(state==='menu'&&e.target.type!=='range'){if(e.code==='ArrowLeft')setCar(opt.car-1);if(e.code==='ArrowRight')setCar(opt.car+1)}}key[e.code]=1;read()});
addEventListener('keyup',e=>{key[e.code]=0;if(e.code==='KeyH')SFX.press(0);read()});addEventListener('blur',()=>{clear();pause(true)});document.addEventListener('visibilitychange',()=>{if(document.hidden){clear();pause(true)}});
// thumbs may slide between buttons, and several may be held at once
{const own=new Map(),pads=[...document.querySelectorAll('.pad')],upd=()=>{pads.forEach(p=>{const on=[...own.values()].includes(p.id);if(p.id==='bHn'&&!!pad.bHn!==on)SFX.press(on);if(on&&!pad[p.id]&&(p.id==='bGu'||p.id==='bGd'))shiftGear(p.id==='bGu'?1:-1);pad[p.id]=on;p.classList.toggle('on',on)});read()};let sid=null,sx=0,wid=null,wa0=0;const ang=e=>{if(HW.hnd.G.on)return HW.hnd.at(e)[0];const b=$('wheel').getBoundingClientRect();return Math.atan2(e.clientY-b.top-b.height/2,e.clientX-b.left-b.width/2)};
 const find=e=>{const q=document.elementFromPoint(e.clientX,e.clientY);return q&&q.closest('.pad')?.id};
 const drag=e=>{slideX=clamp(curveIn((e.clientX-sx)/mix(150,42,(sensOf()-1)/9)),-1,1);knob();read()};
 addEventListener('pointerdown',e=>{const i=find(e);if(!i&&opt.wet&&document.body.dataset.cock==='1'&&state!=='menu'&&!paused&&!document.body.dataset.hudedit&&e.clientY<innerHeight*.42&&(e.target===$('view')||e.target.id==='pads'||e.target.id==='hud')){HW.wip.tap();return}if(i){e.preventDefault();own.set(e.pointerId,i);if(e.target.hasPointerCapture?.(e.pointerId))e.target.releasePointerCapture(e.pointerId);upd()}else if(wid===null&&es()==='wheel'&&(HW.hnd.G.on?state!=='menu'&&(e.target.id==='grab'||e.clientY>innerHeight*.42&&(e.target===$('view')||e.target.id==='pads'||e.target.id==='hud')):e.target.closest?.('#wheel'))){wid=e.pointerId;whOn=true;wa0=ang(e)}else if(sid===null&&e.target.closest?.('#slide')){sid=e.pointerId;sx=e.clientX;drag(e)}});
 addEventListener('pointermove',e=>{if(e.pointerId===wid){const a=ang(e);let d=wrapA(a-wa0)*180/Math.PI;wa0=a;if(HW.hnd.G.on){const q=HW.hnd.at(e)[1];d*=q<.22?0:(q>1.25?Math.min(q*1.4,3.6):Math.max(1,q))*(me.m.k.bar?1.15:1)}const ex=Math.abs(whA)-wheelLock();whA=clamp(whA+(ex>0&&d*whA<0?Math.sign(d)*Math.min(Math.abs(d)*4,Math.abs(d)+ex):d),-450,450);read()}else if(e.pointerId===sid)drag(e);else if(own.has(e.pointerId)){const i=find(e);if(i&&i!==own.get(e.pointerId)){own.set(e.pointerId,i);upd()}}});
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
 if(opt.steer==='tilt'){opt.steer='wheel';save();marks();!opt.tiltN&&(opt.tiltN=1,save(),toast('Tilt steering is blocked in this app, so the wheel is on. Open in Chrome or Safari to tilt.'))}return false};
const camSw=()=>{if(state==='menu')return;const nm=['Cockpit','Chase','Bonnet','Helicopter'];if(HW.on){opt.hcam=(opt.hcam+1)%4;say(nm[opt.hcam],.9)}else{opt.cam=(opt.cam+1)%4;say(['Chase','Bonnet','Cockpit','Helicopter'][opt.cam],.9)}save()};
const pause=p=>{if(state==='menu'||me.fin||AR.on&&AR.run().over||HW.on&&HW.run().dead||p===paused)return;paused=p;clear();$('pause').hidden=!p;$('hud').style.visibility=p?'hidden':'';SFX.press(0);if(A)p?A.suspend():A.resume();if(p)DMG.report($('rep2'),hitList());if(p)$('resume').focus({preventScroll:true})};
const show=(...a)=>{$('credit').hidden=!a.includes('garage')||!KIT[opt.car].real&&KIT[opt.car].pc==null&&!KIT[opt.car].pv;for(const i of ['menu','pause','done','garage'])$(i).hidden=!a.includes(i)};
const driveFiles=()=>{const hi=opt.q>0,m=opt.mode;if((m<2?opt.cam===2:opt.hcam===0)&&m!==4)return [...driveF0(hi,m),opt.driver===2?'hand-f':'hand-m'];return driveF0(hi,m)};const driveF0=(hi,m)=>{if(m===4&&opt.ow==='jungle')return ['pc-base','photo-tex','jungle-kit','fish-kit','world-kit','trees2','pc-saloon','pc-hatch','pc-offroad','pc-sedan'];if(m===4)return ['pc-base',...new Set([5,2,6,4].map(i=>CARF[i]))];if(m<2)return ['pc-base',...new Set([1,3,6,4].map(i=>CARF[i])),'c-lo'];const t=['pc-mpv','pc-saloon','pc-compact','pc-hatch'];return ['pc-base',...t,...(hi?t.map(n=>n+'-hi'):[]),'v-bus','v-truck','v-auto',['in',undefined].includes(opt.country)?'v-police':'v-foreign','photo-tex','trees2',...(['coast','mumbai'].includes(opt.loc)?['fish-kit']:[])]};
let waiting=0;const gate=()=>{const L=driveFiles().filter(n=>!okF[n]);if(!L.length)return false;if(waiting)return true;waiting=1;audio();const b=$('start');b.disabled=true;needAll(L,f=>{b.textContent=I18N.tr('Loading')+'  '+Math.round(f*100)+' %'}).then(()=>{waiting=0;b.disabled=false;APPLY.mode();begin()},()=>{waiting=0;b.disabled=false;b.textContent=I18N.tr('No connection. Tap to try again')});return true};
const veil=()=>{const i=document.querySelector(`#maps [data-l="${opt.mode===4?(opt.ow==='jungle'?'jungle':'arena'):opt.mode<2?'circuit':opt.loc}"] img`);$('veil').firstChild.src=i?i.src:'';$('veil').hidden=false};
const begin=()=>{if(gate())return;if(HOLD.live&&!HOLD.go){veil();audio();setTimeout(()=>{HOLD.go=1;try{begin()}finally{HOLD.go=0;if(!HOLD.on)$('veil').hidden=true}},40);return}if(opt.mode<2)rivals();{const e=[...document.querySelectorAll('#bD,#bDr,#bH')].find(e=>/Drift|Hand ?brake/.test(e.dataset.w||e.textContent)||e.dataset.w);if(e){e.dataset.w=1;const t=[...e.childNodes].reverse().find(n=>n.textContent.trim())||e;t.textContent=me.m.k.hv?'Hand brake':'Drift'}}$('prof').hidden=$('profBg').hidden=true;GAR.leave();gov.rest=1.5;audio();document.activeElement?.blur?.();paused=false;LAPS=opt.mode?1e9:opt.laps;state='count';$('hud').style.visibility='';show();SFX.hush([...cars,...HW.fleet()]);if(opt.mode>1&&opt.mode<4){AR.stop();$('hud').hidden=false;$('pads').hidden=false;$('lights').hidden=true;grid();me.lt=opt.night||opt.loc==='city'?1:0;state='hw';msgT=0;clear();HW.start();if(opt.steer==='tilt')tiltOn().then(ok=>ok&&level());return}if(HW.on)HW.stop();$('hud').hidden=false;$('pads').hidden=false;$('lights').hidden=false;grid();DMG.reset();if(opt.mode===4)AR.start();else AR.stop();me.lt=opt.night?1:0;lamps();bank=0;step.n=-1;state='count';msgT=0;camH=me.h;camV=0;clear();driveLine.visible=!!opt.line;me.lt=opt.hl===1||opt.hl===0&&opt.night?1:0;lamps();if(opt.steer==='tilt')tiltOn().then(ok=>ok&&level())};
const menu=()=>{SFX.hush([...cars,...HW.fleet()]);SFX.siren(null);AR.stop();if(HW.on)HW.stop();me.lt=0;lamps();coin();state='menu';paused=false;$('hud').hidden=true;show('menu','garage');grid();DMG.reset();bank=0;driveLine.visible=false;if(A)A.resume();best();GAR.enter()};
const best=()=>{const b=opt.best[opt.wet?'wet':'dry'];$('best').textContent=opt.mode===4&&opt.ow==='jungle'?'The whole Earth: forests, cities and every country':opt.mode===4?'Arena record: '+(opt.best.ar?opt.best.ar.toLocaleString('en'):'none yet'):opt.mode===3?'Longest chase: '+(opt.best.po?fmt(opt.best.po):'none yet'):opt.mode===2?'High score: '+(opt.best.hw?opt.best.hw.toLocaleString('en'):'none yet'):'Your best lap in the '+(opt.wet?'rain':'dry')+': '+(b?fmt(b):'none yet')};
const STAT=['Top speed','Acceleration','Grip','Nitro','Wheelies'];$('cs').innerHTML=STAT.map(t=>`<div>${t}<div><i></i></div></div>`).join('');
const catOf=i=>KIT[i].cat||0,shelf=c=>KIT.map((k,i)=>i).filter(i=>catOf(i)===c),lastIn={},nextCar=d=>{const l=shelf(catOf(opt.car)),i=l.indexOf(opt.car);setCar(l[(i+d+l.length)%l.length])};const card=()=>{const k=KIT[opt.car],ct=catOf(opt.car),sl=shelf(ct);lastIn[ct]=opt.car;$('cats').hidden=!shelf(1).length;for(const b of $('cats').children)b.setAttribute('aria-pressed',+b.dataset.c===ct);document.querySelector('.sw').hidden=$('stR').hidden=!!k.pv&&!k.col;$('cn').textContent=k.n;$('cc').textContent=k.c+'  '+(sl.indexOf(opt.car)+1)+'/'+sl.length;$('cd').textContent=k.t;$('credit').textContent=credit(k);$('credit').hidden=!k.real&&k.pc==null&&!k.pv||state!=='menu';touchWheel(k);[...$('cs').querySelectorAll('i')].forEach((e,i)=>e.style.width=k.st[i]+'%');coin()};
/* ---------- Workshop: parts bought one by one, wheels, part colours, extras and your name on the back ---------- */
/* ---------- car stereo: songs from the player's own phone, and three small tunes written for this game ---------- */
const STEREO=(()=>{
let ac=null,out=null,timer=0,step=0,next=0,cur=0,on=false,mine=[],el=null,src=null,vol=opt.vMu/100,ui=[];
const N=(n)=>440*Math.pow(2,(n-69)/12);
// original melodies: scale steps, -1 is a rest
const TUNES=[
 {n:'Monsoon Road (Hindi style)',bpm:96,root:62,sc:[0,2,3,5,7,9,10,12,14,15],lead:'pluck',
  mel:[4,-1,5,4,2,-1,1,0,2,-1,4,-1,5,7,6,-1,4,-1,6,7,9,-1,7,6,5,4,2,4,1,-1,0,-1],bass:[0,0,3,4],drum:'tabla'},
 {n:'Nodir Dhare (Bengali style)',bpm:76,root:67,sc:[0,2,4,5,7,9,10,12,14,16],lead:'flute',
  mel:[4,-1,-1,5,7,-1,5,4,2,-1,4,-1,-1,-1,1,-1,2,-1,4,5,4,-1,2,1,0,-1,-1,-1,-1,-1,-1,-1],bass:[0,3,4,0],drum:'dhol'},
 {n:'Night Drive',bpm:112,root:57,sc:[0,3,5,7,10,12,15,17,19,22],lead:'synth',
  mel:[5,-1,7,-1,8,7,5,-1,3,-1,5,-1,2,-1,-1,-1,5,-1,7,-1,9,8,7,-1,8,-1,7,5,3,-1,-1,-1],bass:[0,0,2,1],drum:'kit'}];
const list=()=>[...TUNES.map(t=>t.n),...mine.map(m=>m.n)];
const ctx=()=>{if(!ac){ac=new (window.AudioContext||window.webkitAudioContext)();out=ac.createGain();out.gain.value=vol;out.connect(ac.destination)}if(ac.state==='suspended')ac.resume();return ac};
const tone=(f,t,d,type,g,a=.008,dest=out)=>{const o=ac.createOscillator(),v=ac.createGain();o.type=type;o.frequency.value=f;v.gain.setValueAtTime(.0001,t);v.gain.exponentialRampToValueAtTime(g,t+a);v.gain.exponentialRampToValueAtTime(.0001,t+d);o.connect(v);v.connect(dest);o.start(t);o.stop(t+d+.05);return o};
let nb=null;const hit=(t,d,g,f,q=1,type='bandpass')=>{nb??=(()=>{const b=ac.createBuffer(1,ac.sampleRate,ac.sampleRate),x=b.getChannelData(0);for(let i=0;i<x.length;i++)x[i]=Math.random()*2-1;return b})();const s=ac.createBufferSource(),fl=ac.createBiquadFilter(),v=ac.createGain();s.buffer=nb;fl.type=type;fl.frequency.value=f;fl.Q.value=q;v.gain.setValueAtTime(g,t);v.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(fl);fl.connect(v);v.connect(out);s.start(t,Math.random()*.5);s.stop(t+d)};
const drum=(t,f0,f1,d,g)=>{const o=tone(f0,t,d,'sine',g,.004);o.frequency.exponentialRampToValueAtTime(f1,t+d*.8)};
const play1=(T0,i,t,sp)=>{const k=i%32,m=T0.mel[k];
 if(m>=0){const f=N(T0.root+T0.sc[m]);if(T0.lead==='pluck'){tone(f,t,sp*3,'sawtooth',.05);tone(f*2.003,t,sp*1.4,'triangle',.05);tone(f*3,t,sp*.7,'sine',.03)}
  else if(T0.lead==='flute'){const o=tone(f,t,sp*3.2,'sine',.16,.09);const l=ac.createOscillator(),lg=ac.createGain();l.frequency.value=5.2;lg.gain.value=f*.008;l.connect(lg);lg.connect(o.frequency);l.start(t);l.stop(t+sp*3.3);tone(f*2,t,sp*2,'sine',.025,.12)}
  else{tone(f,t,sp*1.8,'square',.045);tone(f*1.006,t,sp*1.8,'sawtooth',.035)}}
 const root=T0.root-24+T0.sc[T0.bass[(i>>3)%4]];if(k%4===0){tone(N(root),t,sp*3.4,'triangle',.2,.02);if(k%8===0)for(const q of [12,19,24])tone(N(root+q),t,sp*7,'sine',.035,.25)}
 if(T0.drum==='tabla'){if(k%8===0||k%8===5)drum(t,120,70,.22,.3);if(k%2===1||k%8===6)tone(N(T0.root+12),t,.07,'triangle',.11,.002);if(k%4===2)hit(t,.05,.12,2600,6)}
 else if(T0.drum==='dhol'){if(k%8===0)drum(t,105,52,.3,.34);if(k%8===3||k%8===6)drum(t,190,150,.12,.14);if(k%2===0)hit(t,.04,.05,6000,1,'highpass')}
 else{if(k%4===0)drum(t,140,45,.2,.4);if(k%8===4)hit(t,.16,.22,1800,.8);if(k%2===1)hit(t,.035,.09,7000,1,'highpass')}};
const pump=()=>{const T0=TUNES[cur],sp=30/T0.bpm;while(next<ac.currentTime+.25){play1(T0,step,next,sp);next+=sp;step++}};
const halt=()=>{clearInterval(timer);timer=0;el?.pause();if(src){src.onended=null;try{src.stop()}catch(e){}src=null}if(ac&&out){out.disconnect();out=ac.createGain();out.gain.value=vol;out.connect(ac.destination)}};
const start=()=>{halt();on=true;const L=list();cur=(cur%L.length+L.length)%L.length;
 if(cur<TUNES.length){ctx();step=0;next=ac.currentTime+.08;timer=setInterval(pump,60);pump()}
 else{const m=mine[cur-TUNES.length];el??=new Audio();el.volume=vol;el.onended=()=>skip(1);el.src=m.url;el.play().catch(async()=>{try{ctx();const b=await ac.decodeAudioData(await m.blob.arrayBuffer());if(!on||mine[cur-TUNES.length]!==m)return;src=ac.createBufferSource();src.buffer=b;src.connect(out);src.onended=()=>skip(1);src.start()}catch(e){toast('This song could not be played')}})}
 show()};
const stop=()=>{on=false;halt();show()};
const toggle=()=>on?stop():start();
const skip=d=>{cur+=d;start()};
const add=(files,keep=true)=>{for(const f of files){if(!f.type.startsWith('audio')&&!/\.(mp3|m4a|aac|ogg|wav|flac|opus)$/i.test(f.name))continue;mine.push({n:f.name.replace(/\.[^.]+$/,''),blob:f,url:URL.createObjectURL(f)});if(keep)db(s=>s.put(f,f.name),'readwrite')}show()};
// keep the chosen songs on this device
const db=(fn,mode='readonly')=>{try{const q=indexedDB.open('mc-songs',1);q.onupgradeneeded=()=>q.result.createObjectStore('s');q.onsuccess=()=>{try{fn(q.result.transaction('s',mode).objectStore('s'))}catch(e){}}}catch(e){}};
db(s=>{const q=s.getAll(),k=s.getAllKeys();q.onsuccess=()=>{q.result.forEach((b,i)=>{const n=b.name||String(k.result?.[i]||'Song');mine.push({n:n.replace(/\.[^.]+$/,''),blob:b,url:URL.createObjectURL(b)})});show()}});
const forget=()=>{stop();mine=[];cur=0;db(s=>s.clear(),'readwrite');show()};
// controls, used in the workshop and on the pause screen
const panel=(full)=>{const d=document.createElement('div');d.className='stereo';d.innerHTML='<p class="note2 stName" data-i18n="off"></p><div class="stBtns"><button type="button" class="alt" data-s="-1" aria-label="Previous song"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h2.500v14H6zM20 5v14L9.500 12z"/></svg></button><button type="button" class="alt" data-s="0" aria-label="Play or pause"></button><button type="button" class="alt" data-s="1" aria-label="Next song"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M15.500 5H18v14h-2.500zM4 5v14l10.500-7z"/></svg></button></div>'+(full?'<label class="row"><span>Volume</span><input type="range" min="0" max="100"></label><label class="alt stAdd"><span>Add songs from this phone</span><input type="file" accept="audio/*" multiple hidden></label><button type="button" class="alt" data-s="x">Remove my songs</button>':'');
 d.onclick=e=>{const b=e.target.closest('button');if(!b)return;const s=b.dataset.s;s==='x'?forget():s==='0'?toggle():skip(+s)};
 const r=d.querySelector('input[type=range]');if(r){r.value=vol*100;r.oninput=()=>{vol=r.value/100;opt.vMu=+r.value;save();if(out)out.gain.value=vol;if(el)el.volume=vol}}
 const f=d.querySelector('input[type=file]');if(f)f.onchange=()=>{add(f.files);f.value=''};ui.push(d);show();return d};
const show=()=>{ui=ui.filter((d,i)=>d.isConnected||i>=ui.length-2);const L=list();for(const d of ui){d.querySelector('.stName').textContent=L[(cur%L.length+L.length)%L.length];d.querySelector('[data-s="0"]').innerHTML=on?'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M6 5h4v14H6zM14 5h4v14h-4z"/></svg>':'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M7 4.500v15l12-7.500z"/></svg>'}};
let held=false;document.addEventListener('visibilitychange',()=>{if(document.hidden){if(on){held=true;stop()}}else if(held){held=false;start()}});
return {panel,toggle,skip,stop,add,get on(){return on},get title(){return list()[cur]}}})();
window.__stereo=STEREO;
const WS=(()=>{
const gar=(i=opt.car)=>{const G=opt.gar||(opt.gar={});return G[i]||(G[i]={own:{},lv:{}})};
if(!opt.gift){opt.gift=1;opt.coins+=3000;save()}
const PARTS=[['turbo','Turbo','More pull at every speed'],['nitro','Nitro boost','Longer and harder boost'],['tyres','Sport tyres','Grip and launch'],['gear','Gearbox','Quicker shifts'],['light','Light body','Less weight']],PP=[500,1100,2200];
const WHEELS=[['stock','Original',0],['alloy','Sport five',400],['six','Six spoke',500],['ten','Ten spoke',600],['mesh','Mesh',750],['dish','Deep dish',900],['auto','Steel',250],['mud','Off road',800]];
const RIMS=['#d3d8db','#1b1d20','#6d7276','#c9a227','#b3201a','#1c5fd0','#f4f5f2','#b87333'],CALS=['#b3201a','#f2c230','#1c5fd0','#18a558','#101214','#ff6a13'];
const INK=['#d3201a','#f4f5f2','#0f5fc4','#f2a900','#15181a','#0c7a5b','#ff6a13','#8b929a','#7b2cbf','#ff4d8d','#17c3b2','#6b3e26'];
const ZONES=[['zh','Bonnet'],['zr','Roof'],['zs','Bumpers and skirts']],ZP=150;
const GLASS=[null,['#080c0f',.3],['#05070a',.78],['#000000',.93],['#123a6b',.55],['#5a3a14',.55],['#3c1a5e',.55]],GN=['Original','Clear','Smoke','Black','Blue','Bronze','Purple'];
const FIN=['Gloss','Metallic','Matte','Chrome'],SPOIL=[['None',0],['Lip',300],['GT wing',800],['Drag wing',1200]],NEON=[null,'#00e5ff','#ff2bd6','#39ff14','#ff6a13','#3d6bff','#ffffff','rgb'];
const LAMPS=[null,'#f4f8ff','#ffc978','#2f7bff','#ff2b2b','#22ff6a','#b04bff','rgb'],LN=['Off','White','Warm','Blue','Red','Green','Purple','RGB'];
const rgb=m=>{const q=new T.Color();return function(){q.setHSL((performance.now()/4200)%1,1,.55);this.material.color.copy(q)}};
const glowT=()=>geoC.glowT??=new T.CanvasTexture(cv(64,64,g=>{const q=g.createRadialGradient(32,32,1,32,32,31);q.addColorStop(0,'rgba(255,255,255,1)');q.addColorStop(.35,'rgba(255,255,255,.45)');q.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=q;g.fillRect(0,0,64,64)}));
const basic=k=>k.pv&&!k.col; // texture-painted vehicles keep their paint
// ---- driving
const tune=k=>{const l=gar().lv,v=n=>l[n]||0;k.P*=(1+.05*v('turbo'))*(1+.02*v('light'));k.D*=1-.012*v('light');k.mu*=(1+.02*v('tyres'))*(1+.008*v('light'));k.tr*=1+.05*v('tyres');k.bk*=1+.02*v('tyres');k.nos=(k.nos||1)*(1+.14*v('nitro'));k.nb=(k.nb||1)*(1+.07*v('nitro'));gearing(k);k.sft*=1-.2*v('gear');return k};
// ---- looks
const geoC={};
const tint=(g0,rim,cal,key)=>geoC[key]??=(()=>{const g=g0.clone(),a=g.attributes.color;if(!a)return g;const R=rim&&new T.Color(rim),C=cal&&new T.Color(cal);for(let i=0;i<a.count;i++){const x=a.getX(i),y=a.getY(i),z=a.getZ(i),red=x>.08&&x>y*2.2,l=.3*x+.6*y+.1*z;if(red){if(C)a.setXYZ(i,C.r,C.g,C.b)}else if(R&&l>.07){const f=Math.min(1.5,l*2);a.setXYZ(i,R.r*f,R.g*f,R.b*f)}}return g})();
const wheels=(m,k,d)=>{if(!m.wh||k.real)return;const style=d.w||'stock';if(style==='stock'&&!d.rim&&!d.cal)return;
  m.wh.forEach(([h,w,fr],n)=>{const r=fr?k.WR:k.WRr||k.WR,side=Math.sign(h.position.x)||1;const g=w.geometry;g.boundingBox||g.computeBoundingBox();
   if(style!=='stock'){const wd=clamp(g.boundingBox.max.x-g.boundingBox.min.x,r*.45,r*1.1);w.geometry=geoC[['w',style,r,wd.toFixed(2),side,d.rim,d.cal].join()]??=hqW(r,wd,side,style,{rim:d.rim,cal:d.cal});w.material=pvM.wh??=mat({vertexColors:true,roughness:.42,metalness:.38,side:T.DoubleSide});for(const c of h.children)if(c!==w)c.visible=false}
   else{w.geometry=tint(g,d.rim,d.cal,['t',opt.car,n,d.rim,d.cal,g.attributes.position.count].join());for(const c of h.children)if(c!==w&&c.geometry&&d.cal)c.geometry=tint(c.geometry,null,d.cal,['c',opt.car,n,d.cal].join())}})};
const zones=(m,k,d)=>{const u=m.paint?.userData.stk;if(!u?.zh)return;const g=m.ext[0].geometry;g.boundingBox||g.computeBoundingBox();const b=g.boundingBox;
  u.zP.value.set(k.side?.[1]??.9,b.max.y-.2,b.min.y+.27);for(const [z] of ZONES){const c=d[z];if(c){const q=new T.Color(c);u[z].value.set(q.r,q.g,q.b,1)}else u[z].value.w=0}};
const finish=(m,d)=>{const p=m.paint,f=d.fin||0;if(!p||!f)return;if(f===1){p.metalness=.75;p.roughness=.26}else if(f===2){p.metalness=.15;p.roughness=.72;p.clearcoat=0;p.envMapIntensity=.6}else{p.metalness=1;p.roughness=.06;p.envMapIntensity=1.7}};
const extras=(m,k,d)=>{const body=m.ext[0];if(!body?.geometry.attributes.position)return;body.geometry.boundingBox||body.geometry.computeBoundingBox();const b=body.geometry.boundingBox,hx=b.max.x;
  if(d.sp&&!k.hv){const ray=new T.Raycaster(),probe=new T.Mesh(body.geometry,new T.MeshBasicMaterial({side:T.DoubleSide}));probe.updateMatrixWorld();const z=b.min.z+.28,x=Math.min(.55,hx*.6);ray.set(new T.Vector3(x,9,z),new T.Vector3(0,-1,0));const t=ray.intersectObject(probe,false)[0],y=t?t.point.y:b.max.y*.6,W2=hx*1.72,c=d.spc||'#141618',L=[];
   if(d.sp===1)L.push([box(W2*.82,.035,.2),c,0,y+.035,z,.18,0,0]);else{const h=d.sp===2?.24:.5,dp=d.sp===2?.3:.46;L.push([box(W2,.035,dp),c,0,y+h,z-.04,.12,0,0]);for(const s of [1,-1])L.push([box(.045,h,.13),'#17191b',s*x,y+h/2,z,-.12,0,0],[box(.025,.15,dp+.04),c,s*W2/2,y+h,z-.04,.12,0,0])}
   const q=new T.Mesh(join(L),new T.MeshPhysicalMaterial({vertexColors:true,roughness:.28,metalness:.4,clearcoat:1}));q.castShadow=true;m.b.add(q);m.ext.push(q)}
  if(d.neon){const c=NEON[d.neon],t=geoC.neonT??=(()=>{const x=new T.CanvasTexture(cv(128,256,g=>{g.filter='blur(14px)';g.strokeStyle='#fff';g.lineWidth=20;g.beginPath();g.roundRect(30,32,68,192,28);g.stroke();g.lineWidth=7;g.stroke()}));return x})();
   const q=new T.Mesh(new T.PlaneGeometry(hx*3.1,(b.max.z-b.min.z)*1.3),new T.MeshBasicMaterial({map:t,color:c==='rgb'?'#fff':c,transparent:true,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false}));if(c==='rgb')q.onBeforeRender=rgb();q.rotation.x=-Math.PI/2;q.position.set(0,.07,(b.max.z+b.min.z)/2);q.renderOrder=2;m.g.add(q)}
  lamps(m,k,d)};
// a lamp under each of the four corners: a coloured pool on the road that shows by day, plus a glow at night
const lamps=(m,k,d)=>{if(m.lampG){m.g.remove(m.lampG);m.lampG=null}d.lamp??=3;const body=m.ext[0];if(!d.lamp||!body?.geometry.attributes.position)return;body.geometry.boundingBox||body.geometry.computeBoundingBox();
  const bx=body.geometry.boundingBox,b=k.bike?{min:{z:-1.05,y:.16},max:{z:1.05}}:bx,hx=k.bike?.34:bx.max.x,c=LAMPS[d.lamp],isR=c==='rgb',col=isR?'#fff':c,G=m.lampG=new T.Group();
  const soft=new T.MeshBasicMaterial({map:glowT(),color:col,transparent:true,opacity:.85,depthWrite:false,toneMapped:false}),pool=new T.MeshBasicMaterial({map:glowT(),color:col,transparent:true,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false}),bulb=new T.MeshBasicMaterial({color:col,toneMapped:false});
  const put=(q,x,y,z,o)=>{q.position.set(x,y,z);q.renderOrder=o;if(isR)q.onBeforeRender=rgb();G.add(q);return q};
  for(const sx of [1,-1])for(const sz of [1,-1]){const x=sx*hx*.86,z=sz>0?b.max.z-.3:b.min.z+.3,y=Math.max(.17,b.min.y+.02);
    for(const [mt,size,h,o] of k.bike?[[soft,.95,.012,2],[pool,1.3,.016,3]]:[[soft,1.7,.012,2],[pool,2.3,.016,3]]){const p=new T.Mesh(new T.PlaneGeometry(size,size),mt);p.rotation.x=-Math.PI/2;p.userData.road=h;mt.polygonOffset=true;mt.polygonOffsetFactor=-4;mt.polygonOffsetUnits=-8;put(p,x*1.25,h,z,o)}
    if(!k.bike)put(new T.Mesh(new T.BoxGeometry(.05,.035,.05),bulb),x*1.03,y,z,0);const halo=new T.Sprite(new T.SpriteMaterial({map:glowT(),color:col,transparent:true,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false}));halo.scale.set(.55,.55,1);put(halo,x*1.08,y,z,4)}
  if(!k.bike)for(const sx of [1,-1])put(new T.Mesh(new T.BoxGeometry(.035,.035,(b.max.z-b.min.z)*.52),bulb),sx*hx*.9,Math.max(.17,b.min.y+.02),(b.max.z+b.min.z)/2,0);
  m.g.add(G)};
const lampNext=(m,ki)=>{const d=gar(ki);d.lamp=((d.lamp??3)+1)%LAMPS.length;(d.own||={}).lamp=1;save();lamps(m,KIT[ki],d);return LN[d.lamp]};
const lampSet=(m,ki)=>lamps(m,KIT[ki],gar(ki));
const look=(m,ki)=>{const d=gar(ki),k=KIT[ki];
  if(d.body&&m.paint&&!basic(k))m.paint.color.set(d.body);if(k.bike){lamps(m,k,d);return m}
  wheels(m,k,d);zones(m,k,d);finish(m,d);
  if(d.glass&&m.cab?.material){const g=m.cab.material=m.cab.material.clone();g.onBeforeCompile=pvM.gl?.onBeforeCompile||g.onBeforeCompile;g.color.set(GLASS[d.glass][0]);g.opacity=GLASS[d.glass][1];g.transparent=true}
  extras(m,k,d);return m};
const nameOf=ki=>{const d=gar(ki);return d.name?{t:d.name,c:d.nameC||'#f4f7f9'}:null};
// ---- the shop itself
let sec='parts';
const pay=(key,price)=>{const d=gar();if(d.own[key]||!price)return true;if(opt.coins<price){toast('Not enough coins. Drive to earn more.');return false}opt.coins-=price;d.own[key]=1;return true};
const redo=()=>{save();setCar(opt.car)};
const el=(tag,cls,txt)=>{const e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e};
const head=(box,t)=>box.append(el('h3',null,t));
const grid=(box,items,cls='wsg')=>{const g=el('div',cls);for(const it of items){const b=el('button',null);b.type='button';b.setAttribute('aria-pressed',!!it.on);if(it.c!==undefined){b.style.background=it.c||'transparent';b.setAttribute('aria-label',it.n||it.c||'Original');if(!it.c)b.textContent='✕'}else{b.append(el('b',null,it.n));if(it.sub)b.append(el('small',null,it.sub))}b.disabled=!!it.off;b.onclick=it.go;g.append(b)}box.append(g);return g};
const colours=(box,list,cur,set,none=true)=>{const g=grid(box,[...(none?[{c:null,on:!cur,go:()=>set(null)}]:[]),...list.map(c=>({c,on:cur===c,go:()=>set(c)}))],'wsc');const i=el('input');i.type='color';i.value=cur||list[0];i.setAttribute('aria-label','Any colour');i.onchange=()=>set(i.value);g.append(i)};
const price=(d,key,p,on)=>on?'Fitted':!p?'Free':d.own[key]?'Owned':p+' coins';
const draw=()=>{const box=$('wsBody');if(!box)return;const k=KIT[opt.car],d=gar();box.textContent='';$('wsCar').textContent=k.n;
 for(const b of $('wsTabs').children)b.setAttribute('aria-pressed',b.dataset.s===sec);$('ups').hidden=sec!=='parts';
 if(sec==='parts'){head(box,'More parts');grid(box,PARTS.map(([id,n,t])=>{const lv=d.lv[id]||0;return {n:n+'  '+'●'.repeat(lv)+'○'.repeat(3-lv),sub:lv<3?t+' · '+PP[lv]+' coins':t+' · Max',off:lv>2||opt.coins<PP[lv],go:()=>{if(opt.coins<PP[lv])return;opt.coins-=PP[lv];d.lv[id]=lv+1;save();coin();draw()}}}),'wsl')}
 else if(sec==='wheels'){if(k.real){head(box,'This car keeps its own wheels');return}head(box,'Wheel design');grid(box,WHEELS.map(([id,n,p])=>{const on=(d.w||'stock')===id;return {n,on,sub:price(d,'w'+id,p,on),go:()=>{if(!pay('w'+id,p))return;d.w=id;redo()}}}));
  head(box,'Rim colour');colours(box,RIMS,d.rim,c=>{d.rim=c;redo()});head(box,'Brake caliper colour');colours(box,CALS,d.cal,c=>{d.cal=c;redo()})}
 else if(sec==='paint'){if(basic(k)){head(box,'This vehicle keeps its own hand-painted body')}else{head(box,'Body');colours(box,INK,d.body,c=>{if(c)d.body=c;else delete d.body;redo()});
   head(box,'Finish');grid(box,FIN.map((n,i)=>{const p=i?[0,200,300,900][i]:0,on=(d.fin||0)===i;return {n,on,sub:price(d,'f'+i,p,on),go:()=>{if(!pay('f'+i,p))return;d.fin=i;redo()}}}));
   if(!k.real)for(const [z,n] of ZONES){head(box,n);if(d.own[z])colours(box,INK,d[z],c=>{d[z]=c;redo()});else grid(box,[{n:'Unlock separate colour',sub:ZP+' coins',go:()=>{if(!pay(z,ZP))return;d[z]='#15181a';redo()}}],'wsl')}}
  if(!k.pv){head(box,'Window tint');grid(box,GN.map((n,i)=>{const p=i>1?200:0,on=(d.glass||0)===i;return {n,on,sub:price(d,'g'+i,p,on),go:()=>{if(!pay('g'+i,p))return;d.glass=i;redo()}}}))}}
 else if(sec==='extras'){if(!k.hv){head(box,'Spoiler');grid(box,SPOIL.map(([n,p],i)=>{const on=(d.sp||0)===i;return {n,on,sub:price(d,'s'+i,p,on),go:()=>{if(!pay('s'+i,p))return;d.sp=i;redo()}}}));if(d.sp){head(box,'Spoiler colour');colours(box,INK,d.spc,c=>{d.spc=c;redo()})}}
  head(box,'Corner lights under the car');grid(box,LN.map((n,i)=>{const on=(d.lamp??3)===i;return {n,on,sub:on?'On':'Free',go:()=>{d.lamp=i;redo()}}}));
  head(box,'Neon under the car');grid(box,NEON.map((c,i)=>({c:c==='rgb'?'conic-gradient(red,#ff0,#0f0,#0ff,#00f,#f0f,red)':c,n:'Neon '+i,on:(d.neon||0)===i,go:()=>{if(i&&!pay('neon',600))return;d.neon=i;redo()}})),'wsc');if(!d.own.neon)box.append(el('p','note2','Neon kit: 600 coins, every colour included.'))}
 else if(sec==='music'){head(box,'Car stereo');box.append(STEREO.panel(true));box.append(el('p','note2','The three tunes are made for this game. Songs you add stay on this device.'))}
 else{head(box,'Your name on the back of the car');const f=el('input','wsName');f.id='wsName';f.maxLength=14;f.placeholder='Type a name';f.value=d.name||'';f.autocomplete='off';box.append(f);
  grid(box,[{n:'Put it on the car',sub:d.own.name?'Owned':'300 coins',go:()=>{const v=f.value.trim();if(v&&!pay('name',300))return;d.name=v;redo()}},{n:'Remove',off:!d.name,go:()=>{d.name='';redo()}}],'wsl');
  head(box,'Letter colour');colours(box,INK,d.nameC,c=>{d.nameC=c;redo()});box.append(el('p','note2','Drag the car to see it from behind.'))}};
$('wsTabs').onclick=e=>{const b=e.target.closest('button');if(!b)return;sec=b.dataset.s;draw()};
$('wsOpen').onclick=()=>tab('shop');$('stPause').append(STEREO.panel(false));
document.querySelector('.sw[data-k=col]').addEventListener('click',e=>{if(e.target.closest('button'))delete gar().body},true);
return {tune,look,nameOf,draw,gar,lampNext,lampSet}})();
window.__ws=WS;
const PR=[200,450,900,1600,2600],UPN=['Engine','Brakes','Handling'],lev=()=>opt.up[opt.car]||(opt.up[opt.car]=[0,0,0]);
const coin=()=>{const l=lev();$('coins').textContent=opt.coins.toLocaleString('en');$('ups').querySelectorAll('button').forEach((b,i)=>{const n=l[i];b.children[1].textContent=n<5?PR[n]:'Max';b.children[2].firstChild.style.width=n*20+'%';b.disabled=n>4||opt.coins<PR[n]});me.k={...me.m.k,P:me.m.k.P*(1+.055*l[0]),mu:me.m.k.mu*(1+.022*l[2]),br:1+.08*l[1]};window.__ws?.tune(me.k);window.__ws?.draw()};
$('ups').innerHTML=UPN.map(n=>`<button><b>${n}</b><span></span><div><i></i></div></button>`).join('');$('ups').querySelectorAll('button').forEach((b,i)=>b.onclick=()=>{const l=lev(),c=PR[l[i]];if(l[i]>4||opt.coins<c)return;opt.coins-=c;l[i]++;save();coin()});
const stickOn=(m=me.m,n=+opt.stk||0,co)=>{const u=m.paint.userData.stk,c=m.paint.color,l=.3*c.r+.6*c.g+.1*c.b;u.stk.value=stickers(n);u.sOn.value=n?1:0;u.sA.value.set(co||(l>.35?'#14171a':'#f3f3ee'));u.sB.value.set(c.r>.5&&c.g<.35?'#f2c230':'#ff6a13')};const needs=i=>carFiles(i,opt.q>0).filter(n=>!okF[n]);const seen=[];const keepCar=i=>{const k=KIT[i];if(!k.sc)return;const n=k.sc;seen.splice(0,seen.length,...seen.filter(q=>q!==n),n);while(seen.length>(WEAK?2:6)){const o=seen.shift(),G=SCG[o];delete SCG[o];delete window.SCAR[o];delete okF['s-'+o];delete jobF['s-'+o];if(G)for(const q of Object.values(G))for(const e of [q].flat())e?.dispose?.()}};let wantCar=null;
const later=()=>{(async()=>{const go=async l=>{for(const n of l)if(!okF[n])try{for(let i=0;i<3&&state!=='menu'&&!paused&&gov.avg>1/28;i++)await wait(1200);while(performance.now()<busyT+1500)await wait(400);await need(n)}catch(e){}};
 await go(driveFiles());await go(['sounds','textures','trees','people','real-sounds']);if(!WEAK)await go(['bike-model','bike2-model','riders'])})()};
const setCar=n=>{{const i=((n%KIT.length)+KIT.length)%KIT.length,L=needs(i);wantCar=i;if(L.length){toast('Loading '+KIT[i].n);needAll(L).then(()=>{if(wantCar===i)setCar(i)},()=>{if(wantCar===i)toast('Could not load. Check the connection')});return}}SFX.press(0);opt.car=((n%KIT.length)+KIT.length)%KIT.length;save();const old=me.m;if(HW.cock.parent===old.b)old.b.remove(HW.cock);old.g.removeFromParent();DMG.mend(old.ext);old.paint?.dispose?.();me.dm=null;me.m=makeCar(opt.car,COLS[opt.col],7,!opt.q);stickOn();if(!GAR.on)(HW.on?HW.S:AR.on?AR.S:scene).add(me.m.g);card();GAR.adopt();keepCar(opt.car)};
$('prev').onclick=()=>nextCar(-1);$('next').onclick=()=>nextCar(1);for(const b of $('cats').children)b.onclick=()=>{const c=+b.dataset.c;if(c!==catOf(opt.car))setCar(lastIn[c]??shelf(c)[0])};
$('fs').hidden=!document.fullscreenEnabled;$('fs').onclick=async()=>{try{if(document.fullscreenElement)await document.exitFullscreen();else{await document.documentElement.requestFullscreen();await screen.orientation?.lock?.('landscape')}}catch(e){}};
$('start').onclick=()=>{if(touch){if(opt.fsc&&document.fullscreenEnabled&&!document.fullscreenElement)document.documentElement.requestFullscreen({navigationUI:'hide'}).then(()=>screen.orientation?.lock?.('landscape')).catch(()=>{});try{navigator.wakeLock?.request('screen').catch(()=>{})}catch(e){}if(W<H)setTimeout(()=>{if(innerWidth<innerHeight)toast('Turn your phone sideways for the full view')},900)}begin()};
let dl=null;if(window.claude?.use)window.claude.use('downloads').then(d=>dl=d).catch(()=>{});
document.querySelectorAll('[data-photo]').forEach(b=>b.onclick=async()=>{const t=b.textContent;b.disabled=true;b.textContent='Rendering';await new Promise(r=>setTimeout(r,40));try{const p=await FX.photo(+b.dataset.photo),fn='aaru-cargame-'+p.w+'x'+p.h+'.jpg';if(dl)await dl.save({filename:fn,data:p.blob});else{const a=document.createElement('a');a.href=URL.createObjectURL(p.blob);a.download=fn;a.click();setTimeout(()=>URL.revokeObjectURL(a.href),20000)}toast('Photo ready: '+p.w+' \u00d7 '+p.h)}catch(e){toast(/memory|size|alloc/i.test(String(e))?'This device has too little memory for that size. Try 4K.':'The photo was not saved')}b.disabled=false;b.textContent=t;FX.fit();FX.render(act,cam)});$('resume').onclick=()=>{pause(false);if(opt.steer==='tilt')level()};$('bPause').onclick=()=>pause(true);$('bCam').onclick=camSw;$('bReset').onclick=resetCar;$('bLt').onclick=lightSw;
document.querySelectorAll('[data-act]').forEach(b=>b.onclick=()=>b.dataset.act==='menu'?menu():begin());
if(touch)document.querySelectorAll('[data-pc]').forEach(e=>e.remove());
const tab=t=>{document.querySelectorAll('.tabs button[data-t]').forEach(b=>b.setAttribute('aria-selected',b.dataset.t===t));for(const i of ['car','shop','map','race'])$('p-'+i).hidden=i!==t;if(t==='shop')window.__ws?.draw();$('menu').scrollTop=0};
document.querySelectorAll('.tabs button[data-t]').forEach(b=>b.onclick=()=>tab(b.dataset.t));tab('car');
document.querySelector('.sw').innerHTML=COLS.map((c,i)=>`<button data-v="${i}" style="background:${c}" aria-label="${CNAME[i]}"></button>`).join('');
const NOTE={wheel:'Put your thumb on the wheel and turn it. Let go and it centres itself.',tilt:'Lean the phone left and right like a wheel. The angle you hold at the start is straight ahead.',slide:'Put your thumb on the left of the screen and slide it.',btn:'Hold the arrows. Keyboard: arrows or WASD, Space drift, Shift nitro, X wheelie, H horn, L lights, C camera, R reset.'};
const marks=()=>{document.querySelectorAll('[data-k]').forEach(s=>[...s.children].forEach(b=>b.setAttribute('aria-pressed',opt[s.dataset.k]==b.dataset.v)));document.querySelectorAll('.sens').forEach(l=>{l.children[0].value=opt.sens;l.children[1].textContent=opt.sens});$('set').dataset.steer=opt.steer;$('set').dataset.q=opt.q;document.querySelectorAll('[data-r]').forEach(e=>{e.value=opt[e.dataset.r];e.nextElementSibling.textContent=(e.min<0&&e.value>0?'+':'')+e.value+e.dataset.suf});document.body.dataset.steer=es();document.body.dataset.auto=opt.auto;document.querySelectorAll('[data-m]').forEach(e=>e.hidden=!e.dataset.m.includes(opt.mode));{const c=opt.mode===2||opt.mode===3?opt.loc:opt.mode===4?(opt.ow==='jungle'?'jungle':'arena'):'circuit';document.querySelectorAll('#maps button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===c))}best()};
document.querySelectorAll('.sens input').forEach(e=>e.oninput=()=>{opt.sens=+e.value;save();marks()});
document.body.dataset.mtx=opt.gbx==1?'1':'0';
const HK=['hScore','hNav','hMsg','hDmg','hMap','hDial','hLab','oLt','oGx','oMu','oEye','oHd','oCam','oRes','oHn','oDr','oWh','oWi'],hidePaint=()=>{document.body.dataset.h=(opt.clean?'hScore hNav hMsg hDmg hMap hLab hClean oLt oGx oMu ':'')+HK.filter(k=>!+opt[k]).join(' ');$('bEye').dataset.on=opt.clean?1:0};hidePaint();$('bEye').onclick=()=>{opt.clean=opt.clean?0:1;save();marks();hidePaint()};
const mixer=()=>{if(!A)return;S.m.gain.value=opt.snd?.5*opt.vM/100:0;for(const k of ['vE','vX','vV','vH'])S[k].gain.value=opt[k]/100};
const shade=()=>{sun.castShadow=!!opt.shd;HW.shade(!!opt.shd)},fade=()=>{$('hud').style.opacity=opt.hop<100?opt.hop/100:''};glow2=()=>{$('view').style.filter=!opt.q&&opt.bri!=100?'brightness('+opt.bri/100+')':''};shade();fade();glow2();
const gust=()=>{windK.value=[.35,1,1.9][opt.wnd]};gust();
const APPLY={wnd:gust,bri:glow2,shd:shade,hop:fade,hcam:()=>{opt.cam=[2,0,1,3][opt.hcam];save()},hl:()=>{if(state!=='menu'){me.lt=opt.hl===1?1:opt.hl===2?0:me.lt;lamps()}},...Object.fromEntries([...HK,'clean'].map(k=>[k,hidePaint])),gbx:()=>{document.body.dataset.mtx=opt.gbx==1?'1':'0'},lang:()=>{I18N.set(opt.lang);pchip()},country:()=>{pchip();newPlate();HW.plates?.()},driver:()=>{pchip();pval();HW.seatDriver(me.m)},mode:()=>{$('start').textContent=opt.mode?'Drive':'Start race'},wet:()=>{weather();best()},night:()=>weather(),horn:()=>{if(A){SFX.press(1);setTimeout(()=>SFX.press(0),550)}else{audio();setTimeout(()=>{SFX.press(1);setTimeout(()=>SFX.press(0),550)},60)}},col:()=>{me.m.paint.color.set(COLS[opt.col]);stickOn()},stk:()=>stickOn(),snd:mixer,vM:mixer,vE:mixer,vX:mixer,vV:mixer,vH:mixer,line:()=>driveLine.visible=!!opt.line&&state!=='menu',q:()=>{glow2();gov.down=gov.low=0;quality();if(REAL&&KIT[opt.car].real||KIT[opt.car].pc!=null)setCar(opt.car)},res:()=>quality(),amo:()=>FX.space(),meter:()=>{$('fps').hidden=!opt.meter},pad:()=>{document.body.dataset.pad=opt.pad},steer:()=>{if(opt.steer==='tilt')tiltOn()}};
// every country has its own map; only maps that exist are offered
const homeMap=()=>{const m={in:'mumbai',bd:'dhaka',ae:'dubai',uk:'london',us:'newyork'}[opt.country];if(HW.locs().includes(m)){opt.loc=m;save();marks()}};
document.querySelectorAll('[data-k="loc"] button').forEach(b=>{if(!HW.locs().includes(b.dataset.v))b.remove()});if(!HW.locs().includes(opt.loc))opt.loc='coast';
document.querySelectorAll('[data-k]').forEach(s=>s.onclick=e=>{const b=e.target.closest('button');if(!b)return;const k=s.dataset.k;opt[k]=isNaN(b.dataset.v)?b.dataset.v:+b.dataset.v;save();marks();APPLY[k]?.()});
$('maps').onclick=e=>{const b=e.target.closest('button');if(!b)return;const l=b.dataset.l;if(l==='circuit')opt.mode=opt.mode===1?1:0;else if(l==='arena'||l==='jungle'){opt.mode=4;opt.ow=l}else{opt.loc=l;if(opt.mode!==3)opt.mode=2}save();marks();APPLY.mode()};
stickOn();
/* ---------- player profile ---------- */
const LNAME={en:'English',hi:'हिन्दी',bn:'বাংলা'},CNAME2={in:'India',bd:'Bangladesh',us:'USA',uk:'UK',ae:'UAE'};
const pchip=()=>{const n=(opt.pname||'').trim(),g=+opt.driver;$('pcN').textContent=n||I18N.tr('Driver');$('pcI').textContent=(n||'D').slice(0,1).toUpperCase();$('pcI').dataset.g=g;
 $('pcC').textContent=CNAME2[opt.country]||'India';$('pcG').textContent=g===2?'Female':g===1?'Male':'Mix';$('pcL').textContent=LNAME[opt.lang]||'English';$('pcL').lang=opt.lang};
const pval=()=>{const ok=opt.driver===1||opt.driver===2;$('pSave').disabled=!ok;$('pNeed').hidden=ok};
const openProf=()=>{$('pName').value=opt.pname||'';$('pClose').hidden=!opt.pdone;$('pSave').textContent=opt.pdone?'Save':"Let's drive";$('prof').hidden=$('profBg').hidden=false;marks();pval();setTimeout(()=>$(opt.pdone?'pClose':'pName')?.focus({preventScroll:true}),60)};
const closeProf=()=>{$('prof').hidden=$('profBg').hidden=true;pchip()};
$('pName').addEventListener('keydown',e=>{e.stopPropagation();if(e.key==='Enter')e.target.blur()});$('pName').addEventListener('keyup',e=>e.stopPropagation());
$('pName').oninput=e=>{opt.pname=e.target.value.replace(/[<>"]/g,'').slice(0,16);save();pchip()};
$('pSave').onclick=()=>{if($('pSave').disabled)return;opt.pname=$('pName').value.replace(/[<>"]/g,'').trim().slice(0,16);if(!opt.pdone)homeMap();opt.pdone=1;save();closeProf()};
$('pClose').onclick=()=>{if(opt.pdone)closeProf()};$('profBg').onclick=()=>{if(opt.pdone)closeProf()};
$('pchip').onclick=openProf;document.addEventListener('click',e=>{if(e.target.closest?.('.pedit'))openProf()});
/* ---------- settings screen: one section at a time, A to Z ---------- */
{const box=$('set'),nav=$('sNav'),secs=[...document.querySelectorAll('.ssec')];let cur='control',arm=0;
 const garage=()=>state==='menu',usable=e=>[...e.children].some(c=>!c.classList.contains('sh')&&!(c.classList.contains('gar')&&!garage()));
 const go=id=>{cur=id;for(const e of secs)e.hidden=e.dataset.s!==id;for(const b of nav.children){const on=b.dataset.s===id;b.setAttribute('aria-selected',on);if(on)b.scrollIntoView({block:'nearest',inline:'nearest'})}$('sBody').scrollTop=0;rearm();if(id==='light')under();if(id==='music'&&!$('stSet').children.length)$('stSet').append(window.__stereo.panel(true))};
 const under=()=>{const W=window.__ws,d=W.gar(),at=d.lamp??3;$('uLt').replaceChildren(...['Off','White','Warm','Blue','Red','Green','Purple','RGB'].map((n,i)=>{const b=document.createElement('button');b.type='button';b.textContent=n;b.setAttribute('aria-pressed',i===at);b.onclick=()=>{d.lamp=i;(d.own||={}).lamp=1;save();W.lampSet(me.m,opt.car);under()};return b}))};
 const rearm=()=>{arm=0;$('rAll').textContent='Reset all settings'};
 const apply=ks=>{for(const k of ks)if(k in DEF)opt[k]=DEF[k];save();marks();for(const k of ks)if(k!=='horn'&&k!=='steer')APPLY[k]?.()};
 const keysOf=e=>[...e.querySelectorAll('[data-k],[data-r]')].map(x=>x.dataset.k||x.dataset.r).concat(e.querySelector('.sens')?['sens']:[]);
 const open=()=>{box.dataset.in=garage()?'garage':'drive';for(const e of secs)nav.querySelector(`[data-s="${e.dataset.s}"]`).hidden=!usable(e);if(nav.querySelector(`[data-s="${cur}"]`).hidden)cur='control';box.hidden=false;marks();go(cur)},close=()=>{box.hidden=true};
 nav.onclick=e=>{const b=e.target.closest('button');if(b)go(b.dataset.s)};$('oSet').onclick=$('oSet2').onclick=open;$('sClose').onclick=close;
 document.querySelectorAll('.sdef').forEach(b=>b.onclick=()=>{const e=b.closest('.ssec');apply(keysOf(e));if(e.dataset.s==='light'){delete window.__ws.gar().lamp;window.__ws.lampSet(me.m,opt.car);under();save()}toast(I18N.tr('Default settings are back'))});
 document.querySelectorAll('[data-r]').forEach(e=>e.oninput=()=>{opt[e.dataset.r]=+e.value;save();marks();APPLY[e.dataset.r]?.()});
 $('tCal').onclick=()=>{level();toast(I18N.tr('This is straight ahead now'))};
 // the player, the garage and the score stay; only the settings go back
 $('rAll').onclick=()=>{if(!arm){arm=1;$('rAll').textContent='Tap again to reset';return}const keep=['mode','country','driver','lang'];apply([...new Set(secs.flatMap(keysOf))].filter(k=>!keep.includes(k)));rearm();toast(I18N.tr('Default settings are back'))};
 addEventListener('keydown',e=>{if(box.hidden||document.getElementById('hedit')||!$('prof').hidden)return;if(e.code==='Escape')close();e.stopImmediatePropagation()},true);
 window.__set={open,close,go,secs:()=>secs.map(e=>e.dataset.s)}}
I18N.set(opt.lang);pchip();if(!opt.pdone)openProf();
card();
{const cx=430,cy=150,A=[];let d='';for(let i=0;i<17;i++){const a=i*.37+rnd()*.2;let x=cx,y=cy;A.push([]);d+=`M${x} ${y}`;for(let k=1;k<8;k++){x=cx+Math.cos(a+(rnd()-.5)*.16)*k*k*9;y=cy+Math.sin(a+(rnd()-.5)*.16)*k*k*6.5;A[i].push([x,y]);d+=`L${x|0} ${y|0}`}}for(let k=1;k<5;k++)for(let i=0;i<17;i++)if(rnd()<.7){const p=A[i][k],q=A[(i+1)%17][k];d+=`M${p[0]|0} ${p[1]|0}L${q[0]|0} ${q[1]|0}`}$('crk').setAttribute('d',d)}
quality();weather();marks();APPLY.meter();APPLY.pad();menu();
frame(.016);FX.space();FX.render(act,cam);
$('start').disabled=false;$('start').textContent=opt.mode?'Drive':'Start race';
window.__nav.init();{const gx=$('bGx'),paint2=()=>{const t=opt.gbx==1?'Manual':'Auto';if(gx._t!==t)gx.textContent=gx._t=t;gx.classList.toggle('on',opt.gbx==1);$('bMu').classList.toggle('on',STEREO.on)},mp=$('muP');
 gx.addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(document.body.dataset.hudedit)return;const m=opt.gbx==1?0:1;opt.gbx=m;opt.auto=m?0:1;save();marks();for(const k of ['gbx','auto'])APPLY[k]?.();document.body.dataset.auto=opt.auto;say(m?'Manual gears':'Automatic gears',1.6);paint2()});
 $('bMu').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(document.body.dataset.hudedit)return;if(!mp.firstChild){mp.append(STEREO.panel(true));const c=document.createElement('button');c.type='button';c.className='alt';c.textContent='Close';c.onclick=()=>mp.hidden=true;mp.append(c);mp.addEventListener('pointerdown',q=>q.stopPropagation())}mp.hidden=!mp.hidden;$('navP').hidden=true});setInterval(paint2,300)}
setInterval(()=>{const m=me.m;if(m&&!m.lampT&&m.ext){m.lampT=1;WS.lampSet(m,opt.car)}if(KIT[opt.car]?.bike&&!opt.bkc){opt.bkc=1;if(opt.hcam===0)opt.hcam=1;if(opt.cam===2)opt.cam=0;save()}},400);
$('bUg').addEventListener('pointerdown',e=>{e.preventDefault();e.stopPropagation();if(document.body.dataset.hudedit)return;const n=WS.lampNext(me.m,opt.car);if(HW.on){if(opt.hcam===0)opt.hcam=1}else if(opt.cam===2)opt.cam=0;$('bUg').textContent=n==='Off'?'Light':n});
const people0=()=>{if(!PPL&&window.PEOPLE){PPL=mkPPL();if(me.m.k.bar)HW.seatDriver(me.m)}};afterF.people=people0;if(window.PEOPLE)people0();
afterF['world-kit']=()=>JG.load();if(window.WORLD)JG.load();
const TV=(()=>{let el=null,tx=null,mode='',url='',old=null,yt=null,tall=null,last=null,vis=null,blk=null;const cl=HW.cl,glass=cl.scrG.children.find(o=>o.material===cl.scr),HOLE=new T.ShaderMaterial({vertexShader:'void main(){gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',fragmentShader:'void main(){gl_FragColor=vec4(0.);}',blending:T.NoBlending}),home=cl.scrG.position.clone(),turn=cl.scrG.rotation.clone(),PW=356,PH=200;
 const seat=()=>{const p=!!mode&&W<H;if(p===tall)return;tall=p;cl.tvP=p;const g=cl.scrG;if(p){g.position.set(cl.E+.097,-.213,.581);g.rotation.set(-.2,Math.PI,0);g.scale.setScalar(.64)}else{g.position.copy(home);g.rotation.copy(turn);g.scale.setScalar(1)}};
 const inside=()=>{if(me.m.k.bike)toast(I18N.tr('A motorcycle has no screen. Choose a car'));opt.hcam=0;opt.cam=2;save();marks()};
 const stop=()=>{if(el){el.pause();el.removeAttribute('src');el.load()}if(url){URL.revokeObjectURL(url);url=''}cl.tv=0;if(old){cl.scr.map=old;cl.scr.needsUpdate=true;old=null}tx?.dispose();tx=null;if(yt){yt.remove();yt=null}glass.material=cl.scr;window.__hole=0;mode='';seat();ui()};
 const file=f=>{if(!f)return;stop();el??=Object.assign(document.createElement('video'),{playsInline:true,loop:true});url=URL.createObjectURL(f);el.src=url;el.volume=clamp(opt.vMu/100,0,1);window.__stereo?.stop?.();
  el.onerror=()=>{if(mode){stop();toast(I18N.tr('This video cannot be played here'))}};el.onloadeddata=()=>{tx=new T.VideoTexture(el);tx.colorSpace=T.SRGBColorSpace;const a=el.videoWidth/el.videoHeight/(.272/.153);tx.center.set(.5,.5);if(a>1)tx.repeat.set(1,a);else tx.repeat.set(1/a,1);tx.offset.set(0,0);cl.tv=1;old=cl.vrt.texture;cl.scr.map=tx;cl.scr.toneMapped=false;
   cl.scr.onBeforeCompile=q=>{q.fragmentShader=q.fragmentShader.replace('#include <map_fragment>','#include <map_fragment>\nif(vMapUv.x<0.||vMapUv.x>1.||vMapUv.y<0.||vMapUv.y>1.)diffuseColor.rgb=vec3(0.);')};cl.scr.needsUpdate=true};
  mode='file';el.play().catch(()=>{});inside();ui();toast(I18N.tr('Playing on the car screen'))};
 const idOf=s=>{s=String(s||'').trim();const m=s.match(/(?:youtu\.be\/|[?&]v=|\/(?:shorts|embed|live|v)\/)([\w-]{11})/);return m?m[1]:/^[\w-]{11}$/.test(s)?s:null};
 const link=s=>{const id=idOf(s);if(!id){toast(I18N.tr('This is not a YouTube link'));return}stop();window.__stereo?.stop?.();mode='yt';yt=document.createElement('div');yt.id='ytv';cl.tv=1;glass.material=HOLE;last=null;vis=null;
  const f=document.createElement('iframe');f.allow='autoplay; encrypted-media; picture-in-picture; fullscreen';f.referrerPolicy='strict-origin-when-cross-origin';f.title='YouTube';f.src='https://www.youtube-nocookie.com/embed/'+id+'?autoplay=1&playsinline=1&rel=0&loop=1&enablejsapi=1&playlist='+id;yt.append(f);document.body.append(yt);
  inside();ui();toast(I18N.tr('Stop the car and tap the video twice for its YouTube buttons'))};
 // some places (such as a preview inside another site) do not let YouTube in
 document.addEventListener('securitypolicyviolation',e=>{if(yt&&/youtube/.test(e.blockedURI)){stop();toast(I18N.tr('YouTube is blocked in this preview. Open the game from its own web address.'))}});
 // YouTube's player is laid exactly over the glass of that display, in the same perspective
 const v=new T.Vector3(),CN=[[-.136,.0765],[.136,.0765],[.136,-.0765],[-.136,-.0765]];
 const step=()=>{seat();if(!yt)return;const on=!me.m.k.bike&&cock.visible!==false&&(HW.on||state!=='menu')&&state!=='menu'&&(HW.on?opt.hcam===0:opt.cam===2);window.__hole=on?1:0;if(up1&&(!on||Math.abs(me.v)>.6))lower();if(on!==vis){vis=on;yt.style.visibility=on?'':'hidden';try{yt.firstChild.contentWindow.postMessage(JSON.stringify({event:'command',func:on?'playVideo':'pauseVideo',args:[]}),'*')}catch(e){}}if(!on)return;
  cam.updateMatrixWorld();cl.scrG.updateWorldMatrix(true,false);const P=CN.map(([x,y])=>{v.set(x,y,.001).applyMatrix4(cl.scrG.matrixWorld).project(cam);return [(v.x+1)/2*W,(1-v.y)/2*H]}),wd=Math.hypot(P[1][0]-P[0][0],P[1][1]-P[0][1]);if(P.flat().some(n=>!isFinite(n))||v.z>1)return;
  // the film is a little larger than its window, so small shakes of the car never move it
  if(last&&last.every((n,i)=>Math.abs(n-P.flat()[i])<Math.max(1,wd*.012)))return;last=P.flat();{const cx=(P[0][0]+P[2][0])/2,cy=(P[0][1]+P[2][1])/2;for(const p of P){p[0]+=(p[0]-cx)*.045;p[1]+=(p[1]-cy)*.045}}
  const [[x0,y0],[x1,y1],[x2,y2],[x3,y3]]=P,dx1=x1-x2,dx2=x3-x2,sx=x0-x1+x2-x3,dy1=y1-y2,dy2=y3-y2,sy=y0-y1+y2-y3,D=dx1*dy2-dx2*dy1,g=(sx*dy2-dx2*sy)/D,h=(dx1*sy-sx*dy1)/D,a=x1-x0+g*x1,b=x3-x0+h*x3,d=y1-y0+g*y1,e=y3-y0+h*y3;
  yt.style.transform=`matrix3d(${[a/PW,d/PW,0,g/PW,b/PH,e/PH,0,h/PH,0,0,1,0,x0,y0,0,1].map(n=>+n.toFixed(8)).join()})`};
 // YouTube's own buttons: only with the car standing still, by two quick taps on the film. It goes back behind the hands as soon as the car rolls
 let up1=0,lt2=0;const lower=()=>{up1=0;if(yt)yt.style.zIndex=-1};document.addEventListener('pointerdown',e=>{if(!yt||!vis||!/^(view|pads|hud)$/.test(e.target.id))return;const r=yt.getBoundingClientRect(),hit=e.clientX>r.left&&e.clientX<r.right&&e.clientY>r.top&&e.clientY<r.bottom;if(up1){if(!hit)lower();return}if(!hit||Math.abs(me.v)>.4){lt2=0;return}const n=e.timeStamp;if(n-lt2<380){up1=1;yt.style.zIndex=4;lt2=0}else lt2=n},true);
 const cock=HW.cock,ui=()=>{const b=$('tvStop');if(b)b.disabled=!mode};
 $('tvGo').onclick=()=>{opt.yt=$('tvUrl').value.trim();save();link(opt.yt);if(mode)window.__set.close()};$('tvUrl').value=opt.yt||'';$('tvUrl').onkeydown=e=>{e.stopPropagation();if(e.key==='Enter')$('tvGo').click()};$('tvUrl').onkeyup=e=>e.stopPropagation();
 $('tvFile').onchange=e=>{file(e.target.files[0]);e.target.value='';window.__set.close()};$('tvStop').onclick=stop;ui();
 return {file,link,stop,step,idOf,get mode(){return mode}}})();
if('serviceWorker' in navigator&&location.protocol==='https:'&&/\.github\.io$/.test(location.hostname))setTimeout(()=>{navigator.serviceWorker.register('sw.js').then(()=>navigator.serviceWorker.ready).then(g=>setTimeout(()=>g.active?.postMessage('all'),6000)).catch(()=>{});navigator.storage?.persist?.();navigator.serviceWorker.addEventListener('message',e=>{if(e.data==='offline-ready')try{if(!localStorage.aaruOff){localStorage.aaruOff=1;toast('Saved: the game now works without internet')}}catch(x){}})},1500);
window.game={get aud(){return {A,S}},VOX,revTest(i,x,th){return RSND.engine(true,x,th,i,3)},evTest(k,x){return evVoice({k},true,x,1)},audio,TV,wheel(a){whOn=a!=null;whA=a||0;if(whOn)whS=whA;read()},files:i=>needAll(carFiles(i,opt.q>0)),ready:()=>needAll(driveFiles()),wind,windK,FX,NAV:window.__nav,garA:v=>{GAR.ang=v},vehicle,get PPL(){return PPL},cam,mats:HW.mats,get A(){return A},get S(){return S},SFX,AR,lightSw,DMG,KIT,tiltTo,setCar,get steer(){return inp.s},LEN,N,K,VP,LD,P,cars,me,inp,opt,step,frame,begin,menu,weather,grid,R,get state(){return state},get raceT(){return raceT},auto(v){autoTest=v},stop(){run=false},HW,FX,GAR,gov,VIS,draw(){BIRDS.step(.05,act,!opt.night&&!opt.wet&&state!=='menu');FX.render(act,cam);(/hMap/.test(document.body.dataset.h||'')&&!document.getElementById('hedit')||VIS.inset())},go(s){for(let i=0;i<s*120;i++){if(i%2==0)frame(1/60)}}};
requestAnimationFrame(t=>{last=t;loop(t)});setTimeout(later,300);
};
// let the menu paint first, and wait briefly for the lettering used on the signs
const lib=u=>new Promise((ok,no)=>{const e=document.createElement('script');e.src=u;e.async=true;e.onload=ok;e.onerror=()=>{e.remove();no(Error(u))};document.head.append(e)});
const extra=(k,u)=>window[k]?Promise.resolve():lib(u).catch(()=>{});
const getLib=async()=>{if(window.THREE){T=window.THREE;return}for(const u of ['three.min.js','https://cdn.jsdelivr.net/npm/three@0.160.0/build/three.min.js','https://unpkg.com/three@0.160.0/build/three.min.js','https://cdn.jsdelivr.net/npm/three@0.159.0/build/three.min.js'])try{await lib(u);if(window.THREE){T=window.THREE;return}}catch(e){}};
const fail=t=>{$('start').disabled=false;$('start').textContent=t+' Tap to retry';$('start').onclick=()=>location.reload()};
{const o=(()=>{try{return JSON.parse(localStorage.getItem('marine-circuit')||'{}')||{}}catch(e){return {}}})();const hi=(o.q??(WEAK?0:1))>0,L=carFiles(CARF[o.car|0]&&o.car!=null?o.car|0:8,hi),f0=Promise.race([document.fonts.load('italic 800 40px Saira'),wait(900)]).catch(()=>{});
 const show=f=>{$('start').textContent='Loading  '+Math.round(f*100)+' %';$('start').style.setProperty('--lp',f)};show(.04);let a=0;const lp=getLib().then(()=>{a=.25;show(.3)});
 Promise.all([lp,needAll(L,f=>show(.05+a+f*.65)),f0]).catch(()=>{throw 0}).then(()=>{show(1);setTimeout(()=>{try{boot()}catch(e){console.error(e);fail('Could not start: '+String(e.message||e).slice(0,60)+'.')}},30)},()=>fail('No connection.'))}
}