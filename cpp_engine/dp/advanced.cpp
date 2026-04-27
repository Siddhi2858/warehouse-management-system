#ifndef ADVANCED_ALGOS_H
#define ADVANCED_ALGOS_H

#include <vector>
#include <string>
#include <algorithm>
#include "../include/json.hpp"

using json = nlohmann::json;

class AdvancedAlgos {
public:
    // LCS - Used for comparing shipment versions or logs
    int lcs(std::string s1, std::string s2) {
        int m = s1.size(), n = s2.size();
        std::vector<std::vector<int>> dp(m + 1, std::vector<int>(n + 1, 0));
        for (int i = 1; i <= m; i++) {
            for (int j = 1; j <= n; j++) {
                if (s1[i - 1] == s2[j - 1]) dp[i][j] = 1 + dp[i - 1][j - 1];
                else dp[i][j] = std::max(dp[i - 1][j], dp[i][j - 1]);
            }
        }
        return dp[m][n];
    }

    // Backtracking - Warehouse Slot Allocation (Simplified N-Queens style)
    bool isSafe(std::vector<std::vector<int>>& grid, int row, int col, int N) {
        for (int i = 0; i < col; i++) if (grid[row][i]) return false;
        for (int i = row, j = col; i >= 0 && j >= 0; i--, j--) if (grid[i][j]) return false;
        for (int i = row, j = col; j >= 0 && i < N; i++, j--) if (grid[i][j]) return false;
        return true;
    }

    bool solveAllocation(std::vector<std::vector<int>>& grid, int col, int N) {
        if (col >= N) return true;
        for (int i = 0; i < N; i++) {
            if (isSafe(grid, i, col, N)) {
                grid[i][col] = 1;
                if (solveAllocation(grid, col + 1, N)) return true;
                grid[i][col] = 0;
            }
        }
        return false;
    }
};

#endif
