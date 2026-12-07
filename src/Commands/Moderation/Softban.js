const Command = require('../../Structures/Command');
const { MessageEmbed } = require('discord.js');
const emotes = require('../../config/emotes.json');

module.exports = class extends Command {

	constructor(...args) {
		super(...args, {
			description: 'Softbans the provided user(Clears the User\'s messages).',
            category: `[${emotes.tools}] • Moderation:`,
            userPerms: 'BAN_MEMBERS',
            botPerms: ['SEND_MESSAGES', 'BAN_MEMBERS']
        });
	}

    async run(message, args) {
        let toBan = message.mentions.members.first() || message.guild.members.cache.get(args[0]);
        const memberrembed = new MessageEmbed()
            .setTitle('Error!')
		    .setColor('#FFCC00')
		    .setDescription(`\`🛑\` Please specify a valid User from the Server.`)
		    .setTimestamp()
            .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
        if (!args[0]) return message.channel.send({ embeds: [memberrembed] })
        if (!toBan) return message.channel.send({ embeds: [memberrembed] })
        const sameidembed = new MessageEmbed()
            .setTitle('Error!')
		    .setColor('#FFCC00')
		    .setDescription(`\`🛑\` You cannot \`BAN\` yourself.`)
		    .setTimestamp()
            .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
        if (toBan.id === message.author.id) return message.channel.send({ embeds: [sameidembed] })
        const botembed = new MessageEmbed()
            .setTitle('Error!')
		    .setColor('#FFCC00')
		    .setDescription(`\`🛑\` Why would you \`BAN\` me!?`)
		    .setTimestamp()
            .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
        if (toBan.id === this.client.user.id) return message.channel.send({ embeds: [botembed] })
        const bannableembed = new MessageEmbed()
            .setTitle('Error!')
		    .setColor('#FFCC00')
		    .setDescription(`\`🛑\` I cannot ban that User\n> Please make sure to check my ROLE is above than the \`USER\'s\` role.`)
		    .setTimestamp()
            .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
        if (!toBan.bannable) return message.channel.send({ embeds: [bannableembed] })

        let a = await message.guild.members.cache.get(toBan.id).catch(c => {})
        if (a.roles.highest.position >= message.guild.me.roles.highest.position) return message.channel.send('\`I cannot BAN that USER\` \nPlease make sure to check my ROLE is above than the \`USER\'s\` ROLE.')
        
        let reason = args.slice(1).join(" ");
        if(!reason) reason = 'No Reason provided!';
        
        const dmembed = new MessageEmbed()
        .setTitle('Greetings!')
        .setDescription(`You have been soft-banned from the **${message.guild.name}**\n**Reason:** \`${reason}\``)
        .setColor('#FF0019')
        .setTimestamp()
        .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
        toBan.send({ embeds: [dmembed] }).catch(c => {})
        toBan.ban({
            days: 1,
            reason: reason
        })
        
        await message.guild.members.unban(a, "Softban")

        const embed = new MessageEmbed()
        .setTitle(`\`${toBan.user.username}\` has been soft-banned from the server!\nID: \`${toBan.user.id}\` \nReason: \`${reason}\``)
        .setColor('#00C9A7')
        .setTimestamp()
        .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
        message.channel.send({ embeds: [embed] })
}
}