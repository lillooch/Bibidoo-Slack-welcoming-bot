import { App } from "@slack/bolt";
import { config } from "dotenv";

config();

const app = new App({
    token: process.env.SLACK_BOT_TOKEN!,
    signingSecret: process.env.SLACK_SIGNING_SECRET!,
});

(async () => {
    app.event('member_joined_channel', async ({ event, say }) => {
        if (event.channel === process.env.CHANNEL_ID) {
            await say(`Welcome<@${event.user}>, they just joined the channel!`)
        }
    })

    app.message(/(:blush:|😊)/, async ({ message, say }) => {
        if (message.subtype !== undefined) return;
        await say ("😊")
    });

    app.command('/bibi-echo', async ({ command, ack, respond }) => {
        await ack();
        await respond({
           response_type: 'in_channel',
           text: command.text || "You didn't provide any text to echo.",
        });
    });

    await app.start(process.env.PORT || 3000);

    app.logger.info('Your Slack bot is running!');
})();
