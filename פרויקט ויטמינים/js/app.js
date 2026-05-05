function begin() {
    network = new Network();
    serverProduct = new ServerProduct();
    serverClient = new ServerClient();
    dbProduct = new DBproduct();
    dbClient = new DBclient();

    window.onpopstate = function (event) {
        const state = event.state;
        if (!state || state.page === "login") {
            login(false);
        } else if (state.page === "signUp") {
            signUp(false);
        } else if (state.page === "main") {
            startApp(false);
        }
    };
    if (localStorage.getItem('currentUser') === null) {
        login()
    }
    else
        startApp()
}

function FXMLSend(method, url, data, func) {
    try {
        const xhttp = new FXMLHttps();
        xhttp.onReadyStateChange = function () {
            if (this.readyState == 4)
                if (this.status === 200)
                    func(this.responseText);
                else
                    alert(this.message);
        }
        xhttp.open(method, url);
        xhttp.send(data);
    }
    catch (error) {
        alert(error);
        return;
    }
}

let currentUser = null;
function startApp(push = true) {
    const tept = document.getElementById('productBody');
    const clone = tept.content.cloneNode(true);
    document.getElementById('content').innerHTML = '';
    document.getElementById('content').appendChild(clone);

    if (history.state?.page !== "main")
        history.pushState({ page: "main" }, '', '');

    const thisUser = JSON.parse(localStorage.getItem('currentUser'));
    currentUser = new Client(thisUser.name, thisUser.email, thisUser.password, thisUser.id);
    document.getElementById('userWelcome').innerText = `שלום ${thisUser.name}!`;
    currentUser.showAllProducts()
    document.getElementById('addNewProduct').addEventListener('click', addNewProduct)
    document.getElementById('searchProduct').addEventListener('input', (e) => {
        const searchTerm = e.target.value.toLowerCase();
        const products = document.querySelectorAll('#products li');
        products.forEach(product => {
            const productName = product.querySelector('h4').textContent.toLowerCase();
            product.style.display = productName.includes(searchTerm) ? 'block' : 'none';
        });
    });
    document.getElementById('logOut').addEventListener('click', () => {
        localStorage.removeItem('currentUser');
        history.replaceState(null, '', '');
        login();
    });
}

function addNewProduct() {
    const tept = document.getElementById('newProduct');
    const clone = tept.content.cloneNode(true);
    document.getElementById('newProductDiv').appendChild(clone);
    document.getElementById('closeProductForm').addEventListener('click', () => {
        document.getElementById('newProductDiv').innerHTML = '';
    })
    document.getElementById('addProduct').addEventListener('click', () => { currentUser.addProduct() })
}

function showProducts(product, user, isNewProduct = false) {
    const products = document.getElementById('products');
    if (products.innerHTML.includes('אין מוצרים להצגה')) {
        products.innerHTML = '';
    }
    const li = document.createElement('li');
    const productDiv = document.createElement('div');
    const productName = document.createElement('h4');
    productName.innerText = product.name;
    const amountTitle = document.createElement('h4');
    amountTitle.innerText = "כמות: " + product.amount;
    const deleteProduct = document.createElement('button');
    deleteProduct.innerText = "מחק מוצר";
    deleteProduct.addEventListener('click', () => { user.deleteProduct(product) })
    const updateProductBtn = document.createElement('button');
    updateProductBtn.innerText = "עדכן מוצר";
    updateProductBtn.addEventListener('click', () => { user.updateProduct(product) })
    productDiv.appendChild(productName);
    productDiv.appendChild(amountTitle);
    productDiv.appendChild(deleteProduct);
    productDiv.appendChild(updateProductBtn);
    li.appendChild(productDiv);
    products.appendChild(li);

    if (isNewProduct) {
        setTimeout(() => {
            li.scrollIntoView({ behavior: 'smooth', block: 'center' });
        }, 100);
    }
}

window.onload = begin;
