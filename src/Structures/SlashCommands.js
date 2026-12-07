const { Permissions } = require('discord.js');

module.exports = class SlashCommand {

	constructor(client, name, options = {}) {
		this.client = client;
		this.name = options.name || name;
		this.aliases = options.aliases || [];
		this.description = options.description || 'No description provided.';
		this.category = options.category || 'Miscellaneous';
		this.usage = `\`${options.usage || '-'}\``.trim();
		this.userPerms = new Permissions(options.userPerms).freeze();
		this.botPerms = new Permissions(options.botPerms).freeze();
		this.ownerOnly = options.ownerOnly || false;
		this.args = options.args || false;
		this.cooldown = options.cooldown || 1;
		this.reqPerms = options.userPerms || 'None, Accessable by Everyone.';
	}

	// eslint-disable-next-line no-unused-vars
	async run(message, args) {
		throw new Error(`Command ${this.name} doesn't provide a run method!`);
	}

};
