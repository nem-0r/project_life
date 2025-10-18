import { BookOpen, Trophy, Users } from 'lucide-react';
import Layout from '@/components/Layout';
import AnimatedSection from '@/components/AnimatedSection';
import PhotoCard from '@/components/PhotoCard';
import ExperienceCard from '@/components/ExperienceCard';

export default function School() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-blue-50 via-white to-cyan-50">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection animation="fade-up">
            <div className="text-center mb-16">
              <div className="flex items-center justify-center gap-2 mb-6">
                <BookOpen className="w-8 h-8 text-blue-500" />
                <span className="text-sm font-medium tracking-wider uppercase text-muted-foreground">
                  Academic Journey
                </span>
              </div>
              <h1 className="text-hero mb-8 bg-gradient-to-r from-blue-600 via-cyan-600 to-blue-800 bg-clip-text text-transparent">
                School Time
                <span className="block text-4xl md:text-5xl lg:text-6xl font-sans font-light mt-4 text-gray-600">
                  Learning & Growing
                </span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                The formative years of structured learning, building friendships, and discovering academic passions that would shape my future.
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
              School Memories
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            <PhotoCard
              src="/assets/school1.jpeg"
              alt="School photo 1"
              caption="We are at the EXPO-2017 with a classmates"
            />
            <PhotoCard
              src="/assets/school2.jpeg"
              alt="School photo 2"
              caption="My medal second place in first time boxing tourament"
            />
            <PhotoCard
              src="/assets/school3.jpeg"
              alt="School photo 3"
              caption="Me and mom at the school graduation"
            />
          </div>
        </div>
      </section>

      {/* Experience Cards */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection animation="fade-up">
            <h2 className="text-section-title text-center mb-16">
              Academic Excellence
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ExperienceCard
              title="Favorite Subjects"
              subjects={['Mathematics', 'Biology', 'Labor', 'History', 'Art & Design']}
              icon={<BookOpen className="w-6 h-6" />}
              delay={0}
            />

            <ExperienceCard
              title="Academic Performance"
              grades="Consistently achieved A grades across all subjects up to the fourth grade. The Grand Prix in the school waltz.First and second places in Olympiads in various lessons."
              icon={<Trophy className="w-6 h-6" />}
              delay={200}
            />

            <ExperienceCard
              title="School Activities"
              activities={[
                'Robotics lessons',
                'Dancing performances',
                'Monitor schhol student',
                'Volunteer for school events'
              ]}
              icon={<Users className="w-6 h-6" />}
              delay={400}
            />
          </div>
        </div>
      </section>

      {/* Achievement Timeline */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection animation="fade-up">
            <h2 className="text-section-title text-center mb-16">
              Key Achievements
            </h2>
          </AnimatedSection>

          <div className="space-y-12">
            {[
              {
                year: 'Grade 6-8',
                title: 'Foundation Building',
                description: 'Developed strong fundamentals in core subjects and discovered passion for mathematics and literature.',
                color: 'blue',
              },
              {
                year: 'Grade 9-10',
                title: 'Future & Excellence',
                description: 'I started thinking about my future profession as a neuro surgeon and studied biology because of this.',
                color: 'cyan',
              },
              {
                year: 'Grade 10-11',
                title: 'Preparation & Growth',
                description: 'I took courses in computer science, mathematics and history.He began actively studying excel, python and bits and mathematics.',
                color: 'blue',
              },
            ].map((achievement, index) => (
              <AnimatedSection key={index} animation="fade-right" delay={index * 200}>
                <div className="flex items-start gap-6">
                  <div className={`w-4 h-4 bg-${achievement.color}-500 rounded-full mt-2 flex-shrink-0`} />
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-2">
                      <span className={`text-sm font-medium px-3 py-1 bg-${achievement.color}-100 text-${achievement.color}-700 rounded-full`}>
                        {achievement.year}
                      </span>
                      <h3 className="text-xl font-serif font-semibold">{achievement.title}</h3>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">{achievement.description}</p>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Skills Developed */}
      <section className="py-20 px-6 bg-gradient-to-br from-blue-50 to-cyan-50">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection animation="fade-up">
            <h2 className="text-section-title text-center mb-16">
              Skills Developed
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              'Critical Thinking',
              'Public Speaking',
              'Team Collaboration',
              'Time Management',
              'Problem Solving',
              'Creative Writing',
              'Research Skills',
              'Leadership'
            ].map((skill, index) => (
              <AnimatedSection key={skill} animation="scale-in" delay={index * 100}>
                <div className="p-6 bg-white rounded-xl shadow-sm hover-lift text-center">
                  <h3 className="font-semibold text-lg">{skill}</h3>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}