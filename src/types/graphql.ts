// types/graphql.ts

export interface Artist {
  id: string;
  bio: string;
  name: string;
  photo: string;
}

export interface Podcast {
  id: string;
  category: string;
  video_uri: string;
  artwork: string;
  artist: Artist;
  lyricist: string;
  title: string;
  type: string;
  audio_uri: string;
  favoritedBy?: { id: string }[];
}

export interface User {
  id: string;
  name: string;
  email: string;
  createdAt: string;
  isAdmin: boolean;
  favoritePodcastsCount: number;
}

// --- LOGIN_MUTATION ---
export interface LoginData {
  authenticateUserWithPassword: {
    sessionToken: string;
    __typename:string
    item: Pick<User, 'email' | 'createdAt' | 'name' | 'isAdmin' | 'id' | 'favoritePodcastsCount'>;
  };
}
export interface LoginVars {
  email: string;
  password: string;
}

// --- REGISTER_MUTATION ---
export interface RegisterUserData {
  registerUser: {
    user: Pick<User, 'email' | 'name' | 'createdAt' | 'id' | 'isAdmin' | 'favoritePodcastsCount'>;
  };
}
export interface RegisterUserVars {
  name: string;
  email: string;
  password: string;
}

// --- GET_PODCASTS ---
export interface GetPodcastsData {
  podcasts: Podcast[];
}
export interface GetPodcastsVars {
  where: Record<string, unknown>; // tighten this to a PodcastWhereInput type if you have one generated
  userId: string;
}

// --- MARK_FAVOURITE ---
export interface MarkFavoriteData {
  updateUser: {
    id: string;
    name: string;
    favoritePodcasts: Pick<Podcast, 'id' | 'title'>[];
  };
}
export interface MarkFavoriteVars {
  userId: string;
  podcastId: string;
}

// --- UNMARK_FAVOURITE ---
export interface UnmarkFavoriteData {
  updateUser: {
    id: string;
    favoritePodcasts: Pick<Podcast, 'id' | 'title'>[];
  };
}
export interface UnmarkFavoriteVars {
  userId: string;
  podcastId: string;
}

// --- GET_USER_FAVOURITE ---
export interface GetUserFavoritePodcastsData {
  user: {
    id: string;
    name: string;
    favoritePodcasts: Podcast[];
  };
}
export interface GetUserFavoritePodcastsVars {
  userId: string;
}

// --- GET_TRENDING_AND_TOPPICKS ---
export interface GetTrendingAndTopPicksData {
  trending: Podcast[];
  topPicks: Podcast[];
}
export interface GetTrendingAndTopPicksVars {
  userId: string;
}

// --- AI_PICK ---
export interface GetRecommendedPodcastsData {
  getRecommendedPodcasts: Podcast[];
}
export interface GetRecommendedPodcastsVars {
  userId: string;
}