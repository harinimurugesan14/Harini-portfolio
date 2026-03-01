import { Database, Code2, Layout, GitBranch, Smartphone, Globe } from 'lucide-react';

export default function Skills() {
  const skillCategories = [
    {
      icon: Code2,
      title: 'Frontend Development',
      skills: ['React', 'TypeScript', 'JavaScript', 'HTML/CSS', 'Tailwind CSS', 'Vue.js'],
      color: 'emerald',
    },
    {
      icon: Database,
      title: 'Backend & Database',
      skills: ['Node.js', 'Express', 'PostgreSQL', 'MongoDB', 'Supabase', 'REST APIs'],
      color: 'blue',
    },
    {
      icon: Layout,
      title: 'UI/UX Design',
      skills: ['Figma', 'Responsive Design', 'Wireframing', 'Prototyping', 'User Research'],
      color: 'orange',
    },
    {
      icon: GitBranch,
      title: 'Development Tools',
      skills: ['Git', 'GitHub', 'VS Code', 'Docker', 'Webpack', 'Vite'],
      color: 'cyan',
    },
    {
      icon: Smartphone,
      title: 'Mobile Development',
      skills: ['React Native', 'Progressive Web Apps', 'Mobile-First Design'],
      color: 'rose',
    },
    {
      icon: Globe,
      title: 'Other Skills',
      skills: ['Problem Solving', 'Team Collaboration', 'Agile Methodology', 'Technical Writing'],
      color: 'slate',
    },
  ];

  const getColorClasses = (color: string) => {
    const colors: { [key: string]: { bg: string; text: string; border: string } } = {
      emerald: { bg: 'bg-emerald-50', text: 'text-emerald-600', border: 'border-emerald-200' },
      blue: { bg: 'bg-blue-50', text: 'text-blue-600', border: 'border-blue-200' },
      orange: { bg: 'bg-orange-50', text: 'text-orange-600', border: 'border-orange-200' },
      cyan: { bg: 'bg-cyan-50', text: 'text-cyan-600', border: 'border-cyan-200' },
      rose: { bg: 'bg-rose-50', text: 'text-rose-600', border: 'border-rose-200' },
      slate: { bg: 'bg-slate-50', text: 'text-slate-600', border: 'border-slate-200' },
    };
    return colors[color];
  };

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-br from-slate-50 to-slate-100">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
            Skills & Expertise
          </h2>
          <div className="w-20 h-1 bg-emerald-600 mx-auto mb-4"></div>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            A comprehensive toolkit for building modern, scalable applications
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {skillCategories.map((category, index) => {
            const Icon = category.icon;
            const colors = getColorClasses(category.color);
            return (
              <div
                key={index}
                className="bg-white rounded-2xl p-6 border border-slate-200 hover:shadow-xl transition-all transform hover:-translate-y-1"
              >
                <div className={`w-14 h-14 ${colors.bg} rounded-xl flex items-center justify-center mb-4`}>
                  <Icon size={28} className={colors.text} />
                </div>
                <h3 className="text-xl font-semibold text-slate-900 mb-4">
                  {category.title}
                </h3>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className={`px-3 py-1.5 ${colors.bg} ${colors.text} text-sm font-medium rounded-full border ${colors.border}`}
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
