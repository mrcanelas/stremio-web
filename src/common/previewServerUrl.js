const preview = self.location.origin === 'https://mrcanelas.github.io' &&
    self.location.pathname.startsWith('/stremio-web/test/hls-embedded-ass/');

const previewServerUrl = (url) => preview && typeof url === 'string' ?
    url.replace(/^http:\/\/(?:localhost|127\.0\.0\.1):11470\//, 'http://127.0.0.1:11471/')
    :
    url;

module.exports = previewServerUrl;
