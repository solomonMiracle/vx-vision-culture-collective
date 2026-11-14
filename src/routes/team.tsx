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
import vxLogo from "@/assets/vx-logo.png.asset.json";
import { SectionHeading } from "@/components/SectionHeading";
import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

export const Route = createFileRoute("/team")({
  head: () => ({
    meta: [
      { title: "Our Team | VX" },
      { name: "description", content: "Meet the people behind VX summits and conferences: leadership, publicity, tech and events teams." },
      { property: "og:title", content: "Our Team | VX" },
      { property: "og:description", content: "Meet the leadership, publicity, tech and events teams behind VX." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Team,
});

type Stat = { value: string; label: string };
type Member = {
  name?: string;
  role: string;
  note?: string;
  photo?: string;
  bio?: string[];
  stats?: Stat[];
  roles?: { label: string; detail: string }[];
  links?: { label: string; url: string }[];
};

const groups: { title: string; members: Member[] }[] = [
  { title: "Leadership", members: [
    {
      name: "Miracle Agholor",
      role: "Chair",
      note: "Founder & CEO, VizionMinds Technology Group · Contributing expert, IEEE P3718",
      photo: miraclePhoto.url,
      bio: [
        "Miracle Agholor is a UK based deep tech entrepreneur, technology leader and author with over nine years of experience across artificial intelligence, telecommunications, IoT and regulated digital services. He is the Founder and Chief Executive Officer of VizionMinds Ltd, a UK incorporated company building agentic AI systems and AI enabled decision infrastructure, and Co-Founder of Vision Labs Ltd in Nigeria.",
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
        "His work also includes mentorship and support for emerging innovators, connecting business strategy, technical expertise and industry collaboration to create opportunities for sustainable growth.",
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
      note: "Founder of Confidée. Author of Visible by Design.",
      photo: oluchiPhoto.url,
      bio: [
        "Oluchi Imoh is a UK based digital entrepreneur, author and international speaker whose work spans product management, product design and AI literacy. She combines digital innovation with mentorship and professional development.",
        "She is the founder of Confidée, a CareerTech platform helping women in tech build confidence, increase their visibility and access career opportunities, and the author of Visible by Design. Her work cuts across technology, digital transformation, entrepreneurship, education and personal development, with a focus on creating practical solutions that drive meaningful impact.",
        "Oluchi has built a digital community of over 91,000 followers, generated almost 3 million YouTube views and mentored over 500 entrepreneurs and professionals. Her work has been featured across international and national media platforms, including BBC, EbonyLife TV, TVC and techSPARK. She was also shortlisted for the 2026 SPARKies Mentor of the Year Award and the 2026 Social Media Marketing Awards in the Industry Educator & Advocate category.",
        "Her speaking, writing and mentorship focus on inclusive innovation, professional visibility and access to opportunities for women and emerging technology professionals.",
      ],
      stats: [
        { value: "91,000+", label: "Digital community" },
        { value: "3M", label: "YouTube views" },
        { value: "500+", label: "Entrepreneurs mentored" },
        { value: "BBC", label: "Featured across international and national media" },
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
        "With over two decades of academic, industrial and consultancy experience, his work sits at the intersection of advanced connectivity, space systems, intelligent infrastructure, sustainability and international development. His research leadership has generated more than 150 research outputs and built a globally connected ecosystem spanning academia, industry, government and international development agencies.",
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
      name: "Darlyn Okojie",
      role: "Head of Publicity",
      note: "Founder, Humaine Solutions. AI adoption and organisational change.",
      photo: darlynPhoto.url,
      bio: [
        "Darlyn Okojie is a UK based entrepreneur and change management professional. She is the Founder of Humaine Solutions, her current company, which brings together artificial intelligence, human centred change management and digital transformation across the United Kingdom and Africa.",
        "Her expertise spans AI adoption, organisational transformation, business strategy and enterprise development. Her earlier ventures include Memo Africa, a technology enabled employee welfare and engagement platform that she co-founded, and Rugs & Floors Africa, which she founded.",
        "She serves as a Co-Lead within the Chartered Management Institute North West community. As VX Head of Publicity, she brings her experience in communication, stakeholder engagement and organisational change to the platform's public engagement.",
      ],
      stats: [
        { value: "Founder", label: "Humaine Solutions" },
        { value: "AI", label: "Adoption and digital transformation" },
        { value: "Change", label: "Human centred organisational change" },
        { value: "Co-Lead", label: "Chartered Management Institute, North West" },
      ],
      roles: [
        { label: "Humaine Solutions", detail: "Founder. Current company focused on AI adoption, human centred change management and digital transformation" },
        { label: "VX", detail: "Head of Publicity" },
        { label: "Chartered Management Institute", detail: "Co-Lead, North West community" },
        { label: "Previous ventures", detail: "Co-founder of Memo Africa and founder of Rugs & Floors Africa" },
      ],
    },
    {
      name: "Chidiogo Maureen Maduka",
      role: "Social Media Lead",
      note: "Lead Data Scientist and AI Specialist, VizionMinds Technology Group",
      photo: socialLeadPhoto.url,
    },
    { name: "Member Name", role: "Content & Media" },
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
    { name: "Member Name", role: "Web & Platform Developer" },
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
        "His professional and research interests bring together advanced engineering materials, intelligent sensing, machine learning and innovative manufacturing technologies to improve industrial reliability, enable early fault detection, reduce equipment downtime and support sustainable engineering solutions.",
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
    { name: "Member Name", role: "Production & AV" },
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
        "Alongside her research, Ruth brings experience in project and programme support, including governance, stakeholder management and process improvement. As VX Head of Fashion Tech and Sustainability, she connects the platform's fashion, technology and innovation agenda through smart materials, wearable systems and sustainable creative practice.",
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
        "At the 5th International Adaptive and Sustainable Science, Engineering and Technology (ASSETS) Conference, Joseph presents Josh Metro Ltd's vision for transforming the future of construction through low carbon concrete technologies and modular building systems, showing how research led innovation can drive decarbonisation, productivity, affordability and more resilient and sustainable communities.",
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
    { name: "Member Name", role: "Volunteer Coordinator" },
  ] },
];

const initials = (role: string) => role.split(/\s+/).filter((w) => /^[A-Z]/.test(w)).slice(0, 2).map((w) => w[0]).join("");

/* Each team carries its own colour: names, profile links, initials and hover borders. */
const teamAccent: Record<string, { text: string; hoverBorder: string }> = {
  Leadership: { text: "text-team-leadership", hoverBorder: "hover:[&_.editorial-card]:border-team-leadership" },
  "Publicity Team": { text: "text-team-publicity", hoverBorder: "hover:[&_.editorial-card]:border-team-publicity" },
  "Tech Team": { text: "text-team-tech", hoverBorder: "hover:[&_.editorial-card]:border-team-tech" },
  "Events & Partnerships": { text: "text-team-events", hoverBorder: "hover:[&_.editorial-card]:border-team-events" },
};

function ProfileDialog({ member, onClose }: { member: Member; onClose: () => void }) {
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = previous;
    };
  }, [onClose]);

  return createPortal(
    <div className="fixed inset-0 z-[100] flex items-end justify-center p-0 sm:items-center sm:p-6">
      <button
        type="button"
        aria-label="Close profile"
        onClick={onClose}
        className="absolute inset-0 h-full w-full cursor-default bg-background/85 backdrop-blur-sm"
      />
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${member.name ?? member.role} profile`}
        className="relative z-10 flex max-h-[92vh] w-full max-w-4xl flex-col overflow-y-auto border border-border bg-card sm:max-h-[85vh]"
      >
        <div className="flex items-start justify-between gap-6 border-b border-border px-6 py-5">
          <div>
            <p className="eyebrow text-primary">VX {member.role}</p>
            <h2 className="mt-2 font-display-hero text-3xl md:text-4xl">{member.name}</h2>
            {member.note && <p className="mt-2 text-sm text-accent">{member.note}</p>}
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close profile"
            className="shrink-0 border border-border px-3 py-2 font-mono text-xs text-muted-foreground transition-colors hover:border-accent hover:text-foreground"
          >
            Close
          </button>
        </div>
        <div className="grid gap-8 p-6 md:grid-cols-[minmax(0,240px)_minmax(0,1fr)]">
          {member.photo && (
            <div className="portrait-frame relative aspect-[4/5] w-full max-w-[240px] overflow-hidden self-start border border-border">
              <img src={member.photo} alt={member.name} className="h-full w-full object-cover object-top" />
            </div>
          )}
          <div>
            {member.bio?.map((p) => (
              <p key={p} className="mb-4 text-sm leading-relaxed text-muted-foreground">{p}</p>
            ))}
            {member.roles && (
              <div className="mt-6 border-t border-border pt-4">
                <p className="eyebrow text-muted-foreground">Roles and programmes</p>
                <dl className="mt-3 space-y-3">
                  {member.roles.map((r) => (
                    <div key={r.label}>
                      <dt className="font-mono text-[11px] uppercase tracking-wider text-accent">{r.label}</dt>
                      <dd className="mt-1 text-sm leading-relaxed text-muted-foreground">{r.detail}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            )}
            {member.links && (
              <div className="mt-6 border-t border-border pt-4">
                <p className="eyebrow text-muted-foreground">More about {member.name}</p>
                <ul className="mt-3 space-y-2">
                  {member.links.map((l) => (
                    <li key={l.url}>
                      <a
                        href={l.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-sm text-accent underline-offset-4 hover:underline"
                      >
                        {l.label} <span aria-hidden="true">↗</span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            )}
            {member.stats && (
              <div className="mt-6 grid grid-cols-2 gap-px overflow-hidden border border-border bg-border sm:grid-cols-4">
                {member.stats.map((s) => (
                  <div key={s.label} className="bg-card p-4">
                    <p className="font-display-hero text-2xl text-accent">{s.value}</p>
                    <p className="mt-1 text-[11px] leading-snug text-muted-foreground">{s.label}</p>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>,
    document.body,
  );
}

function Team() {
  const [selected, setSelected] = useState<Member | null>(null);

  return (
    <>
      <section className="mx-auto max-w-7xl px-6 pb-12 pt-24">
        <p className="eyebrow mb-4 text-primary animate-rise">The people behind VX</p>
        <h1 className="animate-rise font-display-hero max-w-4xl text-5xl md:text-7xl">Meet the <span className="serif-accent text-accent">team.</span></h1>
        <p className="mt-6 max-w-xl text-lg text-muted-foreground">From leadership to publicity and tech, these are the people who make every VX summit happen.</p>
      </section>
      {groups.map((g, groupIndex) => {
        const accent = teamAccent[g.title] ?? { text: "text-accent", hoverBorder: "hover:[&_.editorial-card]:border-accent" };
        return (
        <section key={g.title} className="mx-auto max-w-7xl px-6 py-12">
          <SectionHeading number={`0${groupIndex + 1}`} label="VX team" title={g.title} numberClass={accent.text} />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {g.members.map((m, i) => {
              const isLeadership = g.title === "Leadership";
              const card = (
                <article className="editorial-card flex h-full flex-col overflow-hidden">
                  {m.photo ? (
                    <div className="portrait-frame relative aspect-[4/5] w-full overflow-hidden">
                      <img
                        src={m.photo}
                        alt={m.name ?? m.role}
                        loading="lazy"
                        className="h-full w-full object-cover object-top"
                      />
                      {isLeadership && (
                        <span className="absolute left-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-team-leadership/50 bg-background/75 backdrop-blur-sm">
                          <img src={vxLogo.url} alt="" aria-hidden className="h-5 w-auto" />
                        </span>
                      )}
                      <span className="absolute right-3 top-3 rounded-full bg-background/70 px-2 py-1 font-mono text-[10px] text-muted-foreground backdrop-blur-sm">
                        0{i + 1}
                      </span>
                    </div>
                  ) : (
                    <div className={`flex h-28 w-full items-center justify-between border-b border-border px-6 pb-6 pt-6 text-4xl font-medium ${accent.text}`}>
                      {isLeadership ? (
                        <img src={vxLogo.url} alt="" aria-hidden className="h-10 w-auto" />
                      ) : (
                        initials(m.role)
                      )}
                      <span className="font-mono text-xs text-muted-foreground">0{i + 1}</span>
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-6">
                    <p className="text-lg font-semibold">{m.role}</p>
                    {m.name && m.name !== "Member Name" && (
                      <p className={`mt-1 text-sm ${accent.text}`}>{m.name}</p>
                    )}
                    {m.note && (
                      <p className="mt-3 text-xs leading-relaxed text-muted-foreground">{m.note}</p>
                    )}
                    {m.bio && (
                      <p className={`mt-4 font-mono text-[11px] uppercase tracking-wider ${accent.text}`}>
                        Read profile <span aria-hidden="true">→</span>
                      </p>
                    )}
                  </div>
                </article>
              );

              return m.bio ? (
                <button
                  key={m.role}
                  type="button"
                  onClick={() => setSelected(m)}
                  aria-label={`Read the profile of ${m.name}`}
                  className={`text-left transition-colors ${accent.hoverBorder}`}
                >
                  {card}
                </button>
              ) : (
                <div key={m.role}>{card}</div>
              );
            })}
          </div>
        </section>
        );
      })}
      <div className="pb-20" />
      {selected && <ProfileDialog member={selected} onClose={() => setSelected(null)} />}
    </>
  );
}
