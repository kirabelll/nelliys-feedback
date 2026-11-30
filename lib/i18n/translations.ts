import { COFFEE_TRANSLATIONS, CoffeeTranslations } from "./coffee-translations";

export type Locale = "en" | "am" | "om";

export const LOCALE_OPTIONS: Array<{
  code: Locale;
  name: string;
  nativeLabel: string;
  shortLabel: string;
}> = [
  { code: "en", name: "English", nativeLabel: "English", shortLabel: "EN" },
  { code: "am", name: "Amharic", nativeLabel: "አማርኛ", shortLabel: "አማ" },
  { code: "om", name: "Oromiffa", nativeLabel: "Afaan Oromoo", shortLabel: "OM" },
];

export interface TranslationDictionary {
  header: {
    brandLink: string;
    adminLink: string;
    languageLabel: string;
  };
  wizard: {
    title: string;
    subtitle: string;
    steps: {
      1: { title: string; description: string };
      2: { title: string; description: string };
      3: { title: string; description: string };
      4: { title: string; description: string };
    };
    step1: {
      heading: string;
      subheading: string;
      customerName: string;
      customerNamePlaceholder: string;
      companyName: string;
      companyNamePlaceholder: string;
      contactInfo: string;
      contactInfoPlaceholder: string;
      serviceDate: string;
      serviceType: string;
      serviceTypeOther: string;
      serviceTypeOtherPlaceholder: string;
      serviceTypes: {
        "fuel-delivery": string;
        "lubricant-supply": string;
        "technical-support": string;
        other: string;
      };
    };
    step2: {
      heading: string;
      subheading: string;
      rateHelp: string;
      rateAria: string;
    };
    step3: {
      heading: string;
      subheading: string;
      placeholders: {
        mostLiked: string;
        overallExperience: string;
        expectationsMet: string;
        improvementAreas: string;
        issuesExperienced: string;
        wouldRecommend: string;
      };
    };
    step4: {
      heading: string;
      subheading: string;
      placeholders: {
        additionalServices: string;
        futureExpectations: string;
        serviceQualityRecommendations: string;
      };
      followUpTitle: string;
      followUpLabel: string;
      followUpDescription: string;
      preferredContactLabel: string;
      preferredContactPlaceholder: string;
      preferredContactOtherLabel: string;
      preferredContactOtherPlaceholder: string;
      contactMethods: {
        email: string;
        phone: string;
        other: string;
      };
    };
    nav: {
      back: string;
      next: string;
      submit: string;
      submitting: string;
      stepCounter: string;
      footerNote: string;
    };
    success: {
      title: string;
      subtitle: string;
      description: string;
      resetting: string;
    };
    toast: {
      successTitle: string;
      successDescription: string;
      errorTitle: string;
      errorFallback: string;
    };
    validation: {
      serviceDateRequired: string;
      serviceTypeMin: string;
      ratingRequired: string;
    };
  };
  ratings: {
    overallSatisfaction: { label: string; short: string };
    easeOfOrdering: { label: string; short: string };
    orderProcessingAccuracy: { label: string; short: string };
    orderChannelKnowledge: { label: string; short: string };
    serviceTimeliness: { label: string; short: string };
    orderAccuracy: { label: string; short: string };
    productQuality: { label: string; short: string };
    quantityAccuracy: { label: string; short: string };
    staffProfessionalism: { label: string; short: string };
    responsiveness: { label: string; short: string };
    priceCompetitiveness: { label: string; short: string };
    stockAvailability: { label: string; short: string };
    technicalInstruction: { label: string; short: string };
  };
  openEnded: {
    mostLiked: string;
    overallExperience: string;
    expectationsMet: string;
    improvementAreas: string;
    issuesExperienced: string;
    wouldRecommend: string;
    additionalServices: string;
    futureExpectations: string;
    serviceQualityRecommendations: string;
  };
  admin: {
    brandSubtitle: string;
    dashboardsLabel: string;
    filtersLabel: string;
    reset: string;
    openForm: string;
    breadcrumbRoot: string;
    dashboardTitle: string;
    dashboardSubtitle: string;
    searchPlaceholder: string;
    downloadCsv: string;
    refresh: string;
    responseSingular: string;
    responsePlural: string;
    filteredFrom: string;
    totalWord: string;
    nav: {
      summary: { label: string; short: string };
      question: { label: string; short: string };
      individual: { label: string; short: string };
      responses: { label: string; short: string };
    };
    filters: {
      serviceType: string;
      allServiceTypes: string;
      overallSatisfaction: string;
      allRatings: string;
      stars: string;
      star: string;
      followUpRequested: string;
      all: string;
      yes: string;
      no: string;
      from: string;
      to: string;
    };
    summary: {
      qualityIndex: string;
      spotlightTitle: string;
      positiveBadge: string;
      topArea: string;
      focusArea: string;
      inspectQuestionCta: string;
      totalResponses: string;
      uniqueCompanies: string;
      submittedRecords: string;
      meanScore13: string;
      meanScoreDesc: string;
      positiveExp: string;
      respondentsSatisfied: string;
      followUpQueue: string;
      writtenNotesCount: string;
      distributionView: string;
      followUpTab: string;
      contactTab: string;
      followUpCardTitle: string;
      followUpCardSubtitle: string;
      contactCardTitle: string;
      contactCardSubtitle: string;
      serviceTypeTitle: string;
      serviceTypeSubtitle: string;
      leaderboardTitle: string;
      leaderboardSubtitle: string;
      recentResponsesTitle: string;
      recentResponsesSubtitle: string;
      highlightsTitle: string;
      highlightsSubtitle: string;
      perQuestionTitle: string;
      perQuestionSubtitle: string;
      openEndedTitle: string;
      openEndedSubtitle: string;
      inspect: string;
      noFilterMatch: string;
      feedTabs: {
        mostLiked: string;
        improvementAreas: string;
        issuesExperienced: string;
        serviceQualityRecommendations: string;
      };
      table: {
        customer: string;
        services: string;
        rating: string;
        followUp: string;
        date: string;
        requested: string;
        individual: string;
        page: string;
        of: string;
      };
    };
    questionView: {
      chooseQuestion: string;
      writtenResponseSingular: string;
      writtenResponsePlural: string;
      noWrittenResponses: string;
      openIndividual: string;
      view: string;
      notSpecified: string;
      followUpYes: string;
      followUpNo: string;
      starSingular: string;
      starPlural: string;
    };
    individualView: {
      selectRespondent: string;
      section1Badge: string;
      section2Badge: string;
      section2Title: string;
      section34Badge: string;
      section34Title: string;
      section5Badge: string;
      section5Title: string;
      anonymous: string;
      submitted: string;
      avgRating: string;
      company: string;
      contactInfo: string;
      serviceDate: string;
      servicesUsed: string;
      noResponse: string;
      followUpRequested: string;
      preferredContactMethod: string;
      otherContactDetails: string;
    };
    responsesList: {
      noMatches: string;
      noFeedback: string;
      clearFilters: string;
      individualView: string;
      servicesUsed: string;
      contact: string;
      all13Metrics: string;
      writtenResponses: string;
      preferredContact: string;
      otherContactMethod: string;
    };
  };
  coffee: CoffeeTranslations;
}

