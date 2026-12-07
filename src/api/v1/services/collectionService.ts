import { Collection } from "../models/Collection";
import {
    createCollection,
    getAllCollections,
} from "../repositories/collectionRepository";

export const createCollectionService = async (
    collection: Collection
): Promise<string> => {
    return await createCollection(collection);
};

export const getAllCollectionsService = async (): Promise<Collection[]> => {
    return await getAllCollections();
};