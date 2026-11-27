import fs from "node:fs";
import csv from "csv-parser";

// Read the complete CSV file and return all rows as an array.
export function readCSV(filePath) {
    return new Promise((resolve, reject) => {
        const results = [];

        fs.createReadStream(filePath)
            .pipe(csv())
            .on("data", row => results.push(row))
            .on("end", () => resolve(results))
            .on("error", error => reject(error));
    });
}

// Read a large CSV file one row at a time using an async generator.
// This avoids loading the entire deliveries.csv file into memory.
export async function* streamCSV(filePath) {
    const stream = fs.createReadStream(filePath).pipe(csv());

    for await (const row of stream) {
        yield row;
    }
}
