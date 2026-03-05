import React, { useState, useEffect } from 'react';
import { 
  User, 
  GraduationCap, 
  Briefcase, 
  Heart, 
  Image as ImageIcon, 
  Mail, 
  Instagram, 
  MessageCircle, 
  Download, 
  ExternalLink,
  Moon,
  Sun,
  ChevronRight,
  Quote,
  Calendar,
  MapPin,
  School
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

// --- Types ---

interface TimelineItemProps {
  title: string;
  subtitle: string;
  date: string;
  description?: string;
  activities?: string[];
  responsibilities?: string[];
  isLast?: boolean;
}

// --- Components ---

const SectionHeading = ({ children, icon: Icon }: { children: React.ReactNode, icon: any }) => (
  <motion.div 
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true }}
    className="flex items-center gap-3 mb-12"
  >
    <div className="p-3 rounded-2xl bg-brand-purple/10 text-brand-purple dark:bg-brand-purple/20">
      <Icon size={28} />
    </div>
    <h2 className="text-3xl md:text-4xl font-bold tracking-tight">{children}</h2>
  </motion.div>
);

const TimelineItem = ({ title, subtitle, date, description, activities, responsibilities, isLast }: TimelineItemProps) => (
  <div className="relative pl-8 pb-12">
    {!isLast && <div className="absolute left-[11px] top-7 bottom-0 w-[2px] bg-brand-purple/20 dark:bg-brand-purple/10" />}
    <div className="absolute left-0 top-1.5 w-6 h-6 rounded-full bg-brand-purple border-4 border-white dark:border-brand-blue shadow-lg" />
    
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="glass p-6 rounded-2xl hover:border-brand-purple/50 transition-all duration-300"
    >
      <span className="inline-block px-3 py-1 rounded-full bg-brand-yellow/20 text-brand-yellow text-xs font-bold mb-3 uppercase tracking-wider">
        {date}
      </span>
      <h3 className="text-xl font-bold mb-1">{title}</h3>
      <p className="text-brand-purple font-medium mb-3">{subtitle}</p>
      
      {description && <p className="text-gray-600 dark:text-gray-400 mb-4">{description}</p>}
      
      {activities && activities.length > 0 && (
        <div className="mb-4">
          <h4 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-2">Activities</h4>
          <ul className="space-y-1">
            {activities.map((act, i) => (
              <li key={i} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                <ChevronRight size={14} className="text-brand-red" />
                {act}
              </li>
            ))}
          </ul>
        </div>
      )}

      {responsibilities && responsibilities.length > 0 && (
        <div>
          <h4 className="text-sm font-bold uppercase tracking-widest text-gray-500 mb-2">Responsibilities</h4>
          <ul className="space-y-1">
            {responsibilities.map((resp, i) => (
              <li key={i} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                <div className="w-1.5 h-1.5 rounded-full bg-brand-purple" />
                {resp}
              </li>
            ))}
          </ul>
        </div>
      )}
    </motion.div>
  </div>
);

const InterestCard = ({ title, icon: Icon }: { title: string, icon: any }) => (
  <motion.div
    whileHover={{ y: -10, scale: 1.02 }}
    className="glass p-8 rounded-3xl flex flex-col items-center text-center group cursor-default"
  >
    <div className="w-16 h-16 rounded-2xl bg-brand-purple/10 flex items-center justify-center text-brand-purple mb-6 group-hover:bg-brand-purple group-hover:text-white transition-all duration-300">
      <Icon size={32} />
    </div>
    <h3 className="text-lg font-bold">{title}</h3>
  </motion.div>
);

const PersonalInterestItem = ({ text }: { text: string }) => (
  <motion.div
    whileHover={{ scale: 1.05 }}
    className="px-6 py-4 rounded-2xl bg-white dark:bg-white/5 border border-gray-100 dark:border-white/10 shadow-sm flex items-center gap-3"
  >
    <div className="w-2 h-2 rounded-full bg-brand-red" />
    <span className="font-medium text-gray-700 dark:text-gray-300">{text}</span>
  </motion.div>
);

const GalleryImage = ({ src, alt, label }: { src: string, alt: string, label: string }) => (
  <motion.div 
    className="relative overflow-hidden rounded-3xl aspect-video group cursor-pointer"
    whileHover={{ scale: 0.98 }}
  >
    <img 
      src={src} 
      alt={alt} 
      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
      referrerPolicy="no-referrer"
    />
    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-6">
      <p className="text-white font-bold text-lg">{label}</p>
    </div>
  </motion.div>
);

