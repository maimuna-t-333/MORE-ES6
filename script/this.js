// const Person={
    
//     name:'rumaisa',
//     action:function(){
//         console.log(this.name)
// }
// }

// Person.action();


class Person{
    #status
    constructor(name,age,status){
        this.name=name;
        this.age=age;
        this.#status=status;

    }

    sleep(){
        console.log(`${this.name} sleep at 10pm`)
    }
    action(){
        console.log(this.#status)
    }
}

const solimuddin=new Person('solim', 12,"single");

solimuddin.action()

// console.log(solimuddin.name)
// console.log(solimuddin)
// solimuddin.sleep()

// console.log(this)