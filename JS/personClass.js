class person{
    constructor(personName, personColor){
        this._personName = personName;
        this._personColor = personColor;
    }
    get personName(){
        return this._personName.toUpperCase();
    }
    set personName(val){
        if(val == ""){
            console.log("what's the matter with you");
            this._personName = "fill it in first";
        }
    }

    get personColor(){
        if(this._personColor == "some"){
            this._personColor = "hello world";
        }
        return this._personColor;
    }
}