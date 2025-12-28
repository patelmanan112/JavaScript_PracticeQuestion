function vote(num){
   if(num>0){
     if(num>18){
        return "Eligible For Vote"
    }
    else{
        return "Not Eligible for Vote"
    }
   }
   else{
    return "Chhal chhal chal..."
   }
}
console.log(vote(-22));
