let letters=document.querySelector('.letters')
let button=document.createElement('button')
letters.innerHTML=''
for(let i=65;i<=90;i++)
    letters.innerHTML+=(`<button>${String.fromCharCode(i)}</button>`)
fetch('./words.json')
    .then(res=>{
        return res.json()
    })
    .then(data=>{
        let random=Math.floor(Object.keys(data).length*Math.random())
        let kind=Object.keys(data)[random]
        let random2=Math.floor(data[kind].length*Math.random())
        document.querySelector('.title .kind-word').textContent=Object.keys(data)[random]
        let result=document.querySelector('.result')
        for(let i=0;i<data[kind][random2].length;i++)
            result.innerHTML+=`<div class="letter" data-letter=${data[kind][random2][i]}></div>`
        let count=0,countTrue=0,ok=false,level=""
        letters.onclick=function(e){
            if(e.target.children.length==0){
                e.target.disabled=true
                e.target.style.background='#eee'
                for(let i=0;i<result.childNodes.length;i++){
                    if(result.childNodes[i].dataset.letter==e.target.innerHTML.toLowerCase()){
                        result.childNodes[i].innerHTML=result.childNodes[i].dataset.letter
                        countTrue++
                        if(countTrue==data[kind][random2].length){
                            document.querySelector('.game-over').style.display='flex'
                            document.querySelector('.game-over').style.color='white'
                            document.querySelector('.game-over').style.background='rgba(0, 255, 0, 0.76)'
                            document.querySelector('.game-over').innerHTML="Congratz! You are Win"
                            document.querySelector('.game-over').innerHTML+=`<div>Number of Wrongs : ${count}</div>`
                            if(count<3){
                                level='Excellent'
                            }else if(count<6){
                                level='Normal'
                            }else{
                                level='Beginner'
                            }
                            document.querySelector('.game-over').innerHTML+=`Level is ${level}`
                            document.querySelector('.game-over').innerHTML+=`<button class='again' onclick="location.reload()">Play Again</button>`
                        }
                        ok=true
                    }
                }
                if(count==8){
                    document.querySelector('.game-over').style.display='flex'
                    document.querySelector('.letterTrue').innerHTML="&nbsp;"+data[kind][random2]
                    document.querySelector('.game-over').innerHTML+=`<button class='again' onclick="location.reload()">Play Again</button>`
                    return
                }
                if(!ok){
                    document.querySelector('.content .man').children[count].style.display='block'
                    count++
                }
                ok=false
            }
        }
    })