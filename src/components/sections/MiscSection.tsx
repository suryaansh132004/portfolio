"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { INITIAL_GAMES, Game } from "@/data/games";
import { Star, Search, Flame, Trophy, Clock, MessageSquare } from "lucide-react";

interface SteamInfo {
  steamRating?: string | null;
  metacritic?: number | null;
  posterUrl?: string;
  description?: string;
  isLive?: boolean;
}

export const MiscSection: React.FC = () => {
  const [games, setGames] = useState<Game[]>(INITIAL_GAMES);
  const [userRatings, setUserRatings] = useState<Record<string, number>>({});
  const [hoveredStar, setHoveredStar] = useState<{ gameId: string; star: number } | null>(null);
  const [activeGame, setActiveGame] = useState<Game>(INITIAL_GAMES[0]);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  // Real-time live Steam API data state
  const [liveSteamData, setLiveSteamData] = useState<Record<string, SteamInfo>>({});

  // Restore visitor ratings & persistent Steam game cache on mount
  useEffect(() => {
    try {
      const savedRatings = localStorage.getItem("suryaansh_game_ratings");
      if (savedRatings) {
        setUserRatings(JSON.parse(savedRatings));
      }
      const savedCache = localStorage.getItem("suryaansh_game_info_cache");
      if (savedCache) {
        setLiveSteamData(JSON.parse(savedCache));
      }
    } catch {
      // fallback
    }
  }, []);

  const updateSteamCache = (gameId: string, info: SteamInfo) => {
    setLiveSteamData((prev) => {
      const updated = { ...prev, [gameId]: info };
      try {
        localStorage.setItem("suryaansh_game_info_cache", JSON.stringify(updated));
      } catch { }
      return updated;
    });
  };

  const filteredGames = games.filter((game) => {
    const matchesSearch =
      game.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      game.tags.some((t) => t.toLowerCase().includes(searchQuery.toLowerCase()));

    if (!matchesSearch) return false;

    if (selectedCategory === "All") return true;
    if (selectedCategory === "Call of Duty")
      return game.name.toLowerCase().includes("cod") || game.name.toLowerCase().includes("call of duty");
    if (selectedCategory === "Halo") return game.name.toLowerCase().includes("halo");
    if (selectedCategory === "GTA") return game.name.toLowerCase().includes("gta");
    if (selectedCategory === "Battlefield") return game.name.toLowerCase().includes("battlefield");
    if (selectedCategory === "Racing") return game.tags.includes("Racing");
    if (selectedCategory === "Other")
      return (
        !game.name.toLowerCase().includes("cod") &&
        !game.name.toLowerCase().includes("call of duty") &&
        !game.name.toLowerCase().includes("halo") &&
        !game.name.toLowerCase().includes("gta") &&
        !game.name.toLowerCase().includes("battlefield") &&
        !game.tags.includes("Racing")
      );

    return true;
  });

  const displayedGame = activeGame || filteredGames[0] || INITIAL_GAMES[0];

  // Fetch live details on demand for the active displayed game
  useEffect(() => {
    if (!displayedGame?.steamAppId) return;
    const gameId = displayedGame.id;
    const appId = displayedGame.steamAppId;

    if (liveSteamData[gameId]) return;

    const controller = new AbortController();
    fetch(`/api/game-info?appId=${appId}`, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((data) => {
        if (data) {
          updateSteamCache(gameId, {
            steamRating: data.steamRating,
            metacritic: data.metacritic,
            posterUrl: data.posterUrl,
            description: data.description,
            isLive: true,
          });
        }
      })
      .catch(() => {});

    return () => controller.abort();
  }, [displayedGame?.id, displayedGame?.steamAppId, liveSteamData]);

  const currentLiveInfo = liveSteamData[displayedGame.id];
  const currentSteamRating = currentLiveInfo?.steamRating;
  const currentMetacritic = currentLiveInfo?.metacritic;
  const currentPosterUrl = currentLiveInfo?.posterUrl || (displayedGame.steamAppId ? `https://cdn.akamai.steamstatic.com/steam/apps/${displayedGame.steamAppId}/header.jpg` : null);

  const rateGame = (gameId: string, rating: number) => {
    const updatedUserRatings = { ...userRatings, [gameId]: rating };
    setUserRatings(updatedUserRatings);

    try {
      localStorage.setItem("suryaansh_game_ratings", JSON.stringify(updatedUserRatings));
    } catch {
      // ignore
    }

    // Optimistically update vote count
    setGames((prev) =>
      prev.map((g) => {
        if (g.id === gameId) {
          return { ...g, userVotesCount: (g.userVotesCount || 0) + 1 };
        }
        return g;
      })
    );
  };

  const renderStars = (game: Game) => {
    const activeRating = userRatings[game.id] ?? Math.round(game.rating);

    return (
      <div className="flex items-center gap-1 inline-flex">
        {[1, 2, 3, 4, 5].map((starIndex) => {
          const isHovered =
            hoveredStar?.gameId === game.id && starIndex <= (hoveredStar?.star || 0);
          const isFilled = starIndex <= activeRating && activeRating > 0;

          return (
            <button
              key={starIndex}
              onMouseEnter={() => setHoveredStar({ gameId: game.id, star: starIndex })}
              onMouseLeave={() => setHoveredStar(null)}
              onClick={(e) => {
                e.stopPropagation();
                rateGame(game.id, starIndex);
              }}
              className="focus:outline-none transition-transform hover:scale-125 p-0.5"
              title={`Rate ${game.name} ${starIndex} Stars`}
            >
              <Star
                className={`w-3.5 h-3.5 ${isHovered || isFilled
                  ? "fill-[#F2B705] text-[#F2B705]"
                  : "text-[#3a3a3a]"
                  }`}
              />
            </button>
          );
        })}
      </div>
    );
  };

  return (
    <section id="misc" className="space-y-4 pt-2 pb-8 border-b border-[#232323]">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2 text-sm sm:text-base font-mono font-semibold text-[#6A9955]">
          <span>{"// games.json"}</span>
        </div>
      </div>

      {/* JSON Object Styled Card Container */}
      <div className="bg-[#0E0E0E] border border-[#232323] p-4 sm:p-5 rounded font-mono text-xs space-y-4">
        <div className="text-[#6A6A6A] font-mono">{`{`}</div>

        <div className="pl-2 sm:pl-4 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <p className="text-[#CBD3CC] flex items-center gap-2 flex-wrap">
              <span className="text-[#4FA8E0] font-semibold">&quot;completed_games&quot;</span>
              <span className="text-[#6A6A6A]">: [</span>

            </p>

            {/* Search Input */}
            <div className="relative">
              <Search className="w-3.5 h-3.5 text-[#6A6A6A] absolute left-2.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Search completed games..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="bg-[#141414] border border-[#232323] focus:border-[#4FA8E0] text-[#CBD3CC] text-xs rounded pl-8 pr-3 py-1 outline-none w-full sm:w-56 transition-colors font-mono"
              />
            </div>
          </div>

          {/* Franchise Category Filter Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 pt-1 scrollbar-none font-mono text-[11px]">
            {["All", "Call of Duty", "Halo", "GTA", "Battlefield", "Racing", "Other"].map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-2.5 py-0.5 rounded transition-colors whitespace-nowrap border ${selectedCategory === cat
                  ? "bg-[#4FA8E0]/10 text-[#4FA8E0] border-[#4FA8E0] font-semibold"
                  : "bg-[#141414] text-[#6A6A6A] border-[#232323] hover:text-[#CBD3CC] hover:border-[#3a3a3a]"
                  }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* 2-Column Hover Inspection Showcase Drawer */}
          {displayedGame && (
            <div className="bg-[#121212] border border-[#282828] rounded-lg p-4 transition-all duration-300 grid grid-cols-1 md:grid-cols-12 gap-5 shadow-2xl">
              {/* Column 1: Game Poster & Global Steam/Metacritic Ratings */}
              <div className="md:col-span-5 space-y-3 flex flex-col justify-between border-b md:border-b-0 md:border-r border-[#232323] pb-3 md:pb-0 md:pr-4">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] text-[#6A9955] font-mono">
                      {currentLiveInfo?.isLive ? "// steam_api_live" : "// global_metadata"}
                    </span>
                    {currentMetacritic && (
                      <span className="bg-[#66BB6A]/10 text-[#66BB6A] border border-[#66BB6A]/30 text-[10px] px-2 py-0.5 rounded font-mono flex items-center gap-1 font-bold">
                        <Trophy className="w-3 h-3" />
                        <span>Metacritic {currentMetacritic}</span>
                      </span>
                    )}
                  </div>

                  {/* Poster Image */}
                  <div className="relative aspect-video bg-[#090909] rounded border border-[#232323] overflow-hidden group">
                    {currentPosterUrl ? (
                      <Image
                        src={currentPosterUrl}
                        alt={displayedGame.name}
                        fill
                        sizes="(min-width: 768px) 350px, 100vw"
                        className="object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-[#555] text-xs">
                        [Game Cover Poster]
                      </div>
                    )}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#000000]/90 via-transparent to-transparent z-10" />
                    <h3 className="absolute bottom-2 left-3 right-3 text-sm font-bold text-[#EDEEE9] truncate z-20">
                      {displayedGame.name}
                    </h3>
                  </div>
                </div>

                {/* Steam Review Badge */}
                <div className="bg-[#181818] border border-[#232323] p-2.5 rounded flex flex-col gap-1 text-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-[#A0A0A0] flex items-center gap-1.5 text-[11px]">
                      <Flame className="w-3.5 h-3.5 text-[#56B6C2]" />
                      <span>Steam Reviews:</span>
                    </span>
                    <span className="text-[#56B6C2] font-semibold text-[11px]">
                      {currentSteamRating ? (
                        currentSteamRating
                      ) : (
                        <span className="text-[#6A6A6A] animate-pulse">
                          Fetching live Steam API...
                        </span>
                      )}
                    </span>
                  </div>
                </div>
              </div>

              {/* Column 2: Steam Bio, Hours Logged & Personal Rating */}
              <div className="md:col-span-7 space-y-3 flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center justify-between border-b border-[#202020] pb-2">
                    <span className="text-[10px] text-[#4FA8E0] flex items-center gap-1 font-mono">
                      <MessageSquare className="w-3 h-3 text-[#4FA8E0]" />
                      <span>{"// game_synopsis"}</span>
                    </span>

                    {/* Hours Logged Badge */}
                    <span className="inline-flex items-center gap-1 text-[#F2B705] bg-[#F2B705]/10 border border-[#F2B705]/30 px-2 py-0.5 rounded text-[11px] font-semibold">
                      <Clock className="w-3 h-3" />
                      <span>{displayedGame.hours || 40} hrs logged</span>
                    </span>
                  </div>

                  {/* Official Steam Bio / Synopsis */}
                  <div className="pt-1 space-y-1">
                    <span className="text-[10px] text-[#6A6A6A] uppercase tracking-wider">
                      Steam Game Bio:
                    </span>
                    <p className="text-xs font-sans text-[#CBD3CC] leading-relaxed bg-[#161616] p-3 rounded border border-[#232323]">
                      {currentLiveInfo?.description ? (
                        currentLiveInfo.description
                      ) : (
                        <span className="text-[#6A6A6A] italic animate-pulse">
                          Fetching official game synopsis from Steam...
                        </span>
                      )}
                    </p>
                  </div>
                </div>

                {/* Tags & Personal Star Rating Row */}
                <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-[#202020]">
                  <div className="flex items-center gap-1">
                    {displayedGame.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] text-[#7FA599] bg-[#181818] px-2 py-0.5 rounded border border-[#252525]"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  {/* Personal Rating Selector */}
                  <div className="flex items-center gap-2 bg-[#181818] px-2.5 py-1 rounded border border-[#252525]">
                    <span className="text-[10px] text-[#6A9955] font-semibold">Personal Rating:</span>
                    {renderStars(displayedGame)}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Scrollable Grid/List of Completed Games */}
          <div className="pl-2 sm:pl-4 space-y-1.5 border-l border-[#1f1f1f] max-h-[420px] overflow-y-auto pr-1 scrollbar-thin scrollbar-thumb-[#232323]">
            {filteredGames.length === 0 ? (
              <div className="py-6 text-center text-[#6A6A6A] italic">
                No games found matching your search.
              </div>
            ) : (
              filteredGames.map((game, index) => {
                const isActive = displayedGame.id === game.id;
                return (
                  <div
                    key={game.id}
                    onMouseEnter={() => setActiveGame(game)}
                    onClick={() => setActiveGame(game)}
                    className={`flex flex-col sm:flex-row sm:items-center justify-between gap-2 p-2 rounded transition-all cursor-pointer border ${isActive
                      ? "bg-[#181818] border-[#4FA8E0]/40 text-[#EDEEE9]"
                      : "hover:bg-[#141414] border-transparent hover:border-[#232323] text-[#CBD3CC]"
                      }`}
                  >
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="text-[#555] text-[10px] w-6 shrink-0 font-mono">
                        [{(index + 1).toString().padStart(2, "0")}]
                      </span>
                      <span className="font-semibold text-xs sm:text-sm truncate text-[#EACEAA]">
                        {game.name}
                      </span>
                      <div className="hidden md:flex items-center gap-1 shrink-0">
                        {game.tags.slice(0, 2).map((t) => (
                          <span
                            key={t}
                            className="text-[9px] text-[#7FA599] bg-[#121212] px-1.5 py-0.5 rounded border border-[#1e1e1e]"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Interactive Star Rating & Optional Hours */}
                    <div className="flex items-center gap-3 text-xs shrink-0 self-end sm:self-auto">
                      <div className="flex items-center gap-1.5">
                        {renderStars(game)}
                        {userRatings[game.id] && (
                          <span className="text-[10px] text-[#6A9955] font-semibold">
                            ({userRatings[game.id]}★)
                          </span>
                        )}
                      </div>
                      {game.hours ? (
                        <span className="text-[#F2B705] font-mono font-medium text-xs">
                          · {game.hours}h
                        </span>
                      ) : null}
                    </div>
                  </div>
                );
              })
            )}
          </div>

          <p className="text-[#6A6A6A]">{`]`}</p>
        </div>

        <div className="text-[#6A6A6A] font-mono">{`}`}</div>
      </div>
    </section>
  );
};

