import { GraduationCap, Award, Briefcase } from 'lucide-react';
import Layout from '@/components/Layout';
import AnimatedSection from '@/components/AnimatedSection';
import PhotoCard from '@/components/PhotoCard';
import ExperienceCard from '@/components/ExperienceCard';

export default function University() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-purple-50 via-white to-indigo-50">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection animation="fade-up">
            <div className="text-center mb-16">
              <div className="flex items-center justify-center gap-2 mb-6">
                <GraduationCap className="w-8 h-8 text-purple-500" />
                <span className="text-sm font-medium tracking-wider uppercase text-muted-foreground">
                  Higher Education
                </span>
              </div>
              <h1 className="text-hero mb-8 bg-gradient-to-r from-purple-600 via-indigo-600 to-purple-800 bg-clip-text text-transparent">
                University
                <span className="block text-4xl md:text-5xl lg:text-6xl font-sans font-light mt-4 text-gray-600">
                  Excellence & Innovation
                </span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                The transformative years of higher education, where academic rigor met personal growth, and future aspirations took shape.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Photo Section */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection animation="fade-up">
            <h2 className="text-section-title text-center mb-16">
              University Life
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            <PhotoCard
              src="/assets/university1.jpeg"
              alt="University photo 1"
              caption="First time on mountains"
            />
            <PhotoCard
              src="/assets/university2.jpeg"
              alt="University photo 2"
              caption="First time in SDU university for admission"
            />
            <PhotoCard
              src="/assets/university3.jpeg"
              alt="University photo 3"
              caption="Another photo on the same day"
            />
          </div>
        </div>
      </section>

      {/* Experience Cards */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection animation="fade-up">
            <h2 className="text-section-title text-center mb-16">
              Academic & Professional Growth
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ExperienceCard
              title="Major & Specializations"
              subjects={['Database Management Systems 1', 'Introduction to Business for IT', 'Probability and Mathematical Statictics', 'Web front', 'Turkish language']}
              icon={<GraduationCap className="w-6 h-6" />}
              delay={0}
            />

            <ExperienceCard
              title="Academic Excellence"
              grades="Graduated Magna Cum Laude with a GPA of 3.8/4.0. Dean's List for 6 consecutive semesters. Recipient of Academic Excellence Award."
              icon={<Award className="w-6 h-6" />}
              delay={200}
            />

            <ExperienceCard
              title="University Activities"
              activities={[
                'Coding',
                'Research & Analyze',
                'Training in programming courses',
                'Doing project with team members',
                'Participated in art club'
              ]}
              icon={<Briefcase className="w-6 h-6" />}
              delay={400}
            />
          </div>
        </div>
      </section>

      {/* Academic Journey */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection animation="fade-up">
            <h2 className="text-section-title text-center mb-16">
              University Milestones
            </h2>
          </AnimatedSection>

          <div className="space-y-12">
            {[
              {
                year: 'Freshman Year',
                title: 'Foundation & Adaptation',
                description: 'Adjusted to university life, built strong foundations in computer science fundamentals, and joined student organizations.',
                color: 'purple',
              },
              {
                year: 'Sophomore Year',
                title: 'Specialization & Growth',
                description: 'The main lessons in my specialty, Information Systems, began to take place.',
                color: 'indigo',
              },
              {
                year: 'Junior Year',
                title: 'Research & Internships',
                description: 'I am actively studying frontend at the beginning of the course',
                color: 'purple',
              },
              {
                year: 'Senior Year',
                title: 'Capstone & Career',
                description: '',
                color: 'indigo',
              },
            ].map((milestone, index) => (
              <AnimatedSection key={index} animation="fade-left" delay={index * 200}>
                <div className="flex items-start gap-6">
                  <div className={`w-4 h-4 bg-${milestone.color}-500 rounded-full mt-2 flex-shrink-0`} />
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-2">
                      <span className={`text-sm font-medium px-3 py-1 bg-${milestone.color}-100 text-${milestone.color}-700 rounded-full`}>
                        {milestone.year}
                      </span>
                      <h3 className="text-xl font-serif font-semibold">{milestone.title}</h3>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">{milestone.description}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Projects & Research */}
      <section className="py-20 px-6 bg-gradient-to-br from-purple-50 to-indigo-50">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection animation="fade-up">
            <h2 className="text-section-title text-center mb-16">
              Notable Projects
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 gap-8">
            {[
              {
                title: 'Tic-Tac-Toe game on console with AI',
                description: 'Developed a console-based Tic-Tac-Toe game in Java featuring three difficulty levels with AI opponents using algorithmic strategies. Included a two-player mode for local play and implemented a score tracker with game history (wins/losses/draws). Applied design patterns such as MVC and Singleton to ensure clean and ethical code structure. This project reflects a strong focus on code quality, logic implementation, and user experience — even in a console environment.',
                tech: ['Java', 'OOP', 'Patterns', 'AI'],
              },
              {
                title: 'Ethical Hacking & Web Security Labs',
                description: 'Conducted hands-on labs focused on ethical hacking and penetration testing using Kali Linux. Simulated attacks on a target Linux server from a Kali machine to understand real-world cyber threats and protection mechanisms.',
                tech: ['Ethical Hacking', 'SSL/TLS Security Analysis', 'Hydra', 'Penetration Testing'],
              },
            ].map((project, index) => (
              <AnimatedSection key={index} animation="scale-in" delay={index * 200}>
                <div className="p-8 bg-white rounded-2xl shadow-sm hover-lift">
                  <h3 className="text-card-title mb-4">{project.title}</h3>
                  <p className="text-muted-foreground mb-6 leading-relaxed">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tech.map((tech) => (
                      <span
                        key={tech}
                        className="px-3 py-1 bg-purple-100 text-purple-700 rounded-full text-sm font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}