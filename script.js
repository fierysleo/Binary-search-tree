function Tree(){
    this.root = null;

    this.insert = function(value){
        var newNode = { value: value, left: null, right: null };
        if(this.root === null){
            this.root = newNode;
            return;
        }
        var current = this.root;
        while(true){
            if(value < current.value){
                if(current.left === null){
                    current.left = newNode;
                    return;
                }
                current = current.left;
            } else {
                if(current.right === null){
                    current.right = newNode;
                    return;
                }
                current = current.right;
            }
        }
    }

    this.delete = function(value){
        const deleteNode = (node, value) => {
            if(node === null) return null;
            if(value < node.value){
                node.left = deleteNode(node.left, value);
                return node;
            } else if(value > node.value){
                node.right = deleteNode(node.right, value);
                return node;
            } else {
                if(node.left === null && node.right === null){
                    return null;
                }
                if(node.left === null){
                    return node.right;
                }
                if(node.right === null){
                    return node.left;
                }
                let minLargerNode = node.right;
                while(minLargerNode.left !== null){
                    minLargerNode = minLargerNode.left;
                }
                node.value = minLargerNode.value;
                node.right = deleteNode(node.right, minLargerNode.value);
                return node;
            }
        }
}
    this.search = function(value){
        var current = this.root;
        while(current !== null){
            if(value === current.value){
                return true;
            }
            if(value < current.value){
                current = current.left;
            } else {
                current = current.right;
            }
        }
        return false;
    }
    this.find = function(value){
        var current = this.root;
        while(current !== null){
            if(value === current.value){
                return current;
                
            }
            if(value < current.value){
                current = current.left;
            } else {
                current = current.right;
            }
        }
        return null;
    }
    this.levelOrder = function(callback){
        var result = [];
        var queue = [];
        if(this.root !== null){
            queue.push(this.root);
        }
        while(queue.length > 0){
            var current = queue.shift();
            if(callback){
                callback(current);
            } else {
                result.push(current.value);
            }
            if(current.left !== null){
                queue.push(current.left);
            }
            if(current.right !== null){
                queue.push(current.right);
            }
        }
        if(!callback){
            return result;
        }
    }

    height = function(node = this.root) {
        if (node === null) {
            return -1;
        }
        const leftHeight = this.height(node.left);
        const rightHeight = this.height(node.right);
        return Math.max(leftHeight, rightHeight) + 1;
    }

    depth = function(node) {
        let depth = 0;
        let current = this.root;
        while (current !== null) {
            if (node.value === current.value) {
                return depth;
            }
            if (node.value < current.value) {
                current = current.left;
            } else {
                current = current.right;
            }
            depth++;
        }
        return -1; 
    }
}

const buildTreeFromArray = (arr) => {
    const tree = new Tree();
    arr.forEach(value => tree.insert(value));
    return tree;
}

function insertValue(value) {
    bst.insert(value);

    return bst;
}

function deleteValue(value) {
    bst.delete(value);
    return bst;
}

function searchValue(value) {
    return bst.search(value);
}

function findValue(value) {
    return bst.find(value);
}

function levelOrderTraversal(callback) {
    return bst.levelOrder(callback);
}

function height(node) {
    return bst.height(node);
}

function depth(node) {
    return bst.depth(node);
}


const values = [7, 3, 9, 1, 5, 8, 10];
const bst = buildTreeFromArray(values);
insertValue(6);
deleteValue(3);


console.log(bst);
console.log(searchValue(5));
console.log(findValue(8));

console.log(levelOrderTraversal());

console.log(height(bst.root.left));




