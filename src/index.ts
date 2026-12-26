import { App } from "@slack/bolt";
import { config } from "dotenv";
import { randomUUID } from "node:crypto"


config();
const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event('member_joined_channel', async ({ event, say, client}) => {
        if (event.channel === process.env.CHANNEL_ID){
            const sent = await say(`Hiii <@${event.user}> :3cnuke: yayyy meow :3`)
            if (sent.ts){
                await client.reactions.add({
                    channel: event.channel,
                    timestamp: sent.ts,
                    name: 'heart',
                });

            }
        }
    });
    
    app.message('meow', async ({ message, say }) => {
       if (message.channel === process.env.CHANNEL_ID){
            await say (`Mreow :333`)
        }
    });

    app.command('/freecat', async ({ command, ack, say }) => {
        await ack();
        
        const id = randomUUID();
        const imageURL = `https://cataas.com/cat?t=${id}`;

        await say ({
            text: "Heres a cat",
            blocks: [
                {
                    type: "image",
                    title: { type: "plain_text", text: "cat" },
                    block_id: `img-block-${Date.now()}`,
                    image_url: imageURL,
                    alt_text: "cat",
                },
            ],
        });
    });

    await app.start(process.env.PORT || 3000);

    app.logger.info('Slack bot is running :D');
})();
