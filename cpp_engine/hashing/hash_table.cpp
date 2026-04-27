#ifndef HASH_TABLE_H
#define HASH_TABLE_H

#include <vector>
#include <list>
#include <string>
#include "../include/json.hpp"

using json = nlohmann::json;

class HashTable {
private:
    int buckets;
    std::vector<std::list<std::pair<int, std::string>>> table;

    int hashFunction(int key) { return key % buckets; }

public:
    HashTable(int b) : buckets(b) { table.resize(buckets); }

    void insert(int key, std::string value) {
        int idx = hashFunction(key);
        table[idx].push_back({key, value});
    }

    json getJSON() {
        json j = json::object();
        for (int i = 0; i < buckets; i++) {
            json bucket = json::array();
            for (auto const& pair : table[i]) {
                bucket.push_back({{"key", pair.first}, {"value", pair.second}});
            }
            j[std::to_string(i)] = bucket;
        }
        return j;
    }
};

#endif
