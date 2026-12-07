const Discord = require('discord.js');
const Scraper = require('mal-scraper');
const Command = require('../../Structures/Command');
const emotes = require('../../config/emotes.json');

module.exports = class extends Command {
	
    constructor(...args) {
        super(...args, {
            description: 'Shows the info of the provided anime.',
            category: `[${emotes.info}] • Information:`,
            botPerms: ['SEND_MESSAGES']
        });
    }

    async run(message, args) {
        let Text = args.join(" ");

        const txterrembed = new Discord.MessageEmbed()
        .setTitle('Error!')
		.setColor('#FFCC00')
		.setDescription('\`🛑\` Please provide an Anime.')
		.setTimestamp()
        .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));

        if (!Text) return message.channel.send({ embeds: [txterrembed] });
    
        const txtsizeembed = new Discord.MessageEmbed()
        .setTitle('Error!')
		.setColor('#FFCC00')
		.setDescription('\`🛑\` Search limit exceeded [200 Characters].')
		.addField('Error', `\`\`\`${e.message}\`\`\``, false)
		.setTimestamp()
        .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));

        if (Text.length > 200) return message.channel.send({ embeds: [txtsizeembed] });
    
        let Replaced = Text.replace(/ /g, " ");
    
        const prcembed = new Discord.MessageEmbed()
        .setTitle(`Searching Anime. . .`)
        .setColor('#6897AF')
        let Msg = await message.channel.send({ embeds: [prcembed] });
    
        let Anime;
    
        let Embed;
    
        try {
    
        Anime = await Scraper.getInfoFromName(Replaced);
    
        if (!Anime.genres[0] || Anime.genres[0] === null) Anime.genres[0] = "None";

        if (!Anime.synonyms[0] || Anime.synonyms[0] === null) Anime.synonyms[0] = "None";
        
        await Msg.delete();
    
        Embed = new Discord.MessageEmbed()
        .setColor('#C8F8FF')
        .setURL(Anime.url)
        .setTitle(Anime.title)
        .setDescription(Anime.synopsis)
        .addField(`Status`, Anime.status, false)
        .addField(`Premiered`, Anime.premiered, false)
        .addField(`Episodes`, Anime.episodes, false)
        .addField(`Duration`, Anime.duration, false)
        .addField(`Popularity`, Anime.popularity, false)
        .addField(`Score`, Anime.score, false)
        .addField(`Type`, Anime.type, false)
        .addField(`Also Known As`, Anime.synonyms.join(", "))
        .addField(`Genres`, Anime.genres.join(", "))
        //.setThumbnail(Anime.picture)
        .setFooter(`Requested by ${message.author.username}`, message.author.displayAvatarURL({ dynamic: true }))
        .setTimestamp();
        message.channel.send({ embeds: [Embed] });
    
        } catch (error) {
        //console.log(error)
        const errorembed = new Discord.MessageEmbed()
        .setTitle('Error!')
		.setColor('#FFCC00')
		.setDescription('\`🛑\` The provided Anime was not found.')
		.setTimestamp()
        .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
        return message.channel.send({ embeds: [errorembed] })
        };
        
    }
}