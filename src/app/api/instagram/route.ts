import { NextResponse } from "next/server";

type InstagramMedia = {
  id: string;
  media_type: "IMAGE" | "VIDEO" | "CAROUSEL_ALBUM";
  media_url?: string;
  thumbnail_url?: string;
  permalink: string;
  caption?: string;
  timestamp?: string;
};

type InstagramApiResponse = {
  data?: InstagramMedia[];
  error?: {
    message: string;
  };
};

export async function GET() {
  const token = process.env.INSTAGRAM_ACCESS_TOKEN;
  const limit = 12;

  if (!token) {
    return NextResponse.json(
      {
        live: false,
        message: "Instagram access token is not configured.",
        media: []
      },
      { status: 200 }
    );
  }

  const endpoint =
    `https://graph.instagram.com/me/media?fields=id,caption,media_type,media_url,thumbnail_url,permalink,timestamp&limit=${limit}&access_token=${token}`;

  try {
    const response = await fetch(endpoint, {
      method: "GET",
      next: { revalidate: 3600 }
    });

    const payload = (await response.json()) as InstagramApiResponse;

    if (!response.ok || payload.error) {
      return NextResponse.json(
        {
          live: false,
          message: payload.error?.message || "Unable to fetch Instagram feed.",
          media: []
        },
        { status: 200 }
      );
    }

    const sanitized = (payload.data || []).filter(
      (item) => item.permalink && (item.media_url || item.thumbnail_url)
    );

    return NextResponse.json({
      live: true,
      message: "Instagram feed fetched successfully.",
      media: sanitized
    });
  } catch {
    return NextResponse.json(
      {
        live: false,
        message: "Instagram request failed.",
        media: []
      },
      { status: 200 }
    );
  }
}
