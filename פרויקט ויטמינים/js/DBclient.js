class DBclient {
    getClients() {
        const clients = JSON.parse(localStorage.getItem('clients'));
        if (!clients) {
            return [];
        }
        return clients;
    }
    addClients(body) {
        let clients = this.getClients();
        clients.push(body);
        localStorage.setItem('clients', JSON.stringify(clients));
    }
}