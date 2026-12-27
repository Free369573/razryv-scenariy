// Обработчик сообщений для Telegram-бота "Разрыв сценариев".
// Положить файл в папку api внутри репозитория razryv-scenariy.
// Vercel сам поднимет адрес https://razryv-scenariy.vercel.app/api/start

const BOT_TOKEN = process.env.BOT_TOKEN; // секрет добавим в настройках Vercel
const APP_URL = "https://razryv-scenariy.vercel.app";
const TELEGRAM_API = "https://api.telegram.org/bot" + BOT_TOKEN + "/sendMessage";

const GREETING = [
  "Говорят, у каждого из нас есть скрытый договор с деньгами.",
  "Его не видно, но он каждый месяц решает, сколько ты можешь себе позволить.",
  "",
  "За 6 дней по 10 минут ты вытащишь его на свет - и впервые увидишь целиком.",
  "Дальше всё, что найдёшь, будет твоим решением: что оставить, а что разорвать.",
  "",
  "Дело открыто. Улики ждут. Следователь - это ты.",
  "",
  "Канал, дневник и мини-курс — под кнопками ниже.",
].join("\n");

const BUTTON = {
  inline_keyboard: [
    [{ text: "Начать игру", web_app: { url: APP_URL } }],
    [{ text: "Tg-канал ЭТАЛОН ✦", url: "https://t.me/Got_etalon" }],
    [{ text: "📓 Мой дневник", url: "https://t.me/moi_dnevnik_anita_bot/app" }],
    [{ text: "Мини-курс НОВАЯ РЕАЛЬНОСТЬ ✦", url: "https://t.me/+9LRZwzc4ifk0ZTdi" }]
  ]
};

async function reply(chatId) {
  await fetch(TELEGRAM_API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id: chatId,
      text: GREETING,
      reply_markup: BUTTON
    })
  });
}

export default async function handler(req, res) {
  try {
    const update = typeof req.body === "string" ? JSON.parse(req.body) : req.body;
    const msg = update && update.message;
    if (msg && msg.chat) {
      const text = msg.text || "";
      if (text === "/start" || !text.startsWith("/")) {
        await reply(msg.chat.id);
      }
    }
  } catch (e) {
    // молча: Telegram повторяет уведомления при ошибках
  }
  res.status(200).json({ ok: true });
}
