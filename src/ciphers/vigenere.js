import { mod, charToInt, intToChar, cleanStr } from '../utils.js';

export function runVigenere(text, key, mode) {
    key = cleanStr(key);
    if (!key) throw new Error("Kunci Vigenere tidak boleh kosong.");
    
    let result = '';
    for (let i = 0, j = 0; i < text.length; i++) {
        let p = charToInt(text[i]);
        let k = charToInt(key[j % key.length]);
        let c = mode === 'encrypt' ? mod(p + k, 26) : mod(p - k, 26);
        result += intToChar(c);
        j++;
    }
    return result;
}