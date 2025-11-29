// تفعيل قائمة الموبايل
let menuIcon = document.querySelector('#menu-icon');
let navbar = document.querySelector('.navbar');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('fa-xmark');
    navbar.classList.toggle('active');
};

// إغلاق القائمة عند الضغط على رابط
let navLinks = document.querySelectorAll('.navbar a');

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        menuIcon.classList.remove('fa-xmark');
        navbar.classList.remove('active');
    });
});

// تتبع التمرير وإضافة كلاس active للروابط
window.onscroll = () => {
    let header = document.querySelector('.header');
    header.classList.toggle('scrolled', window.scrollY > 50);

    // تحديث شريط التقدم
    let winScroll = document.body.scrollTop || document.documentElement.scrollTop;
    let height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
    let scrolled = (winScroll / height) * 100;
    document.querySelector('.scroll-progress').style.width = scrolled + '%';

    // إضافة active للروابط
    let sections = document.querySelectorAll('section');
    let navLinks = document.querySelectorAll('.navbar a');

    sections.forEach(sec => {
        let top = window.scrollY;
        let offset = sec.offsetTop - 150;
        let height = sec.offsetHeight;
        let id = sec.getAttribute('id');

        if(top >= offset && top < offset + height) {
            navLinks.forEach(links => {
                links.classList.remove('active');
                document.querySelector('.navbar a[href*=' + id + ']').classList.add('active');
            });
        }
    });

    // تأثير الظهور عند التمرير (Fade In)
    const fadeElements = document.querySelectorAll('.fade-in');
    
    fadeElements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementVisible = 150;
        
        if (elementTop < window.innerHeight - elementVisible) {
            element.classList.add('visible');
        }
    });
};

// تأثير الكتابة (Typewriter Effect)
const textElement = document.getElementById('typing-text');
const texts = ["Full Stack Developer", "Mobile App Expert", "Content Creator", "Tech Consultant"];
let count = 0;
let index = 0;
let currentText = "";
let letter = "";
let isDeleting = false;

function type() {
    if (count === texts.length) {
        count = 0;
    }
    currentText = texts[count];
    
    if (isDeleting) {
        letter = currentText.slice(0, --index);
    } else {
        letter = currentText.slice(0, ++index);
    }
    
    textElement.textContent = letter;
    
    let typeSpeed = 100;
    
    if (isDeleting) {
        typeSpeed /= 2;
    }
    
    if (!isDeleting && letter.length === currentText.length) {
        typeSpeed = 2000;
        isDeleting = true;
    } else if (isDeleting && letter.length === 0) {
        isDeleting = false;
        count++;
        typeSpeed = 500;
    }
    
    setTimeout(type, typeSpeed);
}

// بدء تأثير الكتابة
type();

