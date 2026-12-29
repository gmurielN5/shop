export const getCategoryPath = (category: string) =>
  `/shop/${category.toLowerCase()}`;

export const getProductPath = (category: string, id: number) =>
  `${getCategoryPath(category)}/${id}`;
