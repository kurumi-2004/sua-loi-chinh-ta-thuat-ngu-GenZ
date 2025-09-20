// Biến toàn cục cho trò chơi
let currentLevel = 1;
let userLevel = 1;
let userCoins = 0;
let userHearts = 3;
let currentQuestion = null;
let timer = null;
let timerInterval = null;
let currentMode = 'classic'; // Chế độ mặc định là cổ điển
let currentModeIndex = 0; // Chỉ số câu hỏi hiện tại trong chế độ
let comboPoints = 0; // Điểm combo cho chế độ Speed Mode
let lastAnswerTime = 0; // Thời gian trả lời câu hỏi trước đó

// DOM Elements
const postContentEl = document.getElementById('post-content');
const correctionOptionsEl = document.getElementById('correction-options');
const userCorrectionEl = document.getElementById('user-correction');
const submitCorrectionBtn = document.getElementById('submit-correction');
const gameFeedbackEl = document.getElementById('game-feedback');
const nextButton = document.getElementById('next-button');
const hintButton = document.getElementById('hint-button');
const userLevelEl = document.getElementById('user-level');
const userCoinsEl = document.getElementById('user-coins');
const currentLevelEl = document.getElementById('current-level');
const timerEl = document.getElementById('timer');
const levelUpModal = document.getElementById('level-up-modal');
const gameOverModal = document.getElementById('game-over-modal');
const newLevelEl = document.getElementById('new-level');
const levelCoinsEl = document.getElementById('level-coins');
const continueButton = document.getElementById('continue-button');
const retryButton = document.getElementById('retry-button');
const heartsEl = document.querySelectorAll('.hearts i');
const modeButtons = document.querySelectorAll('.mode-button');
const modeTitleEl = document.getElementById('mode-title');

// Khởi tạo trò chơi
function initGame() {
    // Tải dữ liệu người chơi từ localStorage nếu có
    loadUserData();
    
    // Cập nhật UI
    updateUI();
    
    // Tải câu hỏi đầu tiên
    loadQuestion(currentLevel);
    
    // Thiết lập sự kiện
    setupEventListeners();
}

// Tải dữ liệu người chơi từ localStorage
function loadUserData() {
    const userData = JSON.parse(localStorage.getItem('genzGameData'));
    if (userData) {
        userLevel = userData.userLevel || 1;
        userCoins = userData.userCoins || 0;
        userHearts = userData.userHearts || 3;
        currentLevel = userData.currentLevel || 1;
    }
}

// Lưu dữ liệu người chơi vào localStorage
function saveUserData() {
    const userData = {
        userLevel,
        userCoins,
        userHearts,
        currentLevel
    };
    localStorage.setItem('genzGameData', JSON.stringify(userData));
}

// Cập nhật giao diện người dùng
function updateUI() {
    userLevelEl.textContent = userLevel;
    userCoinsEl.textContent = userCoins;
    currentLevelEl.textContent = currentLevel;
    
    // Cập nhật trái tim
    heartsEl.forEach((heart, index) => {
        if (index < userHearts) {
            heart.classList.remove('far');
            heart.classList.add('fas');
        } else {
            heart.classList.remove('fas');
            heart.classList.add('far');
        }
    });
}

