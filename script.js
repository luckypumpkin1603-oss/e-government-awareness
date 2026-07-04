function showService(service) {
    let lang = document.getElementById("language").value;

    let content = "";

    if (service === "aadhaar") {
         if (lang === "en") {
            content = `
            <h3>Aadhaar Services</h3>
            <ul>
                <li>Apply for Aadhaar</li>
                <li>Update Name / Address</li>
                <li>Download e-Aadhaar</li>
                <li>Check Aadhaar Status</li>
            </ul>`;
        }

        else if (lang === "hi") {
            content = `
            <h3>आधार सेवाएं</h3>
            <ul>
                <li>आधार के लिए आवेदन करें</li>
                <li>नाम / पता अपडेट करें</li>
                <li>ई-आधार डाउनलोड करें</li>
                <li>आधार स्थिति जांचें</li>
            </ul>`;
        }

        else if (lang === "te") {
            content = `
            <h3>ఆధార్ సేవలు</h3>
            <ul>
                <li>ఆధార్ కోసం దరఖాస్తు చేయండి</li>
                <li>పేరు / చిరునామా నవీకరించండి</li>
                <li>ఈ-ఆధార్ డౌన్‌లోడ్ చేయండి</li>
                <li>ఆధార్ స్థితిని తనిఖీ చేయండి</li>
            </ul>`;
        }
    }    
        
    

    else if (service === "pan") {
      

            if (lang === "en") {
                content = `
                <h3>PAN Card Services</h3>
                <ul>
                    <li>Apply for New PAN</li>
                    <li>Download e-PAN</li>
                    <li>Correction in PAN</li>
                </ul>`;
            }

            else if (lang === "hi") {
                content = `
                <h3>पैन कार्ड सेवाएं</h3>
                <ul>
                    <li>नया पैन आवेदन</li>
                    <li>ई-पैन डाउनलोड करें</li>
                    <li>पैन सुधार</li>
                </ul>`;
            }

            else {
                content = `
                <h3>పాన్ కార్డ్ సేవలు</h3>
                <ul>
                    <li>కొత్త పాన్ కోసం దరఖాస్తు చేయండి</li>
                    <li>ఈ-పాన్ డౌన్‌లోడ్ చేయండి</li>
                    <li>పాన్ సవరణ</li>
                </ul>`;
            }
    }
    

    else if (service === "passport") {
        content = `
        <h3>Passport Services</h3>
        <ul>
            <li>Apply for Passport</li>
            <li>Track Application</li>
            <li>Renew Passport</li>
        </ul>`;
    }

    else if (service === "bill") {
        content = `
        <h3>Online Bill Payments</h3>
        <ul>
            <li>Electricity Bill</li>
            <li>Water Bill</li>
            <li>Gas Bill</li>
        </ul>`;
    }

    else if (service === "cert") {
        content = `
        <h3>Government Certificates</h3>
        <ul>
            <li>Birth Certificate</li>
            <li>Income Certificate</li>
            <li>Caste Certificate</li>
        </ul>`;
    }

    else if (service === "tax") {
        content = `
        <h3>Online Tax Filing</h3>
        <ul>
            <li>Income Tax Return (ITR)</li>
            <li>GST Filing</li>
        </ul>`;
    }

    else if (service === "land") {
        content = `
        <h3>Digital Land Records</h3>
        <ul>
            <li>View Land Records</li>
            <li>Property Details</li>
            <li>Ownership Verification</li>
        </ul>`;
    }

    document.getElementById("output").innerHTML = content;
}

