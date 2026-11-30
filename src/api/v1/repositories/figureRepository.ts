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