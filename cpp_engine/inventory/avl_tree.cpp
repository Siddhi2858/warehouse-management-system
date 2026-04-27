#ifndef AVL_TREE_H
#define AVL_TREE_H

#include <algorithm>
#include <vector>
#include "../include/json.hpp"

using json = nlohmann::json;

struct Product {
    int id;
    std::string name;
    int quantity;
    std::string zone;
    double value;
};

struct AVLNode {
    Product data;
    AVLNode *left, *right;
    int height;
    AVLNode(Product p) : data(p), left(nullptr), right(nullptr), height(1) {}
};

class AVLTree {
private:
    AVLNode* root = nullptr;

    int height(AVLNode* n) { return n ? n->height : 0; }
    int getBalance(AVLNode* n) { return n ? height(n->left) - height(n->right) : 0; }

    AVLNode* rightRotate(AVLNode* y) {
        AVLNode* x = y->left;
        AVLNode* T2 = x->right;
        x->right = y;
        y->left = T2;
        y->height = std::max(height(y->left), height(y->right)) + 1;
        x->height = std::max(height(x->left), height(x->right)) + 1;
        return x;
    }

    AVLNode* leftRotate(AVLNode* x) {
        AVLNode* y = x->right;
        AVLNode* T2 = y->left;
        y->left = x;
        x->right = T2;
        x->height = std::max(height(x->left), height(x->right)) + 1;
        y->height = std::max(height(y->left), height(y->right)) + 1;
        return y;
    }

    AVLNode* insert(AVLNode* node, Product p) {
        if (!node) return new AVLNode(p);
        if (p.id < node->data.id) node->left = insert(node->left, p);
        else if (p.id > node->data.id) node->right = insert(node->right, p);
        else return node;

        node->height = 1 + std::max(height(node->left), height(node->right));
        int balance = getBalance(node);

        if (balance > 1 && p.id < node->left->data.id) return rightRotate(node);
        if (balance < -1 && p.id > node->right->data.id) return leftRotate(node);
        if (balance > 1 && p.id > node->left->data.id) {
            node->left = leftRotate(node->left);
            return rightRotate(node);
        }
        if (balance < -1 && p.id < node->right->data.id) {
            node->right = rightRotate(node->right);
            return leftRotate(node);
        }
        return node;
    }

    json serializeNode(AVLNode* node) {
        if (!node) return nullptr;
        return {
            {"id", node->data.id},
            {"name", node->data.name},
            {"height", node->height},
            {"left", serializeNode(node->left)},
            {"right", serializeNode(node->right)}
        };
    }

public:
    void insert(Product p) { root = insert(root, p); }
    json getTreeJSON() { return serializeNode(root); }
};

#endif
