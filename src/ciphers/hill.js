// src/ciphers/hill.js

import { mod, gcd, modInverse, charToInt, intToChar } from '../utils.js';

function getDeterminant(matrix) {
    const n = matrix.length;
    if (n === 1) return matrix[0][0];
    if (n === 2) return matrix[0][0] * matrix[1][1] - matrix[0][1] * matrix[1][0];
    let det = 0;
    for (let c = 0; c < n; c++) {
        const minor = matrix.slice(1).map(row => row.filter((_, j) => j !== c));
        det += Math.pow(-1, c) * matrix[0][c] * getDeterminant(minor);
    }
    return det;
}

function getAdjugate(matrix) {
    const n = matrix.length;
    if (n === 1) return [[1]];
    const adj = Array(n).fill(0).map(() => Array(n).fill(0));
    for (let i = 0; i < n; i++) {
        for (let j = 0; j < n; j++) {
            const minor = matrix.filter((_, r) => r !== i).map(row => row.filter((_, c) => c !== j));
            adj[j][i] = Math.pow(-1, i + j) * getDeterminant(minor);
        }
    }
    return adj;
}

export function runHill(text, flatMatrix, size, mode) {
    if (flatMatrix.some(isNaN)) throw new Error("Semua kotak matriks harus diisi angka!");
    
    const matrix = [];
    for (let i = 0; i < size; i++) {
        matrix.push(flatMatrix.slice(i * size, (i + 1) * size));
    }

    const det = mod(getDeterminant(matrix), 26);
    if (gcd(det, 26) !== 1) throw new Error(`Determinan matriks (${det}) tidak memiliki invers modulo 26.`);

    let activeMatrix = matrix;
    
    if (mode === 'decrypt') {
        const detInv = modInverse(det, 26);
        const adj = getAdjugate(matrix);
        activeMatrix = adj.map(row => row.map(val => mod(val * detInv, 26)));
    }

    let t = text;
    while (t.length % size !== 0) t += 'X';

    let result = '';
    
    for (let i = 0; i < t.length; i += size) {
        const vector = t.slice(i, i + size).split('').map(c => charToInt(c));
        
        for (let r = 0; r < size; r++) {
            let sum = 0;
            for (let c = 0; c < size; c++) {
                sum += activeMatrix[r][c] * vector[c];
            }
            result += intToChar(mod(sum, 26));
        }
    }
    
    return result;
}