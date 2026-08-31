import axios from 'axios';
import { events } from '../data/events';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:3000';

const client = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

export const api = {
  /**
   * Event content lives in src/data/events.ts, which the Events page reads
   * directly. This wrapper stays so anything expecting a promise keeps working;
   * point it at the backend once the events endpoint is live.
   */
  getPublicEvents: async () => events,

  getEventById: async (id: string) => {
    const response = await client.get(`/events/${id}`);
    return response.data;
  },

  registerForEvent: async (eventId: string, data: any) => {
    const response = await client.post(`/events/${eventId}/registrations`, data);
    return response.data;
  },
};

export default api;