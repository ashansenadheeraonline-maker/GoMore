import React, { useState } from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { DUMMY_VEHICLES } from '@/data/vehicles';
import { MapPin, Star, Users, Settings, ShieldCheck, ChevronLeft, Calendar as CalendarIcon, CheckCircle2 } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { Badge } from '@/components/ui/badge';

export default function VehicleDetails() {
  const { id } = useParams();
  const navigate = useNavigate();
  const vehicle = DUMMY_VEHICLES.find(v => v.id === id);

  const [activeImage, setActiveImage] = useState(0);

  if (!vehicle) {
    return (
      <div className="container mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-bold mb-4">Vehicle not found</h1>
        <Button asChild><Link to="/vehicles">Back to listings</Link></Button>
      </div>
    );
  }

  return (
    <div className="bg-muted/10 min-h-screen pb-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <Button variant="ghost" className="mb-6 -ml-4" onClick={() => navigate(-1)}>
          <ChevronLeft className="w-4 h-4 mr-1" />
          Back
        </Button>
        
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-8">
            
            {/* Header */}
            <div>
              <div className="flex justify-between items-start mb-2">
                <h1 className="text-3xl md:text-4xl font-bold tracking-tight">{vehicle.name}</h1>
              </div>
              <div className="flex flex-wrap items-center gap-4 text-muted-foreground text-sm">
                <div className="flex items-center">
                  <Star className="w-4 h-4 text-primary fill-primary mr-1" />
                  <span className="font-semibold text-foreground mr-1">{vehicle.rating}</span>
                  <span>({vehicle.reviews} reviews)</span>
                </div>
                <div className="flex items-center">
                  <MapPin className="w-4 h-4 mr-1" />
                  {vehicle.location}
                </div>
                <div>
                  <Badge variant="secondary">{vehicle.type}</Badge>
                </div>
              </div>
            </div>

            {/* Gallery */}
            <div className="space-y-4">
              <div className="aspect-video relative rounded-2xl overflow-hidden border">
                <img 
                  src={vehicle.images[activeImage]} 
                  alt={vehicle.name} 
                  className="object-cover w-full h-full"
                />
              </div>
              {vehicle.images.length > 1 && (
                <div className="flex gap-4 overflow-x-auto pb-2">
                  {vehicle.images.map((img, idx) => (
                    <button 
                      key={idx} 
                      onClick={() => setActiveImage(idx)}
                      className={`relative w-24 h-24 rounded-lg overflow-hidden shrink-0 border-2 transition-all ${activeImage === idx ? 'border-primary ring-2 ring-primary/20' : 'border-transparent opacity-70 hover:opacity-100'}`}
                    >
                      <img src={img} alt={`Thumbnail ${idx+1}`} className="object-cover w-full h-full" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <Separator />

            {/* Quick Specs */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-card p-4 rounded-xl border flex flex-col items-center justify-center text-center gap-2">
                <Users className="w-6 h-6 text-primary" />
                <span className="text-sm font-medium">{vehicle.seats} Seats</span>
              </div>
              <div className="bg-card p-4 rounded-xl border flex flex-col items-center justify-center text-center gap-2">
                <Settings className="w-6 h-6 text-primary" />
                <span className="text-sm font-medium">{vehicle.transmission}</span>
              </div>
            </div>

            <Separator />

            {/* Description */}
            <div>
              <h2 className="text-2xl font-semibold mb-4">About this vehicle</h2>
              <p className="text-muted-foreground leading-relaxed">
                {vehicle.description}
              </p>
            </div>

            <Separator />

            {/* Features */}
            <div>
              <h2 className="text-2xl font-semibold mb-4">Features</h2>
              <ul className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {vehicle.features.map((feature, i) => (
                  <li key={i} className="flex items-center gap-3 text-muted-foreground">
                    <CheckCircle2 className="w-5 h-5 text-primary/70 shrink-0" />
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            <Separator />

            {/* Owner Details */}
            <div>
              <h2 className="text-2xl font-semibold mb-6">Hosted by {vehicle.owner.name.split(' ')[0]}</h2>
              <div className="flex items-start gap-4">
                <Avatar className="w-16 h-16 border">
                  <AvatarImage src={vehicle.owner.avatar} />
                  <AvatarFallback>{vehicle.owner.name.charAt(0)}</AvatarFallback>
                </Avatar>
                <div className="space-y-1">
                  <h3 className="text-lg font-medium">{vehicle.owner.name}</h3>
                  <div className="flex items-center gap-2 text-sm text-muted-foreground">
                    <Star className="w-4 h-4 text-primary fill-primary" />
                    {vehicle.owner.rating} rating
                  </div>
                  <div className="text-sm text-muted-foreground">
                    Joined {vehicle.owner.joinDate}
                  </div>
                  {vehicle.owner.verified && (
                    <div className="flex items-center gap-1.5 text-sm text-primary font-medium mt-2">
                      <ShieldCheck className="w-4 h-4" /> Identity verified
                    </div>
                  )}
                </div>
              </div>
            </div>
            
          </div>

          {/* Sidebar / Booking Widget */}
          <div className="lg:col-span-1">
            <Card className="sticky top-24 border-border/50 shadow-xl">
              <CardContent className="p-6">
                <div className="flex items-end gap-1 mb-6">
                  <span className="text-3xl font-bold text-foreground">${vehicle.pricePerDay}</span>
                  <span className="text-muted-foreground pb-1">/ day</span>
                </div>

                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-2 p-1 border rounded-lg">
                    <div className="p-3 border-r relative">
                      <label className="text-[10px] font-bold uppercase text-muted-foreground absolute top-2 left-3">Pick-up</label>
                      <input type="date" className="w-full bg-transparent border-none outline-none text-sm mt-3 p-0 cursor-pointer focus:ring-0" />
                    </div>
                    <div className="p-3 relative">
                      <label className="text-[10px] font-bold uppercase text-muted-foreground absolute top-2 left-3">Drop-off</label>
                      <input type="date" className="w-full bg-transparent border-none outline-none text-sm mt-3 p-0 cursor-pointer focus:ring-0" />
                    </div>
                  </div>

                  <Button size="lg" className="w-full text-lg h-12" asChild>
                    <Link to={`/book/${vehicle.id}`}>Continue</Link>
                  </Button>

                  <p className="text-center text-xs text-muted-foreground pt-2">You won't be charged yet</p>
                </div>
                
                <Separator className="my-6" />

                <div className="space-y-3 font-medium">
                  <div className="flex justify-between">
                    <span className="text-muted-foreground underline decoration-dotted underline-offset-4">${vehicle.pricePerDay} x 3 days</span>
                    <span>${vehicle.pricePerDay * 3}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-muted-foreground underline decoration-dotted underline-offset-4">GoMore service fee</span>
                    <span>$15</span>
                  </div>
                  <Separator className="my-3" />
                  <div className="flex justify-between font-bold text-lg">
                    <span>Total</span>
                    <span>${(vehicle.pricePerDay * 3) + 15}</span>
                  </div>
                </div>
                
              </CardContent>
            </Card>
          </div>

        </div>
      </div>
    </div>
  );
}
