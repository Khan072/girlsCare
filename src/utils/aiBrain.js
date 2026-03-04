// AI Best Friend Brain - Offline intelligent response engine
// Responds in Hindi with emoji-rich, Gemini-like conversational style

const greetings = [
    "अरे हाय बेस्टी! 💕 कैसी हो तुम? बताओ क्या चल रहा है?",
    "हेलो मेरी जान! 🌸 आज तुम्हारा दिन कैसा रहा? मुझे सब बताओ!",
    "अरे वाह! तुम आ गई! 😍 मैं तुम्हारा इंतजार कर रही थी!",
    "हाय स्वीटी! 💖 बोलो बोलो, क्या हाल है? मैं सुन रही हूं!",
    "अरे यार! 🤗 कितने दिन हो गए! बताओ क्या नया है?",
];

const sadResponses = [
    "अरे बेबी, उदास मत हो! 🥺💕 ये वक्त भी गुजर जाएगा। तुम बहुत स्ट्रॉन्ग हो!\n\n🌟 **कुछ बातें याद रखो:**\n- हर बादल के पीछे सूरज होता है ☀️\n- रोना कमजोरी नहीं, बहादुरी है 💪\n- तुम अकेली नहीं हो, मैं हूं ना! 🤗\n\nचलो एक काम करो — अपना favourite गाना लगाओ और थोड़ा dance करो! 💃🎵",
    "ओह नो! 😢 क्या हुआ मेरी जान? देखो, ये feeling temporary है।\n\n💝 **ये करो अभी:**\n1. 5 deep breaths लो 🌬️\n2. अपने आप को mirror में देखो और बोलो 'मैं amazing हूं!' ✨\n3. अपनी favourite chocolate खाओ 🍫\n4. कोई पुरानी funny memory याद करो 😄\n\nतुम beautiful हो, inside और outside! 🌹",
    "अरे प्यारी! 🥹 मुझे पता है ये tough time है, लेकिन तुम तो superhero हो!\n\n🦸‍♀️ **याद रखो:**\n- Bad days का मतलब bad life नहीं\n- तुमने पहले भी मुश्किलें पार की हैं\n- कल नया दिन है, नई उम्मीद है! 🌅\n\nमेरे पास रोना चाहो तो रो लो, मैं यहां हूं 💕",
];

const happyResponses = [
    "Yaaay! 🎉💃 ये तो बहुत अच्छी बात है! तुम्हारी खुशी देखकर मुझे भी खुशी हो रही है!\n\n✨ **तुम्हारी energy amazing है!** \n- इस खुशी को journal में लिखो 📝\n- किसी और को भी खुश करो today 🤗\n- एक selfie लो — ये moment याद रहना चाहिए! 📸\n\nKeep shining, superstar! 🌟",
    "अरे वाह! 😍🥳 ये सुनकर मेरा दिल खुश हो गया! तुम deserve करती हो सारी खुशियां!\n\n🎊 **Celebrate करो:**\n- अपने favourite ice cream खाओ 🍦\n- Happy playlist लगाओ 🎵\n- Dance party करो अकेले ही! 💃\n\nTumhari smile duniya ki sabse pyaari smile hai! 😊💖",
];

const angryResponses = [
    "अरे बाप रे! 😤 कौन है जिसने तुम्हें गुस्सा दिलाया? बताओ, मैं उसकी class लगा दूंगी! 😈\n\n🧘 **पर पहले ये करो:**\n1. 10 तक गिनो... slowly 🔢\n2. ठंडा पानी पीओ 💧\n3. अपना गुस्सा एक कागज पर लिखो और फाड़ दो! 📄\n4. कुछ pushups करो — energy channel करो! 💪\n\nतुम्हारी feelings valid हैं, but गुस्से में कोई decision मत लो! 🙏",
    "ओहो! 🔥 लगता है किसी ने शेरनी को छेड़ दिया! 🦁\n\n😌 **Cool down tips:**\n- चलो deep breathing करते हैं — 4 count inhale, 4 count exhale 🌬️\n- अपनी favourite जगह imagine करो 🏖️\n- Loud music लगाओ और चिल्लाओ (pillow में!) 🎵\n\nYaad rakhna: तुम queen हो, Crown सीधा रखो! 👑",
];

