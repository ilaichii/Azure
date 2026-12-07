const Command = require('../../Structures/Command');
const { MessageEmbed } = require('discord.js');
const emotes = require('../../config/emotes.json');

module.exports = class extends Command {

	constructor(...args) {
		super(...args, {
			description: 'Kicks the provided user.',
            category: `[${emotes.tools}] • Moderation:`,
            userPerms: 'KICK_MEMBERS',
            botPerms: ['SEND_MESSAGES', 'KICK_MEMBERS']
        });
	}

    async run(message, args) {
        let toKick = message.mentions.members.first() || message.guild.members.cache.get(args[0]);
        const memberrembed = new MessageEmbed()
            .setTitle('Error!')
		    .setColor('#FFCC00')
		    .setDescription(`\`🛑\` Please specify a valid User from the Server.`)
		    .setTimestamp()
            .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
        if (!args[0]) return message.channel.send({ embeds: [memberrembed] })
        if (!toKick) return message.channel.send({ embeds: [memberrembed] })
        const sameidembed = new MessageEmbed()
            .setTitle('Error!')
		    .setColor('#FFCC00')
		    .setDescription(`\`🛑\` You cannot \`KICK\` yourself.`)
		    .setTimestamp()
            .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
        if (toKick.id === message.author.id) return message.channel.send({ embeds: [sameidembed] })
        const botembed = new MessageEmbed()
            .setTitle('Error!')
		    .setColor('#FFCC00')
		    .setDescription(`\`🛑\` Why would you \`KICK\` me!?`)
		    .setTimestamp()
            .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
        if (toKick.id === this.client.user.id) return message.channel.send({ embeds: [botembed] })
        const kickableembed = new MessageEmbed()
            .setTitle('Error!')
		    .setColor('#FFCC00')
		    .setDescription(`\`🛑\` I cannot kick that User\n> Please make sure to check my ROLE is above than the \`USER\'s\` role.`)
		    .setTimestamp()
            .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
        if (!toKick.kickable) return message.channel.send({ embeds: [kickableembed] })

        let reason = args.slice(1).join(" ");
        if(!reason) reason = 'No Reason provided!';
        const dmembed = new MessageEmbed()
        .setTitle('Greetings!')
        .setDescription(`You have been kicked from the **${message.guild.name}**\n**Reason:** \`${reason}\``)
        .setColor('#FF0019')
        .setTimestamp()
        .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
        toKick.send({ embeds: [dmembed] }).catch(c => {})
        toKick.kick({
            reason: reason
        })

        message.channel.send
        const embed = new MessageEmbed()
        .setTitle(`\`${toKick.user.username}\` has been kicked from the server!\nID: \`${toKick.user.id}\` \nReason: \`${reason}\``)
        .setColor('#00C9A7')
        .setTimestamp()
        .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
        message.channel.send({ embeds: [embed] })
        
}
}