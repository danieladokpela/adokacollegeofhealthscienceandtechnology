// system_report.js
const os = require('os');
const fs = require('fs').promises;
const path = require('path');
const si = require('systeminformation');

// Format uptime seconds -> "Hh Mm Ss"
function formatUptime(seconds) {
  const hrs = Math.floor(seconds / 3600);
  const mins = Math.floor((seconds % 3600) / 60);
  const secs = Math.floor(seconds % 60);
  return `${hrs}h ${mins}m ${secs}s`;
}

// Format bytes -> GB (2 decimals)
function bytesToGB(bytes) {
  return (bytes / (1024 ** 3)).toFixed(2);
}

async function gatherSystemInfo() {
  // Date/time
  const currentDateTime = new Date().toString();

  // Uptime
  const uptime = formatUptime(os.uptime());

  // Memory
  const totalMemoryGB = bytesToGB(os.totalmem());
  const freeMemoryGB = bytesToGB(os.freemem());

  // CPU
  const cpus = os.cpus();
  const cpuModel = cpus && cpus.length > 0 ? cpus[0].model : 'Unknown';
  const cpuCores = cpus ? cpus.length : 0;
  const loadAvg = os.loadavg().map(n => n.toFixed(2)).join(', '); // 1m,5m,15m

  // User home
  const homeDir = os.homedir();

  return {
    currentDateTime,
    uptime,
    totalMemoryGB,
    freeMemoryGB,
    cpuModel,
    cpuCores,
    loadAvg,
    homeDir
  };
}

async function gatherBatteryInfo() {
  try {
    const bat = await si.battery();

    // systeminformation returns fields like hasbattery, percent, ischarging
    if (!bat || bat.hasbattery === false) {
      return {
        hasBattery: false,
        percent: null,
        isCharging: null
      };
    }

    return {
      hasBattery: true,
      percent: typeof bat.percent === 'number' ? bat.percent : null,
      isCharging: typeof bat.ischarging === 'boolean' ? bat.ischarging : null
    };
  } catch (err) {
    // In case systeminformation fails on a platform
    return {
      hasBattery: false,
      percent: null,
      isCharging: null,
      error: err.message
    };
  }
}

async function writeReportFile(reportText) {
  const reportsDir = path.join(__dirname, 'reports');
  const filePath = path.join(reportsDir, 'system_report.txt');

  // ensure folder exists (recursive true ensures it won't fail if exists)
  await fs.mkdir(reportsDir, { recursive: true });

  // write file (utf8)
  await fs.writeFile(filePath, reportText, 'utf8');

  return filePath;
}

function buildReportText(sys, bat) {
  const lines = [];

  lines.push('======== SYSTEM REPORT ========');
  lines.push('');
  lines.push(`Date and Time: ${sys.currentDateTime}`);
  lines.push('');
  lines.push('----- SYSTEM INFORMATION -----');
  lines.push(`Uptime: ${sys.uptime}`);
  lines.push(`Total Memory: ${sys.totalMemoryGB} GB`);
  lines.push(`Free Memory: ${sys.freeMemoryGB} GB`);
  lines.push(`CPU Model: ${sys.cpuModel}`);
  lines.push(`CPU Cores: ${sys.cpuCores}`);
  lines.push(`CPU Load Average (1m, 5m, 15m): ${sys.loadAvg}`);
  lines.push(`User Home Directory: ${sys.homeDir}`);
  lines.push('');
  lines.push('----- BATTERY INFORMATION -----');
  if (!bat.hasBattery) {
    lines.push('Battery: Not detected on this system.');
    if (bat.error) lines.push(`(Battery check error: ${bat.error})`);
  } else {
    lines.push(`Battery Percentage: ${bat.percent !== null ? bat.percent + '%' : 'Unknown'}`);
    lines.push(`Charging Status: ${bat.isCharging === null ? 'Unknown' : (bat.isCharging ? 'Charging' : 'Not Charging')}`);
  }
  lines.push('');
  lines.push('================================');

  return lines.join('\n');
}

(async function main() {
  try {
    // Gather info
    const sysInfo = await gatherSystemInfo();
    const batInfo = await gatherBatteryInfo();

    // Build report
    const reportText = buildReportText(sysInfo, batInfo);

    // Show on console (optional: you can remove these console logs if you want only file output)
    console.log(reportText);

    // Write file
    const filePath = await writeReportFile(reportText);

    // Final success message
    console.log('\nSystem report generated successfully!');
    console.log(`Report saved to: ${filePath}`);
  } catch (err) {
    console.error('Error generating system report:', err);
    process.exitCode = 1;
  }
})();
