const Command = require('../../Structures/Command.js');
const Discord  = require('discord.js');
const { randomQuote } = require('animequotes');
const { searchAnime } = require('node-kitsu');
const emotes = require('../../config/emotes.json');

module.exports = class extends Command {

	constructor(...args) {
		super(...args, {
			description: 'Displays random Anime Quotes.',
			category: `[${emotes.anime}] • Anime:`,
            botPerms: ['SEND_MESSAGES']
		});
	}

async run(message) {
try {
    const { quote, anime, id, name } = randomQuote();

    const res = await searchAnime(anime,0).catch(()=>{}) || [];
    const image = res?.[0]?.attributes?.coverImage?.original || null;

    const Gen = [
        `**Anime:** ${anime}`,
        `**Character:** ${name}`,
        `**\n${quote}**`
    ].join('\n');
    const embed = new Discord.MessageEmbed()
    .setColor('#36393f')
    .addField(`Anime Quote!`, `${Gen}`)
    .setTimestamp()
	.setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
    message.channel.send({ embeds: [embed] });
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
};