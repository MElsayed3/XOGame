class computer{
    constructor(
        computerName, computerSign, computerColor, computerScore
    ){
        this._computerName = computerName;
        this._computerSign = computerSign;
        this._computerColor = computerColor;
        this._computerScore = computerScore;
    }

    get computerName(){
        return this._computerName="Computer";
    }
    get computerSign(){
        if(this._computerSign == ""){
            this._computerSign = "O";
        }
        return this._computerSign;
    }
    set computerSign(val){
        this._computerSign = val;
    }

    get computerColor(){
        return this._computerColor;
    }
    set computerColor(val){
        this._computerColor = val;
    }

    get computerScore(){
        return this._computerScore = 0;
    }
}