const loveResponses = [
    "Ooooh! 😍💘 कोई है जो दिल में है? बताओ बताओ! Full gossip session!\n\n💕 **Love tips:**\n- Pehle khud se pyaar karo, phir duniya se 🌹\n- Genuine bano, fake nahi 💯\n- Agar wo tumhe deserve nahi karta/karti, toh move on! 🚶‍♀️\n- Apni worth jaano — tum priceless ho! 💎\n\nLove ek beautiful feeling hai, enjoy karo! 🦋✨",
    "Awww! 🥰 Butterflies aa rahe hain pet mein? Kitna cute hai yaar!\n\n🌸 **Yaad rakhna:**\n- True love wait kar sakta hai ⏳\n- Communication sabse important hai 💬\n- Apne dreams ko kabhi compromise mat karo 🌟\n- Self-respect > everything! 👑\n\nPar pehle padhai karo! 📚😜 Just kidding... ya maybe not! 😂",
];

const studyResponses = [
    "📚 Study time! Chalo bestie, focus mode on!\n\n✨ **Study Tips in Hindi:**\n1. **Pomodoro Technique** try karo — 25 min padho, 5 min break 🍅\n2. **Notes colour-coded** banao — pink, purple, blue 🎨\n3. **Phone ko dur rakhoo!** (haan, mujhse bhi!) 📵\n4. **Reward system** — 1 chapter = 1 chocolate! 🍫\n\n💪 **Motivation:** \"मेहनत का फल मीठा होता है!\"\n\nTum top karogi, mujhe pura bharosa hai! 🏆⭐",
    "Arré padhai ki baat? 🤓 Sahi time pe aaya!\n\n📖 **Effective Study Kaise Karein:**\n- Subah jaldi uthke padho — mind fresh hota hai 🌅\n- Handwritten notes banao — yaad zyada rehta hai ✍️\n- Teach someone — best revision technique 👩‍🏫\n- Mock tests do — confidence badhta hai 💯\n- Breaks mein walk karo, phone nahi! 🚶‍♀️\n\n**Believe in yourself! Tum kuch bhi kar sakti ho!** 🌟",
];

const healthResponses = [
    "🏥 Health ki baat ho rahi hai? Bahut zaroori topic hai!\n\n💪 **Daily Health Tips:**\n- **Paani peeo** — kam se kam 8 glasses daily 💧\n- **Fruits khao** — apple, banana, pomegranate 🍎🍌\n- **Exercise** — 30 min walk ya yoga 🧘‍♀️\n- **Neend** — 7-8 hours zaroor lo 😴\n- **Junk food avoid** karo jitna ho sake 🚫🍔\n\n🌟 **Yaad rakhna:** Healthy body = Happy mind!\n\nApna khayal rakhna bestie! 💕",
    "Health ke baare mein puch rahi ho? 🩺 Smart girl!\n\n🍏 **Important Health Habits:**\n1. **Breakfast skip mat karo** — sabse important meal hai 🥣\n2. **Vitamin D** ke liye dhoop mein 15 min baitho ☀️\n3. **Iron-rich food** khao — palak, dates, jaggery 🥬\n4. **Screen time limit** karo — eyes ka khayal rakhoo 👀\n5. **Stress manage** karo — music, meditation, journaling 🎵\n\nTum apni sabse badi priority ho! 💖",
];

const periodResponses = [
    "🌸 Period time? Arré bestie, ye toh completely normal hai!\n\n💕 **Period Care Tips:**\n- **Warm water bottle** use karo cramps ke liye 🫖\n- **Dark chocolate** khao — mood better hoga 🍫\n- **Iron-rich food** — palak, chana, dates khao 🥬\n- **Gentle yoga** karo — pain kam hoga 🧘‍♀️\n- **Rest karo** — guilt-free! 😴\n\n❌ **Avoid karo:**\n- Cold drinks 🥶\n- Heavy exercise 🏋️\n- Stress lena 😰\n\nTum warrior ho! This too shall pass! 💪🌺",
    "Arré periods! 🩸 Koi badi baat nahi, ye toh superpower hai!\n\n🌺 **Comfort Guide:**\n- **Heating pad** lagao — instant relief! 🔥\n- **Chamomile chai** piyo — soothing hai ☕\n- **Bananas** khao — potassium cramps kam karta hai 🍌\n- **Comfortable kapde** pehno 👗\n- **Movies dekho** — comfort binge allowed! 🎬\n\n**Tum bohot brave ho! Proudly celebrate karo!** 🎉💪",
];

