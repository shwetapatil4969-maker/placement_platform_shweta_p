
const STORAGE_KEY = 'placement_platform_history';

export const saveAnalysis = (analysisData) => {
    try {
        const existing = getHistory();
        const updated = [analysisData, ...existing];
        localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
        return true;
    } catch (e) {
        console.error('Failed to save analysis', e);
        return false;
    }
};

export const updateAnalysis = (updatedItem) => {
    try {
        const existing = getHistory();
        const index = existing.findIndex(item => item.id === updatedItem.id);
        if (index !== -1) {
            existing[index] = updatedItem;
            localStorage.setItem(STORAGE_KEY, JSON.stringify(existing));
            return true;
        }
        return false;
    } catch (e) {
        console.error('Failed to update analysis', e);
        return false;
    }
};

export const getHistory = () => {
    try {
        const data = localStorage.getItem(STORAGE_KEY);
        if (!data) return [];

        let parsed = [];
        try {
            parsed = JSON.parse(data);
        } catch (e) {
            console.error('JSON parse error', e);
            // If total corruption, return empty but let user know (UI handles empty state)
            return [];
        }

        if (!Array.isArray(parsed)) return [];

        // Filter out corrupted entries
        const validHistory = parsed.filter(item => {
            return item && item.id && item.createdAt && item.extractedSkills;
        });

        if (validHistory.length < parsed.length) {
            console.warn('Some corrupted history entries were removed');
            // Optionally save back the cleaned version immediately
            localStorage.setItem(STORAGE_KEY, JSON.stringify(validHistory));
        }

        return validHistory;
    } catch (e) {
        console.error('Failed to read history', e);
        return [];
    }
};

export const getAnalysis = (id) => {
    const history = getHistory();
    return history.find(item => item.id === id);
};

export const clearHistory = () => {
    localStorage.removeItem(STORAGE_KEY);
}
