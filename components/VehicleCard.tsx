import React from 'react';
import { Link } from 'react-router-dom';
import { Star, MapPin, Users, Settings } from 'lucide-react';
import { Vehicle } from '@/data/vehicles';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardFooter, CardHeader } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface VehicleCardProps {
  vehicle: Vehicle;
}

export const VehicleCard = ({ vehicle }: VehicleCardProps) => {
  return (
    <Card className="overflow-hidden group flex flex-col h-full border-border/50 shadow-sm hover:shadow-md transition-all duration-300">
      <div className="relative aspect-[4/3] overflow-hidden">
        <img
          src={vehicle.images[0]}
          alt={vehicle.name}
          className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute top-3 left-3 flex gap-2">
          <Badge variant="secondary" className="bg-background/80 backdrop-blur-md text-foreground shadow-sm">
            {vehicle.type}
          </Badge>
        </div>
        <div className="absolute top-3 right-3 bg-background/80 backdrop-blur-md px-2 py-1 rounded-md flex items-center gap-1 shadow-sm">
          <Star className="w-3.5 h-3.5 text-primary fill-primary" />
          <span className="text-xs font-semibold">{vehicle.rating}</span>
        </div>
      </div>
      
      <CardHeader className="p-4 pb-2">
        <div className="flex justify-between items-start gap-2">
          <div>
            <h3 className="font-semibold text-lg line-clamp-1 group-hover:text-primary transition-colors">{vehicle.name}</h3>
            <div className="flex items-center text-muted-foreground text-sm mt-1">
              <MapPin className="w-3.5 h-3.5 mr-1" />
              {vehicle.location}
            </div>
          </div>
          <div className="text-right shrink-0">
            <span className="font-bold text-lg text-primary">${vehicle.pricePerDay}</span>
            <span className="text-muted-foreground text-xs block">/ day</span>
          </div>
        </div>
      </CardHeader>
      
      <CardContent className="p-4 pt-2 flex-grow">
        <div className="flex items-center gap-4 text-sm text-muted-foreground">
          <div className="flex items-center gap-1.5">
            <Users className="w-4 h-4" />
            {vehicle.seats} Seats
          </div>
          <div className="flex items-center gap-1.5">
            <Settings className="w-4 h-4" />
            {vehicle.transmission}
          </div>
        </div>
      </CardContent>
      
      <CardFooter className="p-4 pt-0 mt-auto">
        <Button asChild className="w-full">
          <Link to={`/vehicles/${vehicle.id}`}>View Details</Link>
        </Button>
      </CardFooter>
    </Card>
  );
};
