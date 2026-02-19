const axios = require('axios');
const { processIncomingMessage } = require('../controllers/telegramController');

const getBotToken = () => process.env.TELEGRAM_BOT_TOKEN;

const buildApiUrl = (method) => {
    const token = getBotToken();
    if (!token) {
        throw new Error('TELEGRAM_BOT_TOKEN is not configured');
    }
    return `https://api.telegram.org/bot${token}/${method}`;
};

const deleteWebhook = async () => {
    const url = buildApiUrl('deleteWebhook');
    await axios.post(url, { drop_pending_updates: false });
    console.log('[TELEGRAM_POLLING] Webhook deleted. Polling mode enabled.');
};

const getUpdates = async (offset) => {
    const url = buildApiUrl('getUpdates');
    const response = await axios.get(url, {
        params: {
            timeout: 25,
            offset
        },
        timeout: 30000
    });
    return response.data;
};

const startTelegramPolling = async () => {
    if (process.env.TELEGRAM_POLLING_ENABLED !== 'true') {
        return;
    }

    try {
        await deleteWebhook();
    } catch (error) {
        const payload = error.response && error.response.data ? error.response.data : error.message;
        console.error('[TELEGRAM_POLLING] Failed to delete webhook:', payload);
    }

    let offset = 0;
    console.log('[TELEGRAM_POLLING] Started.');

    const poll = async () => {
        try {
            const data = await getUpdates(offset);

            if (data && data.ok && Array.isArray(data.result) && data.result.length > 0) {
                for (const update of data.result) {
                    offset = update.update_id + 1;

                    const message = update.message;
                    const chatId = message && message.chat && message.chat.id;
                    const text = message && message.text ? message.text : '';

                    if (!chatId || !text) {
                        continue;
                    }

                    try {
                        await processIncomingMessage(chatId, text);
                    } catch (handlerError) {
                        console.error('[TELEGRAM_POLLING] Handler error:', handlerError.message);
                    }
                }
            }
        } catch (error) {
            const payload = error.response && error.response.data ? error.response.data : error.message;
            console.error('[TELEGRAM_POLLING] getUpdates error:', payload);
        } finally {
            setImmediate(poll);
        }
    };

    poll();
};

module.exports = {
    startTelegramPolling
};
