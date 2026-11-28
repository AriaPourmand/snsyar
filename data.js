// داده‌های آزمایشی جامع با تصاویر واقعی برای مجموعه‌ها، لیگ استانی، سانس‌بازار و فروشگاه ورزشی

const MOCK_COMPLEXES = [
    {
        id: 1,
        name: "مجموعه ورزشی المپیک آرتا",
        district: "منطقه ۱ - شهرک کارشناسان",
        rating: 4.9,
        reviews: 148,
        featured: true,
        status: "active",
        statusText: "فعال و آماده رزرو",
        ownerName: "مهندس کاظمی",
        image: "https://images.unsplash.com/photo-1575361204480-aadea25e6e68?auto=format&fit=crop&w=900&q=80",
        halls: [
            {
                id: 101,
                name: "سالن فوتسال شماره ۱ (چمن مصنوعی فیفا)",
                sport: "فوتسال",
                capacity: "۱۲ نفر (۶ به ۶)",
                price: 650000,
                floorType: "چمن مصنوعی نسل جدید",
                image: "https://images.unsplash.com/photo-1529900748604-07564a03e7a6?auto=format&fit=crop&w=600&q=80"
            },
            {
                id: 102,
                name: "سالن فوتسال شماره ۲ (کفپوش استاندارد)",
                sport: "فوتسال",
                capacity: "۱۰ نفر (۵ به ۵)",
                price: 550000,
                floorType: "پارکت و کفپوش PVC",
                image: "https://images.unsplash.com/photo-1518604666860-9ed391f76460?auto=format&fit=crop&w=600&q=80"
            },
            {
                id: 103,
                name: "سالن اختصاصی والیبال آرتا",
                sport: "والیبال",
                capacity: "۱۲ نفر (۶ به ۶)",
                price: 480000,
                floorType: "کفپوش تارافلکس",
                image: "https://images.unsplash.com/photo-1612872087720-bb876e2e67d1?auto=format&fit=crop&w=600&q=80"
            }
        ]
    },
    {
        id: 2,
        name: "آکادمی و مجموعه چندمنظوره سبلان",
        district: "منطقه ۲ - خیابان دانشگاه",
        rating: 4.7,
        reviews: 94,
        featured: true,
        status: "active",
        statusText: "فعال (تخفیف سانس‌های صبح)",
        ownerName: "آقای رحیمی",
        image: "https://images.unsplash.com/photo-1546519638-68e109498ffc?auto=format&fit=crop&w=900&q=80",
        halls: [
            {
                id: 201,
                name: "سالن بسکتبال و والیبال سبلان",
                sport: "بسکتبال",
                capacity: "۱۰ نفر",
                price: 520000,
                floorType: "پارکت چوب افرا",
                image: "https://images.unsplash.com/photo-1504450758481-7338eba7524a?auto=format&fit=crop&w=600&q=80"
            },
            {
                id: 202,
                name: "زمین چمن سرپوشیده شماره ۱",
                sport: "فوتسال",
                capacity: "۱۴ نفر",
                price: 720000,
                floorType: "چمن مصنوعی ۵۵ میل",
                image: "https://images.unsplash.com/photo-1459865264687-595d652de67e?auto=format&fit=crop&w=600&q=80"
            }
        ]
    },
    {
        id: 3,
        name: "باشگاه تنیس و پدل شورابیل",
        district: "منطقه ۳ - بلوار شورابیل",
        rating: 4.8,
        reviews: 62,
        featured: true,
        status: "busy",
        statusText: "پرتقاضا (تکمیل ۹۰٪ ظرفیت)",
        ownerName: "خانم رضایی",
        image: "https://images.unsplash.com/photo-1554068865-24cecd4e34b8?auto=format&fit=crop&w=900&q=80",
        halls: [
            {
                id: 301,
                name: "کورت پدل شیشه‌ای شماره ۱",
                sport: "پدل",
                capacity: "۴ نفر (دوبل)",
                price: 600000,
                floorType: "چمن آبی پدل",
                image: "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?auto=format&fit=crop&w=600&q=80"
            },
            {
                id: 302,
                name: "زمین تنیس خاکی سرپوشیده",
                sport: "تنیس",
                capacity: "۲ تا ۴ نفر",
                price: 580000,
                floorType: "خاک رس استاندارد",
                image: "https://images.unsplash.com/photo-1595435934249-5df7ed86e1c0?auto=format&fit=crop&w=600&q=80"
            }
        ]
    },
    {
        id: 4,
        name: "مجموعه ورزشی شهدای کارگر",
        district: "منطقه ۴ - میدان ایثار",
        rating: 4.3,
        reviews: 112,
        featured: false,
        status: "maintenance",
        statusText: "در حال بهسازی کفپوش سالن ۲",
        ownerName: "اداره کل ورزش",
        image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=900&q=80",
        halls: [
            {
                id: 401,
                name: "سالن فوتسال اقتصادی",
                sport: "فوتسال",
                capacity: "۱۰ نفر",
                price: 390000,
                floorType: "کفپوش پلی‌یورتان",
                image: "https://images.unsplash.com/photo-1574629810360-7efbbe195018?auto=format&fit=crop&w=600&q=80"
            },
            {
                id: 402,
                name: "سالن والیبال شماره ۲",
                sport: "والیبال",
                capacity: "۱۲ نفر",
                price: 350000,
                floorType: "در حال تعمیر",
                image: "https://images.unsplash.com/photo-1592656094267-764a45160876?auto=format&fit=crop&w=600&q=80"
            }
        ]
    }
];