const translations = {
    en: {
        navHome: "Home",
        navObjectives: "Objectives",
        navAbout: "About",
        navAwareness: "Awareness",
        title: "Awareness and Usage of E-Government Services",
        subtitle: "A Project on Digital Governance and Public Awareness",
        homeHeading: "Home",
        homePara1: "E-Government refers to the use of information and communication technologies by government organizations to provide services, share information, and interact with citizens online.",
        objHeading: "Objectives of the Study",
        obj1: "To understand the concept of e-government services.",
        obj2: "To create awareness among citizens about digital services.",
        obj3: "To identify the benefits of online government platforms.",
        obj4: "To encourage people to use government services online.",
        obj5: "To promote transparency and efficiency in governance.",
        aboutHeading: "About E-Government Services",
        aboutText: "Click on any service below to view details:",
        awarenessHeading: "Awareness Section",
        benefitsHeading: "Benefits of E-Government Services",

        benefit1: "24/7 Access to Services",
        benefit2: "Reduced Paperwork",
        benefit3: "Time Saving",
        benefit4: "Greater Transparency",
        benefit5: "Quick Processing of Applications",
        benefit6: "Improved Citizen Satisfaction",
        securityHeading: "Security Tips",

        security1: "Use strong passwords.",
        security2: "Do not share OTPs with anyone.",
        security3: "Use official government websites only.",
        security4: "Keep your devices updated.",
        security5: "Avoid using public Wi-Fi for sensitive transactions.",

        accessHeading: "How to Access Services Online",

        access1: "Visit the official government portal.",
        access2: "Create an account if required.",
        access3: "Log in securely.",
        access4: "Select the desired service.",
        access5: "Submit documents and application details.",
        access6: "Track the application status online.",

        feedbackHeading: "Feedback",
        namePlaceholder: "Your Name",
        emailPlaceholder: "Your Email",
        feedbackPlaceholder: "Your Feedback",
        submitText: "Submit",
        cardAadhaar: "Aadhaar Services",
        cardPan: "PAN Card Services",
        cardPassport: "Passport Services",
        cardBill: "Online Bill Payments",
        cardCert: "Government Certificates",
        cardTax: "Online Tax Filing",
        cardLand: "Digital Land Records",
        serviceHeading: "Service Details",
        serviceText: "Click a service above to view details here.",
    },

    hi: {
        navHome: "मुख्य पृष्ठ",
        navObjectives: "उद्देश्य",
        navAbout: "परिचय",
        navAwareness: "जागरूकता",
        title: "ई-गवर्नमेंट सेवाओं की जागरूकता और उपयोग",
        subtitle: "डिजिटल शासन और जन जागरूकता पर एक परियोजना",
        homeHeading: "मुख्य पृष्ठ",
        homePara1: "ई-गवर्नमेंट का अर्थ है सरकारी संगठनों द्वारा सेवाएं प्रदान करने, जानकारी साझा करने और नागरिकों के साथ ऑनलाइन संवाद करने के लिए सूचना और संचार प्रौद्योगिकी का उपयोग।",
        objHeading: "अध्ययन के उद्देश्य",
        obj1: "ई-गवर्नमेंट सेवाओं की अवधारणा को समझना।",
        obj2: "नागरिकों में डिजिटल सेवाओं के प्रति जागरूकता बढ़ाना।",
        obj3: "ऑनलाइन सरकारी प्लेटफार्मों के लाभों की पहचान करना।",
        obj4: "लोगों को सरकारी सेवाओं का ऑनलाइन उपयोग करने के लिए प्रोत्साहित करना।",
        obj5: "शासन में पारदर्शिता और दक्षता को बढ़ावा देना।",
        aboutHeading: "ई-गवर्नमेंट सेवाओं के बारे में",
        aboutText: "विवरण देखने के लिए नीचे किसी सेवा पर क्लिक करें:",
        awarenessHeading: "जागरूकता अनुभाग",
        benefitsHeading: "ई-गवर्नमेंट सेवाओं के लाभ",

        benefit1: "24/7 सेवाओं की उपलब्धता",
        benefit2: "कम कागजी कार्य",
        benefit3: "समय की बचत",
        benefit4: "अधिक पारदर्शिता",
        benefit5: "आवेदनों का त्वरित प्रसंस्करण",
        benefit6: "बेहतर नागरिक संतुष्टि",
        securityHeading: "सुरक्षा सुझाव",

        security1: "मजबूत पासवर्ड का उपयोग करें।",
        security2: "अपना OTP किसी के साथ साझा न करें।",
        security3: "केवल आधिकारिक सरकारी वेबसाइटों का उपयोग करें।",
        security4: "अपने उपकरणों को अपडेट रखें।",
        security5: "संवेदनशील लेन-देन के लिए सार्वजनिक Wi-Fi से बचें।",

        accessHeading: "ऑनलाइन सेवाओं तक कैसे पहुँचें",

        access1: "आधिकारिक सरकारी पोर्टल पर जाएँ।",
        access2: "आवश्यक होने पर खाता बनाएँ।",
        access3: "सुरक्षित रूप से लॉगिन करें।",
        access4: "वांछित सेवा चुनें।",
        access5: "दस्तावेज़ और आवेदन विवरण जमा करें।",
        access6: "आवेदन की स्थिति ऑनलाइन ट्रैक करें।",

        feedbackHeading: "प्रतिक्रिया",
        namePlaceholder: "आपका नाम",
        emailPlaceholder: "आपका ईमेल",
        feedbackPlaceholder: "आपकी प्रतिक्रिया",
        submitText: "जमा करें",
        cardAadhaar: "आधार सेवाएं",
        cardPan: "पैन कार्ड सेवाएं",
        cardPassport: "पासपोर्ट सेवाएं",
        cardBill: "ऑनलाइन बिल भुगतान",
        cardCert: "सरकारी प्रमाणपत्र",
        cardTax: "ऑनलाइन कर दाखिला",
        cardLand: "डिजिटल भूमि अभिलेख",
        serviceHeading: "सेवा विवरण",
        serviceText: "विवरण देखने के लिए ऊपर किसी सेवा पर क्लिक करें।",
    },

    te: {
        navHome: "హోమ్",
        navObjectives: "లక్ష్యాలు",
        navAbout: "గురించి",
        navAwareness: "అవగాహన",
        title: "ఈ-గవర్నమెంట్ సేవల అవగాహన మరియు వినియోగం",
        subtitle: "డిజిటల్ పాలన మరియు ప్రజా అవగాహనపై ఒక ప్రాజెక్ట్",
        homeHeading: "హోమ్",
        homePara1: "ఈ-గవర్నమెంట్ అనగా ప్రభుత్వ సంస్థలు సేవలను అందించడానికి, సమాచారాన్ని పంచుకోవడానికి మరియు పౌరులతో ఆన్‌లైన్‌లో పరస్పర చర్య చేయడానికి సమాచార మరియు కమ్యూనికేషన్ సాంకేతికతలను ఉపయోగించడం.",
        objHeading: "అధ్యయన లక్ష్యాలు",
        obj1: "ఈ-గవర్నమెంట్ సేవల భావనను అర్థం చేసుకోవడం.",
        obj2: "డిజిటల్ సేవలపై పౌరులలో అవగాహన కల్పించడం.",
        obj3: "ఆన్‌లైన్ ప్రభుత్వ వేదికల ప్రయోజనాలను గుర్తించడం.",
        obj4: "ప్రజలను ప్రభుత్వ సేవలను ఆన్‌లైన్‌లో ఉపయోగించేందుకు ప్రోత్సహించడం.",
        obj5: "పాలనలో పారదర్శకత మరియు సామర్థ్యాన్ని ప్రోత్సహించడం.",
        aboutHeading: "ఈ-గవర్నమెంట్ సేవల గురించి",
        aboutText: "వివరాలను చూడటానికి క్రింది సేవపై క్లిక్ చేయండి:",
        awarenessHeading: "అవగాహన విభాగం",
        benefitsHeading: "ఈ-గవర్నమెంట్ సేవల ప్రయోజనాలు",

        benefit1: "24/7 సేవల అందుబాటు",
        benefit2: "తక్కువ పేపర్‌వర్క్",
        benefit3: "సమయ పొదుపు",
        benefit4: "ఎక్కువ పారదర్శకత",
        benefit5: "త్వరిత దరఖాస్తు ప్రాసెసింగ్",
        benefit6: "మెరుగైన పౌర సంతృప్తి",
        securityHeading: "భద్రతా సూచనలు",

        security1: "బలమైన పాస్‌వర్డ్‌లను ఉపయోగించండి.",
        security2: "OTP ని ఎవరితోనూ పంచుకోకండి.",
        security3: "అధికారిక ప్రభుత్వ వెబ్‌సైట్లను మాత్రమే ఉపయోగించండి.",
        security4: "మీ పరికరాలను నవీకరించండి.",
        security5: "సున్నితమైన లావాదేవీల కోసం పబ్లిక్ Wi-Fi ను ఉపయోగించవద్దు.",

        accessHeading: "ఆన్‌లైన్ సేవలను ఎలా పొందాలి",

        access1: "అధికారిక ప్రభుత్వ పోర్టల్‌ను సందర్శించండి.",
        access2: "అవసరమైతే ఖాతా సృష్టించండి.",
        access3: "సురక్షితంగా లాగిన్ అవ్వండి.",
        access4: "కావలసిన సేవను ఎంచుకోండి.",
        access5: "పత్రాలు మరియు దరఖాస్తు వివరాలను సమర్పించండి.",
        access6: "దరఖాస్తు స్థితిని ఆన్‌లైన్‌లో ట్రాక్ చేయండి.",

        feedbackHeading: "అభిప్రాయం",
        namePlaceholder: "మీ పేరు",
        emailPlaceholder: "మీ ఇమెయిల్",
        feedbackPlaceholder: "మీ అభిప్రాయం",
        submitText: "సమర్పించండి",
        cardAadhaar: "ఆధార్ సేవలు",
        cardPan: "పాన్ కార్డ్ సేవలు",
        cardPassport: "పాస్‌పోర్ట్ సేవలు",
        cardBill: "ఆన్‌లైన్ బిల్లు చెల్లింపులు",
        cardCert: "ప్రభుత్వ ధృవపత్రాలు",
        cardTax: "ఆన్‌లైన్ పన్ను దాఖలు",
        cardLand: "డిజిటల్ భూ రికార్డులు",
        serviceHeading: "సేవ వివరాలు",
        serviceText: "వివరాలను చూడటానికి పై సేవపై క్లిక్ చేయండి.",
    }

};
function changeLanguage() {
    let lang = document.getElementById("language").value;

    console.log("Language changed to:", lang);
    console.log(translations[lang].awarenessHeading);

    document.getElementById("title").innerText =
        translations[lang].title;

    document.getElementById("subtitle").innerText =
        translations[lang].subtitle;

    document.getElementById("homeHeading").innerText =
        translations[lang].homeHeading;

    document.getElementById("homePara1").innerText =
        translations[lang].homePara1;

     document.getElementById("objHeading").innerText =
    translations[lang].objHeading;

     document.getElementById("obj1").innerText =
        translations[lang].obj1;

    document.getElementById("obj2").innerText =
        translations[lang].obj2;

    document.getElementById("obj3").innerText =
          translations[lang].obj3;

    document.getElementById("obj4").innerText =
         translations[lang].obj4;

    document.getElementById("obj5").innerText =
         translations[lang].obj5;  
    document.getElementById("navHome").innerText =
         translations[lang].navHome;

    document.getElementById("navObjectives").innerText =
         translations[lang].navObjectives;

    document.getElementById("navAbout").innerText =
         translations[lang].navAbout;
    console.log(document.getElementById("awarenessHeading"));
    document.getElementById("navAwareness").innerText =
         translations[lang].navAwareness; 

    document.getElementById("aboutHeading").innerText =
         translations[lang].aboutHeading;

    document.getElementById("aboutText").innerText =
         translations[lang].aboutText; 

    document.getElementById("awarenessHeading").innerText =
         translations[lang].awarenessHeading;
    
    document.getElementById("benefitsHeading").innerText =
        translations[lang].benefitsHeading;

    document.getElementById("benefit1").innerText =
        translations[lang].benefit1;

    document.getElementById("benefit2").innerText =
        translations[lang].benefit2;

    document.getElementById("benefit3").innerText =
        translations[lang].benefit3;

    document.getElementById("benefit4").innerText =
        translations[lang].benefit4;

    document.getElementById("benefit5").innerText =
        translations[lang].benefit5;

    document.getElementById("benefit6").innerText =
        translations[lang].benefit6;
    document.getElementById("securityHeading").innerText = translations[lang].securityHeading;

    document.getElementById("security1").innerText = translations[lang].security1;
    document.getElementById("security2").innerText = translations[lang].security2;
    document.getElementById("security3").innerText = translations[lang].security3;
    document.getElementById("security4").innerText = translations[lang].security4;
    document.getElementById("security5").innerText = translations[lang].security5;

    document.getElementById("accessHeading").innerText = translations[lang].accessHeading;

    document.getElementById("access1").innerText = translations[lang].access1;
    document.getElementById("access2").innerText = translations[lang].access2;
    document.getElementById("access3").innerText = translations[lang].access3;
    document.getElementById("access4").innerText = translations[lang].access4;
    document.getElementById("access5").innerText = translations[lang].access5;
    document.getElementById("access6").innerText = translations[lang].access6;

    document.getElementById("feedbackHeading").innerText = translations[lang].feedbackHeading;

    document.getElementById("nameInput").placeholder = translations[lang].namePlaceholder;
    document.getElementById("emailInput").placeholder = translations[lang].emailPlaceholder;
    document.getElementById("feedbackInput").placeholder = translations[lang].feedbackPlaceholder;

    document.getElementById("submitBtn").innerText = translations[lang].submitText;  
    
    document.getElementById("cardAadhaar").innerText = translations[lang].cardAadhaar;
    document.getElementById("cardPan").innerText = translations[lang].cardPan;
    document.getElementById("cardPassport").innerText = translations[lang].cardPassport;
    document.getElementById("cardBill").innerText = translations[lang].cardBill;
    document.getElementById("cardCert").innerText = translations[lang].cardCert;
    document.getElementById("cardTax").innerText = translations[lang].cardTax;
    document.getElementById("cardLand").innerText = translations[lang].cardLand;

    document.getElementById("serviceHeading").innerText =
         translations[lang].serviceHeading;

    document.getElementById("serviceText").innerText =
         translations[lang].serviceText;

         

}
