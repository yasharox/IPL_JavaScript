import path from "node:path";
import { fileURLToPath } from "node:url";

import Match from "../models/Match.js";
import Delivery from "../models/Delivery.js";
import { readCSV, streamCSV } from "../utils/csvReader.js";

const currentDirectory = path.dirname(fileURLToPath(import.meta.url));
const projectRoot = path.resolve(currentDirectory, "../../");

export default class IPLRepository {
    constructor() {
        this.matchesPath = path.join(projectRoot, "data", "matches.csv");
        this.deliveriesPath = path.join(projectRoot, "data", "deliveries.csv");
    }

    async getMatches() {
        const rows = await readCSV(this.matchesPath);
        return rows.map(row => new Match(row));
    }

    async *getDeliveries() {
        for await (const row of streamCSV(this.deliveriesPath)) {
            yield new Delivery(row);
        }
    }
}
