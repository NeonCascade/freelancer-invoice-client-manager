export const $ = selector => document.querySelector(selector);
export const $$ = selector => [...document.querySelectorAll(selector)];
export const uuid = () => Date.now().toString(36) + Math.random().toString(36).substring(2);