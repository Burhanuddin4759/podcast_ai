import { createMMKV } from 'react-native-mmkv'

const storage = createMMKV();

export const token_storage = createMMKV({
    id: 'token_storage',
    encryptionKey: 'my-encryption-key',
})

const Storage = {
    setItem: (key: string, value: string) => {
        storage.set(key, value);
        return Promise.resolve();
    },
    getItem: (key: string) => {
        const value = storage.getString(key);
        return Promise.resolve(value ?? null);
    },
    removeItem: (key: string) => {
        storage.remove(key);
        return Promise.resolve();
    },
    clearAll: () => {
        token_storage.clearAll();
        storage.clearAll();
        return Promise.resolve();
    }
}

export default Storage;