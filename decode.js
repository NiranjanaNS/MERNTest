const https = require("https");
const cheerio = require("cheerio");

function decodeSecretMessage(url) {
  https
    .get(url, (response) => {
      let html = "";

      response.on("data", (chunk) => {
        html += chunk;
      });

      response.on("end", () => {
        const $ = cheerio.load(html);

        const values = [];

        $("table tr").each((index, row) => {
          const cells = $(row)
            .find("td")
            .map((i, cell) => $(cell).text().trim())
            .get();

          if (cells.length === 3) {
            values.push(cells);
          }
        });

        const points = [];
        let maxX = 0;
        let maxY = 0;

        for (let i = 1; i < values.length; i++) {
          const x = Number(values[i][0]);
          const character = values[i][1];
          const y = Number(values[i][2]);

          points.push({ x, y, character });

          if (x > maxX) maxX = x;
          if (y > maxY) maxY = y;
        }

        const grid = [];

        for (let y = 0; y <= maxY; y++) {
          grid[y] = [];

          for (let x = 0; x <= maxX; x++) {
            grid[y][x] = " ";
          }
        }

        for (const point of points) {
          grid[point.y][point.x] = point.character;
        }

        for (const row of grid) {
          console.log(row.join(""));
        }
      });
    })
    .on("error", (error) => {
      console.log(error.message);
    });
}

decodeSecretMessage(
  "https://docs.google.com/document/d/e/2PACX-1vSvM5gDlNvt7npYHhp_XfsJvuntUhq184By5xO_pA4b_gCWeXb6dM6ZxwN8rE6S4ghUsCj2VKR21oEP/pub"
);