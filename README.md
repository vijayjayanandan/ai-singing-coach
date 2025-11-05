# 🎤 AI Singing Coach

A state-of-the-art AI-powered singing coach application that provides real-time pitch detection, voice analysis, and personalized feedback to help you master your voice.

![Version](https://img.shields.io/badge/version-1.0.0-blue)
![License](https://img.shields.io/badge/license-ISC-green)

## ✨ Features

### 🎵 Real-Time Audio Analysis
- **Advanced pitch detection** using autocorrelation algorithm
- **Live frequency analysis** with note recognition (C, D, E, F, G, A, B with octaves)
- **Tuning feedback** showing cents deviation from perfect pitch
- **Volume and clarity metrics** for comprehensive voice analysis

### 📊 Visual Feedback
- **Real-time pitch visualization** with scrolling waveform
- **Color-coded feedback** (green = in tune, orange = needs adjustment)
- **Performance metrics dashboard** showing:
  - Pitch accuracy score
  - In-tune percentage
  - Volume stability
  - Average pitch deviation

### 🤖 AI-Powered Coaching
- **Intelligent real-time tips** based on your performance
- **Personalized feedback** for pitch, volume, and technique
- **Session summaries** with strengths, improvements, and next steps
- **Motivational encouragement** tailored to your progress

### 🎓 Structured Learning
- **8 vocal exercises** covering:
  - Warm-up scales (Do-Re-Mi)
  - Sustained note practice
  - Interval training
  - Arpeggios
  - Lip trills
  - Vocal sirens
  - Staccato exercises
  - Octave jumps
- **3 difficulty levels**: Beginner, Intermediate, Advanced
- **Detailed instructions** and benefits for each exercise

### 📱 Modern User Interface
- **Responsive design** works on desktop, tablet, and mobile
- **Beautiful gradients** and smooth animations
- **Intuitive controls** - just click "Start Recording" and sing!
- **Clean, professional layout** optimized for learning

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ installed
- A modern web browser (Chrome, Firefox, Safari, or Edge)
- A working microphone

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd ai-singing-coach
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Run the development server**
   ```bash
   npm run dev
   ```

4. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

5. **Allow microphone access**
   Your browser will ask for microphone permission - click "Allow"

### Building for Production

```bash
npm run build
npm start
```

## 🎯 How to Use

### Basic Practice Session

1. **Navigate to the Practice tab**
2. **Click "Start Recording"** (grant microphone access if prompted)
3. **Start singing!** Watch the real-time pitch visualization
4. **Monitor your metrics** - aim for high pitch accuracy and in-tune percentage
5. **Follow AI coaching tips** that appear as you sing
6. **Click "Stop Recording"** when done to see your session summary

### Using Vocal Exercises

1. **Go to the Exercises tab**
2. **Select your difficulty level** (Beginner, Intermediate, or Advanced)
3. **Click on an exercise** to see detailed instructions
4. **Click "Start This Exercise"** to begin practicing
5. **Follow the instructions** and target notes provided

### Understanding Your Metrics

- **Overall Score (0-100)**: Combined measure of all aspects of your singing
  - 80+: Excellent!
  - 60-80: Good job!
  - <60: Keep practicing!

- **Pitch Accuracy**: How close you are to target pitches
- **In-Tune Percentage**: What % of time you stayed within 15 cents of perfect pitch
- **Volume Stability**: How consistent your volume is (shows breath control)
- **Average Deviation**: Average frequency difference from stable pitch (lower is better)

### Tips for Best Results

1. **Find a quiet environment** for accurate pitch detection
2. **Position microphone 6-12 inches** from your mouth
3. **Warm up first** with the beginner exercises
4. **Practice regularly** - even 10 minutes daily makes a difference
5. **Watch the visual feedback** to adjust your pitch in real-time
6. **Review session summaries** to track your improvement areas

## 🛠️ Technology Stack

- **Frontend**: Next.js 14 with React 19
- **Language**: TypeScript for type safety
- **Styling**: Tailwind CSS for beautiful, responsive design
- **Audio Processing**: Web Audio API for real-time analysis
- **Pitch Detection**: Custom autocorrelation algorithm
- **Icons**: Lucide React for modern icon set
- **UI Components**: Radix UI for accessible components

## 🎓 Vocal Exercise Library

### Beginner Exercises
- **Basic Scales**: Build pitch accuracy with Do-Re-Mi
- **Sustained Notes**: Develop breath control and stability
- **Lip Trills**: Warm up safely and release tension
- **Vocal Sirens**: Expand range with smooth glides

### Intermediate Exercises
- **Interval Training**: Master jumps between notes
- **Arpeggios**: Improve agility with broken chords

### Advanced Exercises
- **Staccato**: Develop quick, precise articulation
- **Octave Jumps**: Build confidence with large intervals

## 📈 Features Roadmap

Future enhancements planned:
- 📝 Progress tracking across sessions with charts
- 🎼 Song library with popular tunes to practice
- 🎯 Goal setting and achievement system
- 📊 Detailed analytics and progress reports
- 🎵 Custom exercise creation
- 👥 Social features to share progress
- 🎧 Audio playback with pitch guide
- 📱 Mobile native apps (iOS/Android)

## 🤝 Contributing

Contributions are welcome! This is an open project designed to help people improve their singing.

## 📄 License

ISC License - Feel free to use and modify for your needs.

## 🙏 Acknowledgments

Built with passion for music education and powered by modern web technologies.

## 💡 Troubleshooting

**Microphone not working?**
- Check browser permissions (click the lock icon in address bar)
- Make sure no other app is using your microphone
- Try refreshing the page

**Pitch detection seems off?**
- Ensure you're in a quiet environment
- Sing louder and clearer
- Check your microphone quality

**App not loading?**
- Make sure you ran `npm install`
- Check that Node.js 18+ is installed
- Try clearing browser cache

---

**Made with ❤️ for singers of all levels**

Start your vocal journey today! 🎵
