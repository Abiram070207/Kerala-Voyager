"use client"

import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import { CalendarIcon, Car, ArrowRight, Bike, Clock, Milestone, Bus, Train as TrainIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import Image from 'next/image';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import Link from 'next/link';
import { transportRoutes, RouteInfo } from '@/lib/transport-routes';

const transportSearchSchema = z.object({
  from: z.string().min(1, "Please enter a starting location."),
  to: z.string().min(1, "Please enter a destination."),
  date: z.date({
    required_error: "A date is required.",
  }),
});

type TransportSearchFormValues = z.infer<typeof transportSearchSchema>;

const quickTransportToShow = [
    'uber-kerala',
    'ola-kerala',
    'rapido-kerala',
];

const bookingServicesToShow = [
    'redbus',
    'abhibus',
    'confirmtkt',
    'irctc',
    'ksrtc-kerala'
];

const bookingServiceLinks: { [key: string]: string } = {
    'redbus': 'https://www.redbus.in/',
    'abhibus': 'https://www.abhibus.com/',
    'confirmtkt': 'https://www.confirmtkt.com/',
    'irctc': 'https://www.irctc.co.in/nget/train-search',
    'ksrtc-kerala': 'https://www.keralartc.com/main.html'
};

const bookingServiceIcons: { [key: string]: React.ElementType } = {
    'redbus': Bus,
    'abhibus': Bus,
    'confirmtkt': TrainIcon,
    'irctc': TrainIcon,
    'ksrtc-kerala': Bus
};


export default function TransportPage() {
    const quickTransportOptions = PlaceHolderImages.filter(p => quickTransportToShow.includes(p.id));
    const bookingServices = PlaceHolderImages.filter(p => bookingServicesToShow.includes(p.id));
    const [searchResult, setSearchResult] = useState<RouteInfo | null>(null);
    const [noRouteFound, setNoRouteFound] = useState(false);

  const form = useForm<TransportSearchFormValues>({
    resolver: zodResolver(transportSearchSchema),
    defaultValues: {
      from: '',
      to: '',
      date: new Date(),
    },
  });

  function onSubmit(data: TransportSearchFormValues) {
    const from = data.from.toLowerCase().trim();
    const to = data.to.toLowerCase().trim();

    const foundRoute = transportRoutes.find(
      route => route.from.toLowerCase().includes(from) && route.to.toLowerCase().includes(to)
    );
    
    if (foundRoute) {
        setSearchResult(foundRoute);
        setNoRouteFound(false);
    } else {
        setSearchResult(null);
        setNoRouteFound(true);
    }
  }

  return (
    <div className="p-4 md:p-8">
      <Card className="mb-8">
        <CardHeader>
          <CardTitle className="font-headline text-3xl">Getting Around Kerala</CardTitle>
          <CardDescription>
            Plan your journey across Kerala, from long-distance travel to a quick ride across town.
          </CardDescription>
        </CardHeader>
      </Card>
      
      <Card className="mb-8">
        <CardHeader>
          <CardTitle>Plan Your Trip</CardTitle>
          <CardDescription>Find buses, trains, and flights for your journey.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-end">
                <div className="md:col-span-2">
                  <FormField
                    control={form.control}
                    name="from"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>From</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., Fort Kochi" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <div className="md:col-span-2">
                  <FormField
                    control={form.control}
                    name="to"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>To</FormLabel>
                        <FormControl>
                          <Input placeholder="e.g., Munnar" {...field} />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <div className="md:col-span-1">
                   <FormField
                    control={form.control}
                    name="date"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel>Date</FormLabel>
                        <Popover>
                            <PopoverTrigger asChild>
                                <FormControl>
                                <Button
                                    variant={"outline"}
                                    className={cn(
                                    "pl-3 text-left font-normal w-full justify-start",
                                    !field.value && "text-muted-foreground"
                                    )}
                                >
                                    {field.value ? (
                                    format(field.value, "PPP")
                                    ) : (
                                    <span>Pick a date</span>
                                    )}
                                    <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                                </Button>
                                </FormControl>
                            </PopoverTrigger>
                            <PopoverContent className="w-auto p-0" align="start">
                                <Calendar
                                mode="single"
                                selected={field.value}
                                onSelect={field.onChange}
                                disabled={(date) =>
                                    date < new Date(new Date().setHours(0,0,0,0))
                                }
                                initialFocus
                                />
                            </PopoverContent>
                        </Popover>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
              </div>
              <Button type="submit" className="w-full md:w-auto">Search</Button>
            </form>
          </Form>
        </CardContent>
      </Card>
      
      {searchResult && (
        <Card className="mb-8">
          <CardHeader>
            <CardTitle>Your Route: {searchResult.from} to {searchResult.to}</CardTitle>
            <div className="flex items-center gap-8 text-muted-foreground pt-2">
                <div className="flex items-center gap-2">
                    <Milestone />
                    <span>{searchResult.distance}</span>
                </div>
                <div className="flex items-center gap-2">
                    <Clock />
                    <span>{searchResult.duration}</span>
                </div>
            </div>
          </CardHeader>
          <CardContent>
             <h3 className="font-headline text-lg font-semibold mb-4">Book Your Tickets</h3>
             <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {bookingServices.map((service) => {
                    const Icon = bookingServiceIcons[service.id];
                    return (
                        <Link href={bookingServiceLinks[service.id]} target="_blank" rel="noopener noreferrer" key={service.id} className="h-full flex">
                             <Card className="h-full overflow-hidden group w-full hover:shadow-lg transition-shadow duration-300">
                                <CardContent className="p-4 flex items-center gap-4">
                                     <div className="relative h-16 w-16">
                                        <Image
                                            src={service.imageUrl}
                                            alt={service.description}
                                            fill
                                            className="object-contain"
                                            data-ai-hint={service.imageHint}
                                        />
                                    </div>
                                    <div>
                                        <CardTitle className="text-md font-headline mb-1 flex items-center">
                                            {Icon && <Icon className="mr-2" />}
                                            {service.id.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                                        </CardTitle>
                                        <Button variant="link" className="p-0 h-auto text-sm">
                                            Book Now <ArrowRight className="ml-1 h-4 w-4" />
                                        </Button>
                                    </div>
                                </CardContent>
                            </Card>
                        </Link>
                    )
                })}
            </div>
          </CardContent>
        </Card>
      )}

      {noRouteFound && (
          <Card className="mb-8">
              <CardContent className="p-6 text-center">
                  <p className="text-muted-foreground">Sorry, we couldn't find a direct route for that search. Please try different locations.</p>
              </CardContent>
          </Card>
      )}


      <div className="mt-12">
        <h2 className="text-2xl font-bold font-headline mb-4">Quick Local Travel</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {quickTransportOptions.map((option) => (
                <Link href={option.id.includes('uber') ? 'https://www.uber.com/in/en/' : option.id.includes('ola') ? 'https://www.olacabs.com/' : 'https://www.rapido.bike/'} target="_blank" rel="noopener noreferrer" key={option.id} className="h-full flex">
                    <Card className="h-full overflow-hidden group w-full hover:shadow-xl transition-shadow duration-300">
                        <CardHeader className="p-0">
                            <div className="relative h-40 w-full">
                                <Image
                                    src={option.imageUrl}
                                    alt={option.description}
                                    fill
                                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                                    data-ai-hint={option.imageHint}
                                />
                            </div>
                        </CardHeader>
                        <CardContent className="p-4">
                            <CardTitle className="text-xl font-headline mb-2 flex items-center">
                                {option.id.includes('rapido') ? <Bike className="mr-2"/> : <Car className="mr-2"/>}
                                {option.id.replace(/-/g, ' ').replace('kerala', '').replace(/\b\w/g, l => l.toUpperCase())}
                            </CardTitle>
                            <CardDescription className="text-sm">
                                {option.description}
                            </CardDescription>
                             <Button variant="link" className="p-0 h-auto mt-4">
                                Book Now <ArrowRight className="ml-1 h-4 w-4" />
                            </Button>
                        </CardContent>
                    </Card>
                </Link>
            ))}
        </div>
      </div>
    </div>
  );
}
