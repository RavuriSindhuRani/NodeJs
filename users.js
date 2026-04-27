var users = [
    {
        username:"madhu",
        password:"mad123",
        email:"madhu@gmail.com",
        phonenumber:6300842928,
        role:"user"

    },
    {
        username:"sindhu",
        password:"sin123",
        email:"sindhu@gmail.com",
        phonenumber:9849900857,
        role:"user"


    },
    {
        username:"vinay",
        password:"vin123",
        email:"vinay@gmail.com",
        phonenumber:7382170396,
        role:"user"

    },
    {
        username:"sudheer",
        password:"sud123",
        email:"sudheer@gmail.com",
        phonenumber:8886784645,
        role:"admin"

    }
]

function getUsers(){
    return users;
}

module.exports = {getUsers};