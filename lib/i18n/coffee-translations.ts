import type { Locale } from "./translations";

export interface CoffeeTranslations {
  companySelector: {
    prompt: string;
    yetafName: string;
    yetafDesc: string;
    coffeeName: string;
    coffeeDesc: string;
  };
  form: {
    badge: string;
    title: string;
    subtitle: string;
    q1Title: string;
    q1Options: {
      loved_it: string;
      good: string;
      okay: string;
      needs_improvement: string;
    };
    q2Title: string;
    q2Options: {
      quick_takeaway: string;
      work_study: string;
      meeting: string;
      meal_snack: string;
    };
    q3Title: string;
    q3Hint: string;
    q3Options: {
      espresso_specialty: string;
      jebena_tea: string;
      iced_smoothies: string;
      pastries_food: string;
    };
    q4Title: string;
    q4Hint: string;
    q4Aspects: {
      tasteQuality: string;
      serviceSpeed: string;
      staffFriendliness: string;
      seatingCleanliness: string;
      wifiAmbiance: string;
    };
    q5Title: string;
    q5LowLabel: string;
    q5HighLabel: string;
    q6Title: string;
    q6Options: {
      walked_by: string;
      social_media: string;
      google_maps: string;
      word_of_mouth: string;
    };
    q7Title: string;
    q7Placeholder: string;
    optionalTitle: string;
    customerNameLabel: string;
    customerNamePlaceholder: string;
    contactInfoLabel: string;
    contactInfoPlaceholder: string;
    submit: string;
    submitting: string;
    footerNote: string;
    successTitle: string;
    successSubtitle: string;
    successButton: string;
    toastSuccessTitle: string;
    toastSuccessDesc: string;
    toastErrorTitle: string;
    validation: {
      q1Required: string;
      q2Required: string;
      q3Min: string;
      q4Required: string;
      q5Required: string;
      q6Required: string;
    };
  };
  admin: {
    companySwitchLabel: string;
    dashboardTitle: string;
    dashboardSubtitle: string;
    npsScore: string;
    promoters: string;
    passives: string;
    detractors: string;
    avgNps: string;
    avgQuality5: string;
    positiveExperience: string;
    lovedAndGood: string;
    topVisitPurpose: string;
    experienceBreakdown: string;
    visitPurposeBreakdown: string;
    discoveryBreakdown: string;
    orderedItemsTitle: string;
    orderedItemsSubtitle: string;
    qualityRatingsTitle: string;
    qualityRatingsSubtitle: string;
    npsDistributionTitle: string;
    npsDistributionSubtitle: string;
    recentTitle: string;
    recentSubtitle: string;
    improvementsTitle: string;
    improvementsSubtitle: string;
    noImprovements: string;
    filterExperience: string;
    allExperiences: string;
    filterPurpose: string;
    allPurposes: string;
    filterOrderedItem: string;
    allItems: string;
    filterDiscovery: string;
    allSources: string;
    guestFallback: string;
    branchLabel: string;
    dembelBranch: string;
    npsColumn: string;
    purposeColumn: string;
    itemsColumn: string;
    experienceColumn: string;
    discoveryColumn: string;
    improvementColumn: string;
  };
}

