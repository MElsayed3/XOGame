"use strict";
$(document).ready(function () {
    let userSign = "";
    let user;
    let comp;
    let userMoves = [];
    let userMovesCount = 0;
    let winCombination = [
        [0, 1, 2],
        [3, 4, 5],
        [6, 7, 8],
        [0, 4, 8],
        [2, 4, 6],
        [2, 5, 8],
        [1, 4, 7],
        [0, 3, 6]
    ]
    $(".sign").click(function () {
        $(".sign").removeClass("taken");
        userSign = $(this).text();
        $(".sign").removeClass("dark-background");
        $(this).addClass("dark-background taken");
    })

    // a function to build a table for the game
    function createTableGame(userObj, computerObj) {
        let UserInfoHTML = "<h3>" + userObj.userName + "</h3><h3>" + userObj.userSign + "</h3><h3>" + userObj.userScore + "</h3>";

        let ComputerInfoHTML = "<h3>" + computerObj.computerName + "</h3><h3>" + computerObj.computerSign + "</h3><h3>" + computerObj.computerScore + "</h3>";
        // let computerInfoHTML = "<h3>" + computerName + "</h3><h3>" + computerSign + "</h3><h3>" + userScore + "</h3>";
        // let ComputerInfoHTML = "<h1>"+userName+"</h1><h1>"+userSign+"</h1>";
        let tableWrapper = "<div class='table-wrapper d-flex'><div class='container'><div class='row'><div class='col text-center animated bounceInUp info'>" + UserInfoHTML + "</div><div class='col text-center animated bounceInUp info'>" + ComputerInfoHTML + "</div></div><div class='row tbl'></div></div></div>"
        $(".form").after(tableWrapper);
        let cells = "";
        let table_cellsID = [];
        for (let i = 0; i < 3; i++) {
            for (let j = 1; j < 4; j++) {
                if (i == 0) {
                    cells += "<div class='col-4 text-center border  animated bounceInLeft'><div class='overlay-wrapper first-row' id='cell_" + j + "'><span class='h1'></span><div class='overlay'></div></div></div>"
                    table_cellsID.push("cell_" + j);
                }
                else if (i == 1) {
                    cells += "<div class='col-4 text-center border animated jackInTheBox'><div class='overlay-wrapper second-row' id='cell_" + (j + 3) + "'><span class='h1'></span><div class='overlay'></div></div></div>";
                    table_cellsID.push("cell_" + (j + 3));
                }
                else {
                    cells += "<div class='col-4 text-center border animated bounceInRight'><div class='overlay-wrapper third-row' id='cell_" + (j + 6) + "'><span class='h1'></span><div class='overlay'></div></div></div>"
                    table_cellsID.push("cell_" + (j + 6));
                }

            }
        }
        $(".tbl").html(cells);

        for (let i = 0; i < table_cellsID.length; i++) {
            if (i % 2 == 0) {
                if (i == 0 || i == 8) {
                    $("#cell_" + (i + 1)).addClass("left-diagonal");
                }
                else if (i == 2 || i == 6) {
                    $("#cell_" + (i + 1)).addClass("right-diagonal");
                }
                else {
                    $("#cell_" + (i + 1)).addClass("right-diagonal left-diagonal");
                }
            }
        }
    }


    /*Start button*/

    $("#startBtn").click(function () {
        let userName = $("#nameTxt").val();
        let userColor = $("#userColor").val();
        user = new User(userName, userColor, userSign, 0);
        $(".form").addClass("d-none");
        comp = new computer("", "", "", 0);
        if ($(".sign").hasClass("taken")) {
            for (let i = 0; i < $(".sign").length; i++) {
                if (!$(`.sign:eq(${i})`).hasClass("taken")) {
                    comp.computerSign = $(`.sign:eq(${i})`).text();
                    break;
                }
            }
        }
        let userObj = {
            userName: user.userName,
            userSign: user.userSign,
            userScore: user.userScore
        }
        let computerObj = {
            computerName: comp.computerName,
            computerSign: comp.computerSign,
            computerScore: comp.computerScore

        }
        createTableGame(userObj, computerObj);
    })

    let pauseClick = false;
    let threeSignsText = [];

    //beginning of user and computer's moves
    /*contains the user's move and the computer's move and checking the winning situation*/
    $(document).on("click", ".overlay-wrapper", function () {
        if (!pauseClick) {
            if (!$(this).hasClass("occupied")) {
                pauseClick = !pauseClick;
                let ID = $(this).attr("id");
                $("#" + ID).addClass("occupied");
                $("#" + ID + " span").text(user.userSign).css("color", user.userColor);
                $("#" + ID + " .overlay").animate({
                    top: "100%"
                }, 300, () => {
                    pauseClick = !pauseClick;
                })

                userMoves[userMovesCount] = ID.slice(-1) - 1;
                //computer's move
                //the first move has to be random but it has to block the user's move
                let computerFirstMove = true;
                // let checkComputerNum = true;
                function computerMove() {
                    loop1:
                    for (let i = 0; i < winCombination.length; i++) {
                        for (let j = 0; j < winCombination[0].length; j++) {
                            if (winCombination[i][j] == userMoves[userMovesCount]) {
                                let computerPosition = false;
                                while (!computerPosition) {
                                    let randomNum = Math.floor(Math.random() * 3)
                                    if (userMoves[userMovesCount] != winCombination[i][randomNum]) {
                                        $(`#cell_${(winCombination[i][randomNum]) + 1} span`).text(comp.computerSign);
                                        $(`#cell_${(winCombination[i][randomNum]) + 1} .overlay`).animate({
                                            top: "100%"
                                        }, 300)
                                        computerPosition = !computerPosition;
                                        break loop1;
                                    }

                                }
                            }
                        }
                    }
                }

                userMovesCount++;
                // if(computerFirstMove){
                //     randomNum = Math.floor(Math.random() * 9);
                //     while (userMoves[0] == randomNum) {
                //         randomNum = Math.floor(Math.random() * 9);
                //     }
                //     computerFirstMove = !computerFirstMove;
                // }

                // let checkRandomNum = false;
                // let randomNum;
                // while (!checkRandomNum) {
                //     randomNum = Math.floor(Math.random() * 9);
                //     userMoves.forEach(el => {
                //         if (el != randomNum) {
                //             checkRandomNum = !checkRandomNum;
                //             console.log(randomNum);
                //         }
                //     })
                // }



                // console.log(Math.floor(Math.random()*10));

                for (let i = 0; i < $(".overlay-wrapper").length; i++) {
                    threeSignsText[i] = $(`#cell_${i + 1} span`).text();
                }


                //checking the winning situation for the user
                for (let i = 0; i < winCombination.length; i++) {
                    if (threeSignsText[winCombination[i][0]] == user.userSign && threeSignsText[winCombination[i][1]] == user.userSign && threeSignsText[winCombination[i][2]] == user.userSign) {
                        console.log("you win");
                        break;
                    }


                    //checking the winning situation for the computer
                    else if (threeSignsText[winCombination[i][0]] == comp.computerSign && threeSignsText[winCombination[i][1]] == comp.computerSign && threeSignsText[winCombination[i][2]] == comp.computerSign) {
                        console.log("computer wins");
                        break;
                    }


                }

            }
        }
    })

})