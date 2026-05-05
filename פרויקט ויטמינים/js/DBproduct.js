class DBproduct {
    addProduct(id, body) {
        let products = JSON.parse(localStorage.getItem("products"));
        if (products === null) {
            products = [];
        }

        products.forEach(product => {
            if (product.id == id)
                product.vecProducts.push(body);
        });
        localStorage.setItem("products", JSON.stringify(products));
    }

    getProducts(id) {
        let products = JSON.parse(localStorage.getItem("products"));
        if (products === null) {
            products = [];
        }
        
        let vecProduct = null;
        products.forEach(product => {
            if (product.id == id) {
                vecProduct = product.vecProducts;
                return;
            }
        });
        
        if (vecProduct === null) {
            vecProduct = [];
            products.push({ id: id, vecProducts: vecProduct });
            localStorage.setItem("products", JSON.stringify(products));
        }
        return vecProduct;
    }

    updateProduct(id, body) {
        let products = JSON.parse(localStorage.getItem("products"));
        if (products != null) {
            products.forEach(product => {
                if (product.id == id) {
                    if (vecProducts != null) {
                        product.vecProducts.forEach(p => {
                            if (p.name === body.name) {
                                p.amount = body.amount;
                            }
                        });
                    }
                }
            });
            localStorage.setItem("products", JSON.stringify(products));
        }
    }

    deleteProduct(id, body) {
        let products = JSON.parse(localStorage.getItem("products"));
        if (products != null) {
            products.forEach(product => {
                if (product.id == id) {
                    product.vecProducts = product.vecProducts.filter(p => p.name !== body.name);
                }
            });
            localStorage.setItem("products", JSON.stringify(products));
        }
    }
}