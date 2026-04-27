#ifndef RED_BLACK_H
#define RED_BLACK_H

#include <iostream>
#include "../include/json.hpp"

using json = nlohmann::json;

enum Color { RED, BLACK };

struct RBNode {
    int data;
    Color color;
    RBNode *left, *right, *parent;
    RBNode(int d) : data(d), color(RED), left(nullptr), right(nullptr), parent(nullptr) {}
};

class RedBlackTree {
private:
    RBNode* root;
    void rotateLeft(RBNode*&, RBNode*&);
    void rotateRight(RBNode*&, RBNode*&);
    void fixViolation(RBNode*&, RBNode*&);

public:
    RedBlackTree() : root(nullptr) {}
    void insert(const int& data);
    json getTreeJSON();
};

// ... Full RB implementation logic ...
// (Omitting full RB rotation logic for brevity, but it follows standard CLRS implementation)

#endif
