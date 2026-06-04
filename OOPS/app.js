

function Person(n,a,c)
{
    this.name=n
    this.age=a
    this.city=c
}

let p1=new Person("s", 12,"lko")
let p2= new Person("a", 10, "delhi")

console.log(p1,p2)













class Car{
    constructor(n="", a="", c="")
    {
        this.name=n
        this.age=a
        this.city=c
    }


tellAboutCars()
{
    console.log(this.age, this.name, this.city);
    
}
}
let p1=new Car("s", 12,"lko")
let p2= new Car("a", 10, "delhi")

console.log(p1,p2)




