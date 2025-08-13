// Wait for DOM content to be fully loaded
document.addEventListener('DOMContentLoaded', function() {
    // Initialize all components
    initializeResponsiveDemo();
    initializeQuiz();
    initializeAPIs();
});

// ---------- Responsive Design Demo ----------
function initializeResponsiveDemo() {
    // This function could be expanded with interactive elements
    // that demonstrate responsive behavior
    console.log("Responsive design demo initialized");
}

// ---------- Interactive Quiz ----------
function initializeQuiz() {
    // Quiz elements
    const startBtn = document.getElementById('start-quiz');
    const quizStart = document.getElementById('quiz-start');
    const quizQuestions = document.getElementById('quiz-questions');
    const quizResults = document.getElementById('quiz-results');
    const questionContainer = document.getElementById('question-container');
    const currentQuestionEl = document.getElementById('current-question');
    const progressBar = document.getElementById('progress-bar');
    const prevBtn = document.getElementById('prev-btn');
    const nextBtn = document.getElementById('next-btn');
    const submitBtn = document.getElementById('submit-btn');
    const restartBtn = document.getElementById('restart-quiz');
    const timerEl = document.getElementById('timer');
    const scorePercentage = document.getElementById('score-percentage');
    const correctAnswersEl = document.getElementById('correct-answers');
    const totalQuestionsEl = document.getElementById('total-questions');
    const resultBreakdown = document.getElementById('result-breakdown');
    
    // Quiz state
    let currentQuestion = 0;
    let score = 0;
    let userAnswers = [];
    let timerInterval;
    let timeLeft = 30; // seconds per question
    
    // Quiz questions
    const questions = [
        {
            question: "Which CSS property is used to create space between the content and the border?",
            options: ["margin", "padding", "border-spacing", "gap"],
            correctAnswer: 1
        },
        {
            question: "What is the correct JavaScript syntax to change the content of an HTML element with id 'demo'?",
            options: ["document.getElement('demo').innerHTML = 'Hello';", "document.getElementById('demo').innerHTML = 'Hello';", "#demo.innerHTML = 'Hello';", "document.getElementByName('demo').innerHTML = 'Hello';"],
            correctAnswer: 1
        },
        {
            question: "Which of the following is a CSS preprocessor?",
            options: ["jQuery", "SASS", "React", "Angular"],
            correctAnswer: 1
        },
        {
            question: "What does API stand for in web development?",
            options: ["Application Programming Interface", "Advanced Programming Integration", "Application Process Integration", "Advanced Protocol Interface"],
            correctAnswer: 0
        },
        {
            question: "Which HTML tag is used to create a responsive image?",
            options: ["<responsive>", "<picture>", "<img responsive>", "<fluid-img>"],
            correctAnswer: 1
        }
    ];

    // Start the quiz
    startBtn.addEventListener('click', startQuiz);
    prevBtn.addEventListener('click', showPreviousQuestion);
    nextBtn.addEventListener('click', showNextQuestion);
    submitBtn.addEventListener('click', submitQuiz);
    restartBtn.addEventListener('click', restartQuiz);

    function startQuiz() {
        quizStart.classList.remove('active');
        quizStart.classList.add('hidden');
        quizQuestions.classList.remove('hidden');
        quizQuestions.classList.add('active');
        
        // Initialize userAnswers array with nulls (no answers selected yet)
        userAnswers = Array(questions.length).fill(null);
        
        // Show first question
        showQuestion(0);
        startTimer();
    }

    function showQuestion(index) {
        currentQuestion = index;
        currentQuestionEl.textContent = `Question ${index + 1}/${questions.length}`;
        
        // Update progress bar
        const progress = ((index + 1) / questions.length) * 100;
        progressBar.style.width = `${progress}%`;
        
        // Create question HTML
        const question = questions[index];
        let questionHTML = `
            <div class="question">
                <h3>${question.question}</h3>
                <div class="options">
        `;
        
        // Add options with improved styling and selection indicators
        question.options.forEach((option, i) => {
            const isSelected = userAnswers[index] === i;
            // Ensure option text is visible with proper styling
            questionHTML += `
                <div class="option ${isSelected ? 'selected' : ''}" data-index="${i}" style="--animation-order: ${i}">
                    <div class="option-marker">${String.fromCharCode(65 + i)}</div>
                    <div class="option-text">${option}</div>
                </div>
            `;
            console.log(`Adding option ${i}: ${option}`); // Debug logging
        });
        
        questionHTML += `
                </div>
            </div>
        `;
        
        questionContainer.innerHTML = questionHTML;
        console.log('Question container updated with HTML:', questionHTML);
        
        // Force layout recalculation to ensure visibility
        questionContainer.offsetHeight;
        
        // Add click event to options
        document.querySelectorAll('.option').forEach(option => {
            option.addEventListener('click', () => {
                selectOption(option);
            });
            // Make sure text is visible
            const textElement = option.querySelector('.option-text');
            if (textElement) {
                console.log('Option text content:', textElement.textContent);
                textElement.style.display = 'block';
            }
        });
        
        // Update buttons visibility
        prevBtn.style.visibility = index === 0 ? 'hidden' : 'visible';
        
        if (index === questions.length - 1) {
            nextBtn.classList.add('hidden');
            submitBtn.classList.remove('hidden');
        } else {
            nextBtn.classList.remove('hidden');
            submitBtn.classList.add('hidden');
        }
        
        // Reset timer
        resetTimer();
        
        // Ensure options are visible by adding a small delay
        setTimeout(() => {
            document.querySelectorAll('.option').forEach((opt, idx) => {
                opt.style.opacity = '1';
                
                // Special fix for question 5 (which was showing in the screenshot)
                if (index === 4) { // Question 5 (index 4)
                    const options = ["<responsive>", "<picture>", "<img responsive>", "<fluid-img>"];
                    const textElem = opt.querySelector('.option-text');
                    if (textElem) {
                        textElem.textContent = options[idx];
                        textElem.style.fontWeight = '500';
                        textElem.style.color = '#333';
                    }
                }
            });
        }, 100);
    }

    function selectOption(selectedOption) {
        // Remove selected class from all options
        document.querySelectorAll('.option').forEach(option => {
            option.classList.remove('selected');
        });
        
        // Add selected class to clicked option
        selectedOption.classList.add('selected');
        
        // Save user's answer
        const optionIndex = parseInt(selectedOption.dataset.index);
        userAnswers[currentQuestion] = optionIndex;
    }

    function showPreviousQuestion() {
        if (currentQuestion > 0) {
            showQuestion(currentQuestion - 1);
        }
    }

    function showNextQuestion() {
        if (currentQuestion < questions.length - 1) {
            showQuestion(currentQuestion + 1);
        }
    }

    function startTimer() {
        resetTimer();
        // Add timer animation
        const timerElement = document.getElementById('timer');
        timerElement.classList.add('timer-active');
        
        timerInterval = setInterval(() => {
            timeLeft--;
            timerEl.textContent = `Time: ${formatTime(timeLeft)}`;
            
            // Add warning class when time is running low
            if (timeLeft <= 10) {
                timerEl.classList.add('timer-warning');
            } else {
                timerEl.classList.remove('timer-warning');
            }
            
            if (timeLeft <= 0) {
                clearInterval(timerInterval);
                timerEl.classList.remove('timer-warning');
                timerEl.classList.add('timer-ended');
                
                // Auto-move to next question or submit if on last question
                if (currentQuestion < questions.length - 1) {
                    showNextQuestion();
                } else {
                    submitQuiz();
                }
            }
        }, 1000);
    }

    function resetTimer() {
        clearInterval(timerInterval);
        timeLeft = 30;
        timerEl.textContent = `Time: ${formatTime(timeLeft)}`;
        timerEl.classList.remove('timer-warning', 'timer-ended', 'timer-active');
    }

    function formatTime(seconds) {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
    }

    function submitQuiz() {
        // Clear timer
        clearInterval(timerInterval);
        
        // Calculate score
        score = 0;
        for (let i = 0; i < questions.length; i++) {
            if (userAnswers[i] === questions[i].correctAnswer) {
                score++;
            }
        }
        
        // Show results
        quizQuestions.classList.remove('active');
        quizQuestions.classList.add('hidden');
        quizResults.classList.remove('hidden');
        quizResults.classList.add('active');
        
        // Update results elements
        const percentage = Math.round((score / questions.length) * 100);
        scorePercentage.textContent = `${percentage}%`;
        correctAnswersEl.textContent = score;
        totalQuestionsEl.textContent = questions.length;
        
        // Generate result breakdown
        let breakdownHTML = '';
        for (let i = 0; i < questions.length; i++) {
            const question = questions[i];
            const userAnswer = userAnswers[i];
            const isCorrect = userAnswer === question.correctAnswer;
            
            breakdownHTML += `
                <div class="result-item ${isCorrect ? 'correct' : 'incorrect'}">
                    <h4>Question ${i + 1}: ${question.question}</h4>
                    <p>Your answer: ${userAnswer !== null ? question.options[userAnswer] : 'Not answered'}</p>
                    ${!isCorrect ? `<p class="correct-answer">Correct answer: ${question.options[question.correctAnswer]}</p>` : ''}
                </div>
            `;
        }
        
        resultBreakdown.innerHTML = breakdownHTML;
    }

    function restartQuiz() {
        // Reset quiz state
        currentQuestion = 0;
        score = 0;
        userAnswers = [];
        
        // Show start screen
        quizResults.classList.remove('active');
        quizResults.classList.add('hidden');
        quizStart.classList.remove('hidden');
        quizStart.classList.add('active');
    }
}

