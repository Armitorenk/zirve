import { GoogleGenerativeAI } from '@google/generative-ai';
import dotenv from 'dotenv';

dotenv.config();

const GEMINI_API_KEY = process.env.GEMINI_API_KEY;

if (!GEMINI_API_KEY) {
    console.error("❌ HATA: GEMINI_API_KEY .env dosyasında bulunamadı veya boş. Lütfen kontrol edin.");
    process.exit(1);
}

const genAI = new GoogleGenerativeAI(GEMINI_API_KEY);

async function run() {
    try {
        console.log('✅ Gemini API anahtarı başarıyla yüklendi.');
        const model = genAI.getGenerativeModel({ model: "gemini-pro" });

        const prompt = "Merhaba Gemini, nasılsın?";

        console.log('➡️ API isteği gönderiliyor...');
        const result = await model.generateContent(prompt);
        console.log('✅ API yanıtı başarıyla alındı.');
        const response = await result.response;
        const text = response.text();
        console.log('------ API Yanıtı ------');
        console.log(text);
        console.log('------------------------');
        console.log('🎉 Her şey yolunda görünüyor! Uygulamanızın API bağlantısı başarılı.');

    } catch (error) {
        console.error("❌ HATA: Gemini API'den yanıt alınamadı.");
        console.error("Detaylı Hata Mesajı:", error.message);
        console.error("Olası Nedenler:");
        console.error("1. API anahtarınız (GEMINI_API_KEY) yanlış veya süresi dolmuş olabilir.");
        console.error("2. Sunucunuz internete bağlı olmayabilir veya bir güvenlik duvarı tarafından engelleniyor olabilir.");
    }
}

run();