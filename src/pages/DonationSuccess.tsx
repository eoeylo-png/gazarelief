import React, { useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { CheckCircle, Heart } from 'lucide-react';

const DonationSuccess = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const sessionId = searchParams.get('session_id');

  useEffect(() => {
    // You could verify the payment here by calling a backend function
    console.log('Payment successful, session:', sessionId);
  }, [sessionId]);

  return (
    <div className="min-h-screen bg-gradient-to-br from-accent/30 to-background py-12">
      <div className="max-w-2xl mx-auto px-4 sm:px-6 lg:px-8">
        <Card className="border-border/50 shadow-[var(--shadow-gentle)]">
          <CardContent className="pt-12 pb-8 text-center space-y-6">
            <div className="flex justify-center">
              <div className="bg-primary/10 p-4 rounded-full">
                <CheckCircle className="h-16 w-16 text-primary" />
              </div>
            </div>
            
            <div className="space-y-3">
              <h1 className="text-3xl md:text-4xl font-bold text-foreground">
                Thank You for Your Donation!
              </h1>
              <p className="text-xl text-muted-foreground">
                Your generosity will directly help families in Gaza receive emergency relief.
              </p>
            </div>

            <div className="bg-primary/5 border border-primary/20 rounded-lg p-6 space-y-3">
              <Heart className="h-8 w-8 text-compassion mx-auto" />
              <p className="text-foreground font-medium">
                A confirmation email has been sent to your inbox with the donation details.
              </p>
              <p className="text-sm text-muted-foreground">
                100% of your donation goes directly to providing food, medicine, clean water, and shelter.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
              <Button 
                variant="default" 
                size="lg"
                onClick={() => navigate('/')}
              >
                Return to Home
              </Button>
              <Button 
                variant="outline" 
                size="lg"
                onClick={() => navigate('/impact')}
              >
                See Your Impact
              </Button>
            </div>

            <div className="pt-6 border-t border-border/50">
              <p className="text-sm text-muted-foreground">
                Want to make an even bigger impact?
              </p>
              <Button 
                variant="link" 
                onClick={() => navigate('/get-involved')}
                className="text-primary"
              >
                Learn about other ways to help
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default DonationSuccess;
