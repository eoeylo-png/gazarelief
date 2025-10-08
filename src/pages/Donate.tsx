import React, { useState } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import { Separator } from '@/components/ui/separator';
import { Heart, Shield, Loader2 } from 'lucide-react';
import { supabase } from '@/integrations/supabase/client';
import { useToast } from '@/hooks/use-toast';

const Donate = () => {
  const { toast } = useToast();
  const [donationAmount, setDonationAmount] = useState<number>(50);
  const [customAmount, setCustomAmount] = useState<string>('');
  const [isRecurring, setIsRecurring] = useState<boolean>(false);
  const [selectedAmount, setSelectedAmount] = useState<number>(50);
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  
  // Form fields
  const [firstName, setFirstName] = useState<string>('');
  const [lastName, setLastName] = useState<string>('');
  const [email, setEmail] = useState<string>('');
  const [phone, setPhone] = useState<string>('');
  const [country, setCountry] = useState<string>('');

  const predefinedAmounts = [25, 50, 100, 250];

  const handleAmountSelect = (amount: number) => {
    setSelectedAmount(amount);
    setDonationAmount(amount);
    setCustomAmount('');
  };

  const handleCustomAmount = (value: string) => {
    setCustomAmount(value);
    const numValue = parseFloat(value);
    if (!isNaN(numValue) && numValue > 0) {
      setDonationAmount(numValue);
      setSelectedAmount(0);
    }
  };

  const impactMessages = {
    25: 'provides clean drinking water to 5 families for a week',
    50: 'feeds a family of 6 for two weeks with nutritious meals',
    100: 'supplies essential medical care for 10 children',
    250: 'helps build emergency shelter for a displaced family'
  };

  const getCurrentImpact = () => {
    if (customAmount && parseFloat(customAmount) > 0) {
      const amount = parseFloat(customAmount);
      if (amount >= 250) return impactMessages[250];
      if (amount >= 100) return impactMessages[100];
      if (amount >= 50) return impactMessages[50];
      return impactMessages[25];
    }
    return impactMessages[selectedAmount as keyof typeof impactMessages] || impactMessages[25];
  };

  const handleDonate = async () => {
    // Validate form
    if (!firstName || !lastName || !email) {
      toast({
        title: "Missing Information",
        description: "Please fill in all required fields.",
        variant: "destructive",
      });
      return;
    }

    if (donationAmount < 1) {
      toast({
        title: "Invalid Amount",
        description: "Please enter a donation amount of at least $1.",
        variant: "destructive",
      });
      return;
    }

    setIsProcessing(true);

    try {
      const { data, error } = await supabase.functions.invoke('create-donation-checkout', {
        body: {
          amount: donationAmount,
          isRecurring,
          firstName,
          lastName,
          email,
          phone,
          country,
        },
      });

      if (error) throw error;

      if (data?.url) {
        // Open Stripe Checkout in a new tab
        window.open(data.url, '_blank');
        
        toast({
          title: "Redirecting to Payment",
          description: "A new tab has been opened for secure payment processing.",
        });
        
        setIsProcessing(false);
      } else {
        throw new Error('No checkout URL returned');
      }
    } catch (error) {
      console.error('Donation error:', error);
      toast({
        title: "Donation Failed",
        description: error.message || "There was an error processing your donation. Please try again.",
        variant: "destructive",
      });
      setIsProcessing(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-accent/30 to-background py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <Heart className="h-12 w-12 text-compassion mx-auto mb-4" />
          <h1 className="text-4xl md:text-5xl font-bold mb-4 text-foreground">
            Make a <span className="text-primary">Life-Saving</span> Donation
          </h1>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Your generosity provides immediate relief to families in crisis. 
            Every dollar makes a real difference.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Donation Form */}
          <div className="lg:col-span-2">
            <Card className="border-border/50 shadow-[var(--shadow-gentle)]">
              <CardHeader>
                <CardTitle className="text-2xl text-foreground">Choose Your Impact</CardTitle>
              </CardHeader>
              <CardContent className="space-y-6">
                {/* Amount Selection */}
                <div>
                  <Label className="text-base font-semibold mb-4 block">Donation Amount</Label>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-4">
                    {predefinedAmounts.map((amount) => (
                      <Button
                        key={amount}
                        variant={selectedAmount === amount ? "hero" : "outline"}
                        className="h-16 text-lg font-semibold"
                        onClick={() => handleAmountSelect(amount)}
                      >
                        ${amount}
                      </Button>
                    ))}
                  </div>
                  
                  <div className="flex items-center gap-2">
                    <Label htmlFor="custom-amount" className="text-sm font-medium">Custom Amount ($):</Label>
                    <Input
                      id="custom-amount"
                      type="number"
                      placeholder="Enter amount"
                      value={customAmount}
                      onChange={(e) => handleCustomAmount(e.target.value)}
                      className="w-32"
                      min="1"
                    />
                  </div>
                </div>

                {/* Impact Message */}
                <div className="bg-primary/5 border border-primary/20 rounded-lg p-4">
                  <p className="text-foreground font-medium">
                    Your ${donationAmount} donation {getCurrentImpact()}.
                  </p>
                </div>

                {/* Recurring Option */}
                <div className="flex items-center space-x-2">
                  <Checkbox 
                    id="recurring" 
                    checked={isRecurring}
                    onCheckedChange={(checked) => setIsRecurring(checked as boolean)}
                  />
                  <Label htmlFor="recurring" className="text-sm font-medium">
                    Make this a monthly recurring donation (recommended)
                  </Label>
                </div>

                <Separator />

                {/* Donor Information */}
                <div className="space-y-4">
                  <h3 className="text-lg font-semibold text-foreground">Donor Information</h3>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="firstName">First Name *</Label>
                      <Input 
                        id="firstName" 
                        placeholder="John" 
                        value={firstName}
                        onChange={(e) => setFirstName(e.target.value)}
                        required
                      />
                    </div>
                    <div>
                      <Label htmlFor="lastName">Last Name *</Label>
                      <Input 
                        id="lastName" 
                        placeholder="Doe"
                        value={lastName}
                        onChange={(e) => setLastName(e.target.value)}
                        required
                      />
                    </div>
                  </div>
                  <div>
                    <Label htmlFor="email">Email Address *</Label>
                    <Input 
                      id="email" 
                      type="email" 
                      placeholder="john@example.com"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      required
                    />
                  </div>
                  <div className="grid md:grid-cols-2 gap-4">
                    <div>
                      <Label htmlFor="phone">Phone (Optional)</Label>
                      <Input 
                        id="phone" 
                        placeholder="+1 (555) 123-4567"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                      />
                    </div>
                    <div>
                      <Label htmlFor="country">Country</Label>
                      <Input 
                        id="country" 
                        placeholder="United States"
                        value={country}
                        onChange={(e) => setCountry(e.target.value)}
                      />
                    </div>
                  </div>
                </div>

                <Separator />

                {/* Donate Button */}
                <Button 
                  variant="urgent" 
                  size="lg" 
                  className="w-full text-lg py-6 font-semibold"
                  onClick={handleDonate}
                  disabled={isProcessing}
                >
                  {isProcessing ? (
                    <>
                      <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                      Processing...
                    </>
                  ) : (
                    <>
                      {isRecurring ? `Donate $${donationAmount}/month` : `Donate $${donationAmount} Now`}
                    </>
                  )}
                </Button>

                {/* Security Note */}
                <div className="flex items-center gap-2 text-sm text-muted-foreground justify-center">
                  <Shield className="h-4 w-4" />
                  <span>Your donation is secure and encrypted</span>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Sidebar */}
          <div className="space-y-6">
            {/* Trust Indicators */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Your Impact</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-3">
                  <div className="h-2 w-2 bg-primary rounded-full"></div>
                  <span className="text-sm">100% goes to direct relief</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-2 w-2 bg-primary rounded-full"></div>
                  <span className="text-sm">Immediate deployment to families</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-2 w-2 bg-primary rounded-full"></div>
                  <span className="text-sm">Regular impact updates</span>
                </div>
                <div className="flex items-center gap-3">
                  <div className="h-2 w-2 bg-primary rounded-full"></div>
                  <span className="text-sm">Tax-deductible donation</span>
                </div>
              </CardContent>
            </Card>

            {/* Recent Impact */}
            <Card>
              <CardHeader>
                <CardTitle className="text-lg">Recent Impact</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3 text-sm">
                <p><strong>This week:</strong> 847 families received emergency food parcels</p>
                <p><strong>Last 30 days:</strong> 12,000+ people gained access to clean water</p>
                <p><strong>This month:</strong> 200 children received critical medical care</p>
              </CardContent>
            </Card>

            {/* Contact for Large Donations */}
            <Card className="bg-accent/30">
              <CardContent className="p-4 text-center">
                <h3 className="font-semibold mb-2">Large Donation?</h3>
                <p className="text-sm text-muted-foreground mb-3">
                  For donations over $1,000, contact us directly for personalized impact reporting.
                </p>
                <Button variant="outline" size="sm">
                  Contact Us
                </Button>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Donate;