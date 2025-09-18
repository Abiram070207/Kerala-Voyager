
"use client";

import React, { createContext, useState, ReactNode } from 'react';
import { ThemeProvider } from 'next-themes';

export type UserProfile = {
  name: string;
  email: string;
  profilePicture: string;
};

type AppContextType = {
  user: UserProfile;
  setUser: React.Dispatch<React.SetStateAction<UserProfile>>;
};

const defaultUser: UserProfile = {
  name: 'ABIRAM R',
  email: 'abiram.r1010@gmail.com',
  profilePicture: 'https://picsum.photos/seed/701/200/200',
};

export const AppContext = createContext<AppContextType>({
  user: defaultUser,
  setUser: () => {},
});

export const AppProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<UserProfile>(defaultUser);

  return (
    <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
        <AppContext.Provider value={{ user, setUser }}>
            {children}
        </AppContext.Provider>
    </ThemeProvider>
  );
};
