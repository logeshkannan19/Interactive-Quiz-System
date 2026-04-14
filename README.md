# Interactive Quiz System 🎯

A modern, feature-rich quiz application to test your web development knowledge in HTML, CSS, and JavaScript.

![HTML](https://img.shields.io/badge/HTML-5-orange?style=flat-square)
![CSS](https://img.shields.io/badge/CSS-3-blue?style=flat-square)
![JavaScript](https://img.shields.io/badge/JavaScript-ES6-yellow?style=flat-square)
![License](https://img.shields.io/badge/License-MIT-green?style=flat-square)

## ✨ Features

### Core Features
- **Multiple Categories** - Test your knowledge in HTML, CSS, JavaScript, or Mixed mode
- **22+ Questions** - Comprehensive questions covering various difficulty levels
- **Progress Tracking** - Visual progress bar showing quiz completion
- **Timer System** - Configurable time per question with warning indicators
- **Score System** - Real-time score tracking during quiz
- **Streak Bonus** - Track consecutive correct answers with streak counter

### Additional Features
- **Difficulty Levels** - Questions tagged as Easy, Medium, or Hard
- **Leaderboard** - Local storage persistence for top scores
- **Customizable Settings** - Adjust timer and question count
- **Confetti Celebration** - Fun animation on perfect score
- **Skip Question** - Option to skip and move to next question
- **Responsive Design** - Works on mobile and desktop devices

## 🎮 How to Use

1. **Select a Category** - Choose HTML, CSS, JavaScript, or Mixed
2. **Answer Questions** - Click on the correct answer option
3. **Watch the Timer** - Answer before time runs out
4. **Track Your Score** - See your score and streak in real-time
5. **View Results** - Check your final score and stats
6. **Play Again** - Replay with same or different category

## 📁 Project Structure

```
Interactive-Quiz-System/
├── index.html      # Main HTML structure
├── styles.css      # CSS styling and animations
├── script.js       # JavaScript logic
└── README.md       # Project documentation
```

## 🔧 Customization

### Settings Options
- **Time per Question** - 5 to 60 seconds (default: 15s)
- **Questions per Quiz** - 3 to 10 questions (default: 5)
- **Sound Effects** - Enable/disable sound feedback

### Adding Questions
To add more questions, edit the `questionBank` array in `script.js`:

```javascript
{
    question: "Your question here",
    options: ["Option 1", "Option 2", "Option 3", "Option 4"],
    correct: 0,  // Index of correct answer (0-3)
    category: "html",  // html, css, or javascript
    difficulty: "easy"  // easy, medium, or hard
}
```

## 💾 Data Storage

The application uses browser `localStorage` to save:
- Your best scores
- Total quizzes played
- Highest streak achieved
- Custom settings
- Leaderboard entries

## 🎨 Design

### Color Scheme
- **Primary**: Indigo (#6366f1)
- **Secondary**: Pink (#f472b6)
- **Success**: Green (#22c55e)
- **Danger**: Red (#ef4444)
- **Background**: Dark Slate (#0f172a)
- **Surface**: Dark Blue (#1e293b)

### Animations
- Smooth screen transitions
- Progress bar animations
- Timer warning pulse
- Confetti celebration effects
- Score circle animation

## 🚀 Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/logeshkannan19/Interactive-Quiz-System.git
   ```

2. Open `index.html` in your browser

3. Start testing your knowledge!

## 📝 License

This project is licensed under the MIT License.

## 👨‍💻 Author

**Logesh Kannan**

## 🙏 Acknowledgments

- Questions inspired by common web development concepts
- Design inspired by modern UI/UX best practices
- Confetti animation using pure CSS/JS

---

<p align="center">Made with ❤️ for learning</p>