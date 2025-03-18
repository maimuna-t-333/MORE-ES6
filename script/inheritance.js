class vehical{
    constructor(name,price){
        this.name=name;
        this.price=price;
    }
    move(){
        console.log('ami cholachol korte pari');
    }
}

class bus extends vehical{
    constructor(name,price,seat){
         super(name,price);
         this.seat=seat;
    }
    route(){
        console.log('dhaka to cox')
    }
}

class truck extends vehical{
    constructor(name,price, load){
        super(name,price);
        this.load=load;
    }
    
}

const greenLine=new bus('greenLine', '12', 50)
console.log(greenLine);