
import axios from "axios";
export type OFFProduct = { code: string; product?: { product_name?: string; ingredients_text?: string; nutriments?: Record<string, any>; brands?: string } };

export async function fetchByBarcode(code: string): Promise<OFFProduct> {
  const url = `https://world.openfoodfacts.org/api/v0/product/${code}.json`;
  const { data } = await axios.get(url, { timeout: 8000 });
  return data;
}