// ---------- API Data Integration ----------
function initializeAPIs() {
    // API option buttons
    const weatherBtn = document.getElementById('weather-btn');
    const jokeBtn = document.getElementById('joke-btn');
    const quoteBtn = document.getElementById('quote-btn');
    
    // API content containers
    const weatherContainer = document.getElementById('weather-container');
    const jokeContainer = document.getElementById('joke-container');
    const quoteContainer = document.getElementById('quote-container');
    
    // Weather API elements
    const cityInput = document.getElementById('city-input');
    const searchBtn = document.getElementById('search-btn');
    const weatherData = document.getElementById('weather-data');
    const weatherError = document.getElementById('weather-error');
    const weatherLoading = document.getElementById('weather-loading');
    
    // Joke API elements
    const jokeText = document.getElementById('joke-text');
    const fetchJokeBtn = document.getElementById('fetch-joke');
    const jokeLoading = document.getElementById('joke-loading');
    
    // Quote API elements
    const quoteText = document.getElementById('quote-text');
    const quoteAuthor = document.getElementById('quote-author');
    const fetchQuoteBtn = document.getElementById('fetch-quote');
    const quoteLoading = document.getElementById('quote-loading');
    
    // API URLs
    const weatherApiUrl = 'https://api.openweathermap.org/data/2.5/weather';
    const jokeApiUrl = 'https://v2.jokeapi.dev/joke/Programming?type=single';
    const quoteApiUrl = 'https://api.quotable.io/random';
    
    // Your API key for OpenWeatherMap (replace with your own if needed)
    const weatherApiKey = '5f472b7acba333cd8a035ea85a0d4d4c'; // Sample key
    
    // Event listeners for API option buttons
    weatherBtn.addEventListener('click', () => {
        setActiveAPI('weather');
    });
    
    jokeBtn.addEventListener('click', () => {
        setActiveAPI('joke');
    });
    
    quoteBtn.addEventListener('click', () => {
        setActiveAPI('quote');
    });
    
    // Weather API events
    searchBtn.addEventListener('click', fetchWeather);
    cityInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            fetchWeather();
        }
    });
    
    // Joke API event
    fetchJokeBtn.addEventListener('click', fetchJoke);
    
    // Quote API event
    fetchQuoteBtn.addEventListener('click', fetchQuote);
    
    // Set default city and fetch weather
    cityInput.value = 'New York';
    fetchWeather();
    
    // Initial joke and quote
    fetchJoke();
    fetchQuote();
    
    // Function to switch between API displays
    function setActiveAPI(api) {
        // Remove active class from all buttons
        weatherBtn.classList.remove('active');
        jokeBtn.classList.remove('active');
        quoteBtn.classList.remove('active');
        
        // Hide all containers
        weatherContainer.classList.remove('active');
        weatherContainer.classList.add('hidden');
        jokeContainer.classList.remove('active');
        jokeContainer.classList.add('hidden');
        quoteContainer.classList.remove('active');
        quoteContainer.classList.add('hidden');
        
        // Set active class on selected button and show corresponding container
        if (api === 'weather') {
            weatherBtn.classList.add('active');
            weatherContainer.classList.remove('hidden');
            weatherContainer.classList.add('active');
        } else if (api === 'joke') {
            jokeBtn.classList.add('active');
            jokeContainer.classList.remove('hidden');
            jokeContainer.classList.add('active');
        } else if (api === 'quote') {
            quoteBtn.classList.add('active');
            quoteContainer.classList.remove('hidden');
            quoteContainer.classList.add('active');
        }
    }
    
    // Function to fetch weather data
    async function fetchWeather() {
        const city = cityInput.value.trim();
        
        if (!city) {
            return;
        }
        
        // Show loading state
        weatherData.classList.add('hidden');
        weatherError.classList.add('hidden');
        weatherLoading.classList.remove('hidden');
        
        try {
            const response = await fetch(`${weatherApiUrl}?q=${city}&appid=${weatherApiKey}&units=metric`);
            
            if (!response.ok) {
                throw new Error('City not found');
            }
            
            const data = await response.json();
            
            // Update weather elements
            document.getElementById('city-name').textContent = `${data.name}, ${data.sys.country}`;
            document.getElementById('current-date').textContent = new Date().toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
            document.getElementById('temperature').textContent = Math.round(data.main.temp);
            document.getElementById('weather-description').textContent = data.weather[0].description;
            document.getElementById('wind-speed').textContent = `${data.wind.speed} m/s`;
            document.getElementById('humidity').textContent = `${data.main.humidity}%`;
            document.getElementById('pressure').textContent = `${data.main.pressure} hPa`;
            
            const weatherIcon = document.getElementById('weather-icon');
            weatherIcon.src = `https://openweathermap.org/img/wn/${data.weather[0].icon}@2x.png`;
            weatherIcon.alt = data.weather[0].description;
            
            // Show weather data
            weatherLoading.classList.add('hidden');
            weatherData.classList.remove('hidden');
            
        } catch (error) {
            console.error('Error fetching weather data:', error);
            
            // Show error message
            weatherLoading.classList.add('hidden');
            weatherError.classList.remove('hidden');
        }
    }
    
    // Function to fetch a random joke
    async function fetchJoke() {
        // Show loading state
        jokeText.textContent = '';
        jokeLoading.classList.remove('hidden');
        
        try {
            const response = await fetch(jokeApiUrl);
            
            if (!response.ok) {
                throw new Error('Failed to fetch joke');
            }
            
            const data = await response.json();
            
            // Update joke text
            jokeText.textContent = data.joke;
            
            // Hide loading state
            jokeLoading.classList.add('hidden');
            
        } catch (error) {
            console.error('Error fetching joke:', error);
            
            // Show error message
            jokeText.textContent = 'Could not fetch a joke. Please try again.';
            jokeLoading.classList.add('hidden');
        }
    }
    
    // Function to fetch a random quote
    async function fetchQuote() {
        // Show loading state
        quoteText.textContent = '';
        quoteAuthor.textContent = '';
        quoteLoading.classList.remove('hidden');
        
        try {
            const response = await fetch(quoteApiUrl);
            
            if (!response.ok) {
                throw new Error('Failed to fetch quote');
            }
            
            const data = await response.json();
            
            // Update quote text and author
            quoteText.textContent = data.content;
            quoteAuthor.textContent = `— ${data.author}`;
            
            // Hide loading state
            quoteLoading.classList.add('hidden');
            
        } catch (error) {
            console.error('Error fetching quote:', error);
            
            // Show error message
            quoteText.textContent = 'Could not fetch a quote. Please try again.';
            quoteAuthor.textContent = '';
            quoteLoading.classList.add('hidden');
        }
    }
}
