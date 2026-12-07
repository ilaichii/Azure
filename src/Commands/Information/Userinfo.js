const Command = require('../../Structures/Command');
const { MessageEmbed } = require('discord.js');
const moment = require('moment');
const emotes = require('../../config/emotes.json');

const flags = {
	DISCORD_EMPLOYEE: `${emotes.DISCORD_EMPLOYEE}`,
	PARTNERED_SERVER_OWNER: `${emotes.DISCORD_PARTNER}`,
	BUGHUNTER_LEVEL_1: `${emotes.BUGHUNTER_LEVEL_1}`,
	BUGHUNTER_LEVEL_2: `${emotes.BUGHUNTER_LEVEL_2}`,
	HYPESQUAD_EVENTS: `${emotes.HYPESQUAD_EVENTS}`,
	HOUSE_BRAVERY: `${emotes.BRAVERY}`,
	HOUSE_BRILLIANCE: `${emotes.BRILLIANCE}`,
	HOUSE_BALANCE: `${emotes.BALANCE}`,
	EARLY_SUPPORTER: `${emotes.EARLY_SUPPORTER}`,
	TEAM_USER: 'Team User',
	SYSTEM: 'System',
	VERIFIED_BOT: `Verified Bot`,
	EARLY_VERIFIED_BOT_DEVELOPER: `${emotes.VERIFIED_DEVELOPER}`,
	DISCORD_CERTIFIED_MODERATOR: 'Certified Moderator'
};

module.exports = class extends Command {

	constructor(...args) {
		super(...args, {
			aliases: ['user', 'ui', 'whois'],
			description: 'Displays information about a provided user or the message author.',
			category: `[${emotes.info}] • Information:`,
			usage: '\`[command]<user>, <ID>\`',
            botPerms: ['SEND_MESSAGES']
		});
	}

	async run(message, [target]) {
		const member = message.mentions.members.first () || message.guild.members.cache.get(target) || message.member;

		let checknitro;
		let nitroBadge = member.user.displayAvatarURL({ dynamic: true })
		if(nitroBadge.includes("gif")) {
			checknitro = `${emotes.nitro} Yes`
		}

		const roles = member.roles.cache
			.sort((a, b) => b.position - a.position)
			.map(role => role.toString())
			.slice(0, -1);

		const userFlags = member.user.flags ? member.user.flags.toArray() : [];
			
			const Gen = [
			`**Username:** ${member.user.username}`,
			`**Discriminator:** ${member.user.discriminator}`,
			`**ID:** ${member.id}`,
			`**Bot:** ${member.user.bot ? 'Yes' : 'No'}`,
			`**Badges:** ${userFlags.length ? userFlags.map(flag => flags[flag]).join(', ') : `${emotes.cross_a} None`}`,
			`**Nitro:** ${checknitro || `${emotes.cross_a} No`}`,
			`**Joined Discord At:** ${moment(member.user.createdTimestamp).format('L')} (${moment(member.user.createdTimestamp).fromNow()})`
			].join('\n')
			const ServerInfo = [
			`**Joined Server At:** ${moment(member.joinedAt).format('L')} (${moment(member.joinedAt).fromNow()})`,
			`**Roles [${roles.length}]:** ${roles.length < 3 ? roles.join(' , ') : roles.length > 3 ? this.client.utils.trimArray(roles) : 'None'}`,
			`**Highest Role:** ${member.roles.highest.id === message.guild.id ? 'None' : member.roles.highest.name}`
			].join('\n')
			
			const embed = new MessageEmbed()
		    .setThumbnail(member.user.displayAvatarURL({ dynamic: true, size: 512 }))
		    .setColor('a5ffd6')
		    .addField(`${emotes.crown} General User Info`, `${Gen}`)
		    .addField(`${emotes.tick} Server User Info`, `${ServerInfo}`)
		    .setTimestamp()
		    .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
	        return message.channel.send({ embeds: [embed] })
		}
	        catch(err) {
				const errembed = new MessageEmbed()
            .setTitle('Error!')
		    .setColor('#FFCC00')
		    .setDescription(`\`🛑\` Error: \`\`\`${err.message}\`\`\``)
		    .setTimestamp()
            .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
			return message.channel.send({ embeds: [errembed] })
			}
};