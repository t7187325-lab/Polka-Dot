class ServerProduct {
   deliverToDatabaseByMethod(method, body, id) {
      body = JSON.parse(body);
      switch (method) {
         case "POST":
            const vecProduct = dbProduct.getProducts(id);
            console.log(vecProduct)
            let Status = 200;
            let Message;
            if (vecProduct.some(product => product.name === body.name)) {
               Status = 409;
               Message = "מוצר עם שם זה כבר קיים במערכת";
            }
            if (Status === 200)
               dbProduct.addProduct(id, body);
            return { status: Status, vecProduct: null, message: Message };
         case "GET":
            let _vecProduct = dbProduct.getProducts(id);
            return { status: 200, vecProduct: JSON.stringify(_vecProduct) };
         case "PUT":
            dbProduct.updateProduct(id, body);
            return { status: 200 };
         case "DELETE":
            dbProduct.deleteProduct(id, body);
            return { status: 200 };
         default:
            return { status: 404, vecProduct: null, message: "שיטה לא נתמכת" };
      }
   }
}