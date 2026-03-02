// src/ciphers/enigma.js

import { mod } from '../utils.js';

export function runEnigma(text, alphabet, k0, k1, k2, initPos, mode) {
    // 1. AUTO-CLEAN: Hapus spasi, koma, atau kurung kurawal
    alphabet = alphabet.toUpperCase().replace(/[^A-Z]/g, '');
    const keys = [
        k0.toUpperCase().replace(/[^A-Z]/g, ''),
        k1.toUpperCase().replace(/[^A-Z]/g, ''),
        k2.toUpperCase().replace(/[^A-Z]/g, '')
    ];
    initPos = parseInt(initPos) || 0;

    const N = alphabet.length;
    if (N === 0) throw new Error("Alphabet Base tidak boleh kosong. Ketik manual!");
    if (keys[0].length !== N || keys[1].length !== N || keys[2].length !== N) {
        throw new Error(`Panjang kunci rotor harus sama dengan alphabet (${N} huruf).`);
    }

    let result = '';
    
    // 2. Bersihkan Plaintext
    text = text.toUpperCase().replace(/[^A-Z]/g, '').split('').filter(c => alphabet.includes(c)).join('');

    // 3. Eksekusi Logika Rotor Bergantian
    for (let i = 0; i < text.length; i++) {
        let currentRotor = mod(initPos + i, 3); 
        let activeKey = keys[currentRotor];
        
        if (mode === 'encrypt') {
            let charIdx = alphabet.indexOf(text[i]);
            result += activeKey[charIdx];
        } else {
            let charIdx = activeKey.indexOf(text[i]);
            result += alphabet[charIdx];
        }
    }
    
    return result;
}