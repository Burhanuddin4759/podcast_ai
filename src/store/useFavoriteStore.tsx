import { create } from "zustand";
import { Podcast } from "../types/graphql";
import { createJSONStorage, persist } from "zustand/middleware";
import Storage from "./storage";


interface FavoriteStore {
    favoritePodcasts: Podcast[];
    toggleFavorite: (podcast: Podcast) => void;
    updateFavoriteStatus: (podcast: Podcast, isFavorite: Boolean) => void;
}

export const useFavoriteStore = create<FavoriteStore>()(
    persist((set, get) => ({
        favoritePodcasts: [],

        toggleFavorite: (podcast) => {
            const currentFavorites = get().favoritePodcasts;
            const isCurrentFavorite = currentFavorites.some(
                fav => fav.id === podcast.id
            );

            set({
                favoritePodcasts: isCurrentFavorite
                    ? currentFavorites?.filter(fav => fav.id !== podcast.id)
                    : [...currentFavorites, podcast]
            })
        },
        updateFavoriteStatus: (podcast, isfavorite) => {
            set(state => ({
                favoritePodcasts: isfavorite
                    ? [...state.favoritePodcasts, podcast]
                    : state.favoritePodcasts.filter(fav => fav.id !== podcast.id)
            }))
        }
    }), {
        name: 'favorite-podcasts',
        storage: createJSONStorage(() => Storage),
    })
)