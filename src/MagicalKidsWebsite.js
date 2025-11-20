import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { Star, Moon, Sun, Sparkles, Book, Gamepad2, Music, Palette, Heart, Cloud, Wind, Castle, Wand2, Ghost, Rocket, Diamond, Flower } from 'lucide-react';

const MagicalKidsWebsite = () => {
  const [hoveredCard, setHoveredCard] = useState(null);
  const [stars, setStars] = useState([]);
  const [selectedSection, setSelectedSection] = useState(null);
  const [currentStory, setCurrentStory] = useState(null);
  const [score, setScore] = useState(0);

  useEffect(() => {
    // Generate random stars for background
    const newStars = Array.from({ length: 50 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: Math.random() * 3 + 1,
      animationDelay: Math.random() * 0.2
    }));
    setStars(newStars);
  }, []);

  const windowSections = [
    {
      id: 1,
      title: "Moonlight Stories",
      icon: Book,
      color: "from-blue-600 to-purple-600",
      bgColor: "#1e3a8a",
      description: "Magical bedtime tales",
      content: "Read enchanting stories under the starlit sky",
      activities: [
        { name: "The Dragon's Dream", icon: Ghost },
        { name: "Princess of Stars", icon: Diamond },
        { name: "Magic Forest", icon: Flower },
        { name: "Cloud Castle", icon: Castle },
        { name: "Wizard's Journey", icon: Wand2 },
        { name: "Space Adventure", icon: Rocket }
      ]
    },
    {
      id: 2,
      title: "Star Quest Games",
      icon: Gamepad2,
      color: "from-orange-500 to-yellow-500",
      bgColor: "#ea580c",
      description: "Fun adventure games",
      content: "Play exciting games and collect stars!",
      activities: [
        { name: "Star Collector", icon: Star },
        { name: "Magic Puzzle", icon: Diamond },
        { name: "Sky Runner", icon: Rocket },
        { name: "Dream Catcher", icon: Moon },
        { name: "Rainbow Quest", icon: Sun },
        { name: "Castle Defense", icon: Castle }
      ]
    },
    {
      id: 3,
      title: "Dream Music",
      icon: Music,
      color: "from-purple-600 to-pink-600",
      bgColor: "#7c3aed",
      description: "Soothing melodies",
      content: "Listen to magical lullabies and songs",
      activities: [
        { name: "Starlight Lullaby", icon: Star },
        { name: "Moon Dance", icon: Moon },
        { name: "Rainbow Rhythm", icon: Music },
        { name: "Cloud Symphony", icon: Cloud },
        { name: "Magic Melodies", icon: Wand2 },
        { name: "Dream Tunes", icon: Heart }
      ]
    },
    {
      id: 4,
      title: "Art Gallery",
      icon: Palette,
      color: "from-teal-500 to-cyan-500",
      bgColor: "#0891b2",
      description: "Create magical art",
      content: "Paint your own magical windows",
      activities: [
        { name: "Paint Stars", icon: Star },
        { name: "Draw Dreams", icon: Moon },
        { name: "Color Magic", icon: Wand2 },
        { name: "Castle Creator", icon: Castle },
        { name: "Rainbow Art", icon: Sun },
        { name: "Space Painting", icon: Rocket }
      ]
    },
    {
      id: 5,
      title: "Friendship Corner",
      icon: Heart,
      color: "from-pink-500 to-rose-500",
      bgColor: "#be185d",
      description: "Make new friends",
      content: "Share stories with friends around the world",
      activities: [
        { name: "Friend Messages", icon: Heart },
        { name: "Story Sharing", icon: Book },
        { name: "Dream Together", icon: Cloud },
        { name: "Magic Mail", icon: Sparkles },
        { name: "Friendship Games", icon: Gamepad2 },
        { name: "Happy Hearts", icon: Diamond }
      ]
    },
    {
      id: 6,
      title: "Cloud Kingdom",
      icon: Cloud,
      color: "from-indigo-500 to-blue-500",
      bgColor: "#4f46e5",
      description: "Sky adventures",
      content: "Float through dreamy cloud castles",
      activities: [
        { name: "Cloud Jump", icon: Cloud },
        { name: "Sky Castle", icon: Castle },
        { name: "Dream Flight", icon: Rocket },
        { name: "Star Bridge", icon: Star },
        { name: "Rainbow Road", icon: Diamond },
        { name: "Moon Palace", icon: Moon }
      ]
    }
  ];

  const stories = [
    {
      title: "The Starlight Dragon",
      content: "Once upon a time, in a castle made of moonbeams, lived a friendly dragon who painted the night sky with stars..."
    },
    {
      title: "Princess Luna's Dream",
      content: "Princess Luna could walk through windows into different worlds. Each window held a magical adventure..."
    },
    {
      title: "The Magic Window Keeper",
      content: "Every night, the Window Keeper would light up windows across the land, bringing dreams to sleeping children..."
    }
  ];

  const handleActivityClick = (section, activity) => {
    if (section.id === 1) { // Stories section
      const randomStory = stories[Math.floor(Math.random() * stories.length)];
      setCurrentStory(randomStory);
    } else if (section.id === 2) { // Games section
      setScore(score + 10);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-b from-slate-900 via-blue-900 to-purple-900 relative overflow-hidden">
      {/* Animated Stars Background */}
      <div className="absolute inset-0">
        {stars.map(star => (
          <div
            key={star.id}
            className="absolute animate-pulse"
            style={{
              left: `${star.left}%`,
              top: `${star.top}%`,
              width: `${star.size}px`,
              height: `${star.size}px`,
              animationDelay: `${star.animationDelay}s`
            }}
          >
            <div className="w-full h-full bg-yellow-200 rounded-full shadow-lg shadow-yellow-300/50" />
          </div>
        ))}
      </div>

      {/* Floating Clouds */}
      <div className="absolute top-20 left-0 animate-bounce" style={{ animationDuration: '20s' }}>
        <Cloud className="text-blue-200/20 w-32 h-32" />
      </div>
      <div className="absolute top-40 right-0 animate-bounce" style={{ animationDuration: '25s', animationDelay: '5s' }}>
        <Cloud className="text-purple-200/20 w-40 h-40" />
      </div>

      {/* Score Display */}
      {score > 0 && (
        <div className="fixed top-4 right-4 bg-gradient-to-r from-pink-500 to-purple-500 text-white px-6 py-3 rounded-full shadow-xl z-50 flex items-center gap-2">
          <Star className="w-5 h-5" />
          <span className="font-bold text-lg">Score: {score}</span>
        </div>
      )}
      <Link to="/">
       <div className="fixed top-4 left-4 bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-6 py-3 rounded-full shadow-xl z-50 flex items-center gap-2">
          <Wind className="w-5 h-5" />
          <span className="font-bold text-lg">Back to Home</span>
        </div>
      </Link>
      {/* Main Content */}
      <div className="relative z-10 container mx-auto px-4 py-8">
        {/* Header */}
        <header className="text-center mb-12">
          <div className="flex justify-center items-center gap-3 mb-4">
            <Sparkles className="text-yellow-400 w-8 h-8 animate-spin" style={{ animationDuration: '3s' }} />
            <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-yellow-400 via-pink-400 to-purple-400 bg-clip-text text-transparent">
              Window to Wonder
            </h1>
            <Sparkles className="text-yellow-400 w-8 h-8 animate-spin" style={{ animationDuration: '3s', animationDirection: 'reverse' }} />
          </div>
          <p className="text-xl text-blue-200">Step through magical windows to amazing adventures!</p>
          
          {/* Decorative Moon */}
          <div className="flex justify-center mt-6">
            <div className="relative">
              <Moon className="text-yellow-300 w-16 h-16 animate-pulse" />
              <div className="absolute -inset-2 bg-yellow-300/20 rounded-full blur-xl animate-pulse" />
            </div>
          </div>
        </header>

        {/* Window Grid or Selected Section */}
        {!selectedSection ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {windowSections.map((section) => {
              const Icon = section.icon;
              return (
                <div
                  key={section.id}
                  className="relative group cursor-pointer transform transition-all duration-500 hover:scale-105"
                  onMouseEnter={() => setHoveredCard(section.id)}
                  onMouseLeave={() => setHoveredCard(null)}
                  onClick={() => setSelectedSection(section)}
                >
                  {/* Window Frame */}
                  <div 
                    className="relative h-80 rounded-t-3xl overflow-hidden shadow-2xl"
                    style={{ backgroundColor: section.bgColor }}
                  >
                    {/* Window Panes */}
                    <div className="absolute inset-0 grid grid-cols-2 gap-1 p-2">
                      <div className={`bg-gradient-to-br ${section.color} opacity-80 rounded-tl-2xl`} />
                      <div className={`bg-gradient-to-bl ${section.color} opacity-80 rounded-tr-2xl`} />
                      <div className={`bg-gradient-to-tr ${section.color} opacity-80`} />
                      <div className={`bg-gradient-to-tl ${section.color} opacity-80`} />
                    </div>

                    {/* Window Center Icon */}
                    <div className="absolute inset-0 flex items-center justify-center">
                      <div className={`transition-all duration-500 ${hoveredCard === section.id ? 'scale-125 rotate-12' : ''}`}>
                        <Icon className="text-white/90 w-24 h-24 drop-shadow-2xl" />
                      </div>
                    </div>

                    {/* Silhouettes (like in reference image) */}
                    <div className="absolute bottom-8 left-0 right-0 flex justify-center">
                      <div className="flex gap-4">
                        <div className="w-8 h-12 bg-black/30 rounded-t-full" />
                        <div className="w-8 h-16 bg-black/30 rounded-t-full" />
                        <div className="w-8 h-14 bg-black/30 rounded-t-full" />
                      </div>
                    </div>

                    {/* Stars inside window */}
                    {hoveredCard === section.id && (
                      <>
                        <Star className="absolute top-4 left-4 text-yellow-300 w-6 h-6 animate-pulse" />
                        <Star className="absolute top-8 right-8 text-yellow-200 w-4 h-4 animate-pulse" style={{ animationDelay: '0.5s' }} />
                        <Star className="absolute bottom-12 left-12 text-yellow-100 w-5 h-5 animate-pulse" style={{ animationDelay: '1s' }} />
                      </>
                    )}

                    {/* Window Sill */}
                    <div className="absolute bottom-0 left-0 right-0 h-8 bg-gradient-to-t from-gray-800 to-gray-700 border-t-4 border-gray-600" />
                  </div>

                  {/* Window Label */}
                  <div className="bg-gradient-to-b from-gray-800 to-gray-900 p-4 rounded-b-xl shadow-xl">
                    <h3 className="text-xl font-bold text-white mb-1">{section.title}</h3>
                    <p className="text-sm text-gray-300">{section.description}</p>
                  </div>

                  {/* Hover Glow Effect */}
                  {hoveredCard === section.id && (
                    <div className="absolute -inset-2 bg-gradient-to-r from-yellow-400/30 via-transparent to-purple-400/30 rounded-3xl blur-xl" />
                  )}
                </div>
              );
            })}
          </div>
        ) : (
          /* Selected Section View */
          <div className="max-w-4xl mx-auto">
            <button
              onClick={() => {
                setSelectedSection(null);
                setCurrentStory(null);
              }}
              className="mb-6 px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-full font-semibold hover:from-purple-700 hover:to-blue-700 transition-all transform hover:scale-105 flex items-center gap-2"
            >
              <Wind className="w-5 h-5" />
              Back to Windows
            </button>

            <div className={`bg-gradient-to-br ${selectedSection.color} rounded-3xl p-8 shadow-2xl relative overflow-hidden`}>
              <div className="absolute top-0 right-0 opacity-20">
                <selectedSection.icon className="w-64 h-64" />
              </div>
              
              <div className="relative z-10">
                <h2 className="text-4xl font-bold text-white mb-4 flex items-center gap-3">
                  <selectedSection.icon className="w-10 h-10" />
                  {selectedSection.title}
                </h2>
                <p className="text-xl text-white/90 mb-8">{selectedSection.content}</p>
                
                {/* Current Story Display */}
                {currentStory && selectedSection.id === 1 && (
                  <div className="bg-white/20 backdrop-blur-sm rounded-xl p-6 mb-6">
                    <h3 className="text-2xl font-bold text-white mb-3">{currentStory.title}</h3>
                    <p className="text-white/90 text-lg leading-relaxed">{currentStory.content}</p>
                  </div>
                )}

                {/* Activities Grid */}
                <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-8">
                  {selectedSection.activities.map((activity, i) => {
                    const ActivityIcon = activity.icon;
                    return (
                      <div 
                        key={i} 
                        onClick={() => handleActivityClick(selectedSection, activity)}
                        className="bg-white/20 backdrop-blur-sm rounded-xl p-4 hover:bg-white/30 transition-all cursor-pointer transform hover:scale-105"
                      >
                        <div className="flex items-center justify-center h-24">
                          <ActivityIcon className="text-yellow-300 w-12 h-12" />
                        </div>
                        <p className="text-center text-white font-semibold">{activity.name}</p>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Footer */}
        <footer className="text-center mt-16 pb-8">
          <div className="flex justify-center gap-4 mb-4">
            <Sun className="text-yellow-400 w-6 h-6 animate-spin" style={{ animationDuration: '10s' }} />
            <Moon className="text-blue-300 w-6 h-6 animate-pulse" />
            <Star className="text-purple-300 w-6 h-6 animate-pulse" style={{ animationDelay: '0.5s' }} />
          </div>
          <p className="text-blue-200 text-sm">✨ Where every window opens to magic ✨</p>
        </footer>
      </div>
    </div>
  );
};

export default MagicalKidsWebsite;