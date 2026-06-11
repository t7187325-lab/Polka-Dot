class FXMLHttps {

    open(method, url) {
        this.method = method;
        this.url = url;
        this.readyState = undefined;
    }

    send(body) {
        let result;
        result = network.deliverToServer(this.method, body, this.url, () => { this.onReadyStateChange() });
        const { _status, _readyState, _responseText, _message } = result;
        this.status = _status;
        this.readyState = _readyState;
        this.responseText = _responseText;
        this.message = _message
    }

}


