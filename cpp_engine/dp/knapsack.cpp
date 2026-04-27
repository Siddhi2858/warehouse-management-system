#ifndef KNAPSACK_H
#define KNAPSACK_H

#include <vector>
#include <algorithm>
#include "../include/json.hpp"

using json = nlohmann::json;

struct Item {
    std::string name;
    int weight;
    int value;
};

class Knapsack {
public:
    json solve(int capacity, std::vector<Item> items) {
        int n = items.size();
        std::vector<std::vector<int>> dp(n + 1, std::vector<int>(capacity + 1, 0));

        for (int i = 1; i <= n; i++) {
            for (int w = 0; w <= capacity; w++) {
                if (items[i - 1].weight <= w)
                    dp[i][w] = std::max(items[i - 1].value + dp[i - 1][w - items[i - 1].weight], dp[i - 1][w]);
                else
                    dp[i][w] = dp[i - 1][w];
            }
        }

        std::vector<std::string> selectedItems;
        int w = capacity;
        for (int i = n; i > 0 && w > 0; i--) {
            if (dp[i][w] != dp[i - 1][w]) {
                selectedItems.push_back(items[i - 1].name);
                w -= items[i - 1].weight;
            }
        }

        return {
            {"maxValue", dp[n][capacity]},
            {"selectedItems", selectedItems}
        };
    }
};

#endif
