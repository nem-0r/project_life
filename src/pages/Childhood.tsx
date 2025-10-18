import { Baby, Heart, Star } from 'lucide-react';
import Layout from '@/components/Layout';
import AnimatedSection from '@/components/AnimatedSection';
import PhotoCard from '@/components/PhotoCard';
import ExperienceCard from '@/components/ExperienceCard';

export default function Childhood() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="py-20 px-6 bg-gradient-to-br from-pink-50 via-white to-rose-50">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection animation="fade-up">
            <div className="text-center mb-16">
              <div className="flex items-center justify-center gap-2 mb-6">
                <Baby className="w-8 h-8 text-pink-500" />
                <span className="text-sm font-medium tracking-wider uppercase text-muted-foreground">
                  Early Years
                </span>
              </div>
              <h1 className="text-hero mb-8 bg-gradient-to-r from-pink-600 via-rose-600 to-pink-800 bg-clip-text text-transparent">
                Childhood
                <span className="block text-4xl md:text-5xl lg:text-6xl font-sans font-light mt-4 text-gray-600">
                  Wonder & Discovery
                </span>
              </h1>
              <p className="text-xl text-muted-foreground max-w-3xl mx-auto leading-relaxed">
                The magical years of endless curiosity, first discoveries, and building the foundation of who I would become.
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
              Precious Memories
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
            <PhotoCard
              src="/assets/childhood1.jpeg"
              alt="Childhood photo 1"
              caption="Photo with my best friend Azamat"
            />
            <PhotoCard
              src="/assets/childhood2.jpeg"
              alt="Childhood photo 2"
              caption="I'm on a snow slide before the descent"
            />
            <PhotoCard
              src="/assets/childhood3.jpeg"
              alt="Childhood photo 3"
              caption="It's my birthday and my friend Rakhat"
            />
          </div>
        </div>
      </section>

      {/* Experience Cards */}
      <section className="py-20 px-6 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection animation="fade-up">
            <h2 className="text-section-title text-center mb-16">
              Early Learning & Growth
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <ExperienceCard
              title="Favorite Subjects"
              subjects={['Drawing & Art', 'Physical education', 'Music & Songs', 'Language']}
              icon={<Heart className="w-6 h-6" />}
              delay={0}
            />

            <ExperienceCard
              title="Early Achievements"
              grades="Always curious and eager to learn. Showed early interest in creative activities and storytelling."
              icon={<Star className="w-6 h-6" />}
              delay={200}
            />

            <ExperienceCard
              title="Activities & Interests"
              activities={[
                'Building with blocks and toys',
                'Playing dress-up and imagination games',
                'Play games from 3 years old',
                'Learning to ride a bicycle',
                'Playing with pets',
                'Playing with friens with toy cars'
              ]}
              icon={<Baby className="w-6 h-6" />}
              delay={400}
            />
          </div>
        </div>
      </section>

      {/* Memory Timeline */}
      <section className="py-20 px-6">
        <div className="max-w-4xl mx-auto">
          <AnimatedSection animation="fade-up">
            <h2 className="text-section-title text-center mb-16">
              Special Moments
            </h2>
          </AnimatedSection>

          <div className="space-y-12">
            {[
              {
                age: 'Age 3-4',
                title: 'First Words & Steps',
                description: 'Learning to communicate and explore the world on my own two feet.',
                color: 'pink',
              },
              {
                age: 'Age 4-5',
                title: 'Kindergarten Adventures',
                description: 'Making first friends and discovering the joy of learning through play.',
                color: 'rose',
              },
              {
                age: 'Age 5-6',
                title: 'Creative Discoveries',
                description: 'Developing artistic skills and imagination through drawing and crafts.',
                color: 'pink',
              },
            ].map((moment, index) => (
              <AnimatedSection key={index} animation="fade-left" delay={index * 200}>
                <div className="flex items-start gap-6">
                  <div className={`w-4 h-4 bg-${moment.color}-500 rounded-full mt-2 flex-shrink-0`} />
                  <div className="flex-1">
                    <div className="flex items-center gap-4 mb-2">
                      <span className={`text-sm font-medium px-3 py-1 bg-${moment.color}-100 text-${moment.color}-700 rounded-full`}>
                        {moment.age}
                      </span>
                      <h3 className="text-xl font-serif font-semibold">{moment.title}</h3>
                    </div>
                    <p className="text-muted-foreground leading-relaxed">{moment.description}</p>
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