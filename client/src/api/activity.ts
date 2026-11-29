import api from '../lib/api'

// Mirrors OrderActivity.java
export interface Activity {
  eventId: string
  orderId: number
  eventType: 'SUBMITTED' | 'ACCEPTED' | 'CANCELLED'
  owner: string
  occurredAt: string
  receivedAt: string
}

export const activityApi = {
  history: (orderId: string, signal?: AbortSignal) =>
    api
      .get<Activity[]>(
        `/api/activity/${encodeURIComponent(orderId)}`,
        { signal },
      )
      .then((r: { data: Activity[] }) => r.data),
}