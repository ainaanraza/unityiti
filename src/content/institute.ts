// All institutional content lives here, in both languages.
// `pending: true` marks a fact the institute has not confirmed yet; the UI shows it
// as "to be confirmed" instead of inventing a value. Replace the value and drop the flag.
export type Bi = { en: string; hi: string };

export type Fact = { value: Bi; pending?: boolean };
const tbc = (en = 'To be confirmed', hi = 'ऑफिस से कन्फर्म होगा'): Fact => ({ value: { en, hi }, pending: true });

export const institute = {
  name: { en: 'Unity Private Industrial Training Institute', hi: 'यूनिटी प्राइवेट आई.टी.आई. (ITI)' },
  shortName: { en: 'Unity ITI', hi: 'यूनिटी आई.टी.आई.' },
  city: { en: 'Lucknow', hi: 'लखनऊ' },
  established: 1995,
  society: { en: 'Tauheedul Muslimeen Trust Foundation Society', hi: 'तौहीदुल मुस्लिमीन ट्रस्ट फाउंडेशन सोसाइटी' },
  affiliation: { en: 'National Council for Vocational Training (NCVT), Government of India', hi: 'NCVT (नेशनल काउंसिल फॉर वोकेशनल ट्रेनिंग), भारत सरकार' },
  affiliationShort: { en: 'Affiliated to NCVT, Govt. of India', hi: 'NCVT, भारत सरकार से मान्यता प्राप्त' },
  ministry: { en: 'DGT, Ministry of Skill Development & Entrepreneurship', hi: 'DGT, कौशल विकास एवं उद्यमिता मंत्रालय' },
  type: { en: 'Private ITI · Status: Active', hi: 'प्राइवेट आई.टी.आई. · स्टेटस: एक्टिव' },
  itiCode: '1198',
  misCode: 'PR09000553',
  misVerifyUrl: 'https://www.ncvtmis.gov.in/Pages/ITI/Search.aspx',
  address: {
    en: 'Unity College Campus, Husainabad, Lucknow, Uttar Pradesh 226003',
    hi: 'यूनिटी कॉलेज कैंपस, हुसैनाबाद, लखनऊ, उत्तर प्रदेश 226003',
  },
  landmark: { en: 'Near Jama Masjid, Husainabad', hi: 'जामा मस्जिद के निकट, हुसैनाबाद' },
  // Google Maps listing "UNITY ITI, LUCKNOW" (place 0x399bfdfc463d6723:0x3ea4b78ff48ef812)
  mapUrl: 'https://maps.google.com/?cid=4513934555443296274',
  mapEmbed: 'https://maps.google.com/maps?q=26.872138,80.9022145&z=17&output=embed',
  hours: { en: 'Working days, 10:00 AM – 4:30 PM', hi: 'वर्किंग डेज़, सुबह 10:00 – शाम 4:30 बजे' },
  session: '2026–27',
  phone: { value: { en: '+91 75228 26222, +91 77528 02281', hi: '+91 75228 26222, +91 77528 02281' } } as Fact,
  phones: ['+917522826222', '+917752802281'],
  email: { value: { en: 'uitioffice@gmail.com', hi: 'uitioffice@gmail.com' } } as Fact,
  emailAddress: 'uitioffice@gmail.com',
  rooms: 30,
  dgetFile: 'DGET-6/24/6/96-TC',
  minority: { en: 'Minority Educational Institution status, Government of India', hi: 'भारत सरकार द्वारा अल्पसंख्यक शैक्षणिक संस्थान का दर्जा' },
  nielit: { en: 'Accredited institute with NIELIT, Ministry of Electronics & IT, Government of India', hi: 'NIELIT, इलेक्ट्रॉनिकी एवं सूचना प्रौद्योगिकी मंत्रालय, भारत सरकार से मान्यता प्राप्त संस्थान' },
  prospectusUrl: '/downloads/prospectus.pdf',
  sessionDates: { en: 'NCVT session runs from 1 August to July of the following year', hi: 'NCVT सत्र 1 अगस्त से अगले वर्ष जुलाई तक चलता है' },
};

export type Course = {
  slug: string;
  code: string; // short register code shown beside the course
  name: Bi;
  years: 1 | 2;
  category: 'engineering' | 'non-engineering';
  eligibility: Bi;
  summary: Bi;
  learn: Bi[];
  careers: Bi[];
  ncvtCode: string; // NCVT course code, as published by the institute
  units: string;
  seats: Fact;
  fee: Fact;
};

const tenthSciMaths: Bi = {
  en: 'Class 10 pass with Science and Mathematics',
  hi: '10वीं पास (साइंस और मैथ्स के साथ)',
};

