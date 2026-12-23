'use client';

import { motion } from 'framer-motion';
import { Calendar, Award, BookOpen, GraduationCap } from 'lucide-react';

const timelineData = [
  {
    date: '2025 - Present',
    title: 'Frontend & AI Development',
    sub: 'B.Tech CSE - 2nd Year',
    desc: 'Bridging modern frontend technologies with AI models. Actively building dynamic, user-centric applications while exploring machine learning algorithms and data science paradigms.',
    icon: BookOpen,
    color: 'from-cyan-500/20 to-blue-500/20 border-cyan-500/30 text-cyan-400',
  },
  {
    date: '2024',
    title: 'Advanced Python & Software Engineering',
    sub: 'LetsUpgrade Certification & Projects',
    desc: 'Completed an intensive Python bootcamp, mastering object-oriented design, syntax architectures, and building real-world projects that solve practical problems efficiently.',
    icon: Award,
    color: 'from-indigo-500/20 to-purple-500/20 border-indigo-500/30 text-indigo-400',
  },
  {
    date: '2023 - Present',
    title: 'Core Computer Science Foundation',
    sub: 'Academic & Competitive Programming',
    desc: 'Mastered foundational languages including C, Java, and Python. Consistently solving complex algorithmic challenges on HackerRank and CodeChef to forge strong analytical and logic-building skills.',
    icon: GraduationCap,
    color: 'from-purple-500/20 to-rose-500/20 border-purple-500/30 text-purple-400',
  },
];

export default function Experience({ embedded = false }: { embedded?: boolean }) {
  const timeline = (
    <div className={`relative ${embedded ? 'w-full' : 'max-w-3xl mx-auto'}`}>
      {/* Vertical Line */}
      <div className={`absolute top-0 h-full w-[2px] bg-slate-800 ${embedded ? 'left-4' : 'left-4 sm:left-1/2 transform sm:-translate-x-1/2'}`} />

      {/* Timeline Nodes */}
      <div className={`flex flex-col ${embedded ? 'gap-6' : 'gap-12'}`}>
        {timelineData.map((item, index) => {
          const Icon = item.icon;
          const isEven = index % 2 === 0;

          return (
            <div
              key={item.title}
              className={`flex flex-col items-start justify-between relative ${
                embedded ? '' : `sm:flex-row ${isEven ? 'sm:flex-row-reverse' : ''}`
              }`}
            >
              {/* Circle Node Icon */}
              <div className={`absolute top-1.5 h-9 w-9 rounded-full bg-[#030712] border-2 border-slate-700 flex items-center justify-center transform -translate-x-1/2 z-20 ${embedded ? 'left-4' : 'left-4 sm:left-1/2'}`}>
                <Icon className="h-4 w-4 text-cyan-400" />
              </div>

              {/* Content Card */}
              <motion.div
                initial={{ opacity: 0, x: embedded ? 16 : isEven ? 40 : -40 }}
                {...(embedded
                  ? { animate: { opacity: 1, x: 0 } }
                  : { whileInView: { opacity: 1, x: 0 }, viewport: { once: true, margin: '-100px' } })}
                transition={{ duration: 0.5, delay: embedded ? index * 0.08 : 0.1 }}
                className={`w-full relative ${embedded ? 'pl-12' : 'sm:w-[44%] pl-12 sm:pl-0'}`}
              >
                <div className={`glass p-5 sm:p-6 rounded-2xl bg-gradient-to-br ${item.color} border hover:border-cyan-500/30 transition-colors`}>
                  <span className="text-[10px] font-mono font-bold tracking-wider text-cyan-400 block mb-2">
                    {item.date}
                  </span>
                  <h3 className="text-base font-bold text-white mb-1">
                    {item.title}
                  </h3>
                  <h4 className="text-xs font-semibold text-slate-400 mb-3">
                    {item.sub}
                  </h4>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </motion.div>

              {/* Spacer for Desktop alignment */}
              {!embedded && <div className="hidden sm:block w-[44%]" />}
            </div>
          );
        })}
      </div>
    </div>
  );

  if (embedded) {
    return <div className="w-full py-1">{timeline}</div>;
  }

  return (
    <section id="experience" className="py-24 relative overflow-hidden">
      <div className="mx-auto max-w-7xl px-6 relative z-10">
        
        {/* Section Title */}
        <div className="text-center mb-20">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-1.5 rounded-full border border-purple-500/30 bg-purple-500/5 px-3 py-1 text-xs font-medium text-purple-400 mb-3"
          >
            <Calendar className="h-3.5 w-3.5" />
            <span>Timeline</span>
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="text-3xl font-bold sm:text-4xl tracking-tight"
          >
            📚 Experience & Timeline
          </motion.h2>
        </div>

        {/* Timeline Layout */}
        {timeline}

      </div>
    </section>
  );
}
