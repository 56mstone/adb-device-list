const vscode = require('vscode');
const { exec } = require('child_process');

function activate(context) {
    let disposable = vscode.commands.registerCommand('adbDeviceList.showDevices', () => {
        getAdbDevices().then(devices => {
            if (devices.length === 0) {
                vscode.window.showInformationMessage("No hay dispositivos ADB conectados");
            } else {
                const list = devices.map(d => `${d.name} — ${d.ip || 'Sin IP'}`).join('\n');
                vscode.window.showQuickPick(devices.map(d => `${d.name} (${d.serial}) — ${d.ip || 'Sin IP'}`), {
                    placeHolder: 'Selecciona un dispositivo'
                });
                vscode.window.showInformationMessage(list);
            }
        });
    });

    context.subscriptions.push(disposable);
}

async function getAdbDevices() {
    const output = await runCommand('adb devices');
    const lines = output.split('\n').slice(1).filter(line => line.trim() !== '');
    const devices = [];

    for (const line of lines) {
        const serial = line.split('\t')[0];
        const name = await runCommand(`adb -s ${serial} shell getprop ro.product.model`).then(s => s.trim());
        const ip = await runCommand(`adb -s ${serial} shell ip -f inet addr show wlan0`)
            .then(s => {
                const match = s.match(/inet\s+(\d+\.\d+\.\d+\.\d+)/);
                return match ? match[1] : null;
            });
        devices.push({ serial, name, ip });
    }
    return devices;
}

function runCommand(cmd) {
    return new Promise((resolve, reject) => {
        exec(cmd, (error, stdout, stderr) => {
            if (error) {
                resolve('');
                return;
            }
            resolve(stdout);
        });
    });
}

function deactivate() {}

module.exports = {
    activate,
    deactivate
};