// Thiết lập các sự kiện
function setupEventListeners() {
    // Sự kiện khi nhấn nút gửi
    submitCorrectionBtn.addEventListener('click', checkAnswer);
    
    // Sự kiện khi nhấn nút tiếp theo
    nextButton.addEventListener('click', () => {
        currentLevel++;
        saveUserData();
        loadQuestion(currentLevel);
    });
    
    // Sự kiện cho các nút chế độ chơi
    modeButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Xóa lớp active khỏi tất cả các nút
            modeButtons.forEach(btn => btn.classList.remove('active'));
            
            // Thêm lớp active cho nút được chọn
            button.classList.add('active');
            
            // Đặt chế độ hiện tại
            currentMode = button.dataset.mode;
            
            // Cập nhật tiêu đề chế độ
            modeTitleEl.textContent = button.textContent;
            
            // Ẩn tất cả các giao diện chế độ
            document.querySelectorAll('.mode-content').forEach(content => {
                content.style.display = 'none';
            });
            
            // Hiển thị giao diện chế độ tương ứng
            document.getElementById(`${currentMode}-mode`).style.display = 'block';
            
            // Reset trò chơi và tải câu hỏi mới
            currentModeIndex = 0;
            comboPoints = 0;
            loadQuestion(currentLevel);
        });
    });
    
    // Sự kiện cho chế độ Sửa Nhanh
    document.getElementById('speed-submit').addEventListener('click', checkSpeedAnswer);
    
    // Sự kiện cho chế độ Soi Lỗi Ẩn
    document.getElementById('hidden-paragraph').addEventListener('click', selectErrorWord);
    document.getElementById('hidden-submit').addEventListener('click', checkHiddenAnswer);
    
    // Sự kiện cho chế độ Giải Nghĩa
    document.getElementById('meaning-options').addEventListener('click', (e) => {
        if (e.target.classList.contains('meaning-option')) {
            checkSlangAnswer(e.target.dataset.value);
        }
    });
    
    // Sự kiện cho chế độ Thách Đấu
    document.getElementById('player1-submit').addEventListener('click', () => checkPvPAnswer(1));
    document.getElementById('player2-submit').addEventListener('click', () => checkPvPAnswer(2));
    
    // Sự kiện cho chế độ Câu Chuyện
    document.getElementById('story-submit').addEventListener('click', checkStoryAnswer);
    // End of story mode event listener
    };
    
    // Sự kiện khi nhấn nút gợi ý
    hintButton.addEventListener('click', showHint);
    
    // Sự kiện khi nhấn nút tiếp tục sau khi lên cấp
    continueButton.addEventListener('click', () => {
        levelUpModal.style.display = 'none';
    });
    
    // Sự kiện khi nhấn nút chơi lại
    retryButton.addEventListener('click', () => {
        userHearts = 3;
        gameOverModal.style.display = 'none';
        updateUI();
        loadQuestion(currentLevel);
    });
    
    // Sự kiện khi nhấn phím Enter trong ô nhập
    userCorrectionEl.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            checkAnswer();
        }
    });
    
    // Thêm sự kiện cho các nút chế độ chơi
    modeButtons.forEach(button => {
        button.addEventListener('click', () => {
            // Xóa lớp active khỏi tất cả các nút
            modeButtons.forEach(btn => btn.classList.remove('active'));
            // Thêm lớp active cho nút được nhấp
            button.classList.add('active');
            // Đặt chế độ chơi hiện tại
            currentMode = button.dataset.mode;
            // Cập nhật tiêu đề chế độ
            modeTitleEl.textContent = button.textContent;
            // Reset và tải câu hỏi mới
            resetGame();
            loadQuestion(1);
        });
    });
 // End of setupEventListeners function


