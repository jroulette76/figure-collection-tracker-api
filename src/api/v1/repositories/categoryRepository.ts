import { db } from "../../../config/firebaseConfig";
import { Category } from "../models/Category";

const COLLECTION_NAME = "categories";

export const createCategory = async (
    category: Category
): Promise<string> => {
    const docRef = await db.collection(COLLECTION_NAME).add(category);

    return docRef.id;
};

export const getAllCategories = async (): Promise<Category[]> => {
    const snapshot = await db.collection(COLLECTION_NAME).get();

    const categories: Category[] = [];

    snapshot.forEach((doc) => {
        categories.push({
            id: doc.id,
            ...doc.data(),
        } as Category);
    });

    return categories;
};

export const getCategoryById = async (
    id: string
): Promise<Category | null> => {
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
    } as Category;
};

export const updateCategory = async (
    id: string,
    category: Category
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
        .update(category);

    return true;
};

export const deleteCategory = async (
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
