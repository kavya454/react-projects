import axios from 'axios'

const USERS_REST_API_URL = 'http://localhost:8080/api/users';


class UserService {

    getUsers(){
        return axios.get(USERS_REST_API_URL);
    }

    getUserById(userId){
        return axios.get(USERS_REST_API_URL+"/"+userId);
    }

    updateUser(user,userId){
        return axios.post(USERS_REST_API_URL+"/"+userId,user);
    }

    saveUser(user){
        return axios.put(USERS_REST_API_URL , user);
    }

     deleteUser(userId){
         var url = USERS_REST_API_URL+"/"+userId;
         console.log(url)
        return axios.delete(url);
    }
}

export default new UserService();