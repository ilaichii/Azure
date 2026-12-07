const Command = require('../../Structures/Command');
const { MessageEmbed } = require('discord.js');

module.exports = class extends Command {

	constructor(...args) {
		super(...args, {
			description: 'Displays the latest deleted message.',
            category: '[📣] • Utilities:',
            userPerms: 'MANAGE_MESSAGES',
            botPerms: ['SEND_MESSAGES'],
        });
	}

    async run(message, args) {
        const msg = this.client.snipes.get(message.channel.id)
        if (!msg) return message.channel.send('> Error, Found Nothing to Snipe!')
        
        const embed = new MessageEmbed()
        .setAuthor('Sniped Successfully!', this.client.user.displayAvatarURL({ dynamic: true, size: 512 }))
        .setDescription([
            `**❯ Author:** <@${msg.member.user.id}>`,
            `**❯ AuthorID:** ||${msg.member.user.id}||`,
            `**❯ Content:** ${msg.content}`
        ])
        .setColor('RANDOM')
        .setTimestamp();
        message.channel.send(embed);
    }
}