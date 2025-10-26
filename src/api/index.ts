import { setContents } from "../app/slice";
import { store } from "../app/store";

const apiUrl = "https://closet-recruiting-api.azurewebsites.net/api/data";

export const fetchContents = async () => {
    try {
        const response = await fetch(apiUrl);
        if (!response.ok) {
            throw new Error("Something went wrong!");
        }
        const data = await response.json();
        store.dispatch(setContents(data));
    } catch (error) {
        console.error("Error fetching contents:", error);
        throw error;
    }
};
