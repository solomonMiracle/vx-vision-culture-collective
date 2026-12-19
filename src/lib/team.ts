import darlynPhoto from "@/assets/darlyn_okojie.jpg.asset.json";
import josephPhoto from "@/assets/joseph_sanusi.png.asset.json";
import mfonobongPhoto from "@/assets/mfonobong_uko.jpg.asset.json";
import michaelPhoto from "@/assets/michael_ejim.jpg.asset.json";
import miriamPhoto from "@/assets/miriam_ejim.jpg.asset.json";
import miraclePhoto from "@/assets/miracle_agholor.png.asset.json";
import oluchiPhoto from "@/assets/oluchi_imoh.jpg.asset.json";
import socialLeadPhoto from "@/assets/social_media_lead.png.asset.json";
import sundayPhoto from "@/assets/sunday_ekpo.jpg.asset.json";
import stanislusPhoto from "@/assets/stanislus_ukwuani.jpg.asset.json";
import ruthPhoto from "@/assets/ruth-sylvester-okon.jpg.asset.json";
import minaPhoto from "@/assets/mina-obeten.jpg.asset.json";

type Stat = { value: string; label: string };
export type Member = {
  name?: string;
  role: string;
  note?: string;
  photo?: string;
  bio?: string[];
  stats?: Stat[];
  roles?: { label: string; detail: string }[];
  links?: { label: string; url: string }[];
};


