const Command = require('../../Structures/Command');
const { exec } = require('child_process');
const emotes = require('../../config/emotes.json');

module.exports = class extends Command {

	constructor(...args) {
		super(...args, {
            aliases: ['exec'],
			description: 'Executes command in console.',
            category: `[${emotes.dev}] • Developer:`,
            botPerms: ['SEND_MESSAGES'],
            usage: '<query>',
            ownerOnly: true,
            args: true
        });
    }
    
    async run(message, args) {
        exec(args.join(' '), (error, stdout) => {
            const response = stdout || error;
            message.channel.send(response, { split: true, code: true });
        });
    }

};
