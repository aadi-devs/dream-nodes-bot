const { exec } = require('child_process');

function check() {
  exec('ssh -i C:\\Users\\suman\\.ssh\\id_ed25519 -o StrictHostKeyChecking=no -o ConnectTimeout=3 victuslofimusic@34.131.69.55 "echo SSH_CONNECTED_SUCCESS"', (err, stdout, stderr) => {
    if (stdout && stdout.includes('SSH_CONNECTED_SUCCESS')) {
      console.log('>>> VPS SSH ACCESS DETECTED! We are in! <<<');
      process.exit(0);
    } else {
      console.log('Awaiting SSH access... (Permission denied)');
    }
  });
}

check();
