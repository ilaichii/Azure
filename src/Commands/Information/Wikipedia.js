const Command = require('../../Structures/Command.js');
const { MessageEmbed } = require('discord.js');
const fetch = require('node-fetch');
const emotes = require('../../config/emotes.json');

module.exports = class extends Command {
    constructor(...args) {
        super(...args, {
            aliases: ['wiki'],
            description: 'Shows Wikipedia page for the provided query.',
            category: `[${emotes.info}] • Information:`,
            botPerms: ['SEND_MESSAGES']
        });
    }

    async run(message, args) {
        const body = await fetch(
            `https://en.wikipedia.org/api/rest_v1/page/summary/${encodeURIComponent(args.join(" "))}`,
        ).then(res => res.json().catch(() => {}));
        
        const bodyerrembed = new MessageEmbed()
            .setTitle('Error!')
		    .setColor('#FFCC00')
		    .setDescription(`\`🛑\` Page Not Found.\n> Make sure you have typed correctly and try again.`)
		    .setTimestamp()
            .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
        
        if (!body) return message.channel.send({ embeds: [bodyerrembed] })

        if (body.title && body.title === "Not found.") return message.channel.send({ embeds: [bodyerrembed] })

        const embed = new MessageEmbed()
        .setURL(body.content_urls.desktop.page)
        .setTitle(body.title)
        .setDescription(body.extract)
        .setColor('#98FEA5')
        .setTimestamp()
        .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }))
        
        if (body.thumbnail) embed.setThumbnail(body.thumbnail.source);
        message.channel.send({ embeds: [embed] });
    }
}