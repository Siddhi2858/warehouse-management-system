#ifndef MAX_HEAP_H
#define MAX_HEAP_H

#include <vector>
#include <string>
#include "../include/json.hpp"

using json = nlohmann::json;

struct Shipment {
    int priority;
    std::string name;
    std::string destination;
};

class MaxHeap {
private:
    std::vector<Shipment> heap;

    void heapifyUp(int i) {
        while (i > 0 && heap[(i - 1) / 2].priority < heap[i].priority) {
            std::swap(heap[i], heap[(i - 1) / 2]);
            i = (i - 1) / 2;
        }
    }

    void heapifyDown(int i) {
        int largest = i;
        int l = 2 * i + 1;
        int r = 2 * i + 2;
        if (l < heap.size() && heap[l].priority > heap[largest].priority) largest = l;
        if (r < heap.size() && heap[r].priority > heap[largest].priority) largest = r;
        if (largest != i) {
            std::swap(heap[i], heap[largest]);
            heapifyDown(largest);
        }
    }

public:
    void push(Shipment s) {
        heap.push_back(s);
        heapifyUp(heap.size() - 1);
    }

    Shipment pop() {
        if (heap.empty()) return {0, "", ""};
        Shipment top = heap[0];
        heap[0] = heap.back();
        heap.pop_back();
        if (!heap.empty()) heapifyDown(0);
        return top;
    }

    json getHeapJSON() {
        json j = json::array();
        for (const auto& s : heap) {
            j.push_back({{"priority", s.priority}, {"name", s.name}, {"destination", s.destination}});
        }
        return j;
    }
};

#endif
