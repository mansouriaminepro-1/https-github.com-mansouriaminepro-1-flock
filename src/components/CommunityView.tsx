import React, { useState } from "react";
import {
  ArrowDown,
  ArrowUp,
  Bookmark,
  ChevronDown,
  ChevronUp,
  Copy,
  Eye,
  Flame,
  MessageSquare,
  Share2,
  Sparkles,
  Star,
  TrendingUp,
  Pin,
  Trophy,
  HelpCircle,
  FileText,
  Megaphone,
  Settings,
  Link as LinkIcon,
  Crown,
} from "lucide-react";
import {
  CommunityPost,
  communityPosts,
  popularResources,
  recentActivity,
  topContributors,
} from "../data";
import featuredThumb from "../assets/images/nextjs_architecture_thumb_1780926584451.png";
import communityCover from "../assets/images/community_cover_1780921151047.png";

// Add static filters array with icons
const filters = [
  { name: "All", icon: null },
  { name: "General", icon: MessageSquare },
  { name: "Wins", icon: Trophy },
  { name: "Questions", icon: HelpCircle },
  { name: "Resources", icon: FileText },
  { name: "Announcements", icon: Megaphone },
];

export function CommunityView() {
  const [activeFilter, setActiveFilter] = useState("All");

  const getCategoryColor = (category: string) => {
    // Return a little colored dot or text color
    switch (category) {
      case "Announcement":
        return "text-purple-600 bg-purple-600";
      case "Question":
        return "text-blue-600 bg-blue-600";
      case "Win":
        return "text-amber-500 bg-amber-500";
      case "Resource":
        return "text-emerald-600 bg-emerald-600";
      default:
        return "text-gray-600 bg-gray-600";
    }
  };

  return (
    <div className="max-w-[1100px] mx-auto px-4 lg:px-6 py-6 lg:py-8 flex flex-col md:flex-row gap-6">
      {/* Left Column - Main Feed */}
      <div className="flex-1 min-w-0 flex flex-col gap-5">
        {/* Composer (Write something) */}
        <div className="bg-white border border-flock-border rounded-[8px] p-4 flex items-center gap-3 cursor-text hover:border-black transition-colors">
          <div className="w-8 h-8 rounded-full overflow-hidden shrink-0 border border-flock-border">
            <img
              src="https://i.pravatar.cc/150?u=a042581f4e29026024d"
              alt="You"
              className="w-full h-full object-cover"
            />
          </div>
          <span className="text-flock-muted font-medium text-[15px] flex-1">
            Write something
          </span>
        </div>

        {/* Filters */}
        <div className="flex items-center gap-6 mt-1 border-b border-flock-border/20">
          {filters.map((filter) => {
            const Icon = filter.icon;
            const isActive = activeFilter === filter.name;
            return (
              <button
                key={filter.name}
                onClick={() => setActiveFilter(filter.name)}
                className={`flex items-center gap-2 pb-3 mb-[-1px] text-[13px] font-medium transition-colors border-b-2 ${
                  isActive
                    ? "border-flock-text text-flock-text pt-0.5"
                    : "border-transparent text-flock-muted hover:text-flock-text"
                }`}
              >
                {Icon && (
                  <Icon
                    size={14}
                    className={
                      isActive ? "text-flock-text" : "text-flock-muted"
                    }
                  />
                )}
                {filter.name}
              </button>
            );
          })}
        </div>

        {/* Feed */}
        <div className="flex flex-col gap-4">
          {communityPosts.map((post) => (
            <article
              key={post.id}
              className="bg-white border border-flock-border rounded-[8px] p-5 flex flex-col gap-3 hover:border-black transition-colors"
            >
              {/* Post Header */}
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3">
                  <div className="relative">
                    <img
                      src={post.authorAvatar}
                      className="w-10 h-10 rounded-full border border-flock-border shrink-0"
                      alt={post.authorName}
                    />
                    <div className="absolute -bottom-1 -right-1 w-[18px] h-[18px] bg-blue-600 text-white text-[10px] font-bold rounded-full border-2 border-white flex items-center justify-center">
                      {Math.floor(Math.random() * 5) + 5}
                    </div>
                  </div>
                  <div>
                    <div className="flex items-center gap-1.5 leading-tight">
                      <span className="font-semibold text-[14px] text-flock-text">
                        {post.authorName}
                      </span>
                      {post.isFeatured && (
                        <Crown
                          size={14}
                          className="text-amber-500 fill-amber-500"
                        />
                      )}
                    </div>
                    <div className="flex items-center gap-1.5 text-[12px] text-flock-muted font-medium mt-0.5">
                      <span>{post.timestamp}</span>
                      <span>•</span>
                      <span className="flex items-center gap-1 bg-white">
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${getCategoryColor(post.category)}`}
                        ></span>
                        <span className="font-semibold text-flock-text">
                          {post.category}
                        </span>
                      </span>
                    </div>
                  </div>
                </div>
                {post.isFeatured && (
                  <div className="flex items-center gap-1.5 text-[12px] font-bold text-flock-text shrink-0 opacity-70">
                    <Pin size={13} className="rotate-45" /> Pinned
                  </div>
                )}
              </div>

              {/* Post Content */}
              <div className="mt-2">
                <h2 className="text-[17px] font-semibold text-flock-text leading-snug mb-2 flex items-start gap-2">
                  <span
                    className={`inline-block w-2.5 h-2.5 rounded-full mt-2 shrink-0 ${getCategoryColor(post.category)}`}
                  ></span>
                  {post.title}
                </h2>
                <p className="text-[14px] text-flock-text/90 leading-relaxed max-w-prose">
                  {post.preview}
                </p>
                {/* Simulated Thumbnail for some posts */}
                {post.isFeatured && (
                  <div className="mt-4 w-full max-w-[400px] aspect-video rounded-[6px] overflow-hidden border border-flock-border">
                    <img
                      src={featuredThumb}
                      alt="thumbnail"
                      className="w-full h-full object-cover"
                    />
                  </div>
                )}
              </div>

              {/* Post Footer */}
              <div className="flex items-center justify-between border-t border-flock-border/20 pt-3 mt-3">
                <div className="flex items-center gap-5">
                  <button className="flex items-center gap-2 text-[14px] font-medium text-flock-muted hover:text-flock-text transition-colors">
                    <ChevronUp size={20} strokeWidth={2.5} />
                    {post.upvotes}
                  </button>
                  <button className="flex items-center gap-2 text-[14px] font-medium text-flock-muted hover:text-flock-text transition-colors">
                    <MessageSquare size={18} />
                    {post.comments}
                  </button>
                  <button className="flex items-center gap-2 text-[14px] font-medium text-flock-muted hover:text-flock-text transition-colors">
                    <Bookmark size={18} />
                  </button>
                  <button className="flex items-center gap-2 text-[14px] font-medium text-flock-muted hover:text-flock-text transition-colors">
                    <Share2 size={18} />
                  </button>
                </div>

                <div className="flex items-center gap-2 pr-1">
                  <div className="flex -space-x-1.5">
                    <img
                      src={topContributors[0].avatar}
                      className="w-6 h-6 rounded-full border-2 border-white"
                    />
                    <img
                      src={topContributors[1].avatar}
                      className="w-6 h-6 rounded-full border-2 border-white"
                    />
                    <img
                      src={topContributors[2].avatar}
                      className="w-6 h-6 rounded-full border-2 border-white"
                    />
                  </div>
                  <span className="text-[11px] font-semibold text-blue-600 hidden sm:inline-block ml-1 hover:underline cursor-pointer">
                    New comment 3h ago
                  </span>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Right Column - Sidebar */}
      <div className="w-full md:w-[320px] shrink-0 flex flex-col gap-5">
        {/* Community info card */}
        <div className="bg-white border border-flock-border rounded-[8px] overflow-hidden">
          <div className="h-[140px] w-full border-b border-flock-border bg-black">
            <img
              src="https://i.ibb.co/Y4F8ScY1/Clean-Shot-2026-06-05-at-15-00-28-2x.png"
              alt="Cover"
              className="w-full h-full object-cover"
            />
          </div>

          <div className="p-5 flex flex-col gap-4">
            <div>
              <h1 className="text-[20px] font-semibold text-flock-text tracking-tight mb-0.5">
                Flock Academy™
              </h1>
              <p className="text-[13px] font-semibold text-flock-muted">
                flock.com/academy
              </p>
            </div>

            <p className="text-[14px] text-flock-text leading-relaxed font-normal">
              Start a business & make money online in 6 weeks! <br />
              <br />
              Step by step to $10k/mo with an online agency, coaching or
              consulting biz.
            </p>

            <p className="text-[14px] text-flock-text font-semibold">
              Currently FREE to join!
            </p>

            <div className="flex flex-col gap-2">
              <a
                href="#"
                className="flex items-center gap-3 text-[13px] font-semibold text-flock-muted hover:text-flock-text hover:underline"
              >
                <LinkIcon size={14} className="text-gray-400" /> 👑 GET VIP (95%
                OFF)
              </a>
              <a
                href="#"
                className="flex items-center gap-3 text-[13px] font-semibold text-flock-muted hover:text-flock-text hover:underline"
              >
                <LinkIcon size={14} className="text-gray-400" /> 💰 Scale To
                $1M/Year
              </a>
              <a
                href="#"
                className="flex items-center gap-3 text-[13px] font-semibold text-flock-muted hover:text-flock-text hover:underline"
              >
                <LinkIcon size={14} className="text-gray-400" /> 🤝 Work 1-1
                With Us
              </a>
            </div>

            <div className="flex items-center justify-between border-t border-b border-flock-border/50 py-4 mt-2">
              <div className="flex flex-col items-center flex-1">
                <span className="text-[17px] font-bold text-flock-text">
                  65.8k
                </span>
                <span className="text-[11px] font-medium text-flock-muted">
                  Members
                </span>
              </div>
              <div className="w-px h-8 bg-flock-border/30"></div>
              <div className="flex flex-col items-center flex-1">
                <span className="text-[17px] font-bold text-flock-text">
                  531
                </span>
                <span className="text-[11px] font-medium text-flock-muted">
                  Online
                </span>
              </div>
              <div className="w-px h-8 bg-flock-border/30"></div>
              <div className="flex flex-col items-center flex-1">
                <span className="text-[17px] font-bold text-flock-text">
                  25
                </span>
                <span className="text-[11px] font-medium text-flock-muted">
                  Admins
                </span>
              </div>
            </div>

            <div className="flex items-center justify-center -space-x-1.5 py-1">
              {topContributors.map((user, i) => (
                <img
                  key={i}
                  src={user.avatar}
                  className="w-8 h-8 rounded-full border-2 border-white pointer-events-none"
                />
              ))}
              <img
                src={communityPosts[0].authorAvatar}
                className="w-8 h-8 rounded-full border-2 border-white pointer-events-none"
              />
              <img
                src={communityPosts[1].authorAvatar}
                className="w-8 h-8 rounded-full border-2 border-white pointer-events-none"
              />
            </div>

            <button className="w-full bg-[#111111] border border-[#111111] text-white font-medium text-[13px] py-2.5 rounded-[8px] hover:bg-black transition-colors">
              Settings
            </button>
          </div>
        </div>

        {/* Leaderboard Card */}
        <div className="bg-white border border-flock-border rounded-[8px] overflow-hidden">
          <div className="p-5">
            <h3 className="text-[15px] font-semibold text-flock-text mb-5">
              Leaderboard (30-day)
            </h3>

            <div className="flex flex-col gap-4">
              {topContributors.map((user, idx) => (
                <div
                  key={user.id}
                  className="flex items-center justify-between group cursor-pointer"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-5 font-bold text-flock-muted text-[13px] text-center">
                      {idx === 0 ? (
                        <div className="w-5 h-5 bg-amber-400 rounded-full flex items-center justify-center text-white text-[11px]">
                          1
                        </div>
                      ) : idx === 1 ? (
                        <div className="w-5 h-5 bg-gray-400 rounded-full flex items-center justify-center text-white text-[11px]">
                          2
                        </div>
                      ) : idx === 2 ? (
                        <div className="w-5 h-5 bg-amber-600 rounded-full flex items-center justify-center text-white text-[11px]">
                          3
                        </div>
                      ) : (
                        idx + 1
                      )}
                    </div>
                    <img
                      src={user.avatar}
                      className="w-8 h-8 rounded-full border border-flock-border"
                      alt={user.name}
                    />
                    <span className="text-[13px] font-semibold text-flock-text group-hover:underline">
                      {user.name}
                    </span>
                  </div>
                  <span className="text-[12px] font-bold text-blue-600 flex items-center gap-1">
                    {idx < 3 && (
                      <Flame
                        size={14}
                        className="text-amber-500 fill-amber-500 mb-0.5"
                      />
                    )}
                    +{user.score}
                  </span>
                </div>
              ))}

              {/* Dummy entries to show ranking */}
              <div className="flex items-center justify-between group cursor-pointer">
                <div className="flex items-center gap-3">
                  <div className="w-5 font-bold text-flock-muted text-[13px] text-center">
                    4
                  </div>
                  <img
                    src={communityPosts[0].authorAvatar}
                    className="w-8 h-8 rounded-full border border-flock-border"
                  />
                  <span className="text-[13px] font-semibold text-flock-text group-hover:underline">
                    Brandon Paps.
                  </span>
                </div>
                <span className="text-[12px] font-bold text-blue-600">
                  +858
                </span>
              </div>
              <div className="flex items-center justify-between group cursor-pointer">
                <div className="flex items-center gap-3">
                  <div className="w-5 font-bold text-flock-muted text-[13px] text-center">
                    5
                  </div>
                  <img
                    src={communityPosts[1].authorAvatar}
                    className="w-8 h-8 rounded-full border border-flock-border"
                  />
                  <span className="text-[13px] font-semibold text-flock-text group-hover:underline">
                    Harshit Kumar
                  </span>
                </div>
                <span className="text-[12px] font-bold text-blue-600">
                  +583
                </span>
              </div>
            </div>
          </div>

          <div className="border-t border-flock-border bg-white p-4">
            <button className="w-full text-center text-[12px] font-semibold text-blue-600 hover:underline">
              See all leaderboards
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
