#include <iostream>
#include <vector>
#include <queue>
#include <map>
#include <string>
#include <algorithm>

using namespace std;

typedef pair<int, string> pii;

class Graph {
    map<string, vector<pair<int, string>>> adj;

public:
    Graph() {
        // Pre-defined Warehouse Zones Map
        addEdge("A", "B", 10);
        addEdge("B", "C", 15);
        addEdge("C", "D", 20);
        addEdge("A", "C", 30);
        addEdge("B", "D", 40);
        addEdge("A", "D", 50);
    }

    void addEdge(string u, string v, int w) {
        if(u == "" || v == "") return;
        adj[u].push_back(make_pair(w, v));
        adj[v].push_back(make_pair(w, u));
    }

    nlohmann::json dijkstra(string start, string end) {
        if (adj.find(start) == adj.end() || adj.find(end) == adj.end()) {
            return {{"status", "error"}, {"message", "Zones not found in map"}};
        }

        map<string, int> dist;
        map<string, string> parent;
        
        // Traditional iterator loop for compatibility
        for (map<string, vector<pair<int, string>>>::iterator it = adj.begin(); it != adj.end(); ++it) {
            dist[it->first] = 1000000;
            parent[it->first] = "";
        }

        priority_queue<pii, vector<pii>, greater<pii>> pq;

        dist[start] = 0;
        pq.push(make_pair(0, start));

        while (!pq.empty()) {
            string u = pq.top().second;
            int d = pq.top().first;
            pq.pop();

            if (d > dist[u]) continue;

            for (size_t i = 0; i < adj[u].size(); ++i) {
                int weight = adj[u][i].first;
                string v = adj[u][i].second;

                if (dist[u] + weight < dist[v]) {
                    dist[v] = dist[u] + weight;
                    parent[v] = u;
                    pq.push(make_pair(dist[v], v));
                }
            }
        }

        if (dist[end] >= 1000000) return {{"status", "error"}, {"message", "No path found"}};

        vector<string> path;
        string curr = end;
        while (curr != "") {
            path.push_back(curr);
            if (curr == start) break;
            curr = parent[curr];
        }
        reverse(path.begin(), path.end());

        return {
            {"status", "success"},
            {"distance", dist[end]},
            {"path", path}
        };
    }
};
