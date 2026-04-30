import React, { useState } from 'react';
import { Car, DollarSign, Clock, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

export default function OwnerRegistration() {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
  };

  if (isSubmitted) {
    return (
      <div className="container mx-auto px-4 py-20 flex flex-col items-center justify-center min-h-[60vh] text-center">
        <div className="w-20 h-20 bg-primary/10 text-primary rounded-full flex items-center justify-center mb-6">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <h1 className="text-3xl font-bold mb-4">Application Submitted!</h1>
        <p className="text-muted-foreground max-w-md mx-auto mb-8">
          Thank you for your interest in joining GoMore. Our team will review your application and contact you within 24 hours to proceed with the verification process.
        </p>
        <Button onClick={() => window.location.href = '/'}>Return to Home</Button>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <section className="bg-secondary text-secondary-foreground py-20 relative overflow-hidden">
        <div className="absolute inset-0 opacity-10">
           <img 
              src="https://images.unsplash.com/photo-1449965408869-eaa3f722e40d?auto=format&fit=crop&q=80&w=2000" 
              alt="Driving" 
              className="w-full h-full object-cover"
            />
        </div>
        <div className="container relative z-10 mx-auto px-4 text-center max-w-3xl">
          <h1 className="text-4xl md:text-5xl font-bold mb-6">Turn your car into extra income</h1>
          <p className="text-lg md:text-xl opacity-90 font-light">
            Join thousands of hosts on Sri Lanka's fastest growing peer-to-peer vehicle sharing platform.
          </p>
        </div>
      </section>

      <div className="container mx-auto px-4 py-12 lg:py-20 max-w-6xl">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          
          {/* Benefits */}
          <div className="space-y-12">
            <div>
              <h2 className="text-3xl font-bold mb-8">Why host on GoMore?</h2>
              
              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center shrink-0">
                    <DollarSign className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Earn passive income</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Your car is depreciating while parked. Put it to work. Our top hosts earn over $1,000 a month sharing their vehicles safely with our community.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center shrink-0">
                    <Clock className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">You're in control</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      Decide when your car is available, set your own daily prices, and approve or decline requests based on your comfort level.
                    </p>
                  </div>
                </div>

                <div className="flex gap-4">
                  <div className="w-12 h-12 bg-primary/10 text-primary rounded-xl flex items-center justify-center shrink-0">
                    <ShieldCheck className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold mb-2">Safe & secure</h3>
                    <p className="text-muted-foreground leading-relaxed">
                      We screen every guest before they book. Plus, we collect a security deposit upfront in case of any minor damages to ensure you're covered.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Registration Form */}
          <div>
            <Card className="shadow-2xl border-border/50">
              <CardContent className="p-8">
                <h3 className="text-2xl font-bold mb-6">List Your Vehicle</h3>
                
                <form onSubmit={handleSubmit} className="space-y-6">
                  
                  <div className="space-y-4">
                    <h4 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Personal Details</h4>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">First Name</label>
                        <Input required />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Last Name</label>
                        <Input required />
                      </div>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Email</label>
                        <Input type="email" required />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Phone</label>
                        <Input type="tel" required />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-4 pt-4 border-t">
                    <h4 className="text-sm font-bold uppercase tracking-wider text-muted-foreground">Vehicle Details</h4>
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Vehicle Make & Model</label>
                      <Input placeholder="e.g. Toyota Prius" required />
                    </div>
                    
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Year</label>
                        <Input placeholder="2018" required />
                      </div>
                      <div className="space-y-2">
                        <label className="text-sm font-medium">Type</label>
                        <Select required>
                          <SelectTrigger>
                            <SelectValue placeholder="Select type" />
                          </SelectTrigger>
                          <SelectContent>
                            <SelectItem value="car">Car</SelectItem>
                            <SelectItem value="van">Van</SelectItem>
                            <SelectItem value="tuktuk">Tuk Tuk</SelectItem>
                            <SelectItem value="bike">Bike</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <label className="text-sm font-medium">Primary Location (City)</label>
                      <Input placeholder="e.g. Colombo" required />
                    </div>
                  </div>

                  <div className="pt-4 border-t">
                    <Button type="submit" size="lg" className="w-full text-lg h-14 shadow-lg shadow-primary/20">
                      <Car className="w-5 h-5 mr-2" />
                      Submit Application
                    </Button>
                    <p className="text-center text-xs text-muted-foreground mt-4">
                      By submitting, you agree to our terms and conditions.
                    </p>
                  </div>

                </form>
              </CardContent>
            </Card>
          </div>

        </div>
      </div>
    </div>
  );
}
