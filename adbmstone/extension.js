const vscode = require('vscode');
const { exec } = require('child_process');

function activate(context) {
    console.log('Extensión "adbmstone" activa');

    // Comando para listar y seleccionar dispositivos ADB
    const disposable = vscode.commands.registerCommand('adbDeviceList.showDevices', async function () {
        const devices = await getAdbDevices();

        if (devices.length === 0) {
            vscode.window.showInformationMessage("No hay dispositivos ADB conectados");
            return;
        }

        const items = devices.map(d => ({
            label: d.serial,      // mostrar solo serial
            description: d.serial, // usar serial también como descripción
            detail: d.serial
        }));

        const selection = await vscode.window.showQuickPick(items, {
            placeHolder: 'Selecciona un dispositivo ADB activo'
        });

        if (selection) {
            // Guardar dispositivo activo globalmente
            context.globalState.update('activeAdbDevice', selection.detail);

            vscode.window.showInformationMessage(
                `Dispositivo activo: ${selection.detail}`
            );
        }
    });

    // Comando que devuelve el dispositivo activo (para launch.json)
    const getDevice = vscode.commands.registerCommand('adbDeviceList.getActiveDevice', function () {
        return context.globalState.get('activeAdbDevice') || '';
    });

    context.subscriptions.push(disposable, getDevice);
}

// Función para obtener dispositivos ADB
async function getAdbDevices() {
    const output = await runCommand('adb devices');
    const lines = output.split('\n').slice(1).filter(l => l.trim() && !l.includes('offline'));
    const devices = [];

    for (const line of lines) {
        const serial = line.split('\t')[0];
        devices.push({ serial });
    }

    return devices;
}

// Ejecutar comando shell
function runCommand(cmd) {
    return new Promise((resolve) => {
        exec(cmd, (err, stdout) => {
            if (err) resolve('');
            else resolve(stdout);
        });
    });
}

function deactivate() {}

module.exports = { activate, deactivate };