// Tải câu hỏi theo cấp độ và chế độ chơi
function loadQuestion(level) {
    currentLevel = level;
    currentLevelEl.textContent = level;
    currentModeIndex = level - 1;
    
    // Xóa các lựa chọn cũ
    correctionOptionsEl.innerHTML = '';
    
    // Reset textarea
    userCorrectionEl.value = '';
    
    // Ẩn phản hồi
    gameFeedbackEl.style.display = 'none';
    gameFeedbackEl.classList.remove('feedback-correct', 'feedback-wrong');
    
    // Vô hiệu hóa nút tiếp theo
    nextButton.disabled = true;
    
    // Tải câu hỏi dựa trên chế độ chơi
    switch(currentMode) {
        case 'classic':
            // Tìm câu hỏi theo level trong chế độ cổ điển
            currentQuestion = gameData.levels.find(q => q.id === level);
            
            if (!currentQuestion) {
                // Nếu không tìm thấy câu hỏi, quay lại câu hỏi đầu tiên
                currentLevel = 1;
                currentQuestion = gameData.levels.find(q => q.id === currentLevel);
            }
            
            // Hiển thị nội dung câu hỏi
            postContentEl.textContent = currentQuestion.content;
            
            // Nếu có các lựa chọn, hiển thị chúng
            if (currentQuestion.options && currentQuestion.options.length > 0) {
                currentQuestion.options.forEach((option, index) => {
                    const optionEl = document.createElement('div');
                    optionEl.classList.add('option');
                    optionEl.textContent = option;
                    optionEl.dataset.index = index;
                    optionEl.addEventListener('click', () => {
                        // Bỏ chọn tất cả các lựa chọn khác
                        document.querySelectorAll('.option').forEach(opt => {
                            opt.classList.remove('selected');
                        });
                        
                        // Chọn lựa chọn hiện tại
                        optionEl.classList.add('selected');
                        
                        // Đặt giá trị vào ô nhập
                        userCorrectionEl.value = option;
                    });
                    correctionOptionsEl.appendChild(optionEl);
                });
            }
            break;
            
        case 'speed':
            // Tải câu hỏi cho chế độ Sửa Nhanh
            if (currentModeIndex >= gameData.modes.speed.questions.length) {
                currentLevel = 1;
                currentModeIndex = 0;
            }
            currentQuestion = gameData.modes.speed.questions[currentModeIndex];
            document.getElementById('speed-challenge-text').textContent = currentQuestion.content;
            document.getElementById('speed-correction').value = '';
            document.getElementById('combo-count').textContent = comboPoints;
            
            // Cập nhật thanh combo
            const comboProgress = document.getElementById('combo-progress');
            comboProgress.style.width = (comboPoints * 10) + '%';
            
            // Thiết lập thời gian giới hạn cho chế độ Speed
            timer = currentQuestion.timeLimit || 30;
            break;
            
        case 'hidden':
            // Tải câu hỏi cho chế độ Soi Lỗi Ẩn
            if (currentModeIndex >= gameData.modes.hidden.paragraphs.length) {
                currentLevel = 1;
                currentModeIndex = 0;
            }
            currentQuestion = gameData.modes.hidden.paragraphs[currentModeIndex];
            
            // Tạo đoạn văn với các từ có thể chọn được
            const paragraph = currentQuestion.content;
            const words = paragraph.split(' ');
            const hiddenParagraph = document.getElementById('hidden-paragraph');
            hiddenParagraph.innerHTML = '';
            
            words.forEach(word => {
                const span = document.createElement('span');
                span.textContent = word + ' ';
                span.dataset.word = word;
                hiddenParagraph.appendChild(span);
            });
            
            // Cập nhật bộ đếm lỗi
            document.getElementById('found-errors').textContent = '0';
            document.getElementById('total-errors').textContent = currentQuestion.errors.length;
            break;
            
        case 'slang':
            // Tải câu hỏi cho chế độ Giải Nghĩa
            if (currentModeIndex >= gameData.modes.slang.terms.length) {
                currentLevel = 1;
                currentModeIndex = 0;
            }
            currentQuestion = gameData.modes.slang.terms[currentModeIndex];
            
            // Hiển thị thuật ngữ và ngữ cảnh
            document.getElementById('slang-term').textContent = currentQuestion.term;
            document.getElementById('slang-context').textContent = currentQuestion.context;
            
            // Tạo các lựa chọn nghĩa
            const meaningOptions = document.getElementById('meaning-options');
            meaningOptions.innerHTML = '';
            
            // Trộn các lựa chọn
            const options = [...currentQuestion.options];
            for (let i = options.length - 1; i > 0; i--) {
                const j = Math.floor(Math.random() * (i + 1));
                [options[i], options[j]] = [options[j], options[i]];
            }
            
            options.forEach(option => {
                const optionEl = document.createElement('div');
                optionEl.classList.add('meaning-option');
                optionEl.textContent = option;
                optionEl.dataset.value = option;
                meaningOptions.appendChild(optionEl);
            });
            break;
    }
    
    // Thiết lập bộ đếm thời gian nếu cần
    if (currentQuestion.timeLimit > 0) {
        timerEl.parentElement.style.display = 'flex';
        startTimer(currentQuestion.timeLimit);
    } else {
        timerEl.parentElement.style.display = 'none';
        clearInterval(timerInterval);
    }
}

// Bắt đầu bộ đếm thời gian
function startTimer(seconds) {
    // Xóa bộ đếm thời gian cũ nếu có
    clearInterval(timerInterval);
    
    // Thiết lập thời gian
    timer = seconds;
    timerEl.textContent = timer;
    
    // Bắt đầu đếm ngược
    timerInterval = setInterval(() => {
        timer--;
        timerEl.textContent = timer;
        
        // Nếu hết thời gian
        if (timer <= 0) {
            clearInterval(timerInterval);
            handleWrongAnswer();
        }
    }, 1000);
}

