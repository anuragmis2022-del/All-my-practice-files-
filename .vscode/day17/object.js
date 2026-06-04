
// const obj={
//     name: "Anurag", age:20, isPresent: true , 
//     sayHi:()=>{
//         console.log("Hi");
        
//     }, 
//     solve : {
//         city: "delhi ", 
//         country: "India "

//     }   
//     } 
// // //   console.log(obj.solve.city)
// // if (!obj.hasOwnProperty())
// // {
// //     obj.designation="Sales manager  "
// // }
// // console.log(obj);

 
//how to return so many answers at one go using objects 

// let arr=[0,-1,-3,-4,0,0,1,2,3,45,67,8,9,9,0]

// function solve(arr)
// {    
//     let zero=0, pos=0, neg=0
//     for (let item of arr)
//     {
// if (item==0) zero++
// else if (item >0) pos++
// else if (item <0) neg++
    
// }
// // const obj={}
// // obj.zerocount=zero, 
// // obj.positivecount = pos, 
// // obj.negativecount= neg   
  
//   return {zero, pos,neg}

// } 
// let ans =solve(arr)
// // console.log("Zerocount ", ans.zerocount)
// // console.log("Positivecount  ", ans.positivecount)
// console.log(ans);


// let name = "Anuuuuuuuu", age=25, ispresent= true
// const obj={name, age, ispresent}
// console.log(obj);


//str having uppercase and lowercase letters , count and return the no of upp. and low. alphabets 


// str="bdfjdhfbbjbLKJLRJGLRGLJG"
// let uppercount=0,lowercount=0 
// function count(str)
// {

//     for (let item of str)
//     {
//         if (item.toUpperCase()==item) uppercount++
//         else if(item.toLowerCase()==item) lowercount++

            
//     }
//     return {uppercount,lowercount}
// }
// console.log(count(str));


// // FREQUENCY OF THE ALPHABET 


//  let str="sadddjjeroondsnvmddslkjlsk"

//  function countfreq(str)
//  {
// const ans={}

//     for (let item of str)
//     {
//         if (ans.hasOwnProperty(item)) //1
//         {
// ans[item]=ans[item]+1 //2
//         }
//         else 
//         {
//             ans[item]=1
//         }
//     }
//     return ans
//  }
// console.log(countfreq(str));

// let arr=[1,2,3,5,6,7,8,9]
// let arr2= arr.map((item)=>
//     {
//     return item 
// })
// console.log(arr2);



// // LINEAR SEARCH THORUGH FUNCTIONS 

// function linearsearch(arr, target)
// {
//     let ans=-1
//     for (let i =0;i<=arr.length; i++)
//     {
//         if (arr[i]==target )
//         {
//             ans= i
//             break
//         }
//     }
//     return ans
// }
// console.log(linearsearch(arr[1,2,3,45,4,56,74,7], 2))


function findobject(arr, targetid)
{

//     for (let item of arr)
//     {
//         if (item.id==targetid)
//     {
// return item 
//     }
// }
// return {}




// for( let i=0; i<arr.length; i++)
// {
//     if (arr[i].id==targetid)
//     {
//         return arr[i]
//     }
// }
// return {}


// }

// const user = [
//     { id: 1, name: "Aman"}, 
//      { id: 2, name: "Ayush"}, 
//      { id: 3, name: "Shubham"}, 
//      { id: 4, name: "Neha"}, 
// ];
// console.log(findobject(user,3))
    

// make a function and return  name accoding to the respective city 

// function findobject(arr, targetid)
// {let ans=[]
//     for (let item of arr)
//     {
//         if (item.city == targetid)
//         {
//             ans.item=arr
//         }
        
        
        
        
        
//         }
// const user = [
//     { id: 1, name: "Aman", city: "Delhi "}, 
//      { id: 2, name: "Ayush", city:"ahmedabad "}, 
//      { id: 3, name: "Shubham", city: "Delhi "}, 
//      { id: 4, name: "Neha", city: "Delhi "}, 
// ];
// console.log(findobject(user,))
    


// function phone(arr)
// {
// for (let item of arr)
// {
//     if (item.price>50000)
//     {
//         return item.name
//     }
// }

// }

// const products= [
//   { id: 1, name: "Mouse", price: 500 },
//   { id: 2, name: "Keyboard", price: 1500 },
//   { id: 3, name: "Monitor", price: 12000 },
//   { id: 4, name: "iPhone", price: 80000 },
//   { id: 5, name: "Laptop", price: 65000 },
//   { id: 6, name: "Tablet", price: 20000 }
// ];

// console.log(phone(products))



// function identity(arr)
// {

//     for (let item of arr)
//     {
//         if ( item.age>25) && ( item. city == "Delhi")
//     }

// }

// const users = [
//  {id:1, name:"Aman", age:22, city:"Delhi"},
//  {id:2, name:"Riya", age:28, city:"Mumbai"},
//  {id:3, name:"Karan", age:30, city:"Delhi"}
// ];

// console.log(identity(users));



// function identity(arr)
// {
// let ans =[], i
//     for ( i=0;i<=arr.length; i++)
//     {
//         if (arr[i].category=="electronics")
//         {
//           ans.push(i)
//         }
//     }
// return ans[length-1]





//     }

// }

// const items = [
//  {id:1, name:"TV", category:"electronics"},
//  {id:2, name:"Shirt", category:"clothing"},
//  {id:3, name:"Phone", category:"electronics"},
//  {id:4, name:"Laptop", category:"electronics"}
// ];

// console.log(identity(items));


function identity(arr)
{
    let cheap=arr[0].price, expensive=0,sum=0, avg=0
    for ( let item of arr)
    {
if ()
    }




    }




    
}

}

const products = [
  { id: 1, name: "iPhone", price: 80000 },
  { id: 2, name: "Laptop", price: 65000 },
  { id: 3, name: "Headphones", price: 3000 },
  { id: 4, name: "Monitor", price: 12000 },
  { id: 5, name: "Keyboard", price: 2000 },
  { id: 6, name: "Smart Watch", price: 15000 }
];
console.log(identity(items));