export const COFFEE_TRANSLATIONS: Record<Locale, CoffeeTranslations> = {
  en: {
    companySelector: {
      prompt: "Select Company / Branch Feedback Form",
      yetafName: "Yetaf Holding",
      yetafDesc: "Fuel Delivery & Lubricant Supply",
      coffeeName: "Nelliy's Coffee",
      coffeeDesc: "Dembel Branch Customer Feedback",
    },
    form: {
      badge: "Dembel Branch",
      title: "Nelliy's Coffee — Customer Feedback",
      subtitle:
        "Tell us about your visit to our Dembel branch today. Takes less than 2 minutes!",
      q1Title: "Q1. How was your overall experience at our Dembel branch today? *",
      q1Options: {
        loved_it: "😍 Loved it!",
        good: "🙂 Good",
        okay: "😐 Okay",
        needs_improvement: "😞 Needs improvement",
      },
      q2Title: "Q2. What brought you into the Dembel branch today? *",
      q2Options: {
        quick_takeaway: "Quick takeaway / Coffee on the go",
        work_study: "Work / Study session",
        meeting: "Meeting with friends or colleagues",
        meal_snack: "Breakfast / Lunch / Snack break",
      },
      q3Title: "Q3. What did you order today? *",
      q3Hint: "Check all that apply",
      q3Options: {
        espresso_specialty:
          "Espresso / Specialty Coffee (Macchiato, Latte, Cappuccino, etc.)",
        jebena_tea: "Traditional Jebena Buna / Tea",
        iced_smoothies: "Iced Drinks / Smoothies / Juices",
        pastries_food: "Pastries / Cakes / Food",
      },
      q4Title: "Q4. Please rate the Dembel branch on the following: *",
      q4Hint: "1 = Poor | 5 = Excellent",
      q4Aspects: {
        tasteQuality: "Coffee & food taste / quality",
        serviceSpeed: "Speed of service (wait time)",
        staffFriendliness: "Staff friendliness & attentiveness",
        seatingCleanliness: "Seating comfort & cleanliness",
        wifiAmbiance: "Wi-Fi & ambiance (for working / relaxing)",
      },
      q5Title:
        "Q5. How likely are you to recommend Nelliy's Coffee (Dembel) to a friend or coworker? *",
      q5LowLabel: "0 = Not at all likely",
      q5HighLabel: "10 = Extremely likely",
      q6Title: "Q6. How did you first hear about our Dembel location? *",
      q6Options: {
        walked_by: "Walked by / Dembel foot traffic",
        social_media: "TikTok / Instagram / Facebook",
        google_maps: "Google Maps",
        word_of_mouth: "Word of mouth / Friend",
      },
      q7Title:
        "Q7. What is one thing our Dembel team can improve for your next visit? (Optional)",
      q7Placeholder: "Share any thoughts or suggestions...",
      optionalTitle: "Your Details (Optional)",
      customerNameLabel: "Your Name (Optional)",
      customerNamePlaceholder: "Enter your name",
      contactInfoLabel: "Phone or Email (Optional)",
      contactInfoPlaceholder: "Optional contact if you'd like a reply",
      submit: "Submit Feedback",
      submitting: "Submitting...",
      footerNote: "Thank you for visiting Nelliy's Coffee — Dembel Branch!",
      successTitle: "Thank You for Visiting!",
      successSubtitle:
        "Your feedback for Nelliy's Coffee (Dembel Branch) has been received.",
      successButton: "Submit Another Response",
      toastSuccessTitle: "Feedback submitted!",
      toastSuccessDesc: "Thank you for sharing your experience at Nelliy's Coffee.",
      toastErrorTitle: "Could not submit feedback",
      validation: {
        q1Required: "Please select your overall experience",
        q2Required: "Please select what brought you in today",
        q3Min: "Please select at least one item ordered",
        q4Required: "Please rate from 1 to 5",
        q5Required: "Please select a score from 0 to 10",
        q6Required: "Please select how you heard about us",
      },
    },
    admin: {
      companySwitchLabel: "Company",
      dashboardTitle: "Nelliy's Coffee — Dembel Branch Analytics",
      dashboardSubtitle:
        "Monitor café experience, NPS loyalty, menu popularity, and branch ratings.",
      npsScore: "Net Promoter Score (NPS)",
      promoters: "Promoters (9–10)",
      passives: "Passives (7–8)",
      detractors: "Detractors (0–6)",
      avgNps: "Average NPS Rating",
      avgQuality5: "5-Aspect Quality Mean",
      positiveExperience: "Positive Experience",
      lovedAndGood: "Loved it + Good",
      topVisitPurpose: "Top Visit Purpose",
      experienceBreakdown: "Overall Experience (Q1)",
      visitPurposeBreakdown: "Visit Purpose (Q2)",
      discoveryBreakdown: "Discovery Channel (Q6)",
      orderedItemsTitle: "Items Ordered (Q3)",
      orderedItemsSubtitle: "Multi-select share across all café guests",
      qualityRatingsTitle: "Branch Quality Leaderboard (Q4)",
      qualityRatingsSubtitle: "5 service & café aspects ranked by average score",
      npsDistributionTitle: "NPS Distribution (0–10)",
      npsDistributionSubtitle: "Likelihood to recommend Nelliy's Coffee Dembel",
      recentTitle: "Recent Café Responses",
      recentSubtitle: "Click any guest response to inspect full Q1–Q7 details",
      improvementsTitle: "Improvement Suggestions (Q7)",
      improvementsSubtitle: "Customer comments for the Dembel team",
      noImprovements: "No improvement comments submitted yet.",
      filterExperience: "Experience (Q1)",
      allExperiences: "All Experiences",
      filterPurpose: "Visit Purpose (Q2)",
      allPurposes: "All Visit Purposes",
      filterOrderedItem: "Ordered Item (Q3)",
      allItems: "All Items",
      filterDiscovery: "Discovery (Q6)",
      allSources: "All Sources",
      guestFallback: "Café Guest",
      branchLabel: "Branch",
      dembelBranch: "Dembel Branch",
      npsColumn: "NPS",
      purposeColumn: "Purpose",
      itemsColumn: "Ordered",
      experienceColumn: "Experience",
      discoveryColumn: "Discovery",
      improvementColumn: "Improvement Suggestion",
    },
  },
  am: {
    companySelector: {
      prompt: "የድርጅት / የቅርንጫፍ አስተያየት መጠይቅ ይምረጡ",
      yetafName: "የታፍ ሆልዲንግ",
      yetafDesc: "የነዳጅ እና የቅባት አቅርቦት",
      coffeeName: "ኔሊስ ኮፊ (Nelliy's Coffee)",
      coffeeDesc: "የደምበል ቅርንጫፍ የደንበኛ አስተያየት",
    },
    form: {
      badge: "ደምበል ቅርንጫፍ",
      title: "ኔሊስ ኮፊ — የደንበኛ አስተያየት",
      subtitle: "ዛሬ በደምበል ቅርንጫፋችን ስለነበረዎት ቆይታ ያጋሩን። ከ2 ደቂቃ በታች ይወስዳል!",
      q1Title: "ጥ1. ዛሬ በደምበል ቅርንጫፋችን የነበረዎት አጠቃላይ ተሞክሮ እንዴት ነበር? *",
      q1Options: {
        loved_it: "😍 በጣም ወድጄዋለሁ!",
        good: "🙂 ጥሩ ነበር",
        okay: "😐 መካከለኛ",
        needs_improvement: "😞 መሻሻል አለበት",
      },
      q2Title: "ጥ2. ዛሬ ወደ ደምበል ቅርንጫፍ የመጡበት ምክንያት ምንድን ነው? *",
      q2Options: {
        quick_takeaway: "ፈጣን ቡና ይዞ ለመሄድ (Takeaway)",
        work_study: "ለስራ / ለጥናት",
        meeting: "ከጓደኞች ወይም ከስራ ባልደረቦች ጋር ለመገናኘት",
        meal_snack: "ቁርስ / ምሳ / መክሰስ ለመመገብ",
      },
      q3Title: "ጥ3. ዛሬ ምን አዘዙ? *",
      q3Hint: "የሚመለከቱትን ሁሉ ይምረጡ",
      q3Options: {
        espresso_specialty: "ኤስፕሬሶ / ልዩ ቡና (ማኪያቶ፣ ላቴ፣ ካፑቺኖ ወዘተ)",
        jebena_tea: "ባህላዊ የጀበና ቡና / ሻይ",
        iced_smoothies: "ቀዝቃዛ መጠጦች / ስሙዚ / ጁስ",
        pastries_food: "ኬኮች / ፔስትሪ / ምግብ",
      },
      q4Title: "ጥ4. እባክዎን የደምበል ቅርንጫፍን በሚከተሉት ይገምግሙ: *",
      q4Hint: "1 = ዝቅተኛ | 5 = እጅግ በጣም ጥሩ",
      q4Aspects: {
        tasteQuality: "የቡና እና የምግብ ጣዕም / ጥራት",
        serviceSpeed: "የአገልግሎት ፍጥነት (የመጠበቂያ ጊዜ)",
        staffFriendliness: "የሰራተኞች ትህትና እና ትኩረት",
        seatingCleanliness: "የመቀመጫ ምቾት እና ንጽህና",
        wifiAmbiance: "ዋይ-ፋይ (Wi-Fi) እና የካፌው ድባብ",
      },
      q5Title: "ጥ5. ኔሊስ ኮፊን (ደምበል) ለጓደኛ ወይም ለባልደረባ የመምከር እድልዎ ምን ያህል ነው? *",
      q5LowLabel: "0 = በፍጹም አልመክርም",
      q5HighLabel: "10 = በእርግጥ እመክራለሁ",
      q6Title: "ጥ6. ስለ ደምበል ቅርንጫፋችን ለመጀመሪያ ጊዜ እንዴት ሰሙ? *",
      q6Options: {
        walked_by: "በመንገድ ሳልፍ አይቼ / ደምበል አካባቢ",
        social_media: "ቲክቶክ / ኢንስታግራም / ፌስቡክ",
        google_maps: "ጎግል ካርታ (Google Maps)",
        word_of_mouth: "ከሰው ሰምቼ / በጓደኛ",
      },
      q7Title: "ጥ7. በቀጣይ ጉብኝትዎ የደምበል ቡድናችን እንዲያሻሽል የሚፈልጉት አንድ ነገር ምንድን ነው? (አማራጭ)",
      q7Placeholder: "ሀሳብዎን ወይም ምክርዎን ያጋሩ...",
      optionalTitle: "የእርስዎ መረጃ (አማራጭ)",
      customerNameLabel: "ስምዎ (አማራጭ)",
      customerNamePlaceholder: "ስምዎን ያስገቡ",
      contactInfoLabel: "ስልክ ወይም ኢሜይል (አማራጭ)",
      contactInfoPlaceholder: "ምላሽ ከፈለጉ መገናኛ ያስገቡ",
      submit: "አስተያየት ላክ",
      submitting: "በመላክ ላይ...",
      footerNote: "ኔሊስ ኮፊ — ደምበል ቅርንጫፍን ስለጎበኙ እናመሰግናለን!",
      successTitle: "ስለ ጉብኝትዎ እናመሰግናለን!",
      successSubtitle: "ለኔሊስ ኮፊ (ደምበል ቅርንጫፍ) የሰጡት አስተያየት ደርሶናል።",
      successButton: "ሌላ አስተያየት ላክ",
      toastSuccessTitle: "አስተያየትዎ ተልኳል!",
      toastSuccessDesc: "በኔሊስ ኮፊ የነበረዎትን ተሞክሮ ስላጋሩን እናመሰግናለን።",
      toastErrorTitle: "አስተያየቱን መላክ አልተቻለም",
      validation: {
        q1Required: "እባክዎን አጠቃላይ ተሞክሮዎን ይምረጡ",
        q2Required: "እባክዎን የመጡበትን ምክንያት ይምረጡ",
        q3Min: "እባክዎን ቢያንስ አንድ ያዘዙትን ይምረጡ",
        q4Required: "እባክዎን ከ1 እስከ 5 ደረጃ ይስጡ",
        q5Required: "እባክዎን ከ0 እስከ 10 ነጥብ ይምረጡ",
        q6Required: "እባክዎን ስለ እኛ እንዴት እንደሰሙ ይምረጡ",
      },
    },
    admin: {
      companySwitchLabel: "ድርጅት",
      dashboardTitle: "ኔሊስ ኮፊ — የደምበል ቅርንጫፍ ትንተና",
      dashboardSubtitle: "የደንበኞችን ተሞክሮ፣ NPS፣ ተወዳጅ ምርቶችን እና የቅርንጫፍ ደረጃዎችን ይከታተሉ።",
      npsScore: "የደንበኛ ታማኝነት ነጥብ (NPS)",
      promoters: "ደጋፊዎች (9–10)",
      passives: "ገለልተኞች (7–8)",
      detractors: "ቅሬታ ያላቸው (0–6)",
      avgNps: "አማካይ NPS ነጥብ",
      avgQuality5: "የ5 መለኪያዎች አማካይ",
      positiveExperience: "አዎንታዊ ተሞክሮ",
      lovedAndGood: "በጣም ጥሩ + ጥሩ",
      topVisitPurpose: "ዋናው የጉብኝት ምክንያት",
      experienceBreakdown: "አጠቃላይ ተሞክሮ (ጥ1)",
      visitPurposeBreakdown: "የጉብኝት ምክንያት (ጥ2)",
      discoveryBreakdown: "እንዴት ሰሙ (ጥ6)",
      orderedItemsTitle: "የታዘዙ ምርቶች (ጥ3)",
      orderedItemsSubtitle: "በሁሉም እንግዶች የተመረጡ ምርቶች",
      qualityRatingsTitle: "የቅርንጫፍ ጥራት ደረጃ (ጥ4)",
      qualityRatingsSubtitle: "5 የአገልግሎት መለኪያዎች ከከፍተኛ ወደ ዝቅተኛ",
      npsDistributionTitle: "የNPS ስርጭት (0–10)",
      npsDistributionSubtitle: "ኔሊስ ኮፊን የመምከር እድል",
      recentTitle: "የቅርብ ጊዜ የካፌ ምላሾች",
      recentSubtitle: "ሙሉ የጥ1–ጥ7 ዝርዝር ለማየት ይጫኑ",
      improvementsTitle: "የማሻሻያ ሀሳቦች (ጥ7)",
      improvementsSubtitle: "ለደምበል ቡድን የተሰጡ አስተያየቶች",
      noImprovements: "እስካሁን የማሻሻያ አስተያየት አልተላከም።",
      filterExperience: "ተሞክሮ (ጥ1)",
      allExperiences: "ሁሉም ተሞክሮዎች",
      filterPurpose: "የጉብኝት ምክንያት (ጥ2)",
      allPurposes: "ሁሉም ምክንያቶች",
      filterOrderedItem: "የታዘዘ ምርት (ጥ3)",
      allItems: "ሁሉም ምርቶች",
      filterDiscovery: "መገኛ ምንጭ (ጥ6)",
      allSources: "ሁሉም ምንጮች",
      guestFallback: "የካፌ እንግዳ",
      branchLabel: "ቅርንጫፍ",
      dembelBranch: "ደምበል ቅርንጫፍ",
      npsColumn: "NPS",
      purposeColumn: "ምክንያት",
      itemsColumn: "የታዘዙ",
      experienceColumn: "ተሞክሮ",
      discoveryColumn: "ምንጭ",
      improvementColumn: "የማሻሻያ ሀሳብ",
    },
  },
  om: {
    companySelector: {
      prompt: "Unka Yaada Dhaabbataa / Damee Filadhaa",
      yetafName: "Yetaf Holding",
      yetafDesc: "Dhiyeessii Boba'aa fi Dibataa",
      coffeeName: "Nelliy's Coffee",
      coffeeDesc: "Yaada Maamiltootaa Damee Dembel",
    },
    form: {
      badge: "Damee Dembel",
      title: "Nelliy's Coffee — Yaada Maamilaa",
      subtitle:
        "Waa'ee daawwannaa keessanii har'a damee Dembel keessatti nuuf qoodaa. Daqiiqaa 2 gadi qofa fudhata!",
      q1Title: "G1. Muuxannoon keessan waliigalaa har'a damee Dembel keessatti akkam ture? *",
      q1Options: {
        loved_it: "😍 Baay'ee jaaladhe!",
        good: "🙂 Gaarii ture",
        okay: "😐 Giddugaleessa",
        needs_improvement: "😞 Fooyya'uu qaba",
      },
      q2Title: "G2. Har'a maaltu gara damee Dembel isin fide? *",
      q2Options: {
        quick_takeaway: "Buna ariifachiisaa fudhatanii deemuu (Takeaway)",
        work_study: "Hojii / Qo'annoo",
        meeting: "Hiriyoota ykn hojjettoota waliin wal arguuf",
        meal_snack: "Ciree / Laaqana / Shaayii fi nyaata salphaa",
      },
      q3Title: "G3. Har'a maal ajajattan? *",
      q3Hint: "Kan hojjetu hunda filadhaa",
      q3Options: {
        espresso_specialty:
          "Espresso / Buna Addaa (Macchiato, Latte, Cappuccino, kkf)",
        jebena_tea: "Buna Jabanaa Aadaa / Shaayii",
        iced_smoothies: "Dhugaatii Qabbanaa'aa / Smoothie / Cuunfaa",
        pastries_food: "Keekii / Paastrii / Nyaata",
      },
      q4Title: "G4. Maaloo damee Dembel qabxiiwwan armaan gadiitiin madaalaa: *",
      q4Hint: "1 = Gadaanaa | 5 = Baay'ee Gaarii",
      q4Aspects: {
        tasteQuality: "Mi'aa fi qulqullina bunaa fi nyaataa",
        serviceSpeed: "Saffisa tajaajilaa (yeroo eeggannaa)",
        staffFriendliness: "Michummaa fi xiyyeeffannoo hojjettootaa",
        seatingCleanliness: "Mijataa teessumaa fi qulqullina",
        wifiAmbiance: "Wi-Fi fi haala mijataa (hojjechuuf / boqochuuf)",
      },
      q5Title:
        "G5. Nelliy's Coffee (Dembel) hiriyaa ykn hojjetaa waliif gorsuuf hammam qophaa'oo dha? *",
      q5LowLabel: "0 = Gonkumaa hin gorsu",
      q5HighLabel: "10 = Dhugumaan nan gorsa",
      q6Title: "G6. Waa'ee damee Dembel yeroo jalqabaaf akkamitti dhageessan? *",
      q6Options: {
        walked_by: "Karaan darbuun arge / Naannoo Dembel",
        social_media: "TikTok / Instagram / Facebook",
        google_maps: "Google Maps",
        word_of_mouth: "Namoota irraa / Hiriyyaa",
      },
      q7Title:
        "G7. Daawwannaa itti aanuuf gareen keenya Dembel waan tokko akka fooyyessu maaltu jira? (Dirqama miti)",
      q7Placeholder: "Yaada ykn gorsa keessan qoodaa...",
      optionalTitle: "Odeeffannoo Keessan (Dirqama miti)",
      customerNameLabel: "Maqaa Keessan (Dirqama miti)",
      customerNamePlaceholder: "Maqaa keessan galchaa",
      contactInfoLabel: "Bilbila ykn Imeelii (Dirqama miti)",
      contactInfoPlaceholder: "Yoo deebii barbaaddan galchaa",
      submit: "Yaada Ergi",
      submitting: "Ergaa jira...",
      footerNote: "Nelliy's Coffee — Damee Dembel daawwachuu keessaniif galatoomaa!",
      successTitle: "Daawwachuu Keessaniif Galatoomaa!",
      successSubtitle: "Yaadni keessan Nelliy's Coffee (Damee Dembel) nu qaqqabeera.",
      successButton: "Deebii Biraa Ergi",
      toastSuccessTitle: "Yaadni ergameera!",
      toastSuccessDesc: "Muuxannoo keessan Nelliy's Coffee qooduu keessaniif galatoomaa.",
      toastErrorTitle: "Yaada erguun hin danda'amne",
      validation: {
        q1Required: "Maaloo muuxannoo waliigalaa filadhaa",
        q2Required: "Maaloo sababa daawwannaa filadhaa",
        q3Min: "Maaloo yoo xiqqaate waan ajajattan tokko filadhaa",
        q4Required: "Maaloo 1 hanga 5tti madaalaa",
        q5Required: "Maaloo 0 hanga 10tti qabxii filadhaa",
        q6Required: "Maaloo akkamitti akka nu dhageessan filadhaa",
      },
    },
    admin: {
      companySwitchLabel: "Dhaabbata",
      dashboardTitle: "Nelliy's Coffee — Xiinxala Damee Dembel",
      dashboardSubtitle:
        "Muuxannoo maamiltootaa, NPS, filannoo meenuu fi sadarkaa damee hordofaa.",
      npsScore: "Qabxii NPS",
      promoters: "Deeggartoota (9–10)",
      passives: "Giddugaleessa (7–8)",
      detractors: "Komii Qaban (0–6)",
      avgNps: "Giddugaleessa NPS",
      avgQuality5: "Giddugaleessa Qulqullinaa 5",
      positiveExperience: "Muuxannoo Gaarii",
      lovedAndGood: "Jaaladhe + Gaarii",
      topVisitPurpose: "Sababa Daawwannaa Ijoo",
      experienceBreakdown: "Muuxannoo Waliigalaa (G1)",
      visitPurposeBreakdown: "Sababa Daawwannaa (G2)",
      discoveryBreakdown: "Madda Beekumsaa (G6)",
      orderedItemsTitle: "Waan Ajajaman (G3)",
      orderedItemsSubtitle: "Filannoo keessummoota kaaffee hunda biratti",
      qualityRatingsTitle: "Sadarkaa Qulqullina Damee (G4)",
      qualityRatingsSubtitle: "Safartuu tajaajilaa 5 olaanaa irraa gara gadaanaatti",
      npsDistributionTitle: "Raabsa NPS (0–10)",
      npsDistributionSubtitle: "Carraa Nelliy's Coffee Dembel gorsuu",
      recentTitle: "Deebiiwwan Kaaffee Dhihoo",
      recentSubtitle: "Guutuu G1–G7 ilaaluuf deebii kamiyyuu cuqaasi",
      improvementsTitle: "Yaada Fooyya'iinsaa (G7)",
      improvementsSubtitle: "Yaada maamiltootaa garee Dembeliif",
      noImprovements: "Ammatti yaadni fooyya'iinsaa hin ergamne.",
      filterExperience: "Muuxannoo (G1)",
      allExperiences: "Muuxannoo Hunda",
      filterPurpose: "Sababa Daawwannaa (G2)",
      allPurposes: "Sababa Hunda",
      filterOrderedItem: "Waan Ajajame (G3)",
      allItems: "Hunda",
      filterDiscovery: "Madda Beekumsaa (G6)",
      allSources: "Madda Hunda",
      guestFallback: "Keessummaa Kaaffee",
      branchLabel: "Damee",
      dembelBranch: "Damee Dembel",
      npsColumn: "NPS",
      purposeColumn: "Sababa",
      itemsColumn: "Ajajame",
      experienceColumn: "Muuxannoo",
      discoveryColumn: "Madda",
      improvementColumn: "Yaada Fooyya'iinsaa",
    },
  },
};
