const { MessageEmbed } = require('discord.js');
const Event = require('../../Structures/Event');

module.exports = class extends Event {

	async run(guild) {
        const channel = guild.channels.cache.find(channel => channel.type === 'GUILD_TEXT' && channel.permissionsFor(guild.me).has('Permissions.FLAGS.SEND_MESSAGES'));

		if(!channel) return;

		const sowner = await guild.fetchOwner();
		const InviteLink = '';
        
		const embed = new MessageEmbed()
        .setTitle('Greetings!')
		.setThumbnail(this.client.user.displayAvatarURL())
		.setColor('#00D9AD')
		.setDescription(`Heyyo! Thanks For Adding Me\n\`*MAKE SURE TO READ THE SETUP BEFORE USING ME!\`\nI am <@${this.client.user.id}> a Multi-Functional Discord Bot!\n**Prefix**: \`${this.client.prefix}\`\n[Add Me In You Server](${InviteLink})\n**Setup**(Required):\nFor Smooth Functioning make sure my Default Role is placed above all Roles.`)
		.setTimestamp()
		.setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
        sowner.user.send({ embeds: [embed] }).catch((err) =>
		channel.send({ embeds: [embed] })
		)
    }

};