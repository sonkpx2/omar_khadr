// backend/server.js
const express = require('express');
const cors = require('cors');
const bodyParser = require('body-parser');
const nodemailer = require('nodemailer');
const path = require('path');
require('dotenv').config();

const app = express();

// middleware
app.use(cors({
    origin: process.env.CLIENT_URL || "http://127.0.0.1:5500",
    credentials: true
}));
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// التحقق من وجود متغيرات البيئة المطلوبة
const requiredEnvVars = ['EMAIL_USER', 'EMAIL_PASS', 'EMAIL_TO'];
const missingVars = requiredEnvVars.filter(varName => !process.env[varName]);

if (missingVars.length > 0) {
    console.error('❌ متغيرات البيئة المطلوبة مفقودة:', missingVars);
    console.log('⚙️  راجع ملف .env وتأكد من تعبئة جميع البيانات');
    process.exit(1);
}

// إعداد إرسال البريد الإلكتروني
const transporter = nodemailer.createTransporter({
    service: 'gmail',
    auth: {
        user: process.env.EMAIL_USER,
        pass: process.env.EMAIL_PASS
    }
});

// التحقق من اتصال البريد الإلكتروني
transporter.verify((error, success) => {
    if (error) {
        console.error('❌ خطأ في إعداد البريد الإلكتروني:', error);
    } else {
        console.log('✅ البريد الإلكتروني جاهز للإرسال');
    }
});

// راوت إرسال الفورم
app.post('/api/contact', async (req, res) => {
    try {
        const { name, email, phone, subject, message } = req.body;

        console.log('📨 استلام رسالة جديدة:', { name, email, subject });

        // التحقق من البيانات
        if (!name || !email || !subject || !message) {
            return res.status(400).json({
                success: false,
                message: 'جميع الحقول المطلوبة يجب ملؤها'
            });
        }

        // التحقق من صحة البريد الإلكتروني
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(email)) {
            return res.status(400).json({
                success: false,
                message: 'البريد الإلكتروني غير صحيح'
            });
        }

        // إعداد محتوى البريد الإلكتروني
        const mailOptions = {
            from: `"موقع عمر خضر" <${process.env.EMAIL_USER}>`,
            to: process.env.EMAIL_TO,
            subject: `رسالة جديدة: ${subject}`,
            html: `
                <!DOCTYPE html>
                <html dir="rtl">
                <head>
                    <meta charset="UTF-8">
                    <style>
                        body { 
                            font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif; 
                            background: #f8f9fa; 
                            padding: 20px; 
                        }
                        .container { 
                            max-width: 600px; 
                            margin: 0 auto; 
                            background: white; 
                            border-radius: 12px; 
                            overflow: hidden;
                            box-shadow: 0 4px 6px rgba(0,0,0,0.1);
                        }
                        .header { 
                            background: linear-gradient(135deg, #38bdf8, #0ea5e9);
                            color: white; 
                            padding: 20px; 
                            text-align: center; 
                        }
                        .content { 
                            padding: 25px; 
                        }
                        .field { 
                            margin-bottom: 15px; 
                            padding: 12px;
                            background: #f8f9fa;
                            border-radius: 8px;
                            border-right: 4px solid #38bdf8;
                        }
                        .field strong { 
                            color: #1e293b; 
                            display: block;
                            margin-bottom: 5px;
                        }
                        .message { 
                            background: #f1f5f9; 
                            padding: 15px; 
                            border-radius: 8px; 
                            border: 1px solid #e2e8f0;
                            white-space: pre-line;
                        }
                        .footer { 
                            text-align: center; 
                            padding: 15px; 
                            color: #64748b; 
                            font-size: 12px; 
                            border-top: 1px solid #e2e8f0;
                        }
                    </style>
                </head>
                <body>
                    <div class="container">
                        <div class="header">
                            <h1>📨 رسالة جديدة من الموقع</h1>
                            <p>تم استلام رسالة جديدة من نموذج الاتصال</p>
                        </div>
                        <div class="content">
                            <div class="field">
                                <strong>👤 الاسم:</strong>
                                ${name}
                            </div>
                            <div class="field">
                                <strong>📧 البريد الإلكتروني:</strong>
                                ${email}
                            </div>
                            <div class="field">
                                <strong>📞 الهاتف:</strong>
                                ${phone || 'لم يتم التزويد'}
                            </div>
                            <div class="field">
                                <strong>🎯 الموضوع:</strong>
                                ${subject}
                            </div>
                            <div style="margin-top: 20px;">
                                <strong>💬 نص الرسالة:</strong>
                                <div class="message">${message}</div>
                            </div>
                        </div>
                        <div class="footer">
                            <p>تم الإرسال في: ${new Date().toLocaleString('ar-EG')}</p>
                            <p>موقع عمر خضر - Omar Khadr</p>
                        </div>
                    </div>
                </body>
                </html>
            `
        };

        // إرسال البريد الإلكتروني
        await transporter.sendMail(mailOptions);

        console.log('✅ تم إرسال البريد الإلكتروني بنجاح');

        res.json({
            success: true,
            message: 'تم إرسال رسالتك بنجاح، سنتواصل معك قريباً'
        });

    } catch (error) {
        console.error('❌ خطأ في إرسال الفورم:', error);
        
        let errorMessage = 'حدث خطأ أثناء إرسال الرسالة';
        if (error.code === 'EAUTH') {
            errorMessage = 'خطأ في إعدادات البريد الإلكتروني';
        } else if (error.code === 'ECONNECTION') {
            errorMessage = 'خطأ في الاتصال بالإنترنت';
        }

        res.status(500).json({
            success: false,
            message: errorMessage
        });
    }
});

// راوت للتحقق من عمل السيرفر
app.get('/api/health', (req, res) => {
    res.json({ 
        success: true,
        message: 'سيرفر موقع عمر خضر يعمل بنجاح 🚀',
        timestamp: new Date().toISOString(),
        environment: process.env.NODE_ENV || 'development'
    });
});

// راوت الجذر
app.get('/', (req, res) => {
    res.json({ 
        success: true,
        message: 'مرحباً بك في API موقع عمر خضر',
        version: '1.0.0',
        endpoints: {
            contact: 'POST /api/contact',
            health: 'GET /api/health'
        },
        documentation: 'راجع ملف README للمزيد من المعلومات'
    });
});

// معالجة الأخطاء
app.use((err, req, res, next) => {
    console.error('🚨 خطأ في السيرفر:', err);
    res.status(500).json({ 
        success: false, 
        message: 'حدث خطأ داخلي في السيرفر' 
    });
});

// 404 Route
app.use('*', (req, res) => {
    res.status(404).json({ 
        success: false, 
        message: 'الرابط غير موجود' 
    });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log('\n✨ ======================================');
    console.log('🚀 سيرفر عمر خضر يعمل بنجاح!');
    console.log(`📍 البورت: ${PORT}`);
    console.log(`🌐 البيئة: ${process.env.NODE_ENV || 'development'}`);
    console.log(`📧 البريد: ${process.env.EMAIL_USER}`);
    console.log('✨ ======================================\n');
    
    console.log('🔗 الروابط المتاحة:');
    console.log(`   📍 http://localhost:${PORT}`);
    console.log(`   ❤️  http://localhost:${PORT}/api/health`);
    console.log(`   📨 http://localhost:${PORT}/api/contact`);
    console.log('\n');
});