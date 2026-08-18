export const THEME_STORAGE_KEY = "template.theme";

export type Theme = "light" | "dark";

export function isTheme(value: string | undefined | null): value is Theme {
  return value === "light" || value === "dark";
}

/** Inline bootstrap: cookie/localStorage win; otherwise follow the device. */
export const THEME_BOOTSTRAP_SCRIPT = `(function(){try{var k=${JSON.stringify(THEME_STORAGE_KEY)};var s=null;var m=document.cookie.match(/(?:^|; )${THEME_STORAGE_KEY.replace(".", "\\.")}=(dark|light)/);if(m)s=m[1];if(s!=="dark"&&s!=="light"){try{s=localStorage.getItem(k);}catch(e){}}var t=s==="dark"||s==="light"?s:(window.matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light");document.documentElement.setAttribute("color-scheme",t);}catch(e){}})();`;