const TIME_SLOTS = [
    {
        time: "۱۶:۰۰ - ۱۷:۳۰",
        booked: true,
        bookerName: "امیرحسین مرادی",
        bookerPhone: "0914-352-8841",
        hallName: "سالن فوتسال شماره ۱",
        payStatus: "پرداخت آنلاین کامل (۶۵۰,۰۰۰ ت)",
        trackingCode: "SY-8410"
    },
    { time: "۱۷:۳۰ - ۱۹:۰۰", booked: false },
    { time: "۱۹:۰۰ - ۲۰:۳۰", booked: false },
    {
        time: "۲۰:۳۰ - ۲۲:۰۰",
        booked: true,
        bookerName: "سجاد نوری (تیم آرتا جوان)",
        bookerPhone: "0914-951-4029",
        hallName: "سالن فوتسال شماره ۱",
        payStatus: "پرداخت دنگی تکمیل‌شده (۱۰ از ۱۰ نفر)",
        trackingCode: "SY-8477"
    },
    { time: "۲۲:۰۰ - ۲۳:۳۰", booked: false },
    { time: "۲۳:۳۰ - ۰۱:۰۰", booked: false }
];

const PROVINCIAL_LEAGUES = {
    "اردبیل / جوانان": {
        province: "اردبیل",
        category: "رده سنی جوانان",
        title: "لیگ استانی اردبیل - رده سنی جوانان",
        sponsor: "اسپانسر استانی: مجتمع آبدرمانی سرعین و پوشاک مجید",
        prize: "۶۰ میلیون تومان + سهمیه کشوری",
        teams: [
            { rank: 1, team: "آرتا جوان اردبیل", played: 6, won: 5, gd: "+11", pts: 16 },
            { rank: 2, team: "شهدای شورابیل", played: 6, won: 4, gd: "+8", pts: 13 },
            { rank: 3, team: "سبلان مشکین‌شهر", played: 6, won: 3, gd: "+3", pts: 10 },
            { rank: 4, team: "اتحاد پارس‌آباد", played: 6, won: 2, gd: "-5", pts: 7 },
            { rank: 5, team: "پاس خلخال", played: 6, won: 1, gd: "-17", pts: 3 }
        ]
    },
    "تبریز / نوجوانان": {
        province: "آذربایجان شرقی (تبریز)",
        category: "رده سنی نوجوانان",
        title: "لیگ استانی تبریز - رده سنی نوجوانان",
        sponsor: "اسپانسر استانی: صنایع غذایی شیرین‌عسل و بانک شهر",
        prize: "۸۵ میلیون تومان + بورسیه آکادمی",
        teams: [
            { rank: 1, team: "آکادمی ستارگان تبریز", played: 6, won: 5, gd: "+14", pts: 16 },
            { rank: 2, team: "تراکتور نوین باغمیشه", played: 6, won: 4, gd: "+9", pts: 13 },
            { rank: 3, team: "شهرداری مرند", played: 6, won: 3, gd: "+1", pts: 10 },
            { rank: 4, team: "فولاد سهند", played: 6, won: 2, gd: "-6", pts: 6 },
            { rank: 5, team: "عقاب‌های ولیعصر", played: 6, won: 0, gd: "-18", pts: 1 }
        ]
    },
    "ارومیه / بزرگسالان": {
        province: "آذربایجان غربی (ارومیه)",
        category: "رده سنی بزرگسالان (آزاد)",
        title: "لیگ استانی ارومیه - رده سنی بزرگسالان",
        sponsor: "اسپانسر استانی: نوشیدنی انرژی‌زا هایپ و فروشگاه ورزشی اسپرت‌لند",
        prize: "۷۵ میلیون تومان + جام طلایی استان",
        teams: [
            { rank: 1, team: "دریاچه ارومیه", played: 6, won: 5, gd: "+10", pts: 15 },
            { rank: 2, team: "سرداران خوی", played: 6, won: 4, gd: "+6", pts: 13 },
            { rank: 3, team: "مقاومت مهاباد", played: 6, won: 3, gd: "+2", pts: 10 },
            { rank: 4, team: "اتحاد میاندوآب", played: 6, won: 1, gd: "-7", pts: 4 },
            { rank: 5, team: "شاهین ماکو", played: 6, won: 1, gd: "-11", pts: 4 }
        ]
    }
};

