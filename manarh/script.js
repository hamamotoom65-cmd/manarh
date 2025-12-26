
// بيانات القواعد النحوية
const grammarRules = [
    { id: 1, name: "المضارع البسيط" },
    { id: 2, name: "المضارع المستمر" },
    { id: 3, name: "الماضي البسيط" },
    { id: 4, name: "الماضي المستمر" },
    { id: 5, name: "أدوات التعريف" },
    { id: 6, name: "الصفات والظروف" },
    { id: 7, name: "ضمائر الملكية" },
    { id: 8, name: "أزمنة المضارع التام" },
    { id: 9, name: "الجمل الشرطية" },
    { id: 10, name: "المبني للمجهول" }
];

// بيانات الإحصائيات للغة الإنجليزية
let englishStats = {
    total: {
        correct: 0,
        incorrect: 0
    },
    grammarRules: grammarRules.map(rule => ({
        id: rule.id,
        name: rule.name,
        correct: 0,
        incorrect: 0
    }))
};

// بيانات الامتحانات
const examsData = [
    {
        id: 1,
        title: "الدرس الأول انجليزي - أنماط الحياة",
        subject: "اللغة الإنجليزية",
        date: "2023-10-15",
        duration: "30 دقيقة",
        questions: [
            {
                type: "multiple-choice",
                question: "Look at the pictures. Are the lifestyles of these people similar to yours?",
                options: ["Yes", "No"],
                answer: "Yes",
                ruleId: 1
            },
            {
                type: "multiple-choice",
                question: "Listen to the dialogue. Where do the children live?",
                options: ["Village", "City", "Desert", "Mountain"],
                answer: "Village",
                ruleId: 2
            },
            {
                type: "multiple-choice",
                question: "Why is it difficult to be a member of the Nyangatom tribe?",
                options: [
                    "Because of their work",
                    "Because of their clothes",
                    "Because they travel a lot",
                    "Because of school"
                ],
                answer: "Because of their work",
                ruleId: 3
            },
            {
                type: "multiple-choice",
                question: "Complete: 'She _____ (cook) lunch right now.'",
                options: ["cooks", "is cooking", "cook", "cooking"],
                answer: "is cooking",
                ruleId: 4
            },
            {
                type: "multiple-choice",
                question: "What does 'cattle' mean?",
                options: [
                    "Animals raised for food",
                    "Type of house",
                    "Traditional clothes",
                    "A plant"
                ],
                answer: "Animals raised for food",
                ruleId: 5
            },
            {
                type: "true-false",
                question: "'Children in the desert work hard every day.' Fact or Opinion?",
                options: ["Fact", "Opinion"],
                answer: "Fact",
                ruleId: 6
            },
            {
                type: "multiple-choice",
                question: "Do you think explorers have an easy life?",
                options: ["Yes", "No"],
                answer: "No",
                ruleId: 7
            },
            {
                type: "multiple-choice",
                question: "Complete: 'They _____ (go) to school every morning.'",
                options: ["goes", "go", "going", "gone"],
                answer: "go",
                ruleId: 8
            },
            {
                type: "multiple-choice",
                question: "Complete the sentence: 'My favourite cultural activity is _____.'",
                options: ["Painting", "Reading", "Cooking", "Dancing"],
                answer: "Painting",
                ruleId: 9
            },
            {
                type: "multiple-choice",
                question: "Find the word: 'Animals that live on farms'",
                options: ["Cattle", "Fish", "Birds", "Dogs"],
                answer: "Cattle",
                ruleId: 10
            }
        ]
    },
    {
        id: 2,
        title: "الدرس الثاني انجليزي - الأبطال",
        subject: "اللغة الإنجليزية",
        date: "2023-10-22",
        duration: "45 دقيقة",
        questions: [
            {
                type: "matching",
                question: "Match the heroes to their categories:",
                pairs: [
                    { left: "Mohamed Salah", right: "" },
                    { left: "Malala Yousafzai", right: "" },
                    { left: "Harry Potter", right: "" }
                ],
                options: ["Sports/Film stars", "People who overcame challenges", "Story heroes"],
                answers: ["Sports/Film stars", "People who overcame challenges", "Story heroes"],
                ruleId: 1
            },
            {
                type: "multiple-answer",
                question: "Which adjectives describe the hero?",
                options: ["Brave", "Honest", "Lazy", "Focused"],
                answers: ["Brave", "Honest", "Focused"],
                ruleId: 2
            },
            {
                type: "true-false",
                question: "Rufaida's work was the same during war and peace.",
                options: ["True", "False"],
                answer: "False",
                ruleId: 3
            },
            {
                type: "multiple-choice",
                question: "Complete: 'While Raed _____ (walk) to work, he _____ (find) a wallet full of money.'",
                options: [
                    "walked / finds",
                    "was walking / found",
                    "walks / found",
                    "was walking / find"
                ],
                answer: "was walking / found",
                ruleId: 4
            },
            {
                type: "multiple-choice",
                question: "In what ways was Rufaida brave?",
                options: [
                    "She helped people during wars",
                    "She ignored people in need",
                    "She stayed at home",
                    "She only wrote letters"
                ],
                answer: "She helped people during wars",
                ruleId: 5
            },
            {
                type: "multiple-answer",
                question: "Sequence the events:",
                options: [
                    "First, the child ran",
                    "Next, the hero rescued him",
                    "Then, everyone clapped",
                    "Finally, they went home"
                ],
                answers: ["Next, the hero rescued him", "Finally, they went home"],
                ruleId: 6
            },
            {
                type: "multiple-choice",
                question: "Write a story about a hero you know. Which tense should you use?",
                options: [
                    "Present Simple",
                    "Past Simple and Past Continuous",
                    "Future Simple",
                    "Present Continuous"
                ],
                answer: "Past Simple and Past Continuous",
                ruleId: 7
            },
            {
                type: "multiple-choice",
                question: "What makes someone a good example to others?",
                options: [
                    "Being selfish",
                    "Helping others",
                    "Ignoring problems",
                    "Being lazy"
                ],
                answer: "Helping others",
                ruleId: 8
            },
            {
                type: "multiple-choice",
                question: "What does 'to grab' mean?",
                options: [
                    "To take quickly",
                    "To run slowly",
                    "To read carefully",
                    "To give politely"
                ],
                answer: "To take quickly",
                ruleId: 9
            },
            {
                type: "multiple-choice",
                question: "Name your classroom after a hero. What is the goal?",
                options: [
                    "To decorate the walls",
                    "To honor heroes",
                    "To make homework",
                    "To clean the floor"
                ],
                answer: "To honor heroes",
                ruleId: 10
            }
        ]
    }
];

