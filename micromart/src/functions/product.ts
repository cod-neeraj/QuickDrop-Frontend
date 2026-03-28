// api.ts
export const getCategories = async (): Promise<string[]> => {
    try {
        const response = await fetch('http://localhost:9091/product/getAllCategories');
        if (!response.ok) {
            throw new Error('Failed to fetch categories');
        }
        const data: string[] = await response.json();
        return data;
    } catch (error) {
        console.error(error);
        return [];
    }
};

export const getAttributes = async (category: string,type:string): Promise<Record<string, string[]>> => {
    try {
        const response = await fetch(
            `http://localhost:9091/product/fetchAttributes/${category}/${type}`
        );
        if (!response.ok) {
            throw new Error('Failed to fetch attributes');
        }

        const data: Record<string, string[]> = await response.json();
        console.log("Fetched attributes:", data);
        return data;
    } catch (error) {
        console.error(error);
        return {};
    }
};

export const getTypes = async (category: string): Promise< string[]> => {
    try {
        const response = await fetch(
            `http://localhost:9091/product/fetchTypes/${category}`
        );
        if (!response.ok) {
            throw new Error('Failed to fetch types');
        }

        const data: string[] = await response.json();
        console.log("Fetched types:", data);
        return data;
    } catch (error) {
        console.error(error);
        return [];
    }
};

