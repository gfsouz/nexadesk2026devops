'use strict';
// NexaDesk API — Node.js zero-dependency. /health + /metrics.
const http = require('http');
const PORT = +(process.env.PORT || 3000);
const START = Date.now();
const M = { requests_total: 120, latency_ms: 45, cpu_pct: 35, active: 18 };
const clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const step = (k, amp, a, b) => (M[k] = Math.round(clamp(M[k] + (Math.random() - .5) * 2 * amp, a, b) * 100) / 100);
const json = (r, s, o) => { r.writeHead(s, { 'Content-Type': 'application/json' }); r.end(JSON.stringify(o)); };
const srv = http.createServer((req, res) => {
  if (req.url === '/health') return json(res, 200, { status: 'ok', uptime: ((Date.now() - START) / 1000) | 0 });
  if (req.url === '/metrics') return json(res, 200, { status: 'ok', metrics: {
    requests_total: step('requests_total', 40, 0, 500),
    latency_ms: step('latency_ms', 25, 5, 300),
    cpu_pct: step('cpu_pct', 12, 0, 100),
    active: step('active', 8, 1, 100) } });
  json(res, 404, { status: 'error' });
});
srv.listen(PORT, () => console.log('NexaDesk on ' + PORT));
module.exports = srv;
