import { db } from "../../../config/firebaseConfig";
import { Collection } from "../models/Collection";

const COLLECTION_NAME = "collections";

export const createCollection = async (
    collection: Collection
): Promise<string> => {
    const docRef = await db.collection(COLLECTION_NAME).add(collection);

    return docRef.id;
};

export const getAllCollections = async (): Promise<Collection[]> => {
    const snapshot = await db.collection(COLLECTION_NAME).get();

    const collections: Collection[] = [];

    snapshot.forEach((doc) => {
        collections.push({
            id: doc.id,
            ...doc.data(),
        } as Collection);
    });

    return collections;
};