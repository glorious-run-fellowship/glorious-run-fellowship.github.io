self.addEventListener('push', event => {
  let data;
  try { data = event.data?.json(); } catch { return; }
  if (!data || !['post', 'video'].includes(data.kind)) return;
  const post = data.kind === 'post';
  const path = post ? '/#posts' : '/#videos';
  const tag = typeof data.eventId === 'string' && /^[a-zA-Z0-9_-]{1,120}$/.test(data.eventId) ? 'run-' + data.eventId : 'run-' + data.kind;
  event.waitUntil(self.registration.showNotification('Glorious RUN Fellowship Church', {
    body: post ? 'A new post is available.' : 'A new video is available.',
    icon: '/run-fellowship-logo.jpg',
    tag, data: { path },
  }));
});
self.addEventListener('notificationclick', event => {
  event.notification.close();
  const path = event.notification.data?.path === '/#videos' ? '/#videos' : '/#posts';
  event.waitUntil(self.clients.openWindow(new URL(path, self.location.origin).href));
});
