import { Platform } from "react-native";

export const BOTTOM_TAB_HEIGHT = Platform.OS == 'ios' ? 90 : 70;

export const convertPodcast = (podcast: any) => {
    return {
        id: podcast.id,
        url: podcast.audio_uri,
        title: podcast.title,
        artist: podcast.artist.name,
        artwork: podcast.artwork,
    };
};