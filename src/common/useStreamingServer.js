// Copyright (C) 2017-2023 Smart code 203358507

const previewServerUrl = require('./previewServerUrl');
const useModelState = require('stremio/common/useModelState');

const useStreamingServer = () => {
    const server = useModelState({ model: 'streaming_server' });
    const transportUrl = previewServerUrl(server.selected?.transportUrl);
    if (transportUrl === server.selected?.transportUrl) {
        return server;
    }

    return {
        ...server,
        baseUrl: previewServerUrl(server.baseUrl),
        selected: { ...server.selected, transportUrl },
    };
};

module.exports = useStreamingServer;
