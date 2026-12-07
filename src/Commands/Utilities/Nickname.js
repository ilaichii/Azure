const { MessageEmbed } = require('discord.js');
const Command = require('../../Structures/Command');

module.exports = class extends Command {

	constructor(...args) {
		super(...args, {
			aliases: ['nick'],
			description: 'Changes User Nickname',
			category: '[📣] • Utilities:',
			userPerms: 'MANAGE_NICKNAMES',
            botPerms: ['SEND_MESSAGES']
		});
	}

	async run(message, args) {
		let toNick = message.mentions.members.first() || message.guild.members.cache.get(args[0]);
		let nick = args.slice(1).join(" ");

        const usererrembed = new MessageEmbed()
            .setTitle('Error!')
		    .setColor('#FFCC00')
		    .setDescription(`\`🛑\` No User Specified!`)
		    .setTimestamp()
            .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
		if (!args[0]) return message.channel.send({ embeds: [usererrembed] })
		const nickerrembed = new MessageEmbed()
            .setTitle('Error!')
		    .setColor('#FFCC00')
		    .setDescription(`\`🛑\` No Nickname Specified!`)
		    .setTimestamp()
            .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
		if (!nick) return message.channel.send({ embeds: [nickerrembed] })
		const errembed = new MessageEmbed()
            .setTitle('Error!')
		    .setColor('#FFCC00')
		    .setDescription(`\`🛑\` Please make sure to check my ROLE is above than the \`USER\'s\` ROLE.`)
		    .setTimestamp()
            .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
		if (!toNick.bannable) return message.channel.send({ embeds: [errembed] })

		let member = message.guild.members.cache.get(toNick.id);

		await member.setNickname(nick)
		message.channel.send
		const embed = new MessageEmbed()
        .setTitle(`Successfully changed \`${toNick.user.username}\` Nickname to \`${nick}\`.`)
        .setDescription('Use command: \`rnick\` to reset the nickname of specified user.')
		.setColor('#00C9A7')
        .setTimestamp()
        .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
        message.channel.send({ embeds: [embed] })
    }
}