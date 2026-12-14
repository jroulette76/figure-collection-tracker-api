import { Collection } from "../models/Collection";
import * as collectionRepository from "../repositories/collectionRepository";

export const createCollectionService = async (
    collection: Collection
): Promise<string> => {
    return await collectionRepository.createCollection(collection);
};

export const getAllCollectionsService = async (userId: string): Promise<Collection[]> => {
    return await collectionRepository.getAllCollections(userId);
};

export const getCollectionByIdService = async (
    id: string
): Promise<Collection | null> => {
    return await collectionRepository.getCollectionById(id);
};

export const updateCollectionService = async (
    id: string,
    collection: Collection
): Promise<boolean> => {
    return await collectionRepository.updateCollection(id, collection);
};

export const deleteCollectionService = async (
    id: string
): Promise<boolean> => {
    return await collectionRepository.deleteCollection(id);
};
