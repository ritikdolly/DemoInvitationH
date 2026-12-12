# पारंपरिक भारतीय विवाह निमंत्रण – Digital Hindi Wedding Invitation

आयुष शर्मा एवं काव्या वर्मा के शुभ विवाह समारोह के लिए निर्मित एक भव्य, पारंपरिक एवं पूर्णतः हिंदी (देवनागरी) डिजिटल विवाह निमंत्रण वेबसाइट।

## परियोजना संरचना (Project Structure)

```text
wedding-hindi/
├── index.html          # मुख्य हिंदी निमंत्रण पृष्ठ
├── css/
│   └── style.css       # शाही मैरून, सुनहरा और पारंपरिक बॉर्डर स्टाइल
├── js/
│   └── script.js       # WEDDING_CONFIG, GSAP एनीमेशन, उलटी गिनती, गैलरी और RSVP
├── assets/
│   ├── images/         # महल की पृष्ठभूमि, वर-वधू चित्र, विवाह स्थल एवं गैलरी दृश्य
│   ├── fonts/          # देवनागरी फ़ॉन्ट निर्देशिका (Google Fonts के साथ एकीकृत)
│   ├── music/          # पारंपरिक भोजपुरी विवाह लोक धुन (bhojpuri-vivah-dhun.wav)
│   └── decorations/    # गणेश जी, कलश, तोरण, मंडला, मोरपंख और ज़री बॉर्डर SVG
└── README.md
```

## विवरण बदलने की विधि (Configuration)

सभी विवाह विवरण `js/script.js` में `WEDDING_CONFIG` ऑब्जेक्ट में रखे गए हैं:
- `groomName` एवं `brideName`
- `familyDetails` (वर पक्ष एवं वधू पक्ष)
- `events` (हल्दी, मेहंदी, संगीत, शुभ विवाह, आशीर्वाद समारोह)
- `countdownTargetISO` (`2027-02-15T19:00:00+05:30`)
- `journeyMilestones`, `galleryImages`, एवं `weddingVenue`

इन्हें बदलते ही पूरी वेबसाइट के विवरण स्वतः अद्यतन हो जाते हैं।