export const courses: Course[] = [
  {
    slug: 'electrician',
    code: 'ELC',
    name: { en: 'Electrician', hi: 'इलेक्ट्रीशियन' },
    years: 2,
    category: 'engineering',
    eligibility: tenthSciMaths,
    summary: {
      en: 'House and industrial wiring, motors, transformers and electrical safety, learnt on live workshop boards.',
      hi: 'घर और फैक्ट्री की वायरिंग, मोटर, ट्रांसफार्मर और सेफ्टी — वर्कशॉप में असली बोर्ड पर प्रैक्टिकल ट्रेनिंग।',
    },
    learn: [
      { en: 'Domestic and industrial wiring', hi: 'घरेलू एवं औद्योगिक वायरिंग' },
      { en: 'AC/DC machines and transformers', hi: 'AC/DC मशीनें एवं ट्रांसफार्मर' },
      { en: 'Testing, earthing and safety practice', hi: 'परीक्षण, अर्थिंग एवं सुरक्षा' },
      { en: 'Solar and basic electronics', hi: 'सोलर एवं बेसिक इलेक्ट्रॉनिक्स' },
    ],
    careers: [
      { en: 'Electrician in industry or construction', hi: 'उद्योग या निर्माण क्षेत्र में इलेक्ट्रीशियन' },
      { en: 'Apprenticeship under the Apprentices Act', hi: 'अप्रेंटिस अधिनियम के अंतर्गत अप्रेंटिसशिप' },
      { en: 'Licensed wiring contractor / self-employment', hi: 'लाइसेंसधारी वायरिंग ठेकेदार / स्वरोज़गार' },
    ],
    ncvtCode: '0442',
    units: '2 + 1',
    seats: { value: { en: '60 seats (1st shift)', hi: '60 सीटें (1st शिफ्ट)' } },
    fee: tbc(),
  },
  {
    slug: 'draughtsman-civil',
    code: 'DMC',
    name: { en: 'Draughtsman (Civil)', hi: 'ड्राफ्ट्समैन (सिविल)' },
    years: 2,
    category: 'engineering',
    eligibility: tenthSciMaths,
    summary: {
      en: 'Building drawings, site plans, estimating and CAD drafting for construction work.',
      hi: 'भवन ड्रॉइंग, साइट प्लान, एस्टिमेटिंग और निर्माण कार्य हेतु CAD ड्राफ्टिंग।',
    },
    learn: [
      { en: 'Engineering and building drawing', hi: 'इंजीनियरिंग एवं भवन ड्रॉइंग' },
      { en: 'Surveying and levelling', hi: 'सर्वेक्षण एवं लेवलिंग' },
      { en: 'Estimating and costing', hi: 'एस्टिमेटिंग एवं कॉस्टिंग' },
      { en: 'Computer-aided drafting (CAD)', hi: 'कंप्यूटर-एडेड ड्राफ्टिंग (CAD)' },
    ],
    careers: [
      { en: 'Draughtsman with builders and architects', hi: 'बिल्डर एवं आर्किटेक्ट के साथ ड्राफ्ट्समैन' },
      { en: 'Site and survey assistant', hi: 'साइट एवं सर्वे सहायक' },
      { en: 'Apprenticeship in public works', hi: 'लोक निर्माण विभागों में अप्रेंटिसशिप' },
    ],
    ncvtCode: '0991',
    units: '2 + 2',
    seats: { value: { en: '84 seats (1st shift)', hi: '84 सीटें (1st शिफ्ट)' } },
    fee: tbc(),
  },
  {
    slug: 'mechanic-rac',
    code: 'RAC',
    name: { en: 'Refrigeration & Air Conditioning Technician', hi: 'रेफ्रिजरेशन एवं एयर कंडीशनिंग तकनीशियन' },
    years: 2,
    category: 'engineering',
    eligibility: tenthSciMaths,
    summary: {
      en: 'Installing, servicing and repairing refrigerators, split and window ACs and cold-chain equipment. The centre has trained RAC students under the HIDECOR and NCCOPP programmes since 2003.',
      hi: 'फ्रिज, स्प्लिट व विंडो AC और कोल्ड-चेन उपकरणों की स्थापना, सर्विसिंग और मरम्मत। 2003 से केंद्र HIDECOR एवं NCCOPP कार्यक्रमों के अंतर्गत RAC प्रशिक्षण देता है।',
    },
    learn: [
      { en: 'Refrigeration cycle and refrigerants', hi: 'रेफ्रिजरेशन चक्र एवं रेफ्रिजरेंट' },
      { en: 'Brazing, flaring and gas charging', hi: 'ब्रेज़िंग, फ्लेयरिंग एवं गैस चार्जिंग' },
      { en: 'AC installation and fault finding', hi: 'AC स्थापना एवं दोष निवारण' },
      { en: 'Electrical controls and compressors', hi: 'विद्युत नियंत्रण एवं कंप्रेसर' },
    ],
    careers: [
      { en: 'AC and refrigeration technician', hi: 'AC एवं रेफ्रिजरेशन तकनीशियन' },
      { en: 'Service engineer with brands and dealers', hi: 'कंपनियों व डीलरों के साथ सर्विस तकनीशियन' },
      { en: 'Own repair and service shop', hi: 'स्वयं की मरम्मत एवं सर्विस दुकान' },
    ],
    ncvtCode: '0998',
    units: '1 + 1',
    seats: { value: { en: '42 seats (1st shift)', hi: '42 सीटें (1st शिफ्ट)' } },
    fee: tbc(),
  },
  {
    slug: 'copa',
    code: 'COPA',
    name: { en: 'Computer Operator & Programming Assistant (COPA)', hi: 'कंप्यूटर ऑपरेटर एवं प्रोग्रामिंग असिस्टेंट (COPA)' },
    years: 1,
    category: 'non-engineering',
    eligibility: { en: 'Class 10 pass', hi: '10वीं पास' },
    summary: {
      en: 'Office software, data entry, networking basics, web pages and introductory programming.',
      hi: 'ऑफिस सॉफ्टवेयर, डेटा एंट्री, नेटवर्किंग की मूल बातें, वेब पेज और प्रारंभिक प्रोग्रामिंग।',
    },
    learn: [
      { en: 'Operating systems and office suites', hi: 'ऑपरेटिंग सिस्टम एवं ऑफिस सॉफ्टवेयर' },
      { en: 'Hindi and English typing, data entry', hi: 'हिंदी व अंग्रेज़ी टाइपिंग, डेटा एंट्री' },
      { en: 'Networking and internet basics', hi: 'नेटवर्किंग एवं इंटरनेट की मूल बातें' },
      { en: 'HTML, spreadsheets and basic programming', hi: 'HTML, स्प्रेडशीट एवं बेसिक प्रोग्रामिंग' },
    ],
    careers: [
      { en: 'Computer operator and data-entry roles', hi: 'कंप्यूटर ऑपरेटर एवं डेटा एंट्री' },
      { en: 'Office and front-desk assistant', hi: 'कार्यालय एवं फ्रंट-डेस्क सहायक' },
      { en: 'Cyber café or DTP work', hi: 'साइबर कैफ़े या DTP कार्य' },
    ],
    ncvtCode: '0421',
    units: '1',
    seats: { value: { en: '24 seats (1st shift)', hi: '24 सीटें (1st शिफ्ट)' } },
    fee: tbc(),
  },
  {
    slug: 'sewing-technology',
    code: 'SWT',
    name: { en: 'Sewing Technology', hi: 'सिलाई प्रौद्योगिकी' },
    years: 1,
    category: 'non-engineering',
    eligibility: { en: 'Class 10 pass', hi: '10वीं पास' },
    summary: {
      en: 'Pattern making, cutting and stitching of garments on domestic and industrial machines.',
      hi: 'घरेलू एवं औद्योगिक मशीनों पर पैटर्न बनाना, कटिंग और वस्त्रों की सिलाई।',
    },
    learn: [
      { en: 'Measurement, drafting and pattern making', hi: 'नाप, ड्राफ्टिंग एवं पैटर्न बनाना' },
      { en: 'Cutting and garment construction', hi: 'कटिंग एवं परिधान निर्माण' },
      { en: 'Industrial sewing machine operation', hi: 'औद्योगिक सिलाई मशीन संचालन' },
      { en: 'Finishing and quality checks', hi: 'फिनिशिंग एवं गुणवत्ता जाँच' },
    ],
    careers: [
      { en: 'Tailor or machine operator in garment units', hi: 'गारमेंट इकाइयों में टेलर या मशीन ऑपरेटर' },
      { en: 'Boutique and alteration work', hi: 'बुटीक एवं ऑल्टरेशन कार्य' },
      { en: 'Home-based tailoring business', hi: 'घर से सिलाई व्यवसाय' },
    ],
    ncvtCode: '0554',
    units: '1',
    seats: { value: { en: '20 seats (1st shift)', hi: '20 सीटें (1st शिफ्ट)' } },
    fee: tbc(),
  },
  {
    slug: 'basic-cosmetology',
    code: 'COS',
    name: { en: 'Basic Cosmetology', hi: 'बेसिक कॉस्मेटोलॉजी' },
    years: 1,
    category: 'non-engineering',
    eligibility: { en: 'Class 10 pass', hi: '10वीं पास' },
    summary: {
      en: 'Skin, hair and nail care, make-up and salon hygiene, practised in a working salon setting.',
      hi: 'त्वचा, बाल व नाखून की देखभाल, मेकअप और सैलून स्वच्छता का सैलून जैसे वातावरण में अभ्यास।',
    },
    learn: [
      { en: 'Skin care and facials', hi: 'त्वचा देखभाल एवं फेशियल' },
      { en: 'Hair cutting, styling and treatment', hi: 'हेयर कटिंग, स्टाइलिंग एवं ट्रीटमेंट' },
      { en: 'Make-up and bridal dressing', hi: 'मेकअप एवं ब्राइडल सज्जा' },
      { en: 'Salon hygiene and client care', hi: 'सैलून स्वच्छता एवं ग्राहक सेवा' },
    ],
    careers: [
      { en: 'Beautician in salons and spas', hi: 'सैलून एवं स्पा में ब्यूटीशियन' },
      { en: 'Make-up artist', hi: 'मेकअप आर्टिस्ट' },
      { en: 'Own beauty parlour', hi: 'स्वयं का ब्यूटी पार्लर' },
    ],
    ncvtCode: '0409',
    units: '1',
    seats: { value: { en: '24 seats (1st shift)', hi: '24 सीटें (1st शिफ्ट)' } },
    fee: tbc(),
  },
];

