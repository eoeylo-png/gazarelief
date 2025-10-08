import React from 'react';
import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Heart, Users, HomeIcon, Droplets, Shield, ArrowRight } from 'lucide-react';
import heroImage from '@/assets/hero-solidarity.jpg';
import impactImage from '@/assets/impact-aid.jpg';
import waterImage from '@/assets/water-relief.jpg';

const Home = () => {
  const impactStats = [
    { icon: Users, value: '50,000+', label: 'Families Helped' },
    { icon: HomeIcon, value: '200+', label: 'Emergency Shelters' },
    { icon: Droplets, value: '1M+', label: 'Liters of Clean Water' },
    { icon: Shield, value: '15,000+', label: 'Medical Treatments' },
  ];

  const impactStories = [
    {
      image: impactImage,
      title: 'Emergency Food Parcels',
      description: 'Thanks to your donations, we provided food parcels to 500 families last month, ensuring no child went to sleep hungry.',
    },
    {
      image: waterImage,  
      title: 'Clean Water Initiative',
      description: 'Our water purification systems now serve 12 communities, providing safe drinking water to over 8,000 people daily.',
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section 
        className="relative min-h-screen flex items-center justify-center bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      >
        <div className="absolute inset-0 bg-solidarity/70"></div>
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-peace">
          <h1 className="text-4xl md:text-6xl font-bold mb-6 leading-tight">
            Together, We Can 
            <span className="block text-primary-glow">Save Lives in Gaza</span>
          </h1>
          <p className="text-xl md:text-2xl mb-8 text-peace/90 max-w-3xl mx-auto">
            Every second counts. Your donation provides emergency relief — food, medicine, 
            clean water, and shelter — to families facing an unprecedented humanitarian crisis.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild variant="urgent" size="lg" className="text-lg px-8 py-4">
              <Link to="/donate">Donate Now - Save Lives</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="text-lg px-8 py-4 bg-peace/10 border-peace text-peace hover:bg-peace hover:text-solidarity">
              <Link to="/impact">See Our Impact</Link>
            </Button>
          </div>
          <p className="mt-6 text-peace/80 font-medium">
            ✓ 100% of your donation goes directly to relief efforts
          </p>
        </div>
      </section>

      {/* Crisis Explanation */}
      <section className="py-16 bg-accent/30">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
            The Crisis is <span className="text-compassion">Urgent</span>
          </h2>
          <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
            Families in Gaza face an unprecedented humanitarian emergency. Limited access to food, 
            clean water, medical care, and safe shelter puts millions of lives at risk. Every donation, 
            no matter the size, creates immediate impact and saves lives.
          </p>
          <div className="bg-compassion/10 border-l-4 border-compassion p-6 rounded-r-lg">
            <p className="text-foreground font-semibold text-lg">
              "We cannot save everyone, but together we can save someone. And someone's life matters." 
              <span className="block text-muted-foreground font-normal mt-2">- Hope for Gaza Team</span>
            </p>
          </div>
        </div>
      </section>

      {/* Impact Stats */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">
            Your Donations at Work
          </h2>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {impactStats.map((stat, index) => (
              <Card key={index} className="text-center p-6 hover:shadow-[var(--shadow-gentle)] transition-all duration-300">
                <CardContent className="p-0">
                  <stat.icon className="h-8 w-8 text-primary mx-auto mb-4" />
                  <div className="text-2xl md:text-3xl font-bold text-foreground mb-2">{stat.value}</div>
                  <div className="text-muted-foreground font-medium">{stat.label}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Impact Stories */}
      <section className="py-16 bg-accent/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">
            Stories of <span className="text-primary">Hope</span>
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            {impactStories.map((story, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-[var(--shadow-compassionate)] transition-all duration-300">
                <div className="h-64 bg-cover bg-center" style={{ backgroundImage: `url(${story.image})` }}></div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-3 text-foreground">{story.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{story.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
          <div className="text-center mt-12">
            <Button asChild variant="hero" size="lg">
              <Link to="/impact">
                View More Impact Stories
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 bg-gradient-to-r from-primary to-primary-glow text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Heart className="h-12 w-12 mx-auto mb-6 text-compassion" />
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Every Moment Matters
          </h2>
          <p className="text-xl mb-8 opacity-90">
            While you're reading this, families are waiting for help. Your donation creates immediate impact. 
            Join thousands of compassionate people who are making a difference right now.
          </p>
          <Button asChild variant="urgent" size="lg" className="text-lg px-8 py-4">
            <Link to="/donate">Make Your Impact Today</Link>
          </Button>
        </div>
      </section>
    </div>
  );
};

export default Home;