const Command = require('../../Structures/Command');
const { MessageEmbed } = require('discord.js');
const emotes = require('../../config/emotes.json');

module.exports = class extends Command {

	constructor(...args) {
		super(...args, {
			aliases: ['slow'],
			description: 'Adds slowmode in the channel provided',
            category: `[${emotes.tools}] • Moderation:`,
            userPerms: 'MANAGE_CHANNELS',
            botPerms: ['SEND_MESSAGES', 'MANAGE_CHANNELS']
        });
    }
    
    async run(message, args) {
        let duration = args.shift().toLowerCase()
        if (duration === 'off') {
            duration = 0
        }

        message.channel.send;
        let ratelimitAmount;
    if (isNaN(duration)) {
        const memberrembed = new MessageEmbed()
            .setTitle('Error!')
		    .setColor('#FFCC00')
		    .setDescription(`\`🛑\` Please type \`number\` or \`off\`.`)
		    .setTimestamp()
            .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
        return message.channel.send({ embeds: [memberrembed] })
    } 

    if (parseInt(duration) < 1) {
    const memberrembed = new MessageEmbed()
        .setTitle('Error!')
        .setColor('#FFCC00')
        .setDescription(`\`🛑\` Minlimit of Slowmode is 1.`)
        .setTimestamp()
        .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
    return message.channel.send({ embeds: [memberrembed] })
    }

    if (parseInt(duration) > 21600) {
        const memberrembed = new MessageEmbed()
            .setTitle('Error!')
		    .setColor('#FFCC00')
		    .setDescription(`\`🛑\` Maxlimit of Slowmode is 21600 [6 Hours].`)
		    .setTimestamp()
            .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
        return message.channel.send({ embeds: [memberrembed] })
    } else {
        ratelimitAmount = parseInt(duration);
    }

        message.channel.setRateLimitPerUser(duration)
        message.channel.send
        const embed = new MessageEmbed()
        .setTitle(`**Sucess!, \`SLOWMODE\` is now \`${duration}s\`**`)
        .setDescription('In order to remove \`SLOWMODE\` set duration to \`off\`')
        .setColor('#00C9A7')
        .setTimestamp()
        .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));

        message.channel.send({ embeds: [embed] });
    }
}
