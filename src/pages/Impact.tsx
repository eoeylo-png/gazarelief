import React from 'react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  Users, 
  Home, 
  Droplets, 
  Shield, 
  Package, 
  Heart,
  TrendingUp,
  MapPin,
  Calendar,
  DollarSign,
  ArrowRight
} from 'lucide-react';
import { Link } from 'react-router-dom';
import impactImage from '@/assets/impact-aid.jpg';
import waterImage from '@/assets/water-relief.jpg';

const Impact = () => {
  const stats = [
    { icon: Users, value: '52,847', label: 'Families Helped', increase: '+2,340 this month' },
    { icon: Package, value: '125,000+', label: 'Food Parcels Distributed', increase: '+8,500 this month' },
    { icon: Droplets, value: '1.2M+', label: 'Liters of Clean Water', increase: '+150K this month' },
    { icon: Shield, value: '18,250+', label: 'Medical Treatments', increase: '+1,200 this month' },
    { icon: Home, value: '245', label: 'Emergency Shelters Built', increase: '+15 this month' },
    { icon: DollarSign, value: '$2.8M', label: 'Direct Relief Deployed', increase: '+$180K this month' }
  ];

  const impactStories = [
    {
      title: 'The Ahmed Family: From Crisis to Hope',
      location: 'Northern Gaza',
      date: 'March 2024',
      image: impactImage,
      story: 'When Ahmed\'s home was destroyed, his family of seven had nowhere to turn. Through donor support, we provided emergency shelter, food parcels for three months, and medical care for his injured daughter. Today, Ahmed works with our local team to help other families in need.',
      impact: 'Family of 7 sustained for 6 months'
    },
    {
      title: 'Clean Water for Al-Shifa Community',
      location: 'Gaza City',
      date: 'February 2024',
      image: waterImage,
      story: 'Our water purification system now serves 850 families in the Al-Shifa area. Before this project, children were getting sick from contaminated water. Now, mothers like Fatima can give their children safe drinking water every day.',
      impact: '850 families now have clean water access'
    }
  ];

  const monthlyProgress = [
    { month: 'Jan', target: 8000, achieved: 8240 },
    { month: 'Feb', target: 8500, achieved: 9100 },
    { month: 'Mar', target: 9000, achieved: 9580 },
    { month: 'Apr', target: 9500, achieved: 10200 },
  ];

  const donationBreakdown = [
    { category: 'Emergency Food', percentage: 35, amount: '$980,000' },
    { category: 'Medical Aid', percentage: 28, amount: '$784,000' },
    { category: 'Clean Water', percentage: 22, amount: '$616,000' },
    { category: 'Emergency Shelter', percentage: 15, amount: '$420,000' }
  ];

  return (
    <div className="min-h-screen bg-background">
      {/* Hero Section */}
      <section className="py-16 bg-gradient-to-br from-accent/30 to-background">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <TrendingUp className="h-12 w-12 text-primary mx-auto mb-6" />
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-foreground">
            Our <span className="text-primary">Impact</span> Together
          </h1>
          <p className="text-xl text-muted-foreground leading-relaxed max-w-3xl mx-auto">
            Thanks to your generosity, we're making a real difference in the lives of families in Gaza. 
            Here's exactly how your donations are creating hope and saving lives.
          </p>
        </div>
      </section>

      {/* Impact Statistics */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">
            Real Numbers, Real Impact
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {stats.map((stat, index) => (
              <Card key={index} className="hover:shadow-[var(--shadow-compassionate)] transition-all duration-300">
                <CardContent className="p-6">
                  <div className="flex items-center gap-4">
                    <div className="bg-primary/10 p-3 rounded-lg">
                      <stat.icon className="h-6 w-6 text-primary" />
                    </div>
                    <div className="flex-1">
                      <div className="text-2xl font-bold text-foreground">{stat.value}</div>
                      <div className="text-muted-foreground font-medium">{stat.label}</div>
                      <div className="text-sm text-primary font-medium mt-1">{stat.increase}</div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Donation Transparency */}
      <section className="py-16 bg-accent/20">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">
            Where Your Money Goes
          </h2>
          <div className="grid lg:grid-cols-2 gap-12">
            <Card>
              <CardHeader>
                <CardTitle className="text-xl">Donation Breakdown (Last 6 Months)</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {donationBreakdown.map((item, index) => (
                  <div key={index}>
                    <div className="flex justify-between mb-2">
                      <span className="font-medium text-foreground">{item.category}</span>
                      <span className="text-muted-foreground">{item.amount}</span>
                    </div>
                    <Progress value={item.percentage} className="h-2" />
                    <div className="text-right text-sm text-muted-foreground mt-1">
                      {item.percentage}%
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>

            <div className="space-y-6">
              <Card className="bg-primary/5 border-primary/20">
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold mb-4 text-foreground">100% Direct Impact</h3>
                  <div className="space-y-3">
                    <div className="flex items-center gap-3">
                      <div className="h-2 w-2 bg-primary rounded-full"></div>
                      <span className="text-sm">Zero administrative overhead</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="h-2 w-2 bg-primary rounded-full"></div>
                      <span className="text-sm">Direct partnerships with local suppliers</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="h-2 w-2 bg-primary rounded-full"></div>
                      <span className="text-sm">Community-verified distribution</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <div className="h-2 w-2 bg-primary rounded-full"></div>
                      <span className="text-sm">Monthly impact reporting</span>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardContent className="p-6">
                  <h3 className="text-lg font-semibold mb-4 text-foreground">This Month's Goals</h3>
                  <div className="space-y-4">
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-medium">Food Parcels</span>
                        <span className="text-sm text-muted-foreground">8,500 / 10,000</span>
                      </div>
                      <Progress value={85} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-medium">Medical Treatments</span>
                        <span className="text-sm text-muted-foreground">1,200 / 1,500</span>
                      </div>
                      <Progress value={80} className="h-2" />
                    </div>
                    <div>
                      <div className="flex justify-between mb-2">
                        <span className="text-sm font-medium">Water Access</span>
                        <span className="text-sm text-muted-foreground">150K / 200K liters</span>
                      </div>
                      <Progress value={75} className="h-2" />
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Impact Stories */}
      <section className="py-16 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">
            Stories of <span className="text-primary">Hope</span>
          </h2>
          <div className="grid lg:grid-cols-2 gap-8">
            {impactStories.map((story, index) => (
              <Card key={index} className="overflow-hidden hover:shadow-[var(--shadow-compassionate)] transition-all duration-300">
                <div className="h-64 bg-cover bg-center" style={{ backgroundImage: `url(${story.image})` }}></div>
                <CardContent className="p-6">
                  <div className="flex items-center gap-4 mb-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <MapPin className="h-4 w-4" />
                      {story.location}
                    </div>
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {story.date}
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold mb-3 text-foreground">{story.title}</h3>
                  <p className="text-muted-foreground leading-relaxed mb-4">{story.story}</p>
                  <div className="bg-primary/5 border border-primary/20 rounded-lg p-3">
                    <p className="text-sm font-medium text-primary">Impact: {story.impact}</p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Future Plans */}
      <section className="py-16 bg-accent/20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12 text-foreground">
            What's Next
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="text-center">
              <CardContent className="p-6">
                <Package className="h-10 w-10 text-primary mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-3 text-foreground">Mobile Clinics</h3>
                <p className="text-muted-foreground text-sm">
                  Launching 3 mobile medical units to reach remote communities with limited healthcare access.
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-6">
                <Users className="h-10 w-10 text-primary mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-3 text-foreground">Education Support</h3>
                <p className="text-muted-foreground text-sm">
                  Creating safe learning spaces and providing educational materials for displaced children.
                </p>
              </CardContent>
            </Card>
            <Card className="text-center">
              <CardContent className="p-6">
                <TrendingUp className="h-10 w-10 text-primary mx-auto mb-4" />
                <h3 className="text-lg font-semibold mb-3 text-foreground">Economic Recovery</h3>
                <p className="text-muted-foreground text-sm">
                  Supporting small businesses and livelihoods to help families become self-sufficient.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-primary to-primary-glow text-primary-foreground">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Heart className="h-12 w-12 mx-auto mb-6 text-compassion" />
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            Be Part of This Impact
          </h2>
          <p className="text-xl mb-8 opacity-90">
            Every donation creates measurable impact. Join thousands of donors who are 
            making a real difference in the lives of families in Gaza.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button asChild variant="urgent" size="lg">
              <Link to="/donate">Make Your Impact Today</Link>
            </Button>
            <Button asChild variant="outline" size="lg" className="bg-peace/10 border-peace text-peace hover:bg-peace hover:text-primary">
              <Link to="/get-involved">
                Get Involved
                <ArrowRight className="ml-2 h-5 w-5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Impact;