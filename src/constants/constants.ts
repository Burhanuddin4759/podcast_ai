import { RFValue } from "react-native-responsive-fontsize";

export const BOTTOM_TAB_HEIGHT = RFValue(70);

export const convertPodcast = (podcast: any) => {
    return {
        id: podcast.id,
        url: podcast.audio_uri,
        title: podcast.title,
        artist: podcast.artist.name,
        artwork: podcast.artwork,
    };
};