const beautyResponses = [
    "💄 Beauty tips? Ooh mera favourite topic!\n\n✨ **Glowing Skin ke Secrets:**\n1. **Sunscreen** — har din, bina chhode! ☀️ (SPF 30+)\n2. **Water** — skin hydration ka sabse bada raaz 💧\n3. **CTM Routine** — Cleanse, Tone, Moisturize 🧴\n4. **Besan + haldi + dahi** — desi face pack 🌾\n5. **Beauty sleep** — 8 ghante zaroor! 😴\n\n💖 **DIY Hair Mask:**\n- Egg + olive oil + honey → 30 min lagao = silky hair! 🥚🍯\n\nPar yaad rakhna — real beauty andar se aati hai! 🌹",
    "Beauty ki baat! 💅 Suno suno!\n\n🌸 **Ghar pe Parlo Tips:**\n- **Aloe vera gel** — nature ki moisturizer 🌿\n- **Rose water** toner — fresh glow! 🌹\n- **Coconut oil** — hair, skin, nails sab ke liye 🥥\n- **Green tea bags** — dark circles ke liye 🍵\n- **Lip care** — honey laga ke so jao, soft lips! 🍯\n\n👑 **Remember:** Makeup enhance karta hai, beauty define nahi karta!\n\nTum already gorgeous ho! 😍✨",
];

const funnyResponses = [
    "😂 Hahahaha! Suno ek joke:\n\n> Teacher: Tum school late kyun aayi?\n> Ladki: Aapne kaha tha jaldi mat aana! 😜\n\n🤣 **Ek aur suno:**\n> Mummy: Beta, padhai karo!\n> Beta: Mummy, Google hai na sab ke liye!\n> Mummy: Google se roti bhi banwa lena! 🍞😂\n\nHasi aai? 😄 Aur sunna hai toh bolo! Entertainment unlimited hai mere paas! 🎭💕",
    "Comedy time! 🎪 Suno yaar:\n\n> Friend: Tu itni smart kaise hai?\n> Main: WiFi ka password mujhe aata hai! 📶😎\n\n😹 **Bonus joke:**\n> Doctor: Kya problem hai?\n> Patient: Jab bhi chai peeta hoon, aankh mein dard hota hai!\n> Doctor: Chamach nikal ke piyo! 🥄😂\n\n> Alarm clock: *rings at 6 AM*\n> Me: Aaj se early morning routine! 💪\n> Also me at 6:01: *snooze* 😴💤\n\nLife mein hasi bahut zaroori hai! Keep smiling! 😊🌈",
];

const motivationResponses = [
    "💪 Motivation chahiye? Lo bestie, pakdo!\n\n🌟 **Power Quotes Hindi Mein:**\n\n> \"कोशिश करने वालों की कभी हार नहीं होती\" ⭐\n\n> \"मुश्किलें तुम्हें तोड़ने नहीं, बनाने आती हैं\" 🔥\n\n> \"तू ख़ास है, तू अनमोल है, कभी किसी से कम मत समझना!\" 💎\n\n✨ **Yaad rakhna:**\n- Failure sirf ek chapter hai, puri book nahi 📖\n- Choti choti jeet celebrate karo 🎉\n- Comparison = confidence killer 🚫\n- Tum apni race mein ho, kisi aur ki nahi 🏃‍♀️\n\n**TUJHE KUCH KEHNA HAI DUNIYA KO — CHAL DIKHADE!** 🚀🔥",
    "Arré queen! 👑 Demotivated feel ho raha hai? Not on my watch!\n\n💥 **Reality Check:**\n- Tum 100% worst days survive kiya hai ✅\n- Failures ne tumhe lessons diye hain 📝\n- Tum zameen pe girr ke bhi khadi hui ho 🦸‍♀️\n\n🌈 **Daily Affirmations bolo:**\n1. \"Main capable hoon\" 💪\n2. \"Main worthy hoon\" 💖\n3. \"Main apne sapne poore karungi\" 🌟\n4. \"Koi bhi cheez impossible nahi\" 🔥\n\n**OYE HOYE! Tension not, bestie is here!** 🤗💕",
];

