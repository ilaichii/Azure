const Command = require('../../Structures/Command');
const fetch = require('node-fetch');
const Discord = require('discord.js');
const emotes = require('../../config/emotes.json');

module.exports = class extends Command {
	
    constructor(...args) {
        super(...args, {
            description: 'Cuddle Someone!',
            category: `[${emotes.anime}] • Anime:`,
            botPerms: ['SEND_MESSAGES']
        });
    }

    async run(message, [target]) {
    try {
        const memembed = new Discord.MessageEmbed()
        .setTitle('Error!')
		.setColor('#FFCC00')
		.setDescription('\`🛑\` Whom do you want to cuddle?')
		.setTimestamp()
        .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));

        const member = message.mentions.members.first() || message.guild.members.cache.get(target);
        if (!member) return message.channel.send({ embeds: [memembed] });

		const prcembed = new Discord.MessageEmbed()
        .setTitle(`Please Wait. . .`)
        .setColor('#6897AF')
		let Msg = await message.channel.send({ embeds: [prcembed] });

		const data = await fetch(
            "https://nekos.life/api/v2/img/cuddle"
        ).then((res) => res.json());

		await Msg.delete();

		const embed = new Discord.MessageEmbed()
        .setColor('#FEFEDF')
        .setTitle(`${message.author.username} cuddles ${member.user.username}`)
        .setImage(`${data.url}`)
        .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
        return message.channel.send({ embeds: [embed] });
    } catch (e) {
        const errorembed = new Discord.MessageEmbed()
        .setTitle('Error!')
		.setColor('#FFCC00')
		.setDescription('\`🛑\` An Unknown Error Occured.')
		.addField('Error', `\`\`\`${e.message}\`\`\``, false)
		.setTimestamp()
        .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
        return message.channel.send({ embeds: [errorembed] })
        }
    }

}