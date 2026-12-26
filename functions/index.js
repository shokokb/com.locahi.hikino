const {onRequest} = require("firebase-functions/v2/https");
const {defineSecret} = require("firebase-functions/params");
const {Resend} = require("resend");

const RESEND_API_KEY = defineSecret("RESEND_API_KEY");

exports.sendContact = onRequest(
    {
      region: "asia-northeast1",
      secrets: [RESEND_API_KEY],
      cors: true,
    },
    async (req, res) => {
      if (req.method !== "POST") {
        res.status(405).json({ok: false, error: "Method Not Allowed"});
        return;
      }

      const {name, email, phone, message} = req.body || {};
      if (!name || !email || !phone || !message) {
        res
            .status(400)
            .json({ok: false, error: "必須項目が入力されていません。"});
        return;
      }

      try {
        const resend = new Resend(RESEND_API_KEY.value());
        const {error} = await resend.emails.send({
          from: "お問い合わせテスト <onboarding@resend.dev>",
          to: ["shoko.kobayashi@gmail.com"],
          replyTo: String(email),
          subject: `【テスト】${name} 様よりお問い合わせ`,
          text: `お名前: ${name}\nメール: ${email}\n電話: ${phone}\n\n${message}`,
        });

        if (error) {
          console.error(error);
          res.status(500).json({ok: false, error: "送信に失敗しました。"});
          return;
        }

        res.status(200).json({ok: true});
      } catch (e) {
        console.error(e);
        res
            .status(500)
            .json({ok: false, error: "サーバーエラーが発生しました。"});
      }
    },
);