export type ShortCourse = { name: Bi; months: number };
export type CourseGroup = { id: string; title: Bi; note?: Bi; courses: ShortCourse[] };

const m = (en: string, hi: string, months: number): ShortCourse => ({ name: { en, hi }, months });

export const courseGroups: CourseGroup[] = [
  {
    id: 'computer',
    title: { en: 'Computer courses', hi: 'कंप्यूटर कोर्स' },
    courses: [
      m('Tally (latest version)', 'टैली (नवीनतम संस्करण)', 3),
      m('Office Automation', 'ऑफिस ऑटोमेशन', 3),
      m('Course on Computer Concepts (CCC)', 'कोर्स ऑन कंप्यूटर कॉन्सेप्ट्स (CCC)', 3),
      m('Desktop Publishing (DTP)', 'डेस्कटॉप पब्लिशिंग (DTP)', 3),
      m('C / C++ / Java', 'C / C++ / जावा', 2),
      m('Oracle / Developer 2000', 'ओरेकल / डेवलपर 2000', 3),
      m('AutoCAD', 'ऑटोकैड', 3),
      m('Hardware & Networking', 'हार्डवेयर एवं नेटवर्किंग', 6),
      m('Hardware & Networking (advanced)', 'हार्डवेयर एवं नेटवर्किंग (उन्नत)', 12),
      m('English / Hindi / Urdu typing', 'अंग्रेज़ी / हिंदी / उर्दू टाइपिंग', 3),
    ],
  },
  {
    id: 'other',
    title: { en: 'Fashion, beauty and skills', hi: 'फैशन, ब्यूटी एवं अन्य कौशल' },
    courses: [
      m('Fashion Designing / Dress Making', 'फैशन डिज़ाइनिंग / ड्रेस मेकिंग', 12),
      m('Fashion Designing / Dress Making (short)', 'फैशन डिज़ाइनिंग / ड्रेस मेकिंग (लघु)', 6),
      m('Beautician & Make-up Artist', 'ब्यूटीशियन एवं मेकअप आर्टिस्ट', 3),
      m('Mehndi', 'मेहंदी', 3),
      m('Spoken English & Personality Development', 'स्पोकन इंग्लिश एवं व्यक्तित्व विकास', 3),
    ],
  },
  {
    id: 'godrej',
    title: { en: 'Godrej / Disha programme', hi: 'गोदरेज / दिशा कार्यक्रम' },
    note: { en: 'Run at the Godrej Excellence Centre on campus', hi: 'परिसर स्थित गोदरेज एक्सीलेंस सेंटर में संचालित' },
    courses: [
      m('Air Conditioner repair', 'एयर कंडीशनर मरम्मत', 3),
      m('Refrigerator, washing machine & electronic appliance repair', 'फ्रिज, वॉशिंग मशीन एवं इलेक्ट्रॉनिक उपकरण मरम्मत', 6),
    ],
  },
];

export const godrejCentre = {
  title: { en: 'Godrej Excellence Centre', hi: 'गोदरेज एक्सीलेंस सेंटर' },
  body: [
    {
      en: 'A three-month course runs on campus with Godrej / Disha, for students who need work soon. You learn to repair air conditioners, refrigerators, washing machines, deep freezers, ovens and other appliances.',
      hi: 'गोदरेज / दिशा के साथ समझौता ज्ञापन (MOU) के अंतर्गत परिसर में तीन माह का कोर्स चलता है, उन विद्यार्थियों के लिए जिन्हें शीघ्र रोज़गार चाहिए। प्रशिक्षु एयर कंडीशनर, फ्रिज, वॉशिंग मशीन, डीप फ्रीज़र, ओवन एवं अन्य उपकरणों की मरम्मत सीखते हैं।',
    },
    {
      en: 'Students who finish get a Certified Technician certificate from Unity ITI and Godrej together. They can also do three months of hands-on training at an authorised Godrej service centre, with travel costs paid.',
      hi: 'सफल प्रशिक्षुओं को यूनिटी प्राइवेट आई.टी.आई. एवं गोदरेज द्वारा संयुक्त रूप से सर्टिफाइड टेक्नीशियन प्रमाणपत्र दिया जाता है, और वे गोदरेज के अधिकृत सर्विस सेंटरों पर तीन माह का व्यावहारिक प्रशिक्षण (आवागमन भत्ते सहित) ले सकते हैं।',
    },
  ],
};

export const admissionSteps: { title: Bi; body: Bi }[] = [
  {
    title: { en: 'Pick up the form and prospectus', hi: 'फ़ॉर्म और प्रॉस्पेक्टस लें' },
    body: { en: 'Take the prospectus and admission form from the office for ₹500, or download the form and pay ₹500 by NEFT. The office is open on working days, 10:00 AM to 4:30 PM.', hi: 'ऑफिस से ₹500 में एडमिशन फ़ॉर्म और प्रॉस्पेक्टस लें, या फ़ॉर्म डाउनलोड करके ₹500 NEFT से जमा करें। ऑफिस टाइम: वर्किंग डेज़, सुबह 10:00 – शाम 4:30 बजे।' },
  },
  {
    title: { en: 'Submit the filled form', hi: 'भरा हुआ फ़ॉर्म जमा करें' },
    body: { en: 'Hand in the completed form at the office with photocopies of your documents.', hi: 'डॉक्यूमेंट्स की फ़ोटोकॉपी के साथ भरा हुआ फ़ॉर्म ऑफिस में जमा करें।' },
  },
  {
    title: { en: 'Interview and document check', hi: 'इंटरव्यू और डॉक्यूमेंट चेक' },
    body: { en: 'You come for an interview on the dates the Principal sets. Your admission is confirmed once your documents and certificates are checked.', hi: 'प्रिंसिपल सर की तय की गई डेट पर इंटरव्यू होगा। डॉक्यूमेंट्स और सर्टिफिकेट चेक होने के बाद एडमिशन कन्फर्म हो जाता है।' },
  },
  {
    title: { en: 'Fee and fitness certificate', hi: 'फीस और फ़िटनेस सर्टिफिकेट' },
    body: { en: 'Pay the admission fee and ₹500 refundable deposit, and bring a medical fitness certificate from a registered doctor.', hi: 'एडमिशन फीस और ₹500 रिफंडेबल कॉशन मनी जमा करें, और किसी रजिस्टर्ड डॉक्टर का मेडिकल फ़िटनेस सर्टिफिकेट लाएँ।' },
  },
  {
    title: { en: 'Training begins on 1 August', hi: '1 अगस्त से ट्रेनिंग शुरू' },
    body: { en: 'The NCVT session starts on 1 August and ends in July of the next year. It finishes with the All India Trade Test.', hi: 'NCVT सेशन 1 अगस्त से शुरू होकर अगले साल जुलाई में खत्म होता है, और अंत में ऑल इंडिया ट्रेड टेस्ट (परीक्षा) होता है।' },
  },
];

export const documents: Bi[] = [
  { en: 'Class 10 marksheet and certificate', hi: '10वीं की मार्कशीट और सर्टिफिकेट' },
  { en: 'Transfer certificate (TC) from last school', hi: 'पिछले स्कूल की TC (Transfer Certificate)' },
  { en: 'Aadhaar card', hi: 'आधार कार्ड' },
  { en: 'Recent passport-size photographs', hi: 'लेटेस्ट पासपोर्ट साइज़ फ़ोटो' },
  { en: 'Caste and income certificates, if applicable', hi: 'जाति और आय प्रमाणपत्र (अगर लागू हो)' },
  { en: 'Medical fitness certificate (after selection)', hi: 'मेडिकल फ़िटनेस सर्टिफिकेट (सेलेक्शन के बाद)' },
];

