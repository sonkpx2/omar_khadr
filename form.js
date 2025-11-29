// form-handler.js - معالجة إرسال نموذج الاتصال

// تهيئة معالج الفورم عند تحميل الصفحة
document.addEventListener('DOMContentLoaded', function() {
    initializeFormHandler();
});

function initializeFormHandler() {
    const contactForm = document.querySelector('.contact-form form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmit);
    }
}

// دالة معالجة إرسال الفورم
async function handleFormSubmit(e) {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('name').value,
        email: document.getElementById('email').value,
        phone: document.getElementById('phone').value,
        subject: document.getElementById('subject').value,
        message: document.getElementById('message').value
    };

    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;

    try {
        // تعطيل الزر أثناء الإرسال
        submitBtn.disabled = true;
        submitBtn.textContent = 'جاري الإرسال...';
        submitBtn.style.opacity = '0.7';

        const response = await fetch('http://localhost:5000/api/contact', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify(formData)
        });

        const result = await response.json();

        if (result.success) {
            // نجاح الإرسال
            showNotification('تم إرسال رسالتك بنجاح! سنتواصل معك قريباً', 'success');
            e.target.reset(); // مسح الفورم
        } else {
            throw new Error(result.message);
        }

    } catch (error) {
        console.error('Error:', error);
        showNotification('حدث خطأ في الإرسال. حاول مرة أخرى.', 'error');
    } finally {
        // إعادة تفعيل الزر
        submitBtn.disabled = false;
        submitBtn.textContent = originalText;
        submitBtn.style.opacity = '1';
    }
}

// دالة لعرض الإشعارات
function showNotification(message, type) {
    // إزالة أي إشعارات سابقة
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close" onclick="this.parentElement.parentElement.remove()">×</button>
        </div>
    `;
    
    // إضافة الأنماط إذا لم تكن موجودة
    addNotificationStyles();
    
    document.body.appendChild(notification);
    
    // إزالة الإشعار تلقائياً بعد 5 ثواني
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}

// إضافة أنماط الإشعارات
function addNotificationStyles() {
    if (document.getElementById('notification-styles')) return;
    
    const style = document.createElement('style');
    style.id = 'notification-styles';
    style.textContent = `
        .notification {
            position: fixed;
            top: 100px;
            right: 20px;
            z-index: 10000;
            animation: slideIn 0.3s ease;
            max-width: 400px;
            border-radius: 12px;
            box-shadow: 0 10px 30px rgba(0, 0, 0, 0.3);
            overflow: hidden;
        }
        
        .notification.success {
            background: linear-gradient(135deg, #10b981, #059669);
        }
        
        .notification.error {
            background: linear-gradient(135deg, #ef4444, #dc2626);
        }
        
        .notification-content {
            padding: 15px 20px;
            color: white;
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 15px;
        }
        
        .notification-message {
            flex: 1;
            font-weight: 600;
            font-size: 14px;
        }
        
        .notification-close {
            background: rgba(255, 255, 255, 0.2);
            border: none;
            color: white;
            font-size: 18px;
            cursor: pointer;
            width: 25px;
            height: 25px;
            border-radius: 50%;
            display: flex;
            align-items: center;
            justify-content: center;
            transition: all 0.3s ease;
        }
        
        .notification-close:hover {
            background: rgba(255, 255, 255, 0.3);
            transform: scale(1.1);
        }
        
        @keyframes slideIn {
            from { 
                transform: translateX(100%); 
                opacity: 0; 
            }
            to { 
                transform: translateX(0); 
                opacity: 1; 
            }
        }
        
        @keyframes slideOut {
            from { 
                transform: translateX(0); 
                opacity: 1; 
            }
            to { 
                transform: translateX(100%); 
                opacity: 0; 
            }
        }
        
        /* تصميم متجاوب للإشعارات */
        @media (max-width: 768px) {
            .notification {
                right: 10px;
                left: 10px;
                max-width: none;
            }
        }
    `;
    document.head.appendChild(style);
}

// التحقق من صحة البريد الإلكتروني
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

// التحقق من صحة الفورم قبل الإرسال
function validateForm(formData) {
    const errors = [];
    
    if (!formData.name.trim()) {
        errors.push('الاسم مطلوب');
    }
    
    if (!formData.email.trim()) {
        errors.push('البريد الإلكتروني مطلوب');
    } else if (!validateEmail(formData.email)) {
        errors.push('البريد الإلكتروني غير صحيح');
    }
    
    if (!formData.subject.trim()) {
        errors.push('عنوان الرسالة مطلوب');
    }
    
    if (!formData.message.trim()) {
        errors.push('نص الرسالة مطلوب');
    }
    
    return errors;
}

// تصدير الدوال للاستخدام الخارجي (إذا احتجت)
if (typeof module !== 'undefined' && module.exports) {
    module.exports = {
        initializeFormHandler,
        handleFormSubmit,
        showNotification,
        validateForm,
        validateEmail
    };
}