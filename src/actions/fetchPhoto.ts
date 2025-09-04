'use server';
export const fetchPhoto = async () => {
  const response = await fetch('https://fakestoreapiserver.reactbd.org/api/photos?page=1&perPage=10');
  console.log({response})
  if (!response.ok) {
    throw new Error('Failed to fetch photo');
  }
  return response.json();
};