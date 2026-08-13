// Offline Caching & Draft Queue Manager

class OfflineManager {
  constructor() {
    this.storageKeyFarms = "agri_offline_farms";
    this.storageKeyQueue = "agri_offline_queue";
  }

  isOnline() {
    return navigator.onLine;
  }

  saveOfflineFarm(farm) {
    try {
      const farms = this.getOfflineFarms();
      farms.push(farm);
      localStorage.setItem(this.storageKeyFarms, JSON.stringify(farms));
    } catch (e) {
      console.error("Error saving offline farm:", e);
    }
  }

  getOfflineFarms() {
    try {
      const data = localStorage.getItem(this.storageKeyFarms);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  }

  queueOfflineAction(action) {
    try {
      const queue = this.getQueue();
      queue.push({ ...action, timestamp: new Date().toISOString() });
      localStorage.setItem(this.storageKeyQueue, JSON.stringify(queue));
    } catch (e) {
      console.error("Error queuing offline action:", e);
    }
  }

  getQueue() {
    try {
      const data = localStorage.getItem(this.storageKeyQueue);
      return data ? JSON.parse(data) : [];
    } catch (e) {
      return [];
    }
  }

  clearQueue() {
    localStorage.removeItem(this.storageKeyQueue);
  }
}

export const offlineManager = new OfflineManager();
