const Event = require('../Structures/Event');

module.exports = class extends Event {

	constructor(...args) {
		super(...args, {
			once: true
		});
	}

	run() {
		console.log(`Client: [${this.client.user.tag}] is Online!`);
		const activities = [
			'The Server',
			`${this.client.guilds.cache.reduce((a, b) => a + b.memberCount, 0)} Users`
		];

		let i = 0;
		setInterval(() => this.client.user.setActivity(`${activities[i++ % activities.length]} | @${this.client.user.username}`, { type: 'WATCHING' }), 10000);
		};
	}