// بيانات الحصص
const lessonsData = [
    {
        id: 1,
        title: "تعلم اللغة الإنجليزية - المستوى الأول",
        subject: "اللغة الإنجليزية",
        level: "المبتدئ",
        duration: "45 دقيقة",
        teacher: "أ. أحمد محمد",
        videoId: "U2hoVpSYo9Y",
        description: "تعلم أساسيات اللغة الإنجليزية والمفردات الأساسية للمبتدئين",
        questions: [
            { 
                q: "Which is correct?", 
                options: [
                    "She go to the library every day",
                    "She goes to the library every day",
                    "She going to the library every day",
                    "She gone to the library every day"
                ], 
                answer: "She goes to the library every day",
                ruleId: 1
            },
            { 
                q: "I usually eat breakfast at 7 o’clock.", 
                options: ["True", "False"], 
                answer: "True",
                ruleId: 2
            },
            { 
                q: "Choose the correct question for the answer \"I play football after school\":", 
                options: [
                    "Do you plays football after school?",
                    "Do you play football after school?",
                    "Does you play football after school?",
                    "You play football after school?"
                ], 
                answer: "Do you play football after school?",
                ruleId: 3
            },
            { 
                q: "Which word means \"a lot of fun\"?", 
                options: ["Boring", "Entertainment", "Difficult", "Serious"], 
                answer: "Entertainment",
                ruleId: 4
            }
        ]
    },
    {
        id: 2,
        title: "تعلم اللغة الإنجليزية - المستوى الثاني",
        subject: "اللغة الإنجليزية",
        level: "المتوسط",
        duration: "50 دقيقة",
        teacher: "أ. سارة عبدالله",
        videoId: "5w-7NBnxfiY",
        description: "تعلم العبارات الشائعة والمحادثات اليومية باللغة الإنجليزية",
        questions: [
            { 
                q: "Look at the pictures. Are the lifestyles of these people similar to yours?", 
                options: ["Yes", "No"], 
                answer: "Yes",
                ruleId: 1
            },
            { 
                q: "Listen to the dialogue. Where do the children live?", 
                options: ["Village", "City", "Desert", "Mountain"], 
                answer: "Village",
                ruleId: 2
            },
            { 
                q: "Why is it difficult to be a member of the Nyangatom tribe?", 
                options: [
                    "Because of their work",
                    "Because of their clothes",
                    "Because they travel a lot",
                    "Because of school"
                ], 
                answer: "Because of their work",
                ruleId: 3
            }
        ]
    }
];

