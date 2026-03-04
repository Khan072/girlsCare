// Period Diet Data - Phase-based nutritional guidance
// Content in Hindi + English for Period Tracker diet suggestions

export const cyclePhases = [
    {
        id: 'menstrual',
        name: 'Menstrual Phase',
        nameHi: 'मासिक धर्म का समय',
        emoji: '🩸',
        days: '1-5',
        color: 'from-red-100 to-pink-100',
        borderColor: 'border-red-200',
        description: 'Your body is shedding the uterine lining. Rest and nourish yourself!',
        descriptionHi: 'शरीर को आराम और पोषण की ज़रूरत है। खुद का ख्याल रखो! 💕',
        eat: [
            { food: 'पालक (Spinach)', emoji: '🥬', reason: 'Iron की कमी पूरी करता है' },
            { food: 'खजूर (Dates)', emoji: '🌴', reason: 'Iron + natural sweetness' },
            { food: 'गुड़ (Jaggery)', emoji: '🟤', reason: 'Iron boost + cramps से राहत' },
            { food: 'केला (Banana)', emoji: '🍌', reason: 'Potassium — cramps कम करता है' },
            { food: 'डार्क चॉकलेट', emoji: '🍫', reason: 'Magnesium + mood booster' },
            { food: 'हल्दी वाला दूध', emoji: '🥛', reason: 'Anti-inflammatory + pain relief' },
            { food: 'अदरक की चाय', emoji: '☕', reason: 'Bloating कम + cramps relief' },
            { food: 'दाल (Lentils)', emoji: '🍲', reason: 'Protein + Iron का खजाना' },
        ],
        avoid: [
            { food: 'Cold Drinks / Ice', emoji: '🥶', reason: 'Cramps बढ़ा सकते हैं' },
            { food: 'Junk Food', emoji: '🍔', reason: 'Bloating और inflammation' },
            { food: 'Caffeine ज़्यादा', emoji: '☕', reason: 'Anxiety और pain बढ़ सकता है' },
            { food: 'Salty Food ज़्यादा', emoji: '🧂', reason: 'Water retention बढ़ता है' },
            { food: 'Fried Food', emoji: '🍟', reason: 'Digestion heavy हो जाता है' },
        ],
        meals: {
            breakfast: '🥣 ओट्स + केला + शहद + बादाम',
            lunch: '🍛 पालक दाल + रोटी + सलाद',
            snack: '🍫 डार्क चॉकलेट + मखाना',
            dinner: '🍲 खिचड़ी + दही + हल्दी वाला दूध',
        },
    },
    {
        id: 'follicular',
        name: 'Follicular Phase',
        nameHi: 'फॉलिक्युलर फेज़',
        emoji: '🌱',
        days: '6-14',
        color: 'from-green-100 to-emerald-100',
        borderColor: 'border-green-200',
        description: 'Energy is rising! Great time for trying new foods and activities.',
        descriptionHi: 'Energy बढ़ रही है! नई चीज़ें try करने का सही समय! 🌟',
        eat: [
            { food: 'अंडे (Eggs)', emoji: '🥚', reason: 'Protein + Vitamin B' },
            { food: 'ब्रोकली', emoji: '🥦', reason: 'Estrogen balance करता है' },
            { food: 'अंकुरित अनाज', emoji: '🌱', reason: 'Nutrients packed sprouted grains' },
            { food: 'साबुत अनाज', emoji: '🌾', reason: 'Complex carbs = steady energy' },
            { food: 'Avocado', emoji: '🥑', reason: 'Healthy fats + Vitamin E' },
            { food: 'हरी सब्जियां', emoji: '🥗', reason: 'Vitamins + minerals' },
            { food: 'Citrus Fruits', emoji: '🍊', reason: 'Vitamin C + immunity boost' },
            { food: 'Nuts & Seeds', emoji: '🥜', reason: 'Omega-3 + healthy fats' },
        ],
        avoid: [
            { food: 'Processed Food', emoji: '🚫', reason: 'Hormones disbalance हो सकता है' },
            { food: 'Excess Sugar', emoji: '🍭', reason: 'Energy crash होता है' },
            { food: 'Alcohol', emoji: '🍷', reason: 'Hormone production affect करता है' },
        ],
        meals: {
            breakfast: '🥚 Egg bhurji + multigrain toast + orange juice',
            lunch: '🥗 Sprout salad + Brown rice + Rajma',
            snack: '🥜 Mixed nuts + fruits',
            dinner: '🍛 Grilled paneer + veggies + roti',
        },
    },
    {
        id: 'ovulation',
        name: 'Ovulation Phase',
        nameHi: 'ओव्यूलेशन फेज़',
        emoji: '🌸',
        days: '14-16',
        color: 'from-pink-100 to-rose-100',
        borderColor: 'border-pink-200',
        description: 'Peak energy! Your body is at its strongest. Fuel it well!',
        descriptionHi: 'Peak energy! शरीर सबसे मज़बूत है इस समय! 💪✨',
        eat: [
            { food: 'बेरीज़ (Berries)', emoji: '🫐', reason: 'Antioxidants packed' },
            { food: 'क्विनोआ', emoji: '🍚', reason: 'Complete protein + fiber' },
            { food: 'टमाटर (Tomato)', emoji: '🍅', reason: 'Lycopene + antioxidants' },
            { food: 'हल्दी (Turmeric)', emoji: '🟡', reason: 'Anti-inflammatory superstar' },
            { food: 'लहसुन (Garlic)', emoji: '🧄', reason: 'Immunity + liver support' },
            { food: 'Flaxseeds', emoji: '🌰', reason: 'Estrogen balance + Omega-3' },
            { food: 'Coconut Water', emoji: '🥥', reason: 'Natural hydration + electrolytes' },
        ],
        avoid: [
            { food: 'Soy Products ज़्यादा', emoji: '🫘', reason: 'Estrogen levels affect हो सकते हैं' },
            { food: 'Trans Fats', emoji: '🍩', reason: 'Inflammation बढ़ सकती है' },
            { food: 'Packaged Snacks', emoji: '📦', reason: 'Preservatives harmful हैं' },
        ],
        meals: {
            breakfast: '🫐 Berry smoothie + flaxseeds + oats',
            lunch: '🍛 Quinoa bowl + grilled veggies + hummus',
            snack: '🥥 Coconut water + fruit chaat',
            dinner: '🍲 Haldi chicken/paneer + roti + salad',
        },
    },
    {
        id: 'luteal',
        name: 'Luteal Phase',
        nameHi: 'ल्यूटियल फेज़ (PMS Time)',
        emoji: '🌙',
        days: '17-28',
        color: 'from-purple-100 to-lavender-100',
        borderColor: 'border-purple-200',
        description: 'PMS might hit. Focus on comfort foods that also nourish you.',
        descriptionHi: 'PMS का time — comfort food + पोषण दोनों ज़रूरी! 🤗',
        eat: [
            { food: 'शकरकंद (Sweet Potato)', emoji: '🍠', reason: 'Complex carbs + mood stabilizer' },
            { food: 'चना (Chickpeas)', emoji: '🫘', reason: 'Magnesium + fiber' },
            { food: 'कद्दू के बीज', emoji: '🎃', reason: 'Zinc + magnesium — PMS fighter' },
            { food: 'ब्राउन राइस', emoji: '🍚', reason: 'Serotonin boost + steady energy' },
            { food: 'दही (Yogurt)', emoji: '🥛', reason: 'Probiotics + calcium' },
            { food: 'पत्ता गोभी', emoji: '🥬', reason: 'Estrogen metabolism support' },
            { food: 'कैमोमाइल चाय', emoji: '🍵', reason: 'Relaxation + better sleep' },
            { food: 'अखरोट (Walnuts)', emoji: '🌰', reason: 'Omega-3 + brain health' },
        ],
        avoid: [
            { food: 'Excess Salt', emoji: '🧂', reason: 'Bloating worse हो जाता है' },
            { food: 'Sugar overload', emoji: '🍰', reason: 'Mood swings बढ़ सकते हैं' },
            { food: 'Caffeine', emoji: '☕', reason: 'Anxiety और irritability बढ़ती है' },
            { food: 'Fried Food', emoji: '🍟', reason: 'Skin breakouts + bloating' },
            { food: 'Red Meat ज़्यादा', emoji: '🥩', reason: 'Inflammation बढ़ सकती है' },
        ],
        meals: {
            breakfast: '🍠 Sweet potato toast + peanut butter + banana',
            lunch: '🍛 Chana masala + brown rice + raita',
            snack: '🎃 Pumpkin seeds + chamomile tea',
            dinner: '🍲 Gobhi sabzi + roti + warm dahi',
        },
    },
];

// Calculate which phase the user is currently in
export function getCurrentPhase(lastPeriodDate, cycleLength = 28) {
    if (!lastPeriodDate) return null;

    const today = new Date();
    const lastDate = new Date(lastPeriodDate);
    const diffDays = Math.floor((today - lastDate) / 86400000);
    const dayInCycle = ((diffDays % cycleLength) + cycleLength) % cycleLength + 1;

    if (dayInCycle <= 5) return { phase: cyclePhases[0], dayInCycle };
    if (dayInCycle <= 14) return { phase: cyclePhases[1], dayInCycle };
    if (dayInCycle <= 16) return { phase: cyclePhases[2], dayInCycle };
    return { phase: cyclePhases[3], dayInCycle };
}
