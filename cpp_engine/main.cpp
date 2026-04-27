#include <iostream>
#include <string>
#include <vector>
#include "include/json.hpp"
#include "inventory/avl_tree.cpp"
#include "shipment/max_heap.cpp"
#include "graph/dijkstra.cpp"
#include "graph/topo_sort.cpp"
#include "dp/knapsack.cpp"
#include "hashing/hash_table.cpp"

using json = nlohmann::json;

int main(int argc, char* argv[]) {
    if (argc < 3) {
        std::cerr << "Usage: engine <module> <action> <data_json>" << std::endl;
        return 1;
    }

    std::string module = argv[1];
    std::string action = argv[2];
    std::string data_str = (argc > 3) ? argv[3] : "{}";
    
    try {
        json data = json::parse(data_str);
        json response;

        if (module == "inventory") {
            static AVLTree avl;
            if (action == "add") {
                avl.insert({data["id"], data["name"], data["quantity"], data["zone"], data["value"]});
                response = {{"status", "success"}, {"tree", avl.getTreeJSON()}};
            }
        } 
        else if (module == "shipment") {
            static MaxHeap heap;
            if (action == "add") {
                heap.push({data["priority"], data["name"], data["destination"]});
                response = {{"status", "success"}, {"heap", heap.getHeapJSON()}};
            } else if (action == "pop") {
                Shipment s = heap.pop();
                response = {{"status", "success"}, {"top", {{"name", s.name}, {"priority", s.priority}}}};
            }
        }
        else if (module == "graph") {
            static Graph g;
            if (action == "route") {
                g.addEdge(data["from"], data["to"], data["weight"]);
                response = g.dijkstra(data["from"], data["to"]);
            }
        }
        else if (module == "scheduler") {
            static Scheduler s;
            if (action == "order") {
                std::vector<std::pair<int, int>> edges;
                for (auto& edge : data["edges"]) edges.push_back({edge["from"], edge["to"]});
                response = s.kahnTopoSort(data["n"], edges);
            }
        }
        else if (module == "knapsack") {
            static Knapsack ks;
            if (action == "optimize") {
                std::vector<Item> items;
                for (auto& it : data["items"]) items.push_back({it["name"], it["weight"], it["value"]});
                response = ks.solve(data["capacity"], items);
            }
        }

        std::cout << response.dump() << std::endl;
    } catch (const std::exception& e) {
        std::cout << json({{"status", "error"}, {"message", e.what()}}).dump() << std::endl;
    }

    return 0;
}