// Kiểm tra câu trả lời cho chế độ cổ điển
function checkAnswer(timeOut = false) {
    clearInterval(timerInterval);
    
    const userAnswer = userCorrectionEl.value.trim();
    const correctAnswer = currentQuestion.correctAnswer;
    
    let isCorrect = userAnswer.toLowerCase() === correctAnswer.toLowerCase();
    
    // Tính điểm dựa trên thời gian còn lại
    let points = isCorrect ? Math.max(10, timer) : 0;
    
    // Tính combo nếu trả lời đúng
    if (isCorrect) {
        const currentTime = new Date().getTime();
        if (lastAnswerTime && (currentTime - lastAnswerTime) < 10000) { // 10 giây
            comboPoints++;
            points += comboPoints * 2; // Thêm điểm combo
        } else {
            comboPoints = 1;
        }
        lastAnswerTime = currentTime;
    } else {
        comboPoints = 0;
        lastAnswerTime = null;
        
        // Trừ mạng nếu trả lời sai
        userHearts--;
        if (userHearts <= 0) {
            gameOver();
            return;
        }
    }
    
    // Cập nhật số xu
    userCoins += points;
    
    // Hiển thị phản hồi
    let feedbackHTML = '';
    if (timeOut) {
        feedbackHTML = `<div class="feedback-timeout">Hết thời gian!</div>`;
        feedbackHTML += `<div class="feedback-answer">Đáp án đúng: <span class="correct-answer">${correctAnswer}</span></div>`;
    } else if (isCorrect) {
        feedbackHTML = `<div class="feedback-correct">Chính xác! +${points} xu</div>`;
        if (comboPoints > 1) {
            feedbackHTML += `<div class="feedback-combo">Combo x${comboPoints}!</div>`;
        }
    } else {
        feedbackHTML = `<div class="feedback-incorrect">Chưa chính xác!</div>`;
        feedbackHTML += `<div class="feedback-answer">Đáp án đúng: <span class="correct-answer">${correctAnswer}</span></div>`;
    }
    
    gameFeedbackEl.innerHTML = feedbackHTML;
    nextButton.disabled = false;
    
    // Cập nhật UI
    updateUI();
    
    // Lưu dữ liệu người dùng
    saveUserData();
}

// Xử lý khi trả lời đúng
function handleCorrectAnswer() {
    // Dừng bộ đếm thời gian nếu có
    clearInterval(timerInterval);
    
    // Hiển thị phản hồi
    showFeedback('Chính xác! Bạn đã sửa đúng.', true);
    
    // Cộng xu
    const coinsEarned = 10 + (currentLevel > 30 ? 10 : 0) + (currentLevel > 40 ? 10 : 0);
    userCoins += coinsEarned;
    
    // Kích hoạt nút tiếp theo
    nextButton.disabled = false;
    
    // Kiểm tra lên cấp
    checkLevelUp();
    
    // Lưu dữ liệu
    saveUserData();
    
    // Cập nhật UI
    updateUI();
}

// Xử lý khi trả lời sai
function handleWrongAnswer() {
    // Dừng bộ đếm thời gian nếu có
    clearInterval(timerInterval);
    
    // Hiển thị phản hồi
    showFeedback(`Sai rồi! Đáp án đúng là: "${currentQuestion.correctAnswer}"`, false);
    
    // Giảm trái tim
    userHearts--;
    
    // Kiểm tra game over
    if (userHearts <= 0) {
        gameOverModal.style.display = 'flex';
    } else {
        // Kích hoạt nút tiếp theo
        nextButton.disabled = false;
    }
    
    // Lưu dữ liệu
    saveUserData();
    
    // Cập nhật UI
    updateUI();
}

// Hiển thị phản hồi
function showFeedback(message, isCorrect) {
    gameFeedbackEl.textContent = message;
    gameFeedbackEl.style.display = 'block';
    
    if (isCorrect) {
        gameFeedbackEl.classList.add('feedback-correct');
        gameFeedbackEl.classList.remove('feedback-wrong');
    } else {
        gameFeedbackEl.classList.add('feedback-wrong');
        gameFeedbackEl.classList.remove('feedback-correct');
    }
}

// Kiểm tra lên cấp
function checkLevelUp() {
    // Mỗi 5 cấp độ sẽ lên 1 cấp
    const newLevel = Math.floor(currentLevel / 5) + 1;
    
    if (newLevel > userLevel) {
        userLevel = newLevel;
        
        // Thưởng xu khi lên cấp
        const levelUpCoins = newLevel * 50;
        userCoins += levelUpCoins;
        
        // Hiển thị modal lên cấp
        newLevelEl.textContent = userLevel;
        levelCoinsEl.textContent = levelUpCoins;
        levelUpModal.style.display = 'flex';
    }
}

// Hiển thị gợi ý
function showHint() {
    // Kiểm tra đủ xu không
    if (userCoins < 5) {
        showFeedback('Không đủ xu! Bạn cần 5 xu để xem gợi ý.', false);
        return;
    }
    
    // Trừ xu
    userCoins -= 5;
    
    // Hiển thị gợi ý
    showFeedback(`Gợi ý: ${currentQuestion.hint}`, true);
    
    // Lưu dữ liệu
    saveUserData();
    
    // Cập nhật UI
    updateUI();
}

// Khởi tạo trò chơi khi trang đã tải xong
document.addEventListener('DOMContentLoaded', initGame);