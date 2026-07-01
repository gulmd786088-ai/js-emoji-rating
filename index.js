
var star_el = document.getElementsByClassName("fa-star");
var emoji_el = document.getElementsByClassName("far");
var i,j;
var colors = ["red","orange","lightblue","lightgreen","green"]
for(i=0;i<star_el.length;i++){
    star_el[i].onclick = function(){
        var rate_num = this.getAttribute("rating-num");
        updateRating(rate_num)
    }
}

function updateRating(rate_num){
    for(j=0;j<star_el.length;j++){
        if(j<= rate_num-1){
            star_el[j].classList.add("active");
        }
        else{
            star_el[j].classList.remove("active");
        }
    }
    for(j=0;j<emoji_el.length;j++){
        emoji_el[j].style.transform = "translate(-"+(rate_num-1)*50+"px)";
        emoji_el[j].style.color = colors[j]
    }
}