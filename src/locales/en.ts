// English copy. This file defines the shape every other language must match.
export const en = {
  meta: {
    siteName: 'FIGR OÜ',
    home: {
      title: 'FIGR OÜ — lifting equipment and custom steel solutions',
      description:
        'Jib cranes, gantry cranes, overhead crane systems and lifting beams made to order in Laagri, Estonia. Manufacturing, installation and load testing since 2006.',
    },
    products: {
      title: 'Products — cranes and lifting beams',
      description:
        'Jib cranes, gantry cranes, overhead crane systems and certified lifting beams, designed around your load, space and workflow.',
    },
    services: {
      title: 'Services — welding, installation and testing',
      description:
        'Certified welding and fabrication, installation of cranes and runways, periodic inspections and load testing of lifting equipment.',
    },
    gallery: {
      title: 'Gallery — completed projects',
      description:
        'Photos of FIGR projects: custom lifting beams, crane girders, deliveries and crane installations in Estonia and Finland.',
    },
    about: {
      title: 'About FIGR OÜ',
      description:
        'FIGR OÜ is an Estonian-owned manufacturer of industrial lifting equipment and custom metal structures, founded in 2006.',
    },
    contact: {
      title: 'Contact — request a quote',
      description:
        'Contact FIGR OÜ in Laagri: +372 52 66 828, pavel.pissarenko@figr.ee. Open Monday to Friday, 08:00–17:00.',
    },
    privacy: {
      title: 'Privacy policy',
      description: 'How FIGR OÜ processes personal data sent through the figr.ee website.',
    },
    notFound: {
      title: 'Page not found',
      description: 'The page you are looking for does not exist or has been moved.',
    },
  },

  nav: {
    home: 'Home',
    products: 'Products',
    services: 'Services',
    gallery: 'Gallery',
    about: 'About us',
    contact: 'Contact',
    quote: 'Get a quote',
    menu: 'Open menu',
    menuTitle: 'Menu',
    close: 'Close',
    language: 'Language',
    skip: 'Skip to content',
    allProducts: 'All products',
    allServices: 'All services',
    mainNavigation: 'Main navigation',
    breadcrumb: 'Breadcrumb',
  },

  common: {
    requestQuote: 'Request a quote',
    learnMore: 'Learn more',
    viewDetails: 'View details',
    call: 'Call us',
    writeEmail: 'Send an email',
    phone: 'Phone',
    email: 'Email',
    address: 'Address',
    hoursLabel: 'Working hours',
    hours: 'Mon–Fri 08:00–17:00',
    weekend: 'Sat–Sun closed',
    directions: 'Get directions',
    companyDetails: 'Company details',
    registryCode: 'Registry code',
    vat: 'VAT number',
    since: 'Since 2006',
    stockNote: 'Illustrative image',
    previous: 'Previous',
    next: 'Next',
    close: 'Close',
    photoCounter: (current: number, total: number) => `${current} / ${total}`,
  },

  home: {
    hero: {
      eyebrow: 'Fight Against Gravity',
      title: 'Lifting equipment built for your work.',
      lead: 'FIGR OÜ designs, manufactures and installs jib cranes, gantry cranes, overhead crane systems and lifting beams — to your dimensions and technical requirements.',
      primary: 'Request a quote',
      secondary: 'Explore products',
      imageAlt: 'Two overhead cranes during load testing in a production hall',
      badges: ['Since 2006', 'CE-marked equipment', 'Welding to EN 1090 and EN ISO 3834', 'Estonia and Finland'],
    },
    intro: {
      eyebrow: 'FIGR OÜ',
      title: 'A reliable partner for industrial lifting since 2006.',
      paragraphs: [
        'FIGR OÜ is an Estonian-owned manufacturer specialising in industrial lifting equipment and custom metal structures. Our motto, Fight Against Gravity, sums up our goal: to help you overcome heavy loads and make every lifting process safe, precise and efficient.',
        'Every production line and workshop has its own specifics, and standard solutions do not always fit. That is why custom-made equipment is at the core of what we do.',
      ],
      facts: [
        { value: '2006', label: 'year the company was founded' },
        { value: '50 / 50', label: 'customers in Estonia and Finland' },
        { value: '125–5,000 kg', label: 'jib crane lifting capacity' },
        { value: 'Turnkey', label: 'from fabrication to certification' },
      ],
      cta: 'More about FIGR',
    },
    products: {
      eyebrow: 'Products',
      title: 'Reliable lifting equipment for industrial use',
      lead: 'From a single workstation to an entire production hall — equipment designed around your load, building and workflow.',
    },
    why: {
      eyebrow: 'Why FIGR',
      title: 'An engineering approach to every lifting task',
      items: [
        {
          title: 'Made to your requirements',
          text: 'We supply jib cranes, mobile gantry cranes and lifting beams made precisely to your dimensions and technical requirements.',
        },
        {
          title: 'Full compliance with standards',
          text: 'All lifting equipment we supply meets EU safety requirements and carries CE marking.',
        },
        {
          title: 'Ready for complex projects',
          text: 'When there is no standard solution to your problem, we select and adapt one from scratch to your needs.',
        },
        {
          title: 'Turnkey delivery',
          text: 'Metalwork, manufacturing, transport, installation, load testing and certification — from one partner.',
        },
      ],
    },
    services: {
      eyebrow: 'Services',
      title: 'Industrial services and metalwork',
      lead: 'A wide range of support services — from welding to installation, maintenance inspections and testing of equipment.',
    },
    process: {
      eyebrow: 'How we work',
      title: 'From your enquiry to a tested, working solution',
      steps: [
        {
          title: 'Enquiry',
          text: 'Send us the load, dimensions, drawings or photos of the site. We clarify the details together.',
        },
        {
          title: 'Solution',
          text: 'We define the configuration and technical scope and prepare an offer for your project.',
        },
        {
          title: 'Manufacturing',
          text: 'Fabrication and certified welding in our Laagri workshop, to drawings and tolerances.',
        },
        {
          title: 'Installation',
          text: 'Transport, installation at your site and precise alignment of the structures.',
        },
        {
          title: 'Testing',
          text: 'Load testing, documentation and handover of equipment that is ready for safe operation.',
        },
      ],
    },
    gallery: {
      eyebrow: 'Our work',
      title: 'Manufactured, delivered and installed',
      lead: 'Real projects from our workshop and our customers’ sites — from custom lifting beams to complete crane installations.',
      cta: 'Open the gallery',
    },
    qualifications: {
      eyebrow: 'Qualifications',
      title: 'Qualified and licensed for demanding work',
      lead: 'Our specialists hold all the licences and permits needed to carry out complex technical work safely.',
      items: [
        'European welding certificates',
        'Welding to EN 1090 and EN ISO 3834',
        'Hot work certificates',
        'Licences for work at height',
        'Crane and lifting equipment operator rights',
        'Forklift and loader operator rights',
      ],
    },
  },

  products: {
    eyebrow: 'Products',
    title: 'Lifting equipment and custom solutions',
    lead: 'Jib cranes, gantry cranes, overhead crane systems and lifting beams. Every product complies with EN standards and is adapted to your load, space and workflow.',
    customTitle: 'Need something that is not in the catalogue?',
    customText:
      'Our main strength is custom equipment and one-off items made exactly to your drawings, specifications and the specifics of your space.',
    keySpecs: 'Key specifications',
    overviewTitle: 'Overview',
    typesTitle: 'Available solutions',
    specsTitle: 'Technical specifications',
    applicationsTitle: 'Typical applications',
    checklistTitle: 'For an accurate offer, tell us',
    checklistNote: 'Not sure about some of these? Send what you have — we will help define the rest.',
    photosTitle: 'Photos',
    relatedTitle: 'Other products',
    items: {
      jib: {
        name: 'Jib cranes',
        short: 'Lifting capacity right at the workstation.',
        lead: 'Wall-mounted, freestanding column and articulated jib cranes — from compact workstation solutions to large industrial systems.',
        body: [
          'A jib crane brings lifting capacity exactly where the work happens: at the machine, the assembly table or the loading point. We offer wall-mounted cranes, freestanding column cranes installed on the floor, and articulated models for working around obstacles.',
          'We design every crane around the customer’s needs, ensuring precise levelling and maximum working efficiency. All products comply with EN standards.',
        ],
        highlights: ['125–5,000 kg', '2–6 m jib', 'Manual or electric slewing'],
        specs: [
          ['Lifting capacity', '125–5,000 kg'],
          ['Jib length', 'Standard solutions 2–6 m'],
          ['Slewing drive', 'Manual or electric'],
          ['Mounting', 'Wall, freestanding column or articulated'],
          ['Compliance', 'EN standards, CE marking'],
        ],
        types: [
          {
            title: 'Wall-mounted jib cranes',
            text: 'Mounted on a load-bearing wall or building column, leaving the floor free.',
          },
          {
            title: 'Freestanding column cranes',
            text: 'Installed on the floor exactly where you need them, independent of the building.',
          },
          {
            title: 'Articulated jib cranes',
            text: 'A jointed arm that reaches around columns, machines and other obstacles.',
          },
        ],
        applications: [
          'Machining and assembly workstations',
          'Production lines and loading points',
          'Workshops and service areas',
          'Warehouses and dispatch areas',
        ],
        checklist: [
          'Maximum weight of the load',
          'Required jib length and slewing angle',
          'Lifting height',
          'Mounting option and photos of the location',
          'Manual or electric slewing, preferred hoist',
          'Indoor or outdoor use and how often it is used',
        ],
      },
      gantry: {
        name: 'Gantry cranes',
        short: 'A strong frame wherever you need to lift.',
        lead: 'Mobile and stationary gantry (portal) cranes for production halls and warehouses — from light mobile structures to stationary industrial systems.',
        body: [
          'A gantry crane carries its lifting mechanism on its own frame, so it does not depend on the building’s structure. Mobile gantries move to where the work is; stationary systems serve a fixed lifting area.',
          'We supply and install complete solutions: together with the crane we build compliant crane runways and supporting structures, and fit radio remote control where needed. Precise alignment and smooth travel are critical for long and safe operation in factories and warehouses. All products comply with EN standards.',
        ],
        highlights: ['Mobile or stationary', 'Runways included', 'Radio control'],
        specs: [
          ['Configuration', 'Mobile or stationary'],
          ['Structure', 'Rigid, stable steel frame for heavy industrial use'],
          ['Mobility', 'Lockable polyurethane wheels that do not damage the floor'],
          ['Control', 'Pendant or radio remote control'],
          ['Capacity and dimensions', 'Designed for your project'],
        ],
        types: [
          {
            title: 'Mobile gantry cranes',
            text: 'Light, movable structures on lockable polyurethane wheels for workshops and maintenance areas.',
          },
          {
            title: 'Stationary gantry cranes',
            text: 'Systems for a defined lifting area in production halls, warehouses and yards.',
          },
          {
            title: 'Runways and supporting structures',
            text: 'Crane runways and load-bearing structures built and aligned as part of the delivery.',
          },
        ],
        applications: [
          'Production halls',
          'Warehouses and storage areas',
          'Maintenance and repair workshops',
          'Yards and loading areas',
        ],
        checklist: [
          'Maximum weight of the load',
          'Span and lifting height',
          'Mobile or stationary, length of travel',
          'Floor or foundation conditions',
          'Indoor or outdoor use',
          'Preferred control: pendant or radio',
        ],
      },
      beams: {
        name: 'Lifting beams and spreaders',
        short: 'The right lifting points for every load.',
        lead: 'Certified lifting beams and spreaders made to order — from simple beam traverses to adjustable systems and special lifting frames.',
        body: [
          'The shape, weight and centre of gravity of a load determine how it should be lifted. We manufacture lifting beams adapted to the specifics of the load and the lifting conditions, so that the load is distributed evenly and stays stable.',
          'Every product is made to the customer’s specific technical requirements, ensuring safe and efficient handling and compliance with current safety standards. All products comply with EN standards.',
        ],
        highlights: ['Made to order', 'Certified', 'Fixed or adjustable'],
        specs: [
          ['Types', 'Linear beams, H-frames, BIG-BAG frames, adjustable systems'],
          ['Design', 'According to the load and lifting conditions'],
          ['Applications', 'Metal industry, construction and ports'],
          ['Compliance', 'EN standards, certified'],
        ],
        types: [
          {
            title: 'Linear lifting beams',
            text: 'Distribute the load between two or more lifting points for long and flexible loads.',
          },
          { title: 'H-frames', text: 'Four-point lifting for wide loads, panels and structures.' },
          { title: 'BIG-BAG frames', text: 'Safe handling of bulk bags with a fixed lifting geometry.' },
          { title: 'Adjustable systems', text: 'Movable lifting points for loads that change in size.' },
        ],
        applications: [
          'Metalworking and steel structures',
          'Construction and precast elements',
          'Ports and logistics',
          'Machinery installation',
        ],
        checklist: [
          'Weight and dimensions of the load',
          'Position of the lifting points and centre of gravity',
          'Crane and hook used for lifting',
          'Available headroom',
          'Fixed or adjustable design',
          'Operating environment and frequency of use',
        ],
      },
      overhead: {
        name: 'Overhead cranes and runways',
        short: 'Free floor space, the whole hall within reach.',
        lead: 'Overhead crane systems with crane runways and supporting structures — manufactured, installed, aligned and load-tested in your building.',
        body: [
          'An overhead crane moves loads above the working area and keeps the floor free for production. We manufacture crane girders in our own workshop, build compliant crane runways and supporting structures, and install the system at your site.',
          'Precise alignment of the runway is critical for smooth travel and long, safe operation. After installation we carry out the load test and hand over the documentation. All lifting equipment we supply meets EU safety requirements (CE marking).',
        ],
        highlights: ['Runways and structures', 'On-site installation', 'Load testing'],
        specs: [
          ['Scope', 'Crane, runway and supporting structures'],
          ['Girders', 'Single or double girder, made in our workshop'],
          ['Installation', 'At the customer’s site, with precise alignment'],
          ['Testing', 'Load test and documentation at handover'],
          ['Capacity and span', 'Designed for your building and task'],
        ],
        types: [
          {
            title: 'Overhead cranes',
            text: 'Single- or double-girder configuration chosen for the load, span and hook height.',
          },
          { title: 'Crane runways', text: 'Runway beams and rails installed and aligned along the building.' },
          {
            title: 'Supporting structures',
            text: 'Columns and steel structures where the building cannot carry the runway.',
          },
        ],
        applications: [
          'Production halls',
          'Metal and machine workshops',
          'Warehouses',
          'Assembly and maintenance halls',
        ],
        checklist: [
          'Lifting capacity',
          'Span and length of the runway',
          'Required hook height and drawings of the building',
          'Existing runway or a new supporting structure',
          'Intensity of use',
          'Power supply and preferred control',
        ],
      },
    },
  },

  services: {
    eyebrow: 'Services',
    title: 'Industrial services and metalwork',
    lead: 'A wide range of support services — from welding and installation to inspections and load testing of lifting equipment.',
    includedTitle: 'What the service includes',
    photosTitle: 'Photos',
    relatedTitle: 'Other services',
    items: {
      metalwork: {
        name: 'Welding and fabrication',
        short: 'Certified welding and precise fitting.',
        lead: 'Certified welding to EN 1090 and EN ISO 3834 requirements and precise fitting work. We fabricate, fit and assemble complex metal structures.',
        body: [
          'Our Laagri production uses modern equipment and optimised processes for all the welding and fitting work required. Our main welders hold official European welding certificates that confirm weld quality to strict industrial standards.',
          'We work to drawings and tolerance requirements and ensure maximum accuracy of every assembly — from one-off parts to complete crane girders and steel structures.',
        ],
        included: [
          'Welding to EN 1090 and EN ISO 3834 requirements',
          'Fabrication and fitting of metal structures',
          'Assembly of complex welded structures',
          'One-off parts and custom products to drawings',
          'Crane girders, frames and lifting accessories',
          'Accuracy according to drawing tolerances',
        ],
        highlights: [
          { title: 'Certified welders', text: 'Official European welding certificates.' },
          { title: 'To your drawings', text: 'Dimensions and tolerances as specified.' },
          { title: 'Ready for assembly', text: 'Assemblies that fit precisely on site.' },
        ],
      },
      installation: {
        name: 'Installation and assembly',
        short: 'Fast, safe and precise installation.',
        lead: 'Professional installation of cranes, crane runways and other lifting equipment at the customer’s site — in strict compliance with all applicable building and safety regulations.',
        body: [
          'We install cranes, runways and other lifting equipment at your site quickly and safely, and ensure precise installation of the load-bearing structures.',
          'Our specialists hold the permits required for demanding work: hot work certificates, licences for work at height, crane and lifting equipment operator rights, and forklift and loader operator rights.',
        ],
        included: [
          'Installation of cranes and lifting equipment',
          'Crane runways and supporting structures',
          'Precise alignment and levelling',
          'Transport and on-site lifting',
          'Hot work and work at height',
          'Load testing at commissioning',
        ],
        highlights: [
          { title: 'Safety first', text: 'Work according to building and safety regulations.' },
          { title: 'Licensed specialists', text: 'Hot work, work at height, cranes and forklifts.' },
          { title: 'One partner', text: 'From transport to commissioning.' },
        ],
      },
      inspection: {
        name: 'Inspection and load testing',
        short: 'Documented safety of your equipment.',
        lead: 'Periodic technical inspections and mandatory load tests of cranes and lifting accessories, with the required technical documentation.',
        body: [
          'We carry out periodic technical inspections of cranes and lifting accessories and the mandatory load tests.',
          'After the work, we issue the required technical documentation and reports confirming that the equipment is safe, reliable and compliant with legislation.',
        ],
        included: [
          'Periodic technical inspection of cranes',
          'Mandatory load testing',
          'Inspection of lifting accessories and beams',
          'Assessment of equipment condition',
          'Technical documentation and reports',
          'Testing of new equipment at handover',
        ],
        highlights: [
          { title: 'Documented', text: 'Reports and technical documentation.' },
          { title: 'Compliant', text: 'In line with legal requirements.' },
          { title: 'Reliable', text: 'Confidence in every lift.' },
        ],
      },
    },
  },

  about: {
    eyebrow: 'About us',
    title: 'A reliable partner in lifting equipment since 2006',
    lead: 'FIGR OÜ is a stable, long-established manufacturer based on Estonian capital, specialising in industrial lifting equipment and custom metal structures.',
    storyTitle: 'In short',
    story: [
      'Since the company was founded at the end of 2006, we have been dedicated to creating safe, precise and efficient lifting solutions.',
      'Our production base is strategically located in Laagri, on the Tallinn border. The transport hub ensures fast and convenient logistics across Estonia and, via the Tallinn ring road, to the ports.',
      'Our customers are split equally between the Estonian and Finnish markets. We serve companies of very different sizes and industries — from small workshops to large production plants and manufacturing enterprises.',
    ],
    facts: [
      { value: '2006', label: 'founded at the end of the year' },
      { value: '50 / 50', label: 'Estonian and Finnish customers' },
      { value: 'Laagri', label: 'production base on the Tallinn border' },
    ],
    capabilityEyebrow: 'Technical capability',
    capabilityTitle: 'Qualification, safety and technical capability',
    capability: [
      'Our team consists of specialists who ensure maximum reliability of every structure we make. Production uses modern equipment and optimised processes for all the welding and fitting work required. Our main welders hold official European welding certificates confirming weld quality to strict industrial standards.',
      'We pay exceptional attention to occupational safety and regulatory compliance. Our specialists hold all the licences and permits required for complex technical tasks:',
    ],
    licences: [
      'Hot work certificates',
      'Licences for safe installation work at height',
      'Crane and lifting equipment operator rights',
      'Forklift and loader operator rights',
    ],
    advantagesEyebrow: 'Our advantages',
    advantagesTitle: 'Why choose FIGR lifting equipment?',
    advantages: [
      {
        title: 'Turnkey service',
        text: 'We carry out the entire process — from metalworking and manufacturing to transport, installation, load testing and official certification. You get a complete and reliable product from one partner.',
      },
      {
        title: 'Individual approach and custom orders',
        text: 'We do not limit ourselves to series production. Our main strength is making unique custom equipment and one-off items exactly to the customer’s drawings, specifications and the specifics of the space.',
      },
      {
        title: 'Customer focus and flexibility',
        text: 'We are not afraid of complex engineering challenges. We find working, safe solutions even for the most unusual tasks.',
      },
    ],
    mottoEyebrow: 'Our motto',
    mottoTitle: 'Fight Against Gravity',
    motto:
      'Our motto is not just a slogan but an engineering principle. We are not afraid to devise and implement bold, non-standard solutions that help our customers overcome heavy loads every day. If a standard catalogue product does not suit your production, FIGR OÜ creates a solution that works.',
    locationTitle: 'Visit our production base',
    locationText: 'Our workshop and office are in Laagri, next to the Tallinn ring road.',
  },

  gallery: {
    eyebrow: 'Gallery',
    title: 'Completed projects and reliable solutions',
    lead: 'A selection of our work — from custom-made lifting beams to complex crane system installations. Every project confirms our quality and commitment to safety.',
    filterLabel: 'Filter photos',
    filters: {
      all: 'All work',
      cranes: 'Cranes',
      beams: 'Lifting beams',
      fabrication: 'Fabrication',
      installation: 'Installation and delivery',
    },
    count: (n: number) => (n === 1 ? '1 photo' : `${n} photos`),
    open: (caption: string) => `Open photo: ${caption}`,
    viewer: 'Photo viewer',
  },

  photos: {
    'overhead-cranes-load-test': 'Load testing of two overhead cranes in a production hall',
    'overhead-crane-hall': 'Overhead crane in a production hall',
    'overhead-crane-roof': 'Overhead crane with an electric hoist under the roof trusses',
    'crane-girder-hoist': 'Crane girder with an electric hoist on the runway',
    'girder-10t-hoist': '10 t crane girder with a hoist and festoon cable system',
    'overhead-crane-scissor-lift': 'Overhead crane assembly in a new hall',
    'jib-crane-column': 'Freestanding column jib crane in a workshop',
    'lifting-clamp-2000': 'Custom lifting device marked for 2,000 kg',
    'lifting-frame-loading': 'Lifting frame in use during unloading',
    'lifting-beams-packed': 'Lifting beams packed for shipment',
    'steel-components-pallets': 'Fabricated steel components on pallets',
    'girders-workshop': 'Crane girders in fabrication at the workshop',
    'girder-fabrication': 'Box girder with walkway railing in the workshop',
    'workshop-steel-beams': 'Steel beams prepared for assembly',
    'overhead-crane-installation': 'Overhead crane installation at height',
    'steel-structure-installation': 'Steel structure installation from a boom lift',
    'hall-support-columns': 'Supporting columns installed in a new hall',
    'steel-frame-delivery': 'Steel frame unloaded with a crane truck',
    'girder-unloading-crane-truck': 'Unloading a crane girder at the site',
    'girder-unloading': 'Crane girder delivered to the customer',
    'girders-on-trailer': 'Crane girders loaded for transport',
    'girder-transport': 'Crane girder on its way to the customer',
    'girder-packed-winter': 'Crane girder wrapped for winter transport',
    'girder-packed-yard': 'Packed crane girder ready for dispatch',
    'gantry-crane-yard': 'Gantry crane in an outdoor yard',
    'double-girder-crane': 'Double-girder overhead crane in an industrial hall',
    'overhead-crane-bright-hall': 'Overhead crane in a bright industrial hall',
    'jib-crane-drawing': 'Illustration of a column jib crane with an electric hoist',
    welding: 'Welder at work',
    'grinding-sparks': 'Grinding a steel part',
    'grinding-sparks-wide': 'Sparks from metal grinding',
    'inspection-hands': 'Technician working with tools',
    'fabrication-hall': 'Metal fabrication hall',
    'crane-girder-panorama': 'Yellow crane girder under a hall roof',
    'cranes-dusk': 'Cranes against the evening sky',
  },

  faq: {
    eyebrow: 'Questions',
    title: 'Frequently asked questions',
    items: [
      {
        q: 'What information do you need to prepare an offer?',
        a: 'The weight of the load, the required lifting height and reach or span, the installation site and how often the equipment will be used. Drawings and photos of the site help us propose the right solution faster.',
      },
      {
        q: 'Do you make custom equipment?',
        a: 'Yes. Custom equipment and one-off items are our main strength. We manufacture to the customer’s drawings, specifications and the specifics of the space.',
      },
      {
        q: 'Do you also install and test the equipment?',
        a: 'Yes. We work turnkey: manufacturing, transport, installation, load testing and the documentation required for safe operation.',
      },
      {
        q: 'Do you work outside Estonia?',
        a: 'Yes. Our customers are split equally between Estonia and Finland. Our base in Laagri, next to the Tallinn ring road, gives quick access to the ports.',
      },
      {
        q: 'Does your equipment meet safety requirements?',
        a: 'All lifting equipment we supply meets EU safety requirements and carries CE marking. The products comply with the relevant EN standards.',
      },
    ],
  },

  cta: {
    eyebrow: 'Request a quote',
    title: 'Have a lifting task? Let’s find the solution.',
    text: 'Write to us or call on working days. We are ready to answer your questions and offer the best lifting solution for your needs.',
  },

  contact: {
    eyebrow: 'Contact',
    title: 'Expert advice is one call away',
    lead: 'We are ready to answer your questions and offer the best lifting solutions for your needs. Write to us or call on working days.',
    detailsTitle: 'Contact details',
    formTitle: 'Send an enquiry',
    formLead: 'Describe the load, dimensions and installation site. Drawings and photos can be sent by email.',
    name: 'Name',
    company: 'Company',
    emailLabel: 'Email',
    phoneLabel: 'Phone',
    optional: 'optional',
    topic: 'Topic',
    topicPlaceholder: 'Choose a topic',
    topicOther: 'Other / not sure yet',
    message: 'Message',
    messagePlaceholder: 'E.g. jib crane for a workstation, load 500 kg, jib length 4 m, wall mounting…',
    consent: 'I agree that FIGR OÜ may use my details to respond to this enquiry.',
    privacyLink: 'Privacy policy',
    submit: 'Send enquiry',
    sending: 'Sending…',
    errors: {
      name: 'Please enter your name.',
      email: 'Please enter a valid email address.',
      message: 'Please describe your enquiry in at least 10 characters.',
      consent: 'Please confirm that we may use your details.',
      summary: 'Please check the highlighted fields.',
    },
    mailto: {
      note: 'The enquiry opens in your email app, ready to send.',
      title: 'Your enquiry is ready to send',
      text: 'We opened your email app with the enquiry filled in. Check it and press send. If the app did not open, copy the text and send it to',
      copy: 'Copy enquiry text',
      copied: 'Copied',
      again: 'Open email app again',
    },
    sent: {
      title: 'Thank you, your enquiry has been sent',
      text: 'We have received your enquiry and will contact you on working days.',
    },
    failed: 'Sending failed. Please try again or write to us directly at',
    newEnquiry: 'New enquiry',
    subject: 'Enquiry from figr.ee',
    emailFields: {
      name: 'Name',
      company: 'Company',
      email: 'Email',
      phone: 'Phone',
      topic: 'Topic',
      message: 'Message',
    },
  },

  privacy: {
    eyebrow: 'Privacy',
    title: 'Privacy policy',
    lead: 'How FIGR OÜ processes personal data sent through this website.',
    updated: 'Last updated: 3 December 2026',
    sections: [
      {
        title: 'Controller',
        text: 'FIGR OÜ (registry code 11310198, Pärnu mnt 560, Laagri, 76505 Harju maakond, Estonia) is responsible for the personal data you send through this website. Contact: pavel.pissarenko@figr.ee.',
      },
      {
        title: 'What data we process',
        text: 'When you send an enquiry, we process the details you provide: your name, company, email address, phone number and the content of your message.',
      },
      {
        title: 'Purpose and legal basis',
        text: 'We use the data only to respond to your enquiry and to prepare an offer at your request. We do not use it for direct marketing and do not sell it to third parties.',
      },
      {
        title: 'Retention',
        text: 'We keep enquiries for as long as needed to handle them and for any cooperation that follows. After that they are deleted, unless the law requires longer retention.',
      },
      {
        title: 'Cookies and storage',
        text: 'This website does not use advertising or analytics cookies. Your language choice is saved in your browser’s local storage so that the site opens in the same language next time.',
      },
      {
        title: 'Your rights',
        text: 'You may request access to, correction or deletion of your data and object to its processing by writing to pavel.pissarenko@figr.ee. You also have the right to lodge a complaint with the Estonian Data Protection Inspectorate (Andmekaitse Inspektsioon).',
      },
    ],
  },

  notFound: {
    eyebrow: 'Error 404',
    title: 'This page could not be found',
    text: 'The page may have moved or no longer exists. Try one of the links below.',
    home: 'Go to the homepage',
    products: 'View products',
  },

  footer: {
    description:
      'Industrial lifting equipment and custom metal structures. Manufacturing, installation and testing since 2006.',
    products: 'Products',
    services: 'Services',
    company: 'Company',
    contact: 'Contact',
    rights: 'All rights reserved.',
    facebook: 'FIGR on Facebook',
  },
};

export type Messages = typeof en;