let INITIAL_BOOKINGS = [
    {
        id: "SY-8492",
        complexName: "مجموعه ورزشی المپیک آرتا",
        hallName: "سالن فوتسال شماره ۱ (چمن مصنوعی فیفا)",
        hallImage: "https://images.unsplash.com/photo-1529900748604-07564a03e7a6?auto=format&fit=crop&w=600&q=80",
        date: "فردا - یکشنبه ۲ آذر",
        time: "۱۹:۰۰ - ۲۰:۳۰",
        price: 650000,
        paymentType: "نقدی (تسویه کامل)",
        status: "قطعی شده",
        listedForSwap: false
    },
    {
        id: "SY-8510",
        complexName: "آکادمی و مجموعه چندمنظوره سبلان",
        hallName: "سالن بسکتبال و والیبال سبلان",
        hallImage: "https://images.unsplash.com/photo-1504450758481-7338eba7524a?auto=format&fit=crop&w=600&q=80",
        date: "سه‌شنبه ۴ آذر",
        time: "۲۲:۰۰ - ۲۳:۳۰",
        price: 520000,
        paymentType: "دنگی (۸ از ۱۰ نفر پرداخت شده)",
        status: "در انتظار تکمیل دنگی",
        listedForSwap: false
    }
];

let SWAP_ADS = [
    {
        id: 1,
        type: "swap",
        user: "امیرحسین مرادی",
        complexName: "مجموعه ورزشی المپیک آرتا",
        hallName: "سالن فوتسال شماره ۱",
        hallImage: "https://images.unsplash.com/photo-1529900748604-07564a03e7a6?auto=format&fit=crop&w=600&q=80",
        currentSlot: "امشب - ساعت ۲۲:۰۰ تا ۲۳:۳۰",
        desiredSlot: "فردا یا پس‌فردا بازه ۱۸:۰۰ تا ۲۱:۰۰",
        price: 650000,
        note: "دو نفر از بچه‌ها مصدوم شدن، ترجیحاً با سانس فردا معاوضه می‌کنم."
    },
    {
        id: 2,
        type: "sell",
        user: "سعید اکبری",
        complexName: "باشگاه تنیس و پدل شورابیل",
        hallName: "کورت پدل شیشه‌ای شماره ۱",
        hallImage: "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?auto=format&fit=crop&w=600&q=80",
        currentSlot: "پنج‌شنبه ۶ آذر - ساعت ۱۹:۰۰",
        desiredSlot: "فروش فوری با ۱۰٪ تخفیف",
        price: 540000,
        note: "مسافرت کاری پیش اومد، زیر قیمت سالن واگذار می‌کنم."
    },
    {
        id: 3,
        type: "sell",
        user: "مهدی قاسمی",
        complexName: "آکادمی و مجموعه چندمنظوره سبلان",
        hallName: "زمین چمن سرپوشیده شماره ۱",
        hallImage: "https://images.unsplash.com/photo-1459865264687-595d652de67e?auto=format&fit=crop&w=600&q=80",
        currentSlot: "جمعه ۷ آذر - ساعت ۱۷:۳۰ تا ۱۹:۰۰",
        desiredSlot: "واگذاری کامل سانس",
        price: 680000,
        note: "تیم حریف انصراف داد، سانس طلایی عصر جمعه آماده انتقال است."
    }
];

