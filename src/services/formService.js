import { promises as fs } from "fs";
import path from "path";
import { fileURLToPath } from "url";
import slugify from "slugify";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const submissionsPath = path.join(__dirname, "..", "data", "submissions.json");

const ensureFile = async () => {
  try {
    await fs.access(submissionsPath);
  } catch (error) {
    const emptyData = {
      individual: [],
      company: [],
      grove: []
    };
    await fs.mkdir(path.dirname(submissionsPath), { recursive: true });
    await fs.writeFile(submissionsPath, JSON.stringify(emptyData, null, 2), "utf-8");
  }
};

const readData = async () => {
  await ensureFile();
  const content = await fs.readFile(submissionsPath, "utf-8");
  return JSON.parse(content);
};

const writeData = async (data) => {
  await fs.writeFile(submissionsPath, JSON.stringify(data, null, 2), "utf-8");
};

const buildSubmission = (payload) => ({
  id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
  slug: slugify(payload.name || payload.company || payload.familyName || "submission", { lower: true }),
  data: payload,
  createdAt: new Date().toISOString()
});

export const saveIndividualSubmission = async (payload) => {
  const store = await readData();
  store.individual.push(buildSubmission(payload));
  await writeData(store);
};

export const saveCompanySubmission = async (payload) => {
  const store = await readData();
  store.company.push(buildSubmission(payload));
  await writeData(store);
};

export const saveGroveSubmission = async (payload) => {
  const store = await readData();
  store.grove.push(buildSubmission(payload));
  await writeData(store);
};

