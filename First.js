//variables
//cannot use reserved keywords
//should be meaningful
//cannot start with a number or speacial character
//cannot contain space or hyphen
//are case sensitive
//can be declared using var,let or const
//let and const are block scoped
//var is function scoped
//let can be updated but not redeclared
//const cannot be updated or redeclared
//var can be updated and redeclared(limitation)

//data types: Primitive - number,string,boolean,null,undefined,symbol,BigInt
//            Non-Primitive - Array,Function,Object



//Self practice 
// Q.1 Create a const object to store product details 

const product = {
    productName: "Parker Jotter Standard CT Ball Pen",
    productColor: "Black",
    rating: 4,
    onSale: true,
    productPrice: 270,
};

console.log(product["productColor"]);
product["productColor"]= "Blue"; //cannot update const but can update a key inside a const object
console.log(product["productColor"]); 

//Q.2 Create a const object called profile 

const profile = {
    userName: "Shruti Bhute",
    followers: 250,
    following: 327,
    posts: 11,
    ifLinkdin: true,
    ifGithub: true,
    ifFacebook: false,
    ifX: true,
    bio: "Aspiring Frontend Developer",
    accType: "Private",
};

console.log(profile);