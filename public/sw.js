'use client';

// This is a simple service worker that listens for push events
// and displays a browser notification.

self.addEventListener('push', function (event) {
    if (event.data) {
        const data = event.data.json();
        const options = {
            body: data.body,
            icon: data.icon || '/icon-192.png',
            badge: data.badge || '/badge-72.png',
            data: data.data,
            vibrate: [100, 50, 100],
            actions: [
                { action: 'view', title: 'Open Radar' },
                { action: 'close', title: 'Close' },
            ],
        };

        event.waitUntil(
            self.registration.showNotification(data.title, options)
        );
    }
});

self.addEventListener('notificationclick', function (event) {
    event.notification.close();

    if (event.action === 'view' || !event.action) {
        // Open the app
        event.waitUntil(
            clients.openWindow('/radar')
        );
    }
});
