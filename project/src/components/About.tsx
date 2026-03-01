import { Code, Lightbulb, Rocket, Users } from 'lucide-react';

export default function About() {
  const highlights = [
    {
      icon: Code,
      title: 'Clean Code',
      description: 'Writing maintainable, scalable, and efficient code is my priority.',
    },
    {
      icon: Lightbulb,
      title: 'Creative Solutions',
      description: 'Innovative approaches to complex problems with attention to detail.',
    },
    {
      icon: Rocket,
      title: 'Fast Learner',
      description: 'Quick to adapt to new technologies and development methodologies.',
    },
    {
      icon: Users,
      title: 'Team Player',
      description: 'Collaborative mindset with excellent communication skills.',
    },
  ];

  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl sm:text-5xl font-bold text-slate-900 mb-4">
            About Me
          </h2>
          <div className="w-20 h-1 bg-emerald-600 mx-auto"></div>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-6">
            <p className="text-lg text-slate-600 leading-relaxed">
              I'm a dedicated developer with a passion for creating impactful digital solutions.
              My journey in technology has been driven by curiosity and a desire to build
              products that make a difference.
            </p>
            <p className="text-lg text-slate-600 leading-relaxed">
              With a strong foundation in modern web technologies and a keen eye for design,
              I bridge the gap between functionality and aesthetics. I believe in continuous
              learning and staying updated with the latest industry trends.
            </p>
            <p className="text-lg text-slate-600 leading-relaxed">
              When I'm not coding, you'll find me exploring new technologies, contributing to
              open-source projects, or sharing knowledge with the developer community.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 gap-6">
            {highlights.map((item, index) => {
              const Icon = item.icon;
              return (
                <div
                  key={index}
                  className="p-6 bg-gradient-to-br from-slate-50 to-slate-100 rounded-2xl border border-slate-200 hover:shadow-lg transition-all transform hover:-translate-y-1"
                >
                  <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mb-4">
                    <Icon size={24} className="text-emerald-600" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 mb-2">
                    {item.title}
                  </h3>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
