export interface Book {
  id: number;
  title: string;
  author: string;
  status: 'Available' | 'Checked Out' | 'Pending';
}