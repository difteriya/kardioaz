"use client";
import { createContext, useContext } from "react";
import type { Messages } from "@/lib/i18n-tree";
const Context = createContext<{ locale: string; messages: Messages }>({ locale: "az", messages: {} });
export const LocaleProvider = Context.Provider;
export const useLocale = () => useContext(Context);
