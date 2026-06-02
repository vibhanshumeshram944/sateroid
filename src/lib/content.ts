// All static content for Sateroid Innovations website
// Source: 01_Content_Master.md + Blueprint V3.0 + Client Revisions

export const COMPANY = {
  name: 'Sateroid Innovations Pvt. Ltd.',
  shortName: 'Sateroid',
  logoLight: '/images/logo-light.png',
  tagline: 'Transforming Ideas into Impact.',
  subTagline: 'Engineering the Future with Intelligent Embedded Systems',
  phone: '+91 90280 00133',
  phoneTel: '+919028000133',
  email: 'team@sateroid.com',
  website: 'www.sateroid.com',
  address: 'Manish Nagar, Nagpur – 440015',
  city: 'Nagpur, Maharashtra, India',
  whatsappUrl: "https://wa.me/+919028000133?text=Hi%20Sateroid%2C%20I'd%20like%20to%20learn%20more%20about%20your%20services.",
  social: {
    linkedin: '#', // TODO: Replace with real LinkedIn URL
    twitter: '#',  // TODO: Replace with real Twitter/X URL
    youtube: '#',  // TODO: Replace with real YouTube URL
  },
  hours: {
    weekdays: 'Mon–Fri: 9:00 AM – 6:00 PM IST',
    saturday: 'Saturday: 9:00 AM – 2:00 PM IST',
  },
};

export const STATS = [
  { value: 50, suffix: '+', label: 'Projects Delivered Across Industries' },
  { value: 500, suffix: '+', label: 'Students & Professionals Trained' },
  { value: 10, suffix: '+', label: 'Academic Institutions Partnered' },
  { value: 4, suffix: '+', label: 'Domains of Expertise' },
];

export const SERVICES = [
  {
    id: 'product-design',
    label: 'DESIGN',
    icon: 'Package',
    image: '/images/services/product-design.png.webp',
    title: 'Product & Prototype Design',
    shortDesc: 'Complete end-to-end cycle from concept to working prototype.',
    fullDesc: 'We handle the complete product development lifecycle — from initial concept and requirement analysis through engineering design, simulation, prototyping, and final validation.',
    features: ['Concept to Prototype', 'CAD Design & Engineering', 'Testing & Validation', 'Rapid Iteration', 'Production-Ready Output'],
    industries: ['Industrial Manufacturing', 'Consumer Electronics', 'Agricultural Tech'],
    cta: 'Request For Quote →',
  },
  {
    id: 'hardware-development',
    label: 'HARDWARE',
    icon: 'Cpu',
    image: '/images/services/hardware-development.png.png',
    title: 'Hardware Design & Development',
    shortDesc: 'Circuit design, PCB layout, simulation, and manufacturing support.',
    fullDesc: 'Comprehensive hardware design services including circuit design, PCB layout, component selection, simulation, and full manufacturing support from prototype to production.',
    features: ['PCB Design & Layout', 'Circuit Simulation', 'Manufacturing Support', 'Component Selection', 'Hardware Validation'],
    industries: ['Industrial Automation', 'Manufacturing', 'IoT Products'],
    cta: 'Get Quote →',
  },
  {
    id: 'wireless-technology',
    label: 'WIRELESS',
    icon: 'Wifi',
    image: '/images/services/wireless-tech.png',
    title: 'Wireless Technology R&D',
    shortDesc: 'IoT protocols, LoRa, Zigbee, WiFi, and custom RF systems.',
    fullDesc: 'State-of-the-art wireless technology research, development, and integration across all major IoT protocols — enabling connected, intelligent systems for industrial and commercial applications.',
    features: ['LoRa / Zigbee / WiFi Integration', 'Custom RF Systems', 'Low-Power Networks', 'Protocol Evaluation', 'Range Optimisation'],
    industries: ['Industrial IoT', 'Agriculture', 'Smart Safety'],
    cta: 'Get Quote →',
  },
  {
    id: 'electrical-solutions',
    label: 'POWER',
    icon: 'Zap',
    image: '/images/services/power-solutions.png',
    title: 'Electrical Solutions for Power Industry',
    shortDesc: 'Energy management, safety compliance, and power electronics.',
    fullDesc: 'Comprehensive electrical and power industry solutions addressing the complex requirements of industrial electrical systems — from system design and energy management to safety compliance.',
    features: ['Energy Management', 'Safety Compliance', 'Power Electronics', 'Electrical System Design', 'Industrial Power Systems'],
    industries: ['Power & Electrical', 'Industrial Manufacturing'],
    cta: 'Get Quote →',
  },
  {
    id: 'corporate-training',
    label: 'TRAINING',
    icon: 'Monitor',
    image: '/images/services/corporate-training.png.png',
    title: 'Corporate & On-Demand Training',
    shortDesc: 'Quarterly programs for industry professionals in embedded systems and IoT.',
    fullDesc: 'Quarterly and on-demand training programs designed for industry professionals seeking to upskill in embedded systems, IoT, AI, and emerging technologies — delivered by working engineers.',
    features: ['Custom Curriculum', 'Hands-On Labs', 'IoT & Embedded Focus', 'Flexible Scheduling', 'Immediate Applicability'],
    industries: ['Manufacturing', 'Industrial Automation', 'Electronics'],
    cta: 'Enquire About Training →',
  },
  {
    id: 'training-mentoring',
    label: 'MENTORING',
    icon: 'Users',
    image: '/images/services/academic-mentoring.png.png',
    title: 'Training & Mentoring',
    shortDesc: 'Hands-on workshops at engineering colleges across India.',
    fullDesc: 'Intensive hands-on workshops, bootcamps, and mentoring programs conducted at universities and engineering colleges — bridging the gap between academic theory and industry-ready skills.',
    features: ['College Workshops', 'Project Supervision', 'Skills Programmes', 'Industry Mentorship', 'Real-World Projects'],
    industries: ['Academic / Education', 'Engineering Colleges'],
    cta: 'Enquire About Mentoring →',
  },
];