export const groups: { title: string; members: Member[] }[] = [
  { title: "Leadership", members: [
    {
      name: "Miracle Agholor",
      role: "Chair",
      note: "Founder & CEO, VizionMinds Technology Group · Contributing expert, IEEE P3718",
      photo: miraclePhoto.url,
      bio: [
        "Miracle Agholor is the Founder and Chair of VX International Tech Conferences and Business Summits. He is also the Founder and Global Coordinator of ASSET VIZION ALLIANCE, an international research, innovation and collaboration network. VX and the Alliance retain distinct identities. At the Manchester conference in December 2026, he received certificate recognition for founding VX.",
        "A UK based deep tech entrepreneur, technology leader and author, he has over nine years of experience across artificial intelligence, telecommunications, IoT and regulated digital services. He is the Founder and Chief Executive Officer of VizionMinds Ltd, a UK incorporated company building agentic AI systems and AI enabled decision infrastructure, and Co-Founder of Vision Labs Ltd in Nigeria.",
        "He sits as a contributing expert on IEEE P3718, the IEEE standard for hardware security covering attack landscape and protection requirements. His contribution centres on AI assisted security assessment, deployment specific profiles for IoT, edge and Open RAN hardware, assurance for AI enabled hardware, and governance that turns ratings into practical requirements for regulators, procurers and growing businesses.",
        "He is a member of Manchester Metropolitan University's Communication and Space Systems Engineering Research Team (CaSSE RT), and advises awarded projects including the Innovate UK hybrid RF and FSO low noise amplifier for Wi-Fi 7 with TISG Ltd and the British Council AgroSolar ASTIC programme with the University of Uyo. He is also a Technical Project Specialist at TISG Ltd.",
        "His research spans agentic AI systems, Open RAN and 6G resilience, IoT energy autonomy and digital trust. He has published first author and sole author papers in IEEE venues and at the ASSET conference, has five further first author papers in preparation for the MDPI Telecom Special Issue, and is the author of two books on agentic intelligence and responsible innovation.",
        "He is a Professional Member of the British Computer Society. He sits on the Planning and Technical Programme Committee of the IEEE affiliated ASSET conference, has keynoted the ASSET Technical Programme and spoken at the European Microwave International Conference and Innovate UK, and received the Africa Under 40 CEOs Award in 2025.",
      ],
      stats: [
        { value: "9+", label: "Years across AI, telecoms, IoT and digital services" },
        { value: "CEO", label: "Founder and Chief Executive Officer, VizionMinds Technology Group" },
        { value: "MBCS", label: "Professional Member, British Computer Society" },
        { value: "2025", label: "Africa Under 40 CEOs Award" },
      ],
      roles: [
        { label: "IEEE P3718", detail: "Contributing expert, hardware security attack landscape and protection requirements" },
        { label: "Manchester Metropolitan University", detail: "Member of the Communication and Space Systems Engineering Research Team (CaSSE RT)" },
        { label: "AgroSolar ASTIC", detail: "Technical Research Consultant, British Council programme with the University of Uyo" },
        { label: "Wi-Fi 7 low noise amplifier", detail: "Technical Consultant, Innovate UK project with TISG Ltd" },
        { label: "ASSET Conference", detail: "Session chair and keynote speaker, 2023 to 2026. Planning and Technical Programme Committee" },
      ],
      links: [
        { label: "ASSET Vizion Alliance founding leadership", url: "https://vizionalliance.org/governance" },
        { label: "IEEE P3718 standard overview", url: "https://standards.ieee.org/ieee/3718/12093/" },
        { label: "ASSET Conference professional profile", url: "https://assetgrp.mmu.ac.uk/profiles/" },
        { label: "BusinessDay interview and feature", url: "https://businessday.ng/bd-weekender/article/designing-ai-for-people-miracle-agholor-on-responsibility-and-innovation-across-continents/" },
        { label: "The Sun Nigeria published article", url: "https://thesun.ng/can-disruptive-technologies-reinvent-africas-agricultural-economy/" },
      ],
    },
    {
      name: "Michael Ejim",
      role: "Vice Chair",
      note: "CEO & Co-founder, TISG Ltd. Technology entrepreneur and product innovation leader.",
      photo: michaelPhoto.url,
      bio: [
        "Michael Ejim is a technology entrepreneur and strategic leader with over a decade of experience driving technology enabled transformation, product development, business strategy and complex programme delivery. As CEO and Co-founder of TISG Ltd (Technology Innovation & Sustainability Group), he is building innovative solutions in wireless communications, intelligent sensing and reliable connected systems for a more resilient, sustainable and connected future.",
        "At TISG, Michael leads the company's vision, business development, strategic partnerships, funding and growth, turning emerging technologies and research into commercially viable innovations. He works closely with technical experts, academic institutions and industry partners, fostering industry academia collaboration and developing intellectual property.",
        "He brings multidisciplinary expertise in product strategy, business analysis, project management, process optimisation and stakeholder engagement. His career spans enterprise transformation, digital product implementations and international technology deployments, including work with organisations such as SITA, Roche, Tech Mahindra, ProPharma and the UK Office for National Statistics. He holds CBAP, CSPO and SMC certifications.",
        "He also mentors emerging innovators.",
      ],
      stats: [
        { value: "NiTA 2026", label: "Most Outstanding Tech & Innovation Executive of the Year, Nigeria Technology Awards" },
        { value: "SITA 2026", label: "Euro Geo Award for Best Customer Experience, Manchester Airport Group transformation" },
        { value: "Innovate UK", label: "Winner, Growth Catalyst Early Stage: New Innovators 2025" },
        { value: "CBAP", label: "Certified, with CSPO and SMC" },
      ],
      roles: [
        { label: "TISG Ltd", detail: "CEO and Co-founder. Leads vision, business development, strategic partnerships, funding and growth" },
        { label: "Manchester Metropolitan University", detail: "Member of the Communication and Space Systems Engineering Research Team (CaSSE RT)" },
        { label: "ASSET Conference", detail: "Session chair and keynote speaker, 2023 to 2026" },
        { label: "AgroSolar ASTIC", detail: "Winner of a British funded grant for the AgroSolar Technopreneurship Innovation Center Project" },
        { label: "Industry experience", detail: "Enterprise transformation and technology deployments with SITA, Roche, Tech Mahindra, ProPharma and the UK Office for National Statistics" },
      ],
    },
    {
      name: "Oluchi Imoh",
      role: "General Secretary",
      note: "Digital Entrepreneur. Product Builder. AI Literacy Coach.",
      photo: oluchiPhoto.url,
      bio: [
        "Oluchi Imoh is a UK based Digital Entrepreneur, Product Builder and AI Literacy Coach. Her work brings together digital innovation, product development and AI literacy, helping people build confidence in understanding and using artificial intelligence.",
        "She is the founder of Confidée, a CareerTech platform helping women in tech build confidence, increase their visibility and access career opportunities, and the author of Visible by Design.",
        "Oluchi has built a digital community of over 91,000 followers, including more than 30,000 YouTube subscribers, generated almost 3 million YouTube views and mentored over 500 entrepreneurs and professionals. Her work has been featured across international and national media platforms, including BBC, EbonyLife TV, TVC and techSPARK. She was also shortlisted for the 2026 SPARKies Mentor of the Year Award and the 2026 Social Media Marketing Awards in the Industry Educator & Advocate category.",
      ],
      stats: [
        { value: "91,000+", label: "Digital community" },
        { value: "30,000+", label: "YouTube subscribers" },
        { value: "3M", label: "YouTube views" },
        { value: "500+", label: "Entrepreneurs mentored" },
      ],
      links: [
        { label: "View on LinkedIn", url: "https://www.linkedin.com/in/oluchiimoh/" },
      ],
    },
    {
      name: "Miriam Ejim",
      role: "Finance Director",
      photo: miriamPhoto.url,
    },
    {
      name: "Dr. Sunday Ekpo",
      role: "Partnerships Lead & Strategic Director",
      note: "Chartered Engineer & Chair, IEEE Standard P3718 Hardware Security Pathway, Manchester Metropolitan University",
      photo: sundayPhoto.url,
      bio: [
        "Dr. Sunday Ekpo is a UK based academic leader, Chartered Engineer, researcher and innovation strategist, recognised as a World's Top 2% Scientist in 2025 and 2026 in the field of Information and Communication Technology. He is a Senior Lecturer in Electrical and Electronic Engineering at Manchester Metropolitan University, where he leads the Communication and Space Systems Engineering Research Team.",
        "At VX he is the bridge to the ASSET Conference community, connecting the summit with its keynote speakers and international collaborators across academia, industry and government.",
        "With over two decades of academic, industrial and consultancy experience, his work spans advanced connectivity, space systems, intelligent infrastructure, sustainability and international development. He has produced more than 150 research outputs.",
        "He chairs the IEEE P3718 Hardware Security Working Group's Security and Assurance Ratings and Assessment Framework Pathway, building a global, multidisciplinary community to define the future of hardware security assurance. He is the General Chair of the ASSET 2027 international conference and a Special Session Chair and Organiser at the 29th European Microwave Week 2026 and the IEEE Asia Pacific Conference on Circuits and Systems 2026.",
        "He is a Senior Member of the IEEE, a Senior Fellow of the Higher Education Academy and a British Council Stakeholder for the Innovation for African Universities Programme. He also serves on several IEEE standards committees spanning AI ethics, autonomous agent alignment, electromagnetic safety and flexible and wearable circuits.",
      ],
      stats: [
        { value: "Top 2%", label: "World's Top Scientists, 2025 and 2026" },
        { value: "150+", label: "Research outputs" },
        { value: "CEng", label: "Chartered Engineer" },
        { value: "SMIEEE", label: "Senior Member, IEEE" },
      ],
      roles: [
        { label: "IEEE P3718", detail: "Chair, Security and Assurance Ratings and Assessment Framework Pathway, Hardware Security Working Group" },
        { label: "ASSET 2027", detail: "General Chair, international academic conference" },
        { label: "European Microwave Week 2026", detail: "Special Session and Panel Session Chair and Organiser, 56th European Microwave Conference" },
        { label: "IEEE APCCAS 2026", detail: "Special Session Chair and Organiser, Machine Learning Circuits and Systems" },
        { label: "British Council", detail: "Stakeholder, Innovation for African Universities Programme" },
      ],
      links: [
        { label: "Manchester Metropolitan University staff profile", url: "https://www.mmu.ac.uk/staff/profile/dr-sunday-cookey-ekpo" },
        { label: "ORCID research record", url: "https://orcid.org/0000-0001-9219-3759" },
      ],
    },
  ] },
  { title: "Publicity Team", members: [
    {
      name: "Chidiogo Maureen Maduka",
      role: "Head of Media and Publicity",
      note: "Lead Data Scientist and AI Specialist, VizionMinds Technology Group",
      photo: socialLeadPhoto.url,
    },
  ] },
  { title: "Tech Team", members: [
    {
      name: "Dr. Mfonobong Charles Uko",
      role: "Head of Technology",
      note: "Chief Technology Officer, TISG Ltd",
      photo: mfonobongPhoto.url,
      bio: [
        "Dr. Mfonobong Charles Uko is an RF engineer and technology leader based in the United Kingdom. He works across radio frequency design, antenna design, Internet of Things systems and the convergence of satellite and cellular networks, turning research prototypes into hardware that can be built, tested and deployed.",
        "He holds a B.Eng in Electrical and Electronic Engineering from the University of Uyo in Nigeria and an MSc by Research from Manchester Metropolitan University, where his work covered a switchable wideband receiver front end for 5G and satellite applications, combining X band and K/Ka band low noise amplifiers with a broadband pHEMT switch.",
        "He is the Chief Technology Officer of TISG Ltd in Manchester, where he leads technology strategy and research and development, directs engineering teams working on RF sensing, edge intelligence and digital twins, manages technical partnerships with academic and industry collaborators, and translates prototype results into product specifications for scalable deployment.",
        "His research spans low noise amplifier and receiver front end design, adaptive beamforming for millimetre wave 5G MIMO antennas, passive RFID energy harvesting, hybrid RF and photovoltaic harvesting for low power IoT, satellite and cellular convergence below 6 GHz and in the millimetre wave bands, and multiband slotted antennas for biosensing. His work has appeared in IEEE Access, IEEE WAMICON, the IEEE-APS Topical Conference on Antennas and Propagation in Wireless Communications, Technologies, Discover Electronics and the International Review of Aerospace Engineering.",
        "He has around 57 research publications to his name with an h-index of 14 and close to 500 citations, and his most cited work is the hybrid power divider and combiner for passive RFID tag wireless energy harvesting published in IEEE Access.",
      ],
      stats: [
        { value: "57", label: "Research publications" },
        { value: "14", label: "h-index across indexed databases" },
        { value: "487", label: "Citations recorded in Scopus" },
        { value: "CTO", label: "Chief Technology Officer, TISG Ltd" },
      ],
      roles: [
        { label: "TISG Ltd", detail: "Chief Technology Officer, Manchester. Leads technology strategy, research and development, engineering teams and technical partnerships" },
        { label: "SmOp Cleantech", detail: "Radio Frequency Engineer, RF sensor systems and energy harvesting" },
        { label: "Research focus", detail: "RF and antenna design, 5G and 6G satellite and cellular convergence, low noise amplifiers, adaptive beamforming, RFID energy harvesting and biosensing" },
      ],
      links: [
        { label: "ORCID research record", url: "https://orcid.org/0000-0002-5512-7178" },
        { label: "Google Scholar profile", url: "https://scholar.google.com/citations?user=AmngsqkAAAAJ" },
        { label: "MSc by Research thesis, Manchester Metropolitan University", url: "https://e-space.mmu.ac.uk/632229/" },
      ],
    },
    {
      name: "Engr. Stanislus Tochukwu Ukwuani",
      role: "Head of Engineering & Innovation",
      note: "MEng, MSc, MIET, MASME, MNSE, MNIMechE, COREN. Founder & Director, TOCHBLIZ TECHNOLOGIES LTD. Founder & Managing Director, TOAN Engineering and Services Limited.",
      photo: stanislusPhoto.url,
      bio: [
        "Engr. Stanislus Tochukwu Ukwuani is a multidisciplinary engineer, researcher and technology entrepreneur whose experience spans mechanical and production engineering, advanced materials, radio frequency engineering, metamaterials and metasurfaces, intelligent sensing systems, industrial automation and predictive maintenance.",
        "He holds an MSc in Engineering Smart Systems from Manchester Metropolitan University in the United Kingdom, alongside bachelor's and master's degrees in Mechanical and Production Engineering from Enugu State University of Science and Technology in Nigeria.",
        "He is the Founder and Director of TOCHBLIZ TECHNOLOGIES LTD, a UK based engineering research and technology development company specialising in advanced materials, RFID antenna sensors, structural health monitoring, electromagnetic modelling and intelligent industrial monitoring solutions.",
        "He is also the Founder and Managing Director of TOAN Engineering and Services Limited, working across mechanical engineering design, industrial maintenance, equipment fabrication, prototype development, agro processing machinery and technical engineering services.",
        "His professional leadership includes serving as Chairman of the Nigerian Institution of Mechanical Engineers (NIMechE), Enugu Chapter from 2019 to 2021, a member of the NIMechE National Council from 2018 to 2021, and Secretary of the NIMechE Enugu Chapter from 2017 to 2019. He also served as Publicity Secretary of the Nigerian Society of Engineers (NSE), Enugu Branch from 2016 to 2019, contributing to professional engagement, engineering advocacy and institutional development.",
        "He applies machine learning and innovative manufacturing methods to early fault detection, industrial reliability and sustainable engineering.",
        "The ASSET 2026 technical programme lists him on the Steering Committee with a Manchester Metropolitan University affiliation, and as a coauthor of contributions on fish feed processing optimisation, holographic metasurface beamformers and radio frequency communication for UAVs and drones. He is also named as a coauthor of 2026 preprints on AI enabled wake scheduling, security benchmarks and wireless power transfer for FR3 ultra massive MIMO systems and IoT networks.",
      ],
      stats: [
        { value: "Chair", label: "NIMechE Enugu Chapter, 2019 to 2021" },
        { value: "Council", label: "NIMechE National Council, 2018 to 2021" },
        { value: "Secretary", label: "NIMechE Enugu Chapter, 2017 to 2019" },
        { value: "Publicity", label: "NSE Enugu Branch, 2016 to 2019" },
      ],
      roles: [
        { label: "TOCHBLIZ TECHNOLOGIES LTD", detail: "Founder and Director. Advanced materials, RFID antenna sensors, structural health monitoring and electromagnetic modelling" },
        { label: "TOAN Engineering and Services Limited", detail: "Founder and Managing Director. Mechanical design, equipment fabrication, industrial maintenance and prototype development" },
        { label: "Research focus", detail: "Metamaterials and metasurfaces, intelligent sensing, machine learning, industrial automation and predictive maintenance" },
        { label: "ASSET 2026", detail: "Listed Steering Committee member and contributing coauthor in the conference technical programme" },
        { label: "Professional institutions", detail: "Chairman of the Nigerian Institution of Mechanical Engineers (NIMechE), Enugu Chapter, 2019 to 2021; member of the NIMechE National Council, 2018 to 2021; Secretary of the NIMechE Enugu Chapter, 2017 to 2019; Publicity Secretary of the Nigerian Society of Engineers (NSE), Enugu Branch, 2016 to 2019" },
      ],
      links: [
        { label: "TOCHBLIZ TECHNOLOGIES LTD company record", url: "https://find-and-update.company-information.service.gov.uk/company/17461519" },
        { label: "Companies House director record", url: "https://find-and-update.company-information.service.gov.uk/company/17461519/officers" },
        { label: "ASSET 2026 technical programme", url: "https://assetgrp.org/wp-content/uploads/2026/07/AAGTUJ3eFFsq6wu5ii0YKpFfDGZ_2_Technical-Sessions-Programme-Hybrid-ASSET2026_29-31072026_v2_29072026.pdf" },
        { label: "AI enabled wake scheduling preprint", url: "https://doi.org/10.20944/preprints202610.0867.v1" },
        { label: "AI enabled security benchmarks preprint", url: "https://doi.org/10.20944/preprints202610.1743.v1" },
        { label: "AI enabled wireless power transfer preprint", url: "https://doi.org/10.20944/preprints202610.1799.v1" },
      ],
    },
    {
      name: "Ruth Sylvester Okon",
      role: "Head of Fashion Tech & Sustainability",
      note: "Founder, Ruvees. Wearable Technology and RF Materials Specialist.",
      photo: ruthPhoto.url,
      bio: [
        "Ruth Sylvester Okon is a Manchester based textile scientist, researcher and innovator working at the intersection of RF sensing, smart textiles and sustainable fashion. She is a Wearable Technology and RF Materials Specialist and carries out research with Manchester Metropolitan University.",
        "She is the founder of Ruvees, an independent research and development venture developing antenna integrated textile systems that detect and reduce microfibre shedding for energy efficient washing machines and smart wearables. Its working prototype has been tested in a university laboratory.",
        "In 2026, Ruth was first author of five papers in the Springer Nature proceedings of ASSET 2026. She received the conference's Innovator Award and serves on its Technical Programme Committee.",
        "She holds a BSc in Textile Science and Technology from the University of Uyo and postgraduate qualifications in Textiles and Fashion Design from Manchester Metropolitan University and Heriot-Watt University. Her research interests include circular fashion, explainable AI for sustainable fabric selection and electronic textiles.",
        "Ruth also brings experience in project and programme support, including governance, stakeholder management and process improvement. At VX, she connects fashion with smart materials and sustainable creative practice.",
      ],
      stats: [
        { value: "5", label: "First author papers, ASSET 2026 proceedings" },
        { value: "2026", label: "ASSET Innovator Award" },
        { value: "RF", label: "Sensing and smart textile systems" },
        { value: "Ruvees", label: "Founder, independent R&D venture" },
      ],
      roles: [
        { label: "VX", detail: "Head of Fashion Tech & Sustainability" },
        { label: "Ruvees", detail: "Founder. Antenna integrated textiles, microfibre monitoring and smart wearables" },
        { label: "Manchester Metropolitan University", detail: "Research collaboration in wearable technology and RF materials" },
        { label: "ASSET 2026", detail: "Technical Programme Committee member, Innovator Award recipient and first author of five proceedings papers" },
      ],
    },
  ] },
  { title: "Events & Partnerships", members: [
    {
      name: "Joseph Sanusi",
      role: "Head of Events",
      note: "Project Director and Head of Innovation, Josh Metro Ltd",
      photo: josephPhoto.url,
      bio: [
        "Joseph Sanusi is the Project Director and Head of Innovation at Josh Metro Ltd, a UK construction company working across residential, commercial, industrial and public sector projects. He brings over 15 years of construction experience and more than a decade leading multidisciplinary projects throughout the United Kingdom.",
        "Throughout his career, Joseph has led the delivery of complex construction projects from concept through to completion, with expertise spanning project delivery, construction management, stakeholder engagement, procurement, quality assurance, commercial management, regulatory compliance and sustainable construction practices.",
        "He leads Josh Metro Ltd's innovation programme, focused on next generation construction technologies that challenge conventional building methods. His work explores decarbonising concrete and advancing modular construction systems that reduce embodied carbon, improve energy efficiency, accelerate housing delivery, enhance build quality and increase the affordability of sustainable homes.",
        "Through Josh Metro Ltd's collaboration with Manchester Metropolitan University and other strategic industry partners, he helps bridge the gap between academic research and commercial implementation, turning emerging ideas into scalable construction solutions with meaningful environmental, economic and social impact.",
        "He is a speaker at the 5th International Adaptive and Sustainable Science, Engineering and Technology (ASSETS) Conference.",
      ],
      stats: [
        { value: "15+", label: "Years in the construction industry" },
        { value: "10+", label: "Years leading multidisciplinary projects across the UK" },
        { value: "Director", label: "Project Director and Head of Innovation, Josh Metro Ltd" },
        { value: "ASSETS", label: "Speaker, 5th International ASSETS Conference" },
      ],
      roles: [
        { label: "Josh Metro Ltd", detail: "Project Director and Head of Innovation, leading project delivery and the company's innovation programme" },
        { label: "Innovation programme", detail: "Low carbon concrete technologies and modular construction systems for sustainable, affordable housing" },
        { label: "Manchester Metropolitan University", detail: "Industry collaboration bridging academic research and commercial implementation" },
        { label: "ASSETS Conference", detail: "Speaker, 5th International Adaptive and Sustainable Science, Engineering and Technology Conference" },
      ],
    },
  ] },
  { title: "Global Relations & Diaspora", members: [
    {
      name: "Darlyn Okojie",
      role: "Head of Global Relations & Diaspora Engagement",
      note: "Founder, Humaine Solutions. International partners and diaspora networks.",
      photo: darlynPhoto.url,
      bio: [
        "Darlyn Okojie is a UK based entrepreneur and Founder of Humaine Solutions, working across artificial intelligence, human centred change management and digital transformation in the United Kingdom and Africa.",
        "Her expertise spans AI adoption, organisational transformation, business strategy and enterprise development. Her earlier ventures include Memo Africa, a technology enabled employee welfare and engagement platform that she co-founded, and Rugs & Floors Africa, which she founded.",
        "She serves as a Co-Lead within the Chartered Management Institute North West community. As VX Head of Global Relations & Diaspora Engagement, she builds the organisation's relationships with international partners, professional bodies and diaspora communities, connecting VX programmes to the people, institutions and markets on both sides of the UK and Africa corridor.",
      ],
      stats: [
        { value: "Founder", label: "Humaine Solutions" },
        { value: "Global", label: "Cross border networks and partnerships" },
        { value: "Diaspora", label: "Community and institutional engagement" },
        { value: "Co-Lead", label: "Chartered Management Institute, North West" },
      ],
      roles: [
        { label: "Humaine Solutions", detail: "Founder" },
        { label: "VX", detail: "Head of Global Relations & Diaspora Engagement" },
        { label: "Chartered Management Institute", detail: "Co-Lead, North West community" },
        { label: "Previous ventures", detail: "Co-founder of Memo Africa and founder of Rugs & Floors Africa" },
      ],
    },
  ] },
  { title: "Legal & Stakeholder Engagement", members: [
    {
      name: "Mina Obeten",
      role: "Head of Legal & Stakeholder Engagement",
      note: "Founder, E-Lawyer Nigeria. LegalTech, communications and strategic partnerships.",
      photo: minaPhoto.url,
      bio: [
        "Mina Obeten is the Founder of E-Lawyer Nigeria, a LegalTech platform focused on expanding access to legal knowledge and professional development opportunities.",
        "She is a communications and stakeholder engagement professional with over seven years of experience leading strategic partnerships and brand initiatives across law, technology and social impact. Her work brings together technology, storytelling and innovation to create opportunities and drive positive change in society.",
        "As VX Head of Legal & Stakeholder Engagement, Mina leads the coordination of the organisation's legal concerns and supports responsible partnerships and stakeholder relationships, engaging appropriate professional advice where needed.",
      ],
    },
  ] },
];


export const memberSlug = (member: Member) => (member.name ?? "").replace(/^(Dr\.|Engr\.)\s*/, "").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
export const members = groups.flatMap(group => group.members).filter(member => member.name && member.name !== "Member Name");
export const getMember = (slug: string) => members.find(member => memberSlug(member) === slug);