export const admissionRules: { title: Bi; body: Bi }[] = [
  { title: { en: 'Age', hi: 'आयु' }, body: { en: 'You must be at least 14 on the day of admission. There is no upper age limit for NCVT courses.', hi: 'प्रवेश की तिथि पर न्यूनतम 14 वर्ष। NCVT कोर्स के लिए कोई अधिकतम आयु सीमा नहीं है।' } },
  { title: { en: 'Attendance', hi: 'उपस्थिति' }, body: { en: 'You need 80% attendance to sit the NCVT All India Trade Test. If you stay away for ten days without telling us, your name may be removed.', hi: 'NCVT अखिल भारतीय व्यवसाय परीक्षा में बैठने के लिए 80% उपस्थिति आवश्यक है। बिना सूचना 10 दिन अनुपस्थित रहने पर नाम काट दिया जाता है।' } },
  { title: { en: 'Uniform and ID card', hi: 'वर्दी एवं पहचान पत्र' }, body: { en: 'Needed for all NCVT students. Men: light blue shirt, black trousers. Women: light blue jumper, white shalwar and dupatta.', hi: 'सभी NCVT प्रशिक्षुओं के लिए अनिवार्य। पुरुष: हल्की नीली शर्ट, काली पैंट। महिलाएँ: हल्का नीला जम्पर, सफ़ेद सलवार एवं दुपट्टा।' } },
  { title: { en: 'Fees', hi: 'शुल्क' }, body: { en: 'Fees are paid every three months, by the 15th of the first month of that quarter. After that, a late fee of ₹50 a month applies. Fees are not refunded or transferred once paid.', hi: 'कोर्स शुल्क त्रैमासिक, प्रत्येक तिमाही के पहले महीने की 15 तारीख तक जमा होता है; उसके बाद ₹50 प्रति माह विलंब शुल्क लगता है। जमा शुल्क न वापस होता है न स्थानांतरित।' } },
  { title: { en: 'Refundable deposit', hi: 'कॉशन मनी' }, body: { en: '₹500, paid at admission and returned when you finish the course.', hi: '₹500, प्रवेश के समय जमा, प्रशिक्षण पूर्ण होने पर वापस।' } },
  { title: { en: 'Behaviour', hi: 'आचरण' }, body: { en: 'Keep your phone on silent. Tobacco, gutka and supari are not allowed on campus. Bad behaviour is not tolerated.', hi: 'मोबाइल केवल साइलेंट मोड पर; परिसर में तंबाकू, गुटखा एवं सुपारी प्रतिबंधित; दुर्व्यवहार पर शून्य सहनशीलता।' } },
];

export const vision: Bi = {
  en: 'To train skilled students who can get a good job or start their own work quickly.',
  hi: 'ऐसे स्किल्ड स्टूडेंट्स तैयार करना जो जल्दी अच्छी जॉब पा सकें या अपना खुद का काम शुरू कर सकें।',
};

export const mission: Bi[] = [
  { en: 'Our experienced teachers, led by our Principal, give step-by-step practical training so students are ready for industry work.', hi: 'हमारे अनुभवी टीचर्स, प्रिंसिपल सर के साथ मिलकर, स्टेप-बाय-स्टेप प्रैक्टिकल ट्रेनिंग देते हैं ताकि स्टूडेंट्स इंडस्ट्री के काम के लिए तैयार हों।' },
  { en: 'We prepare skilled workers for industry so more young people get good jobs and unemployment reduces.', hi: 'इंडस्ट्री के लिए स्किल्ड युवा तैयार करना ताकि ज़्यादा से ज़्यादा युवाओं को अच्छा रोज़गार मिल सके।' },
  { en: 'We help students become confident, skilled, and responsible citizens.', hi: 'स्टूडेंट्स को आत्मविश्वासी, हुनरमंद और जिम्मेदार नागरिक बनाना।' },
];

export const values: Bi[] = [
  { en: 'Integrity', hi: 'सत्यनिष्ठा' },
  { en: 'Ownership', hi: 'उत्तरदायित्व' },
  { en: 'Continuous improvement', hi: 'निरंतर सुधार' },
];

export const parentOrg = {
  name: { en: 'Tauheedul Muslimeen Trust (TMT)', hi: 'तौहीदुल मुस्लिमीन ट्रस्ट (TMT)' },
  body: [
    {
      en: 'Unity ITI runs under the Tauheedul Muslimeen Trust, which was started in 1984 under the guidance of the late Dr. S. Kalbe Sadiq, a Padma Bhushan awardee. The Trust exists to lift people up through education.',
      hi: 'यूनिटी प्राइवेट आई.टी.आई. तौहीदुल मुस्लिमीन ट्रस्ट के अंतर्गत संचालित है, जिसकी स्थापना 1984 में पद्म भूषण से सम्मानित स्व. डॉ. एस. कल्बे सादिक़ के मार्गदर्शन में दूरदर्शी समाजसेवियों ने की थी। ट्रस्ट का उद्देश्य शिक्षा के माध्यम से समाज का उत्थान है।',
    },
    {
      en: 'The Trust supports education, skill training and health care in Lucknow and across Uttar Pradesh. It also helps bright students from poor families, whatever their caste or faith.',
      hi: 'ट्रस्ट शिक्षा, व्यावसायिक प्रशिक्षण एवं स्वास्थ्य सेवा की योजनाओं को सहायता देता है, लखनऊ व प्रदेश में कई संस्थान चलाता या सहयोग करता है, और जाति-धर्म से परे वंचित वर्गों के मेधावी विद्यार्थियों की आर्थिक मदद करता है।',
    },
  ],
  registration: { en: 'Society registration no. 425', hi: 'सोसाइटी पंजीकरण संख्या 425' },
};

export type Person = { name: string; role: Bi; detail?: Bi; phone?: string; email?: string };
const r = (en: string, hi: string): Bi => ({ en, hi });

export const managingCommittee: Person[] = [
  { name: 'Mr. Karrar Asghar Zaidi', role: r('Senior Administrator', 'सीनियर एडमिनिस्ट्रेटर'), phone: '9918303001', email: 'karrar_zaidi@yahoo.co.in' },
  { name: 'Mr. S. Kalbe Mehdi', role: r('Administrator', 'एडमिनिस्ट्रेटर'), phone: '09415786695', email: 'kalbemehdi@gmail.com' },
  { name: 'Mr. S. M. Mahzar', role: r('Manager', 'मैनेजर'), phone: '9335666669', email: 'managerunitypvtiti@gmail.com' },
  { name: 'Mr. S. R. Khan', role: r('Principal', 'प्रिंसिपल'), phone: '9415545764', email: 'srkhan25@gmail.com' },
];

export type Trustee = {
  name: string;
  fatherName: string;
  role: Bi;
  address: string;
  govtId: string;
};

