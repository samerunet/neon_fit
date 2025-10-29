
import axios from "axios";
export type Exercise = { id: number; name: string; description: string };

export async function getExercises(limit=10): Promise<Exercise[]> {
  const { data } = await axios.get(`https://wger.de/api/v2/exercise/?language=2&limit=${limit}`);
  return data.results.map((e:any) => ({ id: e.id, name: e.name, description: e.description }));
}
