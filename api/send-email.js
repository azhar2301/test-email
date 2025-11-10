import nodemailer from "nodemailer";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ message: "Method not allowed" });
  }

  const { name, email, message } = req.body;

  const transporter = nodemailer.createTransport({
    service: "gmail",
    auth: {
      user: process.env.EMAIL_USER, // isi di Vercel nanti
      pass: process.env.EMAIL_PASS, // password aplikasi
    },
  });

  try {
    await transporter.sendMail({
      from: email,
      to: process.env.EMAIL_USER,
      subject: `Pesan dari ${name}`,
      text: message,
    });

    res.status(200).json({ message: "Pesan berhasil dikirim!" });
  } catch (error) {
    console.error("Gagal kirim email:", error);
    res.status(500).json({ message: "Gagal mengirim email." });
  }
}
