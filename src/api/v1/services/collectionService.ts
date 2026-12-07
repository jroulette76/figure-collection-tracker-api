import { Collection } from "../models/Collection";
import {
    createCollection,
    getAllCollections,
    getCollectionById,
    updateCollection,
    deleteCollection,
} from "../repositories/collectionRepository";

export const createCollectionService = async (
    collection: Collection
): Promise<string> => {
    return await createCollection(collection);
};

export const getAllCollectionsService = async (): Promise<Collection[]> => {
    return await getAllCollections();
};

export const getCollectionByIdService = async (
    id: string
): Promise<Collection | null> => {
    return await getCollectionById(id);
};

export const updateCollectionService = async (
    id: string,
    collection: Collection
): Promise<void> => {
    await updateCollection(id, collection);
};

export const deleteCollectionService = async (
    id: string
): Promise<void> => {
    await deleteCollection(id);
};
