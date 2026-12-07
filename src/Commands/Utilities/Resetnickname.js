const { MessageEmbed } = require('discord.js');
const Command = require('../../Structures/Command');

module.exports = class extends Command {

	constructor(...args) {
		super(...args, {
			aliases: ['rnick'],
			description: 'Changes User Nickname',
			category: '[📣] • Utilities:',
			userPerms: 'MANAGE_NICKNAMES',
            botPerms: ['SEND_MESSAGES']
		});
	}

	async run(message, args) {
        let toNick = message.mentions.members.first() || message.guild.members.cache.get(args[0]);
        let member = message.guild.members.cache.get(toNick.id);

    await member.setNickname(member.user.username)
		message.channel.send
		const embed = new MessageEmbed()
        .setTitle(`Successfully reset \`${toNick.user.username}\`\'s Nickname`)
        .setColor('#00C9A7')
        .setTimestamp()
        .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
        message.channel.send({ embeds: [embed] })
    }
}