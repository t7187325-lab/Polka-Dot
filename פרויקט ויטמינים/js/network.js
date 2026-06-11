class Network {

    deliverToServer(method, body, url, _onReadyStateChange) {
        this.drop = 0;
        let Status;
        let responseText;
        let result;
        let Message;
        let idx = url.indexOf("/");
        const category = url.substring(idx + 1);

        if (!url.startsWith("api/")) {
            Status = 404;
            Message = "url שגוי";
        }
        else
            if (Math.random() * 100 >= this.drop) {
                if (category.startsWith("clients")) {
                    idx = category.indexOf("/");
                    const enterType = category.substring(idx + 1);
                    result = serverClient.deliverToDatabaseByMethod(method, body, enterType)
                    const { status, client, message } = result;
                    Status = status;
                    Message = message;
                    responseText = client;
                }
                else if (category.startsWith("products")) {
                    idx = category.indexOf("/");
                    const currentUserID = category.substring(idx + 1);
                    result = serverProduct.deliverToDatabaseByMethod(method, body, currentUserID)
                    const { status, vecProduct, message } = result;
                    Status = status;
                    responseText = vecProduct;
                    Message = message;
                }
            }
            else {
                Status = 500;
                Message = 'שגיאה פנימית בשרת';
            }

        const delay = Math.random() * (1000 - 500) + 500;
        setTimeout(() => {
            _onReadyStateChange()
        }, delay);
        return { _status: Status, _readyState: 4, _responseText: responseText, _message: Message };
    }

}