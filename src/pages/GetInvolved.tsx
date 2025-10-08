import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { 
  Users, 
  Share2, 
  Building2, 
  Calendar,
  Heart,
  Megaphone,
  HandHeart,
  Briefcase,
  Facebook,
  Instagram,
  Twitter,
  ArrowRight,
  Mail,
  Phone
} from 'lucide-react';
import { Link } from 'react-router-dom';

const GetInvolved = () => {
  const volunteerOpportunities = [
    {
      icon: HandHeart,
      title: 'Local Volunteer',
      description: 'Help organize fundraising events, awareness campaigns, and community outreach in your area.',
      time: '5-10 hours/month',
      requirements: 'No special skills required, just compassion and commitment'
    },
    {
      icon: Megaphone,
      title: 'Social Media Ambassador',
      description: 'Spread awareness about our mission through social media platforms and help grow our community.',
      time: '3-5 hours/week',
      requirements: 'Social media experience, content creation skills'
    },
    {
      icon: Users,
      title: 'Community Coordinator',
      description: 'Build relationships with local organizations, schools, and religious communities to expand our reach.',
      time: '8-12 hours/month',
      requirements: 'Communication skills, local community connections'
    },
    {
      icon: Calendar,
      title: 'Event Organizer',
      description: 'Plan and execute fundraising events, awareness campaigns, and community gatherings.',
      time: '10-15 hours/month',
      requirements: 'Event planning experience, organizational skills'
    }
  ];

  const corporateOpportunities = [
    {
      title: 'Workplace Giving Programs',
      description: 'Partner with us to create employee donation matching programs and awareness campaigns.',
      benefits: ['Tax deductions', 'Employee engagement', 'CSR impact reporting']
    },
    {
      title: 'Corporate Sponsorship',
      description: 'Sponsor specific relief programs and receive detailed impact reports and recognition.',
      benefits: ['Brand recognition', 'Impact certificates', 'Quarterly updates']
    },
    {
      title: 'Team Building with Purpose',
      description: 'Organize team volunteering activities and fundraising challenges for your employees.',
      benefits: ['Team building', 'Meaningful engagement', 'Positive PR']
    }
  ];

  const socialActions = [
    {
      platform: 'Facebook',
      icon: Facebook,
      action: 'Share our posts and create fundraising campaigns',
      impact: 'Reach your network with our mission'
    },
    {
      platform: 'Instagram',
      icon: Instagram,
      action: 'Share stories and photos with #HopeForGaza',
      impact: 'Visual storytelling that inspires action'
    },
    {
      platform: 'Twitter',
      icon: Twitter,
      action: 'Retweet updates and join conversations',
      impact: 'Amplify awareness in real-time'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-accent/30 to-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Users className="h-12 w-12 text-primary mx-auto mb-6" />
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Get <span className="text-primary">Involved</span>
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
            Join our community of compassionate individuals and organizations working together 
            to bring hope and relief to families in Gaza. Every action makes a difference.
          </p>
        </div>
      </section>

      {/* Volunteer Opportunities */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-4 text-foreground">
            Volunteer Opportunities
          </h2>
          <p className="text-center text-muted-foreground mb-12 max-w-2xl mx-auto">
            Use your skills, time, and passion to help us reach more families in need. 
            All volunteers receive training and ongoing support.
          </p>
          
          <div className="grid md:grid-cols-2 gap-8">
            {volunteerOpportunities.map((opportunity, index) => (
              <Card key={index} className="hover:shadow-[var(--shadow-compassionate)] transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center gap-3">
                    <div className="bg-primary/10 p-2 rounded-lg">
                      <opportunity.icon className="h-6 w-6 text-primary" />
                    </div>
                    <CardTitle className="text-xl">{opportunity.title}</CardTitle>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground leading-relaxed">{opportunity.description}</p>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2">
                      <span className="text-sm font-medium">Time Commitment:</span>
                      <span className="text-sm text-primary">{opportunity.time}</span>
                    </div>
                    <div className="flex items-start gap-2">
                      <span className="text-sm font-medium">Requirements:</span>
                      <span className="text-sm text-muted-foreground">{opportunity.requirements}</span>
                    </div>
                  </div>
                  <Button variant="hero" className="w-full">
                    Apply to Volunteer
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Card className="max-w-2xl mx-auto bg-primary/5 border-primary/20">
              <CardContent className="p-8">
                <Heart className="h-10 w-10 text-compassion mx-auto mb-4" />
                <h3 className="text-xl font-semibold mb-4 text-foreground">
                  Don't see the right fit?
                </h3>
                <p className="text-muted-foreground mb-6">
                  We welcome volunteers with all kinds of skills and availability. 
                  Contact us to discuss how you can contribute.
                </p>
                <Button variant="outline">Contact Volunteer Coordinator</Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Social Media Sharing */}
      <section className="py-16 bg-accent/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">
            Spread the Word
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {socialActions.map((action, index) => (
              <Card key={index} className="text-center hover:shadow-[var(--shadow-gentle)] transition-all duration-300">
                <CardContent className="p-6">
                  <action.icon className="h-12 w-12 text-primary mx-auto mb-4" />
                  <h3 className="text-lg font-semibold mb-3 text-foreground">{action.platform}</h3>
                  <p className="text-muted-foreground mb-4 text-sm">{action.action}</p>
                  <p className="text-primary font-medium text-sm">{action.impact}</p>
                  <Button variant="outline" size="sm" className="mt-4">
                    <Share2 className="h-4 w-4 mr-2" />
                    Share Now
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="mt-12 text-center">
            <Card className="max-w-xl mx-auto">
              <CardContent className="p-6">
                <h3 className="text-lg font-semibold mb-4 text-foreground">Quick Share Tools</h3>
                <div className="space-y-3">
                  <Button variant="outline" className="w-full justify-start">
                    <Facebook className="h-4 w-4 mr-2" />
                    Share on Facebook
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Instagram className="h-4 w-4 mr-2" />
                    Post on Instagram
                  </Button>
                  <Button variant="outline" className="w-full justify-start">
                    <Twitter className="h-4 w-4 mr-2" />
                    Tweet about us
                  </Button>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Corporate Partnerships */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <Building2 className="h-12 w-12 text-primary mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
              Corporate Partnerships
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Partner with Hope for Gaza to make a meaningful impact while engaging your employees 
              and demonstrating corporate social responsibility.
            </p>
          </div>

          <div className="grid lg:grid-cols-3 gap-8">
            {corporateOpportunities.map((opportunity, index) => (
              <Card key={index} className="hover:shadow-[var(--shadow-compassionate)] transition-all duration-300">
                <CardHeader>
                  <CardTitle className="text-lg">{opportunity.title}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-muted-foreground text-sm leading-relaxed">{opportunity.description}</p>
                  <div>
                    <h4 className="font-medium mb-2 text-foreground">Benefits:</h4>
                    <ul className="space-y-1">
                      {opportunity.benefits.map((benefit, idx) => (
                        <li key={idx} className="text-sm text-muted-foreground flex items-center gap-2">
                          <div className="h-1.5 w-1.5 bg-primary rounded-full"></div>
                          {benefit}
                        </li>
                      ))}
                    </ul>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <Button variant="hero" size="lg">
              <Briefcase className="h-5 w-5 mr-2" />
              Explore Corporate Partnership
            </Button>
          </div>
        </div>
      </section>

      {/* Contact for Involvement */}
      <section className="py-16 bg-primary/5">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">
            Ready to Make a Difference?
          </h2>
          
          <div className="grid lg:grid-cols-2 gap-12">
            <Card>
              <CardHeader>
                <CardTitle>Contact Our Team</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium">General Inquiries</p>
                    <p className="text-sm text-muted-foreground">volunteer@hopeforgazaorg</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium">Volunteer Coordinator</p>
                    <p className="text-sm text-muted-foreground">+1 (555) 123-4567</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Building2 className="h-5 w-5 text-primary" />
                  <div>
                    <p className="font-medium">Corporate Partnerships</p>
                    <p className="text-sm text-muted-foreground">partnerships@hopeforgazaorg</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Get Started Today</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="name">Full Name</Label>
                  <Input id="name" placeholder="Your name" />
                </div>
                <div>
                  <Label htmlFor="email">Email Address</Label>
                  <Input id="email" type="email" placeholder="your@email.com" />
                </div>
                <div>
                  <Label htmlFor="interest">I'm interested in</Label>
                  <Input id="interest" placeholder="e.g., volunteering, corporate partnership" />
                </div>
                <div>
                  <Label htmlFor="message">Message</Label>
                  <Textarea id="message" placeholder="Tell us how you'd like to get involved..." />
                </div>
                <Button variant="urgent" className="w-full">
                  Send Message
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="py-16 bg-gradient-to-r from-primary to-primary-glow text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Every Action Creates Hope
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Whether you volunteer, share our mission, or donate, you're part of a movement 
            that's bringing relief and hope to families in crisis.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild variant="urgent" size="lg">
              <Link to="/donate">Start with a Donation</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="bg-peace/10 border-peace text-peace hover:bg-peace hover:text-primary">
              <Link to="/contact">
                Contact Us
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default GetInvolved;