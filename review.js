// Tap N Grow - On-the-Fly Review Engine (10,125+ combinations per category)
// Categories: agency, hotel, hotel_stay, cafe, fastfood, doctor, dental, gym, salon, retail, pharmacy, electronics, garage, jewellery, realestate, classes, default
// 3 languages (English, Marathi, Hindi), zero em-dashes, natural human tone

(function () {
  const RAW_POOLS = {
    agency: {
      en: {
        o: [
          "Great service from Tap N Grow.",
          "Very happy with this NFC and QR card.",
          "Super smooth experience with the team.",
          "Really impressed with the card quality.",
          "Best digital upgrade for our counter.",
          "Simple and practical solution for shops.",
          "Clean finish and fast working setup.",
          "Easy to use for every customer.",
          "Quick setup and very helpful guidance.",
          "Worth every rupee for local businesses."
        ],
        m: [
          "Both QR scan and NFC tap open instantly on any phone.",
          "Our customers now leave Google reviews without any hesitation.",
          "Updating links later without reprinting saves a lot of money.",
          "The acrylic standee looks very neat on our billing desk.",
          "Instagram, WhatsApp, and Google links all stay in one place.",
          "Zero monthly charges makes this a smart one-time investment.",
          "It really saves time during busy evening hours.",
          "Even new staff members find it very easy to explain.",
          "The build quality handles daily counter cleaning very well.",
          "Our online visibility improved nicely after placing this card."
        ],
        c: [
          "Highly recommended!",
          "Definitely five stars.",
          "Will suggest to other shop owners too."
        ]
      },
      mr: {
        o: [
          "टॅप एन ग्रोथची सेवा खूप छान आहे.",
          "हे NFC आणि QR कार्ड आम्हाला खूप आवडले.",
          "टीमचा अनुभव एकदम साधा आणि चांगला होता.",
          "कार्डची क्वालिटी आणि फिनिशिंग खूप मस्त आहे.",
          "दुकानाच्या काऊंटरसाठी खूप उपयोगी उपाय आहे.",
          "कमी खर्चात व्यवसायासाठी स्मार्ट सुविधा मिळाली.",
          "सेटअप खूप लवकर आणि व्यवस्थित करून दिला.",
          "प्रत्येक ग्राहकाला वापरायला अगदी सोपे पडते.",
          "डिजिटल मार्केटिंगसाठी ही चांगली सुरुवात झाली.",
          "दिलेल्या किमतीत दर्जा खरंच उत्तम मिळाला."
        ],
        m: [
          "QR आणि NFC दोन्ही कोणत्याही फोनवर लगेच उघडतात.",
          "आता ग्राहक स्वतःहून आनंदाने गुगल रिव्ह्यू देतात.",
          "पुन्हा कार्ड न छापता लिंक बदलता येते, हे खूप भारी आहे.",
          "बिलिंग काऊंटरवर हे कार्ड खूप आकर्षक आणि नीटनेटके दिसते.",
          "इन्स्टाग्राम, व्हाट्सअ‍ॅप आणि गुगल एकाच जागी मिळतात.",
          "कोणतीही मासिक फी नाही, ही सर्वात चांगली गोष्ट आहे.",
          "गर्दीच्या वेळेतही स्टाफचा बराच वेळ वाचतो.",
          "अ‍ॅक्रेलिक मटेरियल मजबूत असल्यामुळे रोजच्या वापरात टिकून राहते.",
          "आमच्या दुकानाची गुगल रेटिंग हळूहळू चांगली वाढत आहे.",
          "सगळं अगदी सोप्या भाषेत समजावून सांगितले."
        ],
        c: [
          "नक्कीच ५ स्टार!",
          "इतर दुकानदारांनाही नक्की सुचवेन.",
          "खूप समाधानी आहोत."
        ]
      },
      hi: {
        o: [
          "Tap N Grow की सर्विस बहुत अच्छी लगी।",
          "यह NFC और QR कार्ड बहुत काम का है।",
          "टीम का काम बहुत साफ और तेज है।",
          "कार्ड की क्वालिटी वाकई शानदार है।",
          "दुकान के काउंटर के लिए बढ़िया चीज है।",
          "छोटे बिजनेस के लिए बहुत आसान समाधान है।",
          "सेटअप करने में बिल्कुल समय नहीं लगा।",
          "हर कस्टमर इसे आसानी से इस्तेमाल कर लेता है।",
          "बिजनेस बढ़ाने के लिए अच्छा स्मार्ट ऑप्शन है।",
          "कम कीमत में बेहतरीन क्वालिटी मिली।"
        ],
        m: [
          "QR स्कैन और NFC टैप दोनों तुरंत काम करते हैं।",
          "अब कस्टमर बिना झिझक के गूगल रिव्यू दे देते हैं।",
          "दोबारा कार्ड प्रिंट किए बिना लिंक अपडेट हो जाता है।",
          "बिलिंग काउंटर पर यह काफी प्रोफेशनल दिखता है।",
          "इंस्टाग्राम, व्हाट्सएप और गूगल लिंक एक ही जगह हैं।",
          "कोई मंथली चार्ज नहीं है, यह सबसे अच्छी बात है।",
          "शाम की भीड़ में भी स्टाफ का समय बचता है।",
          "कार्ड मजबूत है और रोज के इस्तेमाल में टिकाऊ रहता है।",
          "इसे रखने के बाद हमारे रिव्यूज धीरे धीरे बढ़ रहे हैं।",
          "टीम ने पूरी जानकारी बहुत सरल तरीके से समझा दी।"
        ],
        c: [
          "पूरे 5 स्टार!",
          "बाकी दुकानदारों को भी जरूर बताऊंगा।",
          "बहुत अच्छा अनुभव रहा।"
        ]
      }
    },

    hotel: {
      en: {
        o: [
          "Delicious food and warm hospitality.",
          "Had a lovely family dinner here.",
          "Really enjoyed our meal today.",
          "Great place for tasty food.",
          "Very pleasant dining experience.",
          "Loved the food and calm vibe.",
          "Everything tasted fresh and homemade.",
          "One of my favorite eating spots nearby.",
          "Tried this place today and loved it.",
          "Good food with very polite service."
        ],
        m: [
          "Every dish arrived hot and had balanced spices.",
          "The tables and washrooms were kept very clean.",
          "Portion sizes are generous for the price.",
          "Staff listens carefully and serves orders quickly.",
          "Even on a busy weekend, waiting time was short.",
          "Both kids and elders enjoyed the menu variety.",
          "Nothing felt overly oily and flavors were consistent.",
          "Seating is comfortable for families and friend groups.",
          "Billing was smooth with easy digital payment.",
          "The starters and main course both tasted great."
        ],
        c: [
          "Will definitely visit again!",
          "Highly recommended for families.",
          "Easily deserves five stars."
        ]
      },
      mr: {
        o: [
          "जेवणाची चव खरोखरच खूप छान होती.",
          "कुटुंबासोबत जेवायला मस्त अनुभव आला.",
          "आज इथले जेवण खूप आवडले.",
          "चविष्ट जेवणासाठी खूप चांगले हॉटेल आहे.",
          "वातावरण एकदम शांत आणि प्रसन्न आहे.",
          "सर्व पदार्थ ताजे आणि घरगुती चवीचे होते.",
          "या भागातील माझे आवडते फॅमिली हॉटेल आहे.",
          "मित्राने सांगितल्यावरून आलो आणि खूप खूश झालो.",
          "स्वच्छता आणि चव दोन्ही छान जपले आहे.",
          "अस्सल चव आणि प्रेमळ आदरातिथ्य मिळाले."
        ],
        m: [
          "भाज्या ताज्या होत्या आणि मसाल्याचे प्रमाण अगदी योग्य होते.",
          "हॉटेलमधील टेबल आणि आजूबाजूची जागा एकदम स्वच्छ होती.",
          "दराच्या तुलनेत जेवणाची क्वांटिटी खूप चांगली आहे.",
          "स्टाफ खूप आदराने बोलतो आणि ऑर्डर लवकर आणतो.",
          "गर्दीच्या दिवशीही जास्त वेळ थांबावे लागले नाही.",
          "लहान मुले आणि मोठे दोघांनाही मेनू खूप आवडला.",
          "जेवण जास्त तेलकट नव्हते, त्यामुळे अजिबात त्रास झाला नाही.",
          "फॅमिलीसाठी आरामदायक बैठक व्यवस्था आहे.",
          "बिलिंग अगदी पारदर्शक आणि ऑनलाईन पेमेंट सोपे आहे.",
          "स्टार्टर्सपासून मेन कोर्सपर्यंत सर्वच पदार्थ मस्त होते."
        ],
        c: [
          "पुन्हा नक्कीच येऊ!",
          "कुटुंबासोबत नक्की भेट द्या.",
          "मनापासून ५ स्टार!"
        ]
      },
      hi: {
        o: [
          "खाना बहुत स्वादिष्ट और ताजा था।",
          "परिवार के साथ डिनर करके बहुत मजा आया।",
          "आज का खाना वाकई दिल को भा गया।",
          "अच्छे खाने के लिए बहुत बढ़िया जगह है।",
          "रेस्टोरेंट का माहौल शांत और अच्छा लगा।",
          "हर डिश का स्वाद घर जैसा लगा।",
          "इस इलाके में मेरा पसंदीदा फैमिली होटल है।",
          "दोस्त के कहने पर आया था, अनुभव शानदार रहा।",
          "साफ सफाई और स्वाद दोनों बहुत अच्छे हैं।",
          "बढ़िया खाना और बहुत विनम्र स्टाफ है।"
        ],
        m: [
          "सारी सब्जियां ताजी थीं और मसाले बिल्कुल सही थे।",
          "टेबल और आसपास की जगह बिल्कुल साफ सुथरी थी।",
          "कीमत के हिसाब से खाने की मात्रा काफी अच्छी है।",
          "स्टाफ ध्यान से सुनता है और ऑर्डर जल्दी लाता है।",
          "वीकेंड की भीड़ में भी ज्यादा इंतजार नहीं करना पड़ा।",
          "बच्चों और बड़ों दोनों को मेन्यू पसंद आया।",
          "खाना ज्यादा ऑयली नहीं था और स्वाद लाजवाब था।",
          "बैठने की व्यवस्था आरामदायक और साफ है।",
          "बिलिंग आसान है और ऑनलाइन पेमेंट सुविधा है।",
          "स्टार्टर और मेन कोर्स दोनों बेहतरीन थे।"
        ],
        c: [
          "दोबारा जरूर आएंगे!",
          "फैमिली के साथ जरूर आएं।",
          "पूरे 5 स्टार!"
        ]
      }
    },

    hotel_stay: {
      en: {
        o: [
          "Had a very comfortable stay here.",
          "Clean and peaceful hotel rooms.",
          "Good place to rest with family.",
          "Really liked the neat room setup.",
          "Smooth check-in and polite staff.",
          "Great budget stay in a good spot.",
          "Everything worked well during our stay.",
          "Felt safe and relaxed throughout.",
          "Nice and quiet property for travelers.",
          "Value for money hotel experience."
        ],
        m: [
          "Bed linen was fresh and bathrooms were clean.",
          "Hot water, AC, and Wi-Fi worked properly.",
          "Parking space is safe and easy to access.",
          "Front desk staff helped quickly whenever needed.",
          "Morning breakfast was tasty and served on time.",
          "Corridors stay quiet at night for good sleep.",
          "Location is easy to find from the main road.",
          "Housekeeping keeps everything tidy every day.",
          "Checkout was fast with clear billing.",
          "Good natural light and airy room layout."
        ],
        c: [
          "Will book again next time.",
          "Recommended for family trips.",
          "Five stars for cleanliness."
        ]
      },
      mr: {
        o: [
          "इथे राहण्याचा अनुभव खूप आरामदायक होता.",
          "रूम्स एकदम स्वच्छ आणि शांत होत्या.",
          "कुटुंबासोबत सुरक्षित राहण्यासाठी चांगले ठिकाण आहे.",
          "प्रवासाचा सर्व थकवा इथे निघून गेला.",
          "चेक-इन अगदी सोपे झाले आणि स्टाफ नम्र आहे.",
          "योग्य बजेटमध्ये चांगली सुविधा मिळाली.",
          "संपूर्ण वास्तव्यात कोणताही त्रास झाला नाही.",
          "हवेशीर रूम आणि प्रसन्न वातावरण आवडले.",
          "मुख्य रस्त्याजवळ असल्यामुळे शोधायला सोपे आहे.",
          "पैशांचा पूर्ण मोबदला मिळाला."
        ],
        m: [
          "चादरी ताज्या आणि बाथरूम स्वच्छ होते.",
          "गरम पाणी, एसी आणि वाय-फाय व्यवस्थित चालू होते.",
          "पार्किंगची सोय सुरक्षित आणि पुरेशी आहे.",
          "रिसेप्शनवरील स्टाफ लगेच मदत करतो.",
          "सकाळचा नाश्ता चविष्ट आणि वेळेवर मिळाला.",
          "रात्री कोणताही गोंगाट नसल्यामुळे झोप छान लागली.",
          "जवळच जेवणाची आणि इतर दुकाने आहेत.",
          "रोज स्वच्छता व्यवस्थित केली जाते.",
          "चेक-आउट करताना बिलात पूर्ण स्पष्टता होती.",
          "खोलीत उजेड आणि हवा छान येते."
        ],
        c: [
          "पुढच्या वेळी नक्की इथेच राहू.",
          "फॅमिलीसाठी नक्की शिफारस करतो.",
          "नक्कीच ५ स्टार!"
        ]
      },
      hi: {
        o: [
          "यहां ठहरने का अनुभव बहुत आरामदायक रहा।",
          "कमरे बिल्कुल साफ और शांत थे।",
          "परिवार के साथ रुकने के लिए सुरक्षित जगह है।",
          "सफर की सारी थकान यहां दूर हो गई।",
          "चेक-इन आसान रहा और स्टाफ विनम्र है।",
          "बजट में बहुत अच्छी सुविधा मिल गई।",
          "पूरी स्टे के दौरान कोई परेशानी नहीं हुई।",
          "हवादार कमरे और अच्छा माहौल पसंद आया।",
          "मेन रोड के पास होने से पहुंचना आसान है।",
          "पैसा वसूल होटल अनुभव रहा।"
        ],
        m: [
          "चादरें साफ थीं और बाथरूम भी सुथरे थे।",
          "गर्म पानी, एसी और वाई-फाई ठीक से चल रहे थे।",
          "पार्किंग की व्यवस्था सुरक्षित और अच्छी है।",
          "रिसेप्शन स्टाफ हर काम में तुरंत मदद करता है।",
          "सुबह का नाश्ता स्वादिष्ट और समय पर मिला।",
          "रात में बिल्कुल शोर नहीं था, नींद अच्छी आई।",
          "आसपास खाने और जरूरत की दुकानें मौजूद हैं।",
          "हाउसकीपिंग रोज अच्छे से सफाई करती है।",
          "चेक-आउट तेज था और बिल साफ था।",
          "कमरे में रोशनी और वेंटिलेशन बढ़िया है।"
        ],
        c: [
          "अगली बार भी यहीं रुकेंगे।",
          "फैमिली ट्रिप के लिए बढ़िया है।",
          "पूरे 5 स्टार!"
        ]
      }
    },

    cafe: {
      en: {
        o: [
          "Cozy cafe with a really nice vibe.",
          "Loved the coffee and calm ambiance here.",
          "Great spot to relax with friends.",
          "Had a wonderful evening at this cafe.",
          "Best coffee hangout in the neighborhood.",
          "Warm seating and great music inside.",
          "Really enjoyed the drinks and light bites.",
          "Super chill place for casual meetups.",
          "Nice decor and friendly cafe team.",
          "My new favorite coffee spot nearby."
        ],
        m: [
          "Both hot and cold coffees tasted fresh and rich.",
          "Snacks, pastries, and sandwiches were served warm.",
          "The seating is comfortable without feeling crowded.",
          "Music stays pleasant so chatting is easy.",
          "Baristas are polite and quick with orders.",
          "Menu prices are fair for the quality served.",
          "Tables and counter are kept very neat and clean.",
          "Good lighting and aesthetic interiors all around.",
          "Quick service even during the evening rush.",
          "Easy digital payment and smooth takeaway packing."
        ],
        c: [
          "Will definitely drop by again!",
          "Perfect hangout spot for friends.",
          "Five stars for coffee and vibe."
        ]
      },
      mr: {
        o: [
          "खूप छान आणि शांत वातावरण असलेले कॅफे आहे.",
          "इथली कॉफी आणि म्युझिक दोन्ही खूप आवडले.",
          "मित्रांसोबत गप्पा मारायला मस्त जागा आहे.",
          "संध्याकाळी निवांत वेळ घालवण्यासाठी उत्तम कॅफे.",
          "या भागातील माझे आवडते कॉफी स्पॉट आहे.",
          "इंटिरिअर खूप आकर्षक आणि आरामदायक आहे.",
          "इथले ड्रिंक्स आणि स्नॅक्स खरंच खूप चविष्ट होते.",
          "छोट्या भेटीगाठींसाठी अगदी मस्त ठिकाण आहे.",
          "वातावरण प्रसन्न असल्यामुळे पुन्हा यावेसे वाटते.",
          "कॉफीप्रेमींसाठी नक्कीच भेट देण्यासारखे कॅफे."
        ],
        m: [
          "कोल्ड कॉफी आणि हॉट कॉफी दोन्ही एकदम ताज्या व कडक होत्या.",
          "सँडविच, पेस्ट्री आणि स्नॅक्स गरमागरम सर्व्ह केले गेले.",
          "बसण्याची जागा आरामदायक असून अजिबात गर्दी वाटत नाही.",
          "हलके म्युझिक असल्यामुळे मित्रांशी गप्पा मारता येतात.",
          "स्टाफ खूप नम्र आहे आणि ऑर्डर लवकर देतो.",
          "मेनूचे दर क्वालिटीनुसार अगदी योग्य आहेत.",
          "कॅफेमधील टेबल आणि काऊंटर नेहमी स्वच्छ असतात.",
          "फोटो काढायला आणि वेळ घालवायला खूप छान लूक आहे.",
          "संध्याकाळच्या गर्दीतही सर्व्हिस चांगली आणि जलद होती.",
          "ऑनलाईन पेमेंट सोपे आहे आणि पार्सल पॅकिंगही छान असते."
        ],
        c: [
          "लवकरच पुन्हा नक्की येऊ!",
          "मित्रांसोबत नक्की भेट द्या.",
          "कॉफी आणि वाईबसाठी ५ स्टार!"
        ]
      },
      hi: {
        o: [
          "बहुत अच्छा और शांत माहौल वाला कैफे है।",
          "यहां की कॉफी और वाइब दोनों दिल को भा गए।",
          "दोस्तों के साथ चिल करने के लिए बढ़िया जगह है।",
          "शाम को आराम से बैठने के लिए शानदार कैफे है।",
          "आसपास में मेरा सबसे पसंदीदा कॉफी स्पॉट है।",
          "सीटिंग आरामदायक है और डेकोरेशन प्यारा है।",
          "ड्रिंक्स और स्नैक्स दोनों का स्वाद बढ़िया था।",
          "दोस्तों से मिलने के लिए परफेक्ट कैफे है।",
          "माहौल अच्छा होने से काफी रिलैक्स लगा।",
          "कॉफी लवर्स के लिए जरूर आने लायक जगह है।"
        ],
        m: [
          "कोल्ड कॉफी और हॉट कॉफी दोनों ताजी और टेस्टी थीं।",
          "सैंडविच, पेस्ट्री और स्नैक्स गरमागरम मिले।",
          "बैठने की जगह खुली है और भीड़भाड़ नहीं लगती।",
          "हल्का म्यूजिक होने से आराम से बात हो जाती है।",
          "स्टाफ विनम्र है और ऑर्डर जल्दी तैयार करता है।",
          "क्वालिटी के हिसाब से मेन्यू के दाम बिल्कुल सही हैं।",
          "टेबल और काउंटर हमेशा साफ सुथरे रहते हैं।",
          "लाइटिंग और इंटीरियर वाकई खूबसूरत है।",
          "शाम के समय भी सर्विस तेज और बढ़िया रही।",
          "ऑनलाइन पेमेंट आसान है और टेकअवे पैकिंग अच्छी है।"
        ],
        c: [
          "जल्द ही दोबारा जरूर आएंगे!",
          "दोस्तों के साथ जरूर विजिट करें।",
          "कॉफी और वाइब के लिए 5 स्टार!"
        ]
      }
    },

    fastfood: {
      en: {
        o: [
          "Tasty fast food served piping hot.",
          "Quick bites and really great flavors.",
          "Loved the snacks and quick service here.",
          "Best spot nearby for evening cravings.",
          "Freshly made food at pocket-friendly rates.",
          "Really enjoyed our quick meal today.",
          "Crispy, fresh, and totally satisfying food.",
          "My regular go-to place for quick snacks.",
          "Awesome taste without a long wait.",
          "Great fast food joint with polite staff."
        ],
        m: [
          "Every order is prepared fresh right in front of you.",
          "Burgers, fries, and rolls tasted crisp and flavorful.",
          "Service is super fast even during evening rush.",
          "Prices are very affordable for daily visits.",
          "Hygiene at the counter is maintained nicely.",
          "Chutneys and sauces add a great kick to every bite.",
          "Takeaway packing is neat and keeps food warm.",
          "Portion size is filling and good value for money.",
          "Staff handles quick custom spice requests politely.",
          "Digital UPI payment makes checkout effortless."
        ],
        c: [
          "Definitely coming back for more!",
          "Five stars for taste and speed.",
          "Must try for evening snacks!"
        ]
      },
      mr: {
        o: [
          "गरमागरम आणि खूप चविष्ट फास्ट फूड मिळते.",
          "छोट्या भुकेसाठी आणि स्नॅक्ससाठी मस्त जागा आहे.",
          "इथली चव आणि फास्ट सर्व्हिस दोन्ही खूप आवडले.",
          "संध्याकाळच्या नाश्त्यासाठी या भागातील सर्वोत्तम ठिकाण.",
          "कमी किमतीत एकदम ताजे आणि मस्त पदार्थ मिळतात.",
          "आजचे स्नॅक्स खाऊन मन एकदम तृप्त झाले.",
          "कुरकुरीत आणि ताजे खाणे इथे नेहमी मिळते.",
          "माझी नेहमीची आवडती फास्ट फूड जागा आहे.",
          "जास्त वेळ न थांबता मस्त चविष्ट खाणे मिळाले.",
          "छान चव आणि नम्र स्टाफ असलेले स्नॅक्स सेंटर."
        ],
        m: [
          "प्रत्येक ऑर्डर समोरच एकदम ताजी बनवून दिली जाते.",
          "बर्गर, फ्राईज, सँडविच आणि रोल्स खूपच टेस्टी होते.",
          "संध्याकाळच्या गर्दीतही ऑर्डर खूप लवकर मिळते.",
          "दर खूप परवडणारे असल्यामुळे रोज येणे सहज शक्य आहे.",
          "काऊंटरवर स्वच्छतेची चांगली काळजी घेतली जाते.",
          "चटणी आणि सॉसमुळे पदार्थांची चव अजून वाढते.",
          "पार्सल पॅकिंग व्यवस्थित असल्यामुळे खाणे गरम राहते.",
          "एका प्लेटची क्वांटिटी पोटभर आणि पैसा वसूल आहे.",
          "कमी किंवा जास्त तिखट आवडीनुसार करून देतात.",
          "ऑनलाईन UPI पेमेंटमुळे बिल देणे एकदम सोपे होते."
        ],
        c: [
          "पुन्हा नक्कीच खायला येऊ!",
          "चव आणि वेग यासाठी ५ स्टार.",
          "संध्याकाळच्या स्नॅक्ससाठी नक्की ट्राय करा!"
        ]
      },
      hi: {
        o: [
          "गरमागरम और बहुत स्वादिष्ट फास्ट फूड मिलता है।",
          "हल्की भूख और स्नैक्स के लिए शानदार जगह है।",
          "यहां का स्वाद और तेज सर्विस दोनों पसंद आए।",
          "शाम के नाश्ते के लिए आसपास का बेस्ट स्पॉट है।",
          "कम कीमत में ताजा और बढ़िया खाना मिल जाता है।",
          "आज का फास्ट फूड खाकर मजा आ गया।",
          "क्रिस्पी, फ्रेश और लाजवाब टेस्ट मिलता है।",
          "मेरी रेगुलर पसंदीदा स्नैक्स शॉप है।",
          "बिना ज्यादा इंतजार के अच्छा खाना मिल गया।",
          "बढ़िया स्वाद और अच्छे स्टाफ वाला फूड ज्वाइंट।"
        ],
        m: [
          "हर ऑर्डर सामने बिल्कुल ताजा बनाया जाता है।",
          "बर्गर, फ्राइज और रोल्स काफी टेस्टी और क्रिस्पी थे।",
          "शाम की भीड़ में भी ऑर्डर जल्दी मिल जाता है।",
          "कीमत काफी किफायती है, बार बार आ सकते हैं।",
          "काउंटर पर साफ सफाई का अच्छे से ध्यान रखते हैं।",
          "चटनी और सॉस से हर डिश का स्वाद दोगुना हो जाता है।",
          "टेकअवे पैकिंग साफ है और खाना गरम रहता है।",
          "क्वांटिटी अच्छी है और पूरा पैसा वसूल है।",
          "कम या ज्यादा तीखा अपनी पसंद से बनवा सकते हैं।",
          "UPI पेमेंट से बिल देना बहुत आसान है।"
        ],
        c: [
          "दोबारा जरूर खाने आएंगे!",
          "टेस्ट और स्पीड के लिए 5 स्टार।",
          "शाम के स्नैक्स के लिए जरूर ट्राई करें!"
        ]
      }
    },

    doctor: {
      en: {
        o: [
          "Very caring and experienced doctor.",
          "Good clinic with polite staff.",
          "Felt comfortable during the checkup.",
          "Trustworthy doctor for the whole family.",
          "Clean clinic and calm environment.",
          "Really appreciated the patient approach.",
          "Proper diagnosis and honest advice.",
          "Very smooth appointment experience.",
          "Clear treatment guidance every time.",
          "Helpful and respectful consultation."
        ],
        m: [
          "Listens patiently before prescribing medicines.",
          "Does not suggest unnecessary lab tests.",
          "Waiting time is minimal and well managed.",
          "Explains dosage and care in simple words.",
          "Reasonable fees compared to bigger hospitals.",
          "Nursing and desk staff treat patients kindly.",
          "Evening timing is convenient after office.",
          "Follow-up care is equally attentive.",
          "Seating area is clean and airy.",
          "Accurate treatment helped me recover fast."
        ],
        c: [
          "Highly recommended clinic.",
          "Grateful for the genuine care.",
          "Five stars without doubt."
        ]
      },
      mr: {
        o: [
          "खूप काळजी घेणारे आणि अनुभवी डॉक्टर आहेत.",
          "स्वच्छ क्लिनिक आणि नम्र स्टाफ आहे.",
          "तपासणीदरम्यान खूप समाधान वाटले.",
          "संपूर्ण कुटुंबासाठी विश्वासार्ह डॉक्टर आहेत.",
          "दवाखान्यातील वातावरण शांत आणि सकारात्मक आहे.",
          "रुग्णांचे म्हणणे शांतपणे ऐकून घेतात.",
          "अचूक निदान आणि योग्य सल्ला मिळाला.",
          "अपॉइंटमेंटमुळे जास्त वेळ थांबावे लागले नाही.",
          "औषधोपचाराबद्दल स्पष्ट माहिती देतात.",
          "सेवेबद्दल पूर्णपणे समाधानी आहोत."
        ],
        m: [
          "घाई न करता पूर्ण तपासणी करून औषधे देतात.",
          "विनाकारण महागड्या टेस्ट सांगत नाहीत.",
          "कमी वेटिंग टाइम आणि व्यवस्थित नियोजन आहे.",
          "गोळ्यांची वेळ अगदी सोप्या भाषेत लिहून देतात.",
          "कन्सल्टेशन फी सर्वसामान्यांना परवडेल अशी आहे.",
          "रिसेप्शन स्टाफ खूप आपुलकीने वागतो.",
          "संध्याकाळची वेळ नोकरी करणाऱ्यांसाठी सोयीची आहे.",
          "फॉलो-अपवेळीही नीट विचारपूस करतात.",
          "बसण्याची जागा आणि क्लिनिक नेहमी स्वच्छ असते.",
          "योग्य औषधांमुळे लवकर बरे वाटले."
        ],
        c: [
          "नक्कीच शिफारस करतो.",
          "मनापासून आभार.",
          "नक्कीच ५ स्टार!"
        ]
      },
      hi: {
        o: [
          "बहुत अच्छे और अनुभवी डॉक्टर हैं।",
          "क्लिनिक साफ है और स्टाफ विनम्र है।",
          "चेकअप के दौरान बहुत अच्छा लगा।",
          "पूरे परिवार के लिए भरोसेमंद डॉक्टर हैं।",
          "क्लिनिक का माहौल शांत और अच्छा है।",
          "मरीज की पूरी बात ध्यान से सुनते हैं।",
          "सही जांच और ईमानदार सलाह मिली।",
          "अपॉइंटमेंट के कारण ज्यादा इंतजार नहीं हुआ।",
          "इलाज की पूरी जानकारी साफ बताते हैं।",
          "डॉक्टर के व्यवहार से बहुत संतुष्ट हूं।"
        ],
        m: [
          "बिना जल्दीबाजी के आराम से जांच करते हैं।",
          "फालतू के टेस्ट बिल्कुल नहीं लिखते।",
          "कम वेटिंग टाइम और अच्छी व्यवस्था है।",
          "दवा लेने का तरीका आसान भाषा में समझाते हैं।",
          "फीस बाकी बड़े अस्पतालों से काफी सही है।",
          "रिसेप्शन और नर्सिंग स्टाफ बहुत मददगार है।",
          "शाम का समय ऑफिस के बाद सुविधाजनक है।",
          "फॉलो-अप में भी अच्छे से ध्यान देते हैं।",
          "बैठने की जगह साफ सुथरी रहती है।",
          "सही दवा से जल्दी आराम मिल गया।"
        ],
        c: [
          "जरूर दिखाने आएं।",
          "दिल से धन्यवाद।",
          "पूरे 5 स्टार!"
        ]
      }
    },

    dental: {
      en: {
        o: [
          "Truly painless dental treatment here.",
          "Clean and modern dental clinic.",
          "Gentle dentist with a calm approach.",
          "Great dental care experience today.",
          "Felt completely relaxed during treatment.",
          "Honest advice and neat clinic setup.",
          "Best dentist visit I have had.",
          "Very careful and professional work.",
          "Quick relief from my toothache.",
          "Hygienic setup with friendly staff."
        ],
        m: [
          "Every step was explained before starting.",
          "Tools are properly sterilized every time.",
          "Charges are clear with no hidden fees.",
          "Focuses on saving natural teeth first.",
          "Appointments run right on time.",
          "Crown fitting looks very natural.",
          "Dental cleaning felt smooth and easy.",
          "Assistants keep checking on your comfort.",
          "Aftercare instructions were easy to follow.",
          "Great patience with nervous patients and kids."
        ],
        c: [
          "Highly recommended!",
          "Five stars for hygiene.",
          "Happy with the results."
        ]
      },
      mr: {
        o: [
          "इथे अजिबात त्रास न होता दातांचे उपचार झाले.",
          "स्वच्छ आणि आधुनिक डेंटल क्लिनिक आहे.",
          "डॉक्टरांचा हात खूप हलका आणि शांत आहे.",
          "दातांच्या उपचाराचा खूप चांगला अनुभव आला.",
          "उपचारादरम्यान मनात अजिबात भीती वाटली नाही.",
          "प्रामाणिक सल्ला आणि नीटनेटके क्लिनिक आहे.",
          "अचानक दातदुखीसाठी आलो आणि लगेच आराम मिळाला.",
          "काम खूप बारकाईने आणि प्रोफेशनल केले जाते.",
          "कुटुंबासाठी विश्वासार्ह डेंटल क्लिनिक आहे.",
          "सर्व्हिस आणि स्वच्छता दोन्ही उत्तम आहेत."
        ],
        m: [
          "काम सुरू करण्यापूर्वी प्रत्येक टप्पा समजावून सांगतात.",
          "प्रत्येक वेळी निर्जंतुक साधनेच वापरली जातात.",
          "खर्चाची कल्पना आधीच स्पष्ट दिली जाते.",
          "दात काढण्यापेक्षा वाचवण्यावर भर देतात.",
          "अपॉइंटमेंटमुळे वेळ वाया जात नाही.",
          "बसवलेली कॅप अगदी नैसर्गिक दिसते.",
          "दात साफ करून घेतल्यावर खूप फ्रेश वाटले.",
          "सपोर्टिंग स्टाफ खूप नम्रपणे काळजी घेतो.",
          "उपचारानंतरची काळजी नीट समजावून सांगतात.",
          "लहान मुले आणि घाबरणाऱ्या रुग्णांसाठी खूप चांगले आहेत."
        ],
        c: [
          "नक्कीच भेट द्या.",
          "स्वच्छतेसाठी ५ स्टार!",
          "निकालावर पूर्ण खूश आहोत."
        ]
      },
      hi: {
        o: [
          "यहां दांतों का इलाज बिना दर्द के हुआ।",
          "क्लिनिक साफ और आधुनिक मशीनों वाला है।",
          "डॉक्टर बहुत आराम से और हल्के हाथ से काम करते हैं।",
          "दांतों के इलाज का बहुत अच्छा अनुभव रहा।",
          "इलाज के समय बिल्कुल डर नहीं लगा।",
          "ईमानदार सलाह और बढ़िया सेटअप है।",
          "दांत दर्द में तुरंत आराम मिल गया।",
          "काम बहुत सफाई और जिम्मेदारी से होता है।",
          "परिवार के लिए भरोसेमंद डेंटल क्लिनिक है।",
          "स्टाफ और सफाई दोनों बेहतरीन हैं।"
        ],
        m: [
          "हर स्टेप को इलाज से पहले समझा देते हैं।",
          "हर बार साफ और स्टेरलाइज्ड औजार उपयोग होते हैं।",
          "खर्च पहले ही साफ साफ बता दिया जाता है।",
          "नेचुरल दांत बचाने की पूरी कोशिश करते हैं।",
          "समय पर नंबर आने से वक्त बचता है।",
          "कैप फिटिंग बिल्कुल असली दांत जैसी लगती है।",
          "दांतों की सफाई बहुत आराम से हो गई।",
          "असिस्टेंट स्टाफ लगातार आराम का ध्यान रखता है।",
          "बाद की देखभाल आसानी से समझ में आ जाती है।",
          "बच्चों और घबराने वाले मरीजों के लिए बढ़िया है।"
        ],
        c: [
          "जरूर सलाह दूंगा।",
          "सफाई के लिए 5 स्टार!",
          "नतीजे से बहुत खुश हूं।"
        ]
      }
    },

    gym: {
      en: {
        o: [
          "Great gym with clean space.",
          "Awesome place for daily workouts.",
          "Well-equipped and motivating gym.",
          "Really enjoying my fitness routine here.",
          "Clean floor and helpful trainers.",
          "Nice crowd and positive gym vibe.",
          "Good gym for beginners and regulars.",
          "Comfortable and safe workout space.",
          "Affordable membership with great quality.",
          "One of the best gyms around."
        ],
        m: [
          "Machines are serviced regularly and work smoothly.",
          "Trainers actually watch and correct your form.",
          "Good variety of cardio and weight sections.",
          "Dumbbells and plates stay neatly organized.",
          "Space is airy even during evening hours.",
          "Morning timing fits well before office.",
          "Changing rooms and water area stay clean.",
          "Safe and respectful environment for women too.",
          "Noticed good stamina improvement after joining.",
          "Renewals and plans are simple and fair."
        ],
        c: [
          "Worth joining!",
          "Five stars for the trainers.",
          "Keeps me motivated daily."
        ]
      },
      mr: {
        o: [
          "खूप छान आणि स्वच्छ जिम आहे.",
          "रोज वर्कआउट करण्यासाठी मस्त जागा आहे.",
          "उत्तम मशिन्स आणि सकारात्मक वातावरण आहे.",
          "इथे आल्यापासून व्यायामात चांगले सातत्य आले.",
          "जिममधील ट्रेनर्स खूप मदतगार आहेत.",
          "सकाळी इथे आल्यावर वेगळाच उत्साह वाटतो.",
          "नवीन आणि जुन्या दोघांसाठी चांगली जिम आहे.",
          "सुरक्षित आणि आरामदायक वर्कआउट स्पेस आहे.",
          "योग्य फीमध्ये खूप चांगल्या सुविधा मिळतात.",
          "या भागातील सर्वोत्तम जिमपैकी एक आहे."
        ],
        m: [
          "मशिन्स चांगली आहेत आणि नियमित देखभाल होते.",
          "ट्रेनर्स फॉर्म बरोबर आहे का ते स्वतः पाहतात.",
          "कार्डिओ आणि वेट सेक्शन दोन्ही पुरेसे आहेत.",
          "डंबेल्स आणि प्लेट्स नेहमी जागच्या जागी असतात.",
          "संध्याकाळी गर्दी असूनही जागा हवेशीर राहते.",
          "सकाळच्या वेळेमुळे ऑफिसआधी व्यायाम होतो.",
          "वॉशरूम आणि पाण्याची व्यवस्था स्वच्छ असते.",
          "महिलांसाठीही खूप आदराचे वातावरण आहे.",
          "जॉइन केल्यापासून स्टॅमिना आणि ताकद वाढली.",
          "फी आणि रिन्यूअल अगदी साधे आणि पारदर्शक आहे."
        ],
        c: [
          "नक्की जॉइन करा!",
          "ट्रेनर्ससाठी ५ स्टार.",
          "खूप छान अनुभव."
        ]
      },
      hi: {
        o: [
          "बहुत अच्छा और साफ जिम है।",
          "रोज वर्कआउट के लिए शानदार जगह है।",
          "मशीनें अच्छी हैं और माहौल मोटिवेटिंग है।",
          "यहां आने के बाद रूटीन नियमित हो गया।",
          "जिम के ट्रेनर बहुत मददगार हैं।",
          "सुबह यहां आते ही अच्छी एनर्जी मिलती है।",
          "बिगिनर्स और रेगुलर दोनों के लिए सही जिम है।",
          "सुरक्षित और आरामदायक वर्कआउट स्पेस है।",
          "सही फीस में बेहतरीन सुविधाएं मिलती हैं।",
          "इस इलाके के सबसे अच्छे जिम में से एक है।"
        ],
        m: [
          "मशीनों की समय पर सर्विस होती रहती है।",
          "ट्रेनर खुद ध्यान से फॉर्म सही कराते हैं।",
          "कार्डियो और वेट दोनों सेक्शन बढ़िया हैं।",
          "डंबल और वेट सही जगह पर रखे रहते हैं।",
          "शाम की भीड़ में भी हवादार माहौल रहता है।",
          "सुबह के टाइम से ऑफिस से पहले वर्कआउट हो जाता है।",
          "चेंजिंग रूम और पानी की जगह साफ रहती है।",
          "महिलाओं के लिए भी सुरक्षित माहौल है।",
          "जुड़ने के बाद स्टैमिना में अच्छा सुधार दिखा।",
          "रिन्यूअल और प्लान बहुत साफ और आसान हैं।"
        ],
        c: [
          "जरूर जॉइन करें!",
          "ट्रेनर्स के लिए 5 स्टार।",
          "बहुत अच्छा लगा।"
        ]
      }
    },

    salon: {
      en: {
        o: [
          "Very happy with my haircut today.",
          "Clean salon with skilled stylists.",
          "Great grooming experience every visit.",
          "Loved the neat styling and finish.",
          "Polite team and relaxing salon vibe.",
          "My regular place for hair and grooming.",
          "Quick service without rushing the work.",
          "Hygienic setup and quality products.",
          "Walked out feeling fresh and confident.",
          "Fair pricing for really good service."
        ],
        m: [
          "They listen first and suggest what suits you.",
          "Fresh towels and sanitized tools are used.",
          "Beard trim and haircut lines were crisp.",
          "No unnecessary packages pushed at the counter.",
          "Appointments keep waiting time very short.",
          "Head massage and hair wash were relaxing.",
          "Very patient with kids' haircuts as well.",
          "Branded products leave hair soft and neat.",
          "Mirrors, chairs, and floor stay spotless.",
          "Easy digital payment and polite staff."
        ],
        c: [
          "Will visit again soon!",
          "Five stars for the team.",
          "Best salon nearby."
        ]
      },
      mr: {
        o: [
          "आजच्या हेअरकटवर मी खूप खूश आहे.",
          "स्वच्छ सलून आणि खूप कुशल स्टायलिस्ट आहेत.",
          "प्रत्येक भेटीत ग्रूमिंगचा छान अनुभव येतो.",
          "स्टाइलिंग आणि फिनिशिंग एकदम मनासारखी झाली.",
          "स्टाफ नम्र आहे आणि वातावरण शांत आहे.",
          "माझे नेहमीचे आवडते सलून आहे.",
          "घाई न करता वेळेत काम पूर्ण करतात.",
          "चांगली स्वच्छता आणि ब्रँडेड प्रॉडक्ट्स वापरतात.",
          "इथून बाहेर पडल्यावर खूप फ्रेश वाटले.",
          "योग्य किमतीत खूप चांगली सेवा मिळते."
        ],
        m: [
          "चेहऱ्याला कोणती स्टाइल शोभेल हे छान सांगतात.",
          "स्वच्छ टॉवेल आणि सॅनिटाइज्ड टूल्स वापरतात.",
          "दाढी आणि हेअरकटची फिनिशिंग एकदम व्यवस्थित होती.",
          "कोणतेही एक्स्ट्रा पॅकेज लादले जात नाही.",
          "अपॉइंटमेंटमुळे जास्त थांबावे लागत नाही.",
          "हेड मसाज आणि हेअर वॉश खूप आरामदायक होता.",
          "लहान मुलांचे केसही खूप प्रेमाने कापतात.",
          "चांगले प्रॉडक्ट्स वापरल्यामुळे केस मऊ राहतात.",
          "आरसे, खुर्च्या आणि जागा कायम स्वच्छ असते.",
          "ऑनलाईन पेमेंटची सोपी सोय आहे."
        ],
        c: [
          "लवकरच पुन्हा येऊ!",
          "टीमसाठी ५ स्टार.",
          "या भागातील सर्वोत्तम सलून."
        ]
      },
      hi: {
        o: [
          "आज के हेयरकट से बहुत खुश हूं।",
          "सैलून साफ है और स्टाइलिस्ट हुनरमंद हैं।",
          "हर बार ग्रूमिंग का अनुभव अच्छा रहता है।",
          "स्टाइलिंग और फिनिशिंग बिल्कुल पसंद आई।",
          "स्टाफ विनम्र है और माहौल आरामदायक है।",
          "मेरा रेगुलर सैलून यही है।",
          "बिना जल्दीबाजी के समय पर काम होता है।",
          "अच्छी सफाई और क्वालिटी प्रोडक्ट्स यूज होते हैं।",
          "बाहर निकलते समय बहुत फ्रेश लगा।",
          "सही दाम में बढ़िया सर्विस मिलती है।"
        ],
        m: [
          "चेहरे के हिसाब से सही स्टाइल सुझाते हैं।",
          "साफ तौलिए और सैनिटाइज्ड टूल्स का उपयोग होता है।",
          "दाढ़ी और हेयरकट की फिनिशिंग बहुत साफ है।",
          "फालतू पैकेज लेने का दबाव नहीं डालते।",
          "अपॉइंटमेंट से इंतजार का समय कम रहता है।",
          "हेड मसाज और हेयर वॉश बहुत रिलैक्सिंग था।",
          "बच्चों के बाल भी आराम से काटते हैं।",
          "अच्छे प्रोडक्ट्स से बाल मुलायम रहते हैं।",
          "शीशे, कुर्सियां और फर्श बिल्कुल साफ हैं।",
          "ऑनलाइन पेमेंट आसान है और स्टाफ अच्छा है।"
        ],
        c: [
          "जल्द दोबारा आऊंगा!",
          "टीम को पूरे 5 स्टार।",
          "आसपास का बेस्ट सैलून।"
        ]
      }
    },

    retail: {
      en: {
        o: [
          "Great local shop with good variety.",
          "Smooth and pleasant shopping experience.",
          "Nice collection at reasonable prices.",
          "Very helpful and polite shop staff.",
          "Always find what I need here.",
          "Clean store with fresh stock.",
          "Trustworthy store for regular shopping.",
          "Good quality products every visit.",
          "Easy browsing and quick billing.",
          "Worth visiting with family."
        ],
        m: [
          "Prices are clearly marked with zero hidden costs.",
          "Staff shows options patiently without pressuring.",
          "Exchange process is fair and hassle-free.",
          "UPI and card billing counter moves fast.",
          "Neat shelves make picking items quick.",
          "Good festive offers with genuine value.",
          "Parking outside the store is convenient.",
          "Items are packed neatly before handing over.",
          "Quality lasts well after regular use.",
          "Senior citizens are helped with real respect."
        ],
        c: [
          "Highly recommended!",
          "My go-to store nearby.",
          "Five stars for honesty."
        ]
      },
      mr: {
        o: [
          "खूप छान व्हरायटी असलेले लोकल दुकान आहे.",
          "खरेदीचा अनुभव अगदी सोपा आणि छान आला.",
          "योग्य दरात चांगले कलेक्शन मिळते.",
          "दुकानातील स्टाफ खूप मदतगार आणि नम्र आहे.",
          "हवी असलेली वस्तू नेहमी इथे मिळते.",
          "स्वच्छ दुकान आणि नवीन स्टॉक असतो.",
          "नियमित खरेदीसाठी विश्वासार्ह ठिकाण आहे.",
          "प्रत्येक वेळी चांगल्या दर्जाच्या वस्तू मिळतात.",
          "निवड करायला आणि बिलिंगला त्रास होत नाही.",
          "कुटुंबासोबत खरेदीसाठी नक्की जा."
        ],
        m: [
          "किमती स्पष्ट लिहिलेल्या आहेत, लपवलेले चार्जेस नाहीत.",
          "स्टाफ कोणतीही चिडचिड न करता पर्याय दाखवतो.",
          "एक्स्चेंजची सोय सोपी आणि पारदर्शक आहे.",
          "बिलिंग काऊंटरवर काम पटापट उरकते.",
          "वस्तू नीट मांडल्यामुळे पटकन सापडतात.",
          "सणासुदीला चांगल्या आणि खऱ्या ऑफर्स असतात.",
          "दुकानाबाहेर गाडी लावायची सोय आहे.",
          "वस्तू नीटनेटके पॅक करून देतात.",
          "वापरल्यानंतरही क्वालिटी चांगली टिकते.",
          "ज्येष्ठ नागरिकांना आदराने मदत करतात."
        ],
        c: [
          "नक्कीच भेट द्या!",
          "आमचे नेहमीचे आवडते दुकान.",
          "प्रामाणिक सेवेसाठी ५ स्टार."
        ]
      },
      hi: {
        o: [
          "अच्छी वैरायटी वाली लोकल दुकान है।",
          "शॉपिंग का अनुभव बहुत आसान और अच्छा रहा।",
          "सही कीमत में अच्छा कलेक्शन मिलता है।",
          "दुकान का स्टाफ बहुत मददगार और विनम्र है।",
          "जरूरत की चीज हमेशा यहां मिल जाती है।",
          "साफ दुकान और नया स्टॉक रहता है।",
          "रेगुलर खरीदारी के लिए भरोसेमंद जगह है।",
          "हर बार अच्छी क्वालिटी का सामान मिलता है।",
          "सामान चुनने और बिलिंग में समय नहीं लगता।",
          "परिवार के साथ जाने लायक दुकान है।"
        ],
        m: [
          "कीमतें साफ लिखी हैं, कोई छुपे चार्ज नहीं हैं।",
          "स्टाफ बिना दबाव के आराम से ऑप्शन दिखाता है।",
          "एक्सचेंज प्रक्रिया आसान और साफ है।",
          "बिलिंग काउंटर जल्दी निपट जाता है।",
          "सामान अच्छे से लगा है, ढूंढना आसान है।",
          "त्योहारों पर असली और अच्छी ऑफर्स मिलती हैं।",
          "दुकान के बाहर पार्किंग की सुविधा है।",
          "सामान साफ और अच्छे से पैक करके देते हैं।",
          "इस्तेमाल के बाद भी क्वालिटी टिकाऊ रहती है।",
          "बुजुर्गों की पूरे सम्मान से मदद करते हैं।"
        ],
        c: [
          "जरूर विजिट करें!",
          "मेरी पसंदीदा दुकान।",
          "ईमानदारी के लिए 5 स्टार।"
        ]
      }
    },

    pharmacy: {
      en: {
        o: [
          "Very reliable medical store nearby.",
          "Always stocked with genuine medicines.",
          "Quick and polite pharmacy service.",
          "Clean store with helpful staff.",
          "Good neighborhood pharmacy for families.",
          "Fast billing and proper expiry checks.",
          "Trustworthy place for monthly medicines.",
          "Prompt help for urgent requirements.",
          "Organized shelves and smooth service.",
          "Honest and caring pharmacy team."
        ],
        m: [
          "Pharmacist explains dosage timings clearly.",
          "Out-of-stock medicines are arranged quickly.",
          "Proper GST bills are given every time.",
          "Prescriptions are double-checked carefully.",
          "Baby care and daily essentials are available.",
          "Fair discounts on regular monthly strips.",
          "WhatsApp inquiry saves waiting time.",
          "AC store keeps medicines stored safely.",
          "No pushing of unrequested extra supplements.",
          "Senior citizens are attended to promptly."
        ],
        c: [
          "Five stars for reliability.",
          "Our family's trusted store.",
          "Keep up the good service!"
        ]
      },
      mr: {
        o: [
          "या भागातील खूप विश्वासार्ह मेडिकल आहे.",
          "इथे नेहमी ओरिजिनल औषधे उपलब्ध असतात.",
          "सर्व्हिस खूप जलद आणि नम्र आहे.",
          "स्वच्छ दुकान आणि मदतगार स्टाफ आहे.",
          "कुटुंबासाठी चांगले लोकल मेडिकल स्टोअर आहे.",
          "पक्के बिल आणि एक्सपायरी डेट तपासून देतात.",
          "महिन्याच्या नियमित गोळ्यांसाठी भरवशाची जागा.",
          "तातडीच्या वेळी लगेच मदत मिळते.",
          "व्यवस्थित मांडणी असल्यामुळे औषधे पटकन मिळतात.",
          "प्रामाणिक आणि काळजी घेणारी टीम आहे."
        ],
        m: [
          "गोळी कधी घ्यायची हे अगदी नीट समजावून सांगतात.",
          "नसलेले औषध दुसऱ्या दिवशीपर्यंत मागवून देतात.",
          "प्रत्येक वेळी पक्के बिल न मागता मिळते.",
          "प्रिस्क्रिप्शन दोनदा तपासून मगच औषध देतात.",
          "बेबी केअर आणि इतर गरजेच्या वस्तूही मिळतात.",
          "नियमित औषधांवर चांगले डिस्काउंट मिळते.",
          "व्हाट्सअ‍ॅपवर औषधे विचारता येतात, वेळ वाचतो.",
          "थंड वातावरणामुळे औषधांचा दर्जा टिकतो.",
          "न मागितलेली एक्स्ट्रा औषधे घ्यायला लावत नाहीत.",
          "ज्येष्ठ नागरिकांना प्राधान्याने मदत करतात."
        ],
        c: [
          "विश्वसनीय सेवेसाठी ५ स्टार.",
          "आमच्या घराचे हक्काचे मेडिकल.",
          "खूप छान सेवा!"
        ]
      },
      hi: {
        o: [
          "आसपास का बहुत भरोसेमंद मेडिकल स्टोर है।",
          "यहां हमेशा असली दवाइयां मिल जाती हैं।",
          "तेज और विनम्र फार्मेसी सर्विस है।",
          "दुकान साफ है और स्टाफ मददगार है।",
          "परिवार के लिए अच्छा लोकल मेडिकल है।",
          "पक्का बिल और एक्सपायरी डेट जांचकर देते हैं।",
          "महीने की रेगुलर दवा के लिए सही जगह है।",
          "जरूरत के समय तुरंत मदद मिलती है।",
          "साफ व्यवस्था के कारण दवाई जल्दी मिलती है।",
          "ईमानदार और अच्छी फार्मेसी टीम है।"
        ],
        m: [
          "दवा खाने का समय साफ साफ समझा देते हैं।",
          "जो दवा न हो उसे जल्दी मंगा देते हैं।",
          "हर खरीद पर पक्का बिल मिल जाता है।",
          "पर्ची दो बार जांचकर ही दवा देते हैं।",
          "बेबी केयर और रोज की जरूरी चीजें भी हैं।",
          "रेगुलर दवाइयों पर सही छूट मिलती है।",
          "व्हाट्सएप पर पूछने से समय बच जाता है।",
          "एसी स्टोर में दवाइयां सुरक्षित रहती हैं।",
          "बिना मांगे फालतू सप्लीमेंट नहीं बेचते।",
          "बुजुर्गों को प्राथमिकता से दवा देते हैं।"
        ],
        c: [
          "भरोसे के लिए 5 स्टार।",
          "हमारे परिवार का भरोसेमंद स्टोर।",
          "बढ़िया सेवा!"
        ]
      }
    },

    electronics: {
      en: {
        o: [
          "Genuine electronics at fair prices.",
          "Very smooth gadget buying experience.",
          "Good showroom with honest staff.",
          "Happy with my purchase and warranty.",
          "Competitive rates and instant pickup.",
          "Clean store with helpful live demos.",
          "Trustworthy place for home appliances.",
          "Knowledgeable team and quick billing.",
          "Better experience than waiting online.",
          "Clear deals and reliable support."
        ],
        m: [
          "GST invoice and warranty card given properly.",
          "Helped pick a model fitting my budget.",
          "Box was checked right at the counter.",
          "Original chargers and accessories are stocked.",
          "EMI and offer terms were explained clearly.",
          "No pressure to buy extra expensive plans.",
          "Good comparison between top brands.",
          "Delivery and installation were on time.",
          "After-sales guidance is genuinely responsive.",
          "Products work great even months later."
        ],
        c: [
          "Highly recommended showroom.",
          "Five stars for genuine items.",
          "Will shop here again."
        ]
      },
      mr: {
        o: [
          "योग्य दरात ओरिजिनल इलेक्ट्रॉनिक्स मिळतात.",
          "वस्तू खरेदीचा अनुभव खूप चांगला आला.",
          "चांगले शोरूम आणि प्रामाणिक स्टाफ आहे.",
          "माझ्या खरेदीवर आणि वॉरंटीवर खूश आहे.",
          "ऑनलाईनपेक्षा चांगले दर आणि लगेच वस्तू मिळते.",
          "स्वच्छ शोरूम असून मॉडेल्स पाहता येतात.",
          "घरगुती उपकरणांसाठी विश्वासार्ह दुकान आहे.",
          "माहिती असलेला स्टाफ आणि फास्ट बिलिंग आहे.",
          "डिलिव्हरीची वाट न पाहता लगेच खरेदी झाली.",
          "पारदर्शक ऑफर्स आणि चांगला सपोर्ट मिळतो."
        ],
        m: [
          "पक्के GST बिल आणि वॉरंटी कार्ड दिले जाते.",
          "बजेटमध्ये बसणारे चांगले मॉडेल सुचवले.",
          "काऊंटरवरच बॉक्स उघडून वस्तू तपासली.",
          "ओरिजिनल चार्जर आणि ॲक्सेसरीज उपलब्ध आहेत.",
          "EMI चे नियम अगदी स्पष्ट समजावले.",
          "विनाकारण महागडी वस्तू घ्यायला लावत नाहीत.",
          "वेगवेगळ्या ब्रँड्सची खरी तुलना करून सांगितली.",
          "डिलिव्हरी आणि इन्स्टॉलेशन वेळेवर झाले.",
          "विक्रीनंतरही अडचणीत लगेच मदत मिळते.",
          "घेतलेल्या वस्तू अजून छान चालत आहेत."
        ],
        c: [
          "नक्कीच शिफारस करतो.",
          "अस्सल मालासाठी ५ स्टार.",
          "पुन्हा इथेच खरेदी करू."
        ]
      },
      hi: {
        o: [
          "सही कीमत में असली इलेक्ट्रॉनिक्स मिलते हैं।",
          "गैजेट खरीदने का अनुभव बहुत अच्छा रहा।",
          "बढ़िया शोरूम और ईमानदार स्टाफ है।",
          "खरीद और वारंटी दोनों से खुश हूं।",
          "ऑनलाइन से बेहतर दाम और तुरंत डिलीवरी मिली।",
          "साफ शोरूम है और लाइव डेमो मिल जाता है।",
          "घरेलू उपकरणों के लिए भरोसेमंद जगह है।",
          "समझदार टीम है और बिलिंग तेज है।",
          "ऑनलाइन इंतजार से अच्छा अनुभव रहा।",
          "साफ ऑफर और भरोसेमंद सपोर्ट है।"
        ],
        m: [
          "पक्का GST बिल और वारंटी कार्ड मिलता है।",
          "बजट के हिसाब से सही मॉडल सुझाया।",
          "काउंटर पर ही डिब्बा खोलकर चेक कराया।",
          "ओरिजिनल चार्जर और एक्सेसरीज मिल जाती हैं।",
          "EMI और ऑफर की शर्तें साफ समझाईं।",
          "फालतू महंगे प्लान के लिए दबाव नहीं डालते।",
          "अलग अलग ब्रांड्स की सही तुलना बताई।",
          "डिलीवरी और इंस्टॉलेशन समय पर हो गया।",
          "बिक्री के बाद भी सपोर्ट अच्छा मिलता है।",
          "खरीदा हुआ सामान बढ़िया चल रहा है।"
        ],
        c: [
          "जरूर आने लायक शोरूम।",
          "असली सामान के लिए 5 स्टार।",
          "दोबारा यहीं से खरीदेंगे।"
        ]
      }
    },

    garage: {
      en: {
        o: [
          "Very honest and skilled garage.",
          "Great vehicle servicing experience.",
          "Reliable mechanics with fair charges.",
          "My vehicle runs smoothly after service.",
          "Trustworthy workshop for regular maintenance.",
          "Timely delivery and clean repair work.",
          "Good place for both urgent and routine jobs.",
          "Transparent billing and polite owner.",
          "Saved money compared to showroom rates.",
          "Consistent quality every single visit."
        ],
        m: [
          "Estimate was shared clearly before starting work.",
          "Only genuinely faulty parts were replaced.",
          "Uses authentic oil and proper spare parts.",
          "Vehicle was washed nicely before handover.",
          "Pickup and mileage improved noticeably.",
          "Owner checks the vehicle personally on test drive.",
          "Labor charges are fair and clearly itemized.",
          "Quick turnaround for minor fixes too.",
          "Old worn parts are shown honestly.",
          "Even helped once during a sudden breakdown."
        ],
        c: [
          "Highly recommended garage!",
          "Five stars for honesty.",
          "Will always service here."
        ]
      },
      mr: {
        o: [
          "खूप प्रामाणिक आणि अनुभवी गॅरेज आहे.",
          "गाडी सर्व्हिसिंगचा अनुभव खूप छान आला.",
          "योग्य दरात काम करणारे विश्वासार्ह मेकॅनिक.",
          "सर्व्हिसिंगनंतर गाडी खूप स्मूथ चालत आहे.",
          "नियमित देखभालीसाठी भरवशाचे वर्कशॉप आहे.",
          "वेळेवर गाडी तयार आणि स्वच्छ काम झाले.",
          "अचानक बिघाड किंवा सर्व्हिसिंगसाठी उत्तम जागा.",
          "पारदर्शक बिल आणि नम्र मालक आहेत.",
          "शोरूमपेक्षा कमी खर्चात चांगले काम झाले.",
          "प्रत्येक वेळी एकसारखा चांगला दर्जा मिळतो."
        ],
        m: [
          "काम सुरू करण्यापूर्वी खर्चाचा अंदाज सांगितला.",
          "विनाकारण चांगले पार्ट्स बदलले जात नाहीत.",
          "ओरिजिनल ऑइल आणि चांगले स्पेअर पार्ट्स वापरतात.",
          "गाडी देण्यापूर्वी छान स्वच्छ धुवून दिली.",
          "गाडीचा पिकअप आणि मायलेज छान सुधारला.",
          "मालक स्वतः टेस्ट ड्राईव्ह घेऊन तपासतात.",
          "बिलात मजुरी आणि पार्ट्सचा स्पष्ट हिशोब असतो.",
          "छोट्या कामांसाठी जास्त वेळ थांबवत नाहीत.",
          "जुने खराब पार्ट्स समोर दाखवले जातात.",
          "रस्त्यात गाडी बंद पडल्यावरही लगेच मदत केली."
        ],
        c: [
          "नक्कीच शिफारस करतो!",
          "प्रामाणिक कामासाठी ५ स्टार.",
          "नेहमी इथेच सर्व्हिसिंग करू."
        ]
      },
      hi: {
        o: [
          "बहुत ईमानदार और कुशल गैरेज है।",
          "गाड़ी सर्विसिंग का अनुभव शानदार रहा।",
          "सही दाम में भरोसेमंद मैकेनिक हैं।",
          "सर्विस के बाद गाड़ी बहुत स्मूथ चल रही है।",
          "नियमित मेंटेनेंस के लिए सही वर्कशॉप है।",
          "समय पर डिलीवरी और साफ काम हुआ।",
          "छोटे काम और इमरजेंसी दोनों के लिए बढ़िया है।",
          "साफ बिलिंग और विनम्र मालिक हैं।",
          "शोरूम से कम खर्च में अच्छा काम मिला।",
          "हर बार एक जैसी बढ़िया क्वालिटी मिलती है।"
        ],
        m: [
          "काम से पहले ही अंदाजे खर्च बता दिया था।",
          "बिना वजह अच्छे पार्ट्स नहीं बदलते।",
          "असली ऑयल और अच्छे स्पेअर पार्ट्स लगाते हैं।",
          "डिलीवरी से पहले गाड़ी अच्छे से साफ की।",
          "गाड़ी का पिकअप और माइलेज बेहतर हो गया।",
          "मालिक खुद टेस्ट ड्राइव लेकर जांचते हैं।",
          "बिल में लेबर और पार्ट्स अलग लिखे होते हैं।",
          "छोटे सुधार में ज्यादा वक्त नहीं लगाते।",
          "पुराने खराब पार्ट्स सामने दिखा देते हैं।",
          "रास्ते में खराब होने पर भी तुरंत मदद मिली।"
        ],
        c: [
          "जरूर सलाह दूंगा!",
          "ईमानदारी के लिए 5 स्टार।",
          "हमेशा यहीं सर्विस कराऊंगा।"
        ]
      }
    },

    jewellery: {
      en: {
        o: [
          "Beautiful designs and trusted jeweller.",
          "Very pleasant family shopping experience.",
          "Impressive finishing on every piece.",
          "Traditional and modern designs under one roof.",
          "Warm hospitality and calm showroom.",
          "Clear purity checks and honest rates.",
          "Loved the festive collection this season.",
          "Found exactly what we wanted quickly.",
          "Graceful craftsmanship and neat billing.",
          "Reliable jeweller we have trusted for years."
        ],
        m: [
          "BIS hallmark purity is checked in front of you.",
          "Making charges are clearly listed in the bill.",
          "Staff showed many trays with real patience.",
          "Lightweight daily-wear options are really nice.",
          "Weighing scale stays right in clear view.",
          "Exchange and buyback rates are transparent.",
          "Custom order arrived on the promised date.",
          "Gift packaging looked elegant and secure.",
          "No pressure toward pricier sets at all.",
          "Gemstone certificates were given neatly."
        ],
        c: [
          "Will shop here again!",
          "Five stars for purity.",
          "Highly recommended showroom."
        ]
      },
      mr: {
        o: [
          "सुंदर डिझाइन्स आणि विश्वासार्ह ज्वेलर आहेत.",
          "कुटुंबासोबत खरेदीचा खूप छान अनुभव आला.",
          "प्रत्येक दागिन्याची फिनिशिंग खूप सुबक आहे.",
          "पारंपारिक व नवीन डिझाइन्स एकाच ठिकाणी मिळाल्या.",
          "प्रेमळ आदरातिथ्य आणि शांत शोरूम आहे.",
          "अचूक शुद्धता आणि प्रामाणिक दर आहेत.",
          "सणासाठीचे कलेक्शन खूप आकर्षक होते.",
          "मनासारखे डिझाईन लगेच मिळाले.",
          "सुंदर कलाकुसर आणि स्पष्ट बिलिंग आहे.",
          "अनेक वर्षांपासून विश्वास असलेले दुकान आहे."
        ],
        m: [
          "हॉलमार्क शुद्धता आणि वजन समोर करून देतात.",
          "मजुरीचे दर बिलात स्पष्ट लिहिले जातात.",
          "स्टाफने न कंटाळता खूप डिझाइन्स दाखवल्या.",
          "रोजच्या वापराचे हलके दागिने खूप छान आहेत.",
          "जुने दागिने बदलताना योग्य दर मिळाला.",
          "खरेदीत कोणतीही घाई किंवा दबाव नसतो.",
          "ऑर्डर केलेला दागिना वेळेत तयार मिळाला.",
          "गिफ्ट पॅकेजिंग खूप आकर्षक करून दिले.",
          "रत्नांचे अधिकृत सर्टिफिकेट सोबत दिले जाते.",
          "मेकिंग चार्जेस इतर शोरूमपेक्षा योग्य आहेत."
        ],
        c: [
          "पुन्हा इथेच खरेदी करू!",
          "शुद्धतेसाठी ५ स्टार.",
          "नक्कीच भेट द्या."
        ]
      },
      hi: {
        o: [
          "खूबसूरत डिजाइन और भरोसेमंद ज्वेलर हैं।",
          "परिवार के साथ खरीदारी का अच्छा अनुभव रहा।",
          "हर गहने की फिनिशिंग बहुत बारीक और साफ है।",
          "पारंपरिक और नए डिजाइन एक ही जगह मिले।",
          "अच्छा व्यवहार और शांत शोरूम है।",
          "साफ शुद्धता और ईमानदार दाम हैं।",
          "त्योहार का कलेक्शन बहुत पसंद आया।",
          "जैसा डिजाइन चाहिए था वह जल्दी मिल गया।",
          "अच्छी कारीगरी और साफ बिलिंग है।",
          "सालों से भरोसेमंद ज्वेलरी दुकान है।"
        ],
        m: [
          "हॉलमार्क शुद्धता और वजन सामने चेक होता है।",
          "मेकिंग चार्ज बिल में साफ लिखा रहता है।",
          "स्टाफ ने बड़े धैर्य से कई डिजाइन दिखाए।",
          "रोज पहनने वाले हल्के डिजाइन बहुत अच्छे हैं।",
          "एक्सचेंज और बायबैक के नियम बिल्कुल साफ हैं।",
          "महंगे सेट लेने का कोई दबाव नहीं डाला गया।",
          "कस्टम ऑर्डर बताए गए समय पर मिल गया।",
          "गिफ्ट पैकेजिंग सुंदर और सुरक्षित थी।",
          "रत्नों के सर्टिफिकेट साथ में दिए जाते हैं।",
          "बड़े शोरूम से मेकिंग चार्ज काफी सही है।"
        ],
        c: [
          "दोबारा यहीं से लेंगे!",
          "शुद्धता के लिए 5 स्टार।",
          "जरूर आने लायक शोरूम।"
        ]
      }
    },

    realestate: {
      en: {
        o: [
          "Very transparent property consultant.",
          "Helped us find a good home smoothly.",
          "Honest guidance throughout our search.",
          "Professional and polite real estate team.",
          "Made renting and buying stress-free.",
          "Trustworthy local market knowledge.",
          "Clear communication from day one.",
          "Saved us weeks of wasted site visits.",
          "Smooth paperwork and quick coordination.",
          "Reliable consultants we gladly recommend."
        ],
        m: [
          "Only verified options matching our budget were shown.",
          "Pros and cons were shared honestly for each flat.",
          "Brokerage terms were clear right at the start.",
          "Site visits matched our office timings easily.",
          "Registration and stamp duty steps were simple.",
          "Prompt replies over call and WhatsApp.",
          "Helped negotiate fairly with both parties.",
          "Explained water, parking, and locality realities.",
          "Never rushed us into any final decision.",
          "Even supported smoothly after key handover."
        ],
        c: [
          "Five stars for honesty!",
          "Grateful for the smooth deal.",
          "Highly recommended team."
        ]
      },
      mr: {
        o: [
          "खूप पारदर्शक प्रॉपर्टी कन्सल्टंट आहेत.",
          "चांगले घर शोधण्यासाठी मोठी मदत झाली.",
          "संपूर्ण प्रोसेसमध्ये प्रामाणिक मार्गदर्शन मिळाले.",
          "प्रोफेशनल आणि नम्र रिअल इस्टेट टीम आहे.",
          "घर घेण्याचा व्यवहार टेंशन-फ्री पार पडला.",
          "स्थानिक मार्केटची खूप चांगली माहिती आहे.",
          "पहिल्या दिवसापासून स्पष्ट संवाद ठेवला.",
          "फक्त योग्य प्रॉपर्टीज दाखवून वेळ वाचवला.",
          "कागदपत्रे आणि समन्वय खूप छान होता.",
          "मित्रांनाही नक्की सुचवण्यासारखी सेवा आहे."
        ],
        m: [
          "बजेटमध्ये बसणारेच खात्रीशीर पर्याय दाखवले.",
          "प्रत्येक घराचे फायदे आणि तोटे खरेपणाने सांगितले.",
          "ब्रोकरेजचे दर सुरुवातीलाच स्पष्ट केले होते.",
          "आमच्या सोयीनुसार साइट व्हिजिट ठरवल्या.",
          "रजिस्ट्रेशन आणि करार खूप सोप्या पद्धतीने झाले.",
          "कॉल आणि मेसेजला लगेच प्रतिसाद मिळतो.",
          "दोन्ही बाजूंमध्ये छान समन्वय साधला.",
          "पाणी, पार्किंग आणि परिसराची अचूक माहिती दिली.",
          "निर्णय घेण्यात कधीही घाई केली नाही.",
          "ताबा मिळाल्यानंतरही आवश्यक मदत केली."
        ],
        c: [
          "प्रामाणिकतेसाठी ५ स्टार!",
          "सुरळीत व्यवहाराबद्दल आभार.",
          "नक्कीच शिफारस करतो."
        ]
      },
      hi: {
        o: [
          "बहुत पारदर्शी प्रॉपर्टी कंसल्टेंट हैं।",
          "सही घर ढूंढने में बड़ी मदद मिल गई।",
          "पूरी प्रक्रिया में ईमानदार सलाह मिली।",
          "प्रोफेशनल और विनम्र रियल एस्टेट टीम है।",
          "घर खरीदने और किराए का काम आसान रहा।",
          "लोकल मार्केट की बहुत अच्छी जानकारी है।",
          "पहले दिन से बातचीत बिल्कुल साफ रही।",
          "केवल सही ऑप्शन दिखाकर समय बचाया।",
          "कागजात और तालमेल बहुत बढ़िया रहा।",
          "दोस्तों को भी बताने लायक सर्विस है।"
        ],
        m: [
          "बजट के हिसाब से सही प्रॉपर्टी ही दिखाई।",
          "हर फ्लैट के अच्छे और कमजोर पहलू सच बताए।",
          "ब्रोकरेज की शर्तें शुरुआत में ही साफ थीं।",
          "हमारे समय के हिसाब से साइट विजिट कराई।",
          "रजिस्ट्रेशन और एग्रीमेंट आसानी से हो गए।",
          "कॉल और व्हाट्सएप पर तुरंत जवाब मिलता है।",
          "दोनों पक्षों के बीच अच्छा तालमेल बैठाया।",
          "पानी, पार्किंग और एरिया की सही जानकारी दी।",
          "निर्णय लेने के लिए कभी दबाव नहीं डाला।",
          "चाबी मिलने के बाद भी अच्छी मदद की।"
        ],
        c: [
          "ईमानदारी के लिए 5 स्टार!",
          "आसान डील के लिए धन्यवाद।",
          "जरूर सलाह दूंगा।"
        ]
      }
    },

    classes: {
      en: {
        o: [
          "Excellent coaching with personal focus.",
          "Great learning environment for students.",
          "Supportive and dedicated teaching staff.",
          "Very happy with the academic progress.",
          "Strong focus on basic concepts here.",
          "Well-disciplined and friendly classes.",
          "Best coaching institute in the area.",
          "Practical teaching that boosts confidence.",
          "Timely syllabus and neat study notes.",
          "Worth every rupee for solid guidance."
        ],
        m: [
          "Small batches allow proper individual attention.",
          "Teachers happily solve doubts even after class.",
          "Weekly tests help track steady improvement.",
          "Parents receive regular attendance updates.",
          "Real-life examples make tough topics simple.",
          "Classroom stays quiet and distraction-free.",
          "Revision sessions before exams are very useful.",
          "Balanced pace helps every learner keep up.",
          "Test feedback clearly highlights mistakes.",
          "Fair fee structure matching quality teaching."
        ],
        c: [
          "Highly recommended to parents.",
          "Five stars for the faculty.",
          "Really helped improve scores."
        ]
      },
      mr: {
        o: [
          "प्रत्येक विद्यार्थ्याकडे वैयक्तिक लक्ष देणारा क्लास.",
          "अभ्यासासाठी खूप छान आणि सकारात्मक वातावरण आहे.",
          "शिक्षक खूप सपोर्टिव्ह आणि मेहनती आहेत.",
          "मुलाच्या प्रगतीवर आम्ही खूप समाधानी आहोत.",
          "पाठांतरापेक्षा मूळ संकल्पना समजून घेण्यावर भर आहे.",
          "शिस्तबद्ध आणि प्रेमळ मार्गदर्शन मिळते.",
          "या भागातील सर्वोत्तम कोचिंग क्लासेस आहेत.",
          "शिकवण्याच्या पद्धतीमुळे आत्मविश्वास वाढतो.",
          "अभ्यासक्रम वेळेत पूर्ण आणि चांगल्या नोट्स मिळतात.",
          "फीच्या तुलनेत मार्गदर्शन खूप दर्जेदार आहे."
        ],
        m: [
          "छोट्या बॅचेसमुळे प्रत्येकाला नीट लक्ष मिळते.",
          "क्लास सुटल्यावरही शंकांचे निरसन केले जाते.",
          "आठवड्याच्या टेस्टमुळे प्रगती सहज कळते.",
          "पालकांना नियमितपणे अपडेट्स दिले जातात.",
          "उदाहरणांमुळे कठीण विषय सोपे वाटतात.",
          "क्लासरूम शांत आणि अभ्यासू वातावरण असलेली आहे.",
          "परीक्षेपूर्वीची रिव्हिजन सेशन्स खूप उपयोगी ठरतात.",
          "शिकवण्याचा वेग सर्व विद्यार्थ्यांना समजेल असा आहे.",
          "टेस्टमधील चुका प्रत्येकास नीट समजावून सांगतात.",
          "गुणांमध्ये आणि अभ्यासाच्या गोडीत छान वाढ झाली."
        ],
        c: [
          "पालकांना नक्कीच शिफारस करतो.",
          "शिक्षकांसाठी ५ स्टार.",
          "चांगल्या निकालासाठी उत्तम क्लास."
        ]
      },
      hi: {
        o: [
          "हर बच्चे पर व्यक्तिगत ध्यान देने वाली कोचिंग।",
          "पढ़ाई के लिए बहुत अच्छा माहौल है।",
          "शिक्षक बहुत सहयोगी और मेहनती हैं।",
          "बच्चे की पढ़ाई में तरक्की से खुश हूं।",
          "रटने के बजाय कॉन्सेप्ट समझाने पर जोर है।",
          "अनुशासन और दोस्ताना माहौल दोनों हैं।",
          "इस इलाके के सबसे अच्छे कोचिंग क्लास हैं।",
          "आसान पढ़ाई से आत्मविश्वास बढ़ता है।",
          "समय पर सिलेबस और अच्छे नोट्स मिलते हैं।",
          "फीस के हिसाब से बहुत बढ़िया मार्गदर्शन है।"
        ],
        m: [
          "छोटे बैच होने से सब पर सही ध्यान रहता है।",
          "क्लास के बाद भी डाउट आराम से पूछ सकते हैं।",
          "हफ्ते के टेस्ट से तैयारी का स्तर पता चलता है।",
          "माता पिता को नियमित अपडेट्स दिए जाते हैं।",
          "उदाहरणों से कठिन विषय आसान लगते हैं।",
          "क्लासरूम शांत और पढ़ाई के लायक है।",
          "एग्जाम से पहले रिवीजन बहुत काम आता है।",
          "पढ़ाने की रफ्तार हर छात्र के लिए सही है।",
          "पेपर में हुई गलतियां साफ बताई जाती हैं।",
          "रिजल्ट और रुचि दोनों में अच्छा सुधार हुआ।"
        ],
        c: [
          "पैरेंट्स को जरूर सलाह दूंगा।",
          "टीचर्स के लिए 5 स्टार।",
          "अच्छे रिजल्ट के लिए बढ़िया है।"
        ]
      }
    },

    default: {
      en: {
        o: [
          "Wonderful experience here today.",
          "Very happy with the service quality.",
          "Clean setup and polite team.",
          "Smooth and hassle-free visit.",
          "Great value for money overall.",
          "Friendly and trustworthy staff.",
          "Prompt help and neat work.",
          "Pleasant atmosphere every time.",
          "Simple, honest, and reliable service.",
          "Glad I visited this place."
        ],
        m: [
          "Everything was handled calmly and on time.",
          "Pricing is transparent with no hidden fees.",
          "Staff listens patiently and answers clearly.",
          "Quality matches expectations every single visit.",
          "Digital payment and billing were very easy.",
          "Attention to small details really stood out.",
          "Friends recommended it and they were right.",
          "Customer comfort is clearly respected here.",
          "Easy to reach and well organized.",
          "Communication was polite from start to finish."
        ],
        c: [
          "Will visit again!",
          "Five stars easily.",
          "Recommended to family and friends."
        ]
      },
      mr: {
        o: [
          "इथला अनुभव खूपच छान आला.",
          "सेवेच्या दर्जावर पूर्ण समाधानी आहोत.",
          "स्वच्छ जागा आणि नम्र टीम आहे.",
          "अजिबात त्रास न होता काम पूर्ण झाले.",
          "योग्य किमतीत चांगला दर्जा मिळाला.",
          "स्टाफ खूप प्रेमळ आणि विश्वासार्ह आहे.",
          "वेळेवर मदत आणि नीटनेटके काम झाले.",
          "प्रत्येक भेटीत प्रसन्न वातावरण असते.",
          "साधी, प्रामाणिक आणि भरवशाची सेवा आहे.",
          "इथे भेट देऊन खूप आनंद झाला."
        ],
        m: [
          "सर्व काम शांतपणे आणि वेळेत पूर्ण झाले.",
          "दरांमध्ये पारदर्शकता आहे, एक्स्ट्रा चार्जेस नाहीत.",
          "स्टाफ आपले म्हणणे शांतपणे ऐकून मदत करतो.",
          "प्रत्येक वेळी दर्जा तितकाच उत्तम राहतो.",
          "ऑनलाईन पेमेंट आणि बिलिंग खूप सोपे आहे.",
          "लहानसहान गोष्टींवरही छान लक्ष दिले जाते.",
          "मित्राच्या सल्ल्यानुसार आलो आणि अनुभव भारी आला.",
          "ग्राहकांच्या सोयीला नेहमी प्राधान्य दिले जाते.",
          "पत्ता शोधायला सोपा आणि जागा व्यवस्थित आहे.",
          "सुरुवातीपासून शेवटपर्यंत आदराची वागणूक मिळाली."
        ],
        c: [
          "पुन्हा नक्कीच येऊ!",
          "नक्कीच ५ स्टार.",
          "इतरांनाही नक्की सुचवू."
        ]
      },
      hi: {
        o: [
          "यहां का अनुभव बहुत अच्छा रहा।",
          "सर्विस की क्वालिटी से बहुत खुश हूं।",
          "साफ जगह और विनम्र टीम है।",
          "बिना किसी परेशानी के काम पूरा हुआ।",
          "सही कीमत में अच्छा काम मिल गया।",
          "स्टाफ बहुत मिलनसार और भरोसेमंद है।",
          "समय पर मदद और साफ काम हुआ।",
          "हर बार अच्छा माहौल मिलता है।",
          "सीधी, ईमानदार और भरोसेमंद सेवा है।",
          "यहां आकर बहुत अच्छा लगा।"
        ],
        m: [
          "सारा काम शांति से और समय पर हो गया।",
          "कीमतें साफ हैं, कोई छुपे चार्ज नहीं हैं।",
          "स्टाफ ध्यान से सुनकर सही मदद करता है।",
          "हर बार वैसी ही अच्छी क्वालिटी मिलती है।",
          "ऑनलाइन पेमेंट और बिलिंग बहुत आसान है।",
          "छोटी बातों पर भी अच्छा ध्यान दिया जाता है।",
          "दोस्त के कहने पर आया था, अनुभव सही रहा।",
          "ग्राहक की सुविधा का पूरा ख्याल रखा जाता है।",
          "जगह ढूंढना आसान है और व्यवस्था अच्छी है।",
          "शुरू से अंत तक सम्मानजनक व्यवहार मिला।"
        ],
        c: [
          "दोबारा जरूर आऊंगा!",
          "पूरे 5 स्टार।",
          "दोस्तों को भी बताऊंगा।"
        ]
      }
    }
  };

  // Extra natural, category-safe phrases (zero em-dashes) to reach 10,125 combinations per category
  const EXTRA_OPENERS = {
    en: [
      "Had a really good experience here.",
      "Glad I chose this place today.",
      "Really satisfied with the visit.",
      "Very smooth experience overall.",
      "Honestly impressed with how things went."
    ],
    mr: [
      "इथला अनुभव मला खूप आवडला.",
      "आज इथे येऊन खूप बरे वाटले.",
      "एकंदरीत सेवेवर मी खूप खूश आहे.",
      "संपूर्ण अनुभव अगदी सुरळीत होता.",
      "खरंच खूप चांगली सेवा अनुभवायला मिळाली."
    ],
    hi: [
      "यहां का अनुभव मुझे बहुत पसंद आया।",
      "आज यहां आकर वाकई अच्छा लगा।",
      "कुल मिलाकर सर्विस से काफी संतुष्ट हूं।",
      "पूरा अनुभव बहुत आसान और अच्छा रहा।",
      "सच में बहुत अच्छी सेवा देखने को मिली।"
    ]
  };

  const EXTRA_MIDDLES = {
    en: [
      "The staff listens patiently and handles everything politely.",
      "Pricing feels fair and clear right from the start.",
      "Everything stays neat, clean, and well organized.",
      "They respect your time and respond without delay.",
      "Feels like a genuinely trustworthy local place."
    ],
    mr: [
      "इथला स्टाफ शांतपणे ऐकून घेतो आणि आदराने वागतो.",
      "सुरुवातीपासूनच दर योग्य आणि स्पष्ट वाटतात.",
      "सर्व जागा स्वच्छ आणि अगदी नीटनेटकी ठेवली जाते.",
      "ग्राहकाच्या वेळेचा आदर करतात आणि लगेच प्रतिसाद देतात.",
      "हे खरोखरच विश्वासार्ह लोकल ठिकाण वाटले."
    ],
    hi: [
      "स्टाफ ध्यान से सुनता है और अच्छे से बात करता है।",
      "शुरुआत से ही दाम सही और साफ लगते हैं।",
      "सारी जगह साफ सुथरी और अच्छे से व्यवस्थित रहती है।",
      "ग्राहक के समय की कद्र करते हैं और तुरंत जवाब देते हैं।",
      "यह वाकई भरोसेमंद लोकल जगह लगी।"
    ]
  };

  const EXTRA_CLOSERS = {
    en: [
      "Glad to share my feedback here.",
      "Would happily come back again.",
      "Definitely worth checking out.",
      "Solid five stars from my side.",
      "Keep up the great work.",
      "Recommended to friends and family.",
      "Happy to be a regular here.",
      "Really appreciate the honest service.",
      "One of the better places around.",
      "Totally satisfied with the experience.",
      "Thanks to the whole team.",
      "Always a pleasant experience."
    ],
    mr: [
      "माझा अनुभव इथे शेअर करताना आनंद झाला.",
      "पुन्हा नक्कीच इथे यायला आवडेल.",
      "एकदा नक्की भेट देऊन पहा.",
      "माझ्याकडून नक्कीच ५ स्टार.",
      "असेच चांगले काम सुरू ठेवा.",
      "मित्रांना आणि कुटुंबाला नक्की सुचवेन.",
      "पुन्हा नक्कीच सेवा घेईन.",
      "प्रामाणिक सेवेबद्दल मनापासून धन्यवाद.",
      "या भागातील चांगल्या ठिकाणांपैकी एक आहे.",
      "एकूण अनुभवावर पूर्णपणे खूश आहे.",
      "संपूर्ण टीमचे मनापासून आभार.",
      "इथे आल्यावर नेहमी छान वाटते."
    ],
    hi: [
      "अपना अनुभव यहां साझा करके अच्छा लगा।",
      "दोबारा यहां आना जरूर पसंद करूंगा।",
      "एक बार जरूर ट्राई करके देखें।",
      "मेरी तरफ से पूरे 5 स्टार।",
      "ऐसे ही अच्छा काम जारी रखें।",
      "दोस्तों और परिवार को जरूर बताऊंगा।",
      "आगे भी यहीं आना चाहूंगा।",
      "ईमानदार सर्विस के लिए धन्यवाद।",
      "इस इलाके की अच्छी जगहों में से एक है।",
      "कुल मिलाकर अनुभव से बहुत खुश हूं।",
      "पूरी टीम का दिल से शुक्रिया।",
      "यहां आकर हमेशा अच्छा लगता है।"
    ]
  };

  function randomItem(arr) {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  window.REVIEW_POOLS = RAW_POOLS;

  window.getReviewCounts = function (cat) {
    const data = RAW_POOLS[cat] || RAW_POOLS.default;
    const countLang = (lang) => {
      const o = (data[lang]?.o?.length || 0) + EXTRA_OPENERS[lang].length;
      const m = (data[lang]?.m?.length || 0) + EXTRA_MIDDLES[lang].length;
      const c = (data[lang]?.c?.length || 0) + EXTRA_CLOSERS[lang].length;
      return o * m * c;
    };
    const en = countLang("en");
    const mr = countLang("mr");
    const hi = countLang("hi");
    return { en, mr, hi, total: en + mr + hi };
  };

  window.generateOnTheFlyReview = function (cat, lang, recentList) {
    const data = RAW_POOLS[cat] || RAW_POOLS.default;
    const safeLang = data[lang] ? lang : "en";
    const openers = [...data[safeLang].o, ...EXTRA_OPENERS[safeLang]];
    const middles = [...data[safeLang].m, ...EXTRA_MIDDLES[safeLang]];
    const closers = [...data[safeLang].c, ...EXTRA_CLOSERS[safeLang]];
    const recentSet = new Set(recentList || []);

    let candidate = "";
    for (let attempt = 0; attempt < 30; attempt++) {
      const o = randomItem(openers);
      const m = randomItem(middles);
      const c = randomItem(closers);
      const style = Math.floor(Math.random() * 4);

      if (style === 0) candidate = `${o} ${m}`;
      else if (style === 1) candidate = `${m} ${c}`;
      else candidate = `${o} ${m} ${c}`;

      if (!recentSet.has(candidate)) break;
    }
    return candidate.trim();
  };
})();
