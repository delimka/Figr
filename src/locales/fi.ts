import type { Messages } from './en';

// Suomi: FIGR:n asiakkaista puolet on Suomessa.
export const fi: Messages = {
  meta: {
    siteName: 'FIGR OÜ',
    home: {
      title: 'FIGR OÜ — nostolaitteet ja räätälöidyt teräsratkaisut',
      description:
        'Kääntönosturit, pukkinosturit, siltanosturijärjestelmät ja nostopalkit tilauksesta Laagrissa, Virossa. Valmistus, asennus ja koekuormitus vuodesta 2006.',
    },
    products: {
      title: 'Tuotteet — nosturit ja nostopalkit',
      description:
        'Kääntönosturit, pukkinosturit, siltanosturijärjestelmät ja sertifioidut nostopalkit – suunniteltu kuorman, tilan ja työnkulun mukaan.',
    },
    services: {
      title: 'Palvelut — hitsaus, asennus ja tarkastukset',
      description:
        'Sertifioitu hitsaus ja metallityöt, nostureiden ja nosturiratojen asennus, määräaikaistarkastukset ja nostolaitteiden koekuormitus.',
    },
    gallery: {
      title: 'Galleria — toteutetut projektit',
      description:
        'Kuvia FIGR:n projekteista: räätälöidyt nostopalkit, nosturin pääkannattajat, toimitukset ja nosturiasennukset Virossa ja Suomessa.',
    },
    about: {
      title: 'Tietoa FIGR OÜ:sta',
      description:
        'FIGR OÜ on virolaisomisteinen teollisuuden nostolaitteiden ja räätälöityjen metallirakenteiden valmistaja, perustettu vuonna 2006.',
    },
    contact: {
      title: 'Yhteystiedot — pyydä tarjous',
      description:
        'Ota yhteyttä FIGR OÜ:hun Laagrissa: +372 52 66 828, pavel.pissarenko@figr.ee. Avoinna maanantaista perjantaihin klo 8.00–17.00.',
    },
    privacy: {
      title: 'Tietosuojaseloste',
      description: 'Miten FIGR OÜ käsittelee figr.ee-sivuston kautta lähetettyjä henkilötietoja.',
    },
    notFound: {
      title: 'Sivua ei löytynyt',
      description: 'Etsimääsi sivua ei ole olemassa tai se on siirretty.',
    },
  },

  nav: {
    home: 'Etusivu',
    products: 'Tuotteet',
    services: 'Palvelut',
    gallery: 'Galleria',
    about: 'Meistä',
    contact: 'Yhteystiedot',
    quote: 'Pyydä tarjous',
    menu: 'Avaa valikko',
    menuTitle: 'Valikko',
    close: 'Sulje',
    language: 'Kieli',
    skip: 'Siirry sisältöön',
    allProducts: 'Kaikki tuotteet',
    allServices: 'Kaikki palvelut',
    mainNavigation: 'Päävalikko',
    breadcrumb: 'Murupolku',
  },

  common: {
    requestQuote: 'Pyydä tarjous',
    learnMore: 'Lue lisää',
    viewDetails: 'Katso tiedot',
    call: 'Soita meille',
    writeEmail: 'Lähetä sähköpostia',
    phone: 'Puhelin',
    email: 'Sähköposti',
    address: 'Osoite',
    hoursLabel: 'Aukioloajat',
    hours: 'ma–pe 8.00–17.00',
    weekend: 'la–su suljettu',
    directions: 'Reittiohjeet',
    companyDetails: 'Yrityksen tiedot',
    registryCode: 'Rekisterikoodi',
    vat: 'ALV-numero',
    since: 'Vuodesta 2006',
    stockNote: 'Kuvituskuva',
    previous: 'Edellinen',
    next: 'Seuraava',
    close: 'Sulje',
    photoCounter: (current: number, total: number) => `${current} / ${total}`,
  },

  home: {
    hero: {
      eyebrow: 'Fight Against Gravity',
      title: 'Nostolaitteet, jotka on tehty teidän työhönne.',
      lead: 'FIGR OÜ suunnittelee, valmistaa ja asentaa kääntönostureita, pukkinostureita, siltanosturijärjestelmiä ja nostopalkkeja – teidän mittojenne ja teknisten vaatimustenne mukaan.',
      primary: 'Pyydä tarjous',
      secondary: 'Tutustu tuotteisiin',
      imageAlt: 'Kaksi siltanosturia koekuormituksessa tuotantohallissa',
      badges: [
        'Vuodesta 2006',
        'CE-merkityt laitteet',
        'Hitsaus standardien EN 1090 ja EN ISO 3834 mukaan',
        'Viro ja Suomi',
      ],
    },
    intro: {
      eyebrow: 'FIGR OÜ',
      title: 'Luotettava kumppani teollisessa nostamisessa vuodesta 2006.',
      paragraphs: [
        'FIGR OÜ on virolaisomisteinen valmistaja, joka on erikoistunut teollisuuden nostolaitteisiin ja räätälöityihin metallirakenteisiin. Mottomme Fight Against Gravity kiteyttää tavoitteemme: auttaa teitä hallitsemaan raskaat kuormat ja tehdä jokaisesta nostosta turvallinen, tarkka ja tehokas.',
        'Jokaisella tuotantolinjalla ja verstaalla on omat erityispiirteensä, eivätkä vakioratkaisut aina sovi. Siksi mittatilauslaitteet ovat toimintamme ydin.',
      ],
      facts: [
        { value: '2006', label: 'yrityksen perustamisvuosi' },
        { value: '50 / 50', label: 'asiakkaat Virossa ja Suomessa' },
        { value: '125–5\u00a0000 kg', label: 'kääntönosturien nostokapasiteetti' },
        { value: 'Avaimet käteen', label: 'valmistuksesta sertifiointiin' },
      ],
      cta: 'Lisää FIGR:stä',
    },
    products: {
      eyebrow: 'Tuotteet',
      title: 'Luotettavat nostolaitteet teollisuuden käyttöön',
      lead: 'Yksittäisestä työpisteestä koko tuotantohalliin – laitteet suunnitellaan kuorman, rakennuksen ja työnkulun mukaan.',
    },
    why: {
      eyebrow: 'Miksi FIGR',
      title: 'Insinöörimäinen ote jokaiseen nostotehtävään',
      items: [
        {
          title: 'Tehty vaatimustenne mukaan',
          text: 'Toimitamme kääntönostureita, siirrettäviä pukkinostureita ja nostopalkkeja tarkalleen teidän mittojenne ja teknisten vaatimustenne mukaan.',
        },
        {
          title: 'Täysin standardien mukaiset',
          text: 'Kaikki toimittamamme nostolaitteet täyttävät EU:n turvallisuusvaatimukset ja ovat CE-merkittyjä.',
        },
        {
          title: 'Valmiina vaativiin projekteihin',
          text: 'Kun ongelmaanne ei ole vakioratkaisua, valitsemme ja muokkaamme sellaisen alusta alkaen juuri teidän tarpeisiinne.',
        },
        {
          title: 'Avaimet käteen -toimitus',
          text: 'Metallityöt, valmistus, kuljetus, asennus, koekuormitus ja sertifiointi – yhdeltä kumppanilta.',
        },
      ],
    },
    services: {
      eyebrow: 'Palvelut',
      title: 'Teolliset palvelut ja metallityöt',
      lead: 'Laaja valikoima tukipalveluita – hitsauksesta asennukseen, huoltotarkastuksiin ja laitteiden testaukseen.',
    },
    process: {
      eyebrow: 'Näin toimimme',
      title: 'Tiedustelusta testattuun, toimivaan ratkaisuun',
      steps: [
        {
          title: 'Tiedustelu',
          text: 'Lähettäkää meille kuorman paino, mitat, piirustukset tai kuvia kohteesta. Tarkennamme yksityiskohdat yhdessä.',
        },
        {
          title: 'Ratkaisu',
          text: 'Määrittelemme kokoonpanon ja teknisen laajuuden ja laadimme projektistanne tarjouksen.',
        },
        {
          title: 'Valmistus',
          text: 'Valmistus ja sertifioitu hitsaus Laagrin konepajassamme piirustusten ja toleranssien mukaan.',
        },
        {
          title: 'Asennus',
          text: 'Kuljetus, asennus kohteessanne ja rakenteiden tarkka linjaus.',
        },
        {
          title: 'Testaus',
          text: 'Koekuormitus, dokumentaatio ja turvalliseen käyttöön valmiin laitteen luovutus.',
        },
      ],
    },
    gallery: {
      eyebrow: 'Työmme',
      title: 'Valmistettu, toimitettu ja asennettu',
      lead: 'Todellisia projekteja konepajastamme ja asiakkaidemme kohteista – räätälöidyistä nostopalkeista kokonaisiin nosturiasennuksiin.',
      cta: 'Avaa galleria',
    },
    qualifications: {
      eyebrow: 'Pätevyydet',
      title: 'Pätevät ja luvitetut tekijät vaativiin töihin',
      lead: 'Asiantuntijoillamme on kaikki luvat ja oikeudet, joita vaativien teknisten töiden turvallinen toteuttaminen edellyttää.',
      items: [
        'Eurooppalaiset hitsaussertifikaatit',
        'Hitsaus standardien EN 1090 ja EN ISO 3834 mukaan',
        'Tulityökortit',
        'Luvat korkealla työskentelyyn',
        'Nosturien ja nostolaitteiden käyttöoikeudet',
        'Trukin ja kuormaajan kuljettajan oikeudet',
      ],
    },
  },

  products: {
    eyebrow: 'Tuotteet',
    title: 'Nostolaitteet ja räätälöidyt ratkaisut',
    lead: 'Kääntönosturit, pukkinosturit, siltanosturijärjestelmät ja nostopalkit. Kaikki tuotteet ovat EN-standardien mukaisia, ja ne sovitetaan kuormaanne, tilaanne ja työnkulkuunne.',
    customTitle: 'Tarvitsetteko jotain, mitä luettelossa ei ole?',
    customText:
      'Päävahvuutemme ovat mittatilauslaitteet ja yksittäiskappaleet, jotka valmistetaan tarkalleen piirustustenne, vaatimustenne ja tilanne erityispiirteiden mukaan.',
    keySpecs: 'Keskeiset tiedot',
    overviewTitle: 'Yleiskuvaus',
    typesTitle: 'Saatavilla olevat ratkaisut',
    specsTitle: 'Tekniset tiedot',
    applicationsTitle: 'Tyypilliset käyttökohteet',
    checklistTitle: 'Tarkkaa tarjousta varten kertokaa meille',
    checklistNote: 'Ettekö ole varma kaikista kohdista? Lähettäkää se, mitä tiedätte – autamme määrittelemään loput.',
    photosTitle: 'Kuvat',
    relatedTitle: 'Muut tuotteet',
    items: {
      jib: {
        name: 'Kääntönosturit',
        short: 'Nostokykyä suoraan työpisteeseen.',
        lead: 'Seinäkiinnitteiset, pylväs- ja nivelpuomikääntönosturit – kompakteista työpisteratkaisuista suuriin teollisuusjärjestelmiin.',
        body: [
          'Kääntönosturi tuo nostokyvyn juuri sinne, missä työ tehdään: koneelle, kokoonpanopöydälle tai lastauspisteeseen. Tarjoamme seinäkiinnitteisiä nostureita, lattiaan asennettavia pylväsnostureita sekä nivelpuomimalleja, joilla työskentely onnistuu esteiden ympäri.',
          'Suunnittelemme jokaisen nosturin asiakkaan tarpeiden mukaan ja varmistamme tarkan tasauksen sekä parhaan mahdollisen työtehokkuuden. Kaikki tuotteet ovat EN-standardien mukaisia.',
        ],
        highlights: ['125–5\u00a0000 kg', 'Puomi 2–6 m', 'Käsi- tai sähkökääntö'],
        specs: [
          ['Nostokapasiteetti', '125–5\u00a0000 kg'],
          ['Puomin pituus', 'Vakioratkaisut 2–6 m'],
          ['Kääntö', 'Käsikäyttöinen tai sähköinen'],
          ['Kiinnitys', 'Seinä, vapaasti seisova pylväs tai nivelpuomi'],
          ['Vaatimustenmukaisuus', 'EN-standardit, CE-merkintä'],
        ],
        types: [
          {
            title: 'Seinäkääntönosturit',
            text: 'Kiinnitetään kantavaan seinään tai rakennuksen pilariin, jolloin lattiatila jää vapaaksi.',
          },
          {
            title: 'Pylväskääntönosturit',
            text: 'Asennetaan lattiaan juuri sinne, missä niitä tarvitaan, rakennuksesta riippumatta.',
          },
          {
            title: 'Nivelpuomikääntönosturit',
            text: 'Nivelletty puomi ulottuu pilarien, koneiden ja muiden esteiden ympäri.',
          },
        ],
        applications: [
          'Koneistus- ja kokoonpanotyöpisteet',
          'Tuotantolinjat ja lastauspisteet',
          'Verstaat ja huoltotilat',
          'Varastot ja lähettämöt',
        ],
        checklist: [
          'Kuorman enimmäispaino',
          'Tarvittava puomin pituus ja kääntökulma',
          'Nostokorkeus',
          'Kiinnitystapa ja kuvia asennuspaikasta',
          'Käsi- vai sähkökääntö, toivottu nostin',
          'Sisä- vai ulkokäyttö ja käyttötiheys',
        ],
      },
      gantry: {
        name: 'Pukkinosturit',
        short: 'Tukeva runko kaikkialle, missä pitää nostaa.',
        lead: 'Siirrettävät ja kiinteät pukkinosturit (portaalinosturit) tuotantohalleihin ja varastoihin – kevyistä siirrettävistä rakenteista kiinteisiin teollisuusjärjestelmiin.',
        body: [
          'Pukkinosturin nostomekanismi on sen omassa rungossa, joten se ei ole riippuvainen rakennuksen rakenteista. Siirrettävä pukkinosturi kulkee työn luo, kiinteä järjestelmä palvelee määriteltyä nostoaluetta.',
          'Toimitamme ja asennamme kokonaisratkaisuja: nosturin lisäksi rakennamme määräysten mukaiset nosturiradat ja tukirakenteet sekä asennamme tarvittaessa radio-ohjauksen. Tarkka linjaus ja tasainen kulku ovat ratkaisevia pitkän ja turvallisen käytön kannalta tehtaissa ja varastoissa. Kaikki tuotteet ovat EN-standardien mukaisia.',
        ],
        highlights: ['Siirrettävä tai kiinteä', 'Nosturiradat mukana', 'Radio-ohjaus'],
        specs: [
          ['Kokoonpano', 'Siirrettävä tai kiinteä'],
          ['Rakenne', 'Jäykkä ja vakaa teräsrunko raskaaseen teollisuuskäyttöön'],
          ['Liikkuvuus', 'Lukittavat polyuretaanipyörät, jotka eivät vahingoita lattiaa'],
          ['Ohjaus', 'Riippuohjain tai radio-ohjaus'],
          ['Kapasiteetti ja mitat', 'Suunnitellaan projektinne mukaan'],
        ],
        types: [
          {
            title: 'Siirrettävät pukkinosturit',
            text: 'Kevyet, siirrettävät rakenteet lukittavilla polyuretaanipyörillä verstaisiin ja huoltotiloihin.',
          },
          {
            title: 'Kiinteät pukkinosturit',
            text: 'Järjestelmät määritellylle nostoalueelle tuotantohalleissa, varastoissa ja piha-alueilla.',
          },
          {
            title: 'Nosturiradat ja tukirakenteet',
            text: 'Nosturiradat ja kantavat rakenteet rakennetaan ja linjataan osana toimitusta.',
          },
        ],
        applications: ['Tuotantohallit', 'Varastot ja varastoalueet', 'Huolto- ja korjaamot', 'Piha- ja lastausalueet'],
        checklist: [
          'Kuorman enimmäispaino',
          'Jänneväli ja nostokorkeus',
          'Siirrettävä vai kiinteä, kulkumatka',
          'Lattian tai perustusten olosuhteet',
          'Sisä- vai ulkokäyttö',
          'Toivottu ohjaus: riippuohjain vai radio-ohjaus',
        ],
      },
      beams: {
        name: 'Nostopalkit ja levitinpalkit',
        short: 'Oikeat nostopisteet jokaiselle kuormalle.',
        lead: 'Sertifioidut nostopalkit ja levitinpalkit tilauksesta – yksinkertaisista nostopalkeista säädettäviin järjestelmiin ja erikoisnostokehikoihin.',
        body: [
          'Kuorman muoto, paino ja painopiste ratkaisevat, miten se pitää nostaa. Valmistamme nostopalkit kuorman ja nosto-olosuhteiden mukaan, jotta kuorma jakautuu tasaisesti ja pysyy vakaana.',
          'Jokainen tuote valmistetaan asiakkaan teknisten vaatimusten mukaan, mikä takaa turvallisen ja tehokkaan käsittelyn sekä voimassa olevien turvallisuusstandardien noudattamisen. Kaikki tuotteet ovat EN-standardien mukaisia.',
        ],
        highlights: ['Mittatilauksesta', 'Sertifioitu', 'Kiinteä tai säädettävä'],
        specs: [
          ['Tyypit', 'Suorat nostopalkit, H-kehikot, BIG-BAG-kehikot, säädettävät järjestelmät'],
          ['Suunnittelu', 'Kuorman ja nosto-olosuhteiden mukaan'],
          ['Käyttöalat', 'Metalliteollisuus, rakentaminen ja satamat'],
          ['Vaatimustenmukaisuus', 'EN-standardit, sertifioitu'],
        ],
        types: [
          {
            title: 'Suorat nostopalkit',
            text: 'Jakavat kuorman kahden tai useamman nostopisteen kesken pitkille ja taipuisille kuormille.',
          },
          { title: 'H-kehikot', text: 'Nelipistenosto leveille kuormille, levyille ja rakenteille.' },
          { title: 'BIG-BAG-kehikot', text: 'Suursäkkien turvallinen käsittely kiinteällä nostogeometrialla.' },
          { title: 'Säädettävät järjestelmät', text: 'Siirrettävät nostopisteet kooltaan vaihteleville kuormille.' },
        ],
        applications: [
          'Metallintyöstö ja teräsrakenteet',
          'Rakentaminen ja betonielementit',
          'Satamat ja logistiikka',
          'Koneasennukset',
        ],
        checklist: [
          'Kuorman paino ja mitat',
          'Nostopisteiden sijainti ja painopiste',
          'Nostoon käytettävä nosturi ja koukku',
          'Käytettävissä oleva vapaa korkeus',
          'Kiinteä vai säädettävä rakenne',
          'Käyttöympäristö ja käyttötiheys',
        ],
      },
      overhead: {
        name: 'Siltanosturit ja nosturiradat',
        short: 'Vapaa lattia, koko halli ulottuvilla.',
        lead: 'Siltanosturijärjestelmät nosturiratoineen ja tukirakenteineen – valmistettu, asennettu, linjattu ja koekuormitettu rakennuksessanne.',
        body: [
          'Siltanosturi liikuttaa kuormia työalueen yläpuolella ja pitää lattian vapaana tuotannolle. Valmistamme nosturin pääkannattajat omassa konepajassamme, rakennamme määräysten mukaiset nosturiradat ja tukirakenteet sekä asennamme järjestelmän kohteessanne.',
          'Nosturiradan tarkka linjaus on ratkaisevaa tasaisen kulun sekä pitkän ja turvallisen käytön kannalta. Asennuksen jälkeen teemme koekuormituksen ja luovutamme dokumentaation. Kaikki toimittamamme nostolaitteet täyttävät EU:n turvallisuusvaatimukset (CE-merkintä).',
        ],
        highlights: ['Radat ja rakenteet', 'Asennus kohteessa', 'Koekuormitus'],
        specs: [
          ['Laajuus', 'Nosturi, nosturirata ja tukirakenteet'],
          ['Pääkannattajat', 'Yksi- tai kaksipalkkinen, valmistettu omassa konepajassamme'],
          ['Asennus', 'Asiakkaan kohteessa, tarkasti linjattuna'],
          ['Testaus', 'Koekuormitus ja dokumentaatio luovutuksessa'],
          ['Kapasiteetti ja jänneväli', 'Suunnitellaan rakennuksenne ja tehtävänne mukaan'],
        ],
        types: [
          {
            title: 'Siltanosturit',
            text: 'Yksi- tai kaksipalkkinen rakenne valitaan kuorman, jännevälin ja koukkukorkeuden mukaan.',
          },
          { title: 'Nosturiradat', text: 'Ratapalkit ja kiskot asennetaan ja linjataan rakennuksen pituussuunnassa.' },
          {
            title: 'Tukirakenteet',
            text: 'Pilarit ja teräsrakenteet silloin, kun rakennus ei kanna nosturirataa.',
          },
        ],
        applications: ['Tuotantohallit', 'Metalli- ja konepajat', 'Varastot', 'Kokoonpano- ja huoltohallit'],
        checklist: [
          'Nostokapasiteetti',
          'Jänneväli ja nosturiradan pituus',
          'Tarvittava koukkukorkeus ja rakennuksen piirustukset',
          'Olemassa oleva nosturirata vai uusi tukirakenne',
          'Käytön intensiteetti',
          'Sähkönsyöttö ja toivottu ohjaus',
        ],
      },
    },
  },

  services: {
    eyebrow: 'Palvelut',
    title: 'Teolliset palvelut ja metallityöt',
    lead: 'Laaja valikoima tukipalveluita – hitsauksesta ja asennuksesta nostolaitteiden tarkastuksiin ja koekuormituksiin.',
    includedTitle: 'Palveluun sisältyy',
    photosTitle: 'Kuvat',
    relatedTitle: 'Muut palvelut',
    items: {
      metalwork: {
        name: 'Hitsaus- ja metallityöt',
        short: 'Sertifioitu hitsaus ja tarkka sovitus.',
        lead: 'Sertifioitu hitsaus standardien EN 1090 ja EN ISO 3834 vaatimusten mukaisesti sekä tarkat sovitustyöt. Valmistamme, sovitamme ja kokoamme vaativia metallirakenteita.',
        body: [
          'Laagrin tuotannossamme on nykyaikaiset laitteet ja optimoidut prosessit kaikkiin tarvittaviin hitsaus- ja sovitustöihin. Päähitsaajillamme on viralliset eurooppalaiset hitsaussertifikaatit, jotka vahvistavat hitsien laadun tiukkojen teollisuusstandardien mukaisesti.',
          'Työskentelemme piirustusten ja toleranssivaatimusten mukaan ja varmistamme jokaisen kokoonpanon parhaan mahdollisen tarkkuuden – yksittäisistä osista kokonaisiin nosturin pääkannattajiin ja teräsrakenteisiin.',
        ],
        included: [
          'Hitsaus standardien EN 1090 ja EN ISO 3834 vaatimusten mukaan',
          'Metallirakenteiden valmistus ja sovitus',
          'Vaativien hitsattujen rakenteiden kokoonpano',
          'Yksittäiskappaleet ja mittatilaustuotteet piirustusten mukaan',
          'Nosturin pääkannattajat, kehikot ja nostoapuvälineet',
          'Tarkkuus piirustusten toleranssien mukaan',
        ],
        highlights: [
          { title: 'Sertifioidut hitsaajat', text: 'Viralliset eurooppalaiset hitsaussertifikaatit.' },
          { title: 'Piirustustenne mukaan', text: 'Mitat ja toleranssit määritysten mukaan.' },
          { title: 'Valmis kokoonpanoon', text: 'Kokonaisuudet, jotka sopivat kohteessa tarkasti.' },
        ],
      },
      installation: {
        name: 'Asennus ja kokoonpano',
        short: 'Nopea, turvallinen ja tarkka asennus.',
        lead: 'Nostureiden, nosturiratojen ja muiden nostolaitteiden ammattimainen asennus asiakkaan kohteessa – kaikkia rakennus- ja turvallisuusmääräyksiä tarkasti noudattaen.',
        body: [
          'Asennamme nosturit, nosturiradat ja muut nostolaitteet kohteeseenne nopeasti ja turvallisesti ja varmistamme kantavien rakenteiden tarkan asennuksen.',
          'Asiantuntijoillamme on vaativien töiden edellyttämät luvat: tulityökortit, luvat korkealla työskentelyyn, nosturien ja nostolaitteiden käyttöoikeudet sekä trukin ja kuormaajan kuljettajan oikeudet.',
        ],
        included: [
          'Nostureiden ja nostolaitteiden asennus',
          'Nosturiradat ja tukirakenteet',
          'Tarkka linjaus ja tasaus',
          'Kuljetus ja nostot kohteessa',
          'Tulityöt ja korkealla tehtävät työt',
          'Koekuormitus käyttöönotossa',
        ],
        highlights: [
          { title: 'Turvallisuus ensin', text: 'Työt rakennus- ja turvallisuusmääräysten mukaan.' },
          { title: 'Luvitetut asiantuntijat', text: 'Tulityöt, korkealla työskentely, nosturit ja trukit.' },
          { title: 'Yksi kumppani', text: 'Kuljetuksesta käyttöönottoon.' },
        ],
      },
      inspection: {
        name: 'Tarkastukset ja koekuormitus',
        short: 'Laitteidenne turvallisuus dokumentoituna.',
        lead: 'Nostureiden ja nostoapuvälineiden määräaikaiset tekniset tarkastukset ja pakolliset koekuormitukset sekä tarvittava tekninen dokumentaatio.',
        body: [
          'Teemme nostureiden ja nostoapuvälineiden määräaikaiset tekniset tarkastukset sekä pakolliset koekuormitukset.',
          'Töiden jälkeen laadimme tarvittavan teknisen dokumentaation ja raportit, jotka vahvistavat, että laitteet ovat turvallisia, luotettavia ja lainsäädännön mukaisia.',
        ],
        included: [
          'Nostureiden määräaikainen tekninen tarkastus',
          'Pakollinen koekuormitus',
          'Nostoapuvälineiden ja nostopalkkien tarkastus',
          'Laitteiden kunnon arviointi',
          'Tekninen dokumentaatio ja raportit',
          'Uusien laitteiden testaus luovutuksessa',
        ],
        highlights: [
          { title: 'Dokumentoitu', text: 'Raportit ja tekninen dokumentaatio.' },
          { title: 'Vaatimusten mukainen', text: 'Lakisääteisten vaatimusten mukaisesti.' },
          { title: 'Luotettava', text: 'Varmuutta jokaiseen nostoon.' },
        ],
      },
    },
  },

  about: {
    eyebrow: 'Meistä',
    title: 'Luotettava nostolaitekumppani vuodesta 2006',
    lead: 'FIGR OÜ on vakaa ja pitkään toiminut virolaisomisteinen valmistaja, joka on erikoistunut teollisuuden nostolaitteisiin ja räätälöityihin metallirakenteisiin.',
    storyTitle: 'Lyhyesti',
    story: [
      'Vuoden 2006 lopussa tapahtuneesta perustamisesta lähtien olemme keskittyneet turvallisten, tarkkojen ja tehokkaiden nostoratkaisujen luomiseen.',
      'Tuotantotukikohtamme sijaitsee strategisesti Laagrissa, Tallinnan rajalla. Liikenteen solmukohta takaa nopean ja sujuvan logistiikan kaikkialle Viroon ja Tallinnan kehätien kautta satamiin.',
      'Asiakkaamme jakautuvat tasan Viron ja Suomen markkinoiden kesken. Palvelemme hyvin erikokoisia yrityksiä eri toimialoilta – pienistä verstaista suuriin tuotantolaitoksiin ja teollisuusyrityksiin.',
    ],
    facts: [
      { value: '2006', label: 'perustettu vuoden lopussa' },
      { value: '50 / 50', label: 'virolaiset ja suomalaiset asiakkaat' },
      { value: 'Laagri', label: 'tuotantotukikohta Tallinnan rajalla' },
    ],
    capabilityEyebrow: 'Tekninen osaaminen',
    capabilityTitle: 'Pätevyys, turvallisuus ja tekninen osaaminen',
    capability: [
      'Tiimimme koostuu asiantuntijoista, jotka varmistavat jokaisen valmistamamme rakenteen parhaan mahdollisen luotettavuuden. Tuotannossa on nykyaikaiset laitteet ja optimoidut prosessit kaikkiin tarvittaviin hitsaus- ja sovitustöihin. Päähitsaajillamme on viralliset eurooppalaiset hitsaussertifikaatit, jotka vahvistavat hitsien laadun tiukkojen teollisuusstandardien mukaisesti.',
      'Kiinnitämme poikkeuksellista huomiota työturvallisuuteen ja määräysten noudattamiseen. Asiantuntijoillamme on kaikki vaativien teknisten tehtävien edellyttämät luvat ja oikeudet:',
    ],
    licences: [
      'Tulityökortit',
      'Luvat turvalliseen asennustyöhön korkealla',
      'Nosturien ja nostolaitteiden käyttöoikeudet',
      'Trukin ja kuormaajan kuljettajan oikeudet',
    ],
    advantagesEyebrow: 'Etumme',
    advantagesTitle: 'Miksi valita FIGR:n nostolaitteet?',
    advantages: [
      {
        title: 'Avaimet käteen -palvelu',
        text: 'Hoidamme koko prosessin – metallitöistä ja valmistuksesta kuljetukseen, asennukseen, koekuormitukseen ja viralliseen sertifiointiin. Saatte valmiin ja luotettavan tuotteen yhdeltä kumppanilta.',
      },
      {
        title: 'Yksilöllinen ote ja mittatilaukset',
        text: 'Emme rajoitu sarjatuotantoon. Päävahvuutemme on ainutlaatuisten mittatilauslaitteiden ja yksittäiskappaleiden valmistus tarkalleen asiakkaan piirustusten, vaatimusten ja tilan erityispiirteiden mukaan.',
      },
      {
        title: 'Asiakaslähtöisyys ja joustavuus',
        text: 'Emme pelkää vaativia teknisiä haasteita. Löydämme toimivat ja turvalliset ratkaisut myös kaikkein epätavallisimpiin tehtäviin.',
      },
    ],
    mottoEyebrow: 'Mottomme',
    mottoTitle: 'Fight Against Gravity',
    motto:
      'Mottomme ei ole pelkkä iskulause vaan insinööriperiaate. Emme pelkää suunnitella ja toteuttaa rohkeita, epätavallisia ratkaisuja, jotka auttavat asiakkaitamme selviytymään raskaista kuormista joka päivä. Jos vakiotuote ei sovi tuotantoonne, FIGR OÜ luo ratkaisun, joka toimii.',
    locationTitle: 'Tervetuloa tuotantotukikohtaamme',
    locationText: 'Konepajamme ja toimistomme sijaitsevat Laagrissa, Tallinnan kehätien vieressä.',
  },

  gallery: {
    eyebrow: 'Galleria',
    title: 'Toteutetut projektit ja luotettavat ratkaisut',
    lead: 'Valikoima töistämme – mittatilauksena tehdyistä nostopalkeista vaativiin nosturijärjestelmien asennuksiin. Jokainen projekti osoittaa laatumme ja sitoutumisemme turvallisuuteen.',
    filterLabel: 'Suodata kuvia',
    filters: {
      all: 'Kaikki työt',
      cranes: 'Nosturit',
      beams: 'Nostopalkit',
      fabrication: 'Valmistus',
      installation: 'Asennus ja toimitus',
    },
    count: (n: number) => (n === 1 ? '1 kuva' : `${n} kuvaa`),
    open: (caption: string) => `Avaa kuva: ${caption}`,
    viewer: 'Kuvankatselu',
  },

  photos: {
    'overhead-cranes-load-test': 'Kahden siltanosturin koekuormitus tuotantohallissa',
    'overhead-crane-hall': 'Siltanosturi tuotantohallissa',
    'overhead-crane-roof': 'Siltanosturi ja sähkönostin kattoristikoiden alla',
    'crane-girder-hoist': 'Nosturin pääkannattaja ja sähkönostin nosturiradalla',
    'girder-10t-hoist': '10 t:n nosturin pääkannattaja, nostin ja kaapelivaunusto',
    'overhead-crane-scissor-lift': 'Siltanosturin asennus uudessa hallissa',
    'jib-crane-column': 'Pylväskääntönosturi verstaalla',
    'lifting-clamp-2000': 'Mittatilauksena tehty nostolaite, merkintä 2\u00a0000 kg',
    'lifting-frame-loading': 'Nostokehikko käytössä purkamisen aikana',
    'lifting-beams-packed': 'Nostopalkit pakattuina lähetystä varten',
    'steel-components-pallets': 'Valmistettuja teräsosia lavoilla',
    'girders-workshop': 'Nosturin pääkannattajia valmistuksessa konepajalla',
    'girder-fabrication': 'Kotelopalkki ja kulkusillan kaide konepajalla',
    'workshop-steel-beams': 'Kokoonpanoa varten valmistellut teräspalkit',
    'overhead-crane-installation': 'Siltanosturin asennus korkealla',
    'steel-structure-installation': 'Teräsrakenteen asennus henkilönostimesta',
    'hall-support-columns': 'Uuteen halliin asennetut tukipilarit',
    'steel-frame-delivery': 'Teräsrungon purku nosturiautolla',
    'girder-unloading-crane-truck': 'Nosturin pääkannattajan purku kohteessa',
    'girder-unloading': 'Nosturin pääkannattaja toimitettu asiakkaalle',
    'girders-on-trailer': 'Nosturin pääkannattajat lastattuina kuljetusta varten',
    'girder-transport': 'Nosturin pääkannattaja matkalla asiakkaalle',
    'girder-packed-winter': 'Talvikuljetusta varten suojattu nosturin pääkannattaja',
    'girder-packed-yard': 'Pakattu nosturin pääkannattaja valmiina lähtöön',
    'gantry-crane-yard': 'Pukkinosturi ulkona piha-alueella',
    'double-girder-crane': 'Kaksipalkkinen siltanosturi teollisuushallissa',
    'overhead-crane-bright-hall': 'Siltanosturi valoisassa teollisuushallissa',
    'jib-crane-drawing': 'Kuvitus pylväskääntönosturista ja sähkönostimesta',
    welding: 'Hitsaaja työssä',
    'grinding-sparks': 'Teräsosan hiominen',
    'grinding-sparks-wide': 'Kipinöitä metallin hionnasta',
    'inspection-hands': 'Asentaja työskentelee työkaluilla',
    'fabrication-hall': 'Metallituotteiden valmistushalli',
    'crane-girder-panorama': 'Keltainen nosturin pääkannattaja hallin katon alla',
    'cranes-dusk': 'Nostureita iltataivasta vasten',
  },

  faq: {
    eyebrow: 'Kysymyksiä',
    title: 'Usein kysytyt kysymykset',
    items: [
      {
        q: 'Mitä tietoja tarvitsette tarjousta varten?',
        a: 'Kuorman painon, tarvittavan nostokorkeuden ja ulottuman tai jännevälin, asennuspaikan sekä tiedon siitä, kuinka usein laitetta käytetään. Piirustukset ja kuvat kohteesta auttavat meitä ehdottamaan oikean ratkaisun nopeammin.',
      },
      {
        q: 'Valmistatteko mittatilauslaitteita?',
        a: 'Kyllä. Mittatilauslaitteet ja yksittäiskappaleet ovat päävahvuutemme. Valmistamme asiakkaan piirustusten, vaatimusten ja tilan erityispiirteiden mukaan.',
      },
      {
        q: 'Asennatteko ja testaatteko myös laitteet?',
        a: 'Kyllä. Toimimme avaimet käteen -periaatteella: valmistus, kuljetus, asennus, koekuormitus ja turvalliseen käyttöön vaadittava dokumentaatio.',
      },
      {
        q: 'Toimitteko myös Viron ulkopuolella?',
        a: 'Kyllä. Asiakkaamme jakautuvat tasan Viron ja Suomen kesken. Tukikohtamme Laagrissa, Tallinnan kehätien vieressä, tarjoaa nopean yhteyden satamiin.',
      },
      {
        q: 'Täyttävätkö laitteenne turvallisuusvaatimukset?',
        a: 'Kaikki toimittamamme nostolaitteet täyttävät EU:n turvallisuusvaatimukset ja ovat CE-merkittyjä. Tuotteet ovat asiaankuuluvien EN-standardien mukaisia.',
      },
    ],
  },

  cta: {
    eyebrow: 'Pyydä tarjous',
    title: 'Onko teillä nostotehtävä? Etsitään ratkaisu yhdessä.',
    text: 'Kirjoittakaa meille tai soittakaa arkipäivisin. Vastaamme mielellämme kysymyksiinne ja tarjoamme tarpeisiinne parhaiten sopivan nostoratkaisun.',
  },

  contact: {
    eyebrow: 'Yhteystiedot',
    title: 'Asiantuntija-apu on yhden puhelun päässä',
    lead: 'Vastaamme mielellämme kysymyksiinne ja tarjoamme tarpeisiinne parhaat nostoratkaisut. Kirjoittakaa meille tai soittakaa arkipäivisin.',
    detailsTitle: 'Yhteystiedot',
    formTitle: 'Lähetä tarjouspyyntö',
    formLead: 'Kuvailkaa kuorma, mitat ja asennuspaikka. Piirustukset ja kuvat voi lähettää sähköpostitse.',
    name: 'Nimi',
    company: 'Yritys',
    emailLabel: 'Sähköposti',
    phoneLabel: 'Puhelin',
    optional: 'valinnainen',
    topic: 'Aihe',
    topicPlaceholder: 'Valitse aihe',
    topicOther: 'Muu / en ole vielä varma',
    message: 'Viesti',
    messagePlaceholder: 'Esim. kääntönosturi työpisteeseen, kuorma 500 kg, puomin pituus 4 m, seinäkiinnitys…',
    consent: 'Hyväksyn, että FIGR OÜ käyttää tietojani tähän tiedusteluun vastaamiseen.',
    privacyLink: 'Tietosuojaseloste',
    submit: 'Lähetä tarjouspyyntö',
    sending: 'Lähetetään…',
    errors: {
      name: 'Nimi on pakollinen.',
      email: 'Anna kelvollinen sähköpostiosoite.',
      message: 'Viestissä on oltava vähintään 10 merkkiä.',
      consent: 'Suostumus tietojen käyttöön on pakollinen.',
      summary: 'Tarkista korostetut kentät.',
    },
    mailto: {
      note: 'Tiedustelu avautuu sähköpostiohjelmaanne valmiina lähetettäväksi.',
      title: 'Tiedustelunne on valmis lähetettäväksi',
      text: 'Avasimme sähköpostiohjelmanne valmiiksi täytetyllä tiedustelulla. Tarkistakaa se ja painakaa Lähetä. Jos ohjelma ei avautunut, kopioikaa teksti ja lähettäkää se osoitteeseen',
      copy: 'Kopioi tiedustelun teksti',
      copied: 'Kopioitu',
      again: 'Avaa sähköpostiohjelma uudelleen',
    },
    sent: {
      title: 'Kiitos, tiedustelunne on lähetetty',
      text: 'Olemme vastaanottaneet tiedustelunne ja otamme yhteyttä arkipäivisin.',
    },
    failed: 'Lähetys epäonnistui. Yrittäkää uudelleen tai kirjoittakaa meille suoraan osoitteeseen',
    newEnquiry: 'Uusi tiedustelu',
    subject: 'Tiedustelu figr.ee-sivustolta',
    emailFields: {
      name: 'Nimi',
      company: 'Yritys',
      email: 'Sähköposti',
      phone: 'Puhelin',
      topic: 'Aihe',
      message: 'Viesti',
    },
  },

  privacy: {
    eyebrow: 'Tietosuoja',
    title: 'Tietosuojaseloste',
    lead: 'Miten FIGR OÜ käsittelee tämän sivuston kautta lähetettyjä henkilötietoja.',
    updated: 'Päivitetty viimeksi 3.12.2026',
    sections: [
      {
        title: 'Rekisterinpitäjä',
        text: 'FIGR OÜ (rekisterikoodi 11310198, Pärnu mnt 560, Laagri, 76505 Harju maakond, Viro) vastaa tämän sivuston kautta lähettämistänne henkilötiedoista. Yhteystieto: pavel.pissarenko@figr.ee.',
      },
      {
        title: 'Mitä tietoja käsittelemme',
        text: 'Kun lähetätte tiedustelun, käsittelemme antamianne tietoja: nimeä, yritystä, sähköpostiosoitetta, puhelinnumeroa ja viestin sisältöä.',
      },
      {
        title: 'Käsittelyn tarkoitus ja peruste',
        text: 'Käytämme tietoja ainoastaan tiedusteluunne vastaamiseen ja tarjouksen laatimiseen pyynnöstänne. Emme käytä niitä suoramarkkinointiin emmekä myy niitä kolmansille osapuolille.',
      },
      {
        title: 'Säilytys',
        text: 'Säilytämme tiedusteluja niin kauan kuin niiden käsittely ja mahdollinen jatkoyhteistyö edellyttävät. Sen jälkeen ne poistetaan, ellei laki edellytä pidempää säilytystä.',
      },
      {
        title: 'Evästeet ja tallennus',
        text: 'Tämä sivusto ei käytä mainonta- tai analytiikkaevästeitä. Kielivalintanne tallennetaan selaimen paikalliseen tallennustilaan, jotta sivusto avautuu seuraavalla kerralla samalla kielellä.',
      },
      {
        title: 'Oikeutenne',
        text: 'Voitte pyytää pääsyä tietoihinne, niiden oikaisemista tai poistamista sekä vastustaa niiden käsittelyä kirjoittamalla osoitteeseen pavel.pissarenko@figr.ee. Teillä on myös oikeus tehdä valitus Viron tietosuojavirastolle (Andmekaitse Inspektsioon).',
      },
    ],
  },

  notFound: {
    eyebrow: 'Virhe 404',
    title: 'Sivua ei löytynyt',
    text: 'Sivu on ehkä siirretty tai sitä ei enää ole. Kokeilkaa jotakin alla olevista linkeistä.',
    home: 'Siirry etusivulle',
    products: 'Katso tuotteet',
  },

  footer: {
    description:
      'Teollisuuden nostolaitteet ja räätälöidyt metallirakenteet. Valmistus, asennus ja testaus vuodesta 2006.',
    products: 'Tuotteet',
    services: 'Palvelut',
    company: 'Yritys',
    contact: 'Yhteystiedot',
    rights: 'Kaikki oikeudet pidätetään.',
    facebook: 'FIGR Facebookissa',
  },
};
