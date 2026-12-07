const Discord = require("discord.js");
const { parse } = require("twemoji-parser");
const Command = require('../../Structures/Command.js');
const emotes = require('../../config/emotes.json');

module.exports = class extends Command {

	constructor(...args) {
		super(...args, {
			description: 'Enlarge an emoji.',
			category: `[${emotes.fun}] • Fun:`,
            botPerms: ['SEND_MESSAGES']
        });
    }
    
    async run(message, args) {
    const prcembed = new Discord.MessageEmbed()
    .setTitle(`Enlarging the Emoji. . .`)
    .setColor('BLUE')

    const noemi = new Discord.MessageEmbed()
    .setTitle(`Error!`)
    .setColor(`RED`)
    .setDescription(`Please Specify an \`EMOJI\``);

    const invemoji = new Discord.MessageEmbed()
    .setTitle(`Error!`)
    .setColor(`RED`)
    .setDescription(`Invalid \`EMOJI\``);

    let Msg = await message.channel.send({ embeds: [prcembed] })//.then(r => r.delete({ timeout: 600 }))

    const emoji = args[0];
    if (!emoji) return message.channel.send({ embeds: [noemi] });

    let custom = Discord.Util.parseEmoji(emoji);

    await Msg.delete();

    if (custom.id) {
    const embed = new Discord.MessageEmbed()
    .setDescription(`**Enlarged Successfully!**`)
    .setColor('RANDOM')
    .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }))
    .setTimestamp()
    .setImage(
        `https://cdn.discordapp.com/emojis/${custom.id}.${
        custom.animated ? "gif" : "png"
        }`
    );
    return message.channel.send({ embeds: [embed] })
    } else {
    let parsed = parse(emoji, { assetType: "png" });
    if (!parsed[0]) return message.channel.send({ embeds: [invemoji] });

    const embed = new Discord.MessageEmbed()
    .setDescription(`**Enlarged Successfully!**`)
    .setColor('RANDOM')
    .setImage(parsed[0].url);
    return message.channel.send({ embeds: [embed] });
    }
}}
