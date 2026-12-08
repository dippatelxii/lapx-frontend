export const SORT_OPTIONS = [
  { value: 'RELEVANCE', label: 'Relevance' },
  { value: 'PRICE_ASC', label: 'Price: Low to High' },
  { value: 'PRICE_DESC', label: 'Price: High to Low' },
];

// Values match what is stored in the database (see lapx_laptops_merged.csv)
export const SITES = ['Canada Computers', 'Newegg', 'PC Canada', 'HomeGadgets'];
export const BRANDS = ['HP', 'Lenovo', 'Dell', 'Microsoft', 'ASUS', 'Apple', 'Acer', 'MSI', 'Samsung', 'Panasonic', 'Gigabyte', 'Razer', 'LG'];
export const CPU_FAMILIES = [
  'Core i3', 'Core i5', 'Core i7', 'Core i9',
  'Core 5', 'Core 7', 'Core Ultra 5', 'Core Ultra 7', 'Core Ultra 9',
  'Ryzen 3', 'Ryzen 5', 'Ryzen 7', 'Ryzen 9', 'Ryzen AI 5', 'Ryzen AI 7', 'Ryzen AI 9',
  'Apple M5', 'Snapdragon X Elite', 'Snapdragon X Plus', 'Celeron', 'Intel N-series',
];
export const RAM_OPTIONS = [8, 16, 32, 64];
export const STORAGE_OPTIONS = [256, 512, 1024, 2048];
export const CONDITIONS = ['New', 'Refurbished', 'Open Box'];

export const PAGE_SIZE = 12; // divisible by 2, 3 and 4 so grid rows stay full
export const MAX_COMPARE = 2;
