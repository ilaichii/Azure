const Command = require('../../Structures/Command');
const { MessageEmbed } = require('discord.js');
const moment = require('moment');
const emotes = require('../../config/emotes.json');

const filterLevels = {
	DISABLED: 'Off',
	MEMBERS_WITHOUT_ROLES: 'No Role',
	ALL_MEMBERS: 'Everyone'
};

const verificationLevels = {
	NONE: 'None',
	LOW: 'Low',
	MEDIUM: 'Medium',
	HIGH: '(╯°□°）╯︵ ┻━┻',
	VERY_HIGH: '┻━┻ ﾐヽ(ಠ益ಠ)ノ彡┻━┻'
};

const regions = {
	brazil: 'Brazil',
	europe: 'Europe',
	hongkong: 'Hong Kong',
	india: 'India',
	japan: 'Japan',
	russia: 'Russia',
	singapore: 'Singapore',
	southafrica: 'South Africa',
	sydeny: 'Sydeny',
	'us-central': 'US Central',
	'us-east': 'US East',
	'us-west': 'US West',
	'us-south': 'US South'
};

module.exports = class extends Command {

	constructor(...args) {
		super(...args, {
			aliases: ['server', 'guild', 'si'],
			description: 'Displays information about the Server.',
			category: `[${emotes.info}] • Information:`,
			usage: '\`[command]\`',
            botPerms: ['SEND_MESSAGES']
		});
	}

	async run(message) {
		const roles = message.guild.roles.cache.sort((a, b) => b.position - a.position).map(role => role.toString());
		const members = message.guild.members.cache;
		const channels = message.guild.channels.cache;
		const emojis = message.guild.emojis.cache;
		const sowner = await message.guild.fetchOwner();

		const General = [
			`**Name:** ${message.guild.name}`,
			`**ID:** ${message.guild.id}`,
			`**Owner:** ${sowner.user.tag}`,
			`**OwnerID:** ${message.guild.ownerId}`,
			`**Verification Level:** ${verificationLevels[message.guild.verificationLevel]}`,
			`**Boosts:** ${message.guild.premiumSubscriptionCount}`,
			`**Boost Tier:** ${message.guild.premiumTier}`,
			`**Time Created:** ${moment(message.guild.createdTimestamp).format('L')} (${moment(message.guild.createdTimestamp).fromNow()})`
		].join('\n');

		const Stats = [
			`**Member Count:** ${message.guild.memberCount}`,
			`**Users:** ${members.filter(member => !member.user.bot).size}`,
			`**Bots:** ${members.filter(member => member.user.bot).size}`,
			`**Role Count:** ${roles.length}`,
			`**Emoji Count:** ${emojis.size}`,
			`**Text Channels:** ${channels.filter(channel => channel.type === 'GUILD_TEXT').size}`,
			`**Voice Channels:** ${channels.filter(channel => channel.type === 'GUILD_VOICE').size}`
		].join('\n');

		const Roles = [
			`${roles.length < 3 ? roles.join(', ') : roles.length > 3 ? this.client.utils.trimArray(roles) : 'None'}`
		];

		const embed = new MessageEmbed()
		.setColor('98F5FF')
		.setThumbnail(message.guild.iconURL({ dynamic: true }))
		.addField(`${emotes.crown} General`, `${General}`)
		.addField(`${emotes.tick} Statistics`, `${Stats}`,
			'\u200b'
		)
		.addField(`✨ Roles [${roles.length - 1}]`, `${Roles}`)
		.setTimestamp()
		.setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
	    message.channel.send({ embeds: [embed] });
}

};