export const PROJECTS = [
  {
    id: 'iot-industrial-monitoring',
    title: 'IoT-Based Industrial Monitoring System',
    industry: 'Manufacturing',
    tag: 'MANUFACTURING',
    tagColor: 'teal',
    image: '/images/projects/project-manufacturing.png.png',
    challenge: 'A Nagpur manufacturing unit faced frequent unplanned downtime due to equipment failures that were only detected after the fact — costing hours of lost production per incident.',
    solution: 'Deployed a real-time IoT monitoring network with wireless sensors tracking machine health, temperature, vibration, and operational status across the entire production floor.',
    technologies: ['ESP32', 'LoRa', 'MQTT', 'Embedded C', 'IoT Dashboard'],
    outcome: 'Reduced unplanned downtime significantly through predictive maintenance capabilities and real-time operational visibility.',
    gradient: 'from-teal-900/40 to-navy',
  },
  {
    id: 'wireless-agriculture',
    title: 'Wireless Sensor Network for Agriculture',
    industry: 'Agriculture',
    tag: 'AGRICULTURE',
    tagColor: 'amber',
    image: '/images/projects/project-agriculture.png',
    challenge: 'Maharashtra farmland operators struggled with water wastage and inconsistent crop yields due to lack of real-time soil and environmental data for irrigation decision-making.',
    solution: 'Designed and deployed a LoRa-based wireless sensor network monitoring soil moisture, temperature, humidity, and rainfall across multiple farm zones with automated irrigation control.',
    technologies: ['LoRa / LoRaWAN', 'Wireless Sensors', 'Arduino', 'Python', 'Data Analytics'],
    outcome: 'Precision irrigation deployed across Maharashtra farmland, enabling data-driven agricultural management and resource optimisation.',
    gradient: 'from-amber-900/40 to-navy',
  },
  {
    id: 'smart-safety-device',
    title: 'Smart Safety Device for Hazardous Environments',
    industry: 'Safety',
    tag: 'SAFETY',
    tagColor: 'red',
    image: '/images/projects/project-safety.png',
    challenge: 'An industrial processing facility needed to protect workers from gas leaks, temperature extremes, and environmental hazards in zones where human monitoring was insufficient.',
    solution: 'Developed AI-powered safety monitoring devices with multi-sensor fusion, real-time hazard detection, and automated emergency response protocols.',
    technologies: ['AI / Machine Learning', 'Embedded Systems', 'Gas Sensors', 'ESP32', 'Edge Computing'],
    outcome: 'Real-time hazard detection system installed across the industrial processing facility, significantly improving worker safety outcomes.',
    gradient: 'from-red-900/40 to-navy',
  },
];