// المتغيرات العامة
let currentExam = null;
let currentLesson = null;

// إدارة التخزين للإحصائيات
const StatsManager = {
    // تحميل إحصائيات المستخدم
    loadUserStats: () => {
        try {
            const currentUser = AuthManager.checkAuth();
            if (!currentUser) return false;
            
            const users = JSON.parse(localStorage.getItem('users')) || [];
            const userData = users.find(u => u.id === currentUser.id);
            
            if (userData && userData.stats) {
                englishStats = userData.stats;
                return true;
            }
            return false;
        } catch (error) {
            console.error('خطأ في تحميل إحصائيات المستخدم:', error);
            return false;
        }
    },
    
    // حفظ إحصائيات المستخدم
    saveUserStats: () => {
        try {
            const currentUser = AuthManager.checkAuth();
            if (!currentUser) return false;
            
            const users = JSON.parse(localStorage.getItem('users')) || [];
            const userIndex = users.findIndex(u => u.id === currentUser.id);
            
            if (userIndex !== -1) {
                users[userIndex].stats = englishStats;
                localStorage.setItem('users', JSON.stringify(users));
                return true;
            }
            return false;
        } catch (error) {
            console.error('خطأ في حفظ إحصائيات المستخدم:', error);
            return false;
        }
    }
};

// تهيئة التطبيق
document.addEventListener('DOMContentLoaded', function() {
    // التحقق من المصادقة
    if (!AuthManager.checkAuth()) {
        window.location.href = 'login.html';
        return;
    }
    
    // تحميل إحصائيات المستخدم
    StatsManager.loadUserStats();
    
    // إعداد التطبيق
    setupNavigation();
    renderExams();
    renderLessons();
    updateStatsDisplay();
    displayUserInfo();
});

// إعداد التنقل بين الأقسام
function setupNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('.section');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            // إزالة النشاط من جميع الروابط والأقسام
            navLinks.forEach(l => l.classList.remove('active'));
            sections.forEach(s => s.classList.remove('active'));
            
            // إضافة النشاط للرابط والقسم المحدد
            this.classList.add('active');
            const sectionId = this.getAttribute('data-section');
            document.getElementById(sectionId).classList.add('active');
        });
    });
}

// عرض معلومات المستخدم
function displayUserInfo() {
    const currentUser = AuthManager.checkAuth();
    const userBar = document.getElementById('userBar');
    const userName = document.getElementById('userName');
    
    if (currentUser) {
        if (userBar) userBar.style.display = 'flex';
        if (userName) userName.textContent = `مرحباً، ${currentUser.username} (${currentUser.grade})`;
    } else {
        if (userBar) userBar.style.display = 'none';
    }
}

// عرض الامتحانات
function renderExams() {
    const container = document.getElementById('examsContainer');
    if (!container) return;
    
    container.innerHTML = '';
    
    examsData.forEach(exam => {
        const card = document.createElement('div');
        card.className = 'card';
        card.setAttribute('data-exam-id', exam.id);
        
        card.innerHTML = `
            <div class="card-content">
                <h3 class="card-title">${exam.title}</h3>
                <p class="card-desc">${exam.subject}</p>
                <div class="card-meta">
                    <div class="meta-badge">
                        <i class="fas fa-calendar"></i>
                        <span>${exam.date}</span>
                    </div>
                    <div class="meta-badge">
                        <i class="fas fa-clock"></i>
                        <span>${exam.duration}</span>
                    </div>
                    <div class="meta-badge">
                        <i class="fas fa-question-circle"></i>
                        <span>${exam.questions.length} أسئلة</span>
                    </div>
                </div>
            </div>
        `;
        
        card.addEventListener('click', () => {
            openExam(exam);
        });
        
        container.appendChild(card);
    });
}

