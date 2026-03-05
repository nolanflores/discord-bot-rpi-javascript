import "dotenv/config";
import WebSocket from "ws";
import { sendMessage, sendEmbed, rule34, slots, warSummary, majorOrder } from "./commands.js";

const ws = new WebSocket("wss://gateway.discord.gg/?v=10&encoding=json");

ws.onopen = () => {
    const identifyPayload = {
        op: 2,
        d: {
            token: process.env.DISCORD_TOKEN,
            intents: (1 << 9) | (1 << 12) | (1 << 15), //GUILD_MESSAGES, DIRECT_MESSAGES, MESSAGE_CONTENT
            properties: {
                $os: "linux",
                $browser: "discord.js",
                $device: "discord.js"
            }
        }
    };
    ws.send(JSON.stringify(identifyPayload));
};

ws.onerror = (error) => {
    console.error("WebSocket error:", error);
};

let heartbeatInterval = null;
let lastSequenceNumber = null;
ws.onmessage = (event) => {
    const data = JSON.parse(event.data);

    if(data.op === 10){// Hello event, start heartbeat
        if(heartbeatInterval)
            clearInterval(heartbeatInterval);
        const jitter = data.d.heartbeat_interval * Math.random();
        setTimeout(() => {
            ws.send(JSON.stringify({
                op: 1,
                d: null
            }));
        }, jitter);
        heartbeatInterval = setInterval(() => {
            ws.send(JSON.stringify({
                op: 1,
                d: lastSequenceNumber
            }));
        }, data.d.heartbeat_interval);
    }else if(data.op === 11){// Heartbeat ACK
        return;
    }

    if(data.t === "MESSAGE_CREATE" && data.d){
        if(data.d.content[0] !== '!')
            return;
        const channelId = data.d.channel_id;
        const command = data.d.content.split(' ')[0];
        const content = data.d.content.substring(command.length).trim();
        switch(command){
            case "!say":
				if(content.includes("http"))
					sendMessage(channelId, "https://tenor.com/view/buddy-no-image-perms-gif-18006828907471357785");
				else
                	sendMessage(channelId, content);
                break;
            case "!rule34":
                rule34(channelId, content);
                break;
            case "!slots":
                slots(channelId);
                break;
            case "!sell":
                sendMessage(channelId, "https://tenor.com/view/say-what-gif-7766983");
                break;
			case "!buddy":
				sendMessage(channelId, "https://tenor.com/view/hey-buddy-you-have-to-be-quiet-people-don%27t-like-you-hey-buddy-you-have-to-be-quiet-because-hey-buddy-you-have-to-be-quiet-because-people-don%27t-like-you-gif-3338348331317023398");
		        break;
			case "!sold":
				sendMessage(channelId, "https://cdn.discordapp.com/attachments/945070791949709362/1406421859397795840/IMG_4698.gif");
		        break;
	    	case "!bust":
				sendMessage(channelId, "https://media.discordapp.net/attachments/945070791949709362/1146307918447255552/bust.gif");
			    break;
	    	case "!slap":
				sendMessage(channelId, "https://tenor.com/view/nic-cage-nicolas-cage-slap-mom-and-dad-inhale-gif-22714577");
			    break;
	    	case "!react":
				sendMessage(channelId, "https://tenor.com/view/soldier-soldier-tf2-tf2-soldier-gaming-gif-5369387296864231941");
			    break;
	    	case "!pray":
				sendMessage(channelId, "https://tenor.com/view/collusion-trump-jabba-the-hut-gif-13001238");
			    break;
	    	case "!whip":
				sendMessage(channelId, "https://tenor.com/view/whipping-johnny-rico-gif-19817777");
			    break;
	    	case "!tap":
				sendMessage(channelId, "https://tenor.com/view/nemo-tap-glass-hello-gif-15153530");
			    break;
	    	case "!nuke":
				sendMessage(channelId, "https://cdn.discordapp.com/attachments/945070791949709362/1389203749565890600/Yapyap.gif");
			    break;
	    	case "!notice":
				sendMessage(channelId, "https://tenor.com/view/brendan-frasier-oscars-meme-glasses-gif-17794317351170463418");
			    break;
            case "!winner":
				sendMessage(channelId, "https://tenor.com/view/epic-win-gif-18390652");
			    break;
	    	case "!war":
				warSummary(channelId);
			    break;
	    	case "!mo":
				majorOrder(channelId);
			    break;
	    	case "!help":
				sendEmbed(channelId, "Command List", "say + message, rule34 + search, slots,\nsell, sold, buddy, bust, slap, react,\npray, whip, tap, nuke, war, winner", 0x3B6D7B);
		        break;
        	default:
                break;
        }
    }
};

ws.onclose = (event) => {
    if (heartbeatInterval) clearInterval(heartbeatInterval);
};