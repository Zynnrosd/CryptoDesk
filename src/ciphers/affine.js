import { mod, gcd, modInverse, charToInt, intToChar } from '../utils.js';

export function runAffine(text, a, b, mode) {
    if (isNaN(a) || isNaN(b)) throw new Error("Nilai A dan B harus angka valid.");
    if (gcd(a, 26) !== 1) throw new Error(`Nilai A (${a}) tidak relatif prima dengan 26.`);
    
    const a_inv = modInverse(a, 26);
    let result = '';
    for (let i = 0; i < text.length; i++) {
        let p = charToInt(text[i]);
        let c = mode === 'encrypt' ? mod(a * p + b, 26) : mod(a_inv * (p - b), 26);
        result += intToChar(c);
    }
    return result;
}