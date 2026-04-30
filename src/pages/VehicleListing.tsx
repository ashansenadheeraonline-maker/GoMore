import React, { useState, useMemo } from 'react';
import { useSearchParams } from 'react-router-dom';
import { Filter, SlidersHorizontal } from 'lucide-react';
import { DUMMY_VEHICLES } from '@/data/vehicles';
import { VehicleCard } from '@/components/VehicleCard';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Separator } from '@/components/ui/separator';

export default function VehicleListing() {
  const [searchParams] = useSearchParams();
  const initialLocation = searchParams.get('location') || '';

  const [location, setLocation] = useState(initialLocation);
  const [type, setType] = useState('All');
  const [transmission, setTransmission] = useState('All');
  const [maxPrice, setMaxPrice] = useState('200');

  const filteredVehicles = useMemo(() => {
    return DUMMY_VEHICLES.filter(v => {
      const matchLocation = location ? v.location.toLowerCase().includes(location.toLowerCase()) : true;
      const matchType = type === 'All' ? true : v.type === type;
      const matchTrans = transmission === 'All' ? true : v.transmission === transmission;
      const matchPrice = v.pricePerDay <= parseInt(maxPrice);
      return matchLocation && matchType && matchTrans && matchPrice;
    });
  }, [location, type, transmission, maxPrice]);

  return (
    <div className="bg-muted/10 min-h-screen py-8">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8 gap-4">
          <div>
            <h1 className="text-3xl font-bold tracking-tight">Find Your Vehicle</h1>
            <p className="text-muted-foreground mt-1">{filteredVehicles.length} vehicles available</p>
          </div>
          <Button variant="outline" className="md:hidden">
            <SlidersHorizontal className="w-4 h-4 mr-2" />
            Filters
          </Button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          
          {/* Filters Sidebar */}
          <div className="hidden md:block lg:col-span-1 space-y-6 bg-card p-6 rounded-2xl border shadow-sm h-fit sticky top-24">
            <div className="flex items-center gap-2 font-semibold text-lg pb-4 border-b">
              <Filter className="w-5 h-5" />
              Filters
            </div>
            
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-sm font-medium">Location</label>
                <Input 
                  placeholder="e.g. Colombo, Galle" 
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                />
              </div>

              <Separator />

              <div className="space-y-2">
                <label className="text-sm font-medium">Vehicle Type</label>
                <Select value={type} onValueChange={setType}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select type" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="All">All Types</SelectItem>
                    <SelectItem value="Car">Car</SelectItem>
                    <SelectItem value="Van">Van</SelectItem>
                    <SelectItem value="Tuk Tuk">Tuk Tuk</SelectItem>
                    <SelectItem value="Bike">Bike</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Separator />

              <div className="space-y-2">
                <label className="text-sm font-medium">Transmission</label>
                <Select value={transmission} onValueChange={setTransmission}>
                  <SelectTrigger>
                    <SelectValue placeholder="Select transmission" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="All">All Transmissions</SelectItem>
                    <SelectItem value="Automatic">Automatic</SelectItem>
                    <SelectItem value="Manual">Manual</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <Separator />

              <div className="space-y-4">
                <div className="flex justify-between items-center text-sm font-medium">
                  <label>Max Price / Day</label>
                  <span className="text-primary font-bold">${maxPrice}</span>
                </div>
                <input 
                  type="range" 
                  min="10" 
                  max="200" 
                  step="5"
                  value={maxPrice}
                  onChange={(e) => setMaxPrice(e.target.value)}
                  className="w-full accent-primary"
                />
              </div>

              <Button 
                variant="outline" 
                className="w-full mt-6"
                onClick={() => {
                  setLocation('');
                  setType('All');
                  setTransmission('All');
                  setMaxPrice('200');
                }}
              >
                Reset Filters
              </Button>
            </div>
          </div>

          {/* Results Grid */}
          <div className="lg:col-span-3">
            {filteredVehicles.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-6">
                {filteredVehicles.map(vehicle => (
                  <VehicleCard key={vehicle.id} vehicle={vehicle} />
                ))}
              </div>
            ) : (
              <div className="text-center py-20 bg-card rounded-2xl border shadow-sm">
                <div className="w-16 h-16 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                  <Search className="w-8 h-8 text-muted-foreground" />
                </div>
                <h3 className="text-xl font-semibold mb-2">No vehicles found</h3>
                <p className="text-muted-foreground max-w-sm mx-auto">
                  Try adjusting your filters or searching for a different location.
                </p>
                <Button 
                  className="mt-6"
                  onClick={() => {
                    setLocation('');
                    setType('All');
                    setTransmission('All');
                    setMaxPrice('200');
                  }}
                >
                  Clear all filters
                </Button>
              </div>
            )}
          </div>

        </div>
      </div>
    </div>
  );
}
