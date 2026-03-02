# **CryptoDesk — Encrypt & Decrypt Tool**
A modern web-based application for encryption and decryption using various classical cryptography algorithms. This project features a clean, responsive UI with modular logic, designed to help users understand data security simulations.

## **Getting Started**
### 1.      Clone the Repository

```bash
git clone https://github.com/zynnrosd/cryptodesk.git
```


### 2.      Running the Application
Since this project utilizes JavaScript ES Modules, it must be served through a web server to function correctly (to avoid CORS policy restrictions).

**Option A: Using npx (Recommended)**

Run an instant local server without any installation:

```bash
cd cryptodesk
npx serve
```

**Option B: VS Code Live Server**

Right-click index.html and select "Open with Live Server".

## **Key Features**
- The application implements five core cryptographic algorithms with dynamic configuration panels:
- Vigenère Cipher: Polyalphabetic substitution using a custom keyword.
- Affine Cipher: Linear encryption based on Multiplier (A) and Shift (B) keys, with automatic coprimality validation.
- Playfair Cipher: Matrix-based encryption (5x5) that handles 'J' to 'I' conversion and double-letter padding.
- Hill Cipher: Matrix-based encryption supporting sizes from 2x2 to 5x5. It includes validation for the matrix determinant and modular inverse.
- Enigma Machine: A theoretical rotor machine simulation (Cascaded Substitution) using three customizable rotors.

## **User Experience**
- Bilingual Interface: The UI uses English labels with Indonesian descriptions and hints for better local accessibility.
- Real-time Character Counter: Dynamically counts input length as you type.
- Swap & Clear Data: Quickly swap results back to input for double-encryption or clear the workspace with one click.
- Copy to Clipboard: One-click results copying with visual success feedback.

## **Technical Stack**
- HTML5 & CSS3: Styled with CSS Variables, Grid, and Flexbox for a modern look.
- Vanilla JavaScript (ES6+): Modular logic implementation without external dependencies for maximum performance.

## **Author**
M. Azyan Naufan Rosada — 21120123140146 — Kriptografi A