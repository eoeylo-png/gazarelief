import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { 
  Mail, 
  Phone, 
  MapPin, 
  Clock,
  Facebook,
  Instagram,
  Twitter,
  MessageCircle,
  Heart,
  Send,
  Shield,
  HelpCircle
} from 'lucide-react';

const Contact = () => {
  const contactMethods = [
    {
      icon: Mail,
      title: 'Email Us',
      primary: 'info@hopeforgazaorg',
      secondary: 'Response within 24 hours',
      description: 'For general inquiries, donation questions, and support'
    },
    {
      icon: Phone,
      title: 'Call Us',
      primary: '+1 (555) 123-4567',
      secondary: 'Mon-Fri, 9AM-6PM EST',
      description: 'For urgent matters and immediate assistance'
    },
    {
      icon: MapPin,
      title: 'Visit Us',
      primary: '123 Hope Street',
      secondary: 'New York, NY 10001',
      description: 'Our main office for in-person meetings (by appointment)'
    }
  ];

  const departmentContacts = [
    {
      department: 'Donations & Finance',
      email: 'donations@hopeforgazaorg',
      description: 'Questions about donations, receipts, and financial transparency'
    },
    {
      department: 'Volunteer Coordination',
      email: 'volunteer@hopeforgazaorg',
      description: 'Volunteer opportunities, applications, and scheduling'
    },
    {
      department: 'Corporate Partnerships',
      email: 'partnerships@hopeforgazaorg',
      description: 'Business partnerships, sponsorships, and corporate giving'
    },
    {
      department: 'Media & Press',
      email: 'media@hopeforgazaorg',
      description: 'Press inquiries, interviews, and media resources'
    }
  ];

  const socialPlatforms = [
    { name: 'Facebook', icon: Facebook, handle: '@HopeForGazaOrg', followers: '25K followers' },
    { name: 'Instagram', icon: Instagram, handle: '@hopeforgazaorg', followers: '18K followers' },
    { name: 'Twitter', icon: Twitter, handle: '@HopeForGaza', followers: '12K followers' },
  ];

  const faqs = [
    {
      question: 'How can I verify that my donation reached families in need?',
      answer: 'We provide detailed impact reports and updates on how every donation is used. You can also subscribe to our monthly newsletter for regular updates.'
    },
    {
      question: 'Is my donation tax-deductible?',
      answer: 'Yes, Hope for Gaza is a registered 501(c)(3) nonprofit organization. You will receive a tax-deductible receipt for your donation.'
    },
    {
      question: 'How quickly does emergency aid reach families?',
      answer: 'Our local partnerships enable us to deploy emergency aid within 48-72 hours of receiving donations, depending on the specific need and location.'
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-accent/30 to-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <MessageCircle className="h-12 w-12 text-primary mx-auto mb-6" />
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Contact <span className="text-primary">Hope for Gaza</span>
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
            We're here to answer your questions, provide updates on our work, and help you 
            make the biggest impact possible. Reach out to us anytime.
          </p>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">
            Get in Touch
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {contactMethods.map((method, index) => (
              <Card key={index} className="text-center hover:shadow-[var(--shadow-compassionate)] transition-all duration-300">
                <CardContent className="p-8">
                  <method.icon className="h-10 w-10 text-primary mx-auto mb-4" />
                  <h3 className="text-xl font-semibold mb-2 text-foreground">{method.title}</h3>
                  <p className="text-lg font-medium text-primary mb-1">{method.primary}</p>
                  <p className="text-sm text-muted-foreground mb-3">{method.secondary}</p>
                  <p className="text-sm text-muted-foreground">{method.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          {/* Contact Form & Info */}
          <div className="grid lg:grid-cols-2 gap-12">
            {/* Contact Form */}
            <Card>
              <CardHeader>
                <CardTitle className="text-2xl">Send Us a Message</CardTitle>
                <p className="text-muted-foreground">
                  We typically respond within 24 hours. For urgent matters, please call us directly.
                </p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid md:grid-cols-2 gap-4">
                  <div>
                    <Label htmlFor="firstName">First Name *</Label>
                    <Input id="firstName" placeholder="John" required />
                  </div>
                  <div>
                    <Label htmlFor="lastName">Last Name *</Label>
                    <Input id="lastName" placeholder="Doe" required />
                  </div>
                </div>
                
                <div>
                  <Label htmlFor="email">Email Address *</Label>
                  <Input id="email" type="email" placeholder="john@example.com" required />
                </div>
                
                <div>
                  <Label htmlFor="phone">Phone Number</Label>
                  <Input id="phone" placeholder="+1 (555) 123-4567" />
                </div>
                
                <div>
                  <Label htmlFor="subject">Subject *</Label>
                  <Input id="subject" placeholder="How can we help you?" required />
                </div>
                
                <div>
                  <Label htmlFor="message">Message *</Label>
                  <Textarea 
                    id="message" 
                    placeholder="Please tell us how we can help you..." 
                    className="min-h-[120px]"
                    required 
                  />
                </div>
                
                <Button variant="urgent" size="lg" className="w-full">
                  <Send className="h-5 w-5 mr-2" />
                  Send Message
                </Button>
                
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  <Shield className="h-4 w-4" />
                  <span>Your information is secure and will never be shared with third parties.</span>
                </div>
              </CardContent>
            </Card>

            {/* Department Contacts & Social */}
            <div className="space-y-8">
              {/* Department Contacts */}
              <Card>
                <CardHeader>
                  <CardTitle>Department Contacts</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                  {departmentContacts.map((dept, index) => (
                    <div key={index} className="border border-border/50 rounded-lg p-4">
                      <h3 className="font-semibold text-foreground mb-1">{dept.department}</h3>
                      <p className="text-primary font-medium text-sm mb-2">{dept.email}</p>
                      <p className="text-muted-foreground text-sm">{dept.description}</p>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Social Media */}
              <Card>
                <CardHeader>
                  <CardTitle>Follow Our Work</CardTitle>
                  <p className="text-muted-foreground text-sm">
                    Stay updated with our latest impact stories and relief efforts.
                  </p>
                </CardHeader>
                <CardContent className="space-y-4">
                  {socialPlatforms.map((platform, index) => (
                    <div key={index} className="flex items-center gap-3 p-3 border border-border/50 rounded-lg hover:bg-accent/30 transition-colors cursor-pointer">
                      <platform.icon className="h-6 w-6 text-primary" />
                      <div className="flex-1">
                        <p className="font-medium text-foreground">{platform.name}</p>
                        <p className="text-sm text-muted-foreground">{platform.handle}</p>
                      </div>
                      <span className="text-xs text-muted-foreground">{platform.followers}</span>
                    </div>
                  ))}
                </CardContent>
              </Card>

              {/* Office Hours */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center gap-2">
                    <Clock className="h-5 w-5" />
                    Office Hours
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Monday - Friday</span>
                    <span className="font-medium">9:00 AM - 6:00 PM EST</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Saturday</span>
                    <span className="font-medium">10:00 AM - 2:00 PM EST</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Sunday</span>
                    <span className="font-medium">Closed</span>
                  </div>
                  <p className="text-muted-foreground mt-3">
                    For urgent humanitarian matters, our emergency hotline is available 24/7.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-16 bg-accent/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <HelpCircle className="h-12 w-12 text-primary mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-bold mb-4 text-foreground">
              Frequently Asked Questions
            </h2>
            <p className="text-muted-foreground">
              Quick answers to common questions about our work and how you can help.
            </p>
          </div>

          <div className="space-y-6">
            {faqs.map((faq, index) => (
              <Card key={index}>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold mb-3 text-foreground">{faq.question}</h3>
                  <p className="text-muted-foreground leading-relaxed">{faq.answer}</p>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="text-center mt-12">
            <p className="text-muted-foreground mb-4">Don't see your question answered?</p>
            <Button variant="outline">View Complete FAQ</Button>
          </div>
        </div>
      </section>

      {/* Emergency Contact */}
      <section className="py-16 bg-compassion/10 border-t-4 border-compassion">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Heart className="h-12 w-12 text-compassion mx-auto mb-6" />
          <h2 className="text-3xl font-bold mb-4 text-foreground">Emergency Situations</h2>
          <p className="text-lg text-muted-foreground mb-6">
            If you're reporting an urgent humanitarian situation or need immediate assistance 
            with a large donation, please contact our emergency line.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Button variant="urgent" size="lg">
              <Phone className="h-5 w-5 mr-2" />
              Emergency Line: (555) 999-HELP
            </Button>
            <span className="text-muted-foreground">Available 24/7</span>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Contact;