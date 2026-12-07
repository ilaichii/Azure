const Command = require('../../Structures/Command');
const { MessageEmbed } = require('discord.js');
const emotes = require('../../config/emotes.json');
const { resolve } = require('path/posix');

module.exports = class extends Command {

	constructor(...args) {
		super(...args, {
			description: 'Lists all the server the bot is in.',
            category: `[${emotes.dev}] • Developer:`,
            botPerms: ['SEND_MESSAGES'],
            ownerOnly: true
        });
    }
    
    async run(message, args) {
        const guilds = Array.from(this.client.guilds.cache.values());

        const generateEmbed = async start => {
        const current = guilds.slice(start, start + 10)

    // you can of course customise this embed however you want
        const embed = new MessageEmbed()
        .setColor('RANDOM')
        .setTimestamp()
        .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }))
        .setTitle(`Total Servers: ${guilds.length}`)
        current.forEach(async g => embed.addField(`${g.name}`, `**ID:** ${g.id}\n**Owner:** ${(await g.fetchOwner()).user.tag}\n**Owner ID:** ${g.ownerId}\n**Members:** ${g.memberCount}`))
        return await embed
}

  // edit: you can store the message author like this:
        const author = message.author

  // send the embed with the first 10 guilds
        message.channel.send({ embeds: [await generateEmbed(0)] }).then(message => {
    // exit if there is only one page of guilds (no need for all of this)
        if (guilds.length <= 10) return
    // react with the right arrow (so that the user can click it) (left arrow isn't needed because it is the start)
        message.react('➡️')
        const collector = message.createReactionCollector({
            filter: (reaction, user) => ['⬅️', '➡️'].includes(reaction.emoji.name) && user.id === author.id, 
            time: 60000
        })

        let currentIndex = 0
        collector.on('collect', reaction => {
      // remove the existing reactions
        message.reactions.removeAll().then(async () => {
        // increase/decrease index
        reaction.emoji.name === '⬅️' ? currentIndex -= 10 : currentIndex += 10
        // edit message with new embed
        message.edit({ embeds: [await generateEmbed(currentIndex)] })
        // react with left arrow if it isn't the start (await is used so that the right arrow always goes after the left)
        if (currentIndex !== 0) await message.react('⬅️')
        // react with right arrow if it isn't the end
        if (currentIndex + 10 < guilds.length) message.react('➡️')
    })
    })
})
    }
}