export const trustees: Trustee[] = [
  { name: 'Mr. Mohammad Ameer Mohd. Khan of Mahmoodabad', fatherName: 'Mr. Raja Mohd Amir Ahmad Khan', role: r('President', 'अध्यक्ष'), address: 'Mahmoodabad House, Qaiserbagh, Lucknow-226001', govtId: 'PAN: AAXPK1592J' },
  { name: 'Justice Syed Haider Abbas Raza', fatherName: 'Mr. Syed Mehdi Hasan', role: r('Vice President', 'उपाध्यक्ष'), address: '3/484, Vishwas Khand, Gomti Nagar, Lucknow', govtId: 'PAN: ALMPR5974R' },
  { name: 'Mr. Syed Rasheed Husain Rizvi', fatherName: 'Mr. Syed Mohd Suleman', role: r('Assistant Secretary', 'सहायक सचिव'), address: 'Rizvi Cottage, Napier Colony Rd, Part-II, Tahseen Ganj, Lucknow', govtId: 'PAN: BERPS3990D' },
  { name: 'Mr. S. Najmul Hasan Rizvi', fatherName: 'Mr. Abul Hasan Rizvi', role: r('Secretary', 'सचिव'), address: '450/132 A Muftiganj, Chowk, Lucknow', govtId: 'PAN: AKPPR9177C' },
  { name: 'Mr. Mohsin Ali Khan', fatherName: 'Mr. Kazim Ali Khan', role: r('Trustee', 'ट्रस्टी'), address: 'Pearl Court Apartment, Gokhul Marg, Lucknow', govtId: 'PAN: AHWPK4277G' },
  { name: 'Mr. Haseen Abbas', fatherName: 'Mr. Syed Mehdi Husain Rizvi', role: r('Trustee', 'ट्रस्टी'), address: '383/38, Chawni Hasanuddin, Noor Bari, Lucknow', govtId: 'PAN: DLOPA8387Q' },
  { name: 'Mr. Kalbe Sibtain', fatherName: 'Mr. Syed Kalbe Sadiq', role: r('Trustee', 'ट्रस्टी'), address: '37, Jauhari Mohalla, Lucknow-226003', govtId: 'PAN: AJWPS4017N' },
  { name: 'Mr. Karrar Asghar', fatherName: 'Mr. Karrar Mehdi Zaidi', role: r('Trustee', 'ट्रस्टी'), address: 'Chandralok Colony, Aliganj, Lucknow', govtId: 'PAN: AADPZ6828J' },
  { name: 'Mr. Mirza Mahmood Husain', fatherName: 'Mr. Mirza Abid Husain', role: r('Trustee', 'ट्रस्टी'), address: 'Golden Palace, Akbari Gate Crossing, Lucknow-226003', govtId: 'PAN: AAVPH8948P' },
  { name: 'Mr. Syed Safawi', fatherName: 'Mr. Syed Mohd Ilyas Safawi', role: r('Trustee', 'ट्रस्टी'), address: 'KPH-01, 10th Floor, Tower K-I, Central Park, Gurgaon', govtId: 'PAN: ACCPS0545C' },
  { name: 'Syed Ahmad Ali', fatherName: 'Mr. Syed Ali', role: r('Trustee', 'ट्रस्टी'), address: '292, Chandralok, Aliganj, Lucknow', govtId: 'PAN: ACKPA3157C' },
];

export const trustCertification: { label: Bi; value: string }[] = [
  { label: r('Society / Trust Name', 'सोसाइटी / ट्रस्ट का नाम'), value: 'Tauheedul Muslimeen Trust Foundation Society' },
  { label: r('Registration Number', 'रजिस्ट्रेशन नंबर'), value: '425' },
  { label: r('Renewal No. & Validity', 'रिन्यूअल नंबर और वैलिडिटी'), value: '523 · Valid from 14-06-2017 to 14-06-2022 (5 years)' },
  { label: r('Society PAN Number', 'सोसाइटी PAN नंबर'), value: 'AAEAT1809R' },
  { label: r('TAN Number', 'TAN नंबर'), value: 'LKNTO5204D' },
];

const inst = r('Instructor', 'इंस्ट्रक्टर');
export const teachingStaff: (Person & { qualification: string; trade: Bi; doj: string; employment: string; cti?: string })[] = [
  { name: 'Mr. S. R. Khan', role: r('Principal', 'प्रिंसिपल'), qualification: 'Diploma in Electrical & Mechanical Engg.', trade: r('Principal', 'प्रिंसिपल'), doj: '08-01-2007', employment: 'Regular', cti: 'T.T.T.I' },
  { name: 'Mr. Raes Kazim', role: r('Vice-Principal / Foreman', 'वाइस-प्रिंसिपल / फ़ोरमैन'), qualification: 'M.B.A', trade: r('Employability Skills', 'एम्प्लॉयबिलिटी स्किल्स'), doj: '01-01-2021', employment: 'Regular' },
  { name: 'Mr. Syed Mohammad Eeshan', role: inst, qualification: 'ITI + Diploma in Civil', trade: r('Draughtsman (Civil)', 'ड्राफ्ट्समैन (सिविल)'), doj: '14-01-2016', employment: 'Regular' },
  { name: 'Miss Rupanshi Priyadarshini', role: inst, qualification: 'CITS + Diploma in Civil Engg.', trade: r('Draughtsman (Civil)', 'ड्राफ्ट्समैन (सिविल)'), doj: '12-09-2025', employment: 'Regular' },
  { name: 'Mr. S. Zaigham Abbas', role: inst, qualification: 'ITI in Electrician', trade: r('Electrician', 'इलेक्ट्रीशियन'), doj: '22-09-2012', employment: 'Regular' },
  { name: 'Mr. Bashar Khan', role: inst, qualification: 'Diploma in Electrical Engineering', trade: r('Electrician', 'इलेक्ट्रीशियन'), doj: '02-12-2024', employment: 'Regular' },
  { name: 'Mr. Jabir Khan Warsi', role: inst, qualification: 'B.Tech (Mechanical)', trade: r('RAC Technician', 'RAC तकनीशियन'), doj: '01-05-2024', employment: 'Regular' },
  { name: 'Mr. Najaf Abdee', role: inst, qualification: 'ITI + Graduation', trade: r('RAC Technician', 'RAC तकनीशियन'), doj: '01-04-2022', employment: 'Regular', cti: 'C.T.I' },
  { name: 'Mrs. Zeba Qidwai', role: inst, qualification: 'ITI in Sewing', trade: r('Sewing Technology', 'सिलाई टेक्नोलॉजी'), doj: '18-09-2017', employment: 'Regular', cti: 'C.T.I' },
  { name: 'Mrs. Iram Parveen', role: inst, qualification: 'ITI in Sewing / Data Entry / Cosmetology', trade: r('Cutting & Sewing', 'कटिंग और सिलाई'), doj: '14-08-2003', employment: 'Regular' },
  { name: 'Mrs. Savita Srivastava', role: inst, qualification: 'M.C.A', trade: r('COPA', 'COPA'), doj: '08-04-2019', employment: 'Regular' },
  { name: 'Mrs. Nidhi Verma', role: inst, qualification: 'ITI & CITS in Cosmetology', trade: r('Cosmetology', 'कॉस्मेटोलॉजी'), doj: '02-04-2024', employment: 'Regular', cti: 'C.T.I' },
  { name: 'Mrs. Momina Raza', role: r('Trainer', 'ट्रेनर'), qualification: 'Diploma in Fashion Designing', trade: r('Fashion Designing', 'फैशन डिज़ाइनिंग'), doj: '18-05-2015', employment: 'Regular', cti: 'C.T.I' },
  { name: 'Mr. Mansoor Rizvi', role: inst, qualification: 'B.Sc Computer Science', trade: r('Computer Hardware', 'कंप्यूटर हार्डवेयर'), doj: '11-02-2008', employment: 'Regular' },
  { name: 'Mr. Hifazat Husain', role: inst, qualification: 'MBA', trade: r('Tally / Data Entry', 'टैली / डेटा एंट्री'), doj: '07-08-2012', employment: 'Regular' },
  { name: 'Mrs. Zartaj Fatima', role: inst, qualification: 'BCA, ITI Data Entry', trade: r('Short Term Computer', 'शॉर्ट-टर्म कंप्यूटर'), doj: '31-07-2010', employment: 'Regular' },
  { name: 'Mr. S. Tariq Raza Rizvi', role: inst, qualification: 'Diploma Mechanical Engg.', trade: r('Maths & Workshop', 'मैथ्स और वर्कशॉप'), doj: '14-09-2015', employment: 'Regular' },
  { name: 'Mr. Haseen Malik', role: r('Trainer', 'ट्रेनर'), qualification: 'ITI', trade: r('Godrej Course', 'गोदरेज कोर्स'), doj: '01-09-2018', employment: 'Regular' },
];

