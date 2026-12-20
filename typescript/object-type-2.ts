interface Person {
  readonly name: string;
  age: number;
  address?:string;
}
 
function greet(person: Person) {
  return "Hello " + person.name;
}
let p:Person ={
  name:'Jhon',
  age: 40,
  address:"Somewhere"
};
console.log(greet(p));

//p.name ="Update";
interface Home {
  readonly resident: { name: string; age: number };
}
let h:Home = {
  resident:{
    name: "Someone",
    age : 10
  }
}
/*
h.resident = {
    name: "Someone1",
    age : 10
}*/
h.resident.age = 30;

interface Human{
  name: string;
  age :number;
}
type ReadonlyHuman = Readonly<Human>;
let h2:ReadonlyHuman = {
  name :"Something",
  age : 20
}
//h2.name = "Update"