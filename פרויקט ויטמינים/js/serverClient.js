class ServerClient {
    deliverToDatabaseByMethod(method, body, enterType) {
        body = JSON.parse(body);
        switch (method) {
            case "POST":
                const vecClients = dbClient.getClients();
                let Status = 200;

                if (vecClients.some(client => client.email === body.email))
                    if (enterType === "login")
                        if (vecClients.find(client => client.email === body.email).password === body.password)
                            return { status: 200, client: JSON.stringify(vecClients.find(client => client.email === body.email)) };
                        else
                            return { status: 401, client: null, message: "סיסמא לא נכונה" };
                    else
                        return { status: 409, client: null, message: "משתמש עם אימייל זה כבר קיים במערכת" };
                else {
                    if (enterType === "login")
                        return { status: 404, client: null, message: "משתמש לא קיים במערכת" };
                    else {
                        const maxId = vecClients.reduce((max, item) => {
                            return item.id > max ? item.id : max;
                        }, 0);
                        body.id = maxId + 1;
                        dbClient.addClients(body);
                        return { status: 200, client: JSON.stringify(body) };
                    }
                }

            case "GET":
                let _vecClients = dbClient.getClients();
                return { status: 200, client: JSON.stringify(_vecClients) };
            default:
                return { status: 404, client: null, message: "שיטה לא נתמכת" };
        }
    }
}