export const officeStaff: (Person & { qualification: string; dept: Bi; doj: string; employment: string })[] = [
  { name: 'Mr. S. M. Mahzar', role: r('Manager', 'मैनेजर'), qualification: 'B.Sc, LL.B', dept: r('Management', 'मैनेजमेंट'), doj: '16-04-2008', employment: 'Regular' },
  { name: 'Mrs. Mehdi Begum', role: r('Office Superintendent', 'ऑफिस सुपरिंटेंडेंट'), qualification: 'Hindi Stenography', dept: r('Office Work', 'ऑफिस वर्क'), doj: '10-09-1995', employment: 'Regular' },
  { name: 'Mrs. Shabi Zehra', role: r('Counselor', 'काउंसलर'), qualification: 'B.Sc IT + Multiple ITI', dept: r('Admissions', 'एडमिशन'), doj: '24-04-2008', employment: 'Regular' },
  { name: 'Mrs. Marzia Zaidi', role: r('Librarian', 'लाइब्रेरियन'), qualification: 'Graduation', dept: r('Library', 'लाइब्रेरी'), doj: '14-12-2021', employment: 'Regular' },
  { name: 'Mr. Shamsul Hasan', role: r('Assistant Clerk', 'असिस्टेंट क्लर्क'), qualification: 'ITI Data Entry', dept: r('Office Work', 'ऑफिस वर्क'), doj: '07-07-2005', employment: 'Regular' },
  { name: 'Mr. Sajjad Haider', role: r('Accountant', 'अकाउंटेंट'), qualification: 'Intermediate, DTP', dept: r('Accounts', 'अकाउंट्स'), doj: '09-05-2018', employment: 'Regular' },
  { name: 'Mr. Mohd Amir', role: r('Accountant', 'अकाउंटेंट'), qualification: 'B.Com, LL.B', dept: r('Accounts', 'अकाउंट्स'), doj: '05-06-2015', employment: 'Regular' },
  { name: 'Mr. Wasi Agha', role: r('LDC', 'LDC'), qualification: 'Graduation', dept: r('Supporting', 'सपोर्टिंग'), doj: '01-06-2012', employment: 'Regular' },
];

export const supportStaff: (Person & { doj: string })[] = [
  { name: 'Mr. Ateeq Ahmad', role: r('Peon', 'प्यून'), doj: '13-09-2013' },
  { name: 'Mr. Sarkar Husain', role: r('Peon', 'प्यून'), doj: '01-09-2022' },
  { name: 'Mrs. Shabnam', role: r('Peon', 'प्यून'), doj: '01-06-2024' },
  { name: 'Mr. Ram Saxena', role: r('Driver', 'ड्राइवर'), doj: '01-10-2009' },
  { name: 'Ms. Rukhsana', role: r('Aaya', 'आया'), doj: '09-10-2018' },
  { name: 'Mrs. Sunita', role: r('Safai Karamchari', 'सफाई कर्मचारी'), doj: '15-02-2020' },
  { name: 'Ms. Kiran', role: r('Safai Karamchari', 'सफाई कर्मचारी'), doj: '02-03-2020' },
];
export const supportStaffCount = supportStaff.length;

export const infrastructure: { label: Bi; value: string }[] = [
  { label: r('Total campus area', 'कुल कैंपस एरिया'), value: '26,660.08 Sq. Meters' },
  { label: r('Covered area', 'कवर्ड एरिया'), value: '1,262.3 Sq. Meters' },
  { label: r('Total classrooms area', 'क्लासरूम एरिया'), value: '225 Sq. Meters' },
  { label: r('Total workshops area', 'वर्कशॉप एरिया'), value: '622 Sq. Meters' },
  { label: r('Drawing hall', 'ड्रॉइंग हॉल'), value: '83.56 Sq. Meters' },
  { label: r('Audio-visual hall', 'ऑडियो-विज़ुअल हॉल'), value: '50 Sq. Meters' },
  { label: r('Play area', 'प्ले एरिया'), value: '21,448.3 Sq. Meters' },
  { label: r('Library', 'लाइब्रेरी'), value: '50 Sq. Meters' },
];

export const electricSupply: { label: Bi; value: string }[] = [
  { label: r('Present electric load', 'इलेक्ट्रिक लोड'), value: '25 KW Three-phase (44.4 KW available)' },
  { label: r('Date of connection', 'कनेक्शन की तारीख'), value: '26 November, 1997' },
  { label: r('Connection in the name of', 'कनेक्शन किसके नाम है'), value: 'Principal, Unity Pvt. Industrial Training Institute, Husainabad, Lucknow' },
  { label: r('Meter serial no.', 'मीटर सीरियल नंबर'), value: 'U0157753' },
  { label: r('Backup supply', 'पावर बैकअप'), value: '30 KVA Silent Generator · 0.75 KVA Inverter · 3 KVA Online Inverter' },
];

export const instituteRating: { label: Bi; value: string }[] = [
  { label: r('Self Grading', 'सेल्फ ग्रेडिंग'), value: '2.94 — 3 Star' },
  { label: r('Grading by ICRA', 'ICRA ग्रेडिंग'), value: '1.93 — 2 Star' },
  { label: r('DGE&T Grading', 'DGE&T ग्रेडिंग'), value: '1.93 — 2 Star' },
];

export const amenities: { title: Bi; body: Bi }[] = [
  { title: r('Library', 'लाइब्रेरी'), body: r('Latest books for every course, Spoken English books, 3 newspapers and magazines.', 'हर कोर्स की लेटेस्ट किताबें, स्पोकन इंग्लिश की किताबें, 3 अख़बार और मैगज़ीन।') },
  { title: r('Dispensary', 'डिस्पेंसरी (मेडिकल हेल्प)'), body: r('A campus clinic with a doctor for students and staff.', 'स्टूडेंट्स और स्टाफ़ के लिए कैंपस में डॉक्टर के साथ मेडिकल सुविधा।') },
  { title: r('Canteen', 'कैंटीन'), body: r('A clean canteen on campus for students.', 'कैंपस में स्टूडेंट्स के लिए कैंटीन।') },
  { title: r('Games and sports', 'खेलकूद (स्पोर्ट्स)'), body: r('Indoor and outdoor games, with cricket and badminton matches between courses every year.', 'इंडोर और आउटडोर गेम्स, हर साल सभी कोर्स के बीच क्रिकेट और बैडमिंटन मैच।') },
  { title: r('Free extra activities', 'फ्री एक्स्ट्रा एक्टिविटीज़'), body: r('Confidence classes, computer training, educational trips and factory visits, all at no extra fee.', 'पर्सनैलिटी डेवलपमेंट, कंप्यूटर ट्रेनिंग, एजुकेशनल ट्रिप और फैक्ट्री विज़िट — बिना किसी एक्स्ट्रा फीस के।') },
  { title: r('Unity Tailoring Centre', 'यूनिटी टेलरिंग सेंटर'), body: r('A non-profit workshop that stitches school uniforms and gives work to students who finish Sewing courses.', 'एक नॉन-प्रॉफिट वर्कशॉप जहाँ स्कूल की ड्रेस सिलती हैं और सिलाई कोर्स करने वाले स्टूडेंट्स को काम मिलता है।') },
];