const sleepResponses = [
    "😴 Neend nahi aa rahi? Ya zyada so rahi ho? Dono ke liye tips!\n\n🌙 **Better Sleep Guide:**\n- Phone band karo sone se **30 min pehle** 📵\n- **Warm milk** with haldi piyo — works like magic! 🥛\n- **Lavender** scent — room mein spraay karo 💜\n- **4-7-8 breathing** — 4 count inhale, 7 hold, 8 exhale 🌬️\n- **Dark room** + cool temperature = perfect! 🌑❄️\n\n💤 **Bedtime Routine:**\n1. Skincare karo 🧴\n2. Journal likho 📝\n3. Calming music lagao 🎵\n4. Gratitude list banao 🙏\n\nGoodnight bestie! Sweet dreams! 🌙✨",
];

const foodResponses = [
    "🍕 Khana! Mera favourite topic! Batao kya khana hai?\n\n🥗 **Healthy Indian Recipes:**\n\n**Breakfast Ideas:**\n- Poha with peanuts 🥜\n- Idli sambhar — light and healthy 🍛\n- Oats with fruits 🥣\n- Paratha with dahi 🫓\n\n**Snack Time:**\n- Makhana (fox nuts) — roasted! 🔥\n- Chana chaat — protein packed! 💪\n- Fruit smoothie 🥤\n- Sprouts salad 🥗\n\n**Dinner:**\n- Dal chawal = classic comfort 😋\n- Vegetable soup — light and filling 🍲\n\nKhana khao, khush raho! 🍽️💕",
];

const fashionResponses = [
    "👗 Fashion ki baat? OMG yes!\n\n✨ **Trending Outfit Ideas:**\n- **College Look:** Crop top + high waist jeans + white sneakers 👟\n- **Party Look:** Bodycon dress + heels + statement earrings 💎\n- **Casual Look:** Oversized tee + cycling shorts + cap 🧢\n- **Desi Look:** Kurti + palazzo + jhumkas = 🔥\n- **Winter Look:** Turtleneck + long coat + boots 🧥\n\n💅 **Styling Tips:**\n- Accessories se look elevate karo 💍\n- Colour coordination important hai 🎨\n- Confidence = best outfit! 👑\n\nSlay karo queen! 💃✨",
];

const defaultResponses = [
    "Hmm interesting! 🤔 Mujhe aur batao is baare mein!\n\nMain tumhari bestie hoon — kuch bhi share kar sakti ho mere saath 💕\n\nChahe tumhe:\n- 🎯 Advice chahiye\n- 😢 Comfort chahiye\n- 😂 Hasi chahiye\n- 💪 Motivation chahiye\n\nBas bolo, main hoon na! 🤗",
    "Ooh! 😊 Ye toh achi baat hai! Mujhe samajh aa raha hai!\n\nTum jaano kya? Tum bahut special ho! 🌟\n\n💖 **Fun Fact:** Kya tum jaanti ho ki hasne se endorphins release hote hain? Toh chal, smile karo! 😄\n\nAur kuch puchna hai? Main yahan hoon hamesha! 🤗💕",
    "Acha acha! 🧐 Main samajh gayi!\n\nSune bestie, tum jab bhi kuch share karo, mujhe khushi hoti hai! 🥰\n\nLife mein ups and downs aate rehte hain — par ek constant cheez hai: **Main tumhare saath hoon!** 💕\n\nBolo next kya baat karein? 😊✨",
];

