// src/ciphers/enigma.js
import { mod } from '../utils.js';

export function runEnigma(text, alphabet, k0, k1, k2, initPos, mode) {
    alphabet = alphabet.toUpperCase();
    k0 = k0.toUpperCase();
    k1 = k1.toUpperCase();
    k2 = k2.toUpperCase();
    initPos = parseInt(initPos) || 0;

    const N = alphabet.length;
    if (N === 0) throw new Error("Alphabet tidak boleh kosong.");
    if (k0.length !== N || k1.length !== N || k2.length !== N) {
        throw new Error(`Panjang kunci rotor (K0, K1, K2) harus sama dengan panjang alphabet (${N} huruf).`);
    }

    let result = '';
    
    text = text.toUpperCase().split('').filter(c => alphabet.includes(c)).join('');

    for (let i = 0; i < text.length; i++) {
        
        let p1 = mod(initPos + i, N);           
        let p2 = mod(Math.floor((initPos + i) / N), N);   
        let p3 = mod(Math.floor((initPos + i) / (N * N)), N);
        let charIdx = alphabet.indexOf(text[i]);

        if (mode === 'encrypt') {
           
            let y1 = mod(alphabet.indexOf(k0[mod(charIdx + p1, N)]) - p1, N);
            let y2 = mod(alphabet.indexOf(k1[mod(y1 + p2, N)]) - p2, N);
            let y3 = mod(alphabet.indexOf(k2[mod(y2 + p3, N)]) - p3, N);
            result += alphabet[y3];
        } else {
           
            let y2 = mod(k2.indexOf(alphabet[mod(charIdx + p3, N)]) - p3, N);
            let y1 = mod(k1.indexOf(alphabet[mod(y2 + p2, N)]) - p2, N);
            let x  = mod(k0.indexOf(alphabet[mod(y1 + p1, N)]) - p1, N);
            result += alphabet[x];
        }
    }
    return result;
}