export const events: { title: Bi; body: Bi }[] = [
  { title: r('Kaushal Utsav', 'कौशल उत्सव'), body: r('A skills festival where students from every course show their projects. The 2024 event was held on 6 June 2024.', 'एक स्किल फेस्टिवल जहाँ हर कोर्स के स्टूडेंट्स अपने प्रोजेक्ट्स दिखाते हैं। 2024 का प्रोग्राम 6 जून 2024 को हुआ।') },
  { title: r('Kala Utsav', 'कला उत्सव'), body: r('At Kala Utsav, run by Unity Veda, our COPA students won best innovation and best presentation.', 'यूनिटी वेदा के कला उत्सव में हमारे COPA स्टूडेंट्स ने बेस्ट इनोवेशन और बेस्ट प्रेजेंटेशन अवॉर्ड जीता।') },
  { title: r('Annual sports', 'एनुअल स्पोर्ट्स'), body: r('Cricket and badminton matches between courses, every year.', 'हर साल सभी कोर्स के बीच क्रिकेट और बैडमिंटन टूर्नामेंट।') },
];

export type Notice = { id: string; date: string; pinned?: boolean; title: Bi; body: Bi };

// Used until /api/notices responds, and if it can't be reached.
export const fallbackNotices: Notice[] = [
  {
    id: 'admissions-2026-27',
    date: '2026-06-01',
    pinned: true,
    title: { en: 'Admissions open for all NCVT courses', hi: 'सभी NCVT कोर्स के लिए एडमिशन शुरू' },
    body: {
      en: 'Admissions are open for all one-year and two-year NCVT courses. Visit the office on any working day, 10:00 AM to 4:30 PM.',
      hi: 'सभी 1-साल और 2-साल के NCVT कोर्स में एडमिशन शुरू हैं। किसी भी वर्किंग डे पर सुबह 10:00 से शाम 4:30 बजे तक ऑफिस में आकर मिलें।',
    },
  },
];

export const disclosure: { label: Bi; fact: Fact }[] = [
  { label: r('Name of institute', 'संस्थान का नाम'), fact: { value: institute.name } },
  { label: r('Type and status', 'प्रकार एवं स्थिति'), fact: { value: institute.type } },
  { label: r('Affiliation', 'संबद्धता'), fact: { value: institute.affiliation } },
  { label: r('DGET file reference', 'DGET फ़ाइल संदर्भ'), fact: { value: { en: institute.dgetFile, hi: institute.dgetFile } } },
  { label: r('NCVT MIS code', 'NCVT MIS कोड'), fact: { value: { en: institute.misCode, hi: institute.misCode } } },
  { label: r('Code allotted by DGET / SCVT', 'DGET / SCVT द्वारा आवंटित कोड'), fact: { value: { en: institute.itiCode, hi: institute.itiCode } } },
  { label: r('Minority status', 'अल्पसंख्यक दर्जा'), fact: { value: institute.minority } },
  { label: r('ISO certification', 'ISO सर्टिफिकेशन'), fact: { value: r('ISO Certified', 'ISO सर्टिफाइड') } },
  { label: r('Other accreditation', 'अन्य मान्यता'), fact: { value: institute.nielit } },
  { label: r('Year of establishment', 'स्थापना वर्ष'), fact: { value: r('1995 (DGET affiliation order 1996)', '1995 (DGET संबद्धता आदेश 1996)') } },
  { label: r('Managing society', 'प्रबंधक संस्था'), fact: { value: institute.society } },
  { label: r('Address', 'पता'), fact: { value: institute.address } },
  { label: r('Location', 'स्थान'), fact: { value: r('Urban · near Jama Masjid, Husainabad', 'शहरी · जामा मस्जिद के निकट, हुसैनाबाद') } },
  { label: r('Contact', 'संपर्क'), fact: { value: r('+91 75228 26222, +91 77528 02281 · uitioffice@gmail.com', '+91 75228 26222, +91 77528 02281 · uitioffice@gmail.com') } },
  { label: r('Courses and seats', 'ट्रेड एवं सीटें'), fact: { value: r('6 NCVT courses, 254 seats in the 1st shift', '6 NCVT ट्रेड, प्रथम पाली में 254 सीटें') } },
  { label: r('Principal', 'प्रधानाचार्य'), fact: { value: r('Mr. S. R. Khan', 'श्री एस. आर. ख़ान') } },
  { label: r('Staff', 'स्टाफ़'), fact: { value: r('18 teaching, 8 ministerial, 7 supporting', '18 शिक्षण, 8 कार्यालयीन, 7 सहायक') } },
  { label: r('Covered area', 'आच्छादित क्षेत्रफल'), fact: { value: r('1,262.3 m² (workshops 622 m², classrooms 225 m²)', '1,262.3 वर्ग मी. (कार्यशालाएँ 622, कक्षाएँ 225 वर्ग मी.)') } },
  { label: r('Electric power', 'विद्युत आपूर्ति'), fact: { value: r('25 kW three-phase load, connected 26 Nov 1997; 30 kVA generator backup', '25 kW थ्री-फ़ेज़ भार, संयोजन 26 नवम्बर 1997; 30 kVA जनरेटर बैकअप') } },
  { label: r('Institute rating', 'इंस्टीट्यूट रेटिंग'), fact: { value: r('Self: 2.94 (3 Star) · ICRA: 1.93 (2 Star) · DGE&T: 1.93 (2 Star)', 'सेल्फ: 2.94 (3 स्टार) · ICRA: 1.93 (2 स्टार) · DGE&T: 1.93 (2 स्टार)') } },
  { label: r('Funds status', 'फंड्स स्टेटस'), fact: tbc() },
  { label: r('Placements', 'प्लेसमेंट'), fact: tbc() },
  { label: r('Grievance officer', 'शिकायत अधिकारी'), fact: tbc() },
];

export const affiliationOrders: { trade: Bi; units: string; shift: string; seatsPerUnit: string; seats: number; order: string }[] = [
  { trade: r('Draughtsman (Civil)', 'ड्राफ्ट्समैन (सिविल)'), units: '2 + 2', shift: '1st Shift', seatsPerUnit: '24 + 24', seats: 84, order: 'DGET-6/24/6/96-TC (Pvt.) · 02/04/1996, 15/06/1999, 15/10/2008' },
  { trade: r('Refrigeration & Air Conditioning Technician', 'रेफ्रिजरेशन एवं AC तकनीशियन'), units: '1 + 1', shift: '1st Shift', seatsPerUnit: '24', seats: 42, order: 'DGET-6/24/6/96-TC (Pvt.) · SCIR-23/10/2004' },
  { trade: r('Electrician', 'इलेक्ट्रीशियन'), units: '2 + 1', shift: '1st Shift', seatsPerUnit: '20 + 40', seats: 60, order: 'DGET-6/24/6/96-TC (Pvt.) · SCIR-15/10/2008, DIR-22/12/2010' },
  { trade: r('COPA', 'COPA'), units: '1', shift: '1st Shift', seatsPerUnit: '24', seats: 24, order: 'DGET-6/24/6/96-TC (Pvt.) · SCIR-02/04/1996' },
  { trade: r('Sewing Technology', 'सिलाई टेक्नोलॉजी'), units: '1', shift: '1st Shift', seatsPerUnit: '20', seats: 20, order: 'DGET-6/24/6/96-TC (Pvt.) · SCIR-02/04/1996' },
  { trade: r('Basic Cosmetology', 'बेसिक कॉस्मेटोलॉजी'), units: '1', shift: '1st Shift', seatsPerUnit: '24', seats: 24, order: 'DGET-6/24/6/96-TC (Pvt.) · SCIR-01/10/2002 (w.e.f. Aug 2002)' },
];