// بيانات الأسئلة للاختبارات
const quizData = {
    html: {
        title: "اختبار HTML",
        icon: "fa-brands fa-html5",
        questions: [
            {
                question: "ما هو العنصر الصحيح لإنشاء رابط تشعبي؟",
                options: [
                    "&lt;link&gt;",
                    "&lt;a&gt;",
                    "&lt;href&gt;",
                    "&lt;hyperlink&gt;"
                ],
                correct: 1
            },
            {
                question: "ما هو العنصر المستخدم لإنشاء قائمة مرتبة؟",
                options: [
                    "&lt;ul&gt;",
                    "&lt;ol&gt;",
                    "&lt;li&gt;",
                    "&lt;list&gt;"
                ],
                correct: 1
            },
            {
                question: "ما هي السمة المستخدمة لتحديد نص بديل للصورة؟",
                options: [
                    "src",
                    "alt",
                    "title",
                    "href"
                ],
                correct: 1
            },
            {
                question: "أي من هذه العناصر يعتبر عنصر كتلة (block element)؟",
                options: [
                    "&lt;span&gt;",
                    "&lt;div&gt;",
                    "&lt;a&gt;",
                    "&lt;img&gt;"
                ],
                correct: 1
            },
            {
                question: "ما هو العنصر الصحيح لإدخال حقل نصي في النموذج؟",
                options: [
                    "&lt;textfield&gt;",
                    "&lt;input type='text'&gt;",
                    "&lt;text&gt;",
                    "&lt;textinput&gt;"
                ],
                correct: 1
            },
            {
                question: "ما هو العنصر المستخدم لإنشاء رأس الصفحة؟",
                options: [
                    "&lt;head&gt;",
                    "&lt;header&gt;",
                    "&lt;top&gt;",
                    "&lt;heading&gt;"
                ],
                correct: 1
            },
            {
                question: "أي من هذه العناصر يستخدم لإنشاء جدول؟",
                options: [
                    "&lt;table&gt;",
                    "&lt;tab&gt;",
                    "&lt;grid&gt;",
                    "&lt;list&gt;"
                ],
                correct: 0
            },
            {
                question: "ما هي السمة المستخدمة لجعل حقل الإدخال مطلوباً؟",
                options: [
                    "required",
                    "validate",
                    "necessary",
                    "must"
                ],
                correct: 0
            },
            {
                question: "أي من هذه العناصر يستخدم لإنشاء قسم في الصفحة؟",
                options: [
                    "&lt;section&gt;",
                    "&lt;div&gt;",
                    "&lt;span&gt;",
                    "&lt;part&gt;"
                ],
                correct: 0
            },
            {
                question: "ما هو العنصر المستخدم لإنشاء تذييل الصفحة؟",
                options: [
                    "&lt;bottom&gt;",
                    "&lt;footer&gt;",
                    "&lt;end&gt;",
                    "&lt;close&gt;"
                ],
                correct: 1
            },
            {
                question: "أي من هذه السمات تستخدم لتحديد معرف فريد للعنصر؟",
                options: [
                    "class",
                    "id",
                    "name",
                    "type"
                ],
                correct: 1
            },
            {
                question: "ما هو العنصر المستخدم لإنشاء قائمة غير مرتبة؟",
                options: [
                    "&lt;ol&gt;",
                    "&lt;ul&gt;",
                    "&lt;li&gt;",
                    "&lt;list&gt;"
                ],
                correct: 1
            },
            {
                question: "أي من هذه العناصر يستخدم لإنشاء عنوان من المستوى الأول؟",
                options: [
                    "&lt;h1&gt;",
                    "&lt;head&gt;",
                    "&lt;header&gt;",
                    "&lt;title&gt;"
                ],
                correct: 0
            },
            {
                question: "ما هي السمة المستخدمة لتحديد عنوان الصفحة؟",
                options: [
                    "&lt;title&gt;",
                    "&lt;head&gt;",
                    "&lt;header&gt;",
                    "&lt;h1&gt;"
                ],
                correct: 0
            },
            {
                question: "أي من هذه العناصر يستخدم لإنشاء فقرة؟",
                options: [
                    "&lt;paragraph&gt;",
                    "&lt;p&gt;",
                    "&lt;para&gt;",
                    "&lt;text&gt;"
                ],
                correct: 1
            },
            {
                question: "ما هو العنصر المستخدم لإنشاء نموذج؟",
                options: [
                    "&lt;form&gt;",
                    "&lt;input&gt;",
                    "&lt;fieldset&gt;",
                    "&lt;model&gt;"
                ],
                correct: 0
            },
            {
                question: "أي من هذه السمات تستخدم لتحديد الإجراء الذي ينفذ عند إرسال النموذج؟",
                options: [
                    "method",
                    "action",
                    "submit",
                    "process"
                ],
                correct: 1
            },
            {
                question: "ما هو العنصر المستخدم لإنشاء زر؟",
                options: [
                    "&lt;button&gt;",
                    "&lt;input type='button'&gt;",
                    "&lt;click&gt;",
                    "&lt;submit&gt;"
                ],
                correct: 0
            },
            {
                question: "أي من هذه العناصر يستخدم لإنشاء منطقة نصية متعددة الأسطر؟",
                options: [
                    "&lt;input type='text'&gt;",
                    "&lt;textarea&gt;",
                    "&lt;textbox&gt;",
                    "&lt;multiline&gt;"
                ],
                correct: 1
            },
            {
                question: "ما هو العنصر المستخدم لإنشاء رابط لورقة الأنماط؟",
                options: [
                    "&lt;style&gt;",
                    "&lt;css&gt;",
                    "&lt;link&gt;",
                    "&lt;stylesheet&gt;"
                ],
                correct: 2
            }
        ]
    },
    css: {
        title: "اختبار CSS",
        icon: "fa-brands fa-css3-alt",
        questions: [
            {
                question: "ما هي الخاصية المستخدمة لتغيير لون النص؟",
                options: [
                    "text-color",
                    "color",
                    "font-color",
                    "text-style"
                ],
                correct: 1
            },
            {
                question: "كيف يتم تحديد معرف في CSS؟",
                options: [
                    "#id",
                    ".id",
                    "*id",
                    "id"
                ],
                correct: 0
            },
            {
                question: "ما هي الخاصية المستخدمة لإضافة خلفية للعنصر؟",
                options: [
                    "bg-color",
                    "color",
                    "background-color",
                    "background"
                ],
                correct: 2
            },
            {
                question: "كيف يتم تحديد صنف في CSS؟",
                options: [
                    "#class",
                    ".class",
                    "*class",
                    "class"
                ],
                correct: 1
            },
            {
                question: "ما هي الخاصية المستخدمة لتغيير حجم الخط؟",
                options: [
                    "text-size",
                    "font-size",
                    "text-style",
                    "font-weight"
                ],
                correct: 1
            },
            {
                question: "كيف يتم جعل العنصر مخفيًا؟",
                options: [
                    "display: none;",
                    "visibility: hidden;",
                    "opacity: 0;",
                    "جميع ما سبق"
                ],
                correct: 3
            },
            {
                question: "ما هي الخاصية المستخدمة لإضافة هامش خارجي؟",
                options: [
                    "padding",
                    "margin",
                    "border",
                    "spacing"
                ],
                correct: 1
            },
            {
                question: "ما هي الخاصية المستخدمة لإضافة هامش داخلي؟",
                options: [
                    "padding",
                    "margin",
                    "border",
                    "spacing"
                ],
                correct: 0
            },
            {
                question: "كيف يتم جعل العنصر في المنتصف أفقيًا؟",
                options: [
                    "text-align: center;",
                    "align: center;",
                    "margin: auto;",
                    "position: center;"
                ],
                correct: 2
            },
            {
                question: "ما هي الخاصية المستخدمة لتغيير المؤشر عند المرور على العنصر؟",
                options: [
                    "mouse",
                    "cursor",
                    "pointer",
                    "hover"
                ],
                correct: 1
            },
            {
                question: "كيف يتم جعل العنصر عائمًا إلى اليسار؟",
                options: [
                    "float: left;",
                    "position: left;",
                    "align: left;",
                    "display: left;"
                ],
                correct: 0
            },
            {
                question: "ما هي الخاصية المستخدمة لتحديد ارتفاع العنصر؟",
                options: [
                    "width",
                    "height",
                    "size",
                    "dimension"
                ],
                correct: 1
            },
            {
                question: "كيف يتم تغيير لون خلفية العنصر عند المرور عليه؟",
                options: [
                    "element:hover { background-color: red; }",
                    "element:over { background-color: red; }",
                    "element:active { background-color: red; }",
                    "element:focus { background-color: red; }"
                ],
                correct: 0
            },
            {
                question: "ما هي الخاصية المستخدمة لإضافة ظل للنص؟",
                options: [
                    "text-effect",
                    "text-shadow",
                    "font-shadow",
                    "shadow"
                ],
                correct: 1
            },
            {
                question: "كيف يتم جعل النص عريضًا؟",
                options: [
                    "font-weight: bold;",
                    "text-style: bold;",
                    "font: bold;",
                    "weight: bold;"
                ],
                correct: 0
            },
            {
                question: "ما هي الخاصية المستخدمة لتحديد نمط الحدود؟",
                options: [
                    "border-style",
                    "border-type",
                    "border-design",
                    "border-form"
                ],
                correct: 0
            },
            {
                question: "كيف يتم تغيير اتجاه النص إلى من اليمين لليسار؟",
                options: [
                    "text-direction: rtl;",
                    "direction: rtl;",
                    "text-align: right;",
                    "align: right;"
                ],
                correct: 1
            },
            {
                question: "ما هي الخاصية المستخدمة لإضافة تدوير للعنصر؟",
                options: [
                    "rotate",
                    "transform: rotate();",
                    "rotation",
                    "spin"
                ],
                correct: 1
            },
            {
                question: "كيف يتم جعل العنصر شفافًا؟",
                options: [
                    "transparency: 0.5;",
                    "opacity: 0.5;",
                    "visible: 0.5;",
                    "clear: 0.5;"
                ],
                correct: 1
            },
            {
                question: "ما هي الخاصية المستخدمة للتحكم في كيفية عرض العنصر؟",
                options: [
                    "visibility",
                    "display",
                    "show",
                    "view"
                ],
                correct: 1
            }
        ]
    },
    js: {
        title: "اختبار JavaScript",
        icon: "fa-brands fa-js",
        questions: [
            {
                question: "كيف يتم تعريف متغير في JavaScript؟",
                options: [
                    "variable x;",
                    "var x;",
                    "v x;",
                    "let x;"
                ],
                correct: 1
            },
            {
                question: "ما هي الدالة المستخدمة لطباعة نص في وحدة التحكم؟",
                options: [
                    "print()",
                    "console.log()",
                    "display()",
                    "write()"
                ],
                correct: 1
            },
            {
                question: "كيف يتم إنشاء دالة في JavaScript؟",
                options: [
                    "function myFunction()",
                    "def myFunction()",
                    "create myFunction()",
                    "func myFunction()"
                ],
                correct: 0
            },
            {
                question: "ما هو المشغل المستخدم للمقارنة بالقيمة والنوع؟",
                options: [
                    "==",
                    "===",
                    "=",
                    "!="
                ],
                correct: 1
            },
            {
                question: "كيف يتم إضافة عنصر إلى نهاية المصفوفة؟",
                options: [
                    "push()",
                    "append()",
                    "add()",
                    "insert()"
                ],
                correct: 0
            },
            {
                question: "ما هي القيمة التي تعبر عن 'لا شيء' في JavaScript؟",
                options: [
                    "null",
                    "undefined",
                    "NaN",
                    "empty"
                ],
                correct: 0
            },
            {
                question: "كيف يتم تحويل النص إلى عدد صحيح؟",
                options: [
                    "Number()",
                    "parseInt()",
                    "int()",
                    "toInteger()"
                ],
                correct: 1
            },
            {
                question: "ما هو نوع البيانات الذي يمثل true أو false؟",
                options: [
                    "string",
                    "number",
                    "boolean",
                    "array"
                ],
                correct: 2
            },
            {
                question: "كيف يتم إنشاء كائن في JavaScript؟",
                options: [
                    "object {}",
                    "new Object()",
                    "{}",
                    "جميع ما سبق"
                ],
                correct: 3
            },
            {
                question: "ما هي الدالة المستخدمة لتنفيذ كود بعد فترة زمنية؟",
                options: [
                    "setInterval()",
                    "setTimeout()",
                    "wait()",
                    "delay()"
                ],
                correct: 1
            },
            {
                question: "كيف يتم الحصول على طول النص؟",
                options: [
                    "str.size",
                    "str.length",
                    "str.count",
                    "str.size()"
                ],
                correct: 1
            },
            {
                question: "ما هو المشغل المنطقي 'أو'؟",
                options: [
                    "&&",
                    "||",
                    "!",
                    "AND"
                ],
                correct: 1
            },
            {
                question: "كيف يتم التحقق مما إذا كان المتغير مصفوفة؟",
                options: [
                    "typeof variable",
                    "Array.isArray(variable)",
                    "variable.isArray()",
                    "isArray(variable)"
                ],
                correct: 1
            },
            {
                question: "ما هي الكلمة الأساسية المستخدمة للإعلان عن متغير لا يمكن إعادة تعيينه؟",
                options: [
                    "var",
                    "let",
                    "const",
                    "static"
                ],
                correct: 2
            },
            {
                question: "كيف يتم تحويل الكائن إلى نص JSON؟",
                options: [
                    "JSON.stringify()",
                    "JSON.parse()",
                    "object.toString()",
                    "stringify()"
                ],
                correct: 0
            },
            {
                question: "ما هي الدالة المستخدمة لإزالة عنصر من بداية المصفوفة؟",
                options: [
                    "pop()",
                    "shift()",
                    "remove()",
                    "delete()"
                ],
                correct: 1
            },
            {
                question: "كيف يتم إنشاء تاريخ جديد في JavaScript؟",
                options: [
                    "new Date()",
                    "Date.now()",
                    "currentDate()",
                    "now()"
                ],
                correct: 0
            },
            {
                question: "ما هي الدالة المستخدمة لتكرار تنفيذ كود كل فترة زمنية؟",
                options: [
                    "setTimeout()",
                    "setInterval()",
                    "repeat()",
                    "loop()"
                ],
                correct: 1
            },
            {
                question: "كيف يتم تقريب العدد إلى أقرب عدد صحيح؟",
                options: [
                    "Math.round()",
                    "Math.floor()",
                    "Math.ceil()",
                    "Math.int()"
                ],
                correct: 0
            },
            {
                question: "ما هي الدالة المستخدمة لتوليد عدد عشوائي؟",
                options: [
                    "Math.random()",
                    "random()",
                    "Math.rnd()",
                    "rnd()"
                ],
                correct: 0
            }
        ]
    },
    python: {
        title: "اختبار Python",
        icon: "fa-brands fa-python",
        questions: [
            {
                question: "كيف يتم طباعة نص في Python؟",
                options: [
                    "print('Hello')",
                    "echo('Hello')",
                    "console.log('Hello')",
                    "output('Hello')"
                ],
                correct: 0
            },
            {
                question: "كيف يتم تعريف دالة في Python؟",
                options: [
                    "function my_func():",
                    "def my_func():",
                    "define my_func():",
                    "func my_func():"
                ],
                correct: 1
            },
            {
                question: "ما هو الناتج من 5 // 2؟",
                options: [
                    "2.5",
                    "2",
                    "3",
                    "2.0"
                ],
                correct: 1
            },
            {
                question: "كيف يتم إنشاء قائمة في Python؟",
                options: [
                    "list = []",
                    "list = ()",
                    "list = {}",
                    "list = <>"
                ],
                correct: 0
            },
            {
                question: "ما هي الدالة المستخدمة للحصول على طول القائمة؟",
                options: [
                    "size()",
                    "length()",
                    "len()",
                    "count()"
                ],
                correct: 2
            },
            {
                question: "كيف يتم فتح ملف للقراءة في Python؟",
                options: [
                    "open('file.txt', 'r')",
                    "open('file.txt', 'read')",
                    "open('file.txt', 'w')",
                    "open('file.txt')"
                ],
                correct: 0
            },
            {
                question: "ما هو الناتج من 'Hello' * 3؟",
                options: [
                    "'HelloHelloHello'",
                    "'Hello3'",
                    "خطأ",
                    "'Hello Hello Hello'"
                ],
                correct: 0
            },
            {
                question: "كيف يتم إضافة عنصر إلى القائمة؟",
                options: [
                    "list.add(item)",
                    "list.append(item)",
                    "list.insert(item)",
                    "list.push(item)"
                ],
                correct: 1
            },
            {
                question: "ما هو المشغل المستخدم للأس في Python؟",
                options: [
                    "^",
                    "**",
                    "*",
                    "//"
                ],
                correct: 1
            },
            {
                question: "كيف يتم إنشاء قاموس في Python؟",
                options: [
                    "dict = []",
                    "dict = ()",
                    "dict = {}",
                    "dict = <>"
                ],
                correct: 2
            },
            {
                question: "ما هي الكلمة الأساسية المستخدمة لإنشاء حلقة for؟",
                options: [
                    "for",
                    "loop",
                    "while",
                    "repeat"
                ],
                correct: 0
            },
            {
                question: "كيف يتم استيراد وحدة في Python؟",
                options: [
                    "import module",
                    "include module",
                    "require module",
                    "using module"
                ],
                correct: 0
            },
            {
                question: "ما هو الناتج من bool(0)?",
                options: [
                    "True",
                    "False",
                    "0",
                    "خطأ"
                ],
                correct: 1
            },
            {
                question: "كيف يتم إنشاء فئة في Python؟",
                options: [
                    "class MyClass:",
                    "def MyClass:",
                    "function MyClass:",
                    "object MyClass:"
                ],
                correct: 0
            },
            {
                question: "ما هي الدالة المستخدمة للحصول على المدخلات من المستخدم؟",
                options: [
                    "input()",
                    "get()",
                    "read()",
                    "scan()"
                ],
                correct: 0
            },
            {
                question: "كيف يتم تقريب العدد إلى أقرب عدد صحيح؟",
                options: [
                    "round()",
                    "int()",
                    "floor()",
                    "ceil()"
                ],
                correct: 0
            },
            {
                question: "ما هو الناتج من 3 ** 2؟",
                options: [
                    "6",
                    "9",
                    "8",
                    "5"
                ],
                correct: 1
            },
            {
                question: "كيف يتم إنشاء مجموعة في Python؟",
                options: [
                    "set = []",
                    "set = ()",
                    "set = {}",
                    "set = set()"
                ],
                correct: 3
            },
            {
                question: "ما هي الكلمة الأساسية المستخدمة للتعامل مع الاستثناءات؟",
                options: [
                    "try",
                    "catch",
                    "exception",
                    "error"
                ],
                correct: 0
            },
            {
                question: "كيف يتم عكس النص في Python？",
                options: [
                    "text.reverse()",
                    "text[::-1]",
                    "reverse(text)",
                    "text.invert()"
                ],
                correct: 1
            }
        ]
    },
    cpp: {
        title: "اختبار C++",
        icon: "fa-solid fa-c",
        questions: [
            {
                question: "كيف يتم طباعة نص في C++؟",
                options: [
                    "cout << 'Hello';",
                    "print('Hello');",
                    "console.log('Hello');",
                    "printf('Hello');"
                ],
                correct: 0
            },
            {
                question: "كيف يتم تعريف دالة في C++؟",
                options: [
                    "function myFunc() {}",
                    "def myFunc() {}",
                    "void myFunc() {}",
                    "func myFunc() {}"
                ],
                correct: 2
            },
            {
                question: "ما هو الناتج من 5 / 2؟",
                options: [
                    "2.5",
                    "2",
                    "3",
                    "2.0"
                ],
                correct: 1
            },
            {
                question: "كيف يتم إنشاء مؤشر في C++؟",
                options: [
                    "int *ptr;",
                    "int ptr*;",
                    "pointer int ptr;",
                    "int pointer ptr;"
                ],
                correct: 0
            },
            {
                question: "ما هي الكلمة الأساسية المستخدمة لإنشاء فئة في C++؟",
                options: [
                    "class",
                    "struct",
                    "object",
                    "type"
                ],
                correct: 0
            },
            {
                question: "كيف يتم إنشاء كائن من الفئة؟",
                options: [
                    "MyClass obj;",
                    "new MyClass obj;",
                    "MyClass obj = new;",
                    "obj = MyClass;"
                ],
                correct: 0
            },
            {
                question: "ما هو المشغل المستخدم للوصول إلى عضو الفئة عبر المؤشر؟",
                options: [
                    ".",
                    "->",
                    "::",
                    "*"
                ],
                correct: 1
            },
            {
                question: "كيف يتم تخصيص ذاكرة ديناميكية في C++؟",
                options: [
                    "new",
                    "malloc",
                    "alloc",
                    "create"
                ],
                correct: 0
            },
            {
                question: "ما هي الدالة التي يجب أن تحتويها كل برنامج C++؟",
                options: [
                    "start()",
                    "main()",
                    "program()",
                    "begin()"
                ],
                correct: 1
            },
            {
                question: "كيف يتم إعلان متغير ثابت في C++؟",
                options: [
                    "const",
                    "static",
                    "final",
                    "constant"
                ],
                correct: 0
            },
            {
                question: "ما هو الناتج من sizeof(int)؟",
                options: [
                    "2",
                    "4",
                    "8",
                    "يعتمد على النظام"
                ],
                correct: 3
            },
            {
                question: "كيف يتم تعريف مُنشئ في C++؟",
                options: [
                    "ClassName() {}",
                    "function ClassName() {}",
                    "constructor ClassName() {}",
                    "init ClassName() {}"
                ],
                correct: 0
            },
            {
                question: "ما هو الناتج من 10 % 3؟",
                options: [
                    "3",
                    "1",
                    "0",
                    "3.333"
                ],
                correct: 1
            },
            {
                question: "كيف يتم إنشاء مصفوفة في C++؟",
                options: [
                    "int arr[5];",
                    "array int[5];",
                    "int[] arr = new int[5];",
                    "int arr = [5];"
                ],
                correct: 0
            },
            {
                question: "ما هي الكلمة الأساسية المستخدمة للوراثة في C++؟",
                options: [
                    "extends",
                    "inherits",
                    ":",
                    "inherit"
                ],
                correct: 2
            },
            {
                question: "كيف يتم تمرير المعاملات بالإشارة في C++؟",
                options: [
                    "void func(int &x) {}",
                    "void func(int *x) {}",
                    "void func(ref int x) {}",
                    "void func(int x&) {}"
                ],
                correct: 0
            },
            {
                question: "ما هو الناتج من ++i إذا كان i = 5؟",
                options: [
                    "5",
                    "6",
                    "4",
                    "خطأ"
                ],
                correct: 1
            },
            {
                question: "كيف يتم إعلان دالة افتراضية في C++؟",
                options: [
                    "virtual",
                    "abstract",
                    "override",
                    "base"
                ],
                correct: 0
            },
            {
                question: "ما هي المكتبة التي تحتوي على cout؟",
                options: [
                    "iostream",
                    "stdio.h",
                    "stdlib.h",
                    "math.h"
                ],
                correct: 0
            },
            {
                question: "كيف يتم تحرير الذاكرة المخصصة بـ new؟",
                options: [
                    "delete",
                    "free",
                    "release",
                    "remove"
                ],
                correct: 0
            }
        ]
    },
    json: {
        title: "اختبار JSON",
        icon: "fa-solid fa-code",
        questions: [
            {
                question: "ما هو الشكل الكامل لـ JSON؟",
                options: [
                    "JavaScript Object Notation",
                    "Java Object Notation",
                    "JavaScript Oriented Notation",
                    "Java Oriented Notation"
                ],
                correct: 0
            },
            {
                question: "أي من هذه القيم JSON صحيحة؟",
                options: [
                    "{'name': 'John'}",
                    '{"name": "John"}',
                    "{name: 'John'}",
                    "(name: 'John')"
                ],
                correct: 1
            },
            {
                question: "كيف يتم تمثيل القيم المنطقية في JSON؟",
                options: [
                    "true/false",
                    "True/False",
                    "1/0",
                    "yes/no"
                ],
                correct: 0
            },
            {
                question: "كيف يتم تمثيل المصفوفات في JSON؟",
                options: [
                    "[]",
                    "{}",
                    "()",
                    "<>"
                ],
                correct: 0
            },
            {
                question: "ما هي أنواع البيانات المدعومة في JSON؟",
                options: [
                    "string, number, boolean, null, object, array",
                    "string, int, float, boolean, object, array",
                    "text, number, bool, null, dict, list",
                    "str, num, bool, none, obj, arr"
                ],
                correct: 0
            },
            {
                question: "كيف يتم تمثيل القيمة الفارغة في JSON؟",
                options: [
                    "null",
                    "undefined",
                    "empty",
                    "none"
                ],
                correct: 0
            },
            {
                question: "أي من هذه الجمل JSON صحيحة؟",
                options: [
                    '{"name": "John", "age": 30}',
                    '{"name": "John", "age": "30"}',
                    "{name: 'John', age: 30}",
                    '{"name": "John", "age": 30,}'
                ],
                correct: 0
            },
            {
                question: "كيف يتم تمثيل الكائنات في JSON؟",
                options: [
                    "{}",
                    "[]",
                    "()",
                    "<>"
                ],
                correct: 0
            },
            {
                question: "ما هي الدالة المستخدمة لتحويل JSON إلى كائن في JavaScript؟",
                options: [
                    "JSON.parse()",
                    "JSON.stringify()",
                    "JSON.toObject()",
                    "JSON.convert()"
                ],
                correct: 0
            },
            {
                question: "ما هي الدالة المستخدمة لتحويل الكائن إلى JSON في JavaScript؟",
                options: [
                    "JSON.parse()",
                    "JSON.stringify()",
                    "JSON.toJSON()",
                    "JSON.serialize()"
                ],
                correct: 1
            },
            {
                question: "أي من هذه القيم غير صحيحة في JSON؟",
                options: [
                    "123",
                    '"hello"',
                    "true",
                    "undefined"
                ],
                correct: 3
            },
            {
                question: "كيف يتم تمثيل التواريخ في JSON؟",
                options: [
                    "كـ string",
                    "كـ number",
                    "كـ object",
                    "لا يمكن تمثيل التواريخ مباشرة في JSON"
                ],
                correct: 0
            },
            {
                question: "ما هو الناتج من JSON.parse('{\"x\": 5}').x؟",
                options: [
                    "5",
                    '"5"',
                    "undefined",
                    "خطأ"
                ],
                correct: 0
            },
            {
                question: "كيف يتم تمثيل الأعداد في JSON؟",
                options: [
                    "بدون اقتباسات",
                    "باقتباسات مزدوجة",
                    "باقتباسات مفردة",
                    "بأقواس"
                ],
                correct: 0
            },
            {
                question: "ما هو الناتج من JSON.stringify({x: 5, y: 6})؟",
                options: [
                    '{"x":5,"y":6}',
                    "{x:5,y:6}",
                    '{"x":5,"y":6}',
                    "[5,6]"
                ],
                correct: 0
            },
            {
                question: "أي من هذه المصفوفات JSON صحيحة؟",
                options: [
                    "[1, 2, 3]",
                    "['1', '2', '3']",
                    "[1, 2, 3,]",
                    "[1 2 3]"
                ],
                correct: 0
            },
            {
                question: "كيف يتم التعليق في JSON؟",
                options: [
                    "// comment",
                    "/* comment */",
                    "# comment",
                    "JSON لا يدعم التعليقات"
                ],
                correct: 3
            },
            {
                question: "ما هو الناتج من JSON.parse('5')؟",
                options: [
                    "5",
                    '"5"',
                    "خطأ",
                    "undefined"
                ],
                correct: 0
            },
            {
                question: "كيف يتم تمثيل النصوص في JSON؟",
                options: [
                    "باقتباسات مزدوجة",
                    "باقتباسات مفردة",
                    "بدون اقتباسات",
                    "بأقواس"
                ],
                correct: 0
            },
            {
                question: "ما هو الناتج من JSON.stringify([1, 2, 3])؟",
                options: [
                    "[1,2,3]",
                    '"[1,2,3]"',
                    "[1, 2, 3]",
                    '"1,2,3"'
                ],
                correct: 0
            }
        ]
    }
};

