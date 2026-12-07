const Command = require('../../Structures/Command.js');
const { MessageEmbed } = require('discord.js');
const emotes = require('../../config/emotes.json');

module.exports = class extends Command {

	constructor(...args) {
		super(...args, {
            aliases: ['cf'],
			description: 'Flips a coin.',
			category: `[${emotes.fun}] • Fun:`,
            botPerms: ['SEND_MESSAGES']
        });
    }
    
    async run(message, data) {
        const prcembed = new MessageEmbed()
        .setTitle(`Flipping The Coin!`)
        .setColor('BLUE')

    let Msg = await message.channel.send({ embeds: [prcembed] })//.then(r => r.delete({ timeout: 600 }))

    const n = Math.floor(Math.random() * 2);
    let result;
    if (n === 1) result = "Heads";
    else result = "Tails";

    await Msg.delete();

    const embed = new MessageEmbed()
        .setColor("GREEN")
        .setDescription(`Coin Flipped: **${result}**!`)
        .setFooter(
        `Flipped for ${message.author.tag}`,
        message.author.displayAvatarURL({ dynamic: true })
        )
        .setTimestamp();
    message.channel.send({ embeds: [embed] });
    }
};