export const facilities: { title: Bi; body: Bi; trades: string[] }[] = [
  {
    title: { en: 'Electrical workshop', hi: 'विद्युत कार्यशाला' },
    body: { en: 'Wiring boards, machines and test tools for the Electrician course.', hi: 'इलेक्ट्रीशियन ट्रेड के लिए वायरिंग बोर्ड, मशीनें एवं परीक्षण उपकरण।' },
    trades: ['electrician'],
  },
  {
    title: { en: 'RAC workshop', hi: 'RAC कार्यशाला' },
    body: { en: 'Refrigerators and air conditioners to practise servicing on.', hi: 'सर्विसिंग अभ्यास हेतु रेफ्रिजरेशन एवं एयर-कंडीशनिंग यूनिट।' },
    trades: ['mechanic-rac'],
  },
  {
    title: { en: 'Drawing hall', hi: 'ड्रॉइंग हॉल' },
    body: { en: 'Drafting tables and tools for Draughtsman (Civil) students.', hi: 'ड्राफ्ट्समैन (सिविल) हेतु ड्राफ्टिंग टेबल एवं उपकरण।' },
    trades: ['draughtsman-civil'],
  },
  {
    title: { en: 'Computer lab', hi: 'कंप्यूटर लैब' },
    body: { en: 'Networked computers for COPA and short computer courses.', hi: 'COPA एवं अल्पकालिक कंप्यूटर कोर्स हेतु नेटवर्क युक्त कंप्यूटर।' },
    trades: ['copa'],
  },
  {
    title: { en: 'Sewing room', hi: 'सिलाई कक्ष' },
    body: { en: 'Home and industrial sewing machines, with cutting tables.', hi: 'घरेलू एवं औद्योगिक सिलाई मशीनें तथा कटिंग टेबल।' },
    trades: ['sewing-technology'],
  },
  {
    title: { en: 'Cosmetology lab', hi: 'कॉस्मेटोलॉजी लैब' },
    body: { en: 'A practice salon with stations for skin, hair and make-up.', hi: 'त्वचा, बाल एवं मेकअप कार्य हेतु स्टेशनों वाला अभ्यास सैलून।' },
    trades: ['basic-cosmetology'],
  },
];

export const faqs: { q: Bi; a: Bi }[] = [
  {
    q: r('Is Unity ITI recognised by the Government?', 'क्या यूनिटी आई.टी.आई. सरकार से मान्यता प्राप्त है?'),
    a: r('Yes. It is a private ITI affiliated to the National Council for Vocational Training (NCVT), DGT, Government of India, with NCVT MIS code PR09000553 and ITI code 1198. You can verify it on the NCVT MIS portal.', 'हाँ। यह प्रशिक्षण महानिदेशालय, भारत सरकार की राष्ट्रीय व्यावसायिक प्रशिक्षण परिषद (NCVT) से संबद्ध निजी आई.टी.आई. है; NCVT MIS कोड PR09000553 एवं ITI कोड 1198 है। इसे NCVT MIS पोर्टल पर सत्यापित किया जा सकता है।'),
  },
  {
    q: r('Which programs can I join, and how long are they?', 'मैं कौन-से ट्रेड में प्रवेश ले सकता/सकती हूँ, और वे कितने समय के हैं?'),
    a: r('Electrician, Draughtsman (Civil) and Refrigeration & AC Technician are two-year programs. COPA, Sewing Technology and Basic Cosmetology are one-year programs.', 'इलेक्ट्रीशियन, ड्राफ्ट्समैन (सिविल) एवं रेफ्रिजरेशन व AC तकनीशियन दो वर्ष के ट्रेड हैं। COPA, सिलाई प्रौद्योगिकी एवं बेसिक कॉस्मेटोलॉजी एक वर्ष के ट्रेड हैं।'),
  },
  {
    q: r('What qualification do I need?', 'मुझे कौन-सी योग्यता चाहिए?'),
    a: r('Class 10 pass. The three engineering programs need Class 10 with Science and Mathematics.', 'कक्षा 10 उत्तीर्ण। तीनों इंजीनियरिंग ट्रेडों के लिए विज्ञान एवं गणित के साथ कक्षा 10 आवश्यक है।'),
  },
  {
    q: r('Is there an age limit?', 'क्या कोई आयु सीमा है?'),
    a: r('You must be at least 14 years old on the date of admission. There is no upper age limit for NCVT courses.', 'प्रवेश की तिथि पर आयु कम से कम 14 वर्ष होनी चाहिए। NCVT कोर्स के लिए कोई अधिकतम आयु सीमा नहीं है।'),
  },
  {
    q: r('How do I apply, and when does the session start?', 'आवेदन कैसे करें, और सत्र कब शुरू होता है?'),
    a: r('Collect the prospectus and form from the office (₹500), submit it with your documents and attend the interview. The NCVT session starts on 1 August each year.', 'कार्यालय से विवरणिका व फ़ॉर्म (₹500) लें, दस्तावेज़ों सहित जमा करें और साक्षात्कार में आएँ। NCVT सत्र हर वर्ष 1 अगस्त से शुरू होता है।'),
  },
  {
    q: r('How are fees paid?', 'शुल्क कैसे जमा होता है?'),
    a: r('Course fees are paid every three months, by the 15th of the first month of that quarter. A refundable deposit of ₹500 is taken at admission. Ask the admission desk for the fee for your course.', 'कोर्स शुल्क त्रैमासिक, प्रत्येक तिमाही के पहले महीने की 15 तारीख तक जमा होता है। प्रवेश के समय ₹500 वापसी योग्य कॉशन मनी ली जाती है। अपने ट्रेड का शुल्क प्रवेश डेस्क से जानें।'),
  },
  {
    q: r('What certificate will I get?', 'मुझे कौन-सा प्रमाणपत्र मिलेगा?'),
    a: r('After passing the NCVT All India Trade Test you receive the National Trade Certificate. You need 80% attendance to sit the test.', 'NCVT अखिल भारतीय व्यवसाय परीक्षा उत्तीर्ण करने पर राष्ट्रीय व्यवसाय प्रमाणपत्र (NTC) मिलता है। परीक्षा में बैठने के लिए 80% उपस्थिति आवश्यक है।'),
  },
  {
    q: r('Are there short courses as well?', 'क्या अल्पकालिक कोर्स भी हैं?'),
    a: r('Yes: 17 short-term courses of 2 to 12 months in computers, fashion, beauty and spoken English, plus Godrej appliance-repair courses with a joint certificate.', 'हाँ: कंप्यूटर, फैशन, ब्यूटी एवं स्पोकन इंग्लिश में 2 से 12 माह के 17 अल्पकालिक कोर्स, और संयुक्त प्रमाणपत्र सहित गोदरेज उपकरण-मरम्मत कोर्स।'),
  },
];
