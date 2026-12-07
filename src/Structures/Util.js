const path = require('path');
const { promisify } = require('util');
const glob = promisify(require('glob'));
const Command = require('./Command.js');
const Event = require('./Event.js');
const SlashCommand = require('./SlashCommands.js');

module.exports = class Util {

	constructor(client) {
		this.client = client;
	}

	isClass(input) {
		return typeof input === 'function' &&
        typeof input.prototype === 'object' &&
        input.toString().substring(0, 5) === 'class';
	}

	get directory() {
		return `${path.dirname(require.main.filename)}${path.sep}`;
	}

	trimArray(arr, maxLen = 3) {
		if (arr.length > maxLen) {
			const len = arr.length - maxLen;
			arr = arr.slice(0, maxLen);
			arr.push(`**__${len}__ More...**`);
		}
		return arr;
	}

	formatBytes(bytes) {
		if (bytes === 0) return '0 Bytes';
		const sizes = ['Bytes', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];
		const i = Math.floor(Math.log(bytes) / Math.log(1024));
		return `${parseFloat((bytes / Math.pow(1024, i)).toFixed(2))} ${sizes[i]}`;
	}

	removeDuplicates(arr) {
		return [...new Set(arr)];
	}

	capitalise(string) {
		return string.split(' ').map(str => str.slice(0, 1).toUpperCase() + str.slice(1)).join(' ');
	}

	checkOwner(target) {
		return this.client.owners.includes(target);
	}
	
	categoryCheck(category, message) {
        category = category.toLowerCase();
        switch (category) {
            case 'Developer':
                return this.checkOwner(message.author.id); // Hide Owner Commands
            //case 'moderation':
                //return message.member.hasPermission('MANAGE_MESSAGES'); // // Hide Mod Commands if they don't have the MANAGE_MESSAGES permission (common mod perm)
                //case 'administrative':
                //return message.member.hasPermission('BAN_MEMBERS'); // Hide Admin Commands if they don't have the BAN_MEMBERS permission (common admin perm)
            case 'nsfw':
                return message.channel.nsfw; // Hide NSFW
                //case 'tch':
                    //return message.guild.id === '' // Add guild-specific Command hiding
            default:
                return true;
        }
    }
	
	comparePerms(members, target) {
		return members.roles.highest.position < target.roles.highest.position
	}
	formatPerms(perm) {
		return perm
				.toLowerCase()
				.replace(/(^|"|_)(\S)/g, (s) => s.toUpperCase())
				.replace(/_/g, ' ')
				.replace(/Guild/g, 'Server')
				.replace(/Use Vad/g, 'Use Voice Acitvity');
	}

	formatArray(array, type = 'conjunction') {
		return new Intl.ListFormat('en-GB', { style: 'short', type: type }).format(array);
	}

	async loadCommands() {
		return glob(`${this.directory}Commands/**/*.js`).then(commands => {
			for (const commandFile of commands) {
				delete require.cache[commandFile];
				const { name } = path.parse(commandFile);
				const File = require(commandFile);
				if (!this.isClass(File)) throw new TypeError(`Command ${name} doesn't export a class.`);
				const command = new File(this.client, name.toLowerCase());
				if (!(command instanceof Command)) throw new TypeError(`Comamnd ${name} doesnt belong in Commands.`);
				this.client.commands.set(command.name, command);
				if (command.aliases.length) {
					for (const alias of command.aliases) {
						this.client.aliases.set(alias, command.name);
					}
				}
			}
		});
	}

	async loadSlashCommands() {
		return glob(`${this.directory}SlashCommands/**/*.js`).then(slashcommands => {
			for (const commandFile of slashcommands) {
				delete require.cache[commandFile];
				const { name } = path.parse(commandFile);
				const File = require(commandFile);
				if (!this.isClass(File)) throw new TypeError(`SlashCommand ${name} doesn't export a class.`);
				const slashcommand = new File(this.client, name.toLowerCase());
				if (!(slashcommand instanceof SlashCommand)) throw new TypeError(`SlashComamnd ${name} doesnt belong in SlashCommands.`);
				this.client.slashcommands.set(slashcommand.name, slashcommand);
				if (slashcommand.aliases.length) {
					for (const alias of slashcommand.aliases) {
						this.client.aliases.set(alias, slashcommand.name);
					}
				}
			}
		});
	}

	async loadEvents() {
		return glob(`${this.directory}Events/**/*.js`).then(events => {
			for (const eventFile of events) {
				delete require.cache[eventFile];
				const { name } = path.parse(eventFile);
				const File = require(eventFile);
				if (!this.isClass(File)) throw new TypeError(`Event ${name} doesn't export a class!`);
				const event = new File(this.client, name);
				if (!(event instanceof Event)) throw new TypeError(`Event ${name} doesn't belong in Events`);
				this.client.events.set(event.name, event);
				event.emitter[event.type](name, (...args) => event.run(...args));
			}
		});
	}

};