class  Product{
    

    constructor(name,price,brand,malik){
        // console.log(name,price,brand)
        this.name=name;
        this.price=price;
        this.brandName=brand;
        this.malik=malik;
    }

        details(){
            // console.log("ami details",this.name)
            console.log(`ami ${this.name} product er details`)
        }

}

const iphone=new Product('iphone','1234','apple','jobs');
// console.log(iphone);
// iphone.details()


iphone.details()