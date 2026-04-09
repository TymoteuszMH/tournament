import { inject } from "@angular/core";
import { DomSanitizer } from "@angular/platform-browser";

/**
 * Zamiana string na HTML
 * @param {string} text tekst do zamiany
 * @returns {SafeHtml} HTML
 */
export const stringToHTML = (text: string) => {
    const sanitizer = inject(DomSanitizer);
    return sanitizer.bypassSecurityTrustHtml(text.length > 100 ? text.slice(0, 100) + "..." : text)
}

/**
 * Losowa liczba z zakresu min - max
 * @param {number} min początek
 * @param {number} max koniec
 * @returns {number} losowa liczba całkowita
 */
export const randomIntFromInterval = (min: number, max: number):number => {
  return Math.floor(Math.random() * (max - min + 1) + min);
}

/**
 * Zmiana daty z daty na liczbę
 * @param date - data do zmiany
 * @param addDay - czy dodać dzień
 * @returns przetworzoną datę
 */
export const parseDate = (date: string, addDay:boolean = false) => {
  return addDay ? Date.parse(date)+86400000 : Date.parse(date)
}

export const scroll = (id: string) => {
  let el = document.getElementById(id);
  if(el){
    el.scrollIntoView({
      behavior: 'smooth',
      block: 'center'
    })
    el.focus();
    setTimeout(() => {
      el.blur()
    }, 1000)
  }
}
