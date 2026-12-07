const { MessageEmbed } = require('discord.js');
const Command = require('../../Structures/Command');
const emotes = require('../../config/emotes.json');

module.exports = class extends Command {

	constructor(...args) {
		super(...args, {
			description: 'Report a bug of the bot.',
			category: '[📣] • Utilities:',
            botPerms: ['SEND_MESSAGES'],
		});
	}

	async run(message, args) {
		const ServerLink = '';

        let reportChannel = '';

        const query = args.join(" ");
        if (!query) return message.channel.send('> Error, Please specify a Query.')

        let embed = new MessageEmbed()
        .setThumbnail(this.client.user.displayAvatarURL())
        .setTitle('NEW BUG REPORT!')
        .setColor("#FF2050")
        .addField('**Reported By:**', message.author.username, true)
        .addField('**Reported In:**', message.guild.name, true)
        .addField('**Report:**', query)
        .setTimestamp()
        .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));

        this.client.channels.cache
        .get(reportChannel)
        .send(embed)

        const msgembed = new MessageEmbed()
        .setTitle('REPORY ADDED!')
        .setColor('GREEN')
        .setDescription(`**Report Succesfully Added**\nCheck out [here](${ServerLink})\nThank you for the Support!`)
        .setTimestamp()
        .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
        return message.channel.send(msgembed);
	}
};