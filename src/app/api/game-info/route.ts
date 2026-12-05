import { NextResponse } from "next/server";

export interface GameInfoResult {
  appId?: string;
  name?: string;
  steamRating: string | null;
  metacritic: number | null;
  posterUrl?: string;
  description: string;
  totalReviews?: number;
  isLive: boolean;
}

// In-memory cache to respect Steam API rate limits
const cache = new Map<string, { data: GameInfoResult; timestamp: number }>();
const CACHE_TTL = 86400 * 1000; // 24 hours

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const appId = searchParams.get("appId");

  if (!appId) {
    return NextResponse.json(
      {
        steamRating: null,
        metacritic: null,
        description: "",
        isLive: false,
      } satisfies GameInfoResult,
      {
        headers: {
          "Cache-Control": "public, max-age=86400, s-maxage=86400, stale-while-revalidate=604800",
        },
      }
    );
  }

  const cacheKey = `steam_${appId}`;
  const cached = cache.get(cacheKey);
  if (cached && Date.now() - cached.timestamp < CACHE_TTL) {
    return NextResponse.json(cached.data, {
      headers: {
        "Cache-Control": "public, max-age=86400, s-maxage=86400, stale-while-revalidate=604800",
      },
    });
  }

  try {
    const [reviewsRes, detailsRes] = await Promise.all([
      fetch(`https://store.steampowered.com/appreviews/${appId}?json=1&language=all`, {
        next: { revalidate: 86400 },
      }),
      fetch(`https://store.steampowered.com/api/appdetails?appids=${appId}`, {
        next: { revalidate: 86400 },
      }),
    ]);

    let steamRating = "";
    let metacritic: number | null = null;
    let posterUrl = `https://cdn.akamai.steamstatic.com/steam/apps/${appId}/header.jpg`;
    let description = "";
    let totalReviews = 0;

    if (reviewsRes.ok) {
      const reviewsData = await reviewsRes.json();
      if (reviewsData?.query_summary) {
        const summary = reviewsData.query_summary;
        const desc = summary.review_score_desc || "";
        totalReviews = summary.total_reviews || 0;
        const pct =
          totalReviews > 0
            ? Math.round((summary.total_positive / totalReviews) * 100)
            : null;
        steamRating = pct ? `${desc} (${pct}%) · ${totalReviews.toLocaleString()} reviews` : desc;
      }
    }

    if (detailsRes.ok) {
      const detailsData = await detailsRes.json();
      const appDetails = detailsData[appId]?.data;
      if (appDetails) {
        if (appDetails.header_image) {
          posterUrl = appDetails.header_image;
        }
        if (appDetails.metacritic?.score) {
          metacritic = appDetails.metacritic.score;
        }
        if (appDetails.short_description) {
          description = appDetails.short_description;
        }
      }
    }

    const result: GameInfoResult = {
      appId,
      steamRating,
      metacritic,
      posterUrl,
      description,
      totalReviews,
      isLive: true,
    };

    cache.set(cacheKey, { data: result, timestamp: Date.now() });
    return NextResponse.json(result, {
      headers: {
        "Cache-Control": "public, max-age=86400, s-maxage=86400, stale-while-revalidate=604800",
      },
    });
  } catch (err) {
    console.error("Error fetching live Steam API details:", err);
    return NextResponse.json(
      {
        appId,
        steamRating: null,
        metacritic: null,
        description: "",
        isLive: false,
      } satisfies GameInfoResult,
      {
        headers: {
          "Cache-Control": "public, max-age=3600",
        },
      }
    );
  }
}
