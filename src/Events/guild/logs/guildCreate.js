const Discord = require('discord.js');
const Event = require('../../../Structures/Event');

module.exports = class extends Event {
    async run(guild) {
            const channelId = '';
            const channel = this.client.channels.cache.get(channelId); //This Gets That Channel
            if(!channel) return; //If the channel is invalid it returns
		    const sowner = await guild.fetchOwner();
            const embed = new Discord.MessageEmbed()
                .setTitle('Heyyo, I have joined New Server!')
                .setDescription(`**Name:** ${guild.name}\n**ID:** ${guild.id}\n**Total Members:** ${guild.memberCount}\n**Owner:** ${sowner.user.tag}\n**Owner ID:** ${guild.ownerId || 'Error fetching the Owner\'s ID'}s`)
                .setTimestamp()
                .setColor('#00D9AD')
                .setFooter(`Total Servers: ${this.client.guilds.cache.size}`);
            channel.send({ embeds: [embed] });
    }

};