const { exec } = require('child_process');

const sshKey = 'C:\\Users\\suman\\.ssh\\id_ed25519';
const host = '34.131.69.55';
const user = 'victuslofimusic';

const remoteScript = `
echo 'DreamNodes2026!' | sudo -S sh -c 'echo "victuslofimusic ALL=(ALL) NOPASSWD:ALL" > /etc/sudoers.d/victuslofimusic'
sudo chmod 440 /etc/sudoers.d/victuslofimusic
sudo whoami
`;

const cmd = `ssh -i ${sshKey} -o BatchMode=yes -o StrictHostKeyChecking=no ${user}@${host} "${remoteScript.trim().replace(/\n/g, ' && ')}"`;

exec(cmd, (err, stdout, stderr) => {
  if (err) console.error('Error:', err);
  console.log('STDOUT:', stdout);
  console.log('STDERR:', stderr);
});
