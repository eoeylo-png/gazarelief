import React from 'react';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Heart, Users, Target, Globe, Shield, Award, Mail, Linkedin } from 'lucide-react';
import { Link } from 'react-router-dom';

const About = () => {
  const values = [
    {
      icon: Heart,
      title: 'Compassion First',
      description: 'Every decision we make is guided by empathy and love for those we serve.'
    },
    {
      icon: Shield,
      title: 'Transparency',
      description: '100% of donations go directly to relief efforts. We provide detailed impact reports.'
    },
    {
      icon: Users,
      title: 'Community-Driven',
      description: 'We work hand-in-hand with local communities to understand and meet their needs.'
    },
    {
      icon: Target,
      title: 'Impact-Focused',
      description: 'We measure success by lives saved and families helped, not just funds raised.'
    }
  ];

  const team = [
    {
      name: 'Sarah Al-Rashid',
      role: 'Founder & Executive Director',
      bio: 'Former UN humanitarian coordinator with 15+ years of crisis response experience. Sarah founded Hope for Gaza after witnessing the urgent need for direct, transparent relief efforts.',
      icon: Users
    },
    {
      name: 'Dr. Ahmed Hassan',
      role: 'Medical Director',
      bio: 'Pediatric surgeon and emergency medicine specialist. Dr. Hassan coordinates our medical relief programs and ensures healthcare reaches the most vulnerable.',
      icon: Heart
    },
    {
      name: 'Maria Rodriguez',
      role: 'Operations Director',
      bio: 'Logistics expert specializing in humanitarian supply chains. Maria ensures every donation reaches families quickly and efficiently.',
      icon: Target
    },
    {
      name: 'Omar Qasemi',
      role: 'Community Liaison',
      bio: 'Born in Gaza, Omar serves as our bridge to local communities, ensuring our aid reaches those who need it most and respects cultural sensitivities.',
      icon: Globe
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-accent/30 to-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Heart className="h-12 w-12 text-compassion mx-auto mb-6" />
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            About <span className="text-primary">Hope for Gaza</span>
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed">
            We are a humanitarian organization dedicated to providing emergency relief and hope 
            to families affected by the ongoing crisis in Gaza.
          </p>
        </div>
      </section>

      {/* Mission Statement */}
      <section className="py-16 bg-primary/5">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
                Our Mission
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                Hope for Gaza exists to provide immediate, life-saving emergency relief to families 
                in Gaza who are facing an unprecedented humanitarian crisis. We focus on the four 
                most critical needs: food security, medical care, clean water, and emergency shelter.
              </p>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Every dollar donated goes directly to relief efforts—no administrative costs, 
                no overhead. We believe in radical transparency and community-driven aid that 
                respects the dignity and autonomy of those we serve.
              </p>
              <Button asChild variant="hero" size="lg">
                <Link to="/donate">Join Our Mission</Link>
              </Button>
            </div>
            <div className="bg-compassion/10 border-l-4 border-compassion p-8 rounded-r-lg">
              <blockquote className="text-xl font-medium text-foreground leading-relaxed">
                "We cannot stand by while families suffer. Hope for Gaza transforms compassion 
                into action, ensuring that help reaches those who need it most, when they need it most."
              </blockquote>
              <cite className="block mt-4 text-muted-foreground">- Sarah Al-Rashid, Founder</cite>
            </div>
          </div>
        </div>
      </section>

      {/* Why We Exist */}
      <section className="py-16 bg-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">
            Why Hope for Gaza Exists
          </h2>
          <div className="prose prose-lg max-w-none text-muted-foreground">
            <p className="text-lg leading-relaxed mb-6">
              The humanitarian crisis in Gaza represents one of the most urgent emergencies of our time. 
              With limited access to basic necessities, families face impossible choices between food, 
              medicine, and shelter. Children are especially vulnerable, with malnutrition and preventable 
              diseases threatening an entire generation.
            </p>
            <p className="text-lg leading-relaxed mb-6">
              Hope for Gaza was founded on the principle that every human life has value and dignity. 
              We recognized that while many organizations exist to provide aid, there was a critical 
              gap for transparent, direct relief that reaches families immediately.
            </p>
            <p className="text-lg leading-relaxed">
              We believe that hope is not just an emotion—it's an action. By providing immediate relief 
              and long-term support, we help preserve not just lives, but the hope that tomorrow can be better.
            </p>
          </div>
        </div>
      </section>

      {/* Our Values */}
      <section className="py-16 bg-accent/20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">
            Our Core Values
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <Card key={index} className="text-center hover:shadow-[var(--shadow-compassionate)] transition-all duration-300">
                <CardContent className="p-6">
                  <value.icon className="h-10 w-10 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-3 text-foreground">{value.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{value.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Team */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-foreground">
            Leadership Team
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Our team combines decades of humanitarian experience with deep personal commitment 
            to serving families in crisis.
          </p>
          
          <div className="grid md:grid-cols-2 gap-8">
            {team.map((member, index) => (
              <Card key={index} className="hover:shadow-[var(--shadow-gentle)] transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-start gap-4">
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <member.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <h3 className="text-xl font-semibold text-foreground mb-1">{member.name}</h3>
                      <p className="text-primary font-medium mb-3">{member.role}</p>
                      <p className="text-muted-foreground leading-relaxed text-sm">{member.bio}</p>
                      <div className="flex gap-2 mt-4">
                        <Mail className="h-4 w-4 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
                        <Linkedin className="h-4 w-4 text-muted-foreground hover:text-primary cursor-pointer transition-colors" />
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Recognition */}
      <section className="py-16 bg-primary/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Award className="h-12 w-12 text-primary mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl font-bold mb-6 text-foreground">
            Recognition & Trust
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-semibold text-lg mb-2 text-foreground">Charity Navigator</h3>
              <p className="text-muted-foreground">4-Star Rating for Transparency</p>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2 text-foreground">GuideStar</h3>
              <p className="text-muted-foreground">Platinum Seal of Transparency</p>
            </div>
            <div>
              <h3 className="font-semibold text-lg mb-2 text-foreground">Better Business Bureau</h3>
              <p className="text-muted-foreground">A+ Accredited Charity</p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-primary to-primary-glow text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Join Us in Saving Lives
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Every donation, every share, every act of support brings hope to families in crisis. 
            Together, we can make a difference.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild variant="urgent" size="lg">
              <Link to="/donate">Donate Now</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="bg-peace/10 border-peace text-peace hover:bg-peace hover:text-primary">
              <Link to="/get-involved">Get Involved</Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;