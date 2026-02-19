import os from "os";
import { execSync } from "child_process";
import path from "node:path";
import fs from "node:fs";
const username = os.userInfo().username;

const osType = os.type();

const currentDir = process.cwd();

let totalDisk = 0;
let freeDisk = 0;

try {
  if (process.platform === "win32") {
    const output = execSync(
      "wmic logicaldisk get size,freespace,caption",
    ).toString();

    const lines = output.trim().split("\n");
    const data = lines[1].trim().split(/\s+/);

    freeDisk = (Number(data[1]) / 1024 / 1024 / 1024).toFixed(2);
    totalDisk = (Number(data[2]) / 1024 / 1024 / 1024).toFixed(2);
  } else {
    const output = execSync("df -k /").toString();
    const data = output.split("\n")[1].split(/\s+/);

    totalDisk = (Number(data[1]) / 1024 / 1024).toFixed(2);
    freeDisk = (Number(data[3]) / 1024 / 1024).toFixed(2);
  }
} catch (err) {
  console.log("Disk malumotlarini olishda xatolik");
}

console.log("Foydalanuvchi nomi:", username);
console.log("Operatsion tizim:", osType);
console.log("Joriy ishchi katalog:", currentDir);
console.log("Umumiy disk hajmi (GB):", totalDisk);
console.log("Bosh disk hajmi (GB):", freeDisk);
let data = {
  username,
  osType,
  currentDir,
  totalDisk,
  freeDisk,
};
const filePath = path.resolve("./osinfo.json");

try {
  const fileData = fs.readFileSync(filePath, "utf-8");
  const parsedData = JSON.parse(fileData);
  parsedData.push(data);

  fs.writeFileSync(filePath, JSON.stringify(parsedData, null, 4), "utf-8");
} catch (err) {
  fs.writeFileSync(filePath, JSON.stringify([data], null, 4), "utf-8");
}