export default function App() {
  const [isDarkMode, setIsDarkMode] = useState(true);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  const toggleDarkMode = () => setIsDarkMode(!isDarkMode);

  return (
    <div className="min-h-screen bg-white dark:bg-brand-blue text-gray-900 dark:text-white selection:bg-brand-purple selection:text-white">
      
      {/* --- Theme Toggle --- */}
      <button 
        onClick={toggleDarkMode}
        className="fixed top-6 right-6 z-50 p-3 rounded-full glass hover:scale-110 transition-transform"
      >
        {isDarkMode ? <Sun size={24} className="text-brand-yellow" /> : <Moon size={24} className="text-brand-purple" />}
      </button>

      {/* --- Hero Section --- */}
      <section className="relative pt-24 pb-20 px-6 overflow-hidden">
        {/* Background Elements */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full -z-10 opacity-20 dark:opacity-40">
          <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-brand-purple blur-[120px] rounded-full animate-pulse" />
          <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-brand-red blur-[120px] rounded-full animate-pulse" />
        </div>

        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, type: 'spring' }}
            className="relative inline-block mb-8"
          >
            <div className="w-48 h-48 md:w-56 md:h-56 rounded-full p-2 bg-gradient-to-tr from-brand-purple via-brand-red to-brand-yellow animate-spin-slow">
              <div className="w-full h-full rounded-full overflow-hidden border-4 border-white dark:border-brand-blue">
                <img 
                  src="https://picsum.photos/seed/jefri/400/400" 
                  alt="Jefri Rahman Hakim" 
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            <div className="absolute -bottom-2 -right-2 w-12 h-12 bg-brand-yellow rounded-full flex items-center justify-center text-brand-blue shadow-xl">
              <User size={24} />
            </div>
          </motion.div>

          <motion.h1 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-5xl md:text-7xl font-black mb-4 tracking-tighter"
          >
            JEFRI RAHMAN HAKIM
          </motion.h1>

          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="text-xl md:text-2xl text-gray-600 dark:text-gray-400 font-medium mb-8"
          >
            Mahasiswa Ilmu Ekonomi • Market Enthusiast • Curious Thinker
          </motion.p>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="flex flex-wrap justify-center gap-3 mb-12"
          >
            <span className="flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-sm font-semibold">
              <Calendar size={16} className="text-brand-red" /> Lahir 5 Januari 2003
            </span>
            <span className="flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-sm font-semibold">
              <MapPin size={16} className="text-brand-purple" /> Indonesia
            </span>
            <span className="flex items-center gap-2 px-4 py-2 rounded-full bg-gray-100 dark:bg-white/5 border border-gray-200 dark:border-white/10 text-sm font-semibold">
              <School size={16} className="text-brand-yellow" /> Universitas Islam Indonesia
            </span>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="flex flex-col sm:flex-row justify-center gap-4"
          >
            <button className="px-10 py-4 rounded-2xl bg-brand-purple text-white font-bold text-lg shadow-lg hover:shadow-brand-purple/40 hover:scale-105 transition-all glow-purple">
              Hubungi Saya
            </button>
            <button className="px-10 py-4 rounded-2xl glass font-bold text-lg hover:bg-white/20 transition-all flex items-center justify-center gap-2">
              <Download size={20} /> Download CV
            </button>
          </motion.div>
        </div>
      </section>

      {/* --- About Section --- */}
      <section className="py-20 px-6 bg-gray-50 dark:bg-black/20">
        <div className="max-w-4xl mx-auto">
          <SectionHeading icon={User}>About Me</SectionHeading>
          <motion.div 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="space-y-6 text-xl md:text-2xl leading-relaxed text-gray-700 dark:text-gray-300"
          >
            <p>
              Saya adalah mahasiswa <span className="text-brand-purple font-bold">Ilmu Ekonomi</span> di Universitas Islam Indonesia yang memiliki ketertarikan pada analisis ekonomi, pasar keuangan, trading, investasi, serta psikologi perilaku manusia dalam pengambilan keputusan.
            </p>
            <p>
              Saya percaya bahwa memahami ekonomi bukan hanya tentang angka, tetapi juga tentang memahami <span className="text-brand-red font-bold italic">perilaku manusia</span> dan dinamika dunia nyata.
            </p>
            <div className="pt-8 border-t border-gray-200 dark:border-white/10">
              <p className="font-display font-black text-3xl md:text-5xl text-transparent bg-clip-text bg-gradient-to-r from-brand-purple to-brand-red">
                "Understanding markets means understanding people."
              </p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* --- Education Section --- */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <SectionHeading icon={GraduationCap}>Education Journey</SectionHeading>
          <div className="mt-12">
            <TimelineItem 
              title="SD Negeri 100 Brebes"
              subtitle="Sekolah Dasar"
              date="2009 – 2015"
            />
            <TimelineItem 
              title="SMP Negeri 200 Brebes"
              subtitle="Sekolah Menengah Pertama"
              date="2015 – 2018"
              activities={["Paskibra member"]}
            />
            <TimelineItem 
              title="SMA Negeri 300 Brebes"
              subtitle="Sekolah Menengah Atas"
              date="2018 – 2021"
              activities={["Paskibra", "Bendahara Paskibra"]}
              responsibilities={[
                "Ketua OSIS (sejak kelas 2 SMA)",
                "Mengkoordinasikan kegiatan siswa",
                "Mengorganisasi program sekolah",
                "Berkomunikasi dengan pihak sekolah",
                "Mengelola administrasi keuangan kegiatan organisasi",
                "Mendukung kegiatan latihan dan upacara"
              ]}
            />
            <TimelineItem 
              title="Universitas Islam Indonesia"
              subtitle="Ilmu Ekonomi"
              date="2021 – Sekarang"
              activities={[
                "Kelompok Studi Pasar Modal (KSPM)",
                "Diskusi pasar modal",
                "Belajar investasi",
                "Mengikuti seminar ekonomi dan investasi"
              ]}
              isLast={true}
            />
          </div>
        </div>
      </section>

      {/* --- Interests Section --- */}
      <section className="py-20 px-6 bg-gray-50 dark:bg-black/20">
        <div className="max-w-6xl mx-auto">
          <SectionHeading icon={Briefcase}>Core Interests</SectionHeading>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            <InterestCard title="Analisis Ekonomi" icon={ChevronRight} />
            <InterestCard title="Trading & Investasi" icon={ChevronRight} />
            <InterestCard title="Psikologi Perilaku Manusia" icon={ChevronRight} />
            <InterestCard title="Wawasan Teknologi" icon={ChevronRight} />
          </div>
        </div>
      </section>

      {/* --- Personal Interest Section --- */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <SectionHeading icon={Heart}>Personal Interests</SectionHeading>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <PersonalInterestItem text="Bermain game" />
            <PersonalInterestItem text="Menonton film action dan romance" />
            <PersonalInterestItem text="Menonton drama Korea" />
            <PersonalInterestItem text="Mendengarkan musik Indonesia dan Inggris" />
            <PersonalInterestItem text="Diskusi santai tentang berbagai wawasan" />
          </div>
        </div>
      </section>

      {/* --- Activity Gallery --- */}
      <section className="py-20 px-6 bg-gray-50 dark:bg-black/20">
        <div className="max-w-6xl mx-auto">
          <SectionHeading icon={ImageIcon}>Activity Gallery</SectionHeading>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <GalleryImage 
              src="https://picsum.photos/seed/seminar/800/600" 
              alt="Seminar Ekonomi" 
              label="Seminar Ekonomi" 
            />
            <GalleryImage 
              src="https://picsum.photos/seed/org/800/600" 
              alt="Kegiatan Organisasi" 
              label="Kegiatan Organisasi" 
            />
            <GalleryImage 
              src="https://picsum.photos/seed/study/800/600" 
              alt="Kegiatan Belajar" 
              label="Kegiatan Belajar" 
            />
          </div>
        </div>
      </section>

      {/* --- Motivation Section --- */}
      <section className="py-32 px-6 relative overflow-hidden">
        <div className="absolute inset-0 bg-brand-purple/5 dark:bg-brand-purple/10 -z-10" />
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative"
          >
            <Quote size={80} className="absolute -top-12 -left-4 text-brand-purple/20" />
            <h2 className="text-4xl md:text-6xl font-black mb-12 leading-tight">
              Belajar memahami ekonomi berarti belajar memahami dunia dan keputusan manusia.
            </h2>
            <p className="text-2xl md:text-3xl font-display font-bold text-brand-red">
              The future belongs to those who keep learning.
            </p>
          </motion.div>
        </div>
      </section>

      {/* --- Contact Section --- */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <SectionHeading icon={Mail}>Get In Touch</SectionHeading>
          <div className="flex flex-wrap justify-center gap-6 mt-12">
            <motion.a 
              href="#" 
              whileHover={{ y: -5 }}
              className="w-16 h-16 rounded-2xl glass flex items-center justify-center text-brand-purple hover:bg-brand-purple hover:text-white transition-all duration-300"
            >
              <Instagram size={32} />
            </motion.a>
            <motion.a 
              href="#" 
              whileHover={{ y: -5 }}
              className="w-16 h-16 rounded-2xl glass flex items-center justify-center text-brand-red hover:bg-brand-red hover:text-white transition-all duration-300"
            >
              <Mail size={32} />
            </motion.a>
            <motion.a 
              href="#" 
              whileHover={{ y: -5 }}
              className="w-16 h-16 rounded-2xl glass flex items-center justify-center text-green-500 hover:bg-green-500 hover:text-white transition-all duration-300"
            >
              <MessageCircle size={32} />
            </motion.a>
          </div>
        </div>
      </section>

      {/* --- Promotion Banner --- */}
      <footer className="py-12 px-6 border-t border-gray-200 dark:border-white/10">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
          <div>
            <p className="text-xl font-medium text-gray-600 dark:text-gray-400">
              This CV webpage was created using <span className="text-brand-purple font-bold">JRH CV</span>.
            </p>
          </div>
          <button className="px-8 py-3 rounded-xl bg-brand-red text-white font-bold hover:scale-105 transition-all glow-red flex items-center gap-2">
            Create Your CV <ExternalLink size={18} />
          </button>
        </div>
        <div className="mt-12 text-center text-sm text-gray-500">
          &copy; {new Date().getFullYear()} Jefri Rahman Hakim. All rights reserved.
        </div>
      </footer>

    </div>
  );
}
