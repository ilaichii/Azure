const { MessageEmbed } = require('discord.js');
const Command = require('../../Structures/Command');
const emotes = require('../../config/emotes.json');

module.exports = class extends Command {

	constructor(...args) {
		super(...args, {
			description: 'Suggest new feature for the bot.',
			category: '[📣] • Utilities:',
            botPerms: ['SEND_MESSAGES']
		});
	}

	async run(message, args) {
		const ServerLink = '';

        let sugChannel = '';

        const suggestion = args.join(" ");
        if (!suggestion) return message.channel.send('> Error, Please specify a Suggestion for the Bot.')

        let embed = new MessageEmbed()
        .setThumbnail(this.client.user.displayAvatarURL())
        .setTitle('NEW SUGGESTION!')
        .setColor("#BEFBFF")
        .addField('**Suggestion By:**', message.author.username, true)
        .addField('**Suggested In:**', message.guild.name, true)
        .addField('**Suggestion:**', suggestion)
        .setTimestamp()
        .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));

        this.client.channels.cache
        .get(sugChannel)
        .send(embed)
        .then((m) => {
        m.react(`${emotes.arrow_up}`);
        m.react(`${emotes.arrow_down}`);
        });

        const msgembed = new MessageEmbed()
        .setTitle('SUGGESTION ADDED!')
        .setColor('GREEN')
        .setDescription(`**Suggestion Succesfully Added**\nCheck out [here](${ServerLink})\nThank you for the Support!`)
        .setTimestamp()
        .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
        return message.channel.send(msgembed);
	}
};