let PLAYER_FINDER_ADS = [
    {
        id: 1,
        team: "تیم فوتسال آرتا",
        sport: "فوتسال",
        complex: "مجموعه ورزشی المپیک آرتا - سالن ۱",
        time: "امشب ساعت ۲۱:۰۰",
        needed: "۲ بازیکن (۱ دروازه‌بان + ۱ یار)",
        level: "سطح متوسط به بالا",
        share: "۶۵,۰۰۰ تومان"
    },
    {
        id: 2,
        team: "والیبال دوستانه سبلان",
        sport: "والیبال",
        complex: "آکادمی سبلان - سالن والیبال",
        time: "فردا ساعت ۱۹:۳۰",
        needed: "۳ بازیکن سرعتی و قدرتی",
        level: "آماتور و نیمه‌حرفه‌ای",
        share: "۴۵,۰۰۰ تومان"
    },
    {
        id: 3,
        team: "دوبل پدل شورابیل",
        sport: "پدل",
        complex: "باشگاه تنیس و پدل شورابیل",
        time: "پنج‌شنبه ساعت ۱۸:۰۰",
        needed: "۱ بازیکن (تکمیل ۴ نفر)",
        level: "همه سطوح",
        share: "۱۵۰,۰۰۰ تومان"
    }
];

const STORE_PRODUCTS = [
    {
        id: 1,
        name: "توپ فوتسال حرفه‌ای مولتن (Vantaggio)",
        category: "توپ و تجهیزات",
        price: 1450000,
        oldPrice: 1680000,
        badge: "پرفروش",
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1614632537423-1e6c2e7e0aab?auto=format&fit=crop&w=600&q=80",
        desc: "دوخت حرارتی بدون درز، تاییدیه FIFA Quality Pro مناسب سالن و چمن"
    },
    {
        id: 2,
        name: "کفش سالنی نایکی Lunar Gato II",
        category: "کفش ورزشی",
        price: 3850000,
        oldPrice: 4300000,
        badge: "۱۰٪ تخفیف اعضا",
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80",
        desc: "زیره ضدلغزش مخصوص پارکت و چمن مصنوعی با بالشتک ضربه‌گیر"
    },
    {
        id: 3,
        name: "ست لباس تیمی ۱۲ نفره (طرح اختصاصی)",
        category: "پوشاک تیمی",
        price: 4200000,
        oldPrice: 4900000,
        badge: "چاپ رایگان لوگو",
        rating: 4.9,
        image: "https://images.unsplash.com/photo-1517466787929-bc90951d0974?auto=format&fit=crop&w=600&q=80",
        desc: "پارچه فلامنت تنفسی همراه با چاپ شماره و لوگوی اسپانسر تیم"
    },
    {
        id: 4,
        name: "راکت پدل کربن حرفه‌ای Bullpadel",
        category: "راکت و پدل",
        price: 6900000,
        oldPrice: 7500000,
        badge: "جدید",
        rating: 4.7,
        image: "https://images.unsplash.com/photo-1622279457486-62dcc4a431d6?auto=format&fit=crop&w=600&q=80",
        desc: "وزن ۳۶۵ گرم، کنترل و قدرت ضربه عالی برای کورت‌های شیشه‌ای"
    },
    {
        id: 5,
        name: "پک ۱۲ عددی نوشیدنی ایزوتونیک و انرژی‌زا",
        category: "مکمل و نوشیدنی",
        price: 480000,
        oldPrice: 560000,
        badge: "تحویل در سالن",
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1622483767028-3f66f32aef97?auto=format&fit=crop&w=600&q=80",
        desc: "تحویل خنک درب سالن ورزشی قبل از شروع سانس شما"
    },
    {
        id: 6,
        name: "دستکش دروازه‌بانی حرفه‌ای آدیداس Predator",
        category: "توپ و تجهیزات",
        price: 1890000,
        oldPrice: 2150000,
        badge: "ویژه گلرها",
        rating: 4.8,
        image: "https://images.unsplash.com/photo-1518604666860-9ed391f76460?auto=format&fit=crop&w=600&q=80",
        desc: "لاتکس چسبنده آلمانی با محافظ انگشتان و مچ‌بند کشی دوبل"
    }
];
