class UserStorage {
    constructor() {
        this.storage = {};
        this.id = 1;
    }
    
    addUser({ firstName, lastName, email, bio }) {
        const id = this.id;
        this.storage[id] = {
            id,
            firstName,
            lastName,
            email,
            bio,
            
        };
        this.id++;
    };

    getUserByEmail(email) {
        const users = Object.values(this.storage);
        return users.find((user) => user.email === email);
    }
  


    getUsers() {
        return Object.values(this.storage);
    
    }

    getUser(id) {
        return this.storage[id];
    
    }

    updateUser(id, {firstName, lastName, email}){
        this.storage[id] = {
            id,
            firstName,
            lastName,
            email,
        };

    }

    deleteUser(id) {
        delete this.storage[id];
    
    
    }

    searchUsers(query) {
    
        const lowerCaseQuery = (query || '').toLowerCase(); 

        return Object.values(this.storage).filter((user) => {
            const firstName = (user.firstName || '').toLowerCase();
            const lastName = (user.lastName || '').toLowerCase();
            const email = (user.email || '').toLowerCase();

            return (
                firstName.includes(lowerCaseQuery) ||
                lastName.includes(lowerCaseQuery) ||
                email.includes(lowerCaseQuery) ||
                user.id.toString().includes(lowerCaseQuery)
            );
        });
    }
}

module.exports = new UserStorage();