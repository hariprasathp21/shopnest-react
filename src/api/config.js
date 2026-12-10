// The place where products are loaded from.
// Right now it is a JSON file inside the "public" folder.
// When the Phase 4 backend is ready, only this line needs to change, for example:
// export const PRODUCTS_URL = "http://localhost:5000/api/products";
export const PRODUCTS_URL = import.meta.env.BASE_URL + "products.json";
