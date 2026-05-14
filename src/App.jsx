import React from 'react';
import { motion } from 'framer-motion';
import { Github, Linkedin, Mail, Phone, ExternalLink, Code, Briefcase, GraduationCap, Award, User } from 'lucide-react';

export default function App() {
  const projects = [
    {
      title: "Pet Health Tracer",
      duration: "May 2025 - June 2025",
      points: [
        "Developed a full-stack Pet Health Record Management web application using the MERN stack.",
        "Implemented secure authentication and authorization using JWT.",
        "Designed RESTful APIs and integrated MongoDB for efficient data management.",
        "Built a responsive interface for vaccinations, medical history, and diet plans.",
      ],
      icon: <Code className="w-6 h-6 text-blue-400" />,
      link: "https://balagasanjana.github.io/pet-health-tracer/"
    },
    {
      title: "Book And Trip",
      duration: "Sep 2025 - Oct 2025",
      points: [
        "Developed a web-based vehicle booking application with responsive UI.",
        "Implemented frontend and backend functionalities for booking management.",
        "Integrated database management for efficient storage and retrieval.",
        "Enhanced user experience with interactive booking and trip features.",
      ],
      icon: <Briefcase className="w-6 h-6 text-purple-400" />,
      link: "#"
    },
  ];

  const skills = [
    "Java", "HTML5", "CSS3", "MySQL", "MongoDB", "React.js", 
    "Node.js", "Express.js", "GitHub", "Problem Solving", 
    "Team Work", "Communication Skills"
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.1
      }
    }
  };

  const itemVariants = {
    hidden: { y: 20, opacity: 0 },
    visible: {
      y: 0,
      opacity: 1
    }
  };

  return (
    <div className="min-h-screen text-slate-200">
      {/* Background decoration */}
      <div className="fixed top-0 left-0 w-full h-full overflow-hidden -z-10 pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-500/10 blur-[120px]" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full bg-purple-500/10 blur-[120px]" />
      </div>

      {/* Hero Section */}
      <section className="relative pt-20 pb-32 px-6 overflow-hidden">
        <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center gap-12">
          <motion.div 
            initial={{ x: -50, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="flex-1 text-center md:text-left"
          >
            <h2 className="text-blue-400 font-semibold tracking-wider mb-2 flex items-center justify-center md:justify-start gap-2 uppercase">
               <span className="w-8 h-px bg-blue-400" /> Welcome to my world
            </h2>
            <h1 className="text-6xl md:text-7xl font-bold mb-6 tracking-tight">
              I'm <span className="gradient-text text-4xl md:text-6xl">Balaga Sai Sanjana Naidu</span>
            </h1>
            <p className="text-xl text-slate-400 leading-relaxed mb-8 max-w-2xl">
              Motivated B.Tech Information Technology student passionate about building 
              high-performance web applications and solving complex real-world problems.
            </p>

            <div className="flex flex-wrap gap-4 justify-center md:justify-start">
              <a href="mailto:balagasanjana11@gmail.com" className="glass glass-hover px-6 py-3 rounded-full flex items-center gap-2">
                <Mail className="w-4 h-4" /> balagasanjana11@gmail.com
              </a>
              <div className="glass px-6 py-3 rounded-full flex items-center gap-2">
                <Phone className="w-4 h-4 text-blue-400" /> +91 6302135086
              </div>
            </div>

            <div className="mt-10 flex gap-6 justify-center md:justify-start">
              <motion.a 
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                href="https://github.com" 
                target="_blank"
                className="p-3 glass glass-hover rounded-2xl"
              >
                <Github className="w-6 h-6" />
              </motion.a>
              <motion.a 
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                href="https://linkedin.com" 
                target="_blank"
                className="p-3 glass glass-hover rounded-2xl"
              >
                <Linkedin className="w-6 h-6" />
              </motion.a>
            </div>
          </motion.div>

          <motion.div 
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.8 }}
            className="relative"
          >
            <div className="w-64 h-64 md:w-80 md:h-80 rounded-[40px] glass flex items-center justify-center relative overflow-hidden group">
               <div className="absolute inset-0 bg-gradient-to-br from-blue-500/20 to-purple-500/20 group-hover:opacity-100 transition-opacity" />
               <div className="text-8xl font-bold gradient-text group-hover:scale-110 transition-transform duration-500">BS</div>
            </div>
            {/* Float badges */}
            <motion.div 
              animate={{ y: [0, -10, 0] }}
              transition={{ repeat: Infinity, duration: 3, ease: "easeInOut" }}
              className="absolute -top-6 -right-6 glass p-4 rounded-2xl shadow-xl flex items-center gap-3"
            >
              <div className="bg-green-500/20 p-2 rounded-lg">
                <Award className="w-5 h-5 text-green-400" />
              </div>
              <div>
                <div className="text-xs text-slate-400 uppercase font-bold">CGPA</div>
                <div className="text-lg font-bold">9.22</div>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* Main Content */}
      <main className="max-w-6xl mx-auto px-6 space-y-32 pb-32">
        
        {/* About & Skills Grid */}
        <section className="grid md:grid-cols-5 gap-8">
          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="md:col-span-3 space-y-6"
          >
            <div className="flex items-center gap-3 mb-2">
              <User className="w-6 h-6 text-blue-400" />
              <h2 className="text-3xl font-bold">About Me</h2>
            </div>
            <div className="glass p-8 rounded-[32px] leading-relaxed text-slate-400 text-lg border-l-4 border-blue-500">
              I am a passionate Information Technology student with interests in
              full-stack development, problem-solving, and real-world application
              development. I enjoy working on innovative projects and continuously
              improving my technical and leadership skills through internships,
              hackathons, and collaborative experiences.
            </div>
          </motion.div>

          <motion.div 
            variants={containerVariants}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="md:col-span-2 space-y-6"
          >
            <div className="flex items-center gap-3 mb-2">
              <Code className="w-6 h-6 text-purple-400" />
              <h2 className="text-3xl font-bold">Skills</h2>
            </div>
            <div className="flex flex-wrap gap-3">
              {skills.map((skill, index) => (
                <motion.span 
                  key={index}
                  variants={itemVariants}
                  className="glass glass-hover px-4 py-2 rounded-xl text-sm font-medium border border-slate-700 hover:border-slate-500"
                >
                  {skill}
                </motion.span>
              ))}
            </div>
          </motion.div>
        </section>

        {/* Experience Section */}
        <section className="space-y-12">
          <div className="flex items-center gap-3">
            <Briefcase className="w-6 h-6 text-orange-400" />
            <h2 className="text-3xl font-bold">Experience</h2>
          </div>
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass p-8 rounded-[32px] relative overflow-hidden group"
          >
            <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:opacity-20 transition-opacity">
              <Briefcase size={120} />
            </div>
            <div className="relative z-10 flex flex-col md:flex-row justify-between md:items-center mb-6 gap-2">
              <div>
                <h3 className="text-2xl font-bold">MERN Stack Intern</h3>
                <p className="text-blue-400 text-lg">Brainovision</p>
              </div>
              <span className="bg-slate-800/50 px-4 py-1 rounded-full text-slate-400 text-sm border border-slate-700">
                May 2025 - June 2025
              </span>
            </div>
            <p className="text-slate-400 leading-relaxed text-lg max-w-3xl">
              Worked on real-time web development projects using MongoDB, Express.js, React.js, and Node.js. 
              Gained hands-on experience in building responsive interfaces, RESTful APIs, database integration, 
              debugging, and collaborative Agile development.
            </p>
          </motion.div>
        </section>

        {/* Projects Section */}
        <section className="space-y-12">
          <div className="flex items-center gap-3">
            <Code className="w-6 h-6 text-green-400" />
            <h2 className="text-3xl font-bold">Featured Projects</h2>
          </div>
          <div className="grid md:grid-cols-2 gap-8">
            {projects.map((project, index) => (
              <motion.div 
                key={index}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.2 }}
                className="glass glass-hover p-8 rounded-[32px] flex flex-col h-full"
              >
                <div className="flex items-center gap-4 mb-6">
                  <div className="bg-slate-800/50 p-3 rounded-2xl">
                    {project.icon}
                  </div>
                  <div>
                    <h3 className="text-2xl font-bold">{project.title}</h3>
                    <span className="text-slate-500 text-sm">{project.duration}</span>
                  </div>
                </div>
                <ul className="space-y-4 mb-8 flex-grow">
                  {project.points.map((point, idx) => (
                    <li key={idx} className="flex gap-3 text-slate-400">
                      <div className="mt-1.5 w-1.5 h-1.5 rounded-full bg-blue-500 shrink-0" />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
                <a 
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3 glass glass-hover rounded-2xl flex items-center justify-center gap-2 text-sm font-bold tracking-wide uppercase group cursor-pointer"
                >
                  View Project <ExternalLink className="w-4 h-4 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                </a>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Education & Achievements */}
        <section className="grid md:grid-cols-2 gap-8">
          <motion.div 
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="flex items-center gap-3">
              <GraduationCap className="w-6 h-6 text-yellow-400" />
              <h2 className="text-3xl font-bold">Education</h2>
            </div>
            <div className="glass p-8 rounded-[32px] space-y-4 border-l-4 border-yellow-400">
              <h3 className="text-xl font-bold">B.Tech Information Technology</h3>
              <p className="text-slate-400">Pursuing undergraduate degree with specialized focus on software systems and development.</p>
              <div className="flex items-center gap-2 text-yellow-400 font-bold">
                CGPA: 9.22
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <div className="flex items-center gap-3">
              <Award className="w-6 h-6 text-pink-400" />
              <h2 className="text-3xl font-bold">Achievements</h2>
            </div>
            <div className="space-y-4">
              <div className="glass p-6 rounded-2xl">
                <h4 className="font-bold mb-2">SIH 2025 Finalist</h4>
                <p className="text-slate-400 text-sm">Achieved Level 2 selection in Smart India Hackathon among 200+ teams.</p>
              </div>
              <div className="glass p-6 rounded-2xl">
                <h4 className="font-bold mb-2">Poster Making - 1st Prize</h4>
                <p className="text-slate-400 text-sm">Secured first place for creativity and innovation in college competition.</p>
              </div>
            </div>
          </motion.div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-slate-800 pt-20 pb-10 px-6">
        <div className="max-w-6xl mx-auto text-center space-y-6">
          <h2 className="text-3xl font-bold gradient-text">Balaga Sai Sanjana Naidu</h2>
          <div className="flex justify-center gap-8 text-slate-400">
            <a href="mailto:balagasanjana11@gmail.com" className="hover:text-blue-400 transition-colors">Email</a>
            <a href="https://linkedin.com" className="hover:text-blue-400 transition-colors">LinkedIn</a>
            <a href="https://github.com" className="hover:text-blue-400 transition-colors">GitHub</a>
          </div>
          <p className="text-slate-600 text-sm mt-10">
            &copy; 2026 Crafted with precision and passion.
          </p>
        </div>
      </footer>
    </div>
  );
}
