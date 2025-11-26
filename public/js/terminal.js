// Terminal command handler
const output = document.getElementById('output');
const commandInput = document.getElementById('commandInput');
let commandHistory = [];
let historyIndex = -1;

// XOR encoded fragment - each char of "MKULTRA" XOR with 11
// Encoded value: XOR each char of "MKULTRA" with integer 11
// M(77)^11=70, K(75)^11=64, U(85)^11=94, L(76)^11=71, T(84)^11=95, R(82)^11=89, A(65)^11=74
const fragment1Encoded = [70, 64, 94, 71, 95, 89, 74];

// Decode function
function decodeFragment1() {
    const decoded = fragment1Encoded.map(code => String.fromCharCode(code ^ 11)).join('');
    return decoded;
}

// Typewriter effect for output
function typewriter(text, element, callback) {
    let index = 0;
    element.textContent = '';
    
    function type() {
        if (index < text.length) {
            element.textContent += text[index];
            index++;
            setTimeout(type, 30);
        } else if (callback) {
            callback();
        }
    }
    type();
}

// Add output line
function addOutputLine(content, className = 'output-text') {
    const line = document.createElement('div');
    line.className = 'terminal-line';
    const span = document.createElement('span');
    span.className = className;
    line.appendChild(span);
    output.appendChild(line);
    
    typewriter(content, span);
    output.scrollTop = output.scrollHeight;
}

// Commands
const commands = {
    help: () => {
        addOutputLine('Available commands:', 'info-text');
        addOutputLine('  help          - Show this help message');
        addOutputLine('  whoami        - Display current user identity');
        addOutputLine('  scan          - Scan for anomalies');
        addOutputLine('  dir           - List directory contents');
        addOutputLine('  clear         - Clear terminal screen');
        addOutputLine('  open-gate     - Attempt to open the gate (requires key)');
        addOutputLine('  vecna         - ??? (unknown command)');
    },
    
    whoami: () => {
        addOutputLine('Unknown Entity Detected', 'warning-text');
        addOutputLine('Identity: Classified', 'output-text');
        addOutputLine('Access Level: Unauthorized', 'error-text');
    },
    
    scan: () => {
        const messages = [
            'Scanning...',
            'Detecting anomalies...',
            'Signal interference detected',
            'Multidimensional breach detected',
            'Reality distortion field active',
            'Unknown frequency: 11.0 MHz',
            'Scan complete. Anomalies found.'
        ];
        
        messages.forEach((msg, idx) => {
            setTimeout(() => {
                addOutputLine(msg, idx % 2 === 0 ? 'info-text' : 'warning-text');
            }, idx * 300);
        });
    },
    
    dir: () => {
        addOutputLine('Directory contents:', 'info-text');
        addOutputLine('  [FILE] classified_001.dat');
        addOutputLine('  [FILE] experiment_logs.txt');
        addOutputLine('  [DIR]  archive/');
        addOutputLine('  [FILE] gate_protocol.txt');
        addOutputLine('  [FILE] encrypted_key.bin');
        addOutputLine('');
        addOutputLine('Access denied to most files. Security clearance required.', 'error-text');
    },
    
    clear: () => {
        output.innerHTML = '';
        addOutputLine('Terminal cleared.', 'info-text');
    },
    
    vecna: () => {
        addOutputLine('First key fragment buried in scrambled matrix', 'warning-text');
        addOutputLine('The mind needs decoding...', 'output-text');
        addOutputLine('Look deeper into the source...', 'info-text');
        
        // Decode and reveal fragment 1
        setTimeout(() => {
            const fragment1 = decodeFragment1();
            addOutputLine(`Fragment 1 decoded: ${fragment1}`, 'warning-text');
        }, 1000);
    },
    
    'open-gate': (args) => {
        if (!args || args.trim() === '') {
            addOutputLine('Usage: open-gate <key>', 'error-text');
            addOutputLine('Combine the fragments you discover to form the complete key.', 'info-text');
            return;
        }
        
        const key = args.trim();
        addOutputLine(`Attempting to open gate with key: ${key}...`, 'info-text');
        
        // Make request to /admin endpoint
        fetch('/admin', {
            method: 'GET',
            headers: {
                'X-ACCESS': key
            }
        })
        .then(response => response.json())
        .then(data => {
            if (data.flag) {
                // Success! Show flag
                addOutputLine('ACCESS GRANTED', 'info-text');
                addOutputLine('Gate opening...', 'info-text');
                
                setTimeout(() => {
                    // Create tunnel effect
                    const tunnel = document.createElement('div');
                    tunnel.className = 'tunnel-effect';
                    document.body.appendChild(tunnel);
                    
                    setTimeout(() => {
                        tunnel.remove();
                        
                        // Show flag display
                        const flagDiv = document.createElement('div');
                        flagDiv.className = 'flag-display';
                        flagDiv.innerHTML = `
                            <h2>ACCESS GRANTED</h2>
                            <p>${data.flag}</p>
                            <p style="margin-top: 10px; font-size: 0.9rem; color: #00ffff;">${data.message}</p>
                        `;
                        document.body.appendChild(flagDiv);
                        
                        setTimeout(() => {
                            addOutputLine(`FLAG: ${data.flag}`, 'info-text');
                        }, 500);
                    }, 2000);
                }, 1000);
            } else {
                addOutputLine('ACCESS DENIED', 'error-text');
                addOutputLine(data.message || 'Wrong key. Terminal security protocol engaged.', 'error-text');
            }
        })
        .catch(error => {
            addOutputLine('Connection error. Unable to verify key.', 'error-text');
            console.error('Error:', error);
        });
    }
};

// Parse and execute command
function executeCommand(input) {
    const trimmed = input.trim();
    if (!trimmed) return;
    
    // Add command to output
    const cmdLine = document.createElement('div');
    cmdLine.className = 'terminal-line';
    cmdLine.innerHTML = `<span class="prompt">hawkins@lab:~$</span> <span class="output-text">${trimmed}</span>`;
    output.appendChild(cmdLine);
    
    const parts = trimmed.split(' ');
    const command = parts[0].toLowerCase();
    const args = parts.slice(1).join(' ');
    
    // Handle command
    if (commands[command]) {
        commands[command](args);
    } else {
        addOutputLine(`Command not found: ${command}`, 'error-text');
        addOutputLine('Type "help" for available commands.', 'info-text');
    }
    
    output.scrollTop = output.scrollHeight;
}

// Input handling
commandInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
        const command = commandInput.value;
        commandHistory.push(command);
        historyIndex = commandHistory.length;
        executeCommand(command);
        commandInput.value = '';
    } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        if (historyIndex > 0) {
            historyIndex--;
            commandInput.value = commandHistory[historyIndex];
        }
    } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        if (historyIndex < commandHistory.length - 1) {
            historyIndex++;
            commandInput.value = commandHistory[historyIndex];
        } else {
            historyIndex = commandHistory.length;
            commandInput.value = '';
        }
    }
});

// Focus input on load
window.addEventListener('load', () => {
    commandInput.focus();
});

// Keep input focused when clicking terminal
document.addEventListener('click', () => {
    commandInput.focus();
});