export const TESTIMONIALS = [
  {
    id: 'dr-sneha-patil',
    quote: 'The hands-on workshops conducted by Sateroid at our college gave students practical exposure to real-world embedded systems. The training quality and mentorship were truly exceptional.',
    name: 'Dr. Sneha Patil',
    title: 'Head of Department, Electronics',
    org: 'Engineering College Partner',
    initials: 'SP',
    confirmed: true,
  },
  {
    id: 'amit-mehta',
    quote: "Sateroid's wireless automation solution transformed our operations. The team understood our requirements from day one and delivered a robust, scalable system on time.",
    name: 'Amit Mehta',
    title: 'Operations Director',
    org: 'Automation Industry Client',
    initials: 'AM',
    confirmed: true,
  },
  {
    id: 'rajesh-kumar',
    quote: "Sateroid Innovations delivered an outstanding IoT monitoring solution for our manufacturing plant. Their embedded systems expertise and commitment to quality exceeded our expectations.",
    name: 'Rajesh Kumar',
    title: 'Plant Manager',
    org: 'Industrial Manufacturing Client',
    initials: 'RK',
    confirmed: true,
  },
];

export const TECHNOLOGIES = [
  { name: 'ESP32', category: 'Microcontrollers', icon: 'Cpu' },
  { name: 'Arduino', category: 'Microcontrollers', icon: 'CircuitBoard' },
  { name: 'Raspberry Pi', category: 'Computing', icon: 'Server' },
  { name: 'Embedded C', category: 'Programming', icon: 'Code2' },
  { name: 'Python', category: 'Programming', icon: 'Code' },
  { name: 'IoT Protocols', category: 'Connectivity', icon: 'Wifi' },
  { name: 'PCB Design', category: 'Hardware', icon: 'Layout' },
  { name: 'AI / Machine Learning', category: 'Intelligence', icon: 'Brain' },
  { name: 'Computer Vision', category: 'Intelligence', icon: 'Eye' },
  { name: 'Industrial Automation', category: 'Applications', icon: 'Factory' },
];

export const INDUSTRIES = [
  {
    icon: 'Factory',
    title: 'Manufacturing & Industrial',
    painPoint: 'Reduce downtime with real-time IoT monitoring',
    body: 'Predictive maintenance, machine health monitoring, and automation systems that keep production running at peak efficiency.',
    accentColor: 'var(--color-teal)',
    accentBg: 'rgba(0, 212, 200, 0.08)',
    cta: 'See manufacturing projects →',
    filter: 'Manufacturing',
  },
  {
    icon: 'Leaf',
    title: 'Agriculture & Precision Farming',
    painPoint: 'Smart irrigation and crop monitoring for higher yield',
    body: 'Wireless sensor networks for soil monitoring, climate sensing, and automated irrigation across farm operations.',
    accentColor: 'var(--color-amber)',
    accentBg: 'rgba(245, 158, 11, 0.08)',
    cta: 'See agriculture projects →',
    filter: 'Agriculture',
  },
  {
    icon: 'Shield',
    title: 'Safety & Hazardous Environments',
    painPoint: 'Protect workers with real-time hazard detection',
    body: 'Fail-safe mechanisms, gas detection, environmental monitoring, and emergency response systems for industrial safety.',
    accentColor: '#EF4444',
    accentBg: 'rgba(239, 68, 68, 0.08)',
    cta: 'See safety projects →',
    filter: 'Safety',
  },
  {
    icon: 'GraduationCap',
    title: 'Academic R&D & Training',
    painPoint: 'Bridge the gap between theory and industry-ready skills',
    body: 'Hands-on embedded systems labs, project supervision, and training programs that prepare graduates for real engineering roles.',
    accentColor: 'var(--color-teal)',
    accentBg: 'rgba(0, 212, 200, 0.08)',
    cta: 'See academic programmes →',
    filter: 'Academic',
  },
];

