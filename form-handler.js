// form-handler.js - الكود المصحح
document.addEventListener('DOMContentLoaded', function() {
    initializeFormHandler();
});

function initializeFormHandler() {
    const contactForm = document.querySelector('.contact-form form');
    
    if (contactForm) {
        contactForm.addEventListener('submit', handleFormSubmit);
        console.log('✅ تم تهيئة معالج الفورم');
    }
}

async function handleFormSubmit(e) {
    e.preventDefault();
    
    const formData = {
        name: document.getElementById('name').value.trim(),
        email: document.getElementById('email').value.trim(),
        phone: document.getElementById('phone').value.trim(),
        subject: document.getElementById('subject').value.trim(),
        message: document.getElementById('message').value.trim()
    };

    // التحقق من البيانات
    const errors = validateForm(formData);
    if (errors.length > 0) {
        showNotification(errors[0], 'error');
        return;
    }

    const submitBtn = e.target.querySelector('button[type="submit"]');
    const originalText = submitBtn.textContent;

    try {
        setButtonState(submitBtn, true, 'جاري الإرسال...');

        // إرسال عبر EmailJS
        const result = await emailjs.send(
            'service_dt9p6ni',      // Service ID
            'template_qk7ghgx',     // Template ID
            formData
        );

        console.log('✅ تم الإرسال بنجاح:', result);
        showNotification('تم إرسال رسالتك بنجاح! سنتواصل معك قريباً', 'success');
        e.target.reset();

    } catch (error) {
        console.error('❌ Error:', error);
        showNotification('حدث خطأ في الإرسال. حاول مرة أخرى.', 'error');
    } finally {
        setButtonState(submitBtn, false, originalText);
    }
}

// باقي الدوال تبقى كما هي
function validateForm(formData) {
    const errors = [];
    
    if (!formData.name) errors.push('الاسم مطلوب');
    if (!formData.email) errors.push('البريد الإلكتروني مطلوب');
    else if (!validateEmail(formData.email)) errors.push('البريد الإلكتروني غير صحيح');
    if (!formData.subject) errors.push('عنوان الرسالة مطلوب');
    if (!formData.message) errors.push('نص الرسالة مطلوب');
    
    return errors;
}

function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function setButtonState(button, isLoading, text) {
    button.disabled = isLoading;
    button.textContent = text;
    button.style.opacity = isLoading ? '0.7' : '1';
}

function showNotification(message, type) {
    const existingNotification = document.querySelector('.notification');
    if (existingNotification) {
        existingNotification.remove();
    }

    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <div class="notification-content">
            <span class="notification-message">${message}</span>
            <button class="notification-close">×</button>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    notification.querySelector('.notification-close').addEventListener('click', () => {
        notification.remove();
    });
    
    setTimeout(() => {
        if (notification.parentElement) {
            notification.remove();
        }
    }, 5000);
}