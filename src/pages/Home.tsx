import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Search, MapPin, Calendar, ShieldCheck, CheckCircle2, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { VehicleCard } from '@/components/VehicleCard';
import { DUMMY_VEHICLES } from '@/data/vehicles';
import { format } from 'date-fns';

export default function Home() {
  const navigate = useNavigate();
  const [location, setLocation] = useState('');
  
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    navigate(`/vehicles?location=${encodeURIComponent(location)}`);
  };

  const featuredVehicles = DUMMY_VEHICLES.slice(0, 3);

  return (
    <div className="flex flex-col w-full">
      {/* Hero Section */}
      <section className="relative w-full min-h-[85vh] flex items-center justify-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 w-full h-full">
          <img 
            src="https://images.unsplash.com/photo-1548685913-fe6678ab3eac?auto=format&fit=crop&q=80&w=2000" 
            alt="Sri Lanka scenic road" 
            className="w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-secondary/90 via-secondary/70 to-secondary/30 mix-blend-multiply" />
          <div className="absolute inset-0 bg-background/10 backdrop-blur-[2px]" />
        </div>

        {/* Hero Content */}
        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 mt-16 md:mt-0 pt-16 pb-24 text-center md:text-left">
          <div className="max-w-3xl">
            <span className="inline-block py-1 px-3 rounded-full bg-primary/20 text-primary border border-primary/30 text-sm font-semibold mb-6 tracking-wide uppercase shadow-sm backdrop-blur-md">
              Sri Lanka's #1 Car Sharing Platform
            </span>
            <h1 className="text-5xl md:text-6xl lg:text-7xl font-bold tracking-tight text-white leading-tight mb-6 text-balance">
              Find Your <span className="text-primary">Ride.</span><br />
              <span className="font-light">Explore Sri Lanka.</span>
            </h1>
            <p className="text-lg md:text-xl text-white/90 mb-10 max-w-2xl text-balance font-light leading-relaxed">
              Rent the perfect vehicle directly from local hosts. From city cars in Colombo to tuk-tuks in Galle and 4x4s for the hills.
            </p>

            {/* Search Widget */}
            <div className="bg-background/95 backdrop-blur-xl p-4 md:p-3 rounded-2xl md:rounded-[40px] shadow-2xl border border-white/20 max-w-4xl w-full">
              <form onSubmit={handleSearch} className="flex flex-col md:flex-row gap-3">
                <div className="flex-1 flex items-center md:px-4 bg-muted/50 md:bg-transparent rounded-xl md:rounded-none p-3 md:p-0">
                  <MapPin className="w-5 h-5 text-muted-foreground mr-3 shrink-0" />
                  <div className="w-full">
                    <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider hidden md:block mb-1">Where</label>
                    <input 
                      type="text" 
                      placeholder="City, airport, or hotel" 
                      className="w-full bg-transparent border-none outline-none text-foreground font-medium placeholder:text-muted-foreground placeholder:font-normal focus:ring-0 p-0"
                      value={location}
                      onChange={(e) => setLocation(e.target.value)}
                      required
                    />
                  </div>
                </div>
                
                <div className="hidden md:block w-px h-12 bg-border my-auto" />
                
                <div className="flex-1 flex items-center md:px-4 bg-muted/50 md:bg-transparent rounded-xl md:rounded-none p-3 md:p-0">
                  <Calendar className="w-5 h-5 text-muted-foreground mr-3 shrink-0" />
                  <div className="w-full">
                    <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider hidden md:block mb-1">From</label>
                    <input type="date" className="w-full bg-transparent border-none outline-none text-foreground font-medium focus:ring-0 p-0" required min={format(new Date(), 'yyyy-MM-dd')} />
                  </div>
                </div>

                <div className="hidden md:block w-px h-12 bg-border my-auto" />
                
                <div className="flex-1 flex items-center md:px-4 bg-muted/50 md:bg-transparent rounded-xl md:rounded-none p-3 md:p-0">
                  <Calendar className="w-5 h-5 text-muted-foreground mr-3 shrink-0" />
                  <div className="w-full">
                    <label className="text-xs font-semibold text-muted-foreground uppercase tracking-wider hidden md:block mb-1">Until</label>
                    <input type="date" className="w-full bg-transparent border-none outline-none text-foreground font-medium focus:ring-0 p-0" required min={format(new Date(), 'yyyy-MM-dd')} />
                  </div>
                </div>

                <Button type="submit" size="lg" className="rounded-xl md:rounded-[30px] h-14 px-8 text-base shadow-lg shadow-primary/20">
                  <Search className="w-5 h-5 mr-2" />
                  Search
                </Button>
              </form>
            </div>
            
            <div className="mt-8 flex flex-wrap items-center gap-6 text-white/80 text-sm">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-primary" />
                <span>Verified Owners</span>
              </div>
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-primary" />
                <span>Secure Payments</span>
              </div>
              <div className="flex items-center gap-2">
                <Star className="w-5 h-5 text-primary" />
                <span>4.9/5 Average Rating</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Vehicles */}
      <section className="py-24 bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">Featured Rides</h2>
              <p className="text-muted-foreground text-lg max-w-2xl">Discover some of our highest-rated and most popular vehicles ready for your next adventure.</p>
            </div>
            <Button variant="ghost" asChild className="hidden md:flex">
              <Link to="/vehicles">View all vehicles &rarr;</Link>
            </Button>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredVehicles.map(vehicle => (
              <VehicleCard key={vehicle.id} vehicle={vehicle} />
            ))}
          </div>
          
          <div className="mt-8 text-center md:hidden">
            <Button variant="outline" asChild className="w-full">
              <Link to="/vehicles">View all vehicles</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* How it Works */}
      <section className="py-24 bg-muted/40">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold tracking-tight mb-4">How GoMore Works</h2>
            <p className="text-muted-foreground text-lg max-w-2xl mx-auto">Skip the rental counter. Rent the perfect car directly from local hosts.</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 relative">
            {/* Connecting Line (Desktop) */}
            <div className="hidden md:block absolute top-[60px] left-[15%] right-[15%] h-px bg-border z-0" />
            
            <div className="relative text-center z-10">
              <div className="w-20 h-20 mx-auto bg-background border-2 border-primary text-primary rounded-full flex items-center justify-center shadow-lg mb-6 text-2xl font-bold">1</div>
              <h3 className="text-xl font-semibold mb-3">Find a Vehicle</h3>
              <p className="text-muted-foreground">Enter your location and dates to browse a wide variety of cars shared by local hosts.</p>
            </div>
            
            <div className="relative text-center z-10">
              <div className="w-20 h-20 mx-auto bg-background border-2 border-primary text-primary rounded-full flex items-center justify-center shadow-lg mb-6 text-2xl font-bold">2</div>
              <h3 className="text-xl font-semibold mb-3">Book & Pay</h3>
              <p className="text-muted-foreground">Book instantly online. Pay a small advance deposit to secure your reservation safely.</p>
            </div>
            
            <div className="relative text-center z-10">
              <div className="w-20 h-20 mx-auto bg-background border-2 border-primary text-primary rounded-full flex items-center justify-center shadow-lg mb-6 text-2xl font-bold">3</div>
              <h3 className="text-xl font-semibold mb-3">Hit the Road</h3>
              <p className="text-muted-foreground">Meet the host to get the keys, confirm the condition, and start your Sri Lankan journey.</p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden bg-secondary">
        <div className="absolute inset-0 opacity-10">
           <img 
              src="https://images.unsplash.com/photo-1549419139-4d6423ccfedb?auto=format&fit=crop&q=80&w=2000" 
              alt="Texture" 
              className="w-full h-full object-cover grayscale"
            />
        </div>
        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-primary/20 backdrop-blur-md rounded-3xl p-8 md:p-16 border border-primary/30 flex flex-col md:flex-row items-center justify-between gap-8">
            <div className="max-w-xl text-center md:text-left">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">Have a vehicle sitting idle?</h2>
              <p className="text-white/80 text-lg mb-0">Turn your car, van, or tuk-tuk into extra income. List it on GoMore and securely rent it to verified travelers and locals.</p>
            </div>
            <div className="shrink-0 space-y-4 sm:space-y-0 sm:flex sm:gap-4 w-full md:w-auto">
              <Button size="lg" variant="default" className="w-full sm:w-auto bg-white text-secondary hover:bg-white/90" asChild>
                <Link to="/register-owner">List Your Vehicle</Link>
              </Button>
              <Button size="lg" variant="outline" className="w-full sm:w-auto border-white/40 text-white hover:bg-white/10" asChild>
                <Link to="/contact">Learn More</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