export const BLOG_POSTS = [
  {
    id: 'getting-started-iot-india',
    category: 'EMBEDDED SYSTEMS',
    categoryColor: 'teal',
    image: '/images/blog/blog-embedded-rtos.png',
    date: 'May 2026',
    title: 'Getting Started with IoT: A Practical Guide for Indian Industries',
    excerpt: 'How India\'s manufacturing and agricultural sectors can leverage IoT to enhance efficiency, reduce costs, and drive measurable growth.',
    readTime: '8 min read',
    author: 'Sateroid Team',
    slug: 'getting-started-iot-india',
  },
  {
    id: 'lora-wifi-zigbee',
    category: 'WIRELESS TECH',
    categoryColor: 'amber',
    image: '/images/blog/blog-lorawan.png',
    date: 'April 2026',
    title: 'LoRa vs WiFi vs Zigbee: Choosing the Right Protocol for Your IoT Project',
    excerpt: 'A technical comparison of popular wireless protocols to help engineers select the optimal connectivity solution for their specific deployment.',
    readTime: '10 min read',
    author: 'Sateroid Team',
    slug: 'lora-wifi-zigbee-comparison',
  },
  {
    id: 'hands-on-training',
    category: 'TRAINING',
    categoryColor: 'teal',
    image: '/images/blog/blog-pcb-emi.png',
    date: 'March 2026',
    title: 'Why Hands-On Training in Embedded Systems Matters More Than Ever',
    excerpt: 'How practical workshops and real-world project exposure are bridging the growing skills gap in India\'s engineering workforce.',
    readTime: '6 min read',
    author: 'Sateroid Team',
    slug: 'hands-on-training-embedded-systems',
  },
];

export const PROCESS_STEPS = [
  {
    num: '01',
    title: 'Discovery & Scoping',
    body: 'Requirements gathering, technical feasibility assessment, timeline and budget scoping.',
    milestone: 'Milestone: Clear project brief and agreed scope.',
    duration: '1–2 weeks',
  },
  {
    num: '02',
    title: 'Design & Prototype',
    body: 'Schematic design, PCB layout, firmware architecture, working prototype delivery.',
    milestone: 'Milestone: Physical prototype in your hands.',
    duration: '2–4 weeks',
  },
  {
    num: '03',
    title: 'Integration & Testing',
    body: 'System integration, wireless connectivity, sensor calibration, full QA testing protocols.',
    milestone: 'Milestone: System validation against all requirements.',
    duration: '2–3 weeks',
  },
  {
    num: '04',
    title: 'Deploy & Train',
    body: 'On-site deployment, documentation delivery, team training, and ongoing support options.',
    milestone: 'Milestone: Live deployment with trained client team.',
    duration: '1–2 weeks',
  },
];

export const PARTNERS = [
  {
    name: 'Microton Systems',
    type: 'Industrial Partner',
    logoPlaceholder: 'MS',
    logo: '/images/clients/micron.png.png',
  },
  {
    name: 'Soft Veda Technologies',
    type: 'Education Partner',
    logoPlaceholder: 'SV',
    logo: '/images/clients/stmicro.png.png',
  },
];

export const MARQUEE_LOGOS = [
  'Microton Systems',
  'Soft Veda Technologies',
];
