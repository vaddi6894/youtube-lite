# 🎥 YouTube Lite

A minimalist YouTube video browsing app built with **React.js** and the **YouTube Data API v3**. Search for videos, watch them in an embedded player, and enjoy a clean, modern interface.

## ✨ Features

- **🔍 Search Videos**: Search for any video on YouTube with real-time results
- **📺 Embedded Player**: Watch videos directly in the app with a modal player
- **📱 Responsive Design**: Works perfectly on desktop, tablet, and mobile
- **⚡ Fast Loading**: Optimized with skeleton loading states and smooth animations
- **🎨 Modern UI**: Clean, intuitive interface with hover effects and transitions
- **🔄 Error Handling**: Graceful error handling with retry functionality
- **📊 Video Details**: View count, publish date, channel information, and descriptions

## 🚀 Live Demo

[Deploy your own version to Vercel](#deployment)

## 🛠️ Tech Stack

- **React.js** - Frontend framework
- **YouTube Data API v3** - Video search and data
- **Axios** - HTTP client for API requests
- **CSS3** - Modern styling with Flexbox and Grid
- **Vercel** - Deployment platform

## 📦 Installation

1. **Clone the repository**

   ```bash
   git clone <your-repo-url>
   cd youtube-lite
   ```

2. **Install dependencies**

   ```bash
   npm install
   ```

3. **Set up your YouTube API key**

   You'll need a YouTube Data API v3 key to use this app:

   - Go to [Google Cloud Console](https://console.cloud.google.com/)
   - Create a new project or select an existing one
   - Enable the **YouTube Data API v3**
   - Create credentials (API Key)
   - Copy your API key

4. **Create environment file**

   Create a `.env` file in the root directory:

   ```env
   REACT_APP_YOUTUBE_API_KEY=your_youtube_api_key_here
   ```

   ⚠️ **Important**: Make sure `.env` is listed in `.gitignore` to keep your API key private!

5. **Start the development server**

   ```bash
   npm start
   ```

   The app will open at `http://localhost:3000`

## 🔧 API Key Setup

### Getting Your YouTube API Key

1. **Visit Google Cloud Console**

   - Go to [https://console.cloud.google.com/](https://console.cloud.google.com/)
   - Sign in with your Google account

2. **Create a Project**

   - Click on the project dropdown at the top
   - Click "New Project"
   - Give it a name (e.g., "YouTube Lite")
   - Click "Create"

3. **Enable YouTube Data API**

   - Go to "APIs & Services" > "Library"
   - Search for "YouTube Data API v3"
   - Click on it and press "Enable"

4. **Create API Key**

   - Go to "APIs & Services" > "Credentials"
   - Click "Create Credentials" > "API Key"
   - Copy the generated key

5. **Secure Your API Key** (Recommended)
   - Click on the API key you just created
   - Under "Application restrictions", select "HTTP referrers"
   - Add your domain (e.g., `localhost:3000` for development)
   - Under "API restrictions", select "Restrict key"
   - Choose "YouTube Data API v3"
   - Click "Save"

### Environment Variables

Create a `.env` file in your project root:

```env
REACT_APP_YOUTUBE_API_KEY=your_actual_api_key_here
```

**Security Notes:**

- Never commit your `.env` file to version control
- The `.env` file is already in `.gitignore`
- For production, set environment variables in your hosting platform

## 🚀 Deployment

### Deploy to Vercel (Recommended)

1. **Push to GitHub**

   ```bash
   git add .
   git commit -m "Initial commit"
   git push origin main
   ```

2. **Deploy with Vercel**

   - Visit [https://vercel.com](https://vercel.com)
   - Sign in with your GitHub account
   - Click "New Project"
   - Import your GitHub repository
   - Vercel will auto-detect the React app

3. **Add Environment Variables**

   - In your Vercel project dashboard
   - Go to "Settings" > "Environment Variables"
   - Add:
     - **Name**: `REACT_APP_YOUTUBE_API_KEY`
     - **Value**: Your YouTube API key
   - Click "Save"

4. **Deploy**
   - Click "Deploy"
   - Your app will be live at `https://your-app-name.vercel.app`

### Alternative Deployment Options

- **Netlify**: Similar to Vercel, supports environment variables
- **GitHub Pages**: Requires additional setup for environment variables
- **Firebase Hosting**: Google's hosting platform

## 📁 Project Structure

```
youtube-lite/
├── public/
│   └── index.html
├── src/
│   ├── components/
│   │   ├── SearchBar.js         # Search input with debouncing
│   │   ├── VideoList.js         # Video grid display
│   │   ├── VideoCard.js         # Individual video card
│   │   ├── VideoPlayer.js       # Modal video player
│   │   ├── Loader.js            # Loading spinner
│   │   └── ErrorMessage.js      # Error display
│   ├── utils/
│   │   └── youtube.js           # YouTube API functions
│   ├── App.js                   # Main app component
│   ├── index.js                 # React entry point
│   └── App.css                  # Global styles
├── .env                         # API key (create manually)
├── .gitignore                   # Git ignore rules
├── package.json                 # Dependencies
└── README.md                    # This file
```

## 🎯 Key Features Explained

### Search Functionality

- **Debounced Input**: Prevents excessive API calls while typing
- **Real-time Results**: Updates as you type (with 500ms delay)
- **Error Handling**: Graceful fallback for failed searches

### Video Player

- **Modal Design**: Overlay player that doesn't navigate away
- **Responsive**: Adapts to different screen sizes
- **Embedded**: Uses YouTube's iframe API for secure playback

### Loading States

- **Skeleton Loading**: Shows placeholder content while loading
- **Full-screen Loader**: For initial app load
- **Smooth Transitions**: CSS animations for better UX

## 🔧 Customization

### Styling

- Modify `src/App.css` for global styles
- Each component has its own CSS file for modular styling
- Uses CSS Grid and Flexbox for responsive layouts

### API Configuration

- Edit `src/utils/youtube.js` to modify API calls
- Change `maxResults` parameter for different result counts
- Add additional API endpoints as needed

### Features to Add

- **Infinite Scroll**: Load more videos automatically
- **Favorites**: Save videos to localStorage
- **Dark Mode**: Toggle between light/dark themes
- **Related Videos**: Show similar content
- **Playlists**: Create and manage video playlists

## 🐛 Troubleshooting

### Common Issues

1. **API Key Not Working**

   - Verify your API key is correct
   - Check that YouTube Data API v3 is enabled
   - Ensure environment variable is set correctly

2. **CORS Errors**

   - This shouldn't happen with the YouTube API
   - Check your API key restrictions

3. **Videos Not Loading**

   - Check your internet connection
   - Verify API quota hasn't been exceeded
   - Try refreshing the page

4. **Build Errors**
   - Ensure all dependencies are installed: `npm install`
   - Check for syntax errors in console
   - Verify all import paths are correct

### API Quota Limits

YouTube Data API v3 has daily quotas:

- **Free tier**: 10,000 units per day
- **Search requests**: 100 units each
- **Video details**: 1 unit each

Monitor your usage in the Google Cloud Console.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📞 Support

If you encounter any issues:

1. Check the troubleshooting section above
2. Search existing GitHub issues
3. Create a new issue with detailed information

---

**Happy coding! 🎉**

Built with ❤️ using React.js and the YouTube Data API
