import { Collection } from "../models/Collection";
import {
    createCollection,
    getAllCollections,
    getCollectionById,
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