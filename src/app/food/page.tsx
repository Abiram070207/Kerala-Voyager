
"use client";

import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { motion } from "framer-motion";
import Link from 'next/link';
import { ArrowRight, ChefHat, Loader2 } from 'lucide-react';
import React, { useState } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { ScrollArea } from '@/components/ui/scroll-area';
import { generateRecipe } from '@/ai/flows/ai-recipe-generator';
import { Skeleton } from '@/components/ui/skeleton';


const famousFoodsToShow = [
  'puttu-kadala',
  'appam-stew',
  'kerala-sadya',
  'malabar-biryani',
  'karimeen-pollichathu',
  'ela-sadya',
  'idiyappam-egg-curry'
];

const deliveryPlatformsToShow = [
    'swiggy',
    'zomato'
];

const deliveryPlatformLinks: { [key: string]: string } = {
    'swiggy': 'https://www.swiggy.com/',
    'zomato': 'https://www.zomato.com/'
};

const foodData: { [key: string]: { name: string } } = {
    'puttu-kadala': { name: 'Puttu & Kadala Curry'},
    'appam-stew': { name: 'Appam & Stew' },
    'kerala-sadya': { name: 'Kerala Sadya' },
    'malabar-biryani': { name: 'Malabar Biryani' },
    'karimeen-pollichathu': { name: 'Karimeen Pollichathu' },
    'ela-sadya': { name: 'Ela Sadya'},
    'idiyappam-egg-curry': { name: 'Idiyappam & Egg Curry' },
};


export default function FoodPage() {
    const famousFoods = PlaceHolderImages.filter(p => famousFoodsToShow.includes(p.id));
    const deliveryPlatforms = PlaceHolderImages.filter(p => deliveryPlatformsToShow.includes(p.id));
    const [isRecipeOpen, setIsRecipeOpen] = useState(false);
    const [currentRecipe, setCurrentRecipe] = useState<string | null>(null);
    const [currentDish, setCurrentDish] = useState<string | null>(null);
    const [isLoadingRecipe, setIsLoadingRecipe] = useState(false);

    const handleGetRecipe = async (dishId: string) => {
        const dishName = foodData[dishId]?.name;
        if (!dishName) return;

        setCurrentDish(dishName);
        setIsRecipeOpen(true);
        setIsLoadingRecipe(true);
        setCurrentRecipe(null);

        try {
            const result = await generateRecipe({ dishName });
            setCurrentRecipe(result.recipe);
        } catch (error) {
            console.error('Failed to generate recipe:', error);
            setCurrentRecipe('Sorry, we couldn\'t fetch the recipe at this moment. Please try again later.');
        } finally {
            setIsLoadingRecipe(false);
        }
    };
    
    const formatRecipe = (text: string) => {
        return text.split('\n').map((line, index) => {
        if (line.startsWith('### ')) {
            return <h3 key={index} className="text-xl font-headline font-bold mt-4 mb-2">{line.substring(4)}</h3>;
        }
        if (line.startsWith('**') && line.endsWith('**')) {
            return <h4 key={index} className="text-lg font-headline font-semibold mt-3 mb-1">{line.replace(/\*\*/g, '')}</h4>;
        }
        if (line.startsWith('* ')) {
            return <li key={index} className="ml-4 list-disc">{line.substring(2)}</li>;
        }
        return <p key={index} className="mb-2">{line}</p>;
        });
    };

  return (
    <div className="p-4 md:p-8">
      <Card className="mb-8 bg-card/80 backdrop-blur-sm">
        <CardHeader>
          <CardTitle className="font-headline text-3xl">Taste of Kerala</CardTitle>
          <CardDescription>
            Explore the rich and diverse culinary landscape of "God's Own Country".
          </CardDescription>
        </CardHeader>
      </Card>
      
       <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {famousFoods.map((food, index) => {
            const data = foodData[food.id];
            if (!data) return null;

            return (
            <motion.div
                key={food.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="h-full"
            >
                <Card className="h-full overflow-hidden group w-full flex flex-col">
                <CardHeader className="p-0">
                    <div className="relative h-48 w-full">
                    <Image
                        src={food.imageUrl}
                        alt={food.description}
                        fill
                        className="object-cover"
                        data-ai-hint={food.imageHint}
                    />
                    </div>
                </CardHeader>
                <CardContent className="p-4 flex-grow flex flex-col justify-between">
                    <div>
                        <CardTitle className="text-xl font-headline mb-2">
                            {data.name}
                        </CardTitle>
                        <CardDescription className="text-sm mb-4">
                            {food.description}
                        </CardDescription>
                    </div>
                    <Button onClick={() => handleGetRecipe(food.id)}>
                        <ChefHat className="mr-2 h-4 w-4" />
                        Learn How to Cook
                    </Button>
                </CardContent>
                </Card>
            </motion.div>
            )
        })}
      </div>

       <div className="mt-12">
            <h2 className="text-2xl font-bold font-headline mb-4 text-center">Feeling Hungry? Order Now!</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-2xl mx-auto">
                {deliveryPlatforms.map((platform) => (
                    <Link href={deliveryPlatformLinks[platform.id]} target="_blank" rel="noopener noreferrer" key={platform.id} className="h-full flex">
                        <Card className="h-full overflow-hidden group w-full hover:shadow-xl transition-shadow duration-300">
                            <CardHeader className="p-0">
                                <div className="relative h-40 w-full">
                                    <Image
                                        src={platform.imageUrl}
                                        alt={platform.description}
                                        fill
                                        className="object-cover transition-transform duration-300 group-hover:scale-105"
                                        data-ai-hint={platform.imageHint}
                                    />
                                </div>
                            </CardHeader>
                            <CardContent className="p-4">
                                <CardTitle className="text-xl font-headline mb-2 flex items-center">
                                    {platform.id.replace(/-/g, ' ').replace(/\b\w/g, l => l.toUpperCase())}
                                </CardTitle>
                                <CardDescription className="text-sm">
                                    {platform.description}
                                </CardDescription>
                                <Button variant="link" className="p-0 h-auto mt-4">
                                    Order Now <ArrowRight className="ml-1 h-4 w-4" />
                                </Button>
                            </CardContent>
                        </Card>
                    </Link>
                ))}
            </div>
      </div>

      <Dialog open={isRecipeOpen} onOpenChange={setIsRecipeOpen}>
        <DialogContent className="sm:max-w-2xl">
            <DialogHeader>
            <DialogTitle className="font-headline text-2xl">Recipe for {currentDish}</DialogTitle>
            <DialogDescription>
                Here's a simple recipe to make this delicious dish at home.
            </DialogDescription>
            </DialogHeader>
            <ScrollArea className="h-[60vh] pr-6">
                {isLoadingRecipe && (
                    <div className="space-y-4">
                        <Skeleton className="h-6 w-1/3" />
                        <Skeleton className="h-4 w-full" />
                        <Skeleton className="h-4 w-5/6" />
                        <div className="pt-4 space-y-2">
                            <Skeleton className="h-5 w-1/4" />
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-5/6" />
                        </div>
                        <div className="pt-4 space-y-2">
                            <Skeleton className="h-5 w-1/3" />
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-full" />
                            <Skeleton className="h-4 w-5/6" />
                        </div>
                    </div>
                )}
                {currentRecipe && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ duration: 0.5 }}
                        className="prose prose-sm max-w-none prose-p:text-foreground prose-li:text-foreground prose-strong:text-foreground prose-headings:text-foreground"
                    >
                        {formatRecipe(currentRecipe)}
                    </motion.div>
                )}
            </ScrollArea>
        </DialogContent>
      </Dialog>
    </div>
  );
}
