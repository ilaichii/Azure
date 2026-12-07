const { MessageEmbed } = require('discord.js');
const Command = require('../../Structures/Command');

module.exports = class extends Command {

	constructor(...args) {
		super(...args, {
			description: 'Displays all the commands in the bot',
			category: '[📣] • Utilities:',
            botPerms: ['SEND_MESSAGES'],
			usage: '\`[command]\`'
		});
	}

	async run(message, [command]) {
		const InviteLink = '';
		const embed = new MessageEmbed()
			.setColor('2ec4b6')
			.setAuthor(`Help Menu`)
			.setThumbnail(this.client.user.displayAvatarURL())
			.setFooter(`Requested by ${message.author.username}`, message.author.displayAvatarURL({ dynamic: true }))
			.setTimestamp();

			if (command) {
				const cmd = this.client.commands.get(command) || this.client.commands.get(this.client.aliases.get(command));
				
	            if (!cmd) return message.channel.send(`> Error, Command not found.\n> ***Command Names are Case-Sensitive!**`);

			embed.setAuthor(`${this.client.utils.capitalise(cmd.name)}`, this.client.user.displayAvatarURL());
			const ComDes = [
				`**Aliases:** ${cmd.aliases.length ? cmd.aliases.map(alias => `\`${alias}\``).join(' ') : `${cmd.name}`}`,
				`**Description:** ${cmd.description}`,
				`**Cooldown:** \`${cmd.cooldown}\`s`,
				`**User Required Permission(s):** \`${cmd.reqPerms}\``,
				`**Usage:** ${cmd.usage}`
			].join('\n')
			embed.setDescription(`${ComDes}`);

			return message.channel.send({ embeds: [embed] });
		} else {
			const Des = [
				`Prefix: \`${this.client.prefix}\``,
				`Invite Me: **[Here](${InviteLink})**`,
				`**For Per-Command Help:**\n\`Use -help [command/alias]\``
			].join('\n');
			embed.setDescription(`${Des}`);
			let categories;
			if (!this.client.owners.includes(message.author.id)) {
				categories = this.client.utils.removeDuplicates(this.client.commands.filter(cmd => cmd.category !== 'Developer').map(cmd => cmd.category));
			} else {
				categories = this.client.utils.removeDuplicates(this.client.commands.map(cmd => cmd.category));
			}

			for (const category of categories) {
				embed.addField(`**${this.client.utils.capitalise(category)}**`, this.client.commands.filter(cmd =>
					cmd.category === category).map(cmd => `\`${cmd.name}\``).join(' ┃ '));
			}
			return message.channel.send({ embeds: [embed] });
		}
	}

};