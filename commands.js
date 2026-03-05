import axios from 'axios';

async function sendMessage(channelId, content) {
    try {
        const message = content[0] !== "!" ? content : "No.";
        const response = await axios.post(`https://discord.com/api/v10/channels/${channelId}/messages`, 
            { content: message },
            {
                headers: {
                    "Authorization": `Bot ${process.env.DISCORD_TOKEN}`,
                    "Content-Type": "application/json"
                }
            }
        );
        return response.data.id;
    } catch (error) {
        console.error('Error sending message:', error.response?.data || error.message);
        throw error;
    }
}

async function sendEmbed(channelId, title, description, color) {
    try {
        const embed = {
            color: color
        };
        if (title) embed.title = title;
        if (description) embed.description = description;

        const response = await axios.post(
            `https://discord.com/api/v10/channels/${channelId}/messages`,
            {
                embeds: [embed]
            },
            {
                headers: {
                    "Authorization": `Bot ${process.env.DISCORD_TOKEN}`,
                    "Content-Type": "application/json"
                }
            }
        );    
    } catch (error) {
        console.error("Error Sending embed.");
	throw error;
    }
}

async function editMessage(channelID, messageId, content) {
    try {
        await axios.patch(`https://discord.com/api/v10/channels/${channelID}/messages/${messageId}`,
            { content: content },
            {
                headers: {
                    "Authorization": `Bot ${process.env.DISCORD_TOKEN}`,
                    "Content-Type": "application/json"
                }
            }
        );
    } catch (error) {
        console.error('Error editing message:', error.response?.data || error.message);
        throw error;
    }
}



async function rule34(channelID, content) {
    try {
        const response = await axios.get('https://rule34.xxx/autocomplete.php', {
            params: { q: content },
            headers: {'Referer': 'https://rule34.xxx/'}
        });
        let message = "";
        response.data.forEach(tag => {
            message += `${tag.label.replaceAll("_"," ")}\n`;
        });
        if(message.length === 0)
            message = "No results found.";
        sendMessage(channelID, message);
    } catch (error) {
        console.error('Error fetching autocomplete results:', error.response?.status, error.message);
    }
}


async function slots(channelID){
    const symbols = [":cherries:", ":lemon:", ":tangerine:", ":watermelon:", ":grapes:", ":bell:", ":coin:", ":banana:", ":gem:", ":star:"];
    let sl = [":yellow_square:", ":yellow_square:", ":yellow_square:"];
    const message = await sendMessage(channelID, sl.join(" "));
    for(let i = 0; i < 3; i++){
        const randomIndex = Math.floor(Math.random() * 10);
        sl[i] = symbols[randomIndex];
        await new Promise(resolve => setTimeout(resolve, 1000));
        await editMessage(channelID, message, sl.join(" "));
    }
    await new Promise(resolve => setTimeout(resolve, 1000));
    if(sl[0] === sl[1] && sl[1] === sl[2])
        editMessage(channelID, message, `${sl.join(" ")}\nYou won!`);
    else
        editMessage(channelID, message, `${sl.join(" ")}\nBetter luck next time.`);
}


async function warSummary(channelID){
	try{
		const response = (await axios.get("https://helldiverstrainingmanual.com/api/v1/war/campaign")).data;
		response.sort((a,b)=>b.players-a.players);
		let planets = "";
		for(let i = 0; i < 5; i++){
			planets += `${response[i].name} | ${response[i].faction}\n${response[i].players} Current Divers\n${Math.round(response[i].percentage * 100)/100}% Liberated`;
			if(i < 4){
				planets += "\n\n";
			}
		}
		sendEmbed(channelID, "Active Planets", planets, 0xFFE900);
	}catch(error){
		console.error("Error fetching war status: ", error.message);
	}
}


async function majorOrder(channelId){
	try{
		const response = (await axios.get("https://helldiverstrainingmanual.com/api/v1/war/major-orders")).data;
		let orders = "";
		for(let i = 0; i < response.length; i++){
			orders += `${response[i].setting.overrideTitle}\n${response[i].setting.overrideBrief}\n`;
			if(response[i].setting.taskDescription != "")
				orders += `${response[i].setting.taskDescription}\n`;
			let days = Math.floor(response[i].expiresIn / 86400);
			let hours = Math.floor((response[i].expiresIn%86400)/3600);
			orders += `Expires in ${days} days and ${hours} hours.\n`;
		}
		sendEmbed(channelId, "High Command Orders", orders, 0xFFE900);
	}catch(error){
		console.error("Error fetching major order: ", error.message);
	}
}

export { sendMessage, sendEmbed, rule34, slots, warSummary, majorOrder };