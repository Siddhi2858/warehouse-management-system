#ifndef TOPO_SORT_H
#define TOPO_SORT_H

#include <vector>
#include <queue>
#include <map>
#include "../include/json.hpp"

using json = nlohmann::json;

class Scheduler {
public:
    json kahnTopoSort(int n, std::vector<std::pair<int, int>> edges) {
        std::vector<int> inDegree(n + 1, 0);
        std::vector<std::vector<int>> adj(n + 1);
        for (auto& edge : edges) {
            adj[edge.first].push_back(edge.second);
            inDegree[edge.second]++;
        }

        std::queue<int> q;
        for (int i = 1; i <= n; i++) if (inDegree[i] == 0) q.push(i);

        std::vector<int> order;
        while (!q.empty()) {
            int u = q.front(); q.pop();
            order.push_back(u);
            for (int v : adj[u]) {
                if (--inDegree[v] == 0) q.push(v);
            }
        }

        if (order.size() != n) return {{"status", "error"}, {"message", "Cycle detected"}};
        return {{"status", "success"}, {"order", order}};
    }
};

#endif
