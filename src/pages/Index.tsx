import { ArrowRight, Sparkles } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Link } from 'react-router-dom';
import Layout from '@/components/Layout';
import AnimatedSection from '@/components/AnimatedSection';

export default function Index() {
  return (
    <Layout>
      {/* Hero Section */}
      <section className="min-h-screen flex items-center justify-center relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-gray-50 via-white to-blue-50" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(120,119,198,0.1),transparent_50%)]" />
        
        <div className="relative z-10 text-center px-6 max-w-6xl mx-auto">
          <AnimatedSection animation="fade-up">
            <div className="flex items-center justify-center gap-2 mb-6">
              <Sparkles className="w-6 h-6 text-primary" />
              <span className="text-sm font-medium tracking-wider uppercase text-muted-foreground">
                Life Journey
              </span>
            </div>
          </AnimatedSection>

          <AnimatedSection animation="fade-up" delay={200}>
            <h1 className="text-hero mb-8 bg-gradient-to-r from-gray-900 via-gray-800 to-gray-900 bg-clip-text text-transparent">
              My Story
              <span className="block text-5xl md:text-6xl lg:text-7xl font-sans font-light tracking-wider text-primary/80 mt-4">
                Through Time
              </span>
            </h1>
          </AnimatedSection>

          <AnimatedSection animation="fade-up" delay={400}>
            <p className="text-xl md:text-2xl text-muted-foreground max-w-3xl mx-auto mb-12 leading-relaxed font-light">
              Explore the chapters of my life journey — from childhood wonder through academic growth to university achievements. Each phase shaped who I am today.
            </p>
          </AnimatedSection>

          <AnimatedSection animation="fade-up" delay={600}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
              <Link to="/childhood">
                <Button size="lg" className="group px-8 py-6 text-lg font-medium">
                  Begin the Journey
                  <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
                </Button>
              </Link>
            </div>
          </AnimatedSection>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-10 w-20 h-20 bg-primary/10 rounded-full blur-xl animate-pulse" />
        <div className="absolute bottom-20 right-10 w-32 h-32 bg-blue-500/10 rounded-full blur-xl animate-pulse delay-1000" />
        <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-purple-500/10 rounded-full blur-xl animate-pulse delay-500" />
      </section>

      {/* Navigation Cards */}
      <section className="py-20 px-6">
        <div className="max-w-7xl mx-auto">
          <AnimatedSection animation="fade-up">
            <h2 className="text-section-title text-center mb-16">
              Life Chapters
            </h2>
          </AnimatedSection>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: 'Childhood',
                description: 'The foundation years filled with curiosity, play, and early learning experiences.',
                path: '/childhood',
                gradient: 'from-pink-500/20 to-rose-500/20',
                delay: 0,
              },
              {
                title: 'School Time',
                description: 'Academic growth, friendships, and discovering passions through structured learning.',
                path: '/school',
                gradient: 'from-blue-500/20 to-cyan-500/20',
                delay: 200,
              },
              {
                title: 'University',
                description: 'Higher education, independence, and preparing for the professional world.',
                path: '/university',
                gradient: 'from-purple-500/20 to-indigo-500/20',
                delay: 400,
              },
            ].map((chapter) => (
              <AnimatedSection key={chapter.path} animation="fade-up" delay={chapter.delay}>
                <Link to={chapter.path} className="block group">
                  <div className={`p-8 rounded-2xl bg-gradient-to-br ${chapter.gradient} hover-lift border border-gray-200/50 h-full`}>
                    <h3 className="text-card-title mb-4 group-hover:text-primary transition-colors">
                      {chapter.title}
                    </h3>
                    <p className="text-muted-foreground leading-relaxed mb-6">
                      {chapter.description}
                    </p>
                    <div className="flex items-center text-primary font-medium group-hover:gap-3 transition-all">
                      Explore
                      <ArrowRight className="ml-2 w-4 h-4 transition-transform group-hover:translate-x-1" />
                    </div>
                  </div>
                </Link>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>
    </Layout>
  );
}