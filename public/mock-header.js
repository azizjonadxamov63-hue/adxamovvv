/* Header-only interactions: never control exam audio, answers, or timing. */
(function () {
  const networkButton = document.getElementById('btn-connection');
  const bellButton = document.getElementById('btn-notifications');
  const networkPanel = document.getElementById('connection-panel');
  const notificationsPanel = document.getElementById('notifications-panel');
  const badge = document.getElementById('notification-badge');
  if (!networkButton || !bellButton || !networkPanel || !notificationsPanel || !badge) return;
  const alerts = [
    { text: 'Check your headphones before starting Listening.', unread: true },
    { text: 'Your section timer starts only after you press Start.', unread: true }
  ];
  function animate(button, name) {
    button.classList.remove(name);
    void button.offsetWidth;
    button.classList.add(name);
  }
  [networkButton, bellButton].forEach(button => button.addEventListener('animationend', () => button.classList.remove('network-pulse', 'bell-ring')));
  function closePanels() {
    networkPanel.hidden = true;
    notificationsPanel.hidden = true;
    networkButton.setAttribute('aria-expanded', 'false');
    bellButton.setAttribute('aria-expanded', 'false');
  }
  function updateNetwork() {
    const online = navigator.onLine;
    document.getElementById('network-state').textContent = online ? 'Online' : 'Offline';
    document.getElementById('network-state').classList.toggle('offline', !online);
    document.getElementById('network-quality').textContent = online ? 'Connected - Excellent' : 'Disconnected';
    document.getElementById('network-signal').textContent = online ? '100% / Ping: 12ms' : '0% / Ping: —';
  }
  function renderAlerts() {
    const list = document.getElementById('notification-list');
    list.replaceChildren();
    alerts.forEach(alert => {
      const item = document.createElement('li');
      item.textContent = alert.text;
      list.appendChild(item);
    });
    const count = alerts.filter(alert => alert.unread).length;
    badge.textContent = String(count);
    badge.hidden = count === 0;
    bellButton.setAttribute('aria-label', count ? 'Notifications, ' + count + ' unread' : 'Notifications');
  }
  function addAlert(text) {
    if (alerts.some(alert => alert.text === text)) return;
    alerts.unshift({ text, unread: notificationsPanel.hidden });
    alerts.splice(6);
    renderAlerts();
  }
  networkButton.addEventListener('click', () => {
    const opening = networkPanel.hidden;
    closePanels();
    animate(networkButton, 'network-pulse');
    updateNetwork();
    networkPanel.hidden = !opening;
    networkButton.setAttribute('aria-expanded', String(opening));
  });
  bellButton.addEventListener('click', () => {
    const opening = notificationsPanel.hidden;
    closePanels();
    animate(bellButton, 'bell-ring');
    const timer = document.getElementById('timer');
    if (opening && timer && !timer.classList.contains('hide')) addAlert('Time remaining: ' + timer.textContent.replace(/ remaining$/, ''));
    if (opening) alerts.forEach(alert => { alert.unread = false; });
    renderAlerts();
    notificationsPanel.hidden = !opening;
    bellButton.setAttribute('aria-expanded', String(opening));
  });
  document.addEventListener('click', event => {
    if (event.target instanceof Element && !event.target.closest('.header-status')) closePanels();
  });
  document.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || (networkPanel.hidden && notificationsPanel.hidden)) return;
    const button = networkPanel.hidden ? bellButton : networkButton;
    closePanels();
    button.focus();
  });
  window.addEventListener('online', () => { updateNetwork(); addAlert('You are back online.'); });
  window.addEventListener('offline', () => { updateNetwork(); addAlert('You are offline. Check your connection.'); });
  const audio = document.getElementById('listeningAudio');
  if (audio) {
    audio.addEventListener('playing', () => addAlert('Listening audio is playing successfully.'));
    audio.addEventListener('error', () => addAlert('Listening audio could not load. Check your connection.'));
  }
  updateNetwork();
  renderAlerts();
})();