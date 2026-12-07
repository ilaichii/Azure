const Command = require('../../Structures/Command');
const { MessageEmbed } = require('discord.js');
const emotes = require('../../config/emotes.json');

module.exports = class extends Command {

	constructor(...args) {
		super(...args, {
			description: 'Unbans the provided user.',
            category: `[${emotes.tools}] • Moderation:`,
            userPerms: 'BAN_MEMBERS',
            botPerms: ['SEND_MESSAGES', 'BAN_MEMBERS']
        });
	}

    async run(message, args) {        
        const memberrembed = new MessageEmbed()
            .setTitle('Error!')
		    .setColor('#FFCC00')
		    .setDescription(`\`🛑\` Please specify a valid USER ID from the Server.`)
		    .setTimestamp()
            .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
        if (!args[0]) return message.channel.send({ embeds: [memberrembed] })
        if (isNaN(args[0])) return message.channel.send({ embeds: [memberrembed] })

        let gotUnban = await this.client.users.fetch(args[0])
        const targetId = message.mentions.users.first() ? message.mentions.users.first().id : args[0]
        const guildBans = await message.guild.fetchBans()
        const userIsBanned = guildBans.has(targetId)

        const memberbanembed = new MessageEmbed()
        .setTitle('Error!')
        .setColor('#FFCC00')
        .setDescription(`\`🛑\` User is not banned.`)
        .setTimestamp()
        .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
        if (!userIsBanned) return message.channel.send({ embeds: [memberbanembed] })
        await message.guild.members.unban(targetId)

        await message.channel //.send(`\`${await message.client.users.fetch(targetId)}\` is now \`UNBANNED\`.`)
        const embed = new MessageEmbed()
        .setTitle(`\`${gotUnban.username}\` has been unbanned from the server!`)
        .setColor('#00C9A7')
        .setTimestamp()
        .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
        message.channel.send({ embeds: [embed] })
    }
}