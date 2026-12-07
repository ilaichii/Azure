const { Collection, MessageEmbed } = require('discord.js');
const Event = require('../../Structures/Event');

module.exports = class extends Event {

	async run(message) {
		const InviteLink = '';

		const mentionRegex = RegExp(`^<@!?${this.client.user.id}>$`);
		const mentionRegexPrefix = RegExp(`^<@!?${this.client.user.id}> `);

		if (message.author.bot) return;

		if (message.content.match(mentionRegex)) {
			const menembed = new MessageEmbed()
					.setTitle('Hello!')
					.setThumbnail(this.client.user.displayAvatarURL())
					.setColor('#00D9AD')
					.setDescription(`I am <@${this.client.user.id}> a Multi-Functional Discord Bot!\n**Prefix**: \`${this.client.prefix}\`\n[Add Me In You Server](${InviteLink})\n**Setup**(Required):\nFor Smooth Functioning make sure my Default Role is placed above all Roles.`)
					.setTimestamp()
					.setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
					return message.channel.send({ embeds: [menembed] });
			}

		const prefix = message.content.match(mentionRegexPrefix) ?
			message.content.match(mentionRegexPrefix)[0] : this.client.prefix;
		
		if (!message.content.startsWith(prefix)) return;

		const [cmd, ...args] = message.content.slice(prefix.length).split(/ +/g); //.trim() before .spilt [(prefix) (command)] else [(prefix)(command)]

		const command = this.client.commands.get(cmd.toLowerCase()) || this.client.commands.get(this.client.aliases.get(cmd.toLowerCase()));
		if (command) {

			if (command.ownerOnly && !this.client.utils.checkOwner(message.author.id)) {
				const devembed = new MessageEmbed()
					.setTitle('Error!')
					.setColor('#FFCC00')
					.setDescription('Sorry, **this Command is exclusive only to the Developers**.')
					.setTimestamp()
					.setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
					return message.channel.send({ embeds: [devembed] });
				}

			if (command.args && !args.length) {
				const argsembed = new MessageEmbed()
					.setTitle('Error!')
					.setColor('#FFCC00')
					.setDescription(`Arguments are required for this command. Usage: ${command.usage ?
						command.usage : 'This command doesn\'t have a usage format'}`)
					.setTimestamp()
					.setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
					return message.channel.send({ embeds: [argsembed] });
				}
			
			if (message.guild) {
				const userPermCheck = command.userPerms ? this.client.defaultPerms.add(command.userPerms) : this.client.defaultPerms;
				if (userPermCheck) {
					const missing = message.channel.permissionsFor(message.member).missing(userPermCheck);
					if (missing.length) {  
					const UserPermembed = new MessageEmbed()
						.setTitle('Error!')
						.setColor('#FFCC00')
						.setDescription(`Only Users having \`${this.client.utils.formatArray(missing.map(this.client.utils.formatPerms))}\` Permission(s) can use this Command.`)
						.setTimestamp()
						.setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
						return message.channel.send({ embeds: [UserPermembed] });
					}
				}

				const botPermCheck = command.botPerms ? this.client.defaultPerms.add(command.botPerms) : this.client.defaultPerms;
				if (botPermCheck) {
					const channel = message.channel;
					const missing = message.channel.permissionsFor(this.client.user).missing(botPermCheck);
					if (missing.length) { 
					const BotMsgPermEmbed = new MessageEmbed()
						.setTitle('Please Try Again!')
						.setColor('#FFCC00')
						.setDescription(`**It Looks Like I had \`SEND_MESSAGES\` Permission disabled in this Channel.**\n**__I have \`Temporarily\` made the Changes please contact the \`Server Admins\` and let them know to Enable the \`Correct Permissions\` for Me!__**`)
						.setTimestamp()
						.setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));

					const BotPermembed = new MessageEmbed()
						.setTitle('Error!')
						.setColor('#FFCC00')
						.setDescription(`I require \`${this.client.utils.formatArray(missing.map(this.client.utils.formatPerms))}\` Permission(s) to execute this Command.`)
						.setTimestamp()
						.setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
						return message.channel.send({ embeds: [BotPermembed] }).catch(err => channel.updateOverwrite(this.client.user, {
							SEND_MESSAGES: true,
						}).then(message.author.send({ embeds: [BotMsgPermEmbed] }).catch(err => message.channel.send({ embeds: [BotMsgPermEmbed] }))))
					}
				}
			}

			if (!this.client.cooldowns.has(command.name)) {
				this.client.cooldowns.set(command.name, new Collection());
			}
			
			const now = Date.now();
			const timestamps = this.client.cooldowns.get(command.name);
			const cooldownAmount = command.cooldown * 1000;
			
			if (timestamps.has(message.author.id)) {
				const expirationTime = timestamps.get(message.author.id) + cooldownAmount;
			
				if (now < expirationTime) {
					const timeLeft = (expirationTime - now) / 1000;
					const cdembed = new MessageEmbed()
					.setTitle('Ayy, Chill Down')
					.setColor('#FFCC00')
					.setDescription(`**Hold On!** You are under Cooldown.\n__You can use this Command again in \`${timeLeft.toFixed(1)}\`s__`)
					.setTimestamp()
					.setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
					return message.channel.send({ embeds: [cdembed] });
				}
			}
			timestamps.set(message.author.id, now);
			setTimeout(() => timestamps.delete(message.author.id), cooldownAmount);

			command.run(message, args);
		}
	}

};