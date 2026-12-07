const Command = require('../../Structures/Command');
const { MessageEmbed } = require('discord.js');
const emotes = require('../../config/emotes.json');

module.exports = class extends Command {

	constructor(...args) {
		super(...args, {
			aliases: ['move'],
			description: 'Moves the provided user to different voice channel.',
            category: `[${emotes.tools}] • Moderation:`,
            userPerms: 'MOVE_MEMBERS',
            botPerms: ['SEND_MESSAGES', 'MOVE_MEMBERS']
        });
	}

    async run(message, args) {
        let member = message.mentions.members.first() || message.guild.members.cache.get(args[0]);

        const memberembed = new MessageEmbed()
        .setTitle('Error!')
        .setColor('#FFCC00')
        .setDescription(`\`🛑\` Please specify a valid User from the Server.`)
        .setTimestamp()
        .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
        
        if(!member) return message.channel.send({ embeds: [memberembed] })

        let channel = message.mentions.channels.first() || this.client.guilds.cache.get(message.guild.id).channels.cache.get(args[1]);
        
        const chanembed = new MessageEmbed()
        .setTitle('Error!')
        .setColor('#FFCC00')
        .setDescription(`\`🛑\` Please specify a valid Voice Channel ID from the Server.`)
        .setTimestamp()
        .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
        if (!channel.type === "voice") return message.channel.send({ embeds: [chanembed] }) 

        try {
            member.voice.setChannel(channel);
            const embed = new MessageEmbed()
            .setTitle(`${member.user.tag} has been moved to ${channel.name}`)
            .setColor('#00C9A7')
            .setTimestamp()
            .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }))
            message.channel.send({ embeds: [embed] })
        } 
        
        catch(error) {
            const errorembed = new MessageEmbed()
            .setTitle('Error!')
            .setColor('#FFCC00')
            .setDescription('\`🛑\` An Unknown Error Occured.')
            .addField('Common Reason(s)', '\`\`\`• The provided User\'s role is above My role.\n• I don\'t have correct Permissions.', false)
            .addField('Error', `\`\`\`${error.message}\`\`\``, false)
            .setTimestamp()
            .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
            message.channel.send({ embeds: [errorembed] })
        }

}
}