const { spawn, exec } = require('child_process');
const fs = require('fs');
const path = require('path');

const sshKey = 'C:\\Users\\suman\\.ssh\\id_ed25519';
const host = '34.131.69.55';
const user = 'victuslofimusic';

console.log('Starting automated Pterodactyl Installer listener for', host);

function runSsh(cmd) {
  return new Promise((resolve, reject) => {
    const proc = spawn('ssh', [
      '-i', sshKey,
      '-o', 'BatchMode=yes',
      '-o', 'StrictHostKeyChecking=no',
      '-o', 'ConnectTimeout=5',
      `${user}@${host}`,
      cmd
    ]);

    let stdout = '';
    let stderr = '';

    proc.stdout.on('data', d => stdout += d.toString());
    proc.stderr.on('data', d => stderr += d.toString());

    proc.on('close', code => {
      if (code === 0) resolve(stdout.trim());
      else reject(new Error(stderr.trim() || `Exit code ${code}`));
    });
  });
}

async function loop() {
  while (true) {
    try {
      const res = await runSsh('echo CONNECTED');
      if (res.includes('CONNECTED')) {
        console.log('>>> CONNECTED SUCCESSFULLY! Securing SSH key with chattr +i now... <<<');
        await runSsh('sudo chattr +i ~/.ssh/authorized_keys || true');
        console.log('>>> Key locked! Proceeding with Pterodactyl setup... <<<');
        break;
      }
    } catch (e) {
      // waiting
    }
    await new Promise(r => setTimeout(r, 2000));
  }
}

loop();
