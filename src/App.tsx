/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { 
  GraduationCap, Users, Rocket, TrendingUp, ChevronRight, ChevronLeft, 
  Award, Globe, Cpu, Settings, Lightbulb, BookOpen, Languages, 
  MessageSquare, FlaskConical, Calculator, Atom, Building2, Briefcase
} from "lucide-react";
import { GoogleGenAI } from "@google/genai";

interface Section {
  department: string;
  deptTagline: string;
  title: string;
  tagline: string;
  icon: React.ReactNode;
  description: string;
  image: string;
  isHOD?: boolean;
  hodName?: string;
}

const languages = [
  { code: "en", name: "English" },
  { code: "hi", name: "Hindi (हिन्दी)" },
  { code: "kn", name: "Kannada (ಕನ್ನಡ)" },
  { code: "ta", name: "Tamil (தமிழ்)" },
  { code: "te", name: "Telugu (తెలుగు)" },
  { code: "ml", name: "Malayalam (മലയാളം)" },
  { code: "mr", name: "Marathi (ಮರಾठी)" },
  { code: "tcy", name: "Tulu (ತುಳು)" }
];

const deptData = [
  {
    name: "Computer Science & Engineering",
    tagline: "The backbone of the digital revolution",
    hod: "Dr. Shashikumar D R",
    cards: [
      { title: "Department Overview", tagline: "Established 2021-22 | 120 Intake", icon: <Users />, desc: "Headed by Dr. Shashikumar D R, the CSE department offers state-of-the-art infrastructure and industry-focused learning.", img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b" },
      { title: "HOD's Message", tagline: "Leading with Innovation", icon: <MessageSquare />, desc: "Our mission is to empower students with cutting-edge technical skills and ethical values to excel in the global IT landscape.", img: "https://images.unsplash.com/photo-1560250097-0b93528c311a", isHOD: true },
      { title: "Placement Excellence", tagline: "20 LPA Highest | 7.25 LPA Average", icon: <TrendingUp />, desc: "Consistent growth in placements with top recruiters like Wipro, Infosys, and TCS hiring our talented graduates.", img: "https://images.unsplash.com/photo-1521737711867-e3b97375f902" },
      { title: "Student Achievements", tagline: "National Hackathon Winners", icon: <Award />, desc: "Our students secured 1st place in project exhibitions and 5th place in national-level hackathons at SRMIT, Delhi.", img: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4" },
      { title: "Technical Clubs", tagline: "800+ Active Members", icon: <Rocket />, desc: "A vibrant ecosystem of technical clubs fostering peer learning, innovation, and competitive programming skills.", img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c" }
    ]
  },
  {
    name: "CSE (AI & ML)",
    tagline: "Building the intelligence of tomorrow",
    hod: "Dr. T G Manjunatha",
    cards: [
      { title: "Department Overview", tagline: "Established 2021 | 120 Intake", icon: <Cpu />, desc: "Focusing on academic excellence and research in AI and Machine Learning to meet evolving technological demands.", img: "https://images.unsplash.com/photo-1677442136019-21780ecad995" },
      { title: "HOD's Message", tagline: "Intelligence Redefined", icon: <MessageSquare />, desc: "We strive to create a research-oriented environment where students can master the art of building intelligent systems.", img: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e", isHOD: true },
      { title: "Certification Powerhouse", tagline: "3000+ Infosys Springboard | 150+ AWS", icon: <Award />, desc: "Our students are industry-certified leaders, ready for global roles in Agentic AI and Data Nexus.", img: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4" },
      { title: "Club Ecosystem", tagline: "ASTRA | CODENEX | LLM Club", icon: <Rocket />, desc: "Vibrant clubs focusing on cutting-edge tech like LLM research and Agentic AI innovation.", img: "https://images.unsplash.com/photo-1522071820081-009f0129c71c" },
      { title: "Global Higher Studies", tagline: "Germany | Australia | UK", icon: <Globe />, desc: "Our global footprint extends to SRH Heidelberg and RMIT Australia for international research collaboration.", img: "https://images.unsplash.com/photo-1523050335456-c38a89b7d28b" }
    ]
  },
  {
    name: "Information Science & Engineering",
    tagline: "Managing information, empowering minds",
    hod: "Dr. Vrinda Shetty",
    cards: [
      { title: "Department Overview", tagline: "Legacy of Excellence | Industry Focused", icon: <BookOpen />, desc: "ISE department focuses on software engineering, data management, and information security.", img: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3" },
      { title: "HOD's Message", tagline: "Data-Driven Future", icon: <MessageSquare />, desc: "We prepare our students to become architects of the information age through rigorous academic and practical training.", img: "https://images.unsplash.com/photo-1580489944761-15a19d654956", isHOD: true },
      { title: "Innovative Projects", tagline: "Real-world Problem Solving", icon: <Lightbulb />, desc: "Students work on diverse projects ranging from web development to complex database systems.", img: "https://images.unsplash.com/photo-1498050108023-c5249f4df085" },
      { title: "Industry Interaction", tagline: "Workshops & Expert Talks", icon: <Users />, desc: "Regular interactions with industry experts to keep students updated with the latest trends in ISE.", img: "https://images.unsplash.com/photo-1515187029135-18ee286d815b" },
      { title: "Career Outcomes", tagline: "Top IT Placements", icon: <TrendingUp />, desc: "Our graduates are placed in leading tech companies with roles in software development and data engineering.", img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f" }
    ]
  },
  {
    name: "Electronics & Communication Engineering",
    tagline: "Connecting the world through signals",
    hod: "Dr. Venkatesha M",
    cards: [
      { title: "Department Overview", tagline: "Legacy Dept | NBA Accredited", icon: <Settings />, desc: "Focusing on research-driven education in VLSI, embedded systems, and high-speed communications.", img: "https://images.unsplash.com/photo-1517077304055-6e89abbf09b0" },
      { title: "HOD's Message", tagline: "Signals of Success", icon: <MessageSquare />, desc: "We aim to bridge the gap between hardware and software through innovative teaching and research.", img: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d", isHOD: true },
      { title: "Research & Innovation", tagline: "₹70 Lakhs Grants | 14 Patents", icon: <Award />, desc: "A research-driven department supported by DST-SERB and AICTE with significant publications.", img: "https://images.unsplash.com/photo-1518770660439-4636190af475" },
      { title: "IEEE Global Exposure", tagline: "Kenya | Korea | USA | Germany", icon: <Globe />, desc: "Our students represent SVIT at international IEEE conferences worldwide with travel grants.", img: "https://images.unsplash.com/photo-1516321497487-e288fb19713f" },
      { title: "National Missions", tagline: "Semiconductor India | 5G/6G", icon: <Cpu />, desc: "Aligned with national missions, we focus on IoT, Robotics, and advanced Chip Design.", img: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b" }
    ]
  },
  {
    name: "CSE (Data Science)",
    tagline: "Turning raw information into actionable intelligence",
    hod: "Dr. Nagashree N",
    cards: [
      { title: "Department Overview", tagline: "Established 2021-22 | 120 Intake", icon: <GraduationCap />, desc: "Focusing on analytics, AI, and machine learning to prepare students for a data-driven future.", img: "https://images.unsplash.com/photo-1562774053-701939374585" },
      { title: "HOD's Message", tagline: "Insights for Impact", icon: <MessageSquare />, desc: "We emphasize academic excellence and industry collaboration to foster innovation and critical thinking.", img: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2", isHOD: true },
      { title: "Academic Excellence", tagline: "100% Success Rate | VTU Ranks", icon: <Award />, desc: "Celebrating our VTU Rank holders and the flawless success rate of our founding batch.", img: "https://images.unsplash.com/photo-1523240795612-9a054b0db644" },
      { title: "Global Footprint", tagline: "Germany | UK | Domestic", icon: <Globe />, desc: "Our students pursue MS degrees globally and excel in premier domestic institutes.", img: "https://images.unsplash.com/photo-1529390079861-591de354faf5" },
      { title: "Stellar Placements", tagline: "85% Placement | 12 LPA Highest", icon: <TrendingUp />, desc: "Preparing students for roles as Data Scientists and AI Researchers in top-tier companies.", img: "https://images.unsplash.com/photo-1460925895917-afdab827c52f" }
    ]
  },
  {
    name: "Civil Engineering",
    tagline: "Building the foundations of the future",
    hod: "Dr. Ananthayya M B",
    cards: [
      { title: "Department Overview", tagline: "Sustainable Infrastructure", icon: <Building2 />, desc: "Focusing on modern construction techniques, structural engineering, and sustainable development.", img: "https://images.unsplash.com/photo-1503387762-592dea58ef21" },
      { title: "HOD's Message", tagline: "Constructing Excellence", icon: <MessageSquare />, desc: "Our goal is to produce engineers who can design and build resilient infrastructure for society.", img: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7", isHOD: true },
      { title: "Lab Facilities", tagline: "Advanced Testing Equipment", icon: <Settings />, desc: "State-of-the-art labs for concrete testing, surveying, and environmental engineering.", img: "https://images.unsplash.com/photo-1581092160562-40aa08e78837" },
      { title: "Field Visits", tagline: "Practical Site Exposure", icon: <Users />, desc: "Regular visits to construction sites and dams to provide students with real-world insights.", img: "https://images.unsplash.com/photo-1541888946425-d81bb19240f5" },
      { title: "Career Paths", tagline: "Structural Design | Project Management", icon: <TrendingUp />, desc: "Graduates find opportunities in government sectors and top construction firms globally.", img: "https://images.unsplash.com/photo-1504307651254-35680f356dfd" }
    ]
  },
  {
    name: "Mechanical Engineering",
    tagline: "Precision engineering for a physical world",
    hod: "Dr. Raghavendra S",
    cards: [
      { title: "Department Overview", tagline: "Established 2010 | Intake 30", icon: <Settings />, desc: "Focusing on core engineering principles, manufacturing, and innovative design.", img: "https://images.unsplash.com/photo-1537462715879-360eeb61a0ad" },
      { title: "HOD's Message", tagline: "Engines of Innovation", icon: <MessageSquare />, desc: "We cultivate leadership and engineering thinking through hands-on prototyping and research.", img: "https://images.unsplash.com/photo-1556157382-97dee2dcb748", isHOD: true },
      { title: "DYNAMECH Club", tagline: "Innovation | Prototyping", icon: <Rocket />, desc: "Cultivating leadership and engineering thinking through collaborative technical projects.", img: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158" },
      { title: "R&D Excellence", tagline: "50 Publications | 5 Patents", icon: <BookOpen />, desc: "A hub of innovation with significant publications and patents in mechanical domains.", img: "https://images.unsplash.com/photo-1581092160562-40aa08e78837" },
      { title: "100% Placement", tagline: "3 Consecutive Batches", icon: <TrendingUp />, desc: "A flawless placement record demonstrating the industry readiness of our graduates.", img: "https://images.unsplash.com/photo-1537462715879-360eeb61a0ad" }
    ]
  },
  {
    name: "Master of Business Administration",
    tagline: "Developing leaders for a global economy",
    hod: "Dr. Jogish D",
    cards: [
      { title: "Department Overview", tagline: "Strategic Leadership", icon: <Briefcase />, desc: "Focusing on management, finance, and entrepreneurship to create future business leaders.", img: "https://images.unsplash.com/photo-1507679799987-c73779587ccf" },
      { title: "HOD's Message", tagline: "Managing Mindsets", icon: <MessageSquare />, desc: "We provide a transformative learning experience that combines theory with practical business insights.", img: "https://images.unsplash.com/photo-1556157382-97dee2dcb748", isHOD: true },
      { title: "Entrepreneurship Cell", tagline: "Incubating Ideas", icon: <Lightbulb />, desc: "Supporting students in launching their own ventures through mentorship and networking.", img: "https://images.unsplash.com/photo-1556761175-b413da4baf72" },
      { title: "Industry Internships", tagline: "Corporate Exposure", icon: <Users />, desc: "Mandatory internships in top corporate houses to gain real-world business experience.", img: "https://images.unsplash.com/photo-1522202176988-66273c2fd55f" },
      { title: "Placement Success", tagline: "Global Opportunities", icon: <TrendingUp />, desc: "Our MBA graduates are placed in diverse sectors including banking, tech, and consulting.", img: "https://images.unsplash.com/photo-1521791136064-7986c2959213" }
    ]
  },
  {
    name: "Mathematics",
    tagline: "The language of the universe",
    hod: "Dr. Arun Kumar R",
    cards: [
      { title: "Department Overview", tagline: "Foundational Excellence", icon: <Calculator />, desc: "Providing the mathematical foundation essential for all engineering disciplines.", img: "https://images.unsplash.com/photo-1509228468518-180dd48a5d5f" },
      { title: "HOD's Message", tagline: "Logical Foundations", icon: <MessageSquare />, desc: "We aim to develop analytical thinking and problem-solving skills through mathematics.", img: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d", isHOD: true },
      { title: "Applied Mathematics", tagline: "Engineering Applications", icon: <Settings />, desc: "Focusing on how mathematical concepts are applied in real-world engineering problems.", img: "https://images.unsplash.com/photo-1635070041078-e363dbe005cb" },
      { title: "Research Focus", tagline: "Advanced Computation", icon: <Cpu />, desc: "Faculty engaged in research in areas like fluid dynamics and numerical analysis.", img: "https://images.unsplash.com/photo-1507668077129-56e32842fceb" },
      { title: "Student Support", tagline: "Bridge Courses", icon: <BookOpen />, desc: "Special support for students to master complex mathematical concepts needed for engineering.", img: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173" }
    ]
  },
  {
    name: "Physics",
    tagline: "Exploring the laws of nature",
    hod: "Dr. Shankar P",
    cards: [
      { title: "Department Overview", tagline: "Scientific Inquiry", icon: <Atom />, desc: "Exploring the fundamental principles of physics and their engineering applications.", img: "https://images.unsplash.com/photo-1636466484202-2e9913709cca" },
      { title: "HOD's Message", tagline: "Nature's Blueprint", icon: <MessageSquare />, desc: "We inspire students to understand the physical world through experimentation and theory.", img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e", isHOD: true },
      { title: "Modern Physics Lab", tagline: "Hands-on Discovery", icon: <FlaskConical />, desc: "Well-equipped labs for experiments in optics, electronics, and thermodynamics.", img: "https://images.unsplash.com/photo-1532094349884-543bc11b234d" },
      { title: "Interdisciplinary Research", tagline: "Material Science", icon: <Lightbulb />, desc: "Research focusing on new materials and their applications in modern technology.", img: "https://images.unsplash.com/photo-1532634922-8fe0b757fb13" },
      { title: "Academic Rigor", tagline: "Conceptual Clarity", icon: <BookOpen />, desc: "Ensuring students have a strong grasp of physical laws essential for engineering design.", img: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8" }
    ]
  },
  {
    name: "Chemistry",
    tagline: "The science of matter and change",
    hod: "Dr. Bhagya N P",
    cards: [
      { title: "Department Overview", tagline: "Molecular Innovation", icon: <FlaskConical />, desc: "Providing essential knowledge of chemistry for engineering materials and processes.", img: "https://images.unsplash.com/photo-1532187863486-abf51ad9f69f" },
      { title: "HOD's Message", tagline: "Chemical Catalysts", icon: <MessageSquare />, desc: "We focus on the chemical foundations that drive innovation in engineering and technology.", img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2", isHOD: true },
      { title: "Engineering Chemistry Lab", tagline: "Analytical Skills", icon: <Settings />, desc: "Advanced labs for water analysis, polymer studies, and chemical kinetics.", img: "https://images.unsplash.com/photo-1581093588401-fbb62a02f120" },
      { title: "Environmental Focus", tagline: "Green Chemistry", icon: <Globe />, desc: "Promoting sustainable chemical practices and environmental awareness among students.", img: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b" },
      { title: "Research Areas", tagline: "Nanotechnology", icon: <Cpu />, desc: "Faculty research in cutting-edge areas like nanomaterials and electrochemistry.", img: "https://images.unsplash.com/photo-1562774053-701939374585" }
    ]
  }
];

const sections: Section[] = deptData.flatMap(dept => 
  dept.cards.map(card => ({
    department: dept.name,
    deptTagline: dept.tagline,
    title: card.title,
    tagline: card.tagline,
    icon: React.cloneElement(card.icon as React.ReactElement, { className: "w-10 h-10" }),
    description: card.desc,
    image: `${card.img}?ixlib=rb-4.0.3&auto=format&fit=crop&w=1200&q=80`,
    isHOD: card.isHOD,
    hodName: card.isHOD ? dept.hod : undefined
  }))
);

export default function App() {
  const [currentPage, setCurrentPage] = useState(0);
  const [direction, setDirection] = useState(0);
  const [selectedLang, setSelectedLang] = useState("en");
  const [isTranslating, setIsTranslating] = useState(false);
  const [translatedContent, setTranslatedContent] = useState<Record<number, any>>({});

  const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

  const translateContent = async (langCode: string, pageIndex: number) => {
    if (langCode === "en") return;
    if (translatedContent[pageIndex]?.[langCode]) return;

    setIsTranslating(true);
    try {
      const section = sections[pageIndex];
      const prompt = `Translate the following JSON content into ${languages.find(l => l.code === langCode)?.name}. 
      Keep the JSON structure exactly the same.
      Content: ${JSON.stringify({
        department: section.department,
        deptTagline: section.deptTagline,
        title: section.title,
        tagline: section.tagline,
        description: section.description
      })}`;

      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: prompt,
        config: { responseMimeType: "application/json" }
      });

      const result = JSON.parse(response.text || "{}");
      setTranslatedContent(prev => ({
        ...prev,
        [pageIndex]: { ...prev[pageIndex], [langCode]: result }
      }));
    } catch (error) {
      console.error("Translation error:", error);
    } finally {
      setIsTranslating(false);
    }
  };

  const paginate = (newDirection: number) => {
    const nextPage = currentPage + newDirection;
    if (nextPage >= 0 && nextPage < sections.length) {
      setDirection(newDirection);
      setCurrentPage(nextPage);
      if (selectedLang !== "en") {
        translateContent(selectedLang, nextPage);
      }
    }
  };

  const handleLangChange = (langCode: string) => {
    setSelectedLang(langCode);
    if (langCode !== "en") {
      translateContent(langCode, currentPage);
    }
  };

  const variants = {
    enter: (direction: number) => ({
      y: direction > 0 ? 100 : -100,
      opacity: 0,
      filter: "blur(10px)",
    }),
    center: {
      y: 0,
      opacity: 1,
      filter: "blur(0px)",
    },
    exit: (direction: number) => ({
      y: direction < 0 ? 100 : -100,
      opacity: 0,
      filter: "blur(10px)",
    }),
  };

  const currentSection = sections[currentPage];
  const displayContent = translatedContent[currentPage]?.[selectedLang] || currentSection;

  return (
    <div className="h-screen w-full overflow-hidden bg-bg-beige bg-doodle text-text-main relative flex flex-col font-sans">
      {/* Language Selector */}
      <div className="absolute top-6 right-6 z-50">
        <div className="flex items-center gap-2 bg-card-beige/80 backdrop-blur-sm p-2 rounded-2xl border border-text-accent/20 shadow-lg">
          <Languages className="w-5 h-5 text-text-accent" />
          <select 
            value={selectedLang}
            onChange={(e) => handleLangChange(e.target.value)}
            className="bg-transparent text-sm font-bold text-text-main focus:outline-none cursor-pointer"
          >
            {languages.map(lang => (
              <option key={lang.code} value={lang.code}>{lang.name}</option>
            ))}
          </select>
          {isTranslating && (
            <motion.div 
              animate={{ rotate: 360 }}
              transition={{ repeat: Infinity, duration: 1, ease: "linear" }}
              className="w-4 h-4 border-2 border-text-accent border-t-transparent rounded-full ml-2"
            />
          )}
        </div>
      </div>

      {/* Header - Centered Title (Dynamic) */}
      <header className="absolute top-0 left-0 right-0 z-20 pt-12 text-center pointer-events-none">
        <motion.h1 
          key={`title-${displayContent.department}`}
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl md:text-5xl font-black tracking-tighter text-text-main uppercase"
        >
          {displayContent.department}
        </motion.h1>
        <motion.p 
          key={`tagline-${displayContent.deptTagline}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-text-accent text-[10px] md:text-xs font-bold tracking-[0.3em] uppercase mt-3 px-4"
        >
          {displayContent.deptTagline}
        </motion.p>
      </header>

      <main className="flex-1 relative">
        <AnimatePresence initial={false} custom={direction} mode="wait">
          <motion.div
            key={currentPage}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              y: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.4 },
            }}
            className="absolute inset-x-0 bottom-0 top-32 flex items-center justify-center p-4 md:p-12"
          >
            {/* The Main Card Container */}
            <div className="w-full max-w-5xl bg-card-beige rounded-[40px] shadow-[0_40px_80px_rgba(140,125,98,0.15)] border border-text-accent/30 overflow-hidden flex flex-col md:flex-row items-stretch min-h-[500px] max-h-[75vh]">
              
              {/* Left Content Column */}
              <div className="flex-1 p-8 md:p-14 flex flex-col justify-center">
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.3 }}
                  className="flex items-center gap-4 mb-6 text-text-accent"
                >
                  <div className="p-3 bg-bg-beige rounded-2xl shadow-sm">
                    {currentSection.icon}
                  </div>
                  {currentSection.isHOD && (
                    <span className="text-sm font-bold tracking-widest uppercase bg-text-accent/10 px-3 py-1 rounded-full">
                      HOD Message
                    </span>
                  )}
                </motion.div>
                
                <motion.h2
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.4 }}
                  className="text-2xl md:text-4xl font-bold text-text-main mb-4 leading-tight"
                >
                  {displayContent.title}
                </motion.h2>

                <motion.p
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 }}
                  className="text-base md:text-lg text-text-accent font-medium mb-8 italic"
                >
                  {displayContent.tagline}
                </motion.p>
                
                <motion.div
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.6 }}
                  className="text-sm md:text-base text-[#5a5651] leading-relaxed mb-6"
                >
                  {displayContent.description}
                </motion.div>

                {currentSection.isHOD && (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.7 }}
                    className="mt-4 pt-6 border-t border-text-accent/20"
                  >
                    <p className="text-lg font-bold text-text-main">{currentSection.hodName}</p>
                    <p className="text-sm text-text-accent uppercase tracking-wider font-bold">Head of Department</p>
                  </motion.div>
                )}
              </div>

              {/* Right Image Column */}
              <div className="flex-1 relative min-h-[300px] md:min-h-full overflow-hidden bg-bg-beige/50">
                <motion.div
                  initial={{ opacity: 0, scale: 1.1 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4, duration: 1 }}
                  className="w-full h-full relative"
                >
                  <div className="absolute inset-0 z-10 pointer-events-none shadow-[inset_0_0_40px_#f1ebd9]" />
                  
                  <div 
                    className="w-full h-full"
                    style={{
                      maskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent), linear-gradient(to bottom, transparent, black 5%, black 95%, transparent)',
                      WebkitMaskImage: 'linear-gradient(to right, transparent, black 15%, black 85%, transparent), linear-gradient(to bottom, transparent, black 5%, black 95%, transparent)',
                      maskComposite: 'intersect',
                      WebkitMaskComposite: 'source-in'
                    }}
                  >
                    <img
                      src={currentSection.image}
                      alt={currentSection.title}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  
                  <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-card-beige to-transparent z-10" />
                  <div className="absolute inset-y-0 right-0 w-8 bg-gradient-to-l from-card-beige to-transparent z-10" />
                  <div className="absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-card-beige to-transparent z-10" />
                  <div className="absolute inset-x-0 bottom-0 h-8 bg-gradient-to-t from-card-beige to-transparent z-10" />
                </motion.div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Navigation Controls */}
      <div className="absolute bottom-12 left-0 right-0 z-30 flex flex-col items-center gap-8">
        {/* Progress Dots */}
        <div className="flex gap-3 max-w-[80%] overflow-x-auto pb-2 no-scrollbar">
          {sections.map((_, idx) => (
            <button
              key={idx}
              onClick={() => {
                setDirection(idx > currentPage ? 1 : -1);
                setCurrentPage(idx);
                if (selectedLang !== "en") translateContent(selectedLang, idx);
              }}
              className={`h-1.5 transition-all duration-500 rounded-full flex-shrink-0 ${
                idx === currentPage ? "w-12 bg-text-main" : "w-1.5 bg-text-accent/30 hover:bg-text-accent/60"
              }`}
            />
          ))}
        </div>

        {/* Corner Navigation Buttons */}
        <div className="fixed inset-0 pointer-events-none z-40">
          <button
            onClick={() => paginate(-1)}
            disabled={currentPage === 0}
            className={`absolute left-8 bottom-8 p-6 rounded-full bg-card-beige border border-text-accent/20 shadow-2xl pointer-events-auto transition-all duration-300 hover:scale-110 active:scale-95 disabled:opacity-0 disabled:pointer-events-none group`}
          >
            <ChevronLeft className="w-8 h-8 text-text-main group-hover:-translate-x-1 transition-transform" />
          </button>
          <button
            onClick={() => paginate(1)}
            disabled={currentPage === sections.length - 1}
            className={`absolute right-8 bottom-8 p-6 rounded-full bg-text-main shadow-2xl pointer-events-auto transition-all duration-300 hover:scale-110 active:scale-95 disabled:opacity-0 disabled:pointer-events-none group`}
          >
            <ChevronRight className="w-8 h-8 text-bg-beige group-hover:translate-x-1 transition-transform" />
          </button>
        </div>
      </div>
    </div>
  );
}
