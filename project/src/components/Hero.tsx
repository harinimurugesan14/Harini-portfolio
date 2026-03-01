import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';

export default function Hero() {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="home" className="min-h-screen flex items-center justify-center pt-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto w-full">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12">
          <div className="flex-1 text-center lg:text-left space-y-6">
            <div className="space-y-2">
              <p className="text-emerald-600 font-medium text-lg">Hello, I'm</p>
              <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold text-slate-900">
                Harini M
              </h1>
              <p className="text-xl sm:text-2xl text-slate-600 font-light">
                Developer & Creative Problem Solver
              </p>
            </div>

            <p className="text-lg text-slate-600 max-w-2xl">
              Passionate about creating beautiful, functional, and user-friendly digital experiences.
              I transform ideas into elegant solutions through code.
            </p>

            <div className="flex items-center gap-4 justify-center lg:justify-start">
              <button
                onClick={() => scrollToSection('contact')}
                className="px-8 py-3 bg-emerald-600 text-white rounded-full font-medium hover:bg-emerald-700 transition-all transform hover:scale-105 shadow-lg hover:shadow-xl"
              >
                Get In Touch
              </button>
              <button
                onClick={() => scrollToSection('projects')}
                className="px-8 py-3 border-2 border-slate-300 text-slate-700 rounded-full font-medium hover:border-emerald-600 hover:text-emerald-600 transition-all"
              >
                View Work
              </button>
            </div>

            <div className="flex items-center gap-4 justify-center lg:justify-start pt-4">
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-slate-100 text-slate-600 hover:bg-emerald-600 hover:text-white transition-all transform hover:scale-110"
              >
                <Github size={20} />
              </a>
              <a
                href="https://linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                className="p-3 rounded-full bg-slate-100 text-slate-600 hover:bg-emerald-600 hover:text-white transition-all transform hover:scale-110"
              >
                <Linkedin size={20} />
              </a>
              <a
                href="mailto:[email protected]"
                className="p-3 rounded-full bg-slate-100 text-slate-600 hover:bg-emerald-600 hover:text-white transition-all transform hover:scale-110"
              >
                <Mail size={20} />
              </a>
            </div>
          </div>

          <div className="flex-1 flex justify-center lg:justify-end">
            <div className="relative">
              <div className="absolute inset-0 bg-emerald-400 rounded-full blur-3xl opacity-20 animate-pulse"></div>
              <div className="relative w-64 h-64 sm:w-80 sm:h-80 lg:w-96 lg:h-96 rounded-full overflow-hidden border-8 border-white shadow-2xl">
                <img
                  src="/dp.png"
                  alt="Harini M"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>

        <div className="flex justify-center mt-16 lg:mt-24 animate-bounce">
          <button
            onClick={() => scrollToSection('about')}
            className="p-3 rounded-full bg-white shadow-lg hover:shadow-xl transition-all"
          >
            <ArrowDown size={24} className="text-emerald-600" />
          </button>
        </div>
      </div>
    </section>
  );
}
