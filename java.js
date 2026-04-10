console.log
const ecran=document.getElementById('ecran');

function ajouter(valeur){
if(ecran.innerText==="0"){
    ecran.innerText=valeur;
}else{
    ecran.innerText +=valeur
}
}
function effacer(){
    ecran.innerText="0"
}
function calculer (){
    try{
        ecran.innerText=eval(ecran.innerText);
    } catch (erreur){
        ecran.innerText=erreur
    }
}