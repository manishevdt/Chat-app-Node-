//now we have to save theme non local stoarge that when ever page is loaded teheme applyes

import {create } from "zustand";

export const useThemeStore = create((set)=>({
   theme:localStorage.getItem("chat-theme") || "coffee",
   setTheme:(theme)=>{
    localStorage.setItem("chat-theme",theme);
    set({theme});
   },
}))