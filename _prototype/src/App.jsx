import { useMemo, useState } from "react";
import { Play, Search, X, Clock, TrendingUp, Film } from "lucide-react";
import { Badge, Button, Card, Cover, Input, Modal } from "./components/ui.jsx";

// Sample video library data
const VIDEOS = [
  {
    id: 1,
    title: "Mountain Adventure",
    description: "Journey through breathtaking mountain landscapes and discover hidden valleys.",
    duration: "12:34",
    category: "Documentary",
    views: "2.4M",
    thumbnail: "mountain-adventure"
  },
  {
    id: 2,
    title: "Ocean Depths",
    description: "Explore the mysterious world beneath the waves with stunning underwater footage.",
    duration: "18:45",
    category: "Nature",
    views: "1.8M",
    thumbnail: "ocean-depths"
  },
  {
    id: 3,
    title: "City Lights",
    description: "A visual journey through the world's most vibrant metropolitan areas.",
    duration: "15:20",
    category: "Travel",
    views: "3.1M",
    thumbnail: "city-lights"
  },
  {
    id: 4,
    title: "Wildlife Safari",
    description: "Get up close with amazing animals in their natural habitats.",
    duration: "22:10",
    category: "Nature",
    views: "4.2M",
    thumbnail: "wildlife-safari"
  },
  {
    id: 5,
    title: "Space Exploration",
    description: "Discover the wonders of our universe from the cosmos to distant galaxies.",
    duration: "28:00",
    category: "Science",
    views: "5.7M",
    thumbnail: "space-exploration"
  },
  {
    id: 6,
    title: "Cooking Masters",
    description: "Learn culinary techniques from world-renowned chefs.",
    duration: "14:55",
    category: "Lifestyle",
    views: "2.9M",
    thumbnail: "cooking-masters"
  },
  {
    id: 7,
    title: "Tech Innovations",
    description: "The latest breakthroughs shaping our digital future.",
    duration: "16:30",
    category: "Technology",
    views: "1.5M",
    thumbnail: "tech-innovations"
  },
  {
    id: 8,
    title: "Music Sessions",
    description: "Intimate performances from top artists around the globe.",
    duration: "20:15",
    category: "Music",
    views: "6.3M",
    thumbnail: "music-sessions"
  },
];

const CATEGORIES = ["All", "Documentary", "Nature", "Travel", "Science", "Lifestyle", "Technology", "Music"];

