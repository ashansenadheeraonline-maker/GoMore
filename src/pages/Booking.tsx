import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { DUMMY_VEHICLES } from '@/data/vehicles';
import { ChevronLeft, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';

export default function Booking() {
  const { id } = useParams();
  const navigate = useNavigate();
  const vehicle = DUMMY_VEHICLES.find(v => v.id === id);

  const [bookingStatus, setBookingStatus] = useState<'idle' | 'processing' | 'success'>('idle');

  if (!vehicle) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold mb-4">Vehicle not found</h1>
        <Button asChild><Link to="/vehicles">Back to listings</Link></Button>
      </div>
    );
  }

  const days = 3;
  const rentalTotal = vehicle.pricePerDay * days;
  const serviceFee = 15;
  const total = rentalTotal + serviceFee;
  const advancePayment = total * 0.2; // 20% advance
  const balancePayment = total - advancePayment;
  const securityDeposit = 100; // Fixed deposit for MVP

  const handleBooking = (e: React.FormEvent) => {
    e.preventDefault();
    setBookingStatus('processing');
    setTimeout(() => {
      setBookingStatus('success');
    }, 1500);
  };

  if (bookingStatus === 'success') {
    return (
      <div className="container mx-auto px-4 py-20 flex flex-col items-center justify-center min-h-[60vh] text-center">
        <div className="w-20 h-20 bg-green-100 text-green-600 rounded-full flex items-center justify-center mb-6">
          <CheckCircle2 className="w-10 h-10" />
        </div>
        <h1 className="text-3xl font-bold mb-4">Booking Confirmed!</h1>
        <p className="text-muted-foreground max-w-md mx-auto mb-8">
          Your reservation for the {vehicle.name} has been secured. We've sent a confirmation email with details on how to pay the advance.
        </p>
        <div className="flex gap-4">
          <Button onClick={() => navigate('/vehicles')}>Browse More</Button>
          <Button variant="outline" onClick={() => navigate('/')}>Back to Home</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-muted/10 min-h-screen pb-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6 max-w-5xl">
        <Button variant="ghost" className="mb-6 -ml-4" onClick={() => navigate(-1)}>
          <ChevronLeft className="w-4 h-4 mr-1" />
          Back
        </Button>
        
        <h1 className="text-3xl font-bold tracking-tight mb-8">Review & Confirm</h1>
        
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          
          {/* Form Content */}
          <div className="space-y-8">
            
            <section>
              <h2 className="text-xl font-semibold mb-4">Primary Driver Details</h2>
              <form id="booking-form" onSubmit={handleBooking} className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-sm font-medium">First Name</label>
                    <Input required placeholder="John" />
                  </div>
                  <div className="space-y-2">
                    <label className="text-sm font-medium">Last Name</label>
                    <Input required placeholder="Doe" />
                  </div>
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Email Address</label>
                  <Input type="email" required placeholder="john@example.com" />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Phone Number</label>
                  <Input type="tel" required placeholder="+94 77 123 4567" />
                  <p className="text-xs text-muted-foreground">We'll share this with the host so they can contact you.</p>
                </div>
              </form>
            </section>

            <Separator />

            <section>
              <h2 className="text-xl font-semibold mb-4">Message the Host (Optional)</h2>
              <textarea 
                className="w-full flex min-h-[120px] rounded-md border border-input bg-transparent px-3 py-2 text-sm shadow-sm placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50"
                placeholder="Hi! I'm arriving at..."
              />
            </section>

          </div>

          {/* Summary Sidebar */}
          <div>
            <Card className="sticky top-24 border-border/50 shadow-xl overflow-hidden">
              <div className="flex gap-4 p-6 bg-muted/30 border-b">
                <img 
                  src={vehicle.images[0]} 
                  alt={vehicle.name} 
                  className="w-24 h-20 object-cover rounded-md"
                />
                <div>
                  <div className="text-xs uppercase font-semibold text-muted-foreground mb-1">{vehicle.type}</div>
                  <h3 className="font-semibold text-lg leading-tight">{vehicle.name}</h3>
                  <div className="text-sm text-muted-foreground mt-1">{vehicle.location}</div>
                </div>
              </div>
              
              <CardContent className="p-6 space-y-6">
                
                <div className="flex items-start gap-3 bg-primary/5 p-4 rounded-lg border border-primary/10 text-sm text-primary-900">
                  <ShieldCheck className="w-5 h-5 text-primary shrink-0 mt-0.5" />
                  <p>Your payment information is completely secure. We use industry-standard encryption to protect your data.</p>
                </div>

                <div className="space-y-3 font-medium text-sm">
                  <h4 className="text-base font-semibold mb-4">Price Details</h4>
                  
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">${vehicle.pricePerDay} x {days} days</span>
                    <span>${rentalTotal.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">GoMore service fee</span>
                    <span>${serviceFee.toFixed(2)}</span>
                  </div>
                  
                  <Separator className="my-3" />
                  
                  <div className="flex justify-between font-bold text-lg">
                    <span>Total (USD)</span>
                    <span>${total.toFixed(2)}</span>
                  </div>
                </div>

                <div className="bg-muted p-4 rounded-xl space-y-3 text-sm">
                  <h5 className="font-semibold text-foreground">Payment Schedule</h5>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Due now (20% Advance)</span>
                    <span className="font-semibold">${advancePayment.toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Due at pickup (Balance)</span>
                    <span className="font-semibold">${balancePayment.toFixed(2)}</span>
                  </div>
                  <Separator className="my-2 border-border/50" />
                  <div className="flex justify-between">
                    <span className="text-muted-foreground">Refundable Security Deposit<br/><span className="text-xs font-normal">(authorize at pickup)</span></span>
                    <span className="font-semibold">${securityDeposit.toFixed(2)}</span>
                  </div>
                </div>

                <p className="text-xs text-muted-foreground leading-relaxed">
                  By selecting the button below, I agree to the Host's Vehicle Rules, GoMore's Terms of Service, and Cancellation Policy.
                </p>

                <Button 
                  type="submit" 
                  form="booking-form" 
                  size="lg" 
                  className="w-full text-lg h-14 shadow-lg shadow-primary/20"
                  disabled={bookingStatus === 'processing'}
                >
                  {bookingStatus === 'processing' ? 'Processing...' : `Pay $${advancePayment.toFixed(2)} to Book`}
                </Button>
                
              </CardContent>
            </Card>
          </div>

        </div>
      </div>
    </div>
  );
}
