# BREATHE.SYS - Neural Protocol Interface

A responsive, cyberpunk-themed breathing exercises web application with multiple breathing techniques, smooth animations, and synthesized audio support.

## 🚀 Live Demo

**Try the app now:** [BREATHE.SYS Live Demo](https://breathing-exercises-jade.vercel.app/)

## Features

- 🌬️ **Multiple Breathing Techniques**
  - 4-7-8 Breathing (Relaxation)
  - Box Breathing (Balance)
  - Coherent Breathing (Flow)
  - 7-11 Breathing (Calm)

- 🎨 **Cyberpunk Aesthetic**
  - Dark/Light mode toggle
  - Neon cyan and pink color scheme
  - Scanline effects for authenticity
  - Responsive design for all screen sizes

- 🎵 **Audio Support**
  - Synthesized background sounds
  - Multiple frequency options (Nature, Fire, Waves, Rainfall)
  - Volume control with mute toggle

- ✨ **Smooth Animations**
  - 60fps breathing circle animation
  - Mathematical easing functions for natural motion
  - Phase-specific glow effects

- 📊 **Session Tracking**
  - Real-time session timer
  - Cycle counter
  - Progress bar

- ⌨️ **Keyboard Shortcuts**
  - Space: Start/Pause
  - Escape: Reset

## Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- No installation required - runs entirely in the browser

### Installation

1. Clone the repository:
```bash
git clone https://github.com/yourusername/breathing-exercises.git
cd breathing-exercises
```

2. Open `index.html` in your web browser or use a local server:
```bash
# Using Python 3
python -m http.server 8000

# Using Node.js (http-server)
npm install -g http-server
http-server
```

Then navigate to `http://localhost:8000`

## Project Structure

```
breathing-exercises/
├── index.html       # HTML structure
├── styles.css       # All styling (dark/light modes, animations)
├── script.js        # Application logic and breathing mechanics
├── README.md        # This file
└── styles.css.bak   # Backup stylesheet
```

## How to Use

1. **Select a Protocol**: Choose from the 4 available breathing techniques
2. **Choose Audio** (optional): Select ambient sound or leave offline
3. **Click START**: Begin your breathing session
4. **Follow the Circle**: Breathe in sync with the animated circle
5. **Pause/Reset**: Use buttons to pause or reset your session
6. **Toggle Theme**: Switch between Dark and Light modes in the header

## Technologies Used

- **HTML5**: Semantic structure
- **CSS3**: Custom properties, gradients, animations, media queries
- **Vanilla JavaScript**: No dependencies
- **Web Audio API**: Synthesized sound generation
- **Tailwind CSS**: Utility classes
- **requestAnimationFrame**: Smooth 60fps animations

## Browser Compatibility

- Chrome/Edge (88+)
- Firefox (85+)
- Safari (14+)
- Mobile browsers (iOS Safari, Chrome Android)

## Breathing Techniques Explained

### PROTOCOL-478 (4-7-8 Breathing)
- Inhale for 4 seconds
- Hold for 7 seconds
- Exhale for 8 seconds
- Great for relaxation and stress relief

### PROTOCOL-BOX (Box Breathing)
- Inhale for 4 seconds
- Hold for 4 seconds
- Exhale for 4 seconds
- Hold for 4 seconds
- Promotes balance and focus

### PROTOCOL-COHERENT (Coherent Breathing)
- Inhale for 6 seconds
- Exhale for 6 seconds
- Optimal heart rate variability at 6 breaths per minute

### PROTOCOL-711 (7-11 Breathing)
- Inhale for 7 seconds
- Exhale for 11 seconds
- Activates parasympathetic nervous system for deep calm

## Performance

- Lightweight: ~100KB total (HTML, CSS, JS)
- No external dependencies required
- Optimized animations using requestAnimationFrame
- Responsive design works on devices from 360px to 4K+

## Features in Detail

### Dark/Light Mode
Toggle between cyberpunk dark mode (default) and light mode while maintaining full functionality and readability.

### Responsive Design
Works seamlessly on:
- Mobile phones (360px+)
- Tablets
- Desktops
- Ultra-wide displays

### Session Tracking
- Real-time elapsed time display
- Cycle counter showing completed breathing cycles
- Progress bar with percentage

### Smooth Animations
- Easing functions: ease-in-out-cubic, ease-out-quad, ease-in-quad
- Phase-specific colors: Indigo (Inhale), Purple (Hold), Blue (Exhale)

## Customization

### Change Colors
Edit CSS custom properties in `styles.css`:
```css
:root {
    --neon-cyan: #00d9ff;
    --neon-pink: #ff006e;
    --neon-purple: #b333ff;
}
```

### Modify Breathing Techniques
Edit `techniques` object in `script.js` to add or change breathing patterns:
```javascript
'custom': {
    name: 'Custom Breathing',
    phases: [
        { phase: 'Inhale', duration: 5 },
        { phase: 'Hold', duration: 5 },
        { phase: 'Exhale', duration: 5 }
    ]
}
```

## Contributing

Contributions are welcome! Feel free to:
- Report bugs
- Suggest new features
- Submit pull requests

## License

This project is open source and available under the MIT License.

## Tips for Best Results

- Use in a quiet space for minimal distractions
- Dim ambient lighting or use dark mode
- Wear headphones for better audio experience
- Practice consistently for optimal benefits
- Consult healthcare professionals for therapeutic use

## Support

For issues or questions, please open a GitHub issue or contact the maintainer.

---

**Developed with ❤️ and cyberpunk vibes**
