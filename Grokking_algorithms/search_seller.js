const graph = {
  i: ["a", "b", "c"],
  a: ["d", "e"],
  b: ["f", "e"],
  c: ["g", "seller"],
  d: [],
  e: [],
  f: [],
  g: [],
  seller: [],
};

function searchSaller(graph) {
  const queue = [...graph["i"]];
  const checked = new Set();
  while (queue.length > 0) {
    let person = queue.shift();
    if (!checked.has(person)) {
      if (person == "seller") return "The seller was found";
      queue.push(...graph[person]);
      checked.add(person)
    }
  }
  return "the seller wasn`t found";
}
console.log(searchSaller(graph));

