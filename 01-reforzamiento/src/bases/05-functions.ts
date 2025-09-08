
function greet(name: string): string {
    return `Hello ${name}`;
}

// const greet2 = (name: string): string => {
//     return `Hello ${name}`;
// }

const greet2 = (name: string) => `Hello ${name}`



const message = greet('Goku');
const message2 = greet2('Vegeta');
console.log(message, message2);

interface User {
    uid: string;
    username: string;
}

function getUser():User{
    return {
        uid: 'ABC-1234',
        username: 'John',
    };
}

const user = ()=> ({
        uid: 'ABC-1234546',
        username: 'Edwin',
    })


console.log(getUser());
console.log(user);


const myNumbers: number[] = [1,2,3,4,5,6];

// myNumbers.forEach((value) => {
//     console.log({value});
// })

myNumbers.forEach( console.log);
console.log('Iguales ');
myNumbers.forEach( (value,index, arr) => {
    console.log(value, index, arr);
});
