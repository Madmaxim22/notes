const API_URL = import.meta.env.VITE_API_URL;
if (!API_URL || typeof API_URL !== 'string') {
  throw new Error('VITE_API_URL is not set in environment (e.g. .env)');
}

export interface Note {
    id: number;
    content: string;
}

async function checkResponse(response: Response): Promise<Response> {
    if (!response.ok) {
        const text = await response.text();
        throw new Error(text || response.statusText);
    }
    return response;
}

export const notesAPI = {
    getAll: async (): Promise<Note[]> => {
        const response = await fetch(API_URL);
        await checkResponse(response);
        return response.json();
    },

    create: async (content: string): Promise<Note> => {
        const response = await fetch(API_URL, {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ content }),
        });
        await checkResponse(response);
        return response.json();
    },

    update: async (id: number, content: string): Promise<Note> => {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'PUT',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ id, content }),
        });
        await checkResponse(response);
        return response.json();
    },

    delete: async (id: number): Promise<void> => {
        const response = await fetch(`${API_URL}/${id}`, {
            method: 'DELETE',
        });
        await checkResponse(response);
    },
};