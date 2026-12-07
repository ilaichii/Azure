const Command = require('../../Structures/Command');
const fetch = require('node-fetch');
const Discord = require('discord.js');

module.exports = class extends Command {
	
    constructor(...args) {
        super(...args, {
            description: 'Slap someone',
            category: `[🈯] • Anime:`,
            botPerms: ['SEND_MESSAGES']
        });
    }

    async run(message, [target]) {
        const member = message.mentions.members.first() || message.guild.members.cache.get(target);
        if (!member) return message.channel.send('> Error, Whom do you want to slap?')

		const prcembed = new Discord.MessageEmbed()
        .setTitle(`Please Wait. . .`)
        .setColor('#6897AF')
		let Msg = await message.channel.send(prcembed);

		const data = await fetch(
            "https://nekos.life/api/v2/img/slap"
        ).then((res) => res.json());

		await Msg.delete();

		const embed = new Discord.MessageEmbed()
        .setColor('#FEFEDF')
        .setTitle(`${member.user.username} Has Been Slapped By ${message.author.username}`)
        .setImage(`${data.url}`)
        return message.channel.send(embed);
    }

}