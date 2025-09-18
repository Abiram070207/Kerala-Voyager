"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { WeatherWidget } from "@/components/WeatherWidget";
import { ExploreFeed } from "@/components/ExploreFeed";
import { motion } from "framer-motion";

export default function Home() {
  const [currentDate, setCurrentDate] = useState('');

  useEffect(() => {
    setCurrentDate(new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }));
  }, []);

  return (
    <div className="flex flex-col gap-8">
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="relative h-[40vh] md:h-[50vh] w-full flex items-center justify-center"
      >
        <Image
          src="https://picsum.photos/seed/10/1200/800"
          alt="Kerala backwaters hero image"
          fill
          style={{ objectFit: 'cover' }}
          className="z-0"
          data-ai-hint="kerala backwaters"
          priority
        />
        <div className="absolute inset-0 bg-black/50 z-10" />
        <div className="relative z-20 text-center text-white p-4">
            <h1 className="text-4xl md:text-5xl font-bold font-headline">
              Welcome to Kerala Voyager
            </h1>
            <p className="text-lg md:text-xl text-white/90 mt-2">{currentDate}</p>
        </div>
      </motion.div>

      <div className="p-4 md:p-8 mt-[-6rem] z-20 relative">
        <div className="flex justify-end mb-4">
             <WeatherWidget />
        </div>
       
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
        >
            <ExploreFeed />
        </motion.div>
      </div>
    </div>
  );
}
