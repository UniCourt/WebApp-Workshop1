interface SystemMetrics {
  cpuUsage: number;
  memoryUsage: number;
  activeContainers: number;
  apiRequests: number;
}

// 1. Initial State
const state: SystemMetrics = {
  cpuUsage: 24,
  memoryUsage: 48,
  activeContainers: 4,
  apiRequests: 1240,
};

// 2. Render Template
const app = document.querySelector<HTMLDivElement>('#app')!;
app.innerHTML = `
  <div class="dashboard-container">
    <header>
      <div class="header-title">
        <h1>Cloud & Docker Workspace</h1>
        <p>Realtime Application & Environment Monitor</p>
      </div>
      <div class="status-badge">● DOCKER ACTIVE (PORT 5173)</div>
    </header>

    <!-- Metrics Cards -->
    <section class="metrics-grid">
      <div class="metric-card">
        <div class="metric-label">CPU Utilization</div>
        <div class="metric-value" id="cpu-value">${state.cpuUsage}%</div>
        <div class="progress-bar-bg">
          <div class="progress-bar-fill" id="cpu-bar" style="width: ${state.cpuUsage}%;"></div>
        </div>
      </div>

      <div class="metric-card">
        <div class="metric-label">RAM Allocated</div>
        <div class="metric-value" id="mem-value">${state.memoryUsage}%</div>
        <div class="progress-bar-bg">
          <div class="progress-bar-fill" id="mem-bar" style="width: ${state.memoryUsage}%;"></div>
        </div>
      </div>

      <div class="metric-card">
        <div class="metric-label">Running Containers</div>
        <div class="metric-value" id="container-value">${state.activeContainers}</div>
        <p style="font-size: 0.75rem; color: var(--text-secondary);">Nginx, App, Redis, Postgres</p>
      </div>

      <div class="metric-card">
        <div class="metric-label">API Invocations</div>
        <div class="metric-value" id="requests-value">${state.apiRequests}</div>
        <p style="font-size: 0.75rem; color: var(--text-secondary);">+12 req / sec avg</p>
      </div>
    </section>

    <!-- Main Grid Panels -->
    <div class="main-grid">
      <!-- Control Panel -->
      <section class="panel">
        <h2>Cluster Operations</h2>
        <p style="font-size: 0.85rem; color: var(--text-secondary);">
          Trigger asynchronous workflows and observe response telemetry.
        </p>
        <div class="actions-container">
          <button id="btn-scale">Scale +1 Pod</button>
          <button id="btn-fetch" class="btn-secondary">Test Async Request</button>
          <button id="btn-simulate" class="btn-secondary">Simulate CPU Spike</button>
          <button id="btn-clear" class="btn-danger">Clear Console</button>
        </div>
      </section>

      <!-- Log Terminal -->
      <section class="panel">
        <h2>Live System Logs</h2>
        <div class="terminal-box" id="terminal">
          <div class="log-entry info">[SYSTEM] Vite development server connected.</div>
          <div class="log-entry success">[DOCKER] Container vite-ts-app ready on 0.0.0.0:5173</div>
        </div>
      </section>
    </div>
  </div>
`;

// 3. Helper: Logging Function
function addLog(message: string, type: 'info' | 'success' | 'warning' | 'error' = 'info') {
  const terminal = document.getElementById('terminal')!;
  const timestamp = new Date().toLocaleTimeString();
  const entry = document.createElement('div');
  entry.className = `log-entry ${type}`;
  entry.textContent = `[${timestamp}] ${message}`;
  terminal.appendChild(entry);
  terminal.scrollTop = terminal.scrollHeight;
}

// 4. Interactive Event Handlers
document.getElementById('btn-scale')?.addEventListener('click', () => {
  state.activeContainers += 1;
  document.getElementById('container-value')!.textContent = state.activeContainers.toString();
  addLog(`Container scaled up. Active instances: ${state.activeContainers}`, 'success');
});

document.getElementById('btn-fetch')?.addEventListener('click', async () => {
  addLog('Dispatching asynchronous API request...', 'info');
  try {
    const res = await fetch('https://jsonplaceholder.typicode.com/todos/1');
    const data = await res.json();
    state.apiRequests += 1;
    document.getElementById('requests-value')!.textContent = state.apiRequests.toString();
    addLog(`Async response received: "${data.title}"`, 'success');
  } catch (err: any) {
    addLog(`Async fetch failed: ${err.message}`, 'error');
  }
});

document.getElementById('btn-simulate')?.addEventListener('click', () => {
  const spike = Math.floor(Math.random() * 40) + 50;
  state.cpuUsage = spike;
  document.getElementById('cpu-value')!.textContent = `${state.cpuUsage}%`;
  document.getElementById('cpu-bar')!.style.width = `${state.cpuUsage}%`;
  addLog(`High load alert: CPU spiked to ${state.cpuUsage}%`, 'warning');
});

document.getElementById('btn-clear')?.addEventListener('click', () => {
  const terminal = document.getElementById('terminal')!;
  terminal.innerHTML = '';
  addLog('Terminal cleared.', 'info');
});

// 5. Background Telemetry (Simulated Heartbeat)
setInterval(() => {
  state.memoryUsage = Math.min(95, Math.max(30, state.memoryUsage + (Math.floor(Math.random() * 5) - 2)));
  document.getElementById('mem-value')!.textContent = `${state.memoryUsage}%`;
  document.getElementById('mem-bar')!.style.width = `${state.memoryUsage}%`;
}, 3000);