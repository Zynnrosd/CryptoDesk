// src/utils.js

export const A_CODE = 65;

export const mod = (n, m) => ((n % m) + m) % m;
export const charToInt = (c) => c.charCodeAt(0) - A_CODE;
export const intToChar = (n) => String.fromCharCode(mod(n, 26) + A_CODE);
export const cleanStr = (str) => str.toUpperCase().replace(/[^A-Z]/g, '');

export function gcd(a, b) {
    return b === 0 ? a : gcd(b, a % b);
}

export function modInverse(a, m) {
    a = mod(a, m);
    for (let x = 1; x < m; x++) {
        if (mod(a * x, m) === 1) return x;
    }
    return -1;
}