'use client'
import dayjs from "dayjs";

export function getRelativeTimeString(date: Date): string {
  const now = new Date();
  const diff = date.getTime() - now.getTime();
  const seconds = Math.floor(Math.abs(diff) / 1000);
  const minutes = Math.floor(seconds / 60);
  const hours = Math.floor(minutes / 60);
  const days = Math.floor(hours / 24);
  const weeks = Math.floor(days / 7);
  const months = Math.floor(days / 30);
  const years = Math.floor(days / 365);

  if (diff < 0) {
    if (years > 0) {
      return `${years} year${years === 1 ? '' : 's'} ago`;
    }
    if (months > 0) {
      return `${months} month${months === 1 ? '' : 's'} ago`;
    }
    if (weeks > 0) {
      return `${weeks} week${weeks === 1 ? '' : 's'} ago`;
    }
    if (days > 0) {
      return `${days} day${days === 1 ? '' : 's'} ago`;
    }
    if (hours > 0) {
      return `${hours} hour${hours === 1 ? '' : 's'} ago`;
    }
    if (minutes > 0) {
      return `${minutes} minute${minutes === 1 ? '' : 's'} ago`;
    }
    if (seconds > 0) {
      return `${seconds} second${seconds === 1 ? '' : 's'} ago`;
    }
    return "just now";
  } else {
    if (years > 0) {
      return `in ${years} year${years === 1 ? '' : 's'}`;
    }
    if (months > 0) {
      return `in ${months} month${months === 1 ? '' : 's'}`;
    }
    if (weeks > 0) {
      return `in ${weeks} week${weeks === 1 ? '' : 's'}`;
    }
    if (days > 0) {
      return `in ${days} day${days === 1 ? '' : 's'}`;
    }
    if (hours > 0) {
      return `in ${hours} hour${hours === 1 ? '' : 's'}`;
    }
    if (minutes > 0) {
      return `in ${minutes} minute${minutes === 1 ? '' : 's'}`;
    }
    if (seconds > 0) {
      return `in ${seconds} second${seconds === 1 ? '' : 's'}`;
    }
    return "just now";
  }
}


export function getDateTimeString(date: Date | undefined | null): string {
  if (!date) {
    return '';
  }
  return `${date.toLocaleTimeString('en-AU', { timeStyle: 'short', hour12: false })} ${date.toLocaleDateString()}`
}

export function getFullDateTimeString(date: Date | undefined | null): string {
  if (!date) {
    return '';
  }
  const d = dayjs(date)
  const dow = d.format('dddd')
  const dom = d.format('D')
  const month = d.format('MMMM')
  const year = d.format('YYYY')
  return `${dow} ${dom} ${month} ${year} at ${d.format('HH:mm')}`
}
