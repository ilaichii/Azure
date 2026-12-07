const Command = require('../../Structures/Command.js');
const { MessageEmbed } = require('discord.js');
const emotes = require('../../config/emotes.json');

module.exports = class extends Command {

	constructor(...args) {
		super(...args, {
			description: 'Shows Random Color.',
			category: `[${emotes.fun}] • Fun:`,
            botPerms: ['SEND_MESSAGES']
        });
    }
    
    async run(message) {
        const prcembed = new MessageEmbed()
        .setTitle(`Choosing A Color!`)
        .setColor('BLUE')

    let Msg = await message.channel.send({ embeds: [prcembed] })//.then(r => r.delete({ timeout: 600 }))

    const color = Math.floor(Math.random() * 16777215).toString(16);
    const fcolor = `https://api.no-api-key.com/api/v2/color?hex=${color}`;

    await Msg.delete();

    const embed = new MessageEmbed()
        .setColor(color)
        .setDescription(`**Hex Code:** #${color}`)
        .setImage(fcolor)
        .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }))
        .setTimestamp();
        message.channel.send({ embeds: [embed] });
    }
};