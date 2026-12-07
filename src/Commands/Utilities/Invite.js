const { MessageEmbed } = require('discord.js');
const Command = require('../../Structures/Command');

module.exports = class extends Command {

	constructor(...args) {
		super(...args, {
			description: 'Shows invite link for the bot.',
			category: '[📣] • Utilities:',
            botPerms: ['SEND_MESSAGES'],
		});
	}

	async run(message) {
		const InviteLink = '';

		const embed = new MessageEmbed()
			.setColor("GREEN")
			.setThumbnail(this.client.user.displayAvatarURL())
            .setDescription('**📎 Links!**')
        	.addField(`Invite Me!`, `**[Here](${InviteLink})**`, true)
            .setTimestamp()
            .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
            message.channel.send({ embeds: [embed] });
	}
};