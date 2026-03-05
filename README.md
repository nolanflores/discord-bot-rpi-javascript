# Discord Bot - Javascript Implementation

A Discord bot based on the Nodejs WS and Axios libraries to connect with Discord's endpoints.
This bot connects to the Discord Gateway API and Discord REST API to read and respond to commands.
It was created to be run continuosly on a Raspberry Pi, but it can be run on other systems with Nodejs.

## Disclaimer

Using this bot on your own requires that you setup a bot account on the Discord dev website to obtain a Bot token. Extra authorization is also required if your bot becomes a member of more than 100 servers. It is your duty to make sure you are following Discord's terms of service.

### Installing

> [!NOTE]
> The following instructions are made with a Raspberry Pi in mind.
> Different systems might require different installation steps

#### Clone the Repository

```
git clone https://github.com/nolanflores/discord-bot-rpi-javascript.git
```
or use the SSH link
```
git clone git@github.com:nolanflores/discord-bot-rpi-javascript.git
```
Navigate into this new directory

#### Install Nodejs and dependancies

Install Nodejs and npm

```
sudo apt install nodejs npm
```

Install the dependecies (dotennv, ws, axios)

```
npm install
```

#### Insert your Bot token

Create a file in the project root named ".env" and paste the following line into it:
```
DISCORD_TOKEN = YOUR_BOT_TOKEN_HERE
```
Replace YOUR_BOT_TOKEN_HERE with your actual bot token from discord.
> [!WARNING]
> DO NOT PUSH YOUR BOT TOKEN TO YOUR REPOSITORY.
> I have placed .env in the gitignore, but I won't put it past people to find a way.

## Running the bot

```
npm run
```

or you can run the script's commad yourself

```
node ./main.js
```

## Deployment

I run this program with systemd in order to restart the program should it fail. It is not necessary, but I would recomend that you use it if you plan on running this bot for longer periods of time.

## Built With

* Javascript - Programming language used
* [Nodejs](https://nodejs.org) - Runtime environment
* [WS](https://github.com/websockets/ws) - Nodejs WebSocket library
* [Axios](https://github.com/axios/axios) - Javascript HTTP client
* [dotenv](https://github.com/motdotla/dotenv) - Environment variables

## Authors

* **Nolan Flores** - [nolanflores](https://github.com/nolanflores)

## License

This project is open source.

## Acknowledgments

* [Discord Gateway Documentation](https://discord.com/developers/docs/events/gateway)
* [Other Discord Documentation](https://discord.com/developers/docs/intro)

## Author Remarks

This project is years in the making. I started on this path back in 2021 in my Sophmore year of high school. I was inspired by the Youtuber/Twitch streamer [DougDoug](https://www.youtube.com/@DougDoug), who had a series of videos where his Twitch chat was able to play the video game [Peggle](https://en.wikipedia.org/wiki/Peggle) via code he wrote. I was taking AP Computer Science Principles at the time, which was teaching Python, as well as was (and still am) an avid gamer that used Discord to communicate with my friends. I attempted to copy DougDoug's concept by writing Python code that would allow my friends to play Peggle by sending messages in a Discord chat. The concept was cool and all, but the most entertaining part was my friends controlling my keyboard via Discord. When I was gifted a Raspberry Pi 3B+ for my birthday, I decided to use it to make a bot. My original bot was written in Python, and it didn't have a whole lot of functionality. I ended up losing that code, as I do not know where I put the Micro SD card it was saved on.

The Project was shelved until I went to university, where the seperation of me and my high school friends inspired me to rewrite the bot. The second edition was written in Javascript and run via Nodejs. It was much more robust than the Python bot, and had more features. Either due to the Pi it was run on, bad code, or something else, some messages would take forever to get a response from the Bot, so I decided to attempt rewriting it in C++. I used the library [DPP](https://dpp.dev/) (Discord Plus Plus) which handled most of the functionality. I wanted a lower level control of what my bot was doing. It just so happened that my Operating Systems I class was covering [Berkley Sockets](https://en.wikipedia.org/wiki/Berkeley_sockets), so I decided to rerewrite my bot in C, so that I could have knowledge and control over what my bot was actually doing.

I now keep track of all three versions on Github. This repository is the Javascript version. The C++ and C versions can be found at the following repositories:
- C++ - https://github.com/nolanflores/discord-bot-rpi-cpp
- C   - https://github.com/nolanflores/discord-bot-rpi-c