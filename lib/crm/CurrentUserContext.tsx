"use client";

import { createContext, useContext } from "react";

export type CurrentUser = { name: string; isAdmin: boolean; allowedSources: string[] | null };

const CurrentUserContext = createContext<CurrentUser | null>(null);

export function CurrentUserProvider({
  value,
  children,
}: {
  value: CurrentUser;
  children: React.ReactNode;
}) {
  return <CurrentUserContext.Provider value={value}>{children}</CurrentUserContext.Provider>;
}

export function useCurrentUser(): CurrentUser {
  const user = useContext(CurrentUserContext);
  if (!user) {
    throw new Error("useCurrentUser must be used within a CurrentUserProvider");
  }
  return user;
}
