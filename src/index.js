const AzureClient = require('./Structures/AzureClient');
const config = require('../config.json');

const client = new AzureClient(config);
client.start();