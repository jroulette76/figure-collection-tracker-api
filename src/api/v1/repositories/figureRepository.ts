import { db } from "../../../config/firebaseConfig";
import { Figure } from "../models/Figure";

const COLLECTION_NAME = "figures";

export const createFigure = async (
    figure: Figure
): Promise<string> => {
    const docRef = await db.collection(COLLECTION_NAME).add(figure);

    return docRef.id;
};

export const getAllFigures = async (): Promise<Figure[]> => {
    const snapshot = await db.collection(COLLECTION_NAME).get();

    const figures: Figure[] = [];

    snapshot.forEach((doc) => {
        figures.push({
            id: doc.id,
            ...doc.data(),
        } as Figure);
    });

    return figures;
};

export const getFigureById = async (
    id: string
): Promise<Figure | null> => {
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
    } as Figure;
};

export const updateFigure = async (
    id: string,
    figure: Figure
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
        .update(figure);

    return true;

};

export const deleteFigure = async (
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
