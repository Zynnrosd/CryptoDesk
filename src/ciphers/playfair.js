import { mod, cleanStr } from '../utils.js';

export function runPlayfair(text, key, mode) {
    key = cleanStr(key).replace(/J/g, 'I');
    if (!key) throw new Error("Kunci Playfair tidak boleh kosong.");
   
    let matrixStr = '';
    for (let char of (key + "ABCDEFGHIKLMNOPQRSTUVWXYZ")) {
        if (!matrixStr.includes(char) && char !== 'J') matrixStr += char;
    }

    text = cleanStr(text).replace(/J/g, 'I');
   
    if (mode === 'encrypt') {
        let temp = '';
        for (let i = 0; i < text.length; i += 2) {
            temp += text[i];
            if (i + 1 < text.length) {
                if (text[i] === text[i+1]) { temp += 'X'; i--; }
                else { temp += text[i+1]; }
            }
        }
        if (temp.length % 2 !== 0) temp += 'X';
        text = temp;
    } else {

        if (text.length % 2 !== 0) throw new Error("Ciphertext Playfair harus memiliki jumlah huruf genap.");
    }

    let result = '';
    for (let i = 0; i < text.length; i += 2) {
        let r1 = Math.floor(matrixStr.indexOf(text[i]) / 5);
        let c1 = matrixStr.indexOf(text[i]) % 5;
        let r2 = Math.floor(matrixStr.indexOf(text[i+1]) / 5);
        let c2 = matrixStr.indexOf(text[i+1]) % 5;

        if (r1 === r2) {
            c1 = mode === 'encrypt' ? mod(c1 + 1, 5) : mod(c1 - 1, 5);
            c2 = mode === 'encrypt' ? mod(c2 + 1, 5) : mod(c2 - 1, 5);
        } else if (c1 === c2) {
            r1 = mode === 'encrypt' ? mod(r1 + 1, 5) : mod(r1 - 1, 5);
            r2 = mode === 'encrypt' ? mod(r2 + 1, 5) : mod(r2 - 1, 5);
        } else {
            let tempC = c1; c1 = c2; c2 = tempC;
        }
        result += matrixStr[r1 * 5 + c1] + matrixStr[r2 * 5 + c2];
    }
    return result;
}