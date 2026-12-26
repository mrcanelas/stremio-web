const previewServerUrl = require('../common/previewServerUrl');

// Route the core's local requests without changing the saved profile.
const fetchRequest = self.fetch.bind(self);
self.fetch = (input, options) => {
    const url = input instanceof Request ? input.url : input;
    const target = previewServerUrl(url);
    if (target === url) {
        return fetchRequest(input, options);
    }

    return fetchRequest(input instanceof Request ? new Request(target, input) : target, options);
};