export const TRANSLATIONS: Record<Locale, TranslationDictionary> = {
  en: {
    coffee: COFFEE_TRANSLATIONS.en,
    header: {
      brandLink: "Service Feedback",
      adminLink: "Admin Dashboard",
      languageLabel: "Language",
    },
    wizard: {
      title: "Service Feedback Form",
      subtitle:
        "Help us improve our fuel delivery and lubricant supply services. This short survey takes about 3–5 minutes to complete.",
      steps: {
        1: { title: "Customer Info", description: "Basic details & service type" },
        2: { title: "Quality Ratings", description: "Rate service aspects (1-5)" },
        3: { title: "Your Feedback", description: "Open-ended questions" },
        4: { title: "Future & Follow-up", description: "Expectations & contact preferences" },
      },
      step1: {
        heading: "Customer Information",
        subheading: "Tell us about yourself and the service you received",
        customerName: "Customer Name",
        customerNamePlaceholder: "Enter your name",
        companyName: "Company Name (Optional)",
        companyNamePlaceholder: "Enter company name",
        contactInfo: "Contact Information (Optional)",
        contactInfoPlaceholder: "Email or phone number",
        serviceDate: "Date of Service *",
        serviceType: "Type of Service Used *",
        serviceTypeOther: "Other Service (if selected above)",
        serviceTypeOtherPlaceholder: "Please specify",
        serviceTypes: {
          "fuel-delivery": "Fuel Delivery",
          "lubricant-supply": "Lubricant Supply",
          "technical-support": "Technical Support",
          other: "Other",
        },
      },
      step2: {
        heading: "Quality Ratings",
        subheading: "Rate each aspect of our service from 1 (poor) to 5 (excellent)",
        rateHelp: "Rate from 1 (poor) to 5 (excellent)",
        rateAria: "Rate {rating} out of 5",
      },
      step3: {
        heading: "Your Feedback",
        subheading: "Share your detailed thoughts - every comment helps us improve",
        placeholders: {
          mostLiked: "What stood out to you? What did we do well?",
          overallExperience: "Tell us about your experience from start to finish...",
          expectationsMet:
            "Were your expectations met, exceeded, or not met? Please explain...",
          improvementAreas: "What could we do better? Any specific suggestions?",
          issuesExperienced: "Any problems, delays, or concerns you encountered...",
          wouldRecommend: "Your honest opinion helps others make informed decisions...",
        },
      },
      step4: {
        heading: "Future & Follow-up",
        subheading: "Help us serve you better and stay in touch",
        placeholders: {
          additionalServices:
            "Any new services, products, or features you'd like to see...",
          futureExpectations: "What would make your experience even better next time?",
          serviceQualityRecommendations:
            "Your ideas for improving our service quality...",
        },
        followUpTitle: "Follow-Up (Optional)",
        followUpLabel: "Would you like us to follow up regarding your feedback?",
        followUpDescription: "We'll reach out to discuss your feedback in more detail",
        preferredContactLabel: "Preferred contact method",
        preferredContactPlaceholder: "Select contact method",
        preferredContactOtherLabel: "Other contact method (if selected above)",
        preferredContactOtherPlaceholder: "Please specify",
        contactMethods: {
          email: "Email",
          phone: "Phone",
          other: "Other",
        },
      },
      nav: {
        back: "Back",
        next: "Next",
        submit: "Submit Feedback",
        submitting: "Submitting...",
        stepCounter: "Step {current} of {total}",
        footerNote:
          "Your feedback is confidential and will only be used to improve our services.",
      },
      success: {
        title: "Thank You!",
        subtitle: "Your feedback has been submitted successfully.",
        description:
          "We appreciate you taking the time to help us improve our services.",
        resetting: "Resetting in 5s...",
      },
      toast: {
        successTitle: "Service feedback submitted successfully!",
        successDescription: "Thank you for your valuable feedback.",
        errorTitle: "Failed to submit feedback",
        errorFallback: "Please try again later.",
      },
      validation: {
        serviceDateRequired: "Service date is required",
        serviceTypeMin: "Please select at least one service type",
        ratingRequired: "Please select a rating from 1 to 5",
      },
    },
    ratings: {
      overallSatisfaction: { label: "Overall satisfaction", short: "Overall Satisfaction" },
      easeOfOrdering: { label: "Ease of placing an order", short: "Ease of Ordering" },
      orderProcessingAccuracy: {
        label: "Processes orders accurately",
        short: "Order Processing",
      },
      orderChannelKnowledge: {
        label: "Order channel is well known",
        short: "Order Channel",
      },
      serviceTimeliness: {
        label: "Timeliness of service delivery",
        short: "Timeliness",
      },
      orderAccuracy: {
        label: "Accuracy of order fulfillment",
        short: "Fulfillment Accuracy",
      },
      productQuality: {
        label: "Quality of products received",
        short: "Product Quality",
      },
      quantityAccuracy: {
        label: "Delivered quantities match invoiced",
        short: "Quantity Accuracy",
      },
      staffProfessionalism: {
        label: "Professionalism & courtesy of staff",
        short: "Staff Professionalism",
      },
      responsiveness: {
        label: "Responsiveness to inquiries",
        short: "Responsiveness",
      },
      priceCompetitiveness: {
        label: "Price competitiveness",
        short: "Price Competitiveness",
      },
      stockAvailability: {
        label: "Stock availability",
        short: "Stock Availability",
      },
      technicalInstruction: {
        label: "Technical instruction provided",
        short: "Technical Instruction",
      },
    },
    openEnded: {
      mostLiked: "What did you like most about our service?",
      overallExperience: "How would you describe your overall experience?",
      expectationsMet: "Did our product/service meet your expectations?",
      improvementAreas: "What areas do you think need improvement?",
      issuesExperienced: "Have you experienced any issues? If yes, please describe.",
      wouldRecommend: "Would you recommend our services to others? Why or why not?",
      additionalServices:
        "What additional services or products would you like us to provide?",
      futureExpectations: "How can we better meet your expectations in the future?",
      serviceQualityRecommendations:
        "What do you recommend to increase service quality?",
    },
    admin: {
      brandSubtitle: "Feedback Analytics",
      dashboardsLabel: "Dashboards",
      filtersLabel: "Filters",
      reset: "Reset",
      openForm: "Open Feedback Form",
      breadcrumbRoot: "Dashboard",
      dashboardTitle: "Service Feedback Dashboard",
      dashboardSubtitle:
        "Monitor service satisfaction, question distributions, and individual customer responses.",
      searchPlaceholder: "Search customer, company...",
      downloadCsv: "Download CSV",
      refresh: "Refresh responses",
      responseSingular: "response",
      responsePlural: "responses",
      filteredFrom: "Filtered from",
      totalWord: "total",
      nav: {
        summary: { label: "Overview & Analytics", short: "Summary" },
        question: { label: "Question Breakdown", short: "Question" },
        individual: { label: "Individual Responses", short: "Individual" },
        responses: { label: "All Submissions", short: "Responses" },
      },
      filters: {
        serviceType: "Service Type",
        allServiceTypes: "All Service Types",
        overallSatisfaction: "Overall Satisfaction",
        allRatings: "All Ratings",
        stars: "Stars",
        star: "Star",
        followUpRequested: "Follow-up Requested",
        all: "All",
        yes: "Yes",
        no: "No",
        from: "From",
        to: "To",
      },
      summary: {
        qualityIndex: "Quality Index",
        spotlightTitle: "Service Satisfaction Spotlight",
        positiveBadge: "positive",
        topArea: "Top area",
        focusArea: "Focus area",
        inspectQuestionCta: "Inspect Question Breakdown",
        totalResponses: "Total Responses",
        uniqueCompanies: "unique companies",
        submittedRecords: "Submitted feedback records",
        meanScore13: "13-Metric Mean Score",
        meanScoreDesc: "Combined average across all 13 rating dimensions",
        positiveExp: "Positive Experience (4–5★)",
        respondentsSatisfied: "respondents satisfied",
        followUpQueue: "Follow-Up Queue",
        writtenNotesCount: "responses include written notes",
        distributionView: "Distribution View",
        followUpTab: "Follow-Up",
        contactTab: "Contact",
        followUpCardTitle: "Follow-Up Requested",
        followUpCardSubtitle: "Share of customers requesting callback",
        contactCardTitle: "Preferred Contact Method",
        contactCardSubtitle: "Channel breakdown for follow-ups",
        serviceTypeTitle: "Type of Service Used",
        serviceTypeSubtitle: "Multi-select breakdown across respondents",
        leaderboardTitle: "Quality Dimensions Leaderboard",
        leaderboardSubtitle: "All 13 rating questions ranked from highest to lowest",
        recentResponsesTitle: "Recent Responses",
        recentResponsesSubtitle:
          "Latest customer submissions — click a row to inspect individually",
        highlightsTitle: "Customer Highlights",
        highlightsSubtitle: "Quick feed of open-ended feedback",
        perQuestionTitle: "Per-Question Rating Distributions",
        perQuestionSubtitle: "1–5 rating histogram for all 13 survey metrics",
        openEndedTitle: "All Open-Ended Questions",
        openEndedSubtitle: "Complete written responses from Sections 3 & 4",
        inspect: "Inspect",
        noFilterMatch:
          "No feedback responses match the current filters. Adjust filters to view analysis.",
        feedTabs: {
          mostLiked: "Liked Most",
          improvementAreas: "Improvements",
          issuesExperienced: "Issues",
          serviceQualityRecommendations: "Recommendations",
        },
        table: {
          customer: "Customer",
          services: "Services",
          rating: "Rating",
          followUp: "Follow-Up",
          date: "Date",
          requested: "Requested",
          individual: "Individual",
          page: "Page",
          of: "of",
        },
      },
      questionView: {
        chooseQuestion: "Choose a question",
        writtenResponseSingular: "written response",
        writtenResponsePlural: "written responses",
        noWrittenResponses:
          "No written responses for this question under the active filters.",
        openIndividual: "Open Individual",
        view: "View",
        notSpecified: "Not specified",
        followUpYes: "Yes — Follow-up requested",
        followUpNo: "No — No follow-up needed",
        starSingular: "Star",
        starPlural: "Stars",
      },
      individualView: {
        selectRespondent: "Select respondent",
        section1Badge: "Section 1 • Customer Information",
        section2Badge: "Section 2 • Quality Ratings",
        section2Title: "Service Quality Ratings (1–5 Scale)",
        section34Badge: "Sections 3 & 4 • Open-Ended & Future Expectations",
        section34Title: "Written Feedback",
        section5Badge: "Section 5 • Follow-Up",
        section5Title: "Follow-Up Preferences",
        anonymous: "Anonymous Customer",
        submitted: "Submitted",
        avgRating: "Avg Rating",
        company: "Company",
        contactInfo: "Contact Info",
        serviceDate: "Service Date",
        servicesUsed: "Services Used",
        noResponse: "No response",
        followUpRequested: "Follow-up Requested",
        preferredContactMethod: "Preferred Contact Method",
        otherContactDetails: "Other Contact Details",
      },
      responsesList: {
        noMatches: "No feedback matches your filters.",
        noFeedback: "No feedback found.",
        clearFilters: "Clear Filters",
        individualView: "Individual View",
        servicesUsed: "Services Used",
        contact: "Contact",
        all13Metrics: "Service Ratings (All 13 Metrics)",
        writtenResponses: "Written Responses",
        preferredContact: "Preferred Contact",
        otherContactMethod: "Other Contact Method",
      },
    },
  },
  am: {
    coffee: COFFEE_TRANSLATIONS.am,
    header: {
      brandLink: "የአገልግሎት አስተያየት",
      adminLink: "የአስተዳዳሪ ዳሽቦርድ",
      languageLabel: "ቋንቋ",
    },
    wizard: {
      title: "የአገልግሎት አስተያየት መጠይቅ",
      subtitle:
        "የነዳጅ እና የቅባት (ሉብሪካንት) አቅርቦት አገልግሎታችንን እንድናሻሽል ያግዙን። ይህ አጭር መጠይቅ ከ3–5 ደቂቃ ብቻ ይወስዳል።",
      steps: {
        1: { title: "የደንበኛ መረጃ", description: "መሠረታዊ መረጃ እና የአገልግሎት ዓይነት" },
        2: { title: "የጥራት ደረጃ", description: "አገልግሎቱን ይገምግሙ (1-5)" },
        3: { title: "አስተያየትዎ", description: "ዝርዝር ክፍት ጥያቄዎች" },
        4: { title: "ቀጣይ እና ክትትል", description: "ቀጣይ ፍላጎቶች እና መገናኛ" },
      },
      step1: {
        heading: "የደንበኛ መረጃ",
        subheading: "ስለ እርስዎ እና ስለተጠቀሙት አገልግሎት መረጃ ያስገቡ",
        customerName: "የደንበኛ ስም",
        customerNamePlaceholder: "ስምዎን ያስገቡ",
        companyName: "የድርጅት ስም (አማራጭ)",
        companyNamePlaceholder: "የድርጅቱን ስም ያስገቡ",
        contactInfo: "መገናኛ መረጃ (አማራጭ)",
        contactInfoPlaceholder: "ኢሜይል ወይም ስልክ ቁጥር",
        serviceDate: "አገልግሎቱ የተሰጠበት ቀን *",
        serviceType: "የተጠቀሙት የአገልግሎት ዓይነት *",
        serviceTypeOther: "ሌላ አገልግሎት (ከላይ ከተመረጠ)",
        serviceTypeOtherPlaceholder: "እባክዎን ይግለጹ",
        serviceTypes: {
          "fuel-delivery": "የነዳጅ አቅርቦት",
          "lubricant-supply": "የቅባት (ሉብሪካንት) አቅርቦት",
          "technical-support": "የቴክኒክ ድጋፍ",
          other: "ሌላ",
        },
      },
      step2: {
        heading: "የአገልግሎት ጥራት ደረጃ",
        subheading: "እያንዳንዱን የአገልግሎት ዘርፍ ከ1 (ዝቅተኛ) እስከ 5 (እጅግ በጣም ጥሩ) ይገምግሙ",
        rateHelp: "ከ1 (ዝቅተኛ) እስከ 5 (እጅግ በጣም ጥሩ) ደረጃ ይስጡ",
        rateAria: "ከ5 ውስጥ {rating} ደረጃ ስጥ",
      },
      step3: {
        heading: "የእርስዎ አስተያየት",
        subheading: "ዝርዝር ሀሳብዎን ያጋሩ — እያንዳንዱ አስተያየት አገልግሎታችንን ለማሻሻል ይረዳናል",
        placeholders: {
          mostLiked: "በአገልግሎታችን ውስጥ በጣም የተመቸዎት ነገር ምንድን ነው?",
          overallExperience: "ከመጀመሪያ እስከ መጨረሻ የነበረዎትን ተሞክሮ ይግለጹ...",
          expectationsMet: "አገልግሎቱ ከጠበቁት ጋር ተመጣጣኝ፣ የላቀ ወይም ያነሰ ነበር? ይግለጹ...",
          improvementAreas: "ምን መሻሻል አለበት? የተለየ ሀሳብ ካለዎት ያጋሩ...",
          issuesExperienced: "ያጋጠሙዎት ችግሮች፣ መዘግየቶች ወይም ቅሬታዎች ካሉ ይግለጹ...",
          wouldRecommend: "ታማኝ አስተያየትዎ ሌሎች ደንበኞች ትክክለኛ ውሳኔ እንዲወስኑ ይረዳል...",
        },
      },
      step4: {
        heading: "ቀጣይ ፍላጎቶች እና ክትትል",
        subheading: "በቀጣይ በተሻለ እንድናገለግልዎ እና እንድንገናኝ ያግዙን",
        placeholders: {
          additionalServices: "እንዲጨመሩ የሚፈልጓቸው አዳዲስ አገልግሎቶች ወይም ምርቶች...",
          futureExpectations: "በቀጣይ አገልግሎታችን የበለጠ እንዲረኩ ምን እናድርግ?",
          serviceQualityRecommendations: "የአገልግሎት ጥራታችንን ለማሳደግ የሚሰጡት ምክር...",
        },
        followUpTitle: "ክትትል (አማራጭ)",
        followUpLabel: "ስለሰጡት አስተያየት በቀጣይ እንድናገኝዎ ይፈልጋሉ?",
        followUpDescription: "አስተያየትዎን በዝርዝር ለመወያየት እናገኝዎታለን",
        preferredContactLabel: "ተመራጭ የመገናኛ መንገድ",
        preferredContactPlaceholder: "የመገናኛ መንገድ ይምረጡ",
        preferredContactOtherLabel: "ሌላ የመገናኛ መንገድ (ከላይ ከተመረጠ)",
        preferredContactOtherPlaceholder: "እባክዎን ይግለጹ",
        contactMethods: {
          email: "ኢሜይል",
          phone: "ስልክ",
          other: "ሌላ",
        },
      },
      nav: {
        back: "ተመለስ",
        next: "ቀጣይ",
        submit: "አስተያየት ላክ",
        submitting: "በመላክ ላይ...",
        stepCounter: "ደረጃ {current} ከ {total}",
        footerNote: "አስተያየትዎ በሚስጥር የሚያዝ ሲሆን አገልግሎታችንን ለማሻሻል ብቻ ይውላል።",
      },
      success: {
        title: "እናመሰግናለን!",
        subtitle: "አስተያየትዎ በተሳካ ሁኔታ ተልኳል።",
        description: "አገልግሎታችንን ለማሻሻል ጊዜ ሰጥተው ስለተባበሩን እናመሰግናለን።",
        resetting: "በ5 ሰከንድ ውስጥ ይታደሳል...",
      },
      toast: {
        successTitle: "አስተያየትዎ በተሳካ ሁኔታ ተልኳል!",
        successDescription: "ለጠቃሚ አስተያየትዎ እናመሰግናለን።",
        errorTitle: "አስተያየቱን መላክ አልተቻለም",
        errorFallback: "እባክዎን ቆይተው እንደገና ይሞክሩ።",
      },
      validation: {
        serviceDateRequired: "የአገልግሎት ቀን ያስፈልጋል",
        serviceTypeMin: "እባክዎን ቢያንስ አንድ የአገልግሎት ዓይነት ይምረጡ",
        ratingRequired: "እባክዎን ከ1 እስከ 5 ደረጃ ይምረጡ",
      },
    },
    ratings: {
      overallSatisfaction: { label: "አጠቃላይ እርካታ", short: "አጠቃላይ እርካታ" },
      easeOfOrdering: { label: "የትዕዛዝ አሰጣጥ ቀላልነት", short: "የትዕዛዝ ቀላልነት" },
      orderProcessingAccuracy: {
        label: "የትዕዛዝ አያያዝ ትክክለኛነት",
        short: "የትዕዛዝ አያያዝ",
      },
      orderChannelKnowledge: {
        label: "የትዕዛዝ መንገዶች ግልጽነት",
        short: "የትዕዛዝ መንገድ",
      },
      serviceTimeliness: { label: "አገልግሎቱ በሰዓቱ መድረስ", short: "የጊዜ አጠባበቅ" },
      orderAccuracy: { label: "የትዕዛዝ አፈጻጸም ትክክለኛነት", short: "የአፈጻጸም ትክክለኛነት" },
      productQuality: { label: "የቀረቡት ምርቶች ጥራት", short: "የምርት ጥራት" },
      quantityAccuracy: {
        label: "የቀረበው መጠን ከደረሰኝ ጋር መመሳሰል",
        short: "የመጠን ትክክለኛነት",
      },
      staffProfessionalism: {
        label: "የሰራተኞች ሙያዊ ብቃት እና ትህትና",
        short: "የሰራተኞች አቀባበል",
      },
      responsiveness: { label: "ለጥያቄዎች ፈጣን ምላሽ", short: "ፈጣን ምላሽ" },
      priceCompetitiveness: { label: "የዋጋ ተወዳዳሪነት", short: "የዋጋ ተወዳዳሪነት" },
      stockAvailability: { label: "የምርት (ክምችት) መገኘት", short: "የምርት መገኘት" },
      technicalInstruction: { label: "የተሰጠ የቴክኒክ መመሪያ", short: "የቴክኒክ መመሪያ" },
    },
    openEnded: {
      mostLiked: "በአገልግሎታችን ውስጥ በጣም የወደዱት ምንድን ነው?",
      overallExperience: "አጠቃላይ ተሞክሮዎን እንዴት ይገልጹታል?",
      expectationsMet: "ምርታችን/አገልግሎታችን የእርስዎን ጥበቃ አሟልቷል?",
      improvementAreas: "መሻሻል ያለባቸው ዘርፎች የትኞቹ ናቸው ብለው ያስባሉ?",
      issuesExperienced: "ያጋጠሙዎት ችግሮች አሉ? ካሉ እባክዎን ይግለጹ።",
      wouldRecommend: "አገልግሎታችንን ለሌሎች ይመክራሉ? ለምን ወይም ለምን አይመክሩም?",
      additionalServices: "እንድናቀርብ የሚፈልጓቸው ተጨማሪ አገልግሎቶች ወይም ምርቶች ምንድን ናቸው?",
      futureExpectations: "ወደፊት ጥበቃዎን በተሻለ እንዴት ማሟላት እንችላለን?",
      serviceQualityRecommendations: "የአገልግሎት ጥራትን ለማሳደግ ምን ይመክራሉ?",
    },
    admin: {
      brandSubtitle: "የአስተያየት ትንተና",
      dashboardsLabel: "ዳሽቦርዶች",
      filtersLabel: "ማጣሪያዎች",
      reset: "ዳግም አስጀምር",
      openForm: "መጠይቁን ክፈት",
      breadcrumbRoot: "ዳሽቦርድ",
      dashboardTitle: "የአገልግሎት አስተያየት ዳሽቦርድ",
      dashboardSubtitle:
        "የደንበኞችን እርካታ፣ የጥያቄ ስርጭቶችን እና የእያንዳንዱን ምላሽ ይከታተሉ።",
      searchPlaceholder: "ደንበኛ፣ ድርጅት ፈልግ...",
      downloadCsv: "CSV አውርድ",
      refresh: "ምላሾችን አድስ",
      responseSingular: "ምላሽ",
      responsePlural: "ምላሾች",
      filteredFrom: "የተጣራ ከ",
      totalWord: "ጠቅላላ",
      nav: {
        summary: { label: "አጠቃላይ እይታ እና ትንተና", short: "ማጠቃለያ" },
        question: { label: "በጥያቄ ትንተና", short: "ጥያቄ" },
        individual: { label: "የግል ምላሾች", short: "በግል" },
        responses: { label: "ሁሉም ምላሾች", short: "ምላሾች" },
      },
      filters: {
        serviceType: "የአገልግሎት ዓይነት",
        allServiceTypes: "ሁሉም የአገልግሎት ዓይነቶች",
        overallSatisfaction: "አጠቃላይ እርካታ",
        allRatings: "ሁሉም ደረጃዎች",
        stars: "ኮከቦች",
        star: "ኮከብ",
        followUpRequested: "ክትትል የተጠየቀ",
        all: "ሁሉም",
        yes: "አዎ",
        no: "አይ",
        from: "ከ",
        to: "እስከ",
      },
      summary: {
        qualityIndex: "የጥራት መለኪያ",
        spotlightTitle: "የአገልግሎት እርካታ ማጠቃለያ",
        positiveBadge: "አዎንታዊ",
        topArea: "ከፍተኛው ዘርፍ",
        focusArea: "ትኩረት የሚፈልግ",
        inspectQuestionCta: "የጥያቄ ትንተናን ይመልከቱ",
        totalResponses: "ጠቅላላ ምላሾች",
        uniqueCompanies: "የተለያዩ ድርጅቶች",
        submittedRecords: "የተላኩ ምላሾች",
        meanScore13: "የ13 መለኪያዎች አማካይ",
        meanScoreDesc: "በሁሉም 13 የጥራት መለኪያዎች አማካይ ውጤት",
        positiveExp: "አዎንታዊ ተሞክሮ (4–5★)",
        respondentsSatisfied: "ደንበኞች ረክተዋል",
        followUpQueue: "የክትትል ጥያቄዎች",
        writtenNotesCount: "ምላሾች የጽሑፍ አስተያየት አላቸው",
        distributionView: "የስርጭት እይታ",
        followUpTab: "ክትትል",
        contactTab: "መገናኛ",
        followUpCardTitle: "ክትትል የተጠየቀ",
        followUpCardSubtitle: "መልሶ እንዲደወልላቸው የጠየቁ ደንበኞች",
        contactCardTitle: "ተመራጭ የመገናኛ መንገድ",
        contactCardSubtitle: "ለክትትል የተመረጡ መንገዶች",
        serviceTypeTitle: "የተጠቀሙት አገልግሎት",
        serviceTypeSubtitle: "በምላሽ ሰጪዎች የተመረጡ አገልግሎቶች",
        leaderboardTitle: "የጥራት መለኪያዎች ደረጃ",
        leaderboardSubtitle: "ሁሉም 13 ጥያቄዎች ከከፍተኛ ወደ ዝቅተኛ",
        recentResponsesTitle: "የቅርብ ጊዜ ምላሾች",
        recentResponsesSubtitle: "የቅርብ ምላሾች — በዝርዝር ለማየት ይጫኑ",
        highlightsTitle: "የደንበኞች ዋና አስተያየቶች",
        highlightsSubtitle: "የጽሑፍ አስተያየቶች ማጠቃለያ",
        perQuestionTitle: "የእያንዳንዱ ጥያቄ ደረጃ ስርጭት",
        perQuestionSubtitle: "ለሁሉም 13 መለኪያዎች የ1–5 ደረጃ ግራፍ",
        openEndedTitle: "ሁሉም ክፍት ጥያቄዎች",
        openEndedSubtitle: "ከክፍል 3 እና 4 የተሰበሰቡ ሙሉ የጽሑፍ ምላሾች",
        inspect: "መርምር",
        noFilterMatch: "ከተመረጠው ማጣሪያ ጋር የሚዛመድ ምላሽ የለም።",
        feedTabs: {
          mostLiked: "የተወደዱ",
          improvementAreas: "መሻሻያዎች",
          issuesExperienced: "ችግሮች",
          serviceQualityRecommendations: "ምክሮች",
        },
        table: {
          customer: "ደንበኛ",
          services: "አገልግሎቶች",
          rating: "ደረጃ",
          followUp: "ክትትል",
          date: "ቀን",
          requested: "ተጠይቋል",
          individual: "ግለሰብ",
          page: "ገጽ",
          of: "ከ",
        },
      },
      questionView: {
        chooseQuestion: "ጥያቄ ይምረጡ",
        writtenResponseSingular: "የጽሑፍ ምላሽ",
        writtenResponsePlural: "የጽሑፍ ምላሾች",
        noWrittenResponses: "ለዚህ ጥያቄ የተጻፈ ምላሽ የለም።",
        openIndividual: "በግል ክፈት",
        view: "እይ",
        notSpecified: "አልተገለጸም",
        followUpYes: "አዎ — ክትትል ተጠይቋል",
        followUpNo: "አይ — ክትትል አያስፈልግም",
        starSingular: "ኮከብ",
        starPlural: "ኮከቦች",
      },
      individualView: {
        selectRespondent: "ምላሽ ሰጪ ይምረጡ",
        section1Badge: "ክፍል 1 • የደንበኛ መረጃ",
        section2Badge: "ክፍል 2 • የጥራት ደረጃዎች",
        section2Title: "የአገልግሎት ጥራት ደረጃ (1–5)",
        section34Badge: "ክፍል 3 እና 4 • ክፍት አስተያየቶች",
        section34Title: "የጽሑፍ አስተያየት",
        section5Badge: "ክፍል 5 • ክትትል",
        section5Title: "የክትትል ምርጫዎች",
        anonymous: "ስም ያልተጠቀሰ ደንበኛ",
        submitted: "የተላከበት",
        avgRating: "አማካይ ደረጃ",
        company: "ድርጅት",
        contactInfo: "መገናኛ መረጃ",
        serviceDate: "የአገልግሎት ቀን",
        servicesUsed: "የተጠቀሙት አገልግሎቶች",
        noResponse: "ምላሽ የለም",
        followUpRequested: "ክትትል ተጠይቋል",
        preferredContactMethod: "ተመራጭ መገናኛ",
        otherContactDetails: "ሌላ መገናኛ ዝርዝር",
      },
      responsesList: {
        noMatches: "ከማጣሪያዎ ጋር የሚዛመድ ምላሽ የለም።",
        noFeedback: "ምንም አስተያየት አልተገኘም።",
        clearFilters: "ማጣሪያዎችን አጽዳ",
        individualView: "በግል እይታ",
        servicesUsed: "የተጠቀሙት አገልግሎቶች",
        contact: "መገናኛ",
        all13Metrics: "የአገልግሎት ደረጃዎች (ሁሉም 13)",
        writtenResponses: "የጽሑፍ ምላሾች",
        preferredContact: "ተመራጭ መገናኛ",
        otherContactMethod: "ሌላ የመገናኛ መንገድ",
      },
    },
  },
  om: {
    coffee: COFFEE_TRANSLATIONS.om,
    header: {
      brandLink: "Yaada Tajaajilaa",
      adminLink: "Daashboordii Bulchiinsaa",
      languageLabel: "Afaan",
    },
    wizard: {
      title: "Unka Yaada Tajaajilaa",
      subtitle:
        "Tajaajila dhiyeessii boba'aa fi dibataa keenya akka fooyyessinu nu gargaaraa. Gaaffileen gabaabaan kun daqiiqaa 3–5 qofa fudhata.",
      steps: {
        1: { title: "Odeeffannoo Maamilaa", description: "Odeeffannoo bu'uuraa fi gosa tajaajilaa" },
        2: { title: "Sadarkaa Qulqullinaa", description: "Tajaajila madaali (1-5)" },
        3: { title: "Yaada Keessan", description: "Gaaffilee banaa" },
        4: { title: "Fuulduraa fi Hordoffii", description: "Eegannoo fi quunnamtii" },
      },
      step1: {
        heading: "Odeeffannoo Maamilaa",
        subheading: "Waa'ee keessanii fi tajaajila argattanii nuuf himaa",
        customerName: "Maqaa Maamilaa",
        customerNamePlaceholder: "Maqaa keessan galchaa",
        companyName: "Maqaa Dhaabbataa (Dirqama miti)",
        companyNamePlaceholder: "Maqaa dhaabbataa galchaa",
        contactInfo: "Odeeffannoo Quunnamtii (Dirqama miti)",
        contactInfoPlaceholder: "Imeelii ykn lakkoofsa bilbilaa",
        serviceDate: "Guyyaa Tajaajilaa *",
        serviceType: "Gosa Tajaajilaa Fayyadamtan *",
        serviceTypeOther: "Tajaajila Biraa (yoo armaan olitti filatame)",
        serviceTypeOtherPlaceholder: "Maaloo ibsaa",
        serviceTypes: {
          "fuel-delivery": "Dhiyeessii Boba'aa",
          "lubricant-supply": "Dhiyeessii Dibataa (Lubricant)",
          "technical-support": "Deeggarsa Teeknikaa",
          other: "Kan biraa",
        },
      },
      step2: {
        heading: "Sadarkaa Qulqullina Tajaajilaa",
        subheading:
          "Tokkoon tokkoon damee tajaajila keenyaa 1 (gadaanaa) hanga 5 (baay'ee gaarii)tti madaalaa",
        rateHelp: "Sadarkaa 1 (gadaanaa) hanga 5 (baay'ee gaarii) kenni",
        rateAria: "5 keessaa sadarkaa {rating} kenni",
      },
      step3: {
        heading: "Yaada Keessan",
        subheading:
          "Yaada keessan bal'inaan qoodaa — yaadni hundi tajaajila keenya fooyyessuuf nu gargaara",
        placeholders: {
          mostLiked: "Tajaajila keenya keessaa maaltu baay'ee isin gammachiise?",
          overallExperience:
            "Muuxannoo keessan jalqabaa hanga dhumaatti nuuf ibsaa...",
          expectationsMet:
            "Oomishni/tajaajilli keenya eegannoo keessan guuteeraa? Maaloo ibsaa...",
          improvementAreas:
            "Bakka maaltu fooyya'uu qaba jettanii yaaddu? Yaada addaa qabduu?",
          issuesExperienced:
            "Rakkoo, turtii ykn komiin isin mudate yoo jiraate ibsaa...",
          wouldRecommend:
            "Yaadni dhugaa keessan namoonni biroo murtoo sirrii akka murteessan gargaara...",
        },
      },
      step4: {
        heading: "Fuulduraa fi Hordoffii",
        subheading:
          "Fuulduratti caalaatti akka isin tajaajilluu fi quunnamtii goonu nu gargaaraa",
        placeholders: {
          additionalServices:
            "Tajaajiloota ykn oomishaalee dabalataa akka dhiyeessinu barbaaddan...",
          futureExpectations:
            "Yeroo itti aanutti eegannoo keessan caalaatti akkamitti guutuu dandeenya?",
          serviceQualityRecommendations:
            "Qulqullina tajaajilaa dabaluuf yaada maalii gorsitu?",
        },
        followUpTitle: "Hordoffii (Dirqama miti)",
        followUpLabel: "Waa'ee yaada keessanii irratti akka isin quunnamnu barbaadduu?",
        followUpDescription:
          "Yaada keessan bal'inaan mari'achuuf isin quunnamna",
        preferredContactLabel: "Mala quunnamtii filatamaa",
        preferredContactPlaceholder: "Mala quunnamtii filadhaa",
        preferredContactOtherLabel: "Mala quunnamtii biraa (yoo armaan olitti filatame)",
        preferredContactOtherPlaceholder: "Maaloo ibsaa",
        contactMethods: {
          email: "Imeelii",
          phone: "Bilbila",
          other: "Kan biraa",
        },
      },
      nav: {
        back: "Duubatti",
        next: "Itti Aanu",
        submit: "Yaada Ergi",
        submitting: "Ergaa jira...",
        stepCounter: "Tarkaanfii {current} / {total}",
        footerNote:
          "Yaadni keessan icciitiidhaan eegama; tajaajila keenya fooyyessuuf qofa oola.",
      },
      success: {
        title: "Galatoomaa!",
        subtitle: "Yaadni keessan milkaa'inaan ergameera.",
        description:
          "Tajaajila keenya fooyyessuuf yeroo kennitanii waan nu gargaartaniif galatoomaa.",
        resetting: "Sekondii 5 keessatti haaromfama...",
      },
      toast: {
        successTitle: "Yaadni tajaajilaa milkaa'inaan ergameera!",
        successDescription: "Yaada keessan gatii qabeessaaf galatoomaa.",
        errorTitle: "Yaada erguun hin danda'amne",
        errorFallback: "Maaloo yeroo biraa irra deebi'aa yaalaa.",
      },
      validation: {
        serviceDateRequired: "Guyyaan tajaajilaa ni barbaachisa",
        serviceTypeMin: "Maaloo yoo xiqqaate gosa tajaajilaa tokko filadhaa",
        ratingRequired: "Maaloo sadarkaa 1 hanga 5 filadhaa",
      },
    },
    ratings: {
      overallSatisfaction: { label: "Itti quufinsa waliigalaa", short: "Itti Quufinsa Waliigalaa" },
      easeOfOrdering: { label: "Salphaatti ajaja kennuu", short: "Salphaatti Ajajuu" },
      orderProcessingAccuracy: {
        label: "Sirrummaa adeemsa ajajaa",
        short: "Adeemsa Ajajaa",
      },
      orderChannelKnowledge: {
        label: "Karaaleen ajajaa sirriitti beekamuu",
        short: "Karaa Ajajaa",
      },
      serviceTimeliness: {
        label: "Yeroon tajaajila dhiyeessuu",
        short: "Yeroo Eeguu",
      },
      orderAccuracy: {
        label: "Sirrummaa raawwii ajajaa",
        short: "Sirrummaa Raawwii",
      },
      productQuality: {
        label: "Qulqullina oomishaalee fudhatamanii",
        short: "Qulqullina Oomishaa",
      },
      quantityAccuracy: {
        label: "Baay'inni dhiyaate nagahee waliin walsimuu",
        short: "Sirrummaa Baay'inaa",
      },
      staffProfessionalism: {
        label: "Ogummaa fi kabaja hojjettootaa",
        short: "Ogummaa Hojjettootaa",
      },
      responsiveness: {
        label: "Deebii saffisaa gaaffiif kennamu",
        short: "Deebii Saffisaa",
      },
      priceCompetitiveness: {
        label: "Dorgomummaa gatii",
        short: "Dorgomummaa Gatii",
      },
      stockAvailability: {
        label: "Argamuu kuusaa oomishaa",
        short: "Argamuu Oomishaa",
      },
      technicalInstruction: {
        label: "Qajeelfama teeknikaa kenname",
        short: "Qajeelfama Teeknikaa",
      },
    },
    openEnded: {
      mostLiked: "Tajaajila keenya keessaa maaltu caalaatti isinitti tole?",
      overallExperience: "Muuxannoo keessan waliigalaa akkamitti ibsitu?",
      expectationsMet: "Oomishni/tajaajilli keenya eegannoo keessan guuteeraa?",
      improvementAreas: "Naannoo kamtu fooyya'uu qaba jettanii yaaddu?",
      issuesExperienced: "Rakkoon isin mudate jiraa? Yoo jiraate maaloo ibsaa.",
      wouldRecommend:
        "Tajaajila keenya namoota biroof ni gorsituu? Maaliif ykn maaliif miti?",
      additionalServices:
        "Tajaajiloota ykn oomishaalee dabalataa akkamii akka dhiyeessinu barbaaddu?",
      futureExpectations:
        "Fuulduratti eegannoo keessan caalaatti akkamitti guutuu dandeenya?",
      serviceQualityRecommendations:
        "Qulqullina tajaajilaa dabaluuf maal gorsitu?",
    },
    admin: {
      brandSubtitle: "Xiinxala Yaadaa",
      dashboardsLabel: "Daashboordii",
      filtersLabel: "Calaltuu",
      reset: "Haaromsuu",
      openForm: "Unka Yaadaa Bani",
      breadcrumbRoot: "Daashboordii",
      dashboardTitle: "Daashboordii Yaada Tajaajilaa",
      dashboardSubtitle:
        "Itti quufinsa tajaajilaa, raabsa gaaffilee fi deebii maamiltootaa hordofaa.",
      searchPlaceholder: "Maamilaa, dhaabbata barbaadi...",
      downloadCsv: "CSV Buusi",
      refresh: "Deebii haaromsi",
      responseSingular: "deebii",
      responsePlural: "deebiiwwan",
      filteredFrom: "Kan calalame",
      totalWord: "waliigala",
      nav: {
        summary: { label: "Cuunfaa fi Xiinxala", short: "Cuunfaa" },
        question: { label: "Xiinxala Gaaffii", short: "Gaaffii" },
        individual: { label: "Deebii Dhuunfaa", short: "Dhuunfaa" },
        responses: { label: "Deebii Hunda", short: "Deebiiwwan" },
      },
      filters: {
        serviceType: "Gosa Tajaajilaa",
        allServiceTypes: "Gosa Tajaajilaa Hunda",
        overallSatisfaction: "Itti Quufinsa Waliigalaa",
        allRatings: "Sadarkaa Hunda",
        stars: "Urjiiwwan",
        star: "Urjii",
        followUpRequested: "Hordoffii Gaafatame",
        all: "Hunda",
        yes: "Eeyyee",
        no: "Lakki",
        from: "Irraa",
        to: "Hanga",
      },
      summary: {
        qualityIndex: "Agarsiiftuu Qulqullinaa",
        spotlightTitle: "Itti Quufinsa Tajaajilaa",
        positiveBadge: "gaarii",
        topArea: "Damee olaanaa",
        focusArea: "Xiyyeeffannoo barbaadu",
        inspectQuestionCta: "Xiinxala Gaaffii Ilaali",
        totalResponses: "Deebii Waliigalaa",
        uniqueCompanies: "dhaabbilee adda addaa",
        submittedRecords: "Galmee yaadaa ergaman",
        meanScore13: "Giddugaleessa Safartuu 13",
        meanScoreDesc: "Giddugaleessa walitti qabaa safartuu 13 hunda",
        positiveExp: "Muuxannoo Gaarii (4–5★)",
        respondentsSatisfied: "maamiltoota itti quufan",
        followUpQueue: "Hordoffii Eegamaa",
        writtenNotesCount: "deebiiwwan barreeffama qabu",
        distributionView: "Mul'ata Raabsaa",
        followUpTab: "Hordoffii",
        contactTab: "Quunnamtii",
        followUpCardTitle: "Hordoffii Gaafatame",
        followUpCardSubtitle: "Qooda maamiltoota deebisanii bilbilamuu gaafatanii",
        contactCardTitle: "Mala Quunnamtii Filatamaa",
        contactCardSubtitle: "Karaalee quunnamtii hordoffiif filataman",
        serviceTypeTitle: "Gosa Tajaajilaa Fayyadaman",
        serviceTypeSubtitle: "Filannoo tajaajilaa maamiltoota gidduutti",
        leaderboardTitle: "Sadarkaa Qulqullina Tajaajilaa",
        leaderboardSubtitle: "Gaaffilee sadarkaa 13 olaanaa irraa gara gadaanaatti",
        recentResponsesTitle: "Deebiiwwan Dhihoo",
        recentResponsesSubtitle:
          "Deebiiwwan haaraa — dhuunfaan ilaaluuf cuqaasi",
        highlightsTitle: "Yaada Maamiltootaa Ijoo",
        highlightsSubtitle: "Yaada barreeffamaa gabaabaa",
        perQuestionTitle: "Raabsa Sadarkaa Gaaffii Tokko Tokkoo",
        perQuestionSubtitle: "Giraafii sadarkaa 1–5 safartuu 13 hundaaf",
        openEndedTitle: "Gaaffilee Banaa Hunda",
        openEndedSubtitle: "Deebiiwwan barreeffamaa guutuu Kutaa 3 fi 4 irraa",
        inspect: "Ilaali",
        noFilterMatch:
          "Calaltuu ammaa waliin deebiin walsimu hin jiru.",
        feedTabs: {
          mostLiked: "Kan Jaalatame",
          improvementAreas: "Fooyya'iinsa",
          issuesExperienced: "Rakkoolee",
          serviceQualityRecommendations: "Gorsa",
        },
        table: {
          customer: "Maamilaa",
          services: "Tajaajiloota",
          rating: "Sadarkaa",
          followUp: "Hordoffii",
          date: "Guyyaa",
          requested: "Gaafatame",
          individual: "Dhuunfaa",
          page: "Fuula",
          of: "keessaa",
        },
      },
      questionView: {
        chooseQuestion: "Gaaffii filadhu",
        writtenResponseSingular: "deebii barreeffamaa",
        writtenResponsePlural: "deebiiwwan barreeffamaa",
        noWrittenResponses: "Gaaffii kanaaf deebiin barreeffamaa hin jiru.",
        openIndividual: "Dhuunfaan Bani",
        view: "Ilaali",
        notSpecified: "Hin ibsamne",
        followUpYes: "Eeyyee — Hordoffii gaafatameera",
        followUpNo: "Lakki — Hordoffiin hin barbaachisu",
        starSingular: "Urjii",
        starPlural: "Urjiiwwan",
      },
      individualView: {
        selectRespondent: "Deebii kennaa filadhu",
        section1Badge: "Kutaa 1 • Odeeffannoo Maamilaa",
        section2Badge: "Kutaa 2 • Sadarkaa Qulqullinaa",
        section2Title: "Sadarkaa Qulqullina Tajaajilaa (1–5)",
        section34Badge: "Kutaa 3 fi 4 • Yaada Banaa",
        section34Title: "Yaada Barreeffamaa",
        section5Badge: "Kutaa 5 • Hordoffii",
        section5Title: "Filannoo Hordoffii",
        anonymous: "Maamilaa Maqaan Hin Beekamne",
        submitted: "Kan Ergame",
        avgRating: "Giddugaleessa",
        company: "Dhaabbata",
        contactInfo: "Quunnamtii",
        serviceDate: "Guyyaa Tajaajilaa",
        servicesUsed: "Tajaajiloota Fayyadaman",
        noResponse: "Deebii hin jiru",
        followUpRequested: "Hordoffii Gaafatame",
        preferredContactMethod: "Mala Quunnamtii Filatamaa",
        otherContactDetails: "Bal'ina Quunnamtii Biraa",
      },
      responsesList: {
        noMatches: "Calaltuu keessan waliin deebiin walsimu hin jiru.",
        noFeedback: "Yaadni hin argamne.",
        clearFilters: "Calaltuu Haqi",
        individualView: "Mul'ata Dhuunfaa",
        servicesUsed: "Tajaajiloota Fayyadaman",
        contact: "Quunnamtii",
        all13Metrics: "Sadarkaa Tajaajilaa (13 Hunda)",
        writtenResponses: "Deebiiwwan Barreeffamaa",
        preferredContact: "Quunnamtii Filatamaa",
        otherContactMethod: "Mala Quunnamtii Biraa",
      },
    },
  },
};