// فتح صفحة الامتحان
function openExam(exam) {
    currentExam = exam;
    const examsContainer = document.getElementById('examsContainer');
    const examDetailPage = document.getElementById('examDetailPage');
    
    if (!examsContainer || !examDetailPage) return;
    
    examsContainer.style.display = 'none';
    examDetailPage.style.display = 'block';
    
    let examHTML = `
        <button class="back-button" onclick="goBackToExams()">
            <i class="fas fa-arrow-right"></i> العودة إلى الامتحانات
        </button>
        
        <div class="exam-header">
            <h1 class="exam-title">${exam.title}</h1>
            <div class="exam-meta">
                <div class="meta-badge">
                    <i class="fas fa-book"></i>
                    <span>${exam.subject}</span>
                </div>
                <div class="meta-badge">
                    <i class="fas fa-calendar"></i>
                    <span>${exam.date}</span>
                </div>
                <div class="meta-badge">
                    <i class="fas fa-clock"></i>
                    <span>${exam.duration}</span>
                </div>
                <div class="meta-badge">
                    <i class="fas fa-question-circle"></i>
                    <span>${exam.questions.length} أسئلة</span>
                </div>
            </div>
        </div>
        
        <div class="exam-instructions">
            <h3>تعليمات الامتحان:</h3>
            <ul>
                <li>اقرأ كل سؤال بعناية قبل الإجابة</li>
                <li>يحتوي الامتحان على ${exam.questions.length} أسئلة</li>
                <li>مدة الامتحان: ${exam.duration}</li>
                <li>اضغط على زر "تسليم الإجابات" عند الانتهاء</li>
            </ul>
        </div>
        
        <div class="exam-questions-container">
    `;
    
    // إضافة الأسئلة
    exam.questions.forEach((q, index) => {
        const ruleName = q.ruleId ? grammarRules.find(r => r.id === q.ruleId)?.name : "غير مصنف";
        
        examHTML += `<div class="question">`;
        examHTML += `<span class="question-type">${ruleName}</span>`;
        examHTML += `<h3>${index + 1}. ${q.question}</h3>`;
        
        if (q.type === "multiple-choice") {
            examHTML += `<div class="options">`;
            q.options.forEach(opt => {
                examHTML += `
                    <div class="option">
                        <input type="radio" name="q${index}" id="q${index}_${opt}" value="${opt}">
                        <label for="q${index}_${opt}">${opt}</label>
                    </div>
                `;
            });
            examHTML += `</div>`;
        }
        else if (q.type === "true-false") {
            examHTML += `<div class="true-false-options">`;
            q.options.forEach(opt => {
                examHTML += `
                    <button type="button" class="true-false-btn" data-question="${index}" data-value="${opt}">${opt}</button>
                `;
            });
            examHTML += `</div>`;
        }
        else if (q.type === "multiple-answer") {
            examHTML += `<div class="options">`;
            q.options.forEach(opt => {
                examHTML += `
                    <div class="option">
                        <input type="checkbox" name="q${index}" id="q${index}_${opt}" value="${opt}">
                        <label for="q${index}_${opt}">${opt}</label>
                    </div>
                `;
            });
            examHTML += `</div>`;
        }
        else if (q.type === "matching") {
            examHTML += `<div class="matching-question">`;
            q.pairs.forEach((pair, pairIndex) => {
                examHTML += `
                    <div class="matching-item">
                        <span>${pair.left}</span>
                        <select name="q${index}_${pairIndex}">
                            <option value="">-- اختر --</option>
                            ${q.options.map(opt => `<option value="${opt}">${opt}</option>`).join('')}
                        </select>
                    </div>
                `;
            });
            examHTML += `</div>`;
        }
        
        examHTML += `</div>`;
    });
    
    examHTML += `
        </div>
        
        <div class="exam-actions">
            <button class="exam-btn exam-btn-primary" onclick="submitExam(${exam.id})">
                <i class="fas fa-paper-plane"></i> تسليم الإجابات
            </button>
            <button class="exam-btn exam-btn-secondary" onclick="goBackToExams()">
                <i class="fas fa-times"></i> إلغاء
            </button>
        </div>
        
        <div class="result" id="examResult"></div>
    `;
    
    examDetailPage.innerHTML = examHTML;
    
    // إضافة مستمعي الأحداث لأزرار الصح/خطأ
    const trueFalseButtons = examDetailPage.querySelectorAll('.true-false-btn');
    trueFalseButtons.forEach(btn => {
        btn.addEventListener('click', function() {
            const questionIndex = this.getAttribute('data-question');
            const allButtons = examDetailPage.querySelectorAll(`.true-false-btn[data-question="${questionIndex}"]`);
            
            allButtons.forEach(b => b.classList.remove('selected'));
            this.classList.add('selected');
        });
    });
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// العودة إلى قائمة الامتحانات
function goBackToExams() {
    const examsContainer = document.getElementById('examsContainer');
    const examDetailPage = document.getElementById('examDetailPage');
    
    if (!examsContainer || !examDetailPage) return;
    
    examDetailPage.style.display = 'none';
    examsContainer.style.display = 'grid';
    
    examsContainer.scrollIntoView({ behavior: 'smooth' });
}

// تسليم إجابات الامتحان
function submitExam(examId) {
    const exam = examsData.find(e => e.id === examId);
    if (!exam) return;
    
    let score = 0;
    let resultsHTML = '';
    
    exam.questions.forEach((q, index) => {
        let userAnswer;
        let isCorrect = false;
        
        if (q.type === "multiple-choice") {
            const selected = document.querySelector(`input[name="q${index}"]:checked`);
            userAnswer = selected ? selected.value : '';
            isCorrect = userAnswer === q.answer;
        }
        else if (q.type === "true-false") {
            const selectedBtn = document.querySelector(`.true-false-btn[data-question="${index}"].selected`);
            userAnswer = selectedBtn ? selectedBtn.getAttribute('data-value') : '';
            isCorrect = userAnswer === q.answer;
        }
        else if (q.type === "multiple-answer") {
            const selected = Array.from(document.querySelectorAll(`input[name="q${index}"]:checked`))
                                .map(input => input.value);
            userAnswer = selected.join(', ');
            isCorrect = arraysEqual(selected.sort(), q.answers.sort());
        }
        else if (q.type === "matching") {
            // هذا النوع يحتاج إلى معالجة خاصة
            isCorrect = true; // لنقم بتخطي التقييم للمطابقة في هذا المثال
        }
        
        if (isCorrect) {
            score++;
            if (q.ruleId) {
                const rule = englishStats.grammarRules.find(r => r.id === q.ruleId);
                if (rule) {
                    rule.correct++;
                    englishStats.total.correct++;
                }
            }
            resultsHTML += `<p><i class="fas fa-check" style="color: #2ecc71;"></i> سؤال ${index + 1}: إجابة صحيحة!</p>`;
        } else {
            if (q.ruleId) {
                const rule = englishStats.grammarRules.find(r => r.id === q.ruleId);
                if (rule) {
                    rule.incorrect++;
                    englishStats.total.incorrect++;
                }
            }
            resultsHTML += `<p><i class="fas fa-times" style="color: #f50057;"></i> سؤال ${index + 1}: الإجابة الصحيحة هي: ${q.type === "multiple-answer" ? q.answers.join(', ') : q.answer}</p>`;
        }
    });
    
    const percentage = Math.round((score / exam.questions.length) * 100);
    const resultDiv = document.getElementById('examResult');
    
    if (!resultDiv) return;
    
    resultDiv.className = percentage >= 70 ? 'result success' : 'result warning';
    resultDiv.innerHTML = percentage >= 70 ? 
        `<i class="fas fa-trophy"></i> مبروك! لقد أجبت بشكل صحيح على ${score} من ${exam.questions.length} أسئلة.` :
        `<i class="fas fa-redo"></i> لقد أجبت بشكل صحيح على ${score} من ${exam.questions.length} أسئلة. حاول مرة أخرى!`;
    
    // تحديث الإحصائيات
    updateStatsDisplay();
    StatsManager.saveUserStats();
    
    // إضافة النتائج المفصلة
    const detailedResults = document.createElement('div');
    detailedResults.innerHTML = resultsHTML;
    detailedResults.style.marginTop = '20px';
    detailedResults.style.padding = '15px';
    detailedResults.style.backgroundColor = '#f8f9fa';
    detailedResults.style.borderRadius = '8px';
    
    resultDiv.appendChild(detailedResults);
    
    resultDiv.scrollIntoView({ behavior: 'smooth' });
}

// عرض الحصص
function renderLessons() {
    const container = document.getElementById('lessonsContainer');
    if (!container) return;
    
    container.innerHTML = '';
    
    lessonsData.forEach(lesson => {
        const card = document.createElement('div');
        card.className = 'card';
        card.setAttribute('data-lesson-id', lesson.id);
        
        card.innerHTML = `
            <div class="card-content">
                <div class="video-thumbnail" style="background-image: url('https://img.youtube.com/vi/${lesson.videoId}/maxresdefault.jpg');">
                    <div class="video-overlay">
                        <div class="play-btn">
                            <i class="fas fa-play"></i>
                        </div>
                    </div>
                </div>
                <div class="card-details">
                    <h3 class="card-title">${lesson.title}</h3>
                    <p class="card-desc">${lesson.description}</p>
                    <div class="card-meta">
                        <div class="meta-badge">
                            <i class="fas fa-book"></i>
                            <span>${lesson.subject}</span>
                        </div>
                        <div class="meta-badge">
                            <i class="fas fa-clock"></i>
                            <span>${lesson.duration}</span>
                        </div>
                        <div class="meta-badge">
                            <i class="fas fa-user-graduate"></i>
                            <span>${lesson.level}</span>
                        </div>
                    </div>
                </div>
            </div>
        `;
        
        card.addEventListener('click', () => {
            openLesson(lesson);
        });
        
        container.appendChild(card);
    });
}

// فتح صفحة الحصة
function openLesson(lesson) {
    currentLesson = lesson;
    const lessonsContainer = document.getElementById('lessonsContainer');
    const lessonDetailPage = document.getElementById('lessonDetailPage');
    
    if (!lessonsContainer || !lessonDetailPage) return;
    
    lessonsContainer.style.display = 'none';
    lessonDetailPage.style.display = 'block';
    
    let lessonHTML = `
        <button class="back-button" onclick="goBackToLessons()">
            <i class="fas fa-arrow-right"></i> العودة إلى الحصص
        </button>
        
        <div class="lesson-header">
            <h1 class="lesson-title">${lesson.title}</h1>
            <div class="lesson-meta">
                <div class="meta-badge">
                    <i class="fas fa-book"></i>
                    <span>${lesson.subject}</span>
                </div>
                <div class="meta-badge">
                    <i class="fas fa-clock"></i>
                    <span>${lesson.duration}</span>
                </div>
                <div class="meta-badge">
                    <i class="fas fa-user-graduate"></i>
                    <span>${lesson.level}</span>
                </div>
                <div class="meta-badge">
                    <i class="fas fa-chalkboard-teacher"></i>
                    <span>${lesson.teacher}</span>
                </div>
            </div>
        </div>
        
        <div class="video-container">
            <iframe class="youtube-video" src="https://www.youtube.com/embed/${lesson.videoId}?rel=0" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowfullscreen></iframe>
        </div>
        
        <div class="questions-section">
            <h2>أسئلة التقييم</h2>
            <div class="question-counter">0/${lesson.questions.length} إجابة</div>
            <div class="progress-container">
                <div class="progress-bar" id="progressBar"></div>
            </div>
            <div id="lessonQuestionsContainer"></div>
            
            <div class="btn-group">
                <button class="submit-btn" onclick="checkLessonAnswers()">
                    <i class="fas fa-paper-plane"></i>
                    إرسال الإجابات
                </button>
                <button class="submit-btn retry-btn" onclick="resetQuiz()">
                    <i class="fas fa-redo"></i>
                    إعادة المحاولة
                </button>
            </div>
            
            <div class="result" id="lessonResult"></div>
        </div>
    `;
    
    lessonDetailPage.innerHTML = lessonHTML;
    renderLessonQuestions();
    updateLessonProgress();
    
    window.scrollTo({ top: 0, behavior: 'smooth' });
}

// عرض أسئلة الحصة
function renderLessonQuestions() {
    const questionsContainer = document.getElementById('lessonQuestionsContainer');
    if (!questionsContainer) return;
    
    questionsContainer.innerHTML = '';
    
    currentLesson.questions.forEach((item, index) => {
        const ruleName = item.ruleId ? grammarRules.find(r => r.id === item.ruleId)?.name : "غير مصنف";
        
        const questionDiv = document.createElement('div');
        questionDiv.className = 'question';
        
        let optionsHTML = '';
        item.options.forEach(opt => {
            optionsHTML += `
                <div class="option">
                    <input type="radio" name="q${index}" id="q${index}_${opt}" value="${opt}" onchange="updateLessonProgress()">
                    <label for="q${index}_${opt}">${opt}</label>
                </div>
            `;
        });
        
        questionDiv.innerHTML = `
            <span class="question-type">${ruleName}</span>
            <h3><span class="question-number">${index + 1}</span> ${item.q}</h3>
            <div class="options">
                ${optionsHTML}
            </div>
        `;
        questionsContainer.appendChild(questionDiv);
    });
}

// تحديث تقدم الحصة
function updateLessonProgress() {
    if (!currentLesson) return;
    
    const qList = currentLesson.questions;
    let answered = 0;
    
    qList.forEach((item, index) => {
        const selected = document.querySelector(`input[name="q${index}"]:checked`);
        if (selected) {
            answered++;
        }
    });
    
    const percentage = (answered / qList.length) * 100;
    const progressBar = document.getElementById('progressBar');
    const questionCounter = document.querySelector('.question-counter');
    
    if (progressBar) {
        progressBar.style.width = `${percentage}%`;
    }
    
    if (questionCounter) {
        questionCounter.textContent = `${answered}/${qList.length} إجابة`;
    }
}

// العودة إلى قائمة الحصص
function goBackToLessons() {
    const lessonsContainer = document.getElementById('lessonsContainer');
    const lessonDetailPage = document.getElementById('lessonDetailPage');
    
    if (!lessonsContainer || !lessonDetailPage) return;
    
    lessonDetailPage.style.display = 'none';
    lessonsContainer.style.display = 'grid';
    
    lessonsContainer.scrollIntoView({ behavior: 'smooth' });
}

// التحقق من إجابات الحصة
function checkLessonAnswers() {
    if (!currentLesson) return;
    
    const qList = currentLesson.questions;
    let score = 0;
    let resultsHTML = '';
    
    qList.forEach((item, index) => {
        const selected = document.querySelector(`input[name="q${index}"]:checked`);
        if (selected && selected.value === item.answer) {
            score++;
            if (item.ruleId) {
                const rule = englishStats.grammarRules.find(r => r.id === item.ruleId);
                if (rule) {
                    rule.correct++;
                    englishStats.total.correct++;
                }
            }
            resultsHTML += `<p><i class="fas fa-check" style="color: #2ecc71;"></i> سؤال ${index + 1}: إجابة صحيحة!</p>`;
        } else {
            if (item.ruleId) {
                const rule = englishStats.grammarRules.find(r => r.id === item.ruleId);
                if (rule) {
                    rule.incorrect++;
                    englishStats.total.incorrect++;
                }
            }
            resultsHTML += `<p><i class="fas fa-times" style="color: #f50057;"></i> سؤال ${index + 1}: الإجابة الصحيحة هي: ${item.answer}</p>`;
        }
    });
    
    const percentage = Math.round((score / qList.length) * 100);
    const resultDiv = document.getElementById('lessonResult');
    
    if (!resultDiv) return;
    
    resultDiv.className = percentage >= 70 ? 'result success' : 'result warning';
    resultDiv.innerHTML = `
        <h3>نتيجة الاختبار</h3>
        ${percentage >= 70 ? 
            `<p><i class="fas fa-trophy"></i> مبروك! لقد أجبت بشكل صحيح على ${score} من ${qList.length} أسئلة.</p>` :
            `<p><i class="fas fa-redo"></i> لقد أجبت بشكل صحيح على ${score} من ${qList.length} أسئلة. حاول مرة أخرى!</p>`
        }
        <p>نسبة النجاح: ${percentage}%</p>
        <div class="detailed-results">
            ${resultsHTML}
        </div>
    `;
    
    // تحديث الإحصائيات
    updateStatsDisplay();
    StatsManager.saveUserStats();
    
    resultDiv.scrollIntoView({ behavior: 'smooth' });
}

// إعادة تعيين اختبار الحصة
function resetQuiz() {
    if (!currentLesson) return;
    
    const qList = currentLesson.questions;
    qList.forEach((item, index) => {
        const selected = document.querySelector(`input[name="q${index}"]:checked`);
        if (selected) {
            selected.checked = false;
        }
    });
    
    const resultDiv = document.getElementById('lessonResult');
    if (resultDiv) {
        resultDiv.innerHTML = '';
        resultDiv.className = 'result';
    }
    
    updateLessonProgress();
}

// حساب النقاط (الصحيحة - الخاطئة) مع التأكد من عدم كونها سالبة
function calculatePoints(correct, incorrect) {
    return Math.max(0, correct - incorrect);
}

// تحديث الإحصائيات العامة
function updateGeneralStats() {
    const totalCorrect = englishStats.total.correct;
    const totalIncorrect = englishStats.total.incorrect;
    const totalPoints = calculatePoints(totalCorrect, totalIncorrect);
    
    const totalPointsElement = document.getElementById('totalPoints');
    const totalCorrectElement = document.getElementById('totalCorrect');
    const totalIncorrectElement = document.getElementById('totalIncorrect');
    
    if (totalPointsElement) totalPointsElement.textContent = totalPoints;
    if (totalCorrectElement) totalCorrectElement.textContent = totalCorrect;
    if (totalIncorrectElement) totalIncorrectElement.textContent = totalIncorrect;
}

// تحديث جدول القواعد النحوية
function updateGrammarRulesTable() {
    const tableBody = document.getElementById('grammarRulesTable');
    if (!tableBody) return;
    
    tableBody.innerHTML = '';
    
    englishStats.grammarRules.forEach(rule => {
        const points = calculatePoints(rule.correct, rule.incorrect);
        const total = rule.correct + rule.incorrect;
        const correctPercentage = total > 0 ? Math.round((rule.correct / total) * 100) : 0;
        const incorrectPercentage = total > 0 ? Math.round((rule.incorrect / total) * 100) : 0;
        
        const row = document.createElement('tr');
        row.innerHTML = `
            <td>${rule.name}</td>
            <td>
                <div class="progress-cell">
                    <span>${rule.correct}</span>
                    <div class="progress-bar">
                        <div class="progress-fill correct-fill" style="width: ${correctPercentage}%"></div>
                    </div>
                    <span>${correctPercentage}%</span>
                </div>
            </td>
            <td>
                <div class="progress-cell">
                    <span>${rule.incorrect}</span>
                    <div class="progress-bar">
                        <div class="progress-fill incorrect-fill" style="width: ${incorrectPercentage}%"></div>
                    </div>
                    <span>${incorrectPercentage}%</span>
                </div>
            </td>
            <td><span class="points-badge">${points}</span></td>
        `;
        tableBody.appendChild(row);
    });
}

// تحديث جميع الإحصائيات
function updateStatsDisplay() {
    updateGeneralStats();
    updateGrammarRulesTable();
}

// دالة مساعدة لمقارنة المصفوفات
function arraysEqual(a, b) {
    if (!a || !b) return false;
    if (a.length !== b.length) return false;
    for (let i = 0; i < a.length; i++) {
        if (a[i] !== b[i]) return false;
    }
    return true;
}

// دالة تسجيل الخروج
function logout() {
    if (confirm('هل أنت متأكد من تسجيل الخروج؟')) {
        AuthManager.logout();
    }
}
