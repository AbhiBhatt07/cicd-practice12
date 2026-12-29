
async function loadDashboard() {
  try {
    const healthResponse = await fetch('/health');
    const healthData = await healthResponse.json();

    document.getElementById('health').textContent =
      healthData.status.toUpperCase();

    document.getElementById('uptime').textContent =
      Math.floor(healthData.uptime) + ' sec';

    const appResponse = await fetch('/api');
    const appData = await appResponse.json();

    document.getElementById('version').textContent =
      appData.version;

  } catch (error) {
    document.getElementById('health').textContent = 'Offline';
    console.error(error);
  }
}

async function calculate() {
  const a = document.getElementById('num1').value;
  const b = document.getElementById('num2').value;

  if (a === '' || b === '') {
    document.getElementById('result').textContent =
      'Please enter both numbers';
    return;
  }

  try {
    const response = await fetch(
      `/api/add?a=${encodeURIComponent(a)}&b=${encodeURIComponent(b)}`
    );

    const data = await response.json();

    document.getElementById('result').textContent =
      response.ok ? `Result: ${data.result}` : data.error;

  } catch (error) {
    document.getElementById('result').textContent =
      'Unable to connect to server';
  }
}

loadDashboard();
