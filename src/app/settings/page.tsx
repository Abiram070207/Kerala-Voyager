"use client";

import React, { useContext, useEffect, useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useTheme } from 'next-themes';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage, FormDescription } from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Switch } from '@/components/ui/switch';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { useToast } from '@/hooks/use-toast';
import { Label } from '@/components/ui/label';
import { AppContext, UserProfile } from '@/context/AppContext';

const profileFormSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  email: z.string().email('Please enter a valid email address.'),
  profilePicture: z.any().optional(),
});

type ProfileFormValues = z.infer<typeof profileFormSchema>;

const notificationsFormSchema = z.object({
  push: z.boolean(),
  email: z.boolean(),
  promotional: z.boolean(),
});

type NotificationsFormValues = z.infer<typeof notificationsFormSchema>;

export default function SettingsPage() {
  const { user, setUser } = useContext(AppContext);
  const { theme, setTheme } = useTheme();
  const { toast } = useToast();
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  const profileForm = useForm<ProfileFormValues>({
    resolver: zodResolver(profileFormSchema),
    defaultValues: {
      name: user.name,
      email: user.email,
    },
  });

  const notificationsForm = useForm<NotificationsFormValues>({
    defaultValues: {
      push: false,
      email: true,
      promotional: false,
    },
  });
  
  useEffect(() => {
    profileForm.reset({
      name: user.name,
      email: user.email,
    });
  }, [user, profileForm]);


  function onProfileSubmit(data: ProfileFormValues) {
    const reader = new FileReader();
    const file = data.profilePicture?.[0];
    
    let newProfile: UserProfile = { ...user, name: data.name, email: data.email };

    if (file) {
      reader.onloadend = () => {
        setUser({ ...newProfile, profilePicture: reader.result as string });
      };
      reader.readAsDataURL(file);
    } else {
        setUser(newProfile);
    }
    
    toast({
      title: 'Profile Updated',
      description: 'Your profile information has been saved.',
    });
  }

  function onNotificationsSubmit(data: NotificationsFormValues) {
    toast({
      title: 'Notification Settings Updated',
      description: 'Your notification preferences have been saved.',
    });
  }

  if (!mounted) {
    return null; // Avoids hydration mismatch
  }

  return (
    <div className="p-4 md:p-8 space-y-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Settings</h1>
        <p className="text-muted-foreground">Manage your account and app preferences.</p>
      </div>
      
      <Card>
        <CardHeader>
          <CardTitle>Profile Information</CardTitle>
          <CardDescription>Update your personal details here.</CardDescription>
        </CardHeader>
        <CardContent>
          <Form {...profileForm}>
            <form onSubmit={profileForm.handleSubmit(onProfileSubmit)} className="space-y-6">
              <FormField
                control={profileForm.control}
                name="name"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Full Name</FormLabel>
                    <FormControl>
                      <Input placeholder="Your Name" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={profileForm.control}
                name="email"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Email Address</FormLabel>
                    <FormControl>
                      <Input type="email" placeholder="your@email.com" {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
               <FormField
                control={profileForm.control}
                name="profilePicture"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Profile Picture</FormLabel>
                    <FormControl>
                      <Input type="file" accept="image/png, image/jpeg" {...profileForm.register("profilePicture")} />
                    </FormControl>
                    <FormDescription>Upload a new profile image (PNG, JPG).</FormDescription>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit">Save Changes</Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Theme</CardTitle>
          <CardDescription>Customize the look and feel of the app.</CardDescription>
        </CardHeader>
        <CardContent>
            <RadioGroup defaultValue={theme} onValueChange={(value) => setTheme(value)}>
                <div className="flex items-center space-x-2">
                    <RadioGroupItem value="light" id="light" />
                    <Label htmlFor="light">Light</Label>
                </div>
                <div className="flex items-center space-x-2">
                    <RadioGroupItem value="dark" id="dark" />
                    <Label htmlFor="dark">Dark</_Label>
                </div>
                 <div className="flex items-center space-x-2">
                    <RadioGroupItem value="system" id="system" />
                    <Label htmlFor="system">System</Label>
                </div>
            </RadioGroup>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle>Notifications</CardTitle>
          <CardDescription>Manage how you receive alerts from us.</CardDescription>
        </CardHeader>
        <CardContent>
           <Form {...notificationsForm}>
            <form onSubmit={notificationsForm.handleSubmit(onNotificationsSubmit)} className="space-y-4">
              <FormField
                  control={notificationsForm.control}
                  name="push"
                  render={({ field }) => (
                    <FormItem className="flex items-center justify-between p-2 rounded-md border">
                        <div>
                            <FormLabel>Push Notifications</FormLabel>
                            <FormDescription>Receive real-time alerts on your device.</FormDescription>
                        </div>
                        <FormControl>
                            <Switch checked={field.value} onCheckedChange={field.onChange} />
                        </FormControl>
                    </FormItem>
                  )}
              />
              <FormField
                  control={notificationsForm.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem className="flex items-center justify-between p-2 rounded-md border">
                        <div>
                            <FormLabel>Email Notifications</FormLabel>
                            <FormDescription>Get important updates in your inbox.</FormDescription>
                        </div>
                         <FormControl>
                            <Switch checked={field.value} onCheckedChange={field.onChange} />
                        </FormControl>
                    </FormItem>
                  )}
              />
               <FormField
                  control={notificationsForm.control}
                  name="promotional"
                  render={({ field }) => (
                    <FormItem className="flex items-center justify-between p-2 rounded-md border">
                        <div>
                            <FormLabel>Promotional Offers</FormLabel>
                            <FormDescription>Receive news about special deals.</FormDescription>
                        </div>
                         <FormControl>
                            <Switch checked={field.value} onCheckedChange={field.onChange} />
                        </FormControl>
                    </FormItem>
                  )}
              />
              <Button type="submit">Save Notification Settings</Button>
            </form>
          </Form>
        </CardContent>
      </Card>
    </div>
  );
}
