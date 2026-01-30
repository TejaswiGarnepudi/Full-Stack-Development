function secretHolder(){
    let secret = "hidden";
    return{
        getSecret:()=> secret,
        setSecret: (val)=> {secret = val;}
        }
    }
const x = secretHolder();
console.log(x.getSecret());
x.setSecret("new secret")
console.log(x.getSecret());