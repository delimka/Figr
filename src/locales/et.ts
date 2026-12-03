import type { Messages } from './en';

// Eesti keel: põhikeel, tekstid figr.ee põhjal.
export const et: Messages = {
  meta: {
    siteName: 'FIGR OÜ',
    home: {
      title: 'FIGR OÜ — tõsteseadmed ja eritellimusel metallkonstruktsioonid',
      description:
        'Konsoolkraanad, pukk-kraanad, sildkraanad ja traaversid eritellimusel. Tootmine, paigaldus ja koormuskatsetused Laagris alates 2006. aastast.',
    },
    products: {
      title: 'Tooted — kraanad ja traaversid',
      description:
        'Konsoolkraanad, pukk-kraanad, sildkraanad ja sertifitseeritud traaversid, mis on kohandatud teie koorma, ruumi ja töö järgi.',
    },
    services: {
      title: 'Teenused — keevitus, paigaldus ja katsetamine',
      description:
        'Sertifitseeritud keevitus- ja lukksepatööd, kraanade ja kraanateede paigaldus, tõsteseadmete perioodiline kontroll ja koormuskatsetused.',
    },
    gallery: {
      title: 'Galerii — teostatud projektid',
      description:
        'FIGR-i tööd piltides: eritellimusel traaversid, kraanatalad, tarned ja kraanade paigaldus Eestis ja Soomes.',
    },
    about: {
      title: 'Meist — FIGR OÜ',
      description:
        'FIGR OÜ on 2006. aastal asutatud Eesti kapitalil põhinev tööstuslike tõsteseadmete ja metallkonstruktsioonide tootja.',
    },
    contact: {
      title: 'Kontakt — küsi pakkumist',
      description:
        'FIGR OÜ, Pärnu mnt 560, Laagri. Telefon +372 52 66 828, e-post pavel.pissarenko@figr.ee. Avatud E–R 08:00–17:00.',
    },
    privacy: {
      title: 'Privaatsuspoliitika',
      description: 'Kuidas FIGR OÜ töötleb veebilehe figr.ee kaudu saadetud isikuandmeid.',
    },
    notFound: {
      title: 'Lehte ei leitud',
      description: 'Otsitud lehte ei ole olemas või see on teisaldatud.',
    },
  },

  nav: {
    home: 'Avaleht',
    products: 'Tooted',
    services: 'Teenused',
    gallery: 'Galerii',
    about: 'Meist',
    contact: 'Kontakt',
    quote: 'Küsi pakkumist',
    menu: 'Ava menüü',
    menuTitle: 'Menüü',
    close: 'Sulge',
    language: 'Keel',
    skip: 'Liigu sisu juurde',
    allProducts: 'Kõik tooted',
    allServices: 'Kõik teenused',
    mainNavigation: 'Peamenüü',
    breadcrumb: 'Asukoht lehel',
  },

  common: {
    requestQuote: 'Küsi pakkumist',
    learnMore: 'Loe lähemalt',
    viewDetails: 'Vaata lähemalt',
    call: 'Helista',
    writeEmail: 'Kirjuta meile',
    phone: 'Telefon',
    email: 'E-post',
    address: 'Aadress',
    hoursLabel: 'Lahtiolekuajad',
    hours: 'E–R 08:00–17:00',
    weekend: 'L–P suletud',
    directions: 'Teejuhised',
    companyDetails: 'Juriidiline info',
    registryCode: 'Registrikood',
    vat: 'KMKR',
    since: 'Alates 2006',
    stockNote: 'Illustreeriv pilt',
    previous: 'Eelmine',
    next: 'Järgmine',
    close: 'Sulge',
    photoCounter: (current: number, total: number) => `${current} / ${total}`,
  },

  home: {
    hero: {
      eyebrow: 'Fight Against Gravity',
      title: 'Tõsteseadmed, mis on loodud teie tööks.',
      lead: 'FIGR OÜ projekteerib, toodab ja paigaldab konsoolkraanasid, pukk-kraanasid, sildkraanasid ja traaverseid — täpselt teie mõõtude ja tehniliste nõuete järgi.',
      primary: 'Küsi pakkumist',
      secondary: 'Vaata tooteid',
      imageAlt: 'Kaks sildkraanat koormuskatsetusel tootmishoones',
      badges: ['Alates 2006', 'CE-märgistusega seadmed', 'Keevitus EN 1090 ja EN ISO 3834 järgi', 'Eesti ja Soome'],
    },
    intro: {
      eyebrow: 'FIGR OÜ',
      title: 'Usaldusväärne partner tööstuslikes tõstelahendustes alates 2006. aastast.',
      paragraphs: [
        'FIGR OÜ on Eesti kapitalil põhinev tootmisettevõte, mis on spetsialiseerunud tööstuslike tõsteseadmete ja eritellimusel metallkonstruktsioonide valmistamisele. Meie moto Fight Against Gravity („Võitlus gravitatsiooniga“) peegeldab peamist eesmärki: aidata teil ületada raskusi ning muuta mis tahes tõsteprotsessid turvaliseks, täpseks ja efektiivseks.',
        'Mõistame, et igal tootmisel ja töökojal on oma spetsiifika. Standardlahendused ei sobi alati, seetõttu oleme keskendunud individuaalsetele ja eritellimusel põhinevatele lahendustele.',
      ],
      facts: [
        { value: '2006', label: 'ettevõtte asutamisaasta' },
        { value: '50 / 50', label: 'kliendid Eestis ja Soomes' },
        { value: '125–5000 kg', label: 'konsoolkraanade tõstevõime' },
        { value: 'Võtmed kätte', label: 'tootmisest sertifitseerimiseni' },
      ],
      cta: 'Rohkem meist',
    },
    products: {
      eyebrow: 'Tooted',
      title: 'Usaldusväärsed tõsteseadmed tööstuslikuks kasutamiseks',
      lead: 'Üksikust töökohast terve tootmishooneni — seadmed, mis on kohandatud teie koorma, hoone ja töökorralduse järgi.',
    },
    why: {
      eyebrow: 'Miks FIGR',
      title: 'Insenertehniline lähenemine igale tõsteülesandele',
      items: [
        {
          title: 'Teie mõõtude ja nõuete järgi',
          text: 'Tarnime konsoolkraanasid, mobiilseid pukk-kraanasid ja traaverseid täpselt teie mõõtude ja tehniliste nõuete järgi.',
        },
        {
          title: 'Täielik vastavus standarditele',
          text: 'Kõik tarnitavad tõsteseadmed vastavad EL-i ohutusnormidele ja kannavad CE-märgistust.',
        },
        {
          title: 'Valmisolek keerukateks projektideks',
          text: 'Kui teie probleemile ei leidu standardset lahendust, valime ja kohandame selle nullist vastavalt teie vajadustele.',
        },
        {
          title: 'Täisteenus „võtmed kätte“',
          text: 'Metallitöö, tootmine, transport, paigaldus, koormuskatsetused ja sertifitseerimine — ühelt partnerilt.',
        },
      ],
    },
    services: {
      eyebrow: 'Teenused',
      title: 'Tööstuslikud teenused ja metallitööd',
      lead: 'Pakume laia valikut tugiteenuseid alates keevitusest ja paigaldusest kuni seadmete kontrolli ja katsetamiseni.',
    },
    process: {
      eyebrow: 'Kuidas me töötame',
      title: 'Teie päringust katsetatud ja töökindla lahenduseni',
      steps: [
        {
          title: 'Päring',
          text: 'Saatke meile koorma andmed, mõõdud, joonised või fotod objektist. Täpsustame detailid koos.',
        },
        {
          title: 'Lahendus',
          text: 'Paneme paika konfiguratsiooni ja tehnilise mahu ning koostame teie projektile pakkumise.',
        },
        {
          title: 'Tootmine',
          text: 'Valmistamine ja sertifitseeritud keevitus meie Laagri tootmises jooniste ja tolerantside järgi.',
        },
        { title: 'Paigaldus', text: 'Transport, paigaldus teie objektil ja konstruktsioonide täpne joondamine.' },
        {
          title: 'Katsetamine',
          text: 'Koormuskatsetus, dokumentatsioon ja ohutuks kasutamiseks valmis seadme üleandmine.',
        },
      ],
    },
    gallery: {
      eyebrow: 'Meie tööd',
      title: 'Valmistatud, tarnitud ja paigaldatud',
      lead: 'Päris projektid meie töökojast ja klientide objektidelt — eritellimusel traaversitest kuni terviklike kraanasüsteemide paigalduseni.',
      cta: 'Ava galerii',
    },
    qualifications: {
      eyebrow: 'Kvalifikatsioon',
      title: 'Kvalifitseeritud ja litsentseeritud keerukateks töödeks',
      lead: 'Meie spetsialistidel on olemas kõik vajalikud litsentsid ja load keerukate tehniliste ülesannete ohutuks täitmiseks.',
      items: [
        'Euroopa keevitussertifikaadid',
        'Keevitus EN 1090 ja EN ISO 3834 järgi',
        'Tuletööde teostamise load',
        'Kõrgustööde litsentsid',
        'Kraanade ja tõsteseadmete juhtimisõigused',
        'Tõstukite ja laadurite juhtimisõigused',
      ],
    },
  },

  products: {
    eyebrow: 'Tooted',
    title: 'Tõsteseadmed ja erilahendused',
    lead: 'Konsoolkraanad, pukk-kraanad, sildkraanad ja traaversid. Kõik tooted vastavad EN standarditele ning kohandatakse teie koorma, ruumi ja töökorralduse järgi.',
    customTitle: 'Vajate midagi, mida kataloogis ei ole?',
    customText:
      'Meie peamine tugevus on valmistada unikaalseid eritellimusel põhinevaid seadmeid ja üksikuid tükitooteid täpselt vastavalt kliendi joonistele, spetsifikatsioonile ja ruumi iseärasustele.',
    keySpecs: 'Peamised andmed',
    overviewTitle: 'Ülevaade',
    typesTitle: 'Lahendused',
    specsTitle: 'Tehnilised andmed',
    applicationsTitle: 'Kasutusalad',
    checklistTitle: 'Täpse pakkumise jaoks andke teada',
    checklistNote: 'Kõik andmed pole veel teada? Saatke see, mis teil on — aitame ülejäänu koos paika panna.',
    photosTitle: 'Pildid',
    relatedTitle: 'Teised tooted',
    items: {
      jib: {
        name: 'Konsoolkraanad',
        short: 'Tõstevõimekus otse töökoha juures.',
        lead: 'Seinale kinnitatavad, iseseisvad postkraanad ja liigendnoolega mudelid — väikestest töökoha lahendustest kuni suurte tööstuslike süsteemideni.',
        body: [
          'Konsoolkraana toob tõstevõimekuse täpselt sinna, kus tööd tehakse: masina, koostelaua või laadimiskoha juurde. Meie valikus on nii seinakinnitusega kui ka iseseisvad postile paigaldatavad (põrandapealsed) kraanad ning liigendnoolega mudelid takistuste ümber töötamiseks.',
          'Projekteerime vastavalt kliendi vajadustele, tagades täpse nivelleerimise ja maksimaalse tööefektiivsuse. Kõik tooted vastavad EN standarditele.',
        ],
        highlights: ['125–5000 kg', 'Nool 2–6 m', 'Mehaaniline või elektriline pööre'],
        specs: [
          ['Tõstevõime', '125–5000 kg'],
          ['Noole pikkus', 'Standardlahendused 2–6 m'],
          ['Pöördenurga ajam', 'Mehaaniline või elektriline'],
          ['Paigaldus', 'Seinale, iseseisvale postile või liigendnoolega'],
          ['Vastavus', 'EN standardid, CE-märgistus'],
        ],
        types: [
          {
            title: 'Seinale kinnitatavad konsoolkraanad',
            text: 'Kinnitatakse kandvale seinale või hoone postile — põrand jääb vabaks.',
          },
          {
            title: 'Iseseisvad postkraanad',
            text: 'Paigaldatakse põrandale täpselt sinna, kus neid vaja on, hoone konstruktsioonist sõltumata.',
          },
          { title: 'Liigendnoolega kraanad', text: 'Liigendnool ulatub ümber postide, masinate ja muude takistuste.' },
        ],
        applications: [
          'Töötlemis- ja koostetöökohad',
          'Tootmisliinid ja laadimiskohad',
          'Töökojad ja hooldealad',
          'Laod ja väljastusalad',
        ],
        checklist: [
          'Koorma maksimaalne kaal',
          'Vajalik noole pikkus ja pöördenurk',
          'Tõstekõrgus',
          'Paigaldusviis ja fotod asukohast',
          'Mehaaniline või elektriline pööre, soovitud tõstuk',
          'Kasutus siseruumis või väljas ning kasutamise sagedus',
        ],
      },
      gantry: {
        name: 'Pukk-kraanad',
        short: 'Tugev raam seal, kus on vaja tõsta.',
        lead: 'Mobiilsed ja statsionaarsed pukk-kraanad (portaalkraanad) tootmis- ja laoruumidesse — mobiilsetest kergstruktuuridest kuni statsionaarsete tööstuslike süsteemideni.',
        body: [
          'Pukk-kraana tõstemehhanism toetub kraana enda raamile, mistõttu see ei sõltu hoone konstruktsioonist. Mobiilne kraana liigub sinna, kus tööd tehakse; statsionaarne süsteem teenindab kindlat tõsteala.',
          'Pakume terviklahendusi pukk-kraanade tarnimisel ja paigaldamisel. Lisaks kraanadele ehitame nõuetekohased kraanateed ja kandekonstruktsioonid ning paigaldame vajadusel raadiojuhtimise. Tagame süsteemi täpse joonduse ja sujuva liikumise, mis on kriitilise tähtsusega seadmete pikaajaliseks ja ohutuks tööks tehastes ning ladudes. Kõik tooted vastavad EN standarditele.',
        ],
        highlights: ['Mobiilne või statsionaarne', 'Koos kraanateedega', 'Raadiojuhtimine'],
        specs: [
          ['Konfiguratsioon', 'Mobiilne või statsionaarne'],
          ['Konstruktsioon', 'Tugev ja stabiilne terasraam rasketeks tööstuslikeks tingimusteks'],
          ['Mobiilsus', 'Lukustatavad polüuretaanrattad, mis ei kahjusta põrandat'],
          ['Juhtimine', 'Juhtpult või raadiojuhtimine'],
          ['Tõstevõime ja mõõdud', 'Vastavalt projektile'],
        ],
        types: [
          {
            title: 'Mobiilsed pukk-kraanad',
            text: 'Kerged teisaldatavad konstruktsioonid lukustatavatel polüuretaanratastel töökodadesse ja hooldealadele.',
          },
          {
            title: 'Statsionaarsed pukk-kraanad',
            text: 'Süsteemid kindla tõsteala teenindamiseks tootmishoonetes, ladudes ja platsidel.',
          },
          {
            title: 'Kraanateed ja kandekonstruktsioonid',
            text: 'Kraanateed ja kandvad konstruktsioonid ehitame ja joondame tarne osana.',
          },
        ],
        applications: ['Tootmishooned', 'Laod ja hoiualad', 'Hooldus- ja remonditöökojad', 'Platsid ja laadimisalad'],
        checklist: [
          'Koorma maksimaalne kaal',
          'Sildeava ja tõstekõrgus',
          'Mobiilne või statsionaarne, sõiduteekonna pikkus',
          'Põranda või vundamendi tingimused',
          'Kasutus siseruumis või väljas',
          'Soovitud juhtimine: juhtpult või raadio',
        ],
      },
      beams: {
        name: 'Traaversid ja tõstetalad',
        short: 'Õiged tõstepunktid igale koormale.',
        lead: 'Eritellimusel valmistatud sertifitseeritud tõstetalad ja traaversid — lihtsatest talatraaversitest kuni keerukate reguleeritavate süsteemide ja spetsiaalsete tõsteraamideni.',
        body: [
          'Koorma kuju, kaal ja raskuskese määravad, kuidas seda tuleb tõsta. Valmistame laia valikut tõstetala-lahendusi, mis on kohandatud vastavalt koorma spetsiifikale ja tõstetingimustele, et koormus jaotuks ühtlaselt ja koorem püsiks stabiilsena.',
          'Iga toode valmib vastavalt kliendi spetsiifilistele tehnilistele nõuetele, tagades koormate ohutu ja efektiivse käsitsemise ning vastavuse kehtivatele ohutusstandarditele. Kõik tooted vastavad EN standarditele.',
        ],
        highlights: ['Eritellimusel', 'Sertifitseeritud', 'Fikseeritud või reguleeritav'],
        specs: [
          ['Tüübid', 'Lineaarsed traaversid, H-kujulised raamid, BIG-BAG ja reguleeritavad süsteemid'],
          ['Lahendus', 'Vastavalt koormale ja tõstetingimustele'],
          ['Kasutusalad', 'Metallitööstus, ehitus ja sadamad'],
          ['Vastavus', 'EN standardid, sertifitseeritud'],
        ],
        types: [
          {
            title: 'Lineaarsed traaversid',
            text: 'Jaotavad koorma kahe või enama tõstepunkti vahel pikkade ja painduvate koormate jaoks.',
          },
          {
            title: 'H-kujulised raamid',
            text: 'Neljapunktitõste laiadele koormatele, paneelidele ja konstruktsioonidele.',
          },
          { title: 'BIG-BAG raamid', text: 'Suurkottide ohutu käsitsemine fikseeritud tõstegeomeetriaga.' },
          { title: 'Reguleeritavad süsteemid', text: 'Liigutatavad tõstepunktid erineva suurusega koormate jaoks.' },
        ],
        applications: [
          'Metallitööstus ja teraskonstruktsioonid',
          'Ehitus ja raudbetoonelemendid',
          'Sadamad ja logistika',
          'Masinate paigaldus',
        ],
        checklist: [
          'Koorma kaal ja mõõtmed',
          'Tõstepunktide asukoht ja raskuskese',
          'Tõstmiseks kasutatav kraana ja konks',
          'Vaba kõrgus konksu all',
          'Fikseeritud või reguleeritav lahendus',
          'Töökeskkond ja kasutamise sagedus',
        ],
      },
      overhead: {
        name: 'Sildkraanad ja kraanateed',
        short: 'Vaba põrand, kogu hoone käeulatuses.',
        lead: 'Sildkraanasüsteemid koos kraanateede ja kandekonstruktsioonidega — valmistatud, paigaldatud, joondatud ja koormuskatsetatud teie hoones.',
        body: [
          'Sildkraana liigutab koormaid tööala kohal ja hoiab põranda tootmise jaoks vaba. Valmistame kraanatalad oma töökojas, ehitame nõuetekohased kraanateed ja kandekonstruktsioonid ning paigaldame süsteemi teie objektil.',
          'Kraanatee täpne joondus on sujuva liikumise ning pikaajalise ja ohutu töö jaoks kriitilise tähtsusega. Pärast paigaldust teeme koormuskatsetuse ja anname üle dokumentatsiooni. Kõik tarnitavad tõsteseadmed vastavad EL-i ohutusnormidele (CE-märgistus).',
        ],
        highlights: ['Kraanateed ja konstruktsioonid', 'Paigaldus objektil', 'Koormuskatsetus'],
        specs: [
          ['Tarne maht', 'Kraana, kraanatee ja kandekonstruktsioonid'],
          ['Talad', 'Ühe- või kahetalalised, valmistatud meie töökojas'],
          ['Paigaldus', 'Kliendi objektil, täpse joondusega'],
          ['Katsetamine', 'Koormuskatsetus ja dokumentatsioon üleandmisel'],
          ['Tõstevõime ja sildeava', 'Vastavalt hoonele ja ülesandele'],
        ],
        types: [
          {
            title: 'Sildkraanad',
            text: 'Ühe- või kahetalaline lahendus valitakse koorma, sildeava ja konksu kõrguse järgi.',
          },
          { title: 'Kraanateed', text: 'Kraanateetalad ja rööpad paigaldatakse ja joondatakse piki hoonet.' },
          {
            title: 'Kandekonstruktsioonid',
            text: 'Postid ja teraskonstruktsioonid, kui hoone ei suuda kraanateed kanda.',
          },
        ],
        applications: ['Tootmishooned', 'Metalli- ja masinatöökojad', 'Laod', 'Koostamis- ja hooldehallid'],
        checklist: [
          'Tõstevõime',
          'Sildeava ja kraanatee pikkus',
          'Vajalik konksu kõrgus ja hoone joonised',
          'Olemasolev kraanatee või uus kandekonstruktsioon',
          'Kasutamise intensiivsus',
          'Toitepinge ja soovitud juhtimine',
        ],
      },
    },
  },

  services: {
    eyebrow: 'Teenused',
    title: 'Tööstuslikud teenused ja metallitööd',
    lead: 'Pakume laia valikut tugiteenuseid alates keevitusest ja paigaldusest kuni tõsteseadmete kontrolli ja koormuskatsetusteni.',
    includedTitle: 'Teenus sisaldab',
    photosTitle: 'Pildid',
    relatedTitle: 'Teised teenused',
    items: {
      metalwork: {
        name: 'Keevitus- ja lukksepatööd',
        short: 'Sertifitseeritud keevitus ja täpne koostamine.',
        lead: 'Sertifitseeritud keevitustööd vastavalt EN 1090 ja EN ISO 3834 nõuetele ning täpsed lukksepatööd. Valmistame, sobitame ja koostame keerukaid metallkonstruktsioone.',
        body: [
          'Laagri tootmises on kasutusel kaasaegsed seadmed ja optimeeritud tehnoloogilised lahendused kõigi vajalike keevitus- ja lukksepatööde teostamiseks. Meie peamised keevitajad omavad ametlikke Euroopa keevitussertifikaate, mis kinnitavad keevisõmbluste vastavust rangetele tööstusstandarditele.',
          'Tagame sõlmede maksimaalse täpsuse vastavalt joonistele ja tolerantsinõuetele — üksikdetailidest kuni terviklike kraanatalade ja teraskonstruktsioonideni.',
        ],
        included: [
          'Keevitustööd EN 1090 ja EN ISO 3834 nõuete järgi',
          'Metallkonstruktsioonide valmistamine ja sobitamine',
          'Keerukate keeviskonstruktsioonide koostamine',
          'Üksikdetailid ja eritooted jooniste järgi',
          'Kraanatalad, raamid ja tõsteabivahendid',
          'Täpsus vastavalt joonise tolerantsidele',
        ],
        highlights: [
          { title: 'Sertifitseeritud keevitajad', text: 'Ametlikud Euroopa keevitussertifikaadid.' },
          { title: 'Teie jooniste järgi', text: 'Mõõdud ja tolerantsid nagu nõutud.' },
          { title: 'Valmis montaažiks', text: 'Sõlmed, mis sobivad objektil täpselt.' },
        ],
      },
      installation: {
        name: 'Paigaldus- ja montaažitööd',
        short: 'Kiire, ohutu ja täpne paigaldus.',
        lead: 'Kraanade, kraanateede ja muude tõsteseadmete professionaalne paigaldus kliendi objektil, järgides rangelt kõiki kehtivaid ehitus- ja ohutusnorme.',
        body: [
          'Teostame montaažitöid kiiresti ja ohutult ning tagame aluskandekonstruktsioonide täpse paigalduse.',
          'Meie spetsialistidel on olemas keerukate tööde jaoks vajalikud load: tuletööde teostamise load, kõrgustööde litsentsid, kraanade ja tõsteseadmete juhtimisõigused ning tõstukite ja laadurite juhtimisõigused.',
        ],
        included: [
          'Kraanade ja tõsteseadmete paigaldus',
          'Kraanateed ja kandekonstruktsioonid',
          'Täpne joondamine ja nivelleerimine',
          'Transport ja tõstetööd objektil',
          'Tuletööd ja kõrgustööd',
          'Koormuskatsetus kasutuselevõtul',
        ],
        highlights: [
          { title: 'Ohutus eelkõige', text: 'Töö vastavalt ehitus- ja ohutusnormidele.' },
          { title: 'Litsentseeritud spetsialistid', text: 'Tuletööd, kõrgustööd, kraanad ja tõstukid.' },
          { title: 'Üks partner', text: 'Transpordist kasutuselevõtuni.' },
        ],
      },
      inspection: {
        name: 'Seadmete katsetamine ja kontroll',
        short: 'Dokumenteeritud ohutus.',
        lead: 'Kraanade ja tõstevahendite perioodiline tehniline kontroll ning kohustuslikud koormuskatsetused koos nõuetekohase dokumentatsiooniga.',
        body: [
          'Teostame kraanade ja tõstevahendite perioodilist tehnilist kontrolli ning kohustuslikke koormuskatsetusi.',
          'Väljastame nõuetekohase tehnilise dokumentatsiooni ja aktid, mis kinnitavad seadmete täielikku ohutust, töökindlust ning vastavust seadusandlusele.',
        ],
        included: [
          'Kraanade perioodiline tehniline kontroll',
          'Kohustuslikud koormuskatsetused',
          'Tõstevahendite ja traaversite kontroll',
          'Seadmete seisukorra hindamine',
          'Tehniline dokumentatsioon ja aktid',
          'Uute seadmete katsetamine üleandmisel',
        ],
        highlights: [
          { title: 'Dokumenteeritud', text: 'Aktid ja tehniline dokumentatsioon.' },
          { title: 'Nõuetekohane', text: 'Vastavus seadusandlusele.' },
          { title: 'Töökindel', text: 'Kindlustunne iga tõstega.' },
        ],
      },
    },
  },

  about: {
    eyebrow: 'Meist',
    title: 'Usaldusväärne partner tõsteseadmete tootmises alates 2006. aastast',
    lead: 'FIGR OÜ on stabiilne ja pikaajalise kogemusega Eesti kapitalil põhinev tootmisettevõte, mis on spetsialiseerunud tööstuslike tõsteseadmete ja eritellimusel metallkonstruktsioonide valmistamisele.',
    storyTitle: 'Lühidalt meist',
    story: [
      'Alates ettevõtte asutamisest 2006. aasta lõpus oleme pühendunud turvaliste, täpsete ja efektiivsete tõstelahenduste loomisele.',
      'Meie tootmisbaas asub strateegiliselt suurepärases transpordisõlmes Laagris, Tallinna piiril, mis tagab kiire ja mugava logistika üle kogu Eesti ning Tallinna ringtee kaudu sadamatesse.',
      'Meie klientide baas jaguneb võrdselt Eesti ja Soome turu vahel. Teenindame väga erineva suuruse ja tegevusvaldkonnaga ettevõtteid — alates väikestest töökodadest kuni suurte tootmistehaste ja töötleva tööstuse suurettevõteteni.',
    ],
    facts: [
      { value: '2006', label: 'asutatud aasta lõpus' },
      { value: '50 / 50', label: 'kliendid Eestis ja Soomes' },
      { value: 'Laagri', label: 'tootmisbaas Tallinna piiril' },
    ],
    capabilityEyebrow: 'Tehniline võimekus',
    capabilityTitle: 'Kvalifikatsioon, ohutus ja tehniline võimekus',
    capability: [
      'Meie meeskond koosneb oma ala spetsialistidest, kes tagavad iga valmistatud konstruktsiooni maksimaalse töökindluse. Tootmises on kasutusel kaasaegsed seadmed ja optimeeritud tehnoloogilised lahendused kõigi vajalike keevitus- ja lukksepatööde teostamiseks. Meie peamised keevitajad omavad ametlikke Euroopa keevitussertifikaate, mis kinnitavad keevisõmbluste vastavust rangetele tööstusstandarditele.',
      'Pöörame erakordset tähelepanu tööohutusele ja regulatsioonide täitmisele. Meie spetsialistidel on olemas kõik vajalikud litsentsid ja load keerukate tehniliste ülesannete täitmiseks:',
    ],
    licences: [
      'Tuletööde teostamise load (tuletöötunnistused)',
      'Kõrgustööde litsentsid ohutuks montaažiks objektidel',
      'Kraanade ja tõsteseadmete juhtimisõigused',
      'Tõstukite ja laadurite juhtimisõigused',
    ],
    advantagesEyebrow: 'Meie eelised',
    advantagesTitle: 'Miks valida FIGR OÜ tõsteseadmed?',
    advantages: [
      {
        title: 'Täisteenus „võtmed kätte“',
        text: 'Teostame kogu protsessi alates metalli töötlemisest ja seadmete valmistamisest kuni transpordi, montaaži, koormuskatsetuste ja ametliku sertifitseerimiseni. Te saate täielikult valmis ja töökindla toote ühelt partnerilt.',
      },
      {
        title: 'Individuaalne lähenemine ja eritellimused',
        text: 'Me ei piirdu vaid masstootmisega. Meie peamine tugevus on võimekus valmistada unikaalseid eritellimusel põhinevaid seadmeid ja üksikuid tükitooteid täpselt vastavalt kliendi joonistele, spetsifikatsioonile ja ruumi iseärasustele.',
      },
      {
        title: 'Kliendikesksus ja paindlikkus',
        text: 'Me ei karda keerukaid insenertehnilisi väljakutseid. Leiame toimivad ja turvalised lahendused ka kõige ebatüüpilisemate ülesannete puhul.',
      },
    ],
    mottoEyebrow: 'Moto',
    mottoTitle: 'Fight Against Gravity',
    motto:
      'Meie moto ei ole lihtsalt sõnakõlks, vaid insenertehniline põhimõte. Me ei karda välja mõelda ja ellu viia kõige julgemaid ning ebastandardsemaid lahendusi, mis aitavad meie klientidel igapäevaselt rasketest koormustest võitu saada. Kui standardne kataloogitoode teie tootmisesse ei sobi — FIGR OÜ loob lahenduse, mis töötab.',
    locationTitle: 'Tulge külla meie tootmisbaasi',
    locationText: 'Meie töökoda ja kontor asuvad Laagris, Tallinna ringtee vahetus läheduses.',
  },

  gallery: {
    eyebrow: 'Galerii',
    title: 'Teostatud projektid ja usaldusväärsed lahendused',
    lead: 'Siin on valik meie tehtud töödest — alates eritellimusel valminud traaversitest kuni keerukate kraanasüsteemide paigalduseni. Iga projekt on kinnitus meie kvaliteedist ja pühendumusest turvalisusele.',
    filterLabel: 'Filtreeri pilte',
    filters: {
      all: 'Kõik tööd',
      cranes: 'Kraanad',
      beams: 'Traaversid',
      fabrication: 'Tootmine',
      installation: 'Paigaldus ja tarne',
    },
    count: (n: number) => (n === 1 ? '1 pilt' : `${n} pilti`),
    open: (caption: string) => `Ava pilt: ${caption}`,
    viewer: 'Pildivaatur',
  },

  photos: {
    'overhead-cranes-load-test': 'Kahe sildkraana koormuskatsetus tootmishoones',
    'overhead-crane-hall': 'Sildkraana tootmishoones',
    'overhead-crane-roof': 'Elektritõstukiga sildkraana katusefermide all',
    'crane-girder-hoist': 'Elektritõstukiga kraanatala kraanateel',
    'girder-10t-hoist': '10 t kraanatala koos tõstuki ja kaablisüsteemiga',
    'overhead-crane-scissor-lift': 'Sildkraana montaaž uues hoones',
    'jib-crane-column': 'Iseseisev postkonsoolkraana töökojas',
    'lifting-clamp-2000': 'Eritellimusel tõsteseade, märgistus 2000 kg',
    'lifting-frame-loading': 'Tõsteraam mahalaadimisel',
    'lifting-beams-packed': 'Traaversid pakituna tarneks',
    'steel-components-pallets': 'Valmistatud terasdetailid alustel',
    'girders-workshop': 'Kraanatalade valmistamine töökojas',
    'girder-fabrication': 'Kõnniteepiirdega kasttala töökojas',
    'workshop-steel-beams': 'Montaažiks ettevalmistatud terastalad',
    'overhead-crane-installation': 'Sildkraana paigaldus kõrgusel',
    'steel-structure-installation': 'Teraskonstruktsiooni paigaldus korvtõstukilt',
    'hall-support-columns': 'Uude hoonesse paigaldatud kandepostid',
    'steel-frame-delivery': 'Terasraami mahalaadimine kraanaautoga',
    'girder-unloading-crane-truck': 'Kraanatala mahalaadimine objektil',
    'girder-unloading': 'Kliendile tarnitud kraanatala',
    'girders-on-trailer': 'Transpordiks laaditud kraanatalad',
    'girder-transport': 'Kraanatala teel kliendi juurde',
    'girder-packed-winter': 'Talviseks transpordiks pakitud kraanatala',
    'girder-packed-yard': 'Väljastamiseks valmis pakitud kraanatala',
    'gantry-crane-yard': 'Pukk-kraana välisplatsil',
    'double-girder-crane': 'Kahetalaline sildkraana tööstushoones',
    'overhead-crane-bright-hall': 'Sildkraana valges tööstushoones',
    'jib-crane-drawing': 'Elektritõstukiga postkonsoolkraana illustratsioon',
    welding: 'Keevitaja töö juures',
    'grinding-sparks': 'Terasdetaili lihvimine',
    'grinding-sparks-wide': 'Metalli lihvimisel tekkivad sädemed',
    'inspection-hands': 'Tehnik tööriistadega töötamas',
    'fabrication-hall': 'Metallitöötlemise tootmishoone',
    'crane-girder-panorama': 'Kollane kraanatala hoone lae all',
    'cranes-dusk': 'Kraanad õhtutaeva taustal',
  },

  faq: {
    eyebrow: 'Küsimused',
    title: 'Korduma kippuvad küsimused',
    items: [
      {
        q: 'Milliseid andmeid on pakkumise koostamiseks vaja?',
        a: 'Koorma kaal, vajalik tõstekõrgus ja haare või sildeava, paigalduskoht ning seadme kasutamise sagedus. Joonised ja fotod objektist aitavad meil õige lahenduse kiiremini välja pakkuda.',
      },
      {
        q: 'Kas valmistate seadmeid eritellimusel?',
        a: 'Jah. Eritellimusel seadmed ja üksikud tükitooted on meie peamine tugevus. Valmistame kliendi jooniste, spetsifikatsiooni ja ruumi iseärasuste järgi.',
      },
      {
        q: 'Kas paigaldate ja katsetate seadmed ka ise?',
        a: 'Jah. Töötame põhimõttel „võtmed kätte“: tootmine, transport, paigaldus, koormuskatsetus ja ohutuks kasutamiseks vajalik dokumentatsioon.',
      },
      {
        q: 'Kas töötate ka väljaspool Eestit?',
        a: 'Jah. Meie kliendid jagunevad võrdselt Eesti ja Soome vahel. Tootmisbaas Laagris, Tallinna ringtee ääres, tagab kiire ühenduse sadamatega.',
      },
      {
        q: 'Kas teie seadmed vastavad ohutusnõuetele?',
        a: 'Kõik tarnitavad tõsteseadmed vastavad EL-i ohutusnormidele ja kannavad CE-märgistust. Tooted vastavad asjakohastele EN standarditele.',
      },
    ],
  },

  cta: {
    eyebrow: 'Küsi pakkumist',
    title: 'Teil on tõsteülesanne? Leiame lahenduse.',
    text: 'Kirjutage meile või helistage tööpäeviti. Oleme valmis vastama teie küsimustele ja pakkuma parimaid tõstelahendusi vastavalt teie vajadustele.',
  },

  contact: {
    eyebrow: 'Kontakt',
    title: 'Asjatundlik nõustamine on vaid ühe kõne kaugusel',
    lead: 'Tõsteseadmete müük ja nõustamine — aitame leida teie ärile parima lahenduse. Kirjutage meile või helistage tööpäeviti.',
    detailsTitle: 'Kontaktandmed',
    formTitle: 'Saada päring',
    formLead: 'Kirjeldage koormat, mõõtmeid ja paigalduskohta. Joonised ja fotod saate saata e-postiga.',
    name: 'Nimi',
    company: 'Ettevõte',
    emailLabel: 'E-post',
    phoneLabel: 'Telefon',
    optional: 'valikuline',
    topic: 'Teema',
    topicPlaceholder: 'Vali teema',
    topicOther: 'Muu / ei ole veel kindel',
    message: 'Sõnum',
    messagePlaceholder: 'Nt konsoolkraana töökohale, koorem 500 kg, noole pikkus 4 m, seinakinnitus…',
    consent: 'Nõustun, et FIGR OÜ kasutab minu andmeid päringule vastamiseks.',
    privacyLink: 'Privaatsuspoliitika',
    submit: 'Saada päring',
    sending: 'Saatmine…',
    errors: {
      name: 'Palun sisestage oma nimi.',
      email: 'Palun sisestage korrektne e-posti aadress.',
      message: 'Palun kirjeldage päringut vähemalt 10 tähemärgiga.',
      consent: 'Palun kinnitage nõusolek andmete kasutamiseks.',
      summary: 'Palun kontrollige märgitud välju.',
    },
    mailto: {
      note: 'Päring avaneb teie e-posti rakenduses saatmiseks valmis kujul.',
      title: 'Teie päring on saatmiseks valmis',
      text: 'Avasime teie e-posti rakenduse täidetud päringuga. Kontrollige see üle ja vajutage „Saada“. Kui rakendus ei avanenud, kopeerige tekst ja saatke see aadressile',
      copy: 'Kopeeri päringu tekst',
      copied: 'Kopeeritud',
      again: 'Ava e-posti rakendus uuesti',
    },
    sent: {
      title: 'Aitäh, teie päring on saadetud',
      text: 'Saime teie päringu kätte ja võtame teiega tööpäevadel ühendust.',
    },
    failed: 'Saatmine ebaõnnestus. Proovige uuesti või kirjutage otse aadressile',
    newEnquiry: 'Uus päring',
    subject: 'Päring figr.ee kaudu',
    emailFields: {
      name: 'Nimi',
      company: 'Ettevõte',
      email: 'E-post',
      phone: 'Telefon',
      topic: 'Teema',
      message: 'Sõnum',
    },
  },

  privacy: {
    eyebrow: 'Privaatsus',
    title: 'Privaatsuspoliitika',
    lead: 'Kuidas FIGR OÜ töötleb selle veebilehe kaudu saadetud isikuandmeid.',
    updated: 'Viimati uuendatud: 3. detsember 2026',
    sections: [
      {
        title: 'Vastutav töötleja',
        text: 'Veebilehe kaudu saadetud isikuandmete eest vastutab FIGR OÜ (registrikood 11310198, Pärnu mnt 560, Laagri, 76505 Harju maakond). Kontakt: pavel.pissarenko@figr.ee.',
      },
      {
        title: 'Milliseid andmeid töötleme',
        text: 'Päringu saatmisel töötleme teie esitatud andmeid: nimi, ettevõte, e-posti aadress, telefoninumber ja sõnumi sisu.',
      },
      {
        title: 'Eesmärk ja õiguslik alus',
        text: 'Kasutame andmeid ainult teie päringule vastamiseks ja teie soovil pakkumise koostamiseks. Me ei kasuta neid otseturunduseks ega müü kolmandatele isikutele.',
      },
      {
        title: 'Säilitamine',
        text: 'Säilitame päringuid nii kaua, kui on vaja nende menetlemiseks ja võimalikuks edasiseks koostööks. Seejärel need kustutatakse, kui seadus ei nõua pikemat säilitamist.',
      },
      {
        title: 'Küpsised ja salvestus',
        text: 'See veebileht ei kasuta reklaami- ega analüütikaküpsiseid. Teie keelevalik salvestatakse brauseri kohalikku mällu, et leht avaneks järgmisel korral samas keeles.',
      },
      {
        title: 'Teie õigused',
        text: 'Teil on õigus taotleda oma andmetega tutvumist, nende parandamist või kustutamist ning esitada vastuväiteid nende töötlemisele, kirjutades aadressile pavel.pissarenko@figr.ee. Samuti on teil õigus pöörduda Andmekaitse Inspektsiooni poole.',
      },
    ],
  },

  notFound: {
    eyebrow: 'Viga 404',
    title: 'Seda lehte ei leitud',
    text: 'Leht võib olla teisaldatud või seda ei ole enam olemas. Proovige mõnda allolevatest linkidest.',
    home: 'Avalehele',
    products: 'Vaata tooteid',
  },

  footer: {
    description:
      'Tööstuslikud tõsteseadmed ja eritellimusel metallkonstruktsioonid. Tootmine, paigaldus ja katsetamine alates 2006. aastast.',
    products: 'Tooted',
    services: 'Teenused',
    company: 'Ettevõte',
    contact: 'Kontakt',
    rights: 'Kõik õigused kaitstud.',
    facebook: 'FIGR Facebookis',
  },
};
