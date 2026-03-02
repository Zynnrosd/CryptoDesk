import { cleanStr } from './utils.js';
import { runVigenere } from './ciphers/vigenere.js';
import { runAffine } from './ciphers/affine.js';
import { runPlayfair } from './ciphers/playfair.js';
import { runHill } from './ciphers/hill.js';
import { runEnigma } from './ciphers/enigma.js';

const $ = id => document.getElementById(id);
let currentCipher = 'vigenere';

// 1. Render Hill Dinamis
function renderHillGrid() {
    const size = parseInt($('hill-size').value) || 2;
    const container = $('hill-matrix-container');
    
    if (container.children.length === size * size) return;

    container.style.gridTemplateColumns = `repeat(${size}, 1fr)`;
    
    let htmlBuilder = ''; 
    for (let i = 0; i < size * size; i++) {
        htmlBuilder += `<input type="number" class="hill-val" placeholder="K${Math.floor(i/size)+1}${i%size+1}" style="padding: 0.75rem 1rem; border: 1px solid var(--border-input); border-radius: 8px; font-family: 'Space Mono', monospace; font-size: 0.9rem; font-weight: 600; text-align: center; width: 100%; outline: none; transition: border-color 0.2s;">`;
    }
    
    container.innerHTML = htmlBuilder;
}

if ($('hill-size')) {
    $('hill-size').addEventListener('change', () => {
        $('hill-matrix-container').innerHTML = ''; 
        renderHillGrid();
    });
    renderHillGrid();
}

// 2. Logic Tab Dinamis
document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        document.querySelectorAll('.key-panel').forEach(p => p.classList.remove('active'));
        
        btn.classList.add('active');
        currentCipher = btn.dataset.cipher;
        $(`key-${currentCipher}`).classList.add('active');
        $('error-msg').style.display = 'none';

        if(currentCipher === 'hill') renderHillGrid();
    });
});

function showError(msg) {
    const el = $('error-msg');
    el.textContent = msg;
    el.style.display = 'block';
    setTimeout(() => el.style.display = 'none', 4000);
}

$('inputText').addEventListener('input', () => {
    const count = cleanStr($('inputText').value).length;
    $('input-count').textContent = `${count} characters`;
});

// 3. Pusat Komputasi
async function handleCrypto(mode) {
    $('error-msg').style.display = 'none';
    const text = cleanStr($('inputText').value);
    
    if (!text) { showError('Data teks tidak boleh kosong!'); return; }

    const bar = $('processing-bar');
    const badge = $('result-badge');
    bar.style.width = '0%';
    badge.classList.remove('show');
    bar.style.width = '60%';

    await new Promise(r => setTimeout(r, 120));

    try {
        let output = '';

        if (currentCipher === 'vigenere') {
            output = runVigenere(text, $('vig-key').value, mode);
        } else if (currentCipher === 'affine') {
            const a = parseInt($('aff-a').value);
            const b = parseInt($('aff-b').value);
           if (isNaN(a) || isNaN(b)) {
            showError('Key A dan B harus berupa angka!');
            return;
        }
        output = runAffine(text, a, b, mode);
        } else if (currentCipher === 'playfair') {
            output = runPlayfair(text, $('pf-key').value, mode);
        } else if (currentCipher === 'hill') {
            const size = parseInt($('hill-size').value);
            const flatMatrix = Array.from(document.querySelectorAll('.hill-val'))
            .map(inp => parseInt(inp.value));
            if (flatMatrix.some(v => isNaN(v))) {
                showError('Semua elemen matriks harus diisi angka!');
                return;
            }

output = runHill(text, flatMatrix, size, mode);
        } else if (currentCipher === 'enigma') {
            output = runEnigma(
                text, 
                $('sr-alpha').value, 
                $('sr-k0').value, 
                $('sr-k1').value, 
                $('sr-k2').value, 
                 parseInt($('sr-pos').value) || 0,
                 mode
                );
        }

        bar.style.width = '100%';
        await new Promise(r => setTimeout(r, 150));

        $('outputText').value = output;
        
        $('outputText').classList.remove('output-animate');
        void $('outputText').offsetWidth; 
        $('outputText').classList.add('output-animate');
        
        badge.classList.add('show');
        bar.style.width = '0%';
    } catch (e) {
        bar.style.width = '0%';
        showError(typeof e === 'string' ? e : e.message);
    }
}

// 4. Tombol Aksi
$('btn-encrypt').addEventListener('click', () => handleCrypto('encrypt'));
$('btn-decrypt').addEventListener('click', () => handleCrypto('decrypt'));

$('btn-swap').addEventListener('click', () => {
    const tmp = $('inputText').value;
    $('inputText').value = $('outputText').value;
    $('outputText').value = tmp;
    
    const count = cleanStr($('inputText').value).length;
    $('input-count').textContent = `${count} characters`;
    $('result-badge').classList.remove('show');
    $('error-msg').style.display = 'none';
});

$('btn-clear').addEventListener('click', () => {
    $('inputText').value = '';
    $('outputText').value = '';
    $('input-count').textContent = '0 characters';
    $('result-badge').classList.remove('show');
    $('processing-bar').style.width = '0%';
    $('error-msg').style.display = 'none';
});

// 5. Tombol Salin Hasil
if($('btn-copy-icon')) {
    $('btn-copy-icon').addEventListener('click', async () => {
        const textToCopy = $('outputText').value;
        if (!textToCopy) return; 
        
        try {
            await navigator.clipboard.writeText(textToCopy);
            const btn = $('btn-copy-icon');
            const originalSVG = btn.innerHTML;
            
            btn.innerHTML = `<svg viewBox="0 0 24 24" width="16" height="16" stroke="#10b981" stroke-width="2" fill="none" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"></polyline></svg>`;
            btn.style.color = '#10b981';
            btn.style.borderColor = '#10b981';
           
            setTimeout(() => { 
                btn.innerHTML = originalSVG; 
                btn.style.color = '';
                btn.style.borderColor = '';
            }, 1500);
        } catch (err) {
            console.error('Gagal menyalin:', err);
        }
    });
}