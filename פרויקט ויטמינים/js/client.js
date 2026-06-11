class Client {
    constructor(_name, _email, _password, _id) {
        this.name = _name;
        this.email = _email;
        this.password = _password;
        this.id = _id;
    }

    addProduct() {
        const productName = document.getElementById('productName').value;
        let productAmount = document.getElementById('productAmount').value;
        productAmount = Number(productAmount);
        if (!(productName && productAmount)) {
            alert('Please fill in all fields.');
            return;
        }
        const product = new Product(productName, productAmount);
        document.getElementById('newProductDiv').innerHTML = '';
       
        FXMLSend("POST", `api/products/${this.id}`, JSON.stringify(product), () => {
            showProducts(product, this, true)
        })
     
    }

    deleteProduct(product) {
        const template = document.getElementById('deleteConfirm');
        const clone = template.content.cloneNode(true);
        document.getElementById('deleteDiv').appendChild(clone);
        document.getElementById('productToDelete').innerText = product.name;
        
        document.getElementById('confirmDelete').addEventListener('click', () => {
            FXMLSend("DELETE", `api/products/${this.id}`, JSON.stringify(product), () => {
                this.showAllProducts();
            });
            document.getElementById('deleteDiv').innerHTML = '';
        });
        
        document.getElementById('cancelDelete').addEventListener('click', () => {
            document.getElementById('deleteDiv').innerHTML = '';
        });
    }

    updateProduct(product) {
        const tept = document.getElementById('updateProduct');
        const clone = tept.content.cloneNode(true);
        document.getElementById('updateDiv').appendChild(clone);
        document.getElementById('closeUpdateForm').addEventListener('click', () => {
            document.getElementById('updateDiv').innerHTML = '';
        });
        document.getElementById('updateBTN').addEventListener('click', () => {
            const productAmount = document.getElementById('updateAmount').value;
            if (!productAmount) {
                alert('יש למלא את כל השדות.');
                return;
            }

            let newAmount = parseInt(product.amount);
            const addRadio = document.getElementById('addRadio');

            if (addRadio.checked) {
                newAmount += Number(productAmount);
            } else if (subtractRadio.checked) {
                newAmount -= Number(productAmount);
                if (newAmount < 0) {
                    alert('לא ניתן להוריד כמות למוצר מתחת לאפס');
                    return;
                }
            }
            else {
                alert('יש לבחור אם להוסיף או להפחית');
                return;
            }

            document.getElementById('updateDiv').innerHTML = '';
            const updatedProduct = new Product(product.name, newAmount);
            FXMLSend("PUT", `api/products/${this.id}`, JSON.stringify(updatedProduct), () => {
                this.showAllProducts();
            });
        });
    }

    showAllProducts() {
        document.getElementById('products').innerHTML = '';
        FXMLSend("GET", `api/products/${this.id}`, null, (responseText) => {
            const vecProducts = JSON.parse(responseText)
            if (vecProducts.length === 0) {
                document.getElementById('products').innerHTML = '<h3>אין מוצרים להצגה</h3>';
                return;
            }
            if (vecProducts!=null) {
                vecProducts.forEach(product => {
                showProducts(product, this);
              });
            }
        });
    }
}