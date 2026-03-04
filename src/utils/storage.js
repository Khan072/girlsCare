const STORAGE_PREFIX = 'girlcode_';

export const storage = {
    get(key) {
        try {
            const data = localStorage.getItem(STORAGE_PREFIX + key);
            return data ? JSON.parse(data) : null;
        } catch {
            return null;
        }
    },

    set(key, value) {
        try {
            localStorage.setItem(STORAGE_PREFIX + key, JSON.stringify(value));
        } catch {
            console.warn('LocalStorage write failed');
        }
    },

    remove(key) {
        localStorage.removeItem(STORAGE_PREFIX + key);
    },
};

export const getToday = () => new Date().toISOString().split('T')[0];

export const getDayName = (dateStr) => {
    const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
    return days[new Date(dateStr).getDay()];
};

export const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
    });
};