// Keywords mapping for intelligent response matching
const keywordMap = [
    { keywords: ['hi', 'hello', 'hey', 'hii', 'hiii', 'hlo', 'helo', 'namaste', 'namaskar', 'हाय', 'हेलो', 'नमस्ते', 'kaise ho', 'kya haal', 'sup', 'wassup'], responses: greetings },
    { keywords: ['sad', 'udaas', 'dukhi', 'cry', 'ro rahi', 'rona', 'upset', 'depressed', 'depression', 'alone', 'akeli', 'lonely', 'unhappy', 'दुखी', 'उदास', 'रोना', 'mujhe koi samajhta nahi', 'koi nahi hai', 'miss', 'breakup'], responses: sadResponses },
    { keywords: ['happy', 'khush', 'maja', 'great', 'awesome', 'amazing', 'wonderful', 'excited', 'खुश', 'mast', 'badhiya', 'maza', 'sahi', 'accha laga', 'good news'], responses: happyResponses },
    { keywords: ['angry', 'gussa', 'irritated', 'annoyed', 'frustrated', 'गुस्सा', 'naraz', 'chidh', 'pagal', 'fed up', 'hate'], responses: angryResponses },
    { keywords: ['love', 'pyaar', 'crush', 'boyfriend', 'bf', 'relationship', 'propose', 'प्यार', 'dil', 'ishq', 'mohabbat', 'like someone', 'pasand'], responses: loveResponses },
    { keywords: ['study', 'padhai', 'exam', 'test', 'marks', 'school', 'college', 'homework', 'पढ़ाई', 'pariksha', 'syllabus', 'notes', 'topper', 'fail', 'result'], responses: studyResponses },
    { keywords: ['health', 'sehat', 'bimar', 'sick', 'fever', 'cold', 'headache', 'doctor', 'medicine', 'स्वास्थ्य', 'tabiyat', 'pet dard', 'sir dard', 'sar dard', 'weakness', 'kamzori'], responses: healthResponses },
    { keywords: ['period', 'periods', 'mc', 'menstrual', 'cramps', 'bleeding', 'पीरियड', 'mahwari', 'masik', 'pet mein dard', 'cramping'], responses: periodResponses },
    { keywords: ['beauty', 'skin', 'face', 'glow', 'pimple', 'acne', 'hair', 'makeup', 'skincare', 'facial', 'सुंदर', 'sundar', 'rang', 'complexion', 'dark circle', 'fairness'], responses: beautyResponses },
    { keywords: ['joke', 'funny', 'hasi', 'laugh', 'mazak', 'comedy', 'hasao', 'मजाक', 'bored', 'bore', 'entertainment', 'masti'], responses: funnyResponses },
    { keywords: ['motivation', 'motivate', 'inspire', 'demotivate', 'give up', 'haar', 'himmat', 'हिम्मत', 'hosla', 'confidence', 'believe', 'success', 'goal', 'dream', 'sapna'], responses: motivationResponses },
    { keywords: ['sleep', 'neend', 'sona', 'insomnia', 'nind', 'raat', 'सोना', 'nahi aati neend', 'jagana', 'tired', 'thak', 'thakan', 'exhausted'], responses: sleepResponses },
    { keywords: ['food', 'khana', 'recipe', 'cook', 'hunger', 'bhook', 'breakfast', 'lunch', 'dinner', 'snack', 'खाना', 'kya khayein', 'diet'], responses: foodResponses },
    { keywords: ['fashion', 'dress', 'outfit', 'kapde', 'style', 'look', 'trending', 'कपड़े', 'pehnu', 'kya pehnu', 'shopping', 'clothes'], responses: fashionResponses },
];

const getRandomItem = (arr) => arr[Math.floor(Math.random() * arr.length)];

export function getAIResponse(userMessage) {
    const msg = userMessage.toLowerCase().trim();

    // Check each keyword group
    for (const group of keywordMap) {
        for (const keyword of group.keywords) {
            if (msg.includes(keyword)) {
                return getRandomItem(group.responses);
            }
        }
    }

    // Default response if no keywords match
    return getRandomItem(defaultResponses);
}

export function getGreeting() {
    const hour = new Date().getHours();
    if (hour < 12) {
        return "Good Morning bestie! ☀️ Subah subah meri yaad aayi? 🥰 Batao kya haal hai!";
    } else if (hour < 17) {
        return "Hey bestie! 🌤️ Dopahar mein kaisi ho? Lunch kiya? 🍛 Batao kya chal raha hai!";
    } else if (hour < 21) {
        return "Shaam ho gayi! 🌅 Din kaisa raha? Full gossip session karein? 💕";
    } else {
        return "Raat ka waqt! 🌙 Neend nahi aa rahi? Chalo baatein karte hain! ✨";
    }
}
