const Command = require('../../Structures/Command.js');
const  Discord  = require('discord.js');
const emotes = require('../../config/emotes.json');
const fetch = require('node-fetch');

module.exports = class extends Command {

	constructor(...args) {
		super(...args, {
			description: 'Displays Covid status of the provided location.',
			category: `[${emotes.info}] • Information:`,
            botPerms: ['SEND_MESSAGES']
		});
	}

async run(message, args) {
    const qembed = new Discord.MessageEmbed()
		.setTitle('Incorrect Usage!')
		.setColor('#FFC75F')
		.setDescription('\`🛑\` Please Provide the location you want to Search.')
		.addField('Missing Arguments', '\`\`\`<world> | Country <Country Name> | Continent <Continent Name>\`\`\`', false)
		.addField('Usage', '\`\`\`<world> | Country <Country Name> | Continent <Continent Name>\`\`\`', false)
		.setTimestamp()
        .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));

    if (!args[0]) return message.channel.send({ embeds: [qembed] })
        if (this.client.utils.capitalise(args[0]) === 'Country') {
            const country = args.slice(1).join(' ')
            if (!args[1]) return message.channel.send({ embeds: [qembed] })
            const stats = await fetch(`https://disease.sh/v3/covid-19/countries/${encodeURIComponent(country)}`).then(response => response.json())
            
            const errembed = new Discord.MessageEmbed()
            .setTitle('Error!')
		    .setColor('#FFCC00')
		    .setDescription('\`🛑\` Country either not found or doesn\t have any cases.')
		    .setTimestamp()
            .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
            
            if (stats.message === 'Country not found or doesn\'t have any cases') return message.channel.send({ embeds: [errembed] })
            const embed = new Discord.MessageEmbed()
                .setAuthor(`${this.client.utils.capitalise(country)}`, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }))
                .setColor('#e8205b')
                .setThumbnail(stats.countryInfo.flag || this.client.user.displayAvatarURL())
                .addField('**Total Cases**', stats.cases.toLocaleString(), false)
                .addField('**New Cases**', stats.todayCases.toLocaleString(), false)
                .addField('**Total Deaths**', stats.deaths.toLocaleString(), false)
                .addField('**New Deaths**', stats.todayDeaths.toLocaleString(), false)
                .addField('**Recovered**', stats.recovered.toLocaleString(), false)
                .addField('**Critical**', stats.critical.toLocaleString(), false)
                .setFooter(`Requested by ${message.author.tag}`, message.author.displayAvatarURL({ dynamic: true }))
                .setTimestamp()
            message.channel.send({ embeds: [embed] })
        } else if (this.client.utils.capitalise(args[0]) === 'Continent') {
            let continent = args.slice(1).join(' ')
            if (!args[1]) return message.channel.send({ embeds: [qembed] })
            if (this.client.utils.capitalise(args[1]) === 'North' && this.client.utils.capitalise(args[2]) === 'America') continent = 'North America'
            if (this.client.utils.capitalise(args[1]) === 'South' && this.client.utils.capitalise(args[2]) === 'America') continent = 'South America'
            if (this.client.utils.capitalise(args[1]) === ('Australia' || 'Oceania')) continent = 'Australia/Oceania'

            const stats = await fetch(`https://disease.sh/v3/covid-19/continents/${encodeURIComponent(continent)}`).then(response => response.json())
            
            const errembed = new Discord.MessageEmbed()
            .setTitle('Error!')
		    .setColor('#FFCC00')
		    .setDescription('\`🛑\` Continent either not found or doesn\t have any cases.')
		    .setTimestamp()
            .setFooter(this.client.user.username, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }));
            
            if (stats.message === 'Continent not found or doesn\'t have any cases') return message.channel.send({ embeds: [errembed] })
            const embed = new Discord.MessageEmbed()
                .setAuthor(`${this.client.utils.capitalise(continent)}`, this.client.user.displayAvatarURL({ dynamic: true, size: 512 }))
                .setColor('#e8205b')
                .setThumbnail('https://img.icons8.com/color/452/world-map-continents.png' || this.client.user.displayAvatarURL())
                .addField('**Total Cases**', stats.cases.toLocaleString(), false)
                .addField('**New Cases**', stats.todayCases.toLocaleString(), false)
                .addField('**Total Deaths**', stats.deaths.toLocaleString(), false)
                .addField('**New Deaths**', stats.todayDeaths.toLocaleString(), false)
                .addField('**Active Cases**', stats.active.toLocaleString(), false)
                .addField('**Recovered**', stats.recovered.toLocaleString(), false)
                .addField('**Critical**', stats.critical.toLocaleString(), false)
                .setFooter(`Requested by ${message.author.tag}`, message.author.displayAvatarURL({ dynamic: true }))
                .setTimestamp()
            message.channel.send({ embeds: [embed] })
        } else {
            const stats = await fetch('https://disease.sh/v3/covid-19/all').then(response => response.json())
            const embed = new Discord.MessageEmbed()
                .setAuthor('World', this.client.user.displayAvatarURL({ dynamic: true, size: 512 }))
                .setThumbnail('https://icon-library.com/images/facebook-globe-icon/facebook-globe-icon-10.jpg' || this.client.user.displayAvatarURL())
                .setColor('#e8205b')
                .addField('**Total Cases**', stats.cases.toLocaleString(), false)
                .addField('**New Cases**', stats.todayCases.toLocaleString(), false)
                .addField('**Total Deaths**', stats.deaths.toLocaleString(), false)
                .addField('**New Deaths**', stats.todayDeaths.toLocaleString(), false)
                .addField('**Recovered**', stats.recovered.toLocaleString(), false)
                .addField('**Cases/Million**', stats.casesPerOneMillion.toLocaleString(), false)
                .addField('**Deaths/Million**', stats.deathsPerOneMillion.toLocaleString(), false)
                .addField('**Countries Affected**', stats.affectedCountries.toLocaleString(), false)
                .setFooter(`Requested by ${message.author.tag}`, message.author.displayAvatarURL({ dynamic: true }))
                .setTimestamp()
            message.channel.send({ embeds: [embed] })
            }}
        }