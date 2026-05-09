import { format, formatDistanceToNow, isValid } from 'date-fns';
export const formatDate = (date) => {
  if (!date || !isValid(new Date(date))) return 'N/A';
  return format(new Date(date), 'MMM dd, yyyy');
};
export const formatDateTime = (date) => {
  if (!date || !isValid(new Date(date))) return 'N/A';
  return format(new Date(date), 'MMM dd, yyyy · h:mm a');
};
export const timeAgo = (date) => {
  if (!date || !isValid(new Date(date))) return 'N/A';
  return formatDistanceToNow(new Date(date), { addSuffix: true });
};
