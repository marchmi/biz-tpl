export function isArray(value: unknown): value is any[] {
  return Array.isArray(value);
}

export function isObject(value: unknown): value is Record<string, any> {
  return value !== null && typeof value === 'object';
}

export function isEmpty(value: unknown): boolean {
  if (value === null || value === undefined) {
    return true;
  }
  if (typeof value === 'string' && value.trim() === '') {
    return true;
  }
  if (isArray(value) && value.length === 0) {
    return true;
  }
  if (isObject(value) && Object.keys(value).length === 0) {
    return true;
  }
  return false;
}

export function cloneDeep<T>(target: T): T {
  if (target === null || typeof target !== 'object') {
    return target;
  }

  let result: any;
  if (target instanceof Date) {
    return new Date(target.getTime()) as any;
  }
  if (target instanceof Array) {
    result = [];
    for (let i = 0; i < target.length; i++) {
      result[i] = cloneDeep(target[i]);
    }
    return result as any;
  }
  if (target instanceof Set) {
    result = new Set();
    target.forEach((value) => {
      result.add(cloneDeep(value));
    });
    return result as any;
  }
  if (target instanceof Map) {
    result = new Map();
    target.forEach((value, key) => {
      result.set(key, cloneDeep(value));
    });
    return result as any;
  }

  result = {};
  for (const key in target) {
    if (Object.prototype.hasOwnProperty.call(target, key)) {
      result[key] = cloneDeep((target as any)[key]);
    }
  }
  return result;
}

export function debounce<T extends (...args: any[]) => any>(
  func: T,
  wait: number,
  immediate: boolean = false
): (...args: Parameters<T>) => void {
  let timeoutId: ReturnType<typeof setTimeout> | null = null;

  return function (this: any, ...args: Parameters<T>) {
    if (timeoutId) {
      clearTimeout(timeoutId);
    }

    if (immediate) {
      const callNow = !timeoutId;
      timeoutId = setTimeout(() => {
        timeoutId = null;
      }, wait);

      if (callNow) {
        func.apply(this, args);
      }
    } else {
      timeoutId = setTimeout(() => {
        func.apply(this, args);
        timeoutId = null;
      }, wait);
    }
  };
}

export function throttle<T extends (...args: any[]) => any>(
  func: T,
  limit: number
): (...args: Parameters<T>) => void {
  let inThrottle: boolean;

  return function (this: any, ...args: Parameters<T>) {
    if (!inThrottle) {
      func.apply(this, args);
      inThrottle = true;
      setTimeout(() => {
        inThrottle = false;
      }, limit);
    }
  };
}

export function formatFileSize(bytes: number): string {
  if (bytes === 0) return '0 B';
  const k = 1024;
  const sizes = ['B', 'KB', 'MB', 'GB', 'TB'];
  const i = Math.floor(Math.log(bytes) / Math.log(k));
  return parseFloat((bytes / Math.pow(k, i)).toFixed(2)) + ' ' + sizes[i];
}

export function downloadFile(blob: Blob, filename: string) {
  const url = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.URL.revokeObjectURL(url);
}

export function generateGUID(): string {
  return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (Math.random() * 16) | 0;
    const v = c === 'x' ? r : (r & 0x3) | 0x8;
    return v.toString(16);
  });
}
