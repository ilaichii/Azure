const Command = require('../../Structures/Command.js');
const weather = require('weather-js');
const Discord = require('discord.js');
const emotes = require('../../config/emotes.json');

module.exports = class extends Command {
    constructor(...args) {
        super(...args, {
            description: 'Shows Weather Information of the Specified Location.',
            category: `[${emotes.info}] • Information:`,
            botPerms: ['SEND_MESSAGES']
        });
    }

    async run(message, args) {
        let city = args.join(" ");
        let degreetype = "C";

        const cityerrembed = new Discord.MessageEmbed()
            .setTitle('Error!')
		    .setColor('#FFCC00')
		    .setDescription(`\`🛑\` No City Specified!`)
		    .setTimestamp()
            .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));

        const locerrembed = new Discord.MessageEmbed()
            .setTitle('Error!')
		    .setColor('#FFCC00')
		    .setDescription(`\`🛑\` Invalid \`LOCATION\`.`)
		    .setTimestamp()
            .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));

    await weather.find({search: city, degreeType: degreetype}, function(err, result) {
        if(!city) return message.channel.send({ embeds: [cityerrembed] });
        if (err || result === undefined || result.length === 0) return message.channel.send({ embeds: [locerrembed] });

        let current = result[0].current;
        let location = result[0].location;

        const Gen = [
            `*Wind**: ${current.winddisplay}`,
            `**Temperature**: ${current.temperature}°C`,
            `**Humidity**: ${current.humidity}%`,
            `**Timezone**: GMT ${location.timezone}`,
            `**Time**: ${current.observationtime}`
        ].join('\n');
        
        const embed = new Discord.MessageEmbed()
        .setAuthor(`${current.observationpoint}`)
        .setThumbnail(current.imageUrl)
        .setColor('RANDOM')
        .addField(`${current.skytext}`, `${Gen}`,
        '\u200b'
        )
        .setFooter(`Asked By ${message.author.username}`, message.author.displayAvatarURL({ dynamic: true }))
        .setTimestamp();
        message.channel.send({ embeds: [embed] })
        })        
    }
}