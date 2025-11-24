import axios from 'axios';
import {User} from '../types';

const BASE_URL= 'https://jsonplaceholder.typicode.com/users'

export async function getUsers():Promise<User[]>{
    const resp=await axios.get<User[]>(BASE_URL);
    return resp.data;
}

export async function getUser(id:number):Promise<User>{
    const resp=await axios.get<User>('${BASE_URL}/${id}');
    return resp.data;
}


