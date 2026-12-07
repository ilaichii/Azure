const { MessageAttachment } = require('discord.js');
const Command = require('../../Structures/Command');
const fetch = require('node-fetch');
const Discord = require('discord.js');
const emotes = require('../../config/emotes.json');

module.exports = class extends Command {
	
    constructor(...args) {
        super(...args, {
            description: 'Add Magik effect to the user',
            category: `[${emotes.image}] • Image:`,
            botPerms: ['SEND_MESSAGES']
        });
    }

    async run(message, [target]) {
        const member = message.guild.members.cache.get(target) || message.mentions.members.last() || message.member;
		if (!member) return message.channel.send('> Error, Please Specify a Valid User from the Server.');
		
		const img = member.user.displayAvatarURL({ format: "png", size: 2048 })

		const prcembed = new Discord.MessageEmbed()
        .setTitle(`Please Wait. . .`)
        .setColor('#6897AF')
		let Msg = await message.channel.send(prcembed);

		const url = `https://nekobot.xyz/api/imagegen?type=magik&image=${img}&intensity=1`;

		await Msg.delete();

		let response;
		try {
			response = await fetch(url).then(res => res.json());
		}
		catch (e) {
			return message.channel.send('Error, Please try again later.');
		}
		const attachment = new MessageAttachment(response.message, 'magik.png');
		return message.channel.send({ files: [attachment] });
    }

}