// متغيرات الاختبار
let currentQuiz = null;
let currentQuestionIndex = 0;
let userAnswers = [];
let quizScore = 0;

// فتح نافذة الاختبار
document.querySelectorAll('.start-quiz').forEach(button => {
    button.addEventListener('click', function() {
        const quizType = this.getAttribute('data-quiz');
        startQuiz(quizType);
    });
});

// بدء الاختبار
function startQuiz(quizType) {
    currentQuiz = quizData[quizType];
    currentQuestionIndex = 0;
    userAnswers = [];
    quizScore = 0;
    
    // تحديث عنوان النافذة
    document.getElementById('quizModalTitle').textContent = currentQuiz.title;
    document.getElementById('quizModalIcon').className = currentQuiz.icon;
    
    // إظهار النافذة
    document.getElementById('quizModal').classList.add('active');
    
    // عرض السؤال الأول
    showQuestion();
}

// عرض السؤال الحالي
function showQuestion() {
    const question = currentQuiz.questions[currentQuestionIndex];
    const quizBody = document.getElementById('quizBody');
    
    // تحديث شريط التقدم
    const progress = ((currentQuestionIndex + 1) / currentQuiz.questions.length) * 100;
    document.getElementById('quizProgress').style.width = `${progress}%`;
    document.getElementById('progressText').textContent = `${currentQuestionIndex + 1}/${currentQuiz.questions.length}`;
    
    // إنشاء HTML للسؤال
    let questionHTML = `
        <div class="question-container">
            <div class="question-number">السؤال ${currentQuestionIndex + 1} من ${currentQuiz.questions.length}</div>
            <div class="question-text">${question.question}</div>
            <div class="options-container">
    `;
    
    question.options.forEach((option, index) => {
        const isSelected = userAnswers[currentQuestionIndex] === index;
        questionHTML += `
            <div class="option ${isSelected ? 'selected' : ''}" data-index="${index}">
                ${option}
            </div>
        `;
    });
    
    questionHTML += `</div></div>`;
    
    quizBody.innerHTML = questionHTML;
    
    // إضافة مستمعي الأحداث للخيارات
    document.querySelectorAll('.option').forEach(option => {
        option.addEventListener('click', function() {
            // إزالة التحديد من جميع الخيارات
            document.querySelectorAll('.option').forEach(opt => {
                opt.classList.remove('selected');
            });
            
            // تحديد الخيار المختار
            this.classList.add('selected');
            
            // حفظ الإجابة
            userAnswers[currentQuestionIndex] = parseInt(this.getAttribute('data-index'));
        });
    });
    
    // تحديث نص زر التالي
    const nextButton = document.getElementById('nextQuestion');
    if (currentQuestionIndex === currentQuiz.questions.length - 1) {
        nextButton.textContent = 'انهاء الاختبار';
    } else {
        nextButton.textContent = 'السؤال التالي';
    }
}

// الانتقال إلى السؤال التالي أو إنهاء الاختبار
document.getElementById('nextQuestion').addEventListener('click', function() {
    // التحقق من وجود إجابة
    if (userAnswers[currentQuestionIndex] === undefined) {
        alert('يرجى اختيار إجابة قبل المتابعة');
        return;
    }
    
    // إذا كان هذا آخر سؤال، عرض النتيجة
    if (currentQuestionIndex === currentQuiz.questions.length - 1) {
        showResult();
        return;
    }
    
    // الانتقال إلى السؤال التالي
    currentQuestionIndex++;
    showQuestion();
});

// عرض نتيجة الاختبار
function showResult() {
    // حساب النتيجة
    quizScore = 0;
    currentQuiz.questions.forEach((question, index) => {
        if (userAnswers[index] === question.correct) {
            quizScore++;
        }
    });
    
    const percentage = (quizScore / currentQuiz.questions.length) * 100;
    const quizBody = document.getElementById('quizBody');
    
    // إنشاء HTML للنتيجة
    let resultHTML = `
        <div class="quiz-result">
            <div class="result-icon">
                <i class="fa-solid fa-trophy"></i>
            </div>
            <div class="result-title">تهانينا! لقد أكملت الاختبار</div>
            <div class="result-score">${percentage.toFixed(1)}%</div>
            <div class="result-message">
                ${percentage >= 80 ? 'أداء رائع! لديك معرفة ممتازة في هذا المجال.' : 
                  percentage >= 60 ? 'أداء جيد! يمكنك تحسين معرفتك بالمزيد من الممارسة.' : 
                  'حاول مرة أخرى! ننصحك بمراجعة الأساسيات قبل إعادة الاختبار.'}
            </div>
            <div class="result-details">
                <div class="result-detail">
                    <div class="detail-value">${quizScore}</div>
                    <div class="detail-label">إجابات صحيحة</div>
                </div>
                <div class="result-detail">
                    <div class="detail-value">${currentQuiz.questions.length - quizScore}</div>
                    <div class="detail-label">إجابات خاطئة</div>
                </div>
                <div class="result-detail">
                    <div class="detail-value">${currentQuiz.questions.length}</div>
                    <div class="detail-label">إجمالي الأسئلة</div>
                </div>
            </div>
            <button class="btn" id="restartQuiz">إعادة الاختبار</button>
        </div>
    `;
    
    quizBody.innerHTML = resultHTML;
    
    // إخفاء شريط التقدم
    document.querySelector('.quiz-footer-modal').style.display = 'none';
    
    // إضافة مستمع حدث لإعادة الاختبار
    document.getElementById('restartQuiz').addEventListener('click', function() {
        startQuiz(Object.keys(quizData).find(key => quizData[key] === currentQuiz));
    });
}

// إغلاق نافذة الاختبار
document.getElementById('closeModal').addEventListener('click', function() {
    document.getElementById('quizModal').classList.remove('active');
});

// إغلاق النافذة عند النقر خارجها
document.getElementById('quizModal').addEventListener('click', function(e) {
    if (e.target === this) {
        this.classList.remove('active');
    }
});

// تفعيل تأثير الظهور عند التمرير عند التحميل
window.addEventListener('load', function() {
    const fadeElements = document.querySelectorAll('.fade-in');
    
    const fadeInOnScroll = () => {
        fadeElements.forEach(element => {
            const elementTop = element.getBoundingClientRect().top;
            const elementVisible = 150;
            
            if (elementTop < window.innerHeight - elementVisible) {
                element.classList.add('visible');
            }
        });
    };
    
    // تفعيل تأثير الظهور عند التمرير
    window.addEventListener('scroll', fadeInOnScroll);
    // تفعيله مرة عند التحميل للعناصر المرئية
    fadeInOnScroll();
});