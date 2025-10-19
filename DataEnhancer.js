// ==UserScript==
// @name         Data Enhancer.
// @namespace    http://tampermonkey.net/
// @version      0.2
// @description  "enhancers" the Data Websites have on you.
// @author       You
// @match        *://*/*
// @grant        unsafeWindow
// ==/UserScript==

(function() {
    'use strict';

    // Helper function to generate random strings (UUID-like)
    function generateRandomString(length) {
        const characters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        let result = '';
        for (let i = 0; i < length; i++) {
            result += characters.charAt(Math.floor(Math.random() * characters.length));
        }
        return result;
    }

    // Helper function to generate a fake referrer
    function generateRandomReferrer() {
        const referrers = [
            'https://example.com', 'https://fake.com', 'https://suspicious-website.org', 'https://testsite.net',
            'https://randomsite.co', 'https://notarealurl.xyz', 'https://google.com', 'https://yahoo.com',
            'https://bing.com', 'https://duckduckgo.com', 'https://reddit.com', 'https://twitter.com', 'https://facebook.com',
            'https://linkedin.com', 'https://instagram.com', 'https://pinterest.com', 'https://youtube.com', 'https://vimeo.com',
            'https://github.com', 'https://stackoverflow.com', 'https://quora.com', 'https://medium.com', 'https://wordpress.com',
            'https://blogger.com', 'https://microsoft.com', 'https://apple.com', 'https://amazon.com', 'https://ebay.com',
            'https://etsy.com', 'https://wikipedia.org', 'https://bbc.com', 'https://cnn.com', 'https://nytimes.com',
            'https://theguardian.com', 'https://forbes.com', 'https://buzzfeed.com', 'https://theverge.com', 'https://huffpost.com',
            'https://techcrunch.com', 'https://wired.com', 'https://reuters.com', 'https://businessinsider.com', 'https://cnbc.com',
            'https://mashable.com', 'https://thedailybeast.com', 'https://aljazeera.com', 'https://abcnews.com', 'https://skynews.com',
            'https://news.com.au', 'https://bbc.co.uk', 'https://independent.co.uk', 'https://telegraph.co.uk', 'https://guardian.co.uk',
            'https://yandex.com', 'https://duckduckgo.com', 'https://google.co.uk', 'https://go.com', 'https://vkontakte.ru',
            'https://weibo.com', 'https://t.co', 'https://dailymotion.com', 'https://vimeo.com', 'https://cloudflare.com',
            'https://japan.com', 'https://flickr.com', 'https://snapchat.com', 'https://telegram.org', 'https://whatsapp.com',
            'https://signal.org', 'https://telegram.com', 'https://wechat.com', 'https://slack.com', 'https://zoom.us',
            'https://microsoftteams.com', 'https://skype.com', 'https://discord.com', 'https://telegram.me', 'https://pcloud.com',
            'https://dropbox.com', 'https://google.com/drive', 'https://onedrive.live.com', 'https://box.com', 'https://megaupload.com',
            'https://mediafire.com', 'https://sendspace.com', 'https://google.co.in', 'https://mail.google.com', 'https://outlook.live.com',
            'https://yandex.ru', 'https://zoho.com', 'https://protonmail.com', 'https://fastmail.com', 'https://mail.com',
            'https://icloud.com', 'https://gmx.com', 'https://aol.com', 'https://ymail.com', 'https://mail.ru', 'https://lavabit.com',
            'https://hushmail.com', 'https://tutanota.com', 'https://gmx.de', 'https://seznam.cz', 'https://allrecipes.com',
            'https://foodnetwork.com', 'https://yelp.com', 'https://tripadvisor.com', 'https://airbnb.com', 'https://expedia.com',
            'https://booking.com', 'https://hotels.com', 'https://kayak.com', 'https://skyscanner.com', 'https://travelocity.com',
            'https://priceline.com', 'https://tui.com', 'https://lastminute.com', 'https://mapquest.com', 'https://bing.com/maps',
            'https://google.com/maps', 'https://waze.com', 'https://tomtom.com', 'https://foursquare.com', 'https://geocaching.com',
            'https://slate.com', 'https://theatlantic.com', 'https://thehuffingtonpost.com', 'https://vox.com', 'https://theintercept.com',
            'https://thinkprogress.org', 'https://newsweek.com', 'https://time.com', 'https://usnews.com', 'https://thehill.com',
            'https://politico.com', 'https://motherjones.com', 'https://propublica.org', 'https://theconversation.com', 'https://thewire.in',
            'https://zeit.de', 'https://spiegel.de', 'https://lemonde.fr', 'https://liberation.fr', 'https://sueddeutsche.de',
            'https://bild.de', 'https://forbes.com'
        ];
        return referrers[Math.floor(Math.random() * referrers.length)];
    }

    // ---- SPOOF PLUGIN DATA ----
    function generateFakePlugins() {
        const plugins = [];
        for (let i = 0; i < 50; i++) { // Increased fake plugins
            plugins.push({
                name: 'Fake Plugin ' + generateRandomString(10),
                description: generateRandomString(20),
                filename: generateRandomString(12) + '.dll',
                version: '1.0.' + Math.floor(Math.random() * 100)
            });
        }
        return plugins;
    }

    // ---- SPOOF MIME TYPES ----
    function generateFakeMimeTypes() {
        const mimeTypes = [];
        for (let i = 0; i < 100; i++) { // Increased fake MIME types
            mimeTypes.push({ type: 'application/fakeplugin', suffixes: 'fake,plugin' });
        }
        return mimeTypes;
    }

    // ---- SPOOF AUDIO FINGERPRINTING ----
    Object.defineProperty(navigator, 'webkitAudioContext', { get: () => undefined });

    // ---- SPOOF WEBGL FINGERPRINTING ----
    const originalGetParameter = WebGLRenderingContext.prototype.getParameter;
    WebGLRenderingContext.prototype.getParameter = function(parameter) {
        if (parameter === WebGLRenderingContext.UNMASKED_VENDOR_WEBGL ||
            parameter === WebGLRenderingContext.UNMASKED_RENDERER_WEBGL) {
            return 'AMD Radeon'; // Spoofing as AMD Radeon
        }
        return originalGetParameter.apply(this, arguments);
    };

    // ---- SPOOFING TIMEZONE ----
    const timezones = [
        'America/New_York', 'Europe/London', 'Asia/Tokyo', 'Australia/Sydney',
        'Europe/Paris', 'Asia/Shanghai', 'Africa/Nairobi', 'America/Los_Angeles',
        'America/Chicago', 'Asia/Kolkata', 'America/Argentina/Buenos_Aires',
        'Asia/Dubai', 'Europe/Zurich', 'America/Sao_Paulo', 'Europe/Rome',
        'Africa/Cairo', 'Europe/Moscow', 'Asia/Jakarta', 'Asia/Seoul',
        'Africa/Lagos', 'Europe/Berlin', 'America/Mexico_City', 'Europe/Amsterdam'
    ];

    const randomTimezone = timezones[Math.floor(Math.random() * timezones.length)];
    Object.defineProperty(Intl.DateTimeFormat.prototype, 'resolvedOptions', {
        value: function() {
            return { timeZone: randomTimezone };
        }
    });

    // ---- SPOOF HARDWARE INFORMATION ----
    Object.defineProperty(navigator, 'hardwareConcurrency', { value: Math.floor(Math.random() * 8) + 1 }); // Random cores between 1 and 8
    Object.defineProperty(navigator, 'deviceMemory', { value: Math.floor(Math.random() * 16) + 4 }); // Random RAM between 4GB and 16GB

    // ---- HIDE REFERER ----
    Object.defineProperty(document, 'referrer', { value: generateRandomReferrer() });

    // ---- SPOOF USER AGENT ----
    Object.defineProperty(navigator, 'userAgent', {
        get: function() { return 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/92.0.4515.159 Safari/537.36'; },
        configurable: true
    });

    // ---- FLOODING PLUGIN AND MIME TYPES ----
    Object.defineProperty(navigator, 'plugins', { get: () => generateFakePlugins() });
    Object.defineProperty(navigator, 'mimeTypes', { get: () => generateFakeMimeTypes() });

    // ---- RANDOMIZE SCREEN RESOLUTION ----
    const randomWidth = 1920 + Math.floor(Math.random() * 300); // Random screen width (between 1920 and 2220)
    const randomHeight = 1080 + Math.floor(Math.random() * 300); // Random screen height (between 1080 and 1380)
    Object.defineProperty(screen, 'width', { get: () => randomWidth });
    Object.defineProperty(screen, 'height', { get: () => randomHeight });
    Object.defineProperty(window, 'innerWidth', { get: () => randomWidth });
    Object.defineProperty(window, 'innerHeight', { get: () => randomHeight });

    // ---- FLOOD WITH FAKE COOKIES ----
    for (let i = 0; i < 50; i++) { // Increase fake cookies
        document.cookie = `randomCookie${i}=${generateRandomString(50)};path=/`;
    }

    // ---- LOGGING FOR VERIFICATION (optional) ----
    try {
        console.log('Fingerprinting protections enabled:');
        console.log('Randomized Screen Resolution: ', randomWidth, 'x', randomHeight);
        console.log('Randomized Timezone: ', randomTimezone);
        console.log('Spoofed User-Agent: ', 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/92.0.4515.159 Safari/537.36');
    } catch (error) {
        console.error("Logging error: ", error);
    }
})();
