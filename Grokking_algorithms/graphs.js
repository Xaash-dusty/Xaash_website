const graph = {
  start: {
    A: 6,
    B: 2,
  },

  A: {
    end: 1,
  },

  B: {
    A: 3,
    end: 5,
  },

  end: {},
};

const costs = {
  A: 6,
  B: 2,
  end: Infinity,
};

const parents = {
  A: "start",
  B: "start",
  end: null,
};

const processed = new Set();

function findLeastCostNode(costs) {
  let leastCost = Infinity;
  let result = null;
  for (const prop in costs) {
    if (processed.has(prop)) continue;
    const cost = costs[prop];
    if (cost < leastCost) {
      leastCost = cost;
      result = prop;
    }
  }
  return result;
}

let node = findLeastCostNode(costs);
// console.log(node);
while (node) {
  let cost = costs[node];
  let neighbours = graph[node];
  console.log(
    `${"_".repeat(50)}\nСтоимости = ${JSON.stringify(costs)}\nРодители = ${JSON.stringify(parents)}\nСоседи = ${JSON.stringify(neighbours)}\n\nУзел = ${node}\nСтоимость = ${cost}\n`,
  );
  for (const neighbour in neighbours) {
    console.log("_".repeat(20));
    console.log(`Текущий сосед = ${neighbour}`);
    const newCost = cost + neighbours[neighbour];
    console.log(`Новая стоимость = ${newCost}`);
    if (newCost < costs[neighbour]) {
      costs[neighbour] = newCost;
      parents[neighbour] = node;
      console.log(
        `Стоимость изменена!\nТекущие стоимости = ${JSON.stringify(costs)}\nТекущие родители = ${JSON.stringify(parents)}`,
      );
    }
  }
  processed.add(node);
  node = findLeastCostNode(costs);
}

// Восстановление пути
const path = ["end"];
let parent = parents["end"];

while (parent) {
  path.unshift(parent); // Добавляем родителя в НАЧАЛО массива
  parent = parents[parent]; // Шагаем к следующему родителю выше по цепочке
}

console.log(`\n\n\nTotal cost: ${costs["end"]}\nPath: ${path.join(" => ")}`);
