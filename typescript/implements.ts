interface Pingable {
  name:string;
  ping(): void;
}
 
class Sonar implements Pingable {
  name:string= "";
  ping() {
    console.log("ping!");
  }
}
 
class Animal {
  move() {
    console.log("Moving along!");
  }
}
 
class Dog extends Animal {
  woof(times: number) {
    for (let i = 0; i < times; i++) {
      console.log("woof!");
    }
  }
}
let dog:Dog = new Dog();
dog.move();
dog.woof(3);