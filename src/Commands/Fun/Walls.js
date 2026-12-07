const Command = require('../../Structures/Command.js');
const { MessageEmbed } = require('discord.js');
const got = require('got');
const emotes = require('../../config/emotes.json');

module.exports = class extends Command {

	constructor(...args) {
		super(...args, {
			description: 'Shows random wallpaper.',
			category: `[${emotes.fun}] • Fun:`,
            botPerms: ['SEND_MESSAGES']
        });
    }
    
    async run(message, data) {
    const embed = new MessageEmbed()
        got('https://www.reddit.com/r/wallpaper/random/.json?sort=top&t=day&limit=100').then(response => {
            let content = JSON.parse(response.body);
            let permalink = content[0].data.children[0].data.permalink;
            let memeUrl = `https://reddit.com${permalink}`;
            let memeImage = content[0].data.children[0].data.url;
            let memeTitle = content[0].data.children[0].data.title;
            let memeUpvotes = content[0].data.children[0].data.ups;
            let memeNumComments = content[0].data.children[0].data.num_comments;
            embed.setTitle(`${memeTitle}`)
            embed.setURL(`${memeUrl}`)
            embed.setImage(memeImage)
            embed.setColor('RANDOM')
            embed.setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }))
            message.channel.send({ embeds: [embed] });
    }).catch(e =>{
        const errorembed = new MessageEmbed()
        .setTitle('Error!')
		.setColor('#FFCC00')
		.setDescription('\`🛑\` An Unknown Error Occured.')
		.addField('Error', `\`\`\`${e.message}\`\`\``, false)
		.setTimestamp()
        .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
        return message.channel.send({ embeds: [errorembed] })
    })
        }
    }
