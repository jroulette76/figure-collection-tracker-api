import { db } from "../../../config/firebaseConfig";
import { Collection } from "../models/Collection";

const COLLECTION_NAME = "collections";

export const createCollection = async (
    collection: Collection
): Promise<string> => {
    const docRef = await db.collection(COLLECTION_NAME).add(collection);

    return docRef.id;
};

export const getAllCollections = async (userId: string): Promise<Collection[]> => {
    const snapshot = await db.collection(COLLECTION_NAME).where("userId", "==", userId).get();

    const collections: Collection[] = [];

    snapshot.forEach((doc) => {
        collections.push({
            id: doc.id,
            ...doc.data(),
        } as Collection);
    });

    return collections;
};

export const getCollectionById = async (
    id: string
): Promise<Collection | null> => {
    const doc = await db
        .collection(COLLECTION_NAME)
        .doc(id)
        .get();

    if (!doc.exists) {
        return null;
    }

    return {
        id: doc.id,
        ...doc.data(),
    } as Collection;
};

export const updateCollection = async (
    id: string,
    collection: Collection
): Promise<boolean> => {
    const doc = await db
        .collection(COLLECTION_NAME)
        .doc(id)
        .get();

    if (!doc.exists) {
        return false;
    }

    await db
        .collection(COLLECTION_NAME)
        .doc(id)
        .update(collection);

    return true;
};

export const deleteCollection = async (
    id: string
): Promise<boolean> => {
    const doc = await db
        .collection(COLLECTION_NAME)
        .doc(id)
        .get();

    if (!doc.exists) {
        return false;
    }

    await db
        .collection(COLLECTION_NAME)
        .doc(id)
        .delete();

    return true;
};
