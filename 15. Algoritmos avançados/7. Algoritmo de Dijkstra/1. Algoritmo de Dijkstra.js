// O grafo
const graph = {};
graph.start = {};
graph.start.a = 6;
graph.start.b = 2;

graph.a = {};
graph.a.fim = 1;

graph.b = {};
graph.b.a = 3;
graph.b.fim = 5;

graph.fim = {};

// A tabela de custos
const costs = {};
costs.a = 6;
costs.b = 2;
costs.fim = Infinity;

// A tabelas pais
const parents = {};
parents.a = "start";
parents.b = "start";
parents.fim = null;

let processed = [];

/**
 * Encontrar o menor nodo
 * @param {Object} itCosts Tabela Hash
 * @returns {(string|null)} O menor nodo
 */

const findLowestCostNode = itCosts => {
  let lowestCost = Infinity;
  let lowestCostNode = null;

  Object.keys(itCosts).forEach(node => {
    const cost = itCosts[node];
    // Se este for o menor custo até o agora e ainda não foi processado...
    if (cost < lowestCost && !processed.includes(node)) {
      // ... defina-o para o nodo de menor custo.
      lowestCost = cost;
      lowestCostNode = node;
    }
  });
  return lowestCostNode;
};

let node = findLowestCostNode(costs);

while (node !== null) {
  const cost = costs[node];
  // Percorra todos os vizinhos dete nodo
  const neighbors = graph[node];
  Object.keys(neighbors).forEach(n => {
    const newCost = cost + neighbors[n];
    // Se tiver menor custo chegar a esse vizinho passando por este nodo
    if (costs[n] > newCost) {
      // ... atualize os custos para este nodo
      costs[n] = newCost;
      // Este nodo se torna o nov pai para seu vizinho.
      parents[n] = node;
    }
  });

  // Marque o nodo como processado
  processed.push(node);

  // Encontre o próximo nodo para processar e rode
  node = findLowestCostNode(costs);
}

console.log("Cost from the start to each node:");
console.log(costs); // Resultado: { a: 5, b: 2, fim: 6 }