export default function App() {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [selectedVideo, setSelectedVideo] = useState(null);
  const [isPlaying, setIsPlaying] = useState(false);

  const filteredVideos = useMemo(() => {
    return VIDEOS.filter((video) => {
      const matchesSearch = video.title.toLowerCase().includes(query.trim().toLowerCase()) ||
        video.description.toLowerCase().includes(query.trim().toLowerCase());
      const matchesCategory = selectedCategory === "All" || video.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [query, selectedCategory]);

  const handleVideoClick = (video) => {
    setSelectedVideo(video);
    setIsPlaying(false);
  };

  const handlePlay = () => {
    setIsPlaying(true);
  };

  const handleClose = () => {
    setSelectedVideo(null);
    setIsPlaying(false);
  };

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-line/60 bg-bg/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6">
          <div className="flex items-center gap-2 text-xl font-bold">
            <Film size={24} className="text-accent" />
            <span>StreamHub</span>
          </div>
          <Input
            icon={Search}
            placeholder="Search videos..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="ml-auto w-full max-w-md"
          />
        </div>
      </header>

      <main className="mx-auto max-w-7xl space-y-8 px-4 py-8 sm:px-6">
        {/* Hero Section */}
        <section className="rounded-2xl bg-gradient-to-r from-accent/20 via-surface to-bg p-6 sm:p-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-2">
              <Badge tone="accent">Featured</Badge>
              <h1 className="text-3xl font-extrabold sm:text-4xl">
                Discover Amazing Content
              </h1>
              <p className="max-w-lg text-muted">
                Browse our curated collection of videos across multiple categories.
                Click any video to start watching.
              </p>
            </div>
            <div className="flex items-center gap-2 rounded-xl bg-raised/50 px-4 py-3">
              <TrendingUp size={20} className="text-accent" />
              <div>
                <div className="text-sm font-semibold">{VIDEOS.length} Videos</div>
                <div className="text-xs text-muted">Available now</div>
              </div>
            </div>
          </div>
        </section>

        {/* Category Filter */}
        <section>
          <div className="flex flex-wrap gap-2">
            {CATEGORIES.map((category) => (
              <Button
                key={category}
                variant={selectedCategory === category ? "primary" : "secondary"}
                size="sm"
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Button>
            ))}
          </div>
        </section>

        {/* Video Grid */}
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold">
              {selectedCategory === "All" ? "All Videos" : selectedCategory}
            </h2>
            <span className="text-sm text-muted">
              {filteredVideos.length} {filteredVideos.length === 1 ? "video" : "videos"}
            </span>
          </div>

          {filteredVideos.length === 0 ? (
            <div className="flex flex-col items-center gap-3 rounded-2xl border border-dashed border-line px-6 py-12 text-center">
              <Film size={32} className="text-muted" />
              <div className="font-semibold">No videos found</div>
              <div className="max-w-sm text-sm text-muted">
                Try adjusting your search or filter to find what you're looking for.
              </div>
            </div>
          ) : (
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
              {filteredVideos.map((video) => (
                <Card
                  key={video.id}
                  interactive
                  onClick={() => handleVideoClick(video)}
                  className="group cursor-pointer overflow-hidden"
                >
                  <div className="relative aspect-video">
                    <Cover seed={video.thumbnail} className="h-full w-full" />
                    <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 transition-opacity group-hover:opacity-100">
                      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-accent/90 shadow-lg transition-transform group-hover:scale-110">
                        <Play size={24} fill="currentColor" className="ml-1 text-white" />
                      </div>
                    </div>
                    <div className="absolute bottom-2 right-2 rounded bg-black/80 px-2 py-1 text-xs font-semibold">
                      {video.duration}
                    </div>
                  </div>
                  <div className="space-y-2 p-4">
                    <div className="flex items-start justify-between">
                      <h3 className="line-clamp-1 font-semibold">{video.title}</h3>
                    </div>
                    <p className="line-clamp-2 text-sm text-muted">{video.description}</p>
                    <div className="flex items-center justify-between pt-1">
                      <Badge tone="neutral">{video.category}</Badge>
                      <div className="flex items-center gap-1 text-xs text-muted">
                        <Clock size={12} />
                        {video.views} views
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </section>
      </main>

      {/* Video Player Modal */}
      <Modal
        open={!!selectedVideo}
        onClose={handleClose}
        title={selectedVideo?.title}
        className="max-w-4xl"
      >
        {selectedVideo && (
          <div className="space-y-4">
            {/* Video Player */}
            <div className="relative aspect-[16/9] overflow-hidden rounded-xl bg-black">
              {isPlaying ? (
                <div className="flex h-full w-full flex-col items-center justify-center bg-gradient-to-br from-accent/30 to-surface">
                  <div className="mb-4 flex items-center gap-3">
                    <div className="h-3 w-3 animate-pulse rounded-full bg-accent" />
                    <div className="h-3 w-3 animate-pulse rounded-full bg-accent [animation-delay:0.2s]" />
                    <div className="h-3 w-3 animate-pulse rounded-full bg-accent [animation-delay:0.4s]" />
                  </div>
                  <p className="text-muted">Playing: {selectedVideo.title}</p>
                  <Button
                    variant="secondary"
                    size="sm"
                    className="mt-4"
                    onClick={() => setIsPlaying(false)}
                  >
                    <X size={16} /> Pause
                  </Button>
                </div>
              ) : (
                <div
                  className="flex h-full cursor-pointer flex-col items-center justify-center"
                  onClick={handlePlay}
                >
                  <div className="mb-4 flex h-20 w-20 items-center justify-center rounded-full bg-accent/90 shadow-lg transition-transform hover:scale-105">
                    <Play size={36} fill="currentColor" className="ml-2 text-white" />
                  </div>
                  <p className="text-lg font-semibold">{selectedVideo.title}</p>
                  <p className="mt-1 text-sm text-muted">Click to play</p>
                </div>
              )}
            </div>

            {/* Video Info */}
            <div className="space-y-3 px-2">
              <div className="flex items-start justify-between">
                <div>
                  <h2 className="text-2xl font-bold">{selectedVideo.title}</h2>
                  <div className="mt-2 flex flex-wrap items-center gap-3 text-sm text-muted">
                    <span className="flex items-center gap-1">
                      <Clock size={14} />
                      {selectedVideo.duration}
                    </span>
                    <span>{selectedVideo.views} views</span>
                    <Badge tone="accent">{selectedVideo.category}</Badge>
                  </div>
                </div>
              </div>
              <p className="text-muted">{selectedVideo.description}</p>
              <div className="flex gap-3 pt-2">
                <Button onClick={handlePlay}>
                  <Play size={18} fill="currentColor" />
                  {isPlaying ? "Resume" : "Play"}
                </Button>
                <Button variant="secondary" onClick={handleClose}>
                  Close
                </Button>
              </div>
            </div>
          </div>
        )}
      </Modal>
    </div>
  );
}
