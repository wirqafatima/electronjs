const { contextBridge } = require('electron');

// Abhi koi extra data backend se bhejne ki zaroorat nahi hai
contextBridge.exposeInMainWorld('electronAPI', {});
