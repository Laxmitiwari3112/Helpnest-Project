export const SERVICE_CATEGORIES = [
  'plumbing',
  'electrical',
  'cleaning',
  'carpentry',
  'painting',
] as const;

export type ServiceCategory = typeof SERVICE_CATEGORIES[number];

export interface ServiceDTO {
  _id: string;
  title: string;
  description: string;
  category: ServiceCategory;
  price: number;
}