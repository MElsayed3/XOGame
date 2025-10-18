"use strict";
class User{
    constructor(
        userName, userColor, userSign, userScore
    ){
        this._userName = userName;
        this._userColor = userColor;
        this._userSign = userSign;
        this._userScore = userScore;
    }
    get userName(){
        if(this._userName == ""){
            this._userName = "USER";
        }
        return this._userName;
    }

    get userColor(){
        if(this._userColor == "#000000"){
            this._userColor = "rgb(0, 255, 255)";
        }
        return this._userColor;
    }

    get userSign(){
        if(this._userSign == ""){
            this._userSign = "X";
        }
        return this._userSign;
    }

    get userScore(){
        return